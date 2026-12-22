import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

let resolveLoad: (module: unknown) => void;
vi.mock('./load-ns-inspector', () => ({
	loadNsInspector: () => new Promise((resolve) => (resolveLoad = resolve)),
}));

type Inspector = typeof import('./index');
type Target = Record<string, (params?: unknown) => unknown>;

const g = globalThis as any;
let dispatchers: Map<string, Target>;
let sent: { method: string; params: unknown }[];

function installLegacyGlobals() {
	g.__registerDomainDispatcher = (domain: string, ctor: new () => Target) => {
		if (!dispatchers.has(domain)) {
			dispatchers.set(domain, new ctor());
		}
	};
	g.__inspectorSendEvent = (message: string) => sent.push(JSON.parse(message));
}

async function load(): Promise<Inspector> {
	vi.resetModules();

	return import('./index');
}

const flush = () => new Promise((resolve) => setTimeout(resolve, 0));

class ProtocolError extends Error {
	constructor(
		readonly code: number,
		message: string,
	) {
		super(message);
	}
}

/** A fake `ns:inspector`: records registrations and lets a test play a client. */
function fakeNsInspector() {
	const handlers = new Map<string, Function>();
	const listeners: { event: string; domain?: string; fn: Function }[] = [];
	const order: string[] = [];
	const emitted: { method: string; params: unknown }[] = [];
	const session = {
		closed: false,
		emit: vi.fn(),
		wrapObject: vi.fn((value: unknown) => ({ objectId: 'obj-1', value })),
		unwrapObject: vi.fn(),
		releaseObjectGroup: vi.fn(),
		addInspectedObject: vi.fn(),
	};
	const module = {
		provide: vi.fn((domain: string) => {
			order.push(`provide ${domain}`);

			return { dispose: vi.fn() };
		}),
		handle: vi.fn((method: string, fn: Function) => {
			order.push(`handle ${method}`);
			handlers.set(method, fn);

			return { dispose: vi.fn(() => handlers.delete(method)) };
		}),
		on: vi.fn((event: string, domainOrFn: any, fn?: Function) => {
			listeners.push(event === 'close' ? { event, fn: domainOrFn } : { event, domain: domainOrFn, fn });

			return { dispose: vi.fn() };
		}),
		emit: vi.fn((method: string, params: any) => emitted.push({ method, params: typeof params === 'function' ? params(session) : params })),
		subtype: vi.fn(() => {
			order.push('subtype');

			return { dispose: vi.fn() };
		}),
		ProtocolError,
	};
	const fire = (event: string, domain?: string) => listeners.filter((l) => l.event === event && l.domain === domain).forEach((l) => l.fn(session));
	const call = (method: string, params: unknown = {}, next = () => 'passed on') => handlers.get(method)(params, session, next);

	return { module, session, order, emitted, fire, call };
}

describe('inspector', () => {
	beforeEach(() => {
		dispatchers = new Map();
		sent = [];
	});

	afterEach(() => {
		delete g.__registerDomainDispatcher;
		delete g.__inspectorSendEvent;
	});

	describe('on runtimes without ns:inspector', () => {
		beforeEach(installLegacyGlobals);

		it('serves commands synchronously through one dispatcher per domain', async () => {
			const inspector = await load();
			inspector.handle('Test.echo', (params: { value: number }) => ({ value: params.value * 2 }));
			inspector.handle('Test.other', () => ({ ok: true }));

			const target = dispatchers.get('Test');
			expect(target.echo({ value: 21 })).toEqual({ value: 42 });
			expect(target.other()).toEqual({ ok: true });
		});

		it('runs handlers in order, and fails a command passed on past the last one', async () => {
			const inspector = await load();
			inspector.handle('Test.chain', (params: { mine: boolean }, client, next) => (params.mine ? 'first' : next()));
			inspector.handle('Test.chain', () => 'second');
			inspector.handle('Test.unanswered', (params, client, next) => next());

			const target = dispatchers.get('Test');
			expect(target.chain({ mine: true })).toBe('first');
			expect(target.chain({ mine: false })).toBe('second');
			expect(() => target.unanswered()).toThrow(/wasn't found/);
		});

		it('refuses a handler that answers asynchronously', async () => {
			const inspector = await load();
			inspector.handle('Test.later', async () => ({}));

			expect(() => dispatchers.get('Test').later()).toThrow(/needs a runtime with ns:inspector/);
		});

		it('starts a provided domain enabled, and replays enable to late listeners', async () => {
			const inspector = await load();
			const early = vi.fn();
			inspector.on('enable', 'Test', early);
			inspector.provide('Test');
			const late = vi.fn();
			inspector.on('enable', 'Test', late);

			expect(early).toHaveBeenCalledTimes(1);
			expect(late).toHaveBeenCalledTimes(1);
			expect(late.mock.calls[0][0].objects).toBeNull();

			const disabled = vi.fn();
			inspector.on('disable', 'Test', disabled);
			dispatchers.get('Test').disable();
			dispatchers.get('Test').enable();
			expect(disabled).toHaveBeenCalledTimes(1);
			expect(early).toHaveBeenCalledTimes(2);
		});

		it('keeps a provided domain enable from being taken over by a handler', async () => {
			const inspector = await load();
			const enabled = vi.fn();
			inspector.on('enable', 'Test', enabled);
			inspector.provide('Test');
			inspector.handle('Test.enable', () => 'handler');

			dispatchers.get('Test').disable();
			expect(dispatchers.get('Test').enable()).toBeUndefined();
			expect(enabled).toHaveBeenCalledTimes(2);
		});

		it('sends events to every client, building per-client params once', async () => {
			const inspector = await load();
			inspector.emit('Test.happened', { value: 1 });
			inspector.emit('Test.built', (client) => ({ objects: client.objects }));
			inspector.emit('Test.skipped', () => undefined);

			expect(sent).toEqual([
				{ method: 'Test.happened', params: { value: 1 } },
				{ method: 'Test.built', params: { objects: null } },
			]);
		});

		it('removes a command once its last handler is disposed', async () => {
			const inspector = await load();
			const first = inspector.handle('Test.gone', () => 1);
			const second = inspector.handle('Test.gone', () => 2);
			first.dispose();
			expect(dispatchers.get('Test').gone()).toBe(2);
			second.dispose();
			second.dispose();
			expect(dispatchers.get('Test').gone).toBeUndefined();
		});

		it('reports the legacy backend, and marks no nodes', async () => {
			const inspector = await load();
			inspector.markAsNode({});
			resolveLoad(null);

			expect(await inspector.backend()).toBe('legacy');
		});
	});

	describe('on runtimes with ns:inspector', () => {
		it('registers everything once the module loads, node subtypes last', async () => {
			const inspector = await load();
			const ns = fakeNsInspector();
			inspector.markAsNode(Object.prototype, () => 'Node');
			inspector.provide('Test');
			inspector.handle('Test.echo', (params: { value: number }) => params.value);
			inspector.on('enable', 'Test', vi.fn());
			resolveLoad(ns.module);

			expect(await inspector.backend()).toBe('ns:inspector');
			expect(ns.order).toEqual(['provide Test', 'handle Test.echo', 'subtype']);
			expect(ns.call('Test.echo', { value: 7 })).toBe(7);
		});

		it('gives handlers a client with remote objects', async () => {
			const inspector = await load();
			const ns = fakeNsInspector();
			const ready = inspector.backend();
			resolveLoad(ns.module);
			await ready;
			inspector.handle('Test.wrap', (params, client) => {
				client.objects.setInspected(() => 'selected');

				return { object: client.objects.wrap('view', { objectGroup: 'g' }) };
			});

			expect(ns.call('Test.wrap')).toEqual({ object: { objectId: 'obj-1', value: 'view' } });
			expect(ns.session.wrapObject).toHaveBeenCalledWith('view', { objectGroup: 'g' });
			expect(ns.session.addInspectedObject).toHaveBeenCalledTimes(1);
		});

		it('passes on past the last handler to the runtime', async () => {
			const inspector = await load();
			const ns = fakeNsInspector();
			const ready = inspector.backend();
			resolveLoad(ns.module);
			await ready;
			inspector.handle('Test.mine', (params, client, next) => next());

			expect(ns.call('Test.mine')).toBe('passed on');
		});

		it('answers an InspectorError with a protocol error, synchronously or not', async () => {
			const inspector = await load();
			const ns = fakeNsInspector();
			const ready = inspector.backend();
			resolveLoad(ns.module);
			await ready;
			inspector.handle('Test.fails', () => {
				throw new inspector.InspectorError(-32602, 'bad params');
			});
			inspector.handle('Test.failsLater', async () => {
				throw new inspector.InspectorError(-32000, 'gone');
			});

			expect(() => ns.call('Test.fails')).toThrow(ProtocolError);
			await expect(ns.call('Test.failsLater')).rejects.toBeInstanceOf(ProtocolError);
		});

		it('builds event params per client', async () => {
			const inspector = await load();
			const ns = fakeNsInspector();
			const ready = inspector.backend();
			resolveLoad(ns.module);
			await ready;
			inspector.emit('Test.built', (client) => ({ hasObjects: client.objects !== null }));

			expect(ns.emitted).toEqual([{ method: 'Test.built', params: { hasObjects: true } }]);
		});

		it('drops events while neither mechanism is available', async () => {
			const inspector = await load();
			inspector.emit('Test.early', {});
			resolveLoad(null);

			expect(await inspector.backend()).toBe('none');
			expect(sent).toEqual([]);
		});
	});

	describe('switching to ns:inspector after serving through the globals', () => {
		beforeEach(installLegacyGlobals);

		it('retires the implicit client and empties the dispatchers', async () => {
			const inspector = await load();
			const events: string[] = [];
			inspector.provide('Test');
			inspector.handle('Test.echo', () => 'echo');
			inspector.on('enable', 'Test', (client) => events.push(`enable ${client.objects ? 'ns' : 'legacy'}`));
			inspector.on('disable', 'Test', (client) => events.push(`disable ${client.objects ? 'ns' : 'legacy'}`));
			inspector.on('close', (client) => events.push(`close ${client.objects ? 'ns' : 'legacy'}`));
			const target = dispatchers.get('Test');
			expect(target.echo()).toBe('echo');

			const ns = fakeNsInspector();
			const ready = inspector.backend();
			resolveLoad(ns.module);
			await ready;
			ns.fire('enable', 'Test');

			expect(events).toEqual(['enable legacy', 'disable legacy', 'close legacy', 'enable ns']);
			expect(Object.keys(target)).toEqual([]);
			expect(ns.call('Test.echo')).toBe('echo');
		});

		it('emits through ns:inspector from then on', async () => {
			const inspector = await load();
			const ns = fakeNsInspector();
			const ready = inspector.backend();
			resolveLoad(ns.module);
			await ready;
			await flush();
			inspector.emit('Test.after', { value: 1 });

			expect(sent).toEqual([]);
			expect(ns.emitted).toEqual([{ method: 'Test.after', params: { value: 1 } }]);
		});
	});
});

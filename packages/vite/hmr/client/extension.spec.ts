import { afterEach, describe, expect, it, vi } from 'vitest';

vi.mock('@nativescript/core', () => ({ Application: undefined, addTaggedAdditionalCSS: vi.fn(), removeTaggedAdditionalCSS: vi.fn() }));
vi.mock('ns:module', () => ({ default: {} }));
import { HMRClient, HMRContext } from './hmr-client.js';
import { registerHmrRuntimeExtension, registeredHmrRuntimeExtensions, type HmrInPlaceWork, type HmrRuntimeExtensionFactory, type HmrRuntimeHost, type HmrUpdateInfo, type HmrUpdateObserver } from './extension.js';
import type { NsHmrRuntimeDeps } from './index.js';
import { injectQuery } from './thin-vite-client.js';
import { createNsHmrRuntime } from './index.js';
import type { WebSocketFactory } from './vite-transport.js';
import { NS_BEFORE_RERUN_EVENT, NS_RESTART_REQUIRED_EVENT, NS_UPDATE_RERUN_EVENT } from '../shared/protocol.js';

const ORIGIN = 'http://192.168.1.5:5173/';
const WS_URL = 'ws://192.168.1.5:5173/vite-hmr?token=tok';

// Every socket opens at once, so a reconnect after `vite:ws:disconnect` completes.
const openSocket: WebSocketFactory = () => ({
	readyState: 1,
	OPEN: 1,
	send() {},
	close() {},
	addEventListener(type, listener) {
		if (type === 'open') queueMicrotask(() => listener({}));
	},
	removeEventListener() {},
});

function runtime(extensions?: HmrRuntimeExtensionFactory[], devHost: NsHmrRuntimeDeps['devHost'] = { invalidateModules: vi.fn() }) {
	const logger = { error: vi.fn(), debug: vi.fn() };
	const client = new HMRClient(logger);
	const overlay = { setUpdateStage: vi.fn(), setConnectionStage: vi.fn(), hide: vi.fn() };
	const created = createNsHmrRuntime({ wsUrl: WS_URL, wsProtocol: 'vite-hmr', entryUrl: `${ORIGIN}src/main.ts`, origin: ORIGIN }, { client, overlay, devHost, importModule: async () => ({}), createSocket: openSocket, ...(extensions ? { extensions } : {}) });
	return { runtime: created, overlay, client, logger };
}

let unregister: (() => void) | undefined;
afterEach(() => {
	vi.restoreAllMocks();
	unregister?.();
	unregister = undefined;
});

describe('HMR runtime extension', () => {
	it('has none, and adds nothing to globalThis, until one registers', () => {
		const key = Symbol.for('@nativescript/vite/hmr-runtime-extensions');
		runtime();
		expect(registeredHmrRuntimeExtensions()).toEqual([]);
		expect(key in globalThis).toBe(false);
		unregister = registerHmrRuntimeExtension(() => ({ handle: () => {} }));
		expect(key in globalThis).toBe(true);
	});

	it('gives the registered extension the runtime host and every custom event', async () => {
		let host: HmrRuntimeHost | undefined;
		const handle = vi.fn();
		unregister = registerHmrRuntimeExtension((h) => {
			host = h;
			return { handle };
		});
		const { runtime: created } = runtime();
		expect(host).toEqual(expect.objectContaining({ origin: 'http://192.168.1.5:5173', wsUrl: WS_URL }));
		await created.onMessage({ type: 'custom', event: 'spec:one', data: { a: 1 } });
		await created.onMessage({ type: 'custom', event: 'spec:other', data: 2 });
		expect(handle.mock.calls).toEqual([
			['spec:one', { a: 1 }],
			['spec:other', 2],
		]);
	});

	it('never takes an event from the runtime, whatever its handler returns', async () => {
		const handle = vi.fn(() => true);
		const t = runtime([() => ({ handle })]);
		vi.spyOn(console, 'error').mockImplementation(() => {});
		vi.spyOn(console, 'log').mockImplementation(() => {});
		await t.runtime.onMessage({ type: 'custom', event: 'vite:ws:disconnect', data: {} });
		expect(handle).toHaveBeenCalledWith('vite:ws:disconnect', {});
		expect(t.overlay.setConnectionStage).toHaveBeenCalledWith('reconnecting', expect.anything());

		await t.runtime.onMessage({ type: 'custom', event: NS_RESTART_REQUIRED_EVENT, data: { reason: 'spec' } });
		expect(handle).toHaveBeenCalledWith(NS_RESTART_REQUIRED_EVENT, { reason: 'spec' });
		expect(t.overlay.setUpdateStage).toHaveBeenCalledWith('restart-required', expect.anything());
		t.runtime.transport.disconnect();
	});

	it('keeps every registration in order, once each, until its remover runs', () => {
		const first: HmrRuntimeExtensionFactory = () => ({ handle: () => {} });
		const second: HmrRuntimeExtensionFactory = () => ({ handle: () => {} });
		const removeFirst = registerHmrRuntimeExtension(first);
		const removeSecond = registerHmrRuntimeExtension(second);
		registerHmrRuntimeExtension(first);
		expect(registeredHmrRuntimeExtensions()).toEqual([first, second]);
		removeFirst();
		removeFirst();
		expect(registeredHmrRuntimeExtensions()).toEqual([second]);
		removeSecond();
		expect(registeredHmrRuntimeExtensions()).toEqual([]);
	});

	it('creates every registered extension for a runtime created without its own list', () => {
		const first = vi.fn(() => ({ handle: () => {} }));
		const second = vi.fn(() => ({ handle: () => {} }));
		const removeFirst = registerHmrRuntimeExtension(first);
		unregister = registerHmrRuntimeExtension(second);
		runtime();
		removeFirst();
		expect(first).toHaveBeenCalledOnce();
		expect(second).toHaveBeenCalledOnce();
	});

	it('shares registrations with a second copy of this module, as another install path of the package loads one', async () => {
		vi.resetModules();
		const copy = await import('./extension.js');
		expect(copy.registerHmrRuntimeExtension).not.toBe(registerHmrRuntimeExtension);
		const factory = vi.fn(() => ({ handle: () => {} }));
		unregister = copy.registerHmrRuntimeExtension(factory);
		expect(registeredHmrRuntimeExtensions()).toEqual([factory]);
		runtime();
		expect(factory).toHaveBeenCalledOnce();
	});

	it('is skipped for a runtime created with no extensions', () => {
		const factory = vi.fn(() => ({ handle: () => {} }));
		unregister = registerHmrRuntimeExtension(factory);
		runtime([]);
		expect(factory).not.toHaveBeenCalled();
	});
});

describe('two HMR runtime extensions', () => {
	const recorder = (calls: string[], name: string): HmrUpdateObserver => ({
		received: () => calls.push(`${name}:received`),
		importFailed: () => calls.push(`${name}:importFailed`),
		reimported: () => calls.push(`${name}:reimported`),
		settled: () => calls.push(`${name}:settled`),
		failed: () => calls.push(`${name}:failed`),
		restarting: () => calls.push(`${name}:restarting`),
		finished: () => calls.push(`${name}:finished`),
	});

	async function update(t: ReturnType<typeof runtime>) {
		new HMRContext(t.client, '/src/a.ts').accept(() => {});
		await t.runtime.onMessage({ type: 'custom', event: NS_UPDATE_RERUN_EVENT, data: { timestamp: 123, changed: ['/src/a.ts'], rerun: ['/src/a.ts'] } });
		await t.runtime.onMessage({ type: 'update', updates: [{ type: 'js-update', path: '/src/a.ts', acceptedPath: '/src/a.ts', timestamp: 123 }] });
	}

	it('each get their own host and every custom event, in registration order', async () => {
		const hosts: HmrRuntimeHost[] = [];
		const seen: string[] = [];
		const t = runtime([
			(host) => {
				hosts.push(host);
				return { handle: (event) => void seen.push(`first:${event}`) };
			},
			(host) => {
				hosts.push(host);
				return { handle: (event) => void seen.push(`second:${event}`) };
			},
		]);
		expect(hosts).toHaveLength(2);
		expect(hosts[0]).not.toBe(hosts[1]);
		vi.spyOn(console, 'error').mockImplementation(() => {});
		await t.runtime.onMessage({ type: 'custom', event: 'spec:first', data: 1 });
		await t.runtime.onMessage({ type: 'custom', event: NS_RESTART_REQUIRED_EVENT, data: { reason: 'spec' } });
		expect(seen).toEqual(['first:spec:first', 'second:spec:first', `first:${NS_RESTART_REQUIRED_EVENT}`, `second:${NS_RESTART_REQUIRED_EVENT}`]);
		expect(t.overlay.setUpdateStage).toHaveBeenCalledWith('restart-required', expect.anything());
	});

	it('both see an event either handler returns true for, and the runtime still handles it', async () => {
		const first = vi.fn(() => true);
		const second = vi.fn(() => true);
		const t = runtime([() => ({ handle: first }), () => ({ handle: second })]);
		vi.spyOn(console, 'error').mockImplementation(() => {});
		await t.runtime.onMessage({ type: 'custom', event: NS_RESTART_REQUIRED_EVENT, data: { reason: 'spec' } });
		expect(first).toHaveBeenCalledWith(NS_RESTART_REQUIRED_EVENT, { reason: 'spec' });
		expect(second).toHaveBeenCalledWith(NS_RESTART_REQUIRED_EVENT, { reason: 'spec' });
		expect(t.overlay.setUpdateStage).toHaveBeenCalledWith('restart-required', expect.anything());
	});

	it('call only the methods an observer has', async () => {
		const calls: string[] = [];
		const hosts: HmrRuntimeHost[] = [];
		const factory: HmrRuntimeExtensionFactory = (host) => {
			hosts.push(host);
			return { handle: () => {} };
		};
		const t = runtime([factory, factory]);
		hosts[0].setObserver({ received: () => void calls.push('partial:received'), finished: () => void calls.push('partial:finished') });
		hosts[1].setObserver(recorder(calls, 'full'));
		await update(t);
		expect(calls).toEqual(['partial:received', 'full:received', 'full:reimported', 'full:settled', 'partial:finished', 'full:finished']);
		expect(t.logger.error).not.toHaveBeenCalled();
	});

	it('notify each installed observer in registration order, and remove only the one whose host removes it', async () => {
		const calls: string[] = [];
		const hosts: HmrRuntimeHost[] = [];
		const t = runtime([
			(host) => {
				hosts.push(host);
				return { handle: () => {} };
			},
			(host) => {
				hosts.push(host);
				return { handle: () => {} };
			},
		]);
		hosts[1].setObserver(recorder(calls, 'second'));
		hosts[0].setObserver(recorder(calls, 'first'));
		await update(t);
		expect(calls).toEqual(['first:received', 'second:received', 'first:reimported', 'second:reimported', 'first:settled', 'second:settled', 'first:finished', 'second:finished']);

		calls.length = 0;
		hosts[0].setObserver(undefined);
		await update(t);
		expect(calls).toEqual(['second:received', 'second:reimported', 'second:settled', 'second:finished']);
	});

	it('are isolated: a throwing factory, handle or observer leaves the other working', async () => {
		const calls: string[] = [];
		const seen: string[] = [];
		const throwing = new Proxy({} as Record<string, () => never>, {
			get: (_target, method) => () => {
				throw new Error(`${String(method)} broke`);
			},
		});
		const t = runtime([
			() => {
				throw new Error('factory broke');
			},
			(host) => {
				host.setObserver(throwing as any);
				return {
					handle() {
						throw new Error('handle broke');
					},
				};
			},
			(host) => {
				host.setObserver(recorder(calls, 'healthy'));
				return { handle: (event) => void seen.push(event) };
			},
		]);
		await update(t);
		expect(seen).toEqual([NS_UPDATE_RERUN_EVENT]);
		expect(calls).toEqual(['healthy:received', 'healthy:reimported', 'healthy:settled', 'healthy:finished']);
		expect(t.overlay.setUpdateStage.mock.calls.map(([stage]) => stage)).toEqual(['received', 'reimporting', 'complete']);
	});
});

describe('the update an observer receives', () => {
	const LOADED = ['src/a.ts?t=100', 'src/a.ts?t=50', 'src/parent.ts?t=50', 'src/b.ts?t=100', 'src/main.ts'].map((url) => `${ORIGIN}${url}`);

	async function received(devHost: NsHmrRuntimeDeps['devHost'], updates: { path: string; acceptedPath: string }[]): Promise<HmrUpdateInfo> {
		let info: HmrUpdateInfo | undefined;
		const t = runtime(
			[
				(host) => {
					host.setObserver({ received: (update) => void (info = update), importFailed() {}, reimported() {}, settled() {}, failed() {}, restarting() {}, finished() {} });
					return { handle: () => {} };
				},
			],
			devHost,
		);
		for (const { path } of updates) new HMRContext(t.client, path).accept(['/src/a.ts'], () => {});
		new HMRContext(t.client, '/src/a.ts').accept(() => {});
		await t.runtime.onMessage({ type: 'custom', event: NS_UPDATE_RERUN_EVENT, data: { timestamp: 200, changed: ['/src/a.ts'], rerun: ['/src/a.ts'] } });
		await t.runtime.onMessage({ type: 'update', updates: updates.map((u) => ({ type: 'js-update' as const, ...u, timestamp: 200 })) });
		return info!;
	}

	it('names every loaded instance of the modules it re-evaluates as replaced, and every other as retained', async () => {
		const info = await received({ invalidateModules: vi.fn(), getLoadedModuleUrls: () => LOADED }, [{ path: '/src/a.ts', acceptedPath: '/src/a.ts' }]);
		expect(info.replaced).toEqual([`${ORIGIN}src/a.ts?t=100`, `${ORIGIN}src/a.ts?t=50`]);
		expect(info.retained).toEqual(LOADED.filter((url) => !info.replaced!.includes(url)));
		expect(info.retained!.length).toBeGreaterThan(0);
	});

	it('keeps a boundary that accepts its dependency out of the replaced instances', async () => {
		const info = await received({ invalidateModules: vi.fn(), getLoadedModuleUrls: () => LOADED }, [{ path: '/src/parent.ts', acceptedPath: '/src/a.ts' }]);
		expect(info.rerun).toContain('/src/parent.ts');
		expect(info.replaced).toEqual([`${ORIGIN}src/a.ts?t=100`, `${ORIGIN}src/a.ts?t=50`]);
	});

	it('leaves replaced out when the runtime cannot list its modules', async () => {
		const info = await received({ invalidateModules: vi.fn() }, [{ path: '/src/a.ts', acceptedPath: '/src/a.ts' }]);
		expect(info).not.toHaveProperty('replaced');
		expect(info).not.toHaveProperty('retained');
		const throwing = await received(
			{
				invalidateModules: vi.fn(),
				getLoadedModuleUrls: () => {
					throw new Error('no registry');
				},
			},
			[{ path: '/src/a.ts', acceptedPath: '/src/a.ts' }],
		);
		expect(throwing).not.toHaveProperty('replaced');
		expect(throwing).not.toHaveProperty('retained');
	});
});

describe('HMR runtime extension isolation', () => {
	const failures = (logger: { error: ReturnType<typeof vi.fn> }) => logger.error.mock.calls.map(([message]) => String(message).match(/extension failed in (.+?): /)?.[1]);

	async function applyUpdate(t: ReturnType<typeof runtime>) {
		const order: string[] = [];
		const hot = new HMRContext(t.client, '/src/a.ts');
		hot.on(NS_BEFORE_RERUN_EVENT, () => order.push('beforeRerun'));
		hot.accept(() => order.push('accept'));
		await t.runtime.onMessage({ type: 'custom', event: NS_UPDATE_RERUN_EVENT, data: { timestamp: 123, changed: ['/src/a.ts'], rerun: ['/src/a.ts'] } });
		await t.runtime.onMessage({ type: 'update', updates: [{ type: 'js-update', path: '/src/a.ts', acceptedPath: '/src/a.ts', timestamp: 123 }] });
		return order;
	}

	it('logs a throwing handle and still handles the event', async () => {
		const t = runtime([
			() => ({
				handle() {
					throw new Error('handle broke');
				},
			}),
		]);
		expect(await applyUpdate(t)).toEqual(['beforeRerun', 'accept']);
		expect(t.overlay.setUpdateStage.mock.calls.map(([stage]) => stage)).toEqual(['received', 'reimporting', 'complete']);
		expect(failures(t.logger)).toEqual([`handle(${NS_UPDATE_RERUN_EVENT})`]);
		expect(t.logger.error.mock.calls[0][0]).toMatch(/handle broke/);
	});

	it('applies the update when every observer method throws, logging each call', async () => {
		const observer = new Proxy({} as Record<string, () => never>, {
			get: (_target, method) => () => {
				throw new Error(`${String(method)} broke`);
			},
		});
		const t = runtime([
			(host) => {
				host.setObserver(observer as any);
				return { handle: () => {} };
			},
		]);
		expect(await applyUpdate(t)).toEqual(['beforeRerun', 'accept']);
		expect(t.overlay.setUpdateStage.mock.calls.map(([stage]) => stage)).toEqual(['received', 'reimporting', 'complete']);
		expect(failures(t.logger)).toEqual(['received', 'reimported', 'settled', 'finished']);
	});

	it('drops the observer of a factory that set one and then threw, and ignores its host afterwards', async () => {
		const calls: string[] = [];
		let host: HmrRuntimeHost | undefined;
		const observer = { received: () => calls.push('received'), importFailed() {}, reimported() {}, settled() {}, failed() {}, restarting() {}, finished: () => calls.push('finished') };
		const t = runtime([
			(h) => {
				host = h;
				h.setObserver(observer);
				throw new Error('factory broke');
			},
		]);
		await applyUpdate(t);
		host!.setObserver(observer);
		await applyUpdate(t);
		expect(calls).toEqual([]);
		expect(failures(t.logger)).toEqual(['factory']);
	});

	it('runs without the extension when its factory throws', async () => {
		const t = runtime([
			() => {
				throw new Error('factory broke');
			},
		]);
		expect(failures(t.logger)).toEqual(['factory']);
		expect(await applyUpdate(t)).toEqual(['beforeRerun', 'accept']);
	});
});

describe('in-place work: modules a custom event listener loads', () => {
	function inPlaceRuntime(importModule: (url: string) => Promise<unknown>, observer: HmrUpdateObserver) {
		const logger = { error: vi.fn(), debug: vi.fn() };
		const client = new HMRClient(logger);
		const overlay = { setUpdateStage: vi.fn(), setConnectionStage: vi.fn(), hide: vi.fn() };
		const created = createNsHmrRuntime(
			{ wsUrl: WS_URL, wsProtocol: 'vite-hmr', entryUrl: `${ORIGIN}src/main.ts`, origin: ORIGIN },
			{
				client,
				overlay,
				devHost: { invalidateModules: vi.fn() },
				importModule,
				createSocket: openSocket,
				extensions: [
					(host) => {
						host.setObserver(observer);
						return { handle: () => {} };
					},
				],
			},
		);
		return { runtime: created, client, logger };
	}

	// What a framework's update listener compiles to: `import(__vite__injectQuery(url, 'import')).then(apply)`.
	function listenAndLoad(client: HMRClient, url: string, applied: string[]) {
		new HMRContext(client, `/src/app/${url.replace(/\W/g, '')}.component.ts`).on('framework:component-update', () => {
			void Promise.resolve(injectQuery(url, 'import')).then(() => applied.push(url));
		});
	}

	it('reports the absolute URLs, before the loads finish, and settles once they have', async () => {
		const finishers: (() => void)[] = [];
		const loads: string[] = [];
		const importModule = (url: string) => {
			loads.push(url);
			return new Promise<void>((resolve) => finishers.push(resolve));
		};
		const reported: HmrInPlaceWork[] = [];
		const t = inPlaceRuntime(importModule, { inPlace: (work) => void reported.push(work) });
		listenAndLoad(t.client, '/@ng/component?c=home&t=7', []);
		listenAndLoad(t.client, 'http://192.168.1.5:5173/@ng/component?c=list&t=7', []);
		listenAndLoad(t.client, './relative.js', []);

		await t.runtime.onMessage({ type: 'custom', event: 'framework:component-update', data: {} });

		expect(reported.map(({ event, urls }) => ({ event, urls }))).toEqual([{ event: 'framework:component-update', urls: ['http://192.168.1.5:5173/@ng/component?import&c=home&t=7', 'http://192.168.1.5:5173/@ng/component?c=list&t=7'] }]);
		expect(loads).toEqual(reported[0].urls);
		let settled = false;
		void reported[0].applied.then(() => (settled = true));
		await new Promise((resolve) => setTimeout(resolve, 0));
		expect(settled).toBe(false);
		finishers[0]();
		await new Promise((resolve) => setTimeout(resolve, 0));
		expect(settled).toBe(false);
		finishers[1]();
		await reported[0].applied;
	});

	it('settles when a load fails', async () => {
		const reported: HmrInPlaceWork[] = [];
		const t = inPlaceRuntime(() => Promise.reject(new Error('404')), { inPlace: (work) => void reported.push(work) });
		listenAndLoad(t.client, '/@ng/component?c=home&t=7', []);
		await t.runtime.onMessage({ type: 'custom', event: 'framework:component-update', data: {} });
		await expect(reported[0].applied).resolves.toBeUndefined();
	});

	it('reports nothing for an event whose listeners load nothing, or a listener outside an event', async () => {
		const inPlace = vi.fn();
		const importModule = vi.fn(async () => ({}));
		const t = inPlaceRuntime(importModule, { inPlace });
		new HMRContext(t.client, '/src/a.ts').on('framework:other', () => {});
		await t.runtime.onMessage({ type: 'custom', event: 'framework:other', data: {} });
		injectQuery('/src/lazy.ts', 'import');
		expect(inPlace).not.toHaveBeenCalled();
		expect(importModule).not.toHaveBeenCalled();
	});

	it('loads nothing again for a runtime without extensions', async () => {
		const importModule = vi.fn(async () => ({}));
		const client = new HMRClient({ error: vi.fn(), debug: vi.fn() });
		const t = createNsHmrRuntime({ wsUrl: WS_URL, wsProtocol: 'vite-hmr', entryUrl: `${ORIGIN}src/main.ts`, origin: ORIGIN }, { client, overlay: { setUpdateStage: vi.fn(), setConnectionStage: vi.fn(), hide: vi.fn() }, devHost: { invalidateModules: vi.fn() }, importModule, createSocket: openSocket, extensions: [] });
		const applied: string[] = [];
		listenAndLoad(client, '/@ng/component?c=home&t=7', applied);
		await t.onMessage({ type: 'custom', event: 'framework:component-update', data: {} });
		await new Promise((resolve) => setTimeout(resolve, 0));
		expect(applied).toEqual(['/@ng/component?c=home&t=7']);
		expect(importModule).not.toHaveBeenCalled();
	});

	it('loads nothing again when no observer takes in-place work', async () => {
		const importModule = vi.fn(async () => ({}));
		const t = inPlaceRuntime(importModule, { received() {}, importFailed() {}, reimported() {}, settled() {}, failed() {}, restarting() {}, finished() {} });
		listenAndLoad(t.client, '/@ng/component?c=home&t=7', []);
		await t.runtime.onMessage({ type: 'custom', event: 'framework:component-update', data: {} });
		expect(importModule).not.toHaveBeenCalled();
		expect(t.logger.error).not.toHaveBeenCalled();
	});
});

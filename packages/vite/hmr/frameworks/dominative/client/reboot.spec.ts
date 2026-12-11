import { beforeEach, describe, expect, it, vi } from 'vitest';

type Listener = () => void;

function createView(loaded = true) {
	const listeners = new Map<string, Set<Listener>>();
	return {
		isLoaded: loaded,
		_closeAllModalViewsInternal: vi.fn(() => false),
		on: vi.fn((event: string, cb: Listener) => {
			if (!listeners.has(event)) listeners.set(event, new Set());
			listeners.get(event)!.add(cb);
		}),
		off: vi.fn((event: string, cb: Listener) => listeners.get(event)?.delete(cb)),
		emit(event: string) {
			if (event === 'loaded') this.isLoaded = true;
			for (const cb of [...(listeners.get(event) ?? [])]) cb();
		},
	};
}

const core = vi.hoisted(() => {
	const state = { root: null as any };
	class FakeApplication {
		run(_entry?: unknown): void {
			throw new Error('Application is already started.');
		}
	}
	const Application: any = new FakeApplication();
	Application.getRootView = () => state.root;
	Application.resetRootView = vi.fn((entry: any) => {
		state.root = typeof entry?.create === 'function' ? entry.create() : createViewForEntry();
	});
	const createViewForEntry = () => ({ isLoaded: true });
	const setAppMainEntry = vi.fn();
	return { state, Application, FakeApplication, setAppMainEntry };
});

vi.mock('@nativescript/core', () => ({ Application: core.Application }));
vi.mock('@nativescript/core/application/helpers-common', () => ({ setAppMainEntry: core.setAppMainEntry }));

let reboot: typeof import('./reboot.js');
const app = core.Application;
const originalRun = core.FakeApplication.prototype.run;

beforeEach(async () => {
	vi.resetModules();
	reboot = await import('./reboot.js');
	delete app.run;
	app.resetRootView.mockClear();
	core.setAppMainEntry.mockClear();
	core.state.root = createView();
});

describe('prepareHmrReboot', () => {
	it('closes open modals and redirects the next Application.run, leaving the launch run and the app alone until then', () => {
		const dispose = vi.fn();
		reboot.trackHmrMount(dispose);
		expect(app.run).toBe(originalRun);

		reboot.prepareHmrReboot();
		reboot.prepareHmrReboot();

		expect(core.state.root._closeAllModalViewsInternal).toHaveBeenCalled();
		expect(dispose).not.toHaveBeenCalled();
		expect(app.run).not.toBe(originalRun);
	});
});

describe('the re-evaluated entry', () => {
	it('unmounts the old app, then re-renders into the same root view without replacing it', async () => {
		const root = core.state.root;
		const order: string[] = [];
		reboot.trackHmrMount(() => order.push('unmount'));
		reboot.prepareHmrReboot();
		const entry = {
			create: vi.fn(() => {
				order.push('create');
				return root;
			}),
		};
		app.run(entry);

		expect(order).toEqual(['unmount', 'create']);
		expect(app.resetRootView).not.toHaveBeenCalled();
		expect(core.setAppMainEntry).toHaveBeenCalledWith(entry);
		expect(app.run).toBe(originalRun);
		await expect(reboot.whenHmrRebootSettled()).resolves.toBeUndefined();
	});

	it('does not unmount a mount its own disposer already removed', () => {
		const dispose = vi.fn();
		const untrack = reboot.trackHmrMount(dispose);
		untrack();
		reboot.prepareHmrReboot();
		app.run({ create: () => core.state.root });
		expect(dispose).toHaveBeenCalledTimes(1);
	});

	it('replaces the root view with the one create returns, creating it once', async () => {
		const next = createView(false);
		reboot.prepareHmrReboot();
		const create = vi.fn(() => next);
		app.run({ create });

		expect(create).toHaveBeenCalledTimes(1);
		expect(core.state.root).toBe(next);
		expect(core.setAppMainEntry).toHaveBeenLastCalledWith({ create });
		let settled = false;
		const result = reboot.whenHmrRebootSettled().then((r) => {
			settled = true;
			return r;
		});
		await Promise.resolve();
		expect(settled).toBe(false);
		next.emit('loaded');
		await expect(result).resolves.toBeUndefined();
	});

	it('resets the root view for an entry without create', () => {
		reboot.prepareHmrReboot();
		app.run({ moduleName: 'app-root' });
		expect(app.resetRootView).toHaveBeenCalledWith({ moduleName: 'app-root' });
	});

	it('reports a create that throws', async () => {
		const error = new Error('render failed');
		reboot.prepareHmrReboot();
		app.run({
			create: () => {
				throw error;
			},
		});
		await expect(reboot.whenHmrRebootSettled()).resolves.toEqual({ error });
	});

	it('reports an unmount that throws, once', async () => {
		const error = new Error('dispose failed');
		reboot.trackHmrMount(() => {
			throw error;
		});
		reboot.prepareHmrReboot();
		app.run({ create: () => core.state.root });
		await expect(reboot.whenHmrRebootSettled()).resolves.toEqual({ error });
		await expect(reboot.whenHmrRebootSettled()).resolves.toBeUndefined();
	});
});

describe('whenHmrRebootSettled', () => {
	it('restores Application.run and keeps the old app when the entry never called it', async () => {
		const dispose = vi.fn();
		reboot.trackHmrMount(dispose);
		reboot.prepareHmrReboot();
		await expect(reboot.whenHmrRebootSettled()).resolves.toBeUndefined();
		expect(app.run).toBe(originalRun);
		expect(dispose).not.toHaveBeenCalled();
	});
});

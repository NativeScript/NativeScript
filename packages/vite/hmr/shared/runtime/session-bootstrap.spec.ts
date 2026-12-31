import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

// @nativescript/core can't evaluate in Node: a stand-in Application whose
// launch the tests drive.
const app = vi.hoisted(() => {
	const listeners = new Set<(args?: unknown) => void>();
	return {
		launchEvent: 'launch',
		started: false,
		launched: false,
		listeners,
		hasLaunched(): boolean {
			return this.launched;
		},
		on(_event: string, listener: (args?: unknown) => void) {
			listeners.add(listener);
		},
		off(_event: string, listener: (args?: unknown) => void) {
			listeners.delete(listener);
		},
		launch() {
			this.launched = true;
			for (const listener of [...listeners]) listener();
		},
	};
});
vi.mock('@nativescript/core/application', () => ({ Application: app }));
vi.mock('@nativescript/core/color', () => ({}));
vi.mock('@nativescript/core/ui', () => ({}));
const runtimeApi = vi.hoisted(() => ({}) as Record<string, unknown>);
vi.mock('ns:module', () => ({ default: runtimeApi }));

import { getGlobalScope } from './global-scope.js';
import { NS_DEV_SYMBOL_KEY, nsDev } from './dev-globals.js';

let startBrowserRuntimeSession: typeof import('./session-bootstrap.js').startBrowserRuntimeSession;
let startAppFromFiles: typeof import('./session-bootstrap.js').startAppFromFiles;

const ORIGIN = 'http://[fd6f:72e:8d34::2]:5173';
const SOURCE = { origin: ORIGIN, token: 'a+b', sessionPath: '/__ns_dev__/session.mjs', importMapPath: '/__ns_dev__/import-map.mjs' };
const URLS = { sessionUrl: `${ORIGIN}/__ns_dev__/session.mjs`, importMapUrl: `${ORIGIN}/__ns_dev__/import-map.mjs` };

const SESSION = {
	clientPath: '/@id/__x00__virtual:ns-dev-client',
	entryPath: '/src/main.ts',
	wsPath: '/vite-hmr',
	wsProtocol: 'vite-hmr',
	platform: 'ios',
} as const;
const CLIENT_URL = `${ORIGIN}${SESSION.clientPath}`;
const ENTRY_URL = `${ORIGIN}${SESSION.entryPath}`;

const LOADER_CONFIG = { importMap: { imports: { '@nativescript/core': '/node_modules/@nativescript/core/index.js' } }, volatilePatterns: ['/@ng/component'] };

function stubRuntime(api: Record<string, unknown>) {
	for (const key of Object.keys(runtimeApi)) delete runtimeApi[key];
	Object.assign(runtimeApi, api);
}

function modules(overrides: Record<string, () => Promise<unknown>> = {}) {
	const imported: string[] = [];
	const startDevClient = vi.fn();
	const importModule = vi.fn(async (url: string) => {
		imported.push(url);
		if (overrides[url]) return overrides[url]();
		if (url === URLS.sessionUrl) return { default: SESSION };
		if (url === URLS.importMapUrl) return { default: LOADER_CONFIG };
		if (url === CLIENT_URL) return { startDevClient };
		return {};
	});
	return { imported, importModule, startDevClient };
}

beforeEach(async () => {
	vi.resetModules();
	app.started = false;
	app.launched = false;
	app.listeners.clear();
	({ startBrowserRuntimeSession, startAppFromFiles } = await import('./session-bootstrap.js'));
});

afterEach(() => {
	vi.restoreAllMocks();
	vi.useRealTimers();
	delete getGlobalScope()[Symbol.for(NS_DEV_SYMBOL_KEY)];
});

describe('startBrowserRuntimeSession', () => {
	it('loads the session and loader config as modules on the origin, installs the import map on it, then starts the dev client and imports the entry', async () => {
		const configureLoader = vi.fn();
		stubRuntime({ configureLoader });
		const startDevClient = vi.fn();
		const { imported, importModule } = modules({
			[CLIENT_URL]: async () => {
				expect(configureLoader).toHaveBeenCalledWith({ ...LOADER_CONFIG, importMap: { imports: { '@nativescript/core': `${ORIGIN}/node_modules/@nativescript/core/index.js` } } });
				return { startDevClient };
			},
		});

		await expect(startBrowserRuntimeSession(SOURCE, false, { importModule })).resolves.toBeUndefined();

		expect(imported.slice(0, 2).sort()).toEqual([URLS.importMapUrl, URLS.sessionUrl].sort());
		expect(imported.slice(2)).toEqual([CLIENT_URL, ENTRY_URL]);
		expect(startDevClient).toHaveBeenCalledWith({ wsUrl: `ws://[fd6f:72e:8d34::2]:5173/vite-hmr?token=a%2Bb`, wsProtocol: 'vite-hmr', entryUrl: ENTRY_URL, origin: ORIGIN });
	});

	it('fails the boot when the dev client module exports no startDevClient', async () => {
		vi.spyOn(console, 'error').mockImplementation(() => {});
		stubRuntime({ configureLoader: vi.fn() });
		const { imported, importModule } = modules({ [CLIENT_URL]: async () => ({}) });
		const failure = await startBrowserRuntimeSession(SOURCE, false, { importModule });
		expect(failure?.message).toContain('startDevClient');
		expect(imported).not.toContain(ENTRY_URL);
	});

	it('loads the session and the loader config concurrently', async () => {
		stubRuntime({ configureLoader: vi.fn() });
		let releaseSession!: () => void;
		const { imported, importModule } = modules({ [URLS.sessionUrl]: () => new Promise((resolve) => (releaseSession = () => resolve({ default: SESSION }))) });
		const boot = startBrowserRuntimeSession(SOURCE, false, { importModule });
		await Promise.resolve();
		expect(imported).toEqual([URLS.sessionUrl, URLS.importMapUrl]);
		releaseSession();
		await boot;
	});

	it('marks boot complete on the tick after the app launches', async () => {
		vi.useFakeTimers();
		stubRuntime({ configureLoader: vi.fn() });
		await startBrowserRuntimeSession(SOURCE, false, modules());
		expect(nsDev().bootComplete).toBeUndefined();
		app.launch();
		expect(nsDev().bootComplete).toBeUndefined();
		await vi.runAllTimersAsync();
		expect(nsDev().bootComplete).toBe(true);
		expect(app.listeners.size).toBe(0);
	});

	it('marks boot complete when the app launched before the entry import', async () => {
		vi.useFakeTimers();
		app.launched = true;
		stubRuntime({ configureLoader: vi.fn() });
		await startBrowserRuntimeSession(SOURCE, false, modules());
		await vi.runAllTimersAsync();
		expect(nsDev().bootComplete).toBe(true);
	});

	it('resolves the failure, without rejecting, when the boot fails before the entry called run', async () => {
		vi.spyOn(console, 'error').mockImplementation(() => {});
		stubRuntime({ configureLoader: vi.fn() });
		const entryError = new Error('boom');
		const failure = await startBrowserRuntimeSession(SOURCE, false, modules({ [ENTRY_URL]: () => Promise.reject(entryError) }));
		expect(failure).toEqual({ message: 'boom', stack: entryError.stack });
		// The fallback screen's launch must not start the HMR client.
		expect(app.listeners.size).toBe(0);
	});

	it('resolves no failure when the entry already called run before failing: the app launches anyway', async () => {
		vi.spyOn(console, 'error').mockImplementation(() => {});
		stubRuntime({ configureLoader: vi.fn() });
		const failure = await startBrowserRuntimeSession(
			SOURCE,
			false,
			modules({
				[ENTRY_URL]: () => {
					app.started = true;
					return Promise.reject(new Error('after run'));
				},
			}),
		);
		expect(failure).toBeUndefined();
	});

	it('fails on a session descriptor missing required fields', async () => {
		vi.spyOn(console, 'error').mockImplementation(() => {});
		stubRuntime({ configureLoader: vi.fn() });
		const { imported, importModule } = modules({ [URLS.sessionUrl]: async () => ({ default: { platform: 'ios' } }) });
		const failure = await startBrowserRuntimeSession(SOURCE, false, { importModule });
		expect(failure?.message).toMatch(/Missing dev session field/);
		expect(imported).not.toContain(ENTRY_URL);
	});

	it('logs the boot timeline when verbose, and stays silent otherwise', async () => {
		const info = vi.spyOn(console, 'info').mockImplementation(() => {});
		stubRuntime({ configureLoader: vi.fn() });
		await startBrowserRuntimeSession(SOURCE, false, modules());
		expect(info).not.toHaveBeenCalled();
		await startBrowserRuntimeSession(SOURCE, true, modules());
		const lines = info.mock.calls.map((call) => String(call[0]));
		expect(lines.some((line) => /^\[ns-boot\] ok total=\d+ms session=\d+ms importMap=\d+ms entry=\d+ms$/.test(line))).toBe(true);
		expect(lines.some((line) => /^\[ns-entry\] entry evaluated t=\d+$/.test(line))).toBe(true);
	});

	it('logs a FAILED timeline line on a failure when verbose', async () => {
		const info = vi.spyOn(console, 'info').mockImplementation(() => {});
		vi.spyOn(console, 'error').mockImplementation(() => {});
		stubRuntime({ configureLoader: vi.fn() });
		await startBrowserRuntimeSession(SOURCE, true, modules({ [URLS.importMapUrl]: () => Promise.reject(new Error('offline')) }));
		expect(info.mock.calls.map((call) => String(call[0])).some((line) => /^\[ns-boot\] FAILED total=\d+ms: offline$/.test(line))).toBe(true);
	});
});

describe('startAppFromFiles', () => {
	const SERVER = { origin: ORIGIN, token: 'a+b' };

	it('starts the dev client on the server the CLI named, as one it can do without, then imports the entry', async () => {
		const order: string[] = [];
		const startDevClient = vi.fn(() => void order.push('client'));
		await expect(startAppFromFiles({ server: SERVER, session: SESSION, startDevClient, importEntry: async () => order.push('entry') })).resolves.toBeUndefined();
		expect(order).toEqual(['client', 'entry']);
		expect(startDevClient).toHaveBeenCalledWith({ wsUrl: `ws://[fd6f:72e:8d34::2]:5173/vite-hmr?token=a%2Bb`, wsProtocol: 'vite-hmr', entryUrl: ENTRY_URL, origin: ORIGIN, optionalServer: true });
	});

	it('imports the entry without a dev client when there is no server', async () => {
		const startDevClient = vi.fn();
		const importEntry = vi.fn(async () => {});
		await expect(startAppFromFiles({ server: undefined, session: SESSION, startDevClient, importEntry })).resolves.toBeUndefined();
		expect(importEntry).toHaveBeenCalledOnce();
		expect(startDevClient).not.toHaveBeenCalled();
	});

	it('resolves with the failure of an entry that threw before the app launched', async () => {
		vi.spyOn(console, 'error').mockImplementation(() => {});
		const failure = await startAppFromFiles({ server: undefined, session: SESSION, startDevClient: vi.fn(), importEntry: () => Promise.reject(new Error('entry threw')) });
		expect(failure?.message).toBe('entry threw');
		expect(app.listeners.size).toBe(0);
	});
});

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createLogger, createServer, type Plugin, type ViteDevServer } from 'vite';
import { afterEach, describe, expect, it, vi } from 'vitest';

vi.mock('./app-restart.js', async (importOriginal) => ({ ...(await importOriginal<typeof import('./app-restart.js')>()), requestAppRestart: vi.fn() }));

import { registerFrameworkFlavor } from '../framework-flavors.js';
import { NS_VITE_EXTENSION_API_VERSION as deviceApiVersion } from '../client/extension.js';
import { NS_RESTART_REQUIRED_EVENT, NS_UPDATE_RERUN_EVENT } from '../shared/protocol.js';
import { createAppRestartRequester, notifyRestartRequired, requestAppRestart } from './app-restart.js';
import { nsEntryBoundaryPlugin } from './entry-boundary.js';
import { NS_VITE_EXTENSION_API_VERSION, devClientModulesFor, devServerUpdateObserverFor, registerDevClientModule, registerDevServerUpdateObserver, type DevServerUpdateObserver } from './extension.js';
import { nsRerunPlugin } from './update-gate.js';
import { createNsDevClientModuleCode, nsHmrClientVitePlugin, resolveOncePerProcessViteUrlPrefixes } from './vite-plugin.js';

const throwing = (calls: string[]): DevServerUpdateObserver => ({
	updateAnnounced: () => {
		calls.push('updateAnnounced');
		throw new Error('announced');
	},
	updateRejected: () => {
		calls.push('updateRejected');
		throw new Error('rejected');
	},
	restartRequested: () => {
		calls.push('restartRequested');
		throw new Error('restart');
	},
});

describe('dev server update observer', () => {
	it('logs a throwing method instead of throwing', () => {
		const logger = { error: vi.fn() };
		const server = { config: { logger } };
		const calls: string[] = [];
		const remove = registerDevServerUpdateObserver(server, throwing(calls));
		expect(() => devServerUpdateObserverFor(server)!.updateAnnounced({ timestamp: 1, changed: [], rerun: [] })).not.toThrow();
		expect(() => devServerUpdateObserverFor(server)!.updateRejected({ message: 'x', stack: '' }, [])).not.toThrow();
		expect(() => devServerUpdateObserverFor(server)!.restartRequested('r')).not.toThrow();
		expect(calls).toEqual(['updateAnnounced', 'updateRejected', 'restartRequested']);
		expect(logger.error).toHaveBeenCalledTimes(3);
		expect(logger.error.mock.calls[0][0]).toContain('updateAnnounced');

		remove();
		expect(devServerUpdateObserverFor(server)).toBeUndefined();
	});

	it('skips the methods an observer leaves out', () => {
		const logger = { error: vi.fn() };
		const server = { config: { logger } };
		const announced = vi.fn();
		registerDevServerUpdateObserver(server, { updateAnnounced: announced });
		const all = devServerUpdateObserverFor(server)!;
		all.updateAnnounced({ timestamp: 1, changed: [], rerun: [] });
		all.updateRejected({ message: 'x', stack: '' }, []);
		all.restartRequested('r');
		expect(announced).toHaveBeenCalledOnce();
		expect(logger.error).not.toHaveBeenCalled();
	});

	describe('with two observers', () => {
		const recorder = (calls: string[], name: string): DevServerUpdateObserver => ({
			updateAnnounced: () => calls.push(`${name}:updateAnnounced`),
			updateRejected: () => calls.push(`${name}:updateRejected`),
			restartRequested: () => calls.push(`${name}:restartRequested`),
		});

		it('calls each in registration order, once however often it was registered', () => {
			const server = { config: { logger: { error: vi.fn() } } };
			const calls: string[] = [];
			const first = recorder(calls, 'first');
			registerDevServerUpdateObserver(server, first);
			registerDevServerUpdateObserver(server, recorder(calls, 'second'));
			registerDevServerUpdateObserver(server, first);
			devServerUpdateObserverFor(server)!.updateAnnounced({ timestamp: 1, changed: [], rerun: [] });
			devServerUpdateObserverFor(server)!.restartRequested('r');
			expect(calls).toEqual(['first:updateAnnounced', 'second:updateAnnounced', 'first:restartRequested', 'second:restartRequested']);
		});

		it('removes only the one whose remover runs', () => {
			const server = { config: { logger: { error: vi.fn() } } };
			const calls: string[] = [];
			const removeFirst = registerDevServerUpdateObserver(server, recorder(calls, 'first'));
			const removeSecond = registerDevServerUpdateObserver(server, recorder(calls, 'second'));
			removeFirst();
			removeFirst();
			devServerUpdateObserverFor(server)!.updateRejected({ message: 'x', stack: '' }, []);
			expect(calls).toEqual(['second:updateRejected']);
			removeSecond();
			expect(devServerUpdateObserverFor(server)).toBeUndefined();
		});

		it('still calls the other when one throws, logging the failure', () => {
			const logger = { error: vi.fn() };
			const server = { config: { logger } };
			const calls: string[] = [];
			registerDevServerUpdateObserver(server, throwing(calls));
			registerDevServerUpdateObserver(server, recorder(calls, 'healthy'));
			devServerUpdateObserverFor(server)!.updateAnnounced({ timestamp: 1, changed: [], rerun: [] });
			expect(calls).toEqual(['updateAnnounced', 'healthy:updateAnnounced']);
			expect(logger.error).toHaveBeenCalledOnce();
		});

		it('are kept per dev server', () => {
			const calls: string[] = [];
			const one = { config: {} };
			registerDevServerUpdateObserver(one, recorder(calls, 'one'));
			expect(devServerUpdateObserverFor({ config: {} })).toBeUndefined();
			expect(devServerUpdateObserverFor(undefined)).toBeUndefined();
		});
	});

	it('keeps the restart request when the observer throws', () => {
		const run = (observer: DevServerUpdateObserver | undefined) => {
			const server = { config: { logger: { error: vi.fn() } }, ws: { send: vi.fn() } } as any;
			if (observer) registerDevServerUpdateObserver(server, observer);
			const send = vi.fn();
			const requester = createAppRestartRequester({ send, notifyDevices: (data) => notifyRestartRequired(server, data), log: vi.fn() });
			requester.request('a.ts changed');
			requester.flush();
			return { deviceSends: server.ws.send.mock.calls, cliSends: send.mock.calls };
		};
		const calls: string[] = [];
		const withThrowing = run(throwing(calls));
		expect(calls).toEqual(['restartRequested']);
		expect(withThrowing).toEqual(run(undefined));
		expect(withThrowing.deviceSends).toEqual([[NS_RESTART_REQUIRED_EVENT, { reason: 'a.ts changed' }]]);
		expect(withThrowing.cliSends).toEqual([[{ type: 'nativescript:restart', reason: 'a.ts changed' }]]);
	});

	describe('on a real Vite server with the update gate', () => {
		let root: string;
		let server: ViteDevServer;

		afterEach(async () => {
			await server?.close();
			fs.rmSync(root, { recursive: true, force: true });
		});

		async function editFailThenFix(observer: DevServerUpdateObserver | undefined) {
			const files: Record<string, string> = {
				'package.json': JSON.stringify({ main: 'main.js' }),
				'fw.js': 'export function dispose() {}\nexport function settled() {}\n',
				'main.js': "import { one } from './one.js';\nexport const app = [one];\n",
				'one.js': "export const one = 'a';\n",
			};
			root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ns-extension-')));
			for (const [name, content] of Object.entries(files)) fs.writeFileSync(path.join(root, name), content);
			const flavor = 'extension-spec';
			registerFrameworkFlavor({ flavor, server: { flavor, entryBoundary: { module: './fw.js', dispose: 'dispose', settled: 'settled' } } });
			const order: string[] = [];
			const sent: any[] = [];
			const capture: Plugin = {
				name: 'capture-sends',
				configureServer(s) {
					Object.defineProperty(s.ws, 'clients', { value: new Set([{}]), configurable: true });
					const original = s.ws.send.bind(s.ws) as (...args: any[]) => void;
					(s.ws as any).send = (...args: any[]) => {
						const payload = typeof args[0] === 'string' ? { type: 'custom', event: args[0], data: args[1] } : args[0];
						sent.push(payload);
						order.push(payload.type === 'custom' ? payload.event : payload.type);
						return original(...args);
					};
					if (observer) {
						registerDevServerUpdateObserver(s, {
							updateAnnounced: (data) => (order.push('observer:updateAnnounced'), observer.updateAnnounced(data)),
							updateRejected: (error, changed) => (order.push('observer:updateRejected'), observer.updateRejected(error, changed)),
							restartRequested: (reason) => observer.restartRequested(reason),
						});
					}
				},
			};
			server = await createServer({
				root,
				configFile: false,
				logLevel: 'silent',
				appType: 'custom',
				optimizeDeps: { noDiscovery: true, include: [] },
				server: { middlewareMode: true, ws: false, watch: null },
				plugins: [capture, nsRerunPlugin({ flavor }), nsEntryBoundaryPlugin({ flavor })!],
			});
			for (const name of ['main.js', 'one.js']) await server.environments.client.transformRequest(`/${name}`);

			const edit = async (content: string) => {
				const before = sent.length;
				const file = path.join(root, 'one.js');
				fs.writeFileSync(file, content);
				server.watcher.emit('change', file);
				await expect.poll(() => sent.slice(before).some((p) => p?.type === 'update' || p?.type === 'error'), { timeout: 5000 }).toBe(true);
				await new Promise((r) => setTimeout(r, 50));
			};
			await edit("import { gone } from './gone.js';\nexport const one = gone;\n");
			await edit("export const one = 'b';\n");
			const shape = sent.map((p) => (p.type === 'custom' ? { event: p.event, changed: p.data.changed, rerun: p.data.rerun } : p.type === 'error' ? { type: 'error', message: p.err.message.replace(path.basename(root), '<root>') } : { type: p.type, paths: p.updates?.map((u: any) => u.path) }));
			await server.close();
			fs.rmSync(root, { recursive: true, force: true });
			return { shape, order };
		}

		it('sends the same payloads when the observer throws, and reports a rejection after its error payload', async () => {
			const plain = await editFailThenFix(undefined);
			const calls: string[] = [];
			const observed = await editFailThenFix(throwing(calls));
			expect(plain.shape.map((p: any) => p.type ?? p.event)).toEqual(['error', NS_UPDATE_RERUN_EVENT, 'update']);
			expect(observed.shape).toEqual(plain.shape);
			expect(calls).toEqual(['updateRejected', 'updateAnnounced']);
			expect(observed.order).toEqual(['error', 'observer:updateRejected', NS_UPDATE_RERUN_EVENT, 'observer:updateAnnounced', 'update']);
			expect(requestAppRestart).not.toHaveBeenCalled();
		});
	});
});

describe('dev client modules', () => {
	it('are imported by the dev client before it starts the HMR client', () => {
		const code = createNsDevClientModuleCode({ root: '/app' }, ['@scope/extension/device']);
		const specifiers = [...code.matchAll(/\bfrom '([^']+)'|import\(['"]([^'"]+)['"]\)/g)].map((m) => m[1] ?? m[2]);
		expect(specifiers).toEqual(['@nativescript/vite/hmr/shared/runtime/dev-globals.js', '@scope/extension/device', '@nativescript/vite/hmr/client/index.js']);
		expect(code).toContain(`import("@scope/extension/device").catch((error) => console.error("[ns-dev-client] failed to load @scope/extension/device", error)),`);
		expect(code).toContain(".then(() => import('@nativescript/vite/hmr/client/index.js'))");
	});

	it('leave the dev client unchanged when none is registered', () => {
		const unchanged = [
			"import { nsDev } from '@nativescript/vite/hmr/shared/runtime/dev-globals.js';",
			'',
			'const serverOptions = {"root":"/app"};',
			'',
			'export function startDevClient(deviceOptions) {',
			'\tconst startOptions = { ...serverOptions, ...deviceOptions };',
			'\t// The HMR socket opens only once the app has booted: socket traffic racing',
			'\t// the boot-time module fetches has crashed the native runtime.',
			'\tfunction startHmrClientAfterBoot() {',
			'\t\tif (!nsDev().bootComplete) {',
			'\t\t\tsetTimeout(startHmrClientAfterBoot, 100);',
			'\t\t\treturn;',
			'\t\t}',
			"\t\timport('@nativescript/vite/hmr/client/index.js')",
			'\t\t\t.then((mod) => mod.start(startOptions))',
			"\t\t\t.catch((error) => console.error('[ns-dev-client] failed to start the HMR client', error));",
			'\t}',
			'\tstartHmrClientAfterBoot();',
			'}',
			'',
		].join('\n');
		expect(createNsDevClientModuleCode({ root: '/app' })).toBe(unchanged);
		expect(createNsDevClientModuleCode({ root: '/app' }, [])).toBe(unchanged);
	});

	it('register once per specifier, serve their package and restart the app on an edit under it', async () => {
		const server = {
			config: { root: '/repo/app', server: { fs: { allow: ['/repo/app'] } } },
			environments: { client: { pluginContainer: { resolveId: async () => ({ id: '/repo/app/node_modules/@nativescript/core/index.js' }) } } },
		} as any;
		expect(devClientModulesFor(server)).toEqual([]);
		registerDevClientModule(server, { specifier: '@scope/extension/device', packageDir: '/repo/packages/extension' });
		registerDevClientModule(server, { specifier: '@scope/extension/device', packageDir: '/repo/packages/extension' });
		expect(devClientModulesFor(server)).toEqual([{ specifier: '@scope/extension/device', packageDir: '/repo/packages/extension' }]);
		expect(server.config.server.fs.allow).toContain('/repo/packages/extension');
		const prefixes = await resolveOncePerProcessViteUrlPrefixes(server);
		expect(prefixes[0]).toBe('/node_modules/@nativescript/core/');
		expect(prefixes.at(-1)).toBe('/@fs/repo/packages/extension/');
		expect(prefixes).toHaveLength(3);
	});

	it('are shared with a second copy of this module, as a symlinked install loads one', async () => {
		vi.resetModules();
		const copy = await import('./extension.js');
		expect(copy.registerDevClientModule).not.toBe(registerDevClientModule);
		const server = { config: { root: '/repo/app', server: { fs: { allow: [] } } } } as any;
		const observer = throwing([]);
		copy.registerDevClientModule(server, { specifier: '@scope/extension/device', packageDir: '/repo/packages/extension' });
		copy.registerDevServerUpdateObserver(server, observer);
		expect(devClientModulesFor(server)).toEqual([{ specifier: '@scope/extension/device', packageDir: '/repo/packages/extension' }]);
		expect(devServerUpdateObserverFor(server)).toBeDefined();
	});

	describe('on a real Vite server', () => {
		const packageDir = fileURLToPath(new URL('../../', import.meta.url)).replace(/\/$/, '');
		const devClientId = '\0virtual:ns-dev-client';
		let root: string;
		let server: ViteDevServer;

		afterEach(async () => {
			await server?.close();
			fs.rmSync(root, { recursive: true, force: true });
		});

		async function startServer(options: { specifiers?: string[]; alias?: { find: RegExp; replacement: string }[] } = {}) {
			root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ns-dev-client-modules-')));
			const files: Record<string, string> = {
				'package.json': JSON.stringify({ name: 'app', main: 'main.js' }),
				'node_modules/good-ext/package.json': JSON.stringify({ name: 'good-ext', exports: { './device': './device.js' } }),
				'node_modules/good-ext/device.js': 'export {};\n',
				'node_modules/partial-ext/package.json': JSON.stringify({ name: 'partial-ext', exports: { './other': './other.js' } }),
				'node_modules/partial-ext/other.js': 'export {};\n',
			};
			for (const [name, content] of Object.entries(files)) {
				fs.mkdirSync(path.dirname(path.join(root, name)), { recursive: true });
				fs.writeFileSync(path.join(root, name), content);
			}
			const warnings: string[] = [];
			const loads = { count: 0 };
			const customLogger = { ...createLogger('silent'), warn: (message: string) => void warnings.push(message) };
			const register: Plugin = {
				name: 'register-dev-client-modules',
				enforce: 'pre',
				configureServer(s) {
					for (const specifier of options.specifiers ?? []) {
						registerDevClientModule(s, { specifier, packageDir: path.join(root, 'node_modules', specifier.split('/')[0]) });
					}
				},
				load(id) {
					if (id === devClientId) loads.count++;
					return null;
				},
			};
			server = await createServer({
				root,
				configFile: false,
				customLogger,
				appType: 'custom',
				resolve: { alias: [{ find: /^@nativescript\/vite\/(.*)\.js$/, replacement: `${packageDir}/$1.ts` }, ...(options.alias ?? [])] },
				optimizeDeps: { noDiscovery: true, include: [] },
				server: { middlewareMode: true, ws: false, watch: null },
				plugins: [register, nsHmrClientVitePlugin({ platform: 'ios' })],
			});
			return { warnings, loads, skipped: () => warnings.filter((message) => message.includes('dev client module')) };
		}

		it('leaves one that does not resolve out of the dev client, with one warning naming it however often it loads', async () => {
			const { loads, skipped } = await startServer({
				specifiers: ['missing-ext/device', 'good-ext/device', 'partial-ext/device', 'aliased-ext/device'],
				alias: [{ find: /^aliased-ext\/device$/, replacement: 'nowhere-ext/device' }],
			});
			const client = server.environments.client;

			const result = await client.transformRequest('virtual:ns-dev-client');
			expect(result?.code).toContain('/node_modules/good-ext/device.js');
			for (const name of ['missing-ext', 'partial-ext', 'aliased-ext', 'nowhere-ext']) expect(result?.code).not.toContain(name);
			const loadsBefore = loads.count;
			client.moduleGraph.invalidateModule(client.moduleGraph.getModuleById(devClientId)!);
			await client.transformRequest('virtual:ns-dev-client');
			expect(loads.count).toBeGreaterThan(loadsBefore);

			expect(skipped()).toHaveLength(3);
			for (const specifier of ['missing-ext/device', 'partial-ext/device', 'aliased-ext/device']) {
				expect(skipped().filter((message) => message.includes(specifier))).toHaveLength(1);
			}
		});

		it('loads the dev client synchronously when none is registered', async () => {
			await startServer();
			const plugin = server.config.plugins.find((entry) => entry.name === 'ns-hmr-client')!;
			const load = plugin.load as (this: unknown, id: string) => unknown;
			const code = load.call({ resolve: vi.fn() }, devClientId);
			expect(typeof code).toBe('string');
			expect(code).toBe(createNsDevClientModuleCode({ root }));
		});
	});
});

describe('NS_VITE_EXTENSION_API_VERSION', () => {
	it('is the same on the dev server and the device', () => {
		expect(deviceApiVersion).toBe(NS_VITE_EXTENSION_API_VERSION);
	});
});

import { describe, it, expect, vi } from 'vitest';

import { allowDeviceHost, allowServedDirs, corePackageDir, createNsDevClientModuleCode, createNsDevSessionDescriptor, nsViteClientPlugin, resolveViteHmrWsEndpoint, type ViteHmrWsConfig } from './vite-plugin.js';

function wsConfig(server: Partial<ViteHmrWsConfig['server']> & { ws?: unknown }, extra: Partial<Pick<ViteHmrWsConfig, 'base'>> = {}): ViteHmrWsConfig {
	return { base: '/', ...extra, server: { port: 5173, ...server } } as ViteHmrWsConfig;
}

describe('resolveViteHmrWsEndpoint', () => {
	it('joins base and the ws path', () => {
		expect(resolveViteHmrWsEndpoint(wsConfig({ ws: { path: '/vite-hmr' } }))).toEqual({ wsPath: '/vite-hmr' });
		expect(resolveViteHmrWsEndpoint(wsConfig({ ws: { path: 'vite-hmr' } }, { base: '/app/' }))).toEqual({ wsPath: '/app/vite-hmr' });
		expect(resolveViteHmrWsEndpoint(wsConfig({}))).toEqual({ wsPath: '/' });
	});

	it('names the ws port only when it differs from the server port', () => {
		expect(resolveViteHmrWsEndpoint(wsConfig({ port: 8443, ws: { path: '/vite-hmr', port: 24678 } }))).toEqual({ wsPath: '/vite-hmr', wsPort: 24678 });
		expect(resolveViteHmrWsEndpoint(wsConfig({ ws: { path: '/vite-hmr', clientPort: 24679, port: 24678 } }))).toEqual({ wsPath: '/vite-hmr', wsPort: 24679 });
		expect(resolveViteHmrWsEndpoint(wsConfig({ ws: { path: '/vite-hmr', port: 5173 } }))).toEqual({ wsPath: '/vite-hmr' });
	});
});

describe('pinWebSocketToken', () => {
	async function freshPin() {
		// The pinned token is module state.
		vi.resetModules();
		return (await import('./vite-plugin.js')).pinWebSocketToken;
	}

	it("keeps the process's first token for every later config", async () => {
		const pinWebSocketToken = await freshPin();
		const first = { webSocketToken: 'first' };
		const restarted = { webSocketToken: 'minted-on-restart' };
		pinWebSocketToken(first, {});
		pinWebSocketToken(restarted, {});
		expect(first.webSocketToken).toBe('first');
		expect(restarted.webSocketToken).toBe('first');
	});

	it('pins the token the CLI hands in as NS_HMR_TOKEN, across restarts', async () => {
		const pinWebSocketToken = await freshPin();
		const first = { webSocketToken: 'random-1' };
		const restarted = { webSocketToken: 'random-2' };
		pinWebSocketToken(first, { NS_HMR_TOKEN: 'from-cli' });
		pinWebSocketToken(restarted, { NS_HMR_TOKEN: 'from-cli' });
		expect(first.webSocketToken).toBe('from-cli');
		expect(restarted.webSocketToken).toBe('from-cli');
	});

	it('keeps the random token when NS_HMR_TOKEN is empty', async () => {
		const pinWebSocketToken = await freshPin();
		const config = { webSocketToken: 'random-1' };
		pinWebSocketToken(config, { NS_HMR_TOKEN: '' });
		expect(config.webSocketToken).toBe('random-1');
	});
});

describe('createNsDevSessionDescriptor', () => {
	it('describes the session with root-relative paths only', () => {
		const descriptor = createNsDevSessionDescriptor({
			projectRoot: '/Users/test/app',
			ws: { wsPath: '/vite-hmr' },
			platform: 'ios',
			mainEntryPathname: '/src/main.ts',
		});

		expect(descriptor).toEqual({
			entryPath: '/src/main.ts',
			clientPath: '/@id/__x00__virtual:ns-dev-client',
			wsPath: '/vite-hmr',
			wsProtocol: 'vite-hmr',
			platform: 'ios',
		});
	});

	it('carries a separate ws port', () => {
		expect(createNsDevSessionDescriptor({ projectRoot: '/app', ws: { wsPath: '/vite-hmr', wsPort: 24678 }, platform: 'android', mainEntryPathname: '/src/main.ts' })).toMatchObject({ wsPath: '/vite-hmr', wsPort: 24678 });
	});
});

describe('corePackageDir', () => {
	it('cuts an installed core entry at the package directory', () => {
		expect(corePackageDir('/app/node_modules/@nativescript/core/index.js')).toBe('/app/node_modules/@nativescript/core');
	});

	it('uses the entry directory for a workspace core', () => {
		expect(corePackageDir('/repo/packages/core/index.ts')).toBe('/repo/packages/core');
	});
});

const SERVER_OPTIONS = { root: '/Users/test/app' };

describe('createNsDevClientModuleCode', () => {
	it("exports startDevClient, which starts the HMR client with the device's options and the server's once boot completes", () => {
		const code = createNsDevClientModuleCode(SERVER_OPTIONS);
		expect(code).toContain(`const serverOptions = ${JSON.stringify(SERVER_OPTIONS)};`);
		expect(code).toContain('export function startDevClient(deviceOptions) {');
		expect(code).toContain('const startOptions = { ...serverOptions, ...deviceOptions };');
		expect(code).toContain("import('@nativescript/vite/hmr/client/index.js')");
		expect(code).toContain('.then((mod) => mod.start(startOptions))');
		expect(code).toContain('if (!nsDev().bootComplete) {');
		expect(code).not.toContain('WebSocket');
	});

	it('starts the HMR client once booted, with no launch-notification replay and no stylesheet', () => {
		const code = createNsDevClientModuleCode(SERVER_OPTIONS);
		expect(code).toContain('startHmrClientAfterBoot();\n');
		expect(code).not.toContain('LaunchNotification');
		expect(code).not.toContain('Css');
	});

	it('names every import by bare specifier, for import analysis to write its URL', () => {
		const code = createNsDevClientModuleCode(SERVER_OPTIONS);
		const specifiers = [...code.matchAll(/\bfrom '([^']+)'|import\('([^']+)'\)/g)].map((m) => m[1] ?? m[2]);
		expect(specifiers).toEqual(['@nativescript/vite/hmr/shared/runtime/dev-globals.js', '@nativescript/vite/hmr/client/index.js']);
	});
});

describe('createNsDevClientModuleCode for an app that boots from its files', () => {
	it('exports bootAppFiles, which carries the session', () => {
		const session = createNsDevSessionDescriptor({ projectRoot: '/app', ws: { wsPath: '/vite-hmr' }, platform: 'ios', mainEntryPathname: '/src/main.ts' });
		const code = createNsDevClientModuleCode(SERVER_OPTIONS, { session, verbose: false });
		expect(code).toContain('export function bootAppFiles(server, importEntry) {');
		expect(code).toContain(`session: ${JSON.stringify(session)}`);
		expect(createNsDevClientModuleCode(SERVER_OPTIONS)).not.toContain('bootAppFiles');
	});
});

describe('nsHmrClientVitePlugin middleware', () => {
	async function serve(pathname: string) {
		// A fresh module instance: the pinned webSocketToken is module state.
		vi.resetModules();
		const { nsHmrClientVitePlugin } = await import('./vite-plugin.js');
		const middlewares: Array<(req: any, res: any, next: () => void) => unknown> = [];
		const server: any = {
			config: { root: '/app', base: '/', webSocketToken: 'tok-1', define: {}, logger: { info: () => {}, warn: () => {}, error: () => {} }, server: { port: 5173, ws: { path: '/vite-hmr' }, fs: { allow: [] }, allowedHosts: [] } },
			middlewares: { use: (fn: any) => middlewares.push(fn), stack: [] },
			watcher: { on: () => {} },
			ws: { send: () => {} },
			environments: { client: { pluginContainer: { resolveId: async () => ({ id: '/app/node_modules/@nativescript/core/index.js' }) } } },
		};
		const plugin = nsHmrClientVitePlugin({ platform: 'android' });
		(plugin.configResolved as any)(server.config);
		(plugin.configureServer as any)(server);
		let body = '';
		const res: any = { setHeader: () => {}, end: (chunk: string) => (body = chunk) };
		const req = { url: pathname, method: 'GET', headers: { host: 'evil.example:9999' } };
		for (const middleware of middlewares) {
			let calledNext = false;
			await middleware(req, res, () => (calledNext = true));
			if (!calledNext) break;
		}
		return body;
	}

	it('serves the session with paths only: no origin, no Host header, no token', async () => {
		const body = await serve('/__ns_dev__/session.mjs');
		const session = JSON.parse(/^export default ([\s\S]*);\n$/.exec(body)![1]);
		expect(session).toMatchObject({ entryPath: '/src/app.ts', clientPath: '/@id/__x00__virtual:ns-dev-client', wsPath: '/vite-hmr', wsProtocol: 'vite-hmr' });
		expect(body).not.toMatch(/(?:https?|wss?):\/\//);
		expect(body).not.toContain('evil.example');
		expect(body).not.toContain('tok-1');
	});
});

describe('nsViteClientPlugin', () => {
	it("answers Vite's aliased /@vite/client id with the NativeScript client, in the client environment only", async () => {
		const plugin = nsViteClientPlugin();
		const aliased = '/@fs/repo/node_modules/vite/dist/client/client.mjs';
		(plugin.configResolved as any)({
			root: '/app',
			resolve: {
				alias: [
					{ find: /^\/?@vite\/env/, replacement: '/@fs/repo/node_modules/vite/dist/client/env.mjs' },
					{ find: /^\/?@vite\/client/, replacement: aliased },
				],
			},
		});
		const resolve = async (specifier: string) => ({ id: `/app/node_modules/${specifier}?v=abc` });
		const resolveId = (id: string, environment = 'client') => (plugin.resolveId as any).call({ environment: { name: environment }, resolve }, id, undefined, {});
		expect(await resolveId(aliased)).toBe('/app/node_modules/@nativescript/vite/hmr/client/thin-vite-client.js');
		expect(await resolveId('/@vite/client')).toBe('/app/node_modules/@nativescript/vite/hmr/client/thin-vite-client.js');
		expect(await resolveId('/@fs/repo/node_modules/vite/dist/client/env.mjs')).toBeNull();
		expect(await resolveId(aliased, 'ssr')).toBeNull();
	});
});

describe('allowServedDirs', () => {
	it('adds each directory once, without a trailing slash', () => {
		const config = { server: { fs: { allow: ['/app'] } } };
		allowServedDirs(config, ['/does-not-exist/pkg/', '/does-not-exist/pkg']);
		expect(config.server.fs.allow).toEqual(['/app', '/does-not-exist/pkg']);
	});
});

describe('allowDeviceHost', () => {
	it('allows an NS_HMR_HOST hostname, with or without a port', () => {
		const config = { server: { allowedHosts: [] as string[] | true } };
		allowDeviceHost(config, 'dev-mac.local:5173');
		allowDeviceHost(config, 'dev-mac.local');
		expect(config.server.allowedHosts).toEqual(['dev-mac.local']);
	});

	it('leaves IPs, unset hosts and allowedHosts: true alone', () => {
		const config = { server: { allowedHosts: [] as string[] | true } };
		allowDeviceHost(config, '192.168.1.5');
		allowDeviceHost(config, '[::1]:5173');
		allowDeviceHost(config, undefined);
		expect(config.server.allowedHosts).toEqual([]);
		const open = { server: { allowedHosts: true as const } };
		allowDeviceHost(open, 'dev-mac.local');
		expect(open.server.allowedHosts).toBe(true);
	});
});

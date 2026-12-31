import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('./app-files.js', () => ({ closeAppFiles: vi.fn(), startAppFiles: vi.fn(() => ({ update: vi.fn() })) }));
vi.mock('./app-restart.js', () => ({ cliLaunchesAppAfterServerStart: () => false, requestAppRestart: vi.fn(), setAppRestartHandler: vi.fn() }));
vi.mock('./dev-output.js', () => ({ isInitialOutputSent: vi.fn(), startDevOutput: vi.fn() }));
vi.mock('./offline-fallback-build.js', () => ({ removeOfflineFallback: vi.fn(), startOfflineFallbackBuild: vi.fn() }));
vi.mock('./offline-snapshot.js', () => ({ startOfflineSnapshot: vi.fn() }));

import { nativescriptDevServer, type NativeScriptDevServerOptions } from '../../helpers/dev-server-options.js';
import { closeAppFiles, startAppFiles } from './app-files.js';
import { setAppRestartHandler } from './app-restart.js';
import { startDevOutput } from './dev-output.js';
import { removeOfflineFallback, startOfflineFallbackBuild } from './offline-fallback-build.js';
import { startOfflineSnapshot } from './offline-snapshot.js';
import { nsHmrClientVitePlugin } from './vite-plugin.js';

function configure(options: NativeScriptDevServerOptions) {
	const server: any = {
		config: { root: '/app', base: '/', plugins: [nativescriptDevServer(options)], webSocketToken: 'tok-1', define: {}, logger: { info: () => {}, warn: () => {}, error: () => {} }, server: { port: 5173, ws: { path: '/vite-hmr' }, fs: { allow: [] }, allowedHosts: [] } },
		middlewares: { use: () => {}, stack: [] },
		watcher: { on: () => {} },
		ws: { send: () => {}, on: () => {} },
		environments: { client: { pluginContainer: { resolveId: async () => ({ id: '/app/node_modules/@nativescript/core/index.js' }) } } },
	};
	const plugin = nsHmrClientVitePlugin({ platform: 'ios', devOutput: { platform: 'ios', outDir: '/app/dist' } });
	(plugin.configResolved as any)(server.config);
	(plugin.configureServer as any)(server);
}

describe('what the dev server writes for the app', () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it('with bootFromFiles: the app and no offline fallback, and restarts it through its files', () => {
		configure({ bootFromFiles: true, offlineFallback: 'build' });
		const appFiles = vi.mocked(startAppFiles).mock.results[0].value;
		expect(Object.keys(vi.mocked(startAppFiles).mock.calls[0][1].roots())).toEqual(['env.mjs', 'boot.mjs', 'client.mjs', 'main.mjs']);
		expect(vi.mocked(startDevOutput).mock.calls[0][3]).toBe(appFiles);
		for (const start of [startOfflineSnapshot, startOfflineFallbackBuild, removeOfflineFallback]) expect(start).not.toHaveBeenCalled();
		const handler = vi.mocked(setAppRestartHandler).mock.lastCall![0]!;
		handler('r', { ifChanged: true });
		handler('r', { ifChanged: false });
		expect(appFiles.update.mock.calls).toEqual([[{ reason: 'r', force: false }], [{ reason: 'r', force: true }]]);
	});

	it('without it: the offline fallback, also after a server that wrote the app', () => {
		configure({});
		expect(startAppFiles).not.toHaveBeenCalled();
		expect(closeAppFiles).toHaveBeenCalledOnce();
		expect(vi.mocked(setAppRestartHandler).mock.calls).toEqual([[undefined]]);
		expect(vi.mocked(startDevOutput).mock.calls[0][3]).toBeUndefined();
		expect(startOfflineSnapshot).toHaveBeenCalledOnce();
	});
});

import { initSync, parse } from 'es-module-lexer';
import path from 'node:path';
import type { Plugin } from 'vite';
import { readDevServerOptions } from '../../helpers/dev-server-options.js';
import { useFirst } from './device-requests.js';
import { transformIdForViteUrl, viteUrlForFile } from './vite-url.js';

initSync();

/** How long the device must have requested nothing before the next file is warmed. */
const DEVICE_QUIET_MS = 500;

/**
 * Transforms the `warmupAfterLaunch` files and their static imports once the
 * app has launched, one file at a time and only while the device requests
 * nothing: Vite's own `server.warmup` runs ahead of the launch and delays it.
 */
export function nsWarmupAfterLaunchPlugin(options: { quietMs?: number } = {}): Plugin {
	const quietMs = options.quietMs ?? DEVICE_QUIET_MS;

	return {
		name: 'nativescript-warmup-after-launch',
		apply: 'serve',
		configureServer(server) {
			const files = readDevServerOptions(server.config).warmupAfterLaunch ?? [];
			if (!files.length) return;
			const { root, logger } = server.config;
			const environment = server.environments.client;

			let activeRequests = 0;
			let lastActivityAt = 0;
			useFirst(server.middlewares, (_req, res, next) => {
				activeRequests++;
				res.once('close', () => {
					activeRequests--;
					lastActivityAt = Date.now();
				});
				next();
			});
			const deviceQuiet = async () => {
				for (;;) {
					const remaining = activeRequests ? quietMs : lastActivityAt + quietMs - Date.now();
					if (remaining <= 0) return;
					await new Promise((resolve) => setTimeout(resolve, remaining));
				}
			};

			const warm = async (specifier: string, seen: Set<string>): Promise<void> => {
				const requested = transformIdForViteUrl(decodeURI(specifier));
				const known = await environment.moduleGraph.getModuleByUrl(requested);
				// The graph's URL lacks the `?import` a specifier may carry.
				const url = known ? transformIdForViteUrl(known.url) : requested;
				if (known?.transformResult || seen.has(url)) return;
				seen.add(url);
				await environment.warmupRequest(url);
				const code = (await environment.moduleGraph.getModuleByUrl(url))?.transformResult?.code;
				if (!code) return;
				// Vite transforms these on its own, without a promise to wait on.
				const imports = parse(code)[0].filter((imp) => imp.d === -1 && imp.n?.startsWith('/'));
				await Promise.all(imports.map((imp) => warm(imp.n!, seen)));
			};

			const warmAll = async () => {
				for (const file of files) {
					await deviceQuiet();
					const started = Date.now();
					const seen = new Set<string>();
					await warm(encodeURI(viteUrlForFile(path.resolve(root, file), root)), seen);
					if (seen.size) logger.info(`[NativeScript] warmed up ${file} in ${Date.now() - started} ms`, { timestamp: true });
				}
			};

			let running: Promise<void> | undefined;
			// The device's HMR client connects once the app has launched.
			server.ws.on('vite:client:connect', () => {
				lastActivityAt = Date.now();
				running ??= warmAll()
					.catch((error) => logger.warn(`[NativeScript] warm-up failed: ${error?.message ?? error}`, { timestamp: true }))
					.finally(() => (running = undefined));
			});
		},
	};
}

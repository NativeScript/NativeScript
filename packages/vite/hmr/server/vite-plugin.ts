import type { Logger, Plugin, ResolvedConfig, ViteDevServer } from 'vite';
import fs from 'node:fs';
import net from 'node:net';
import path from 'path';
import { VITE_HMR_WS_PROTOCOL, type NsDevPlatform, type NsDevSessionDescriptor } from '../shared/runtime/browser-runtime-contract.js';
import { deviceUrlForGraphUrl, viteUrlForFile } from './vite-url.js';
import { NS_DEV_SESSION_PATH } from './dev-routes.js';
import { registerDevBootRoutes } from './dev-boot-routes.js';
import { createDeviceRequestMiddleware, useFirst } from './device-requests.js';
import { DEV_BOOT_RESOLVED } from '../../helpers/dev-boot-bundle.js';
import { DEV_INSPECTOR_RESOLVED } from '../../helpers/inspector-entry.js';
import { startDevOutput, type DevOutputOptions } from './dev-output.js';
import { startOfflineSnapshot } from './offline-snapshot.js';
import { removeOfflineFallback, startOfflineFallbackBuild } from './offline-fallback-build.js';
import { readDevServerOptions, resolveOfflineFallback } from '../../helpers/dev-server-options.js';
import { devClientModulesFor, type DevClientModule } from './extension.js';
import { fileURLToPath } from 'node:url';

const runtimeFile = (relToHmrServer: string) => fileURLToPath(new URL(relToHmrServer, import.meta.url));

/** This package's directory (`@nativescript/vite`), as the running copy is installed. */
export const nsVitePackageDir = (): string => runtimeFile('../../');

/** The `@nativescript/core` entry file as the client environment resolves it. */
export async function resolveCoreEntryFile(server: Pick<ViteDevServer, 'config' | 'environments'>): Promise<string> {
	const resolvedCore = await server.environments.client.pluginContainer.resolveId('@nativescript/core', path.join(server.config.root, 'index.html'));
	// Use the resolver's id verbatim (no realpath): it is what Vite's import
	// analysis serves, symlinked or not (the CLI runs with --preserve-symlinks).
	const coreFile = resolvedCore?.id?.split('?')[0];
	if (!coreFile) {
		throw new Error('Unable to resolve @nativescript/core from the project root');
	}
	return coreFile;
}

/**
 * Vite URL prefixes of the packages that evaluate once per process even when
 * they are served from outside `node_modules` (`/@fs/…`): `@nativescript/core`,
 * this package's dev client and the packages of registered dev client modules.
 * An edit under them restarts the app (`hmr/server/app-restart.ts`).
 */
export async function resolveOncePerProcessViteUrlPrefixes(server: ViteDevServer): Promise<string[]> {
	const root = server.config.root;
	const coreFile = await resolveCoreEntryFile(server);
	const dirs = [corePackageDir(coreFile), nsVitePackageDir(), ...devClientModulesFor(server).map((module) => module.packageDir)];
	return dirs.map((dir) => `${viteUrlForFile(dir, root)}/`);
}

/** The `@nativescript/core` package directory of its resolved entry file. */
export function corePackageDir(coreFile: string): string {
	const posix = coreFile.replace(/\\/g, '/');
	const marker = '/@nativescript/core/';
	const at = posix.lastIndexOf(marker);
	return at >= 0 ? posix.slice(0, at + marker.length - 1) : path.posix.dirname(posix);
}

export function resolveProjectMainEntryPath(projectRoot: string) {
	try {
		const packageJsonPath = path.join(projectRoot, 'package.json');
		const raw = fs.readFileSync(packageJsonPath, 'utf-8');
		const parsed = JSON.parse(raw) as { main?: string };
		const mainEntry = typeof parsed.main === 'string' && parsed.main ? parsed.main : 'src/app.ts';
		const resolved = path.resolve(projectRoot, mainEntry);
		const relative = path.relative(projectRoot, resolved).replace(/\\/g, '/');
		return `/${relative}`.replace(/\/+/g, '/');
	} catch {
		return '/src/app.ts';
	}
}

type WsOptionsLike = { path?: string; port?: number; clientPort?: number };

export type ViteHmrWsConfig = Pick<ResolvedConfig, 'base'> & { server: Pick<ResolvedConfig['server'], 'port'> & { ws?: unknown } };

export interface ViteHmrWsEndpoint {
	wsPath: string;
	wsPort?: number;
}

/**
 * Where Vite's HMR WebSocket listens: `base` + the ws path, and the ws port
 * when it differs from the server's. The device adds its own origin and the
 * token. Vite resolves `server.hmr`'s ws options into `server.ws`.
 */
export function resolveViteHmrWsEndpoint(config: ViteHmrWsConfig): ViteHmrWsEndpoint {
	const server = config.server;
	const wsOptions = server.ws && typeof server.ws === 'object' ? (server.ws as WsOptionsLike) : undefined;
	const wsPort = wsOptions?.clientPort || wsOptions?.port;
	const wsPath = path.posix.join(config.base || '/', wsOptions?.path || '');
	return wsPort && wsPort !== server.port ? { wsPath, wsPort } : { wsPath };
}

const NS_DEV_CLIENT_ID = 'virtual:ns-dev-client';
const NS_DEV_CLIENT_RESOLVED = '\0' + NS_DEV_CLIENT_ID;
/** The root-relative URL the device requests the dev client bootstrap under. */
export const NS_DEV_CLIENT_DEVICE_PATH = deviceUrlForGraphUrl(NS_DEV_CLIENT_RESOLVED);

export function createNsDevSessionDescriptor(options: { projectRoot: string; ws: ViteHmrWsEndpoint; platform: NsDevPlatform; mainEntryPathname?: string }): NsDevSessionDescriptor {
	return {
		entryPath: options.mainEntryPathname || resolveProjectMainEntryPath(options.projectRoot),
		clientPath: NS_DEV_CLIENT_DEVICE_PATH,
		...options.ws,
		wsProtocol: VITE_HMR_WS_PROTOCOL,
		platform: options.platform,
	};
}

/**
 * The dev client bootstrap, served through Vite's transform like any module
 * so import analysis writes the URL of everything it imports. The session
 * bootstrap imports it before the app entry and calls its `startDevClient`
 * with what it knows of the dev server (`DevClientModule` in
 * `session-bootstrap.ts`); the HMR client starts once the app has launched,
 * after the `moduleSpecifiers` have loaded. One that fails to load is skipped.
 */
export function createNsDevClientModuleCode(server: { root?: string }, moduleSpecifiers: readonly string[] = []): string {
	const loadHmrClient = moduleSpecifiers.length
		? `Promise.all([
			${moduleSpecifiers.map((specifier) => `import(${JSON.stringify(specifier)}).catch((error) => console.error(${JSON.stringify(`[ns-dev-client] failed to load ${specifier}`)}, error)),`).join('\n\t\t\t')}
		])
			.then(() => import('@nativescript/vite/hmr/client/index.js'))`
		: `import('@nativescript/vite/hmr/client/index.js')`;
	return `import { nsDev } from '@nativescript/vite/hmr/shared/runtime/dev-globals.js';

const serverOptions = ${JSON.stringify(server)};

export function startDevClient(deviceOptions) {
	const startOptions = { ...serverOptions, ...deviceOptions };
	// The HMR socket opens only once the app has booted: socket traffic racing
	// the boot-time module fetches has crashed the native runtime.
	function startHmrClientAfterBoot() {
		if (!nsDev().bootComplete) {
			setTimeout(startHmrClientAfterBoot, 100);
			return;
		}
		${loadHmrClient}
			.then((mod) => mod.start(startOptions))
			.catch((error) => console.error('[ns-dev-client] failed to start the HMR client', error));
	}
	startHmrClientAfterBoot();
}
`;
}

/** The dev server's WebSocket token, chosen by the NativeScript CLI, which hands it to each device in its `dev-server.json`. */
export const HMR_TOKEN_ENV = 'NS_HMR_TOKEN';

// The device keeps the token it booted with, while `server.restart()`
// resolves a new config with a new random token. This module stays loaded
// across restarts, so it pins one token per process.
let processWebSocketToken: string | undefined;

/**
 * Gives every config resolved in this process the same `webSocketToken`:
 * {@link HMR_TOKEN_ENV} when set, else the first config's.
 */
export function pinWebSocketToken(config: { webSocketToken: string }, env: NodeJS.ProcessEnv = process.env): void {
	processWebSocketToken ??= env[HMR_TOKEN_ENV] || config.webSocketToken;
	config.webSocketToken = processWebSocketToken;
}

const THIN_VITE_CLIENT_FILE = runtimeFile('../client/thin-vite-client.js');
const THIN_VITE_CLIENT_SPECIFIER = '@nativescript/vite/hmr/client/thin-vite-client.js';

/**
 * Serves the device HMR client (`hmr/client/thin-vite-client.ts`) as Vite's
 * `/@vite/client`. Vite aliases that URL to `/@fs/<vite>/dist/client/client.mjs`
 * before any plugin resolves it; resolving that id to our file keeps the
 * device URL `/@vite/client` and resolves the client's relative imports from
 * this package.
 *
 * The file is resolved by bare specifier, as the dev boot and client bootstrap
 * import this package: a linked install is otherwise reached both through its
 * symlink and its real path, and the modules the client shares with them load
 * twice.
 */
export function nsViteClientPlugin(): Plugin {
	const clientIds = new Set<string>(['/@vite/client']);
	let root = process.cwd();
	return {
		name: 'nativescript-vite-client',
		apply: 'serve',
		enforce: 'pre',
		configResolved(config) {
			root = config.root;
			for (const alias of config.resolve.alias) {
				const matches = alias.find instanceof RegExp ? alias.find.test('/@vite/client') : alias.find === '/@vite/client';
				if (matches && typeof alias.replacement === 'string') clientIds.add(alias.replacement);
			}
		},
		async resolveId(id, _importer, options) {
			if (this.environment?.name !== 'client' || !clientIds.has(id)) return null;
			const resolved = await this.resolve(THIN_VITE_CLIENT_SPECIFIER, path.join(root, 'index.html'), { ...options, skipSelf: true });
			return resolved && !resolved.external ? resolved.id.split('?', 1)[0] : THIN_VITE_CLIENT_FILE;
		},
	};
}

const toPosix = (value: string) => value.replace(/\\/g, '/').replace(/\/+$/, '');

function realpathOrSelf(dir: string): string {
	try {
		return fs.realpathSync(dir);
	} catch {
		return dir;
	}
}

/**
 * Adds `dirs` to the resolved `server.fs.allow`, as given and as real paths:
 * the resolver yields symlinked ids under `--preserve-symlinks` and real paths
 * otherwise. Vite reads the list on every check, so entries added after
 * config resolution count. Files the device requests directly (import-map
 * targets) are checked against it before any import analysis marks them safe.
 */
export function allowServedDirs(config: { server: { fs: { allow: string[] } } }, dirs: Iterable<string>): void {
	const allow = config.server.fs.allow;
	for (const candidate of servedDirForms(dirs)) {
		if (!allow.includes(candidate)) allow.push(candidate);
	}
}

/** Each directory as given and as its real path, POSIX, without a trailing slash. */
export function servedDirForms(dirs: Iterable<string>): string[] {
	const out = new Set<string>();
	for (const dir of dirs) {
		out.add(toPosix(path.resolve(dir)));
		out.add(toPosix(realpathOrSelf(path.resolve(dir))));
	}
	return [...out];
}

/**
 * Device requests pass Vite's host check, which rejects a hostname it doesn't
 * know; `NS_HMR_HOST` may name one. IPs and `localhost` always pass.
 */
export function allowDeviceHost(config: { server: { allowedHosts: string[] | true } }, envHost: string | undefined = process.env.NS_HMR_HOST): void {
	const allowedHosts = config.server.allowedHosts;
	if (!envHost || allowedHosts === true) return;
	let hostname: string;
	try {
		hostname = new URL(`http://${envHost}`).hostname;
	} catch {
		return;
	}
	if (!hostname || hostname.startsWith('[') || net.isIP(hostname) || allowedHosts.includes(hostname)) return;
	allowedHosts.push(hostname);
}

/**
 * The specifiers of `modules` that resolve from `importer`, as import analysis
 * resolves the dev client's imports: one it can't resolve fails the whole dev
 * client, so it is left out, with a warning the first time.
 */
async function resolvableSpecifiers(context: { resolve(source: string, importer?: string): Promise<{ meta?: Record<string, any> } | null> }, modules: readonly DevClientModule[], importer: string, logger: Pick<Logger, 'warn'>, warned: Set<string>): Promise<string[]> {
	const resolved = await Promise.all(
		modules.map(async ({ specifier }) => {
			let detail = '';
			try {
				const result = await context.resolve(specifier, importer);
				// An alias whose target doesn't resolve still returns an id; import analysis rejects it.
				if (result && !result.meta?.['vite:alias']?.noResolved) return specifier;
			} catch (error) {
				detail = `: ${(error as Error)?.message ?? error}`;
			}
			if (!warned.has(specifier)) {
				warned.add(specifier);
				logger.warn(`[NativeScript] skipping dev client module ${specifier}: it does not resolve from the project root${detail}`);
			}
			return undefined;
		}),
	);
	return resolved.filter((specifier): specifier is string => specifier !== undefined);
}

export interface NsHmrClientPluginOptions {
	platform: NsDevPlatform;
	verbose?: boolean;
	/** Where this server writes the files the CLI copies into the app (`dev-output.ts`). */
	devOutput?: DevOutputOptions;
}

export function nsHmrClientVitePlugin(opts: NsHmrClientPluginOptions): Plugin {
	let config: ResolvedConfig | undefined;
	let devServer: ViteDevServer | undefined;
	let warnedDevClientModules: Set<string> | undefined;

	return {
		name: 'ns-hmr-client',
		resolveId(id) {
			if (this.environment?.name !== 'client') return null;
			return id === NS_DEV_CLIENT_ID || id === NS_DEV_CLIENT_RESOLVED ? NS_DEV_CLIENT_RESOLVED : null;
		},
		load(id) {
			if (id !== NS_DEV_CLIENT_RESOLVED || !devServer) return null;
			const root = devServer.config.root;
			const modules = devClientModulesFor(devServer);
			if (!modules.length) return createNsDevClientModuleCode({ root }, []);
			return resolvableSpecifiers(this, modules, id, devServer.config.logger, (warnedDevClientModules ??= new Set())).then((specifiers) => createNsDevClientModuleCode({ root }, specifiers));
		},
		configResolved(c) {
			config = c;
			if (c.command === 'serve') {
				// Vite checks upgrades against `config.webSocketToken` of the config
				// it hands to `configResolved`, so pinning it here is what it uses.
				pinWebSocketToken(c as { webSocketToken: string });
				allowServedDirs(c, [nsVitePackageDir()]);
				// Vite freezes a copy of `allowedHosts` when it creates the server.
				allowDeviceHost(c);
			}
		},
		configureServer(server) {
			devServer = server;
			useFirst(server.middlewares, createDeviceRequestMiddleware(server));
			server.middlewares.use(async (req, res, next) => {
				try {
					const url = new URL(req.url || '', 'http://localhost');
					if (url.pathname !== NS_DEV_SESSION_PATH) return next();

					const descriptor = createNsDevSessionDescriptor({
						projectRoot: config?.root || process.cwd(),
						ws: resolveViteHmrWsEndpoint(server.config),
						platform: opts.platform,
					});

					// A module, so the device loads it through the module loader during boot.
					res.setHeader('Content-Type', 'application/javascript');
					res.end(`export default ${JSON.stringify(descriptor, null, 2)};\n`);
				} catch (error: any) {
					res.statusCode = 500;
					res.setHeader('Content-Type', 'application/json');
					res.end(JSON.stringify({ error: error?.message || 'Failed to build NativeScript dev session descriptor' }));
				}
			});
			const bootRoutes = registerDevBootRoutes(server, {
				// Ids as Vite's transform middleware passes them on (`/@id/__x00__` unwrapped).
				bootGraphUrls: () => [DEV_BOOT_RESOLVED, DEV_INSPECTOR_RESOLVED, NS_DEV_CLIENT_RESOLVED, resolveProjectMainEntryPath(server.config.root)],
			});
			if (opts.devOutput) {
				startDevOutput(server, { ...opts.devOutput, verbose: opts.verbose }, bootRoutes.warmedUp);
				const offlineFallback = resolveOfflineFallback(readDevServerOptions(server.config).offlineFallback);
				if (offlineFallback === 'build') {
					startOfflineFallbackBuild(server, { outDir: opts.devOutput.outDir, verbose: opts.verbose });
				} else if (offlineFallback === 'snapshot') {
					startOfflineSnapshot(server, {
						outDir: opts.devOutput.outDir,
						// What the device's offline boot imports, in order (`runtime/dev-boot-loader.ts`).
						roots: () => ['/@vite/env', DEV_BOOT_RESOLVED, resolveProjectMainEntryPath(server.config.root)],
					});
				} else {
					removeOfflineFallback(server, opts.devOutput.outDir);
				}
			}
			// After Vite's own middlewares, ahead of its error handler.
			return () => {
				server.middlewares.use(bootRoutes.errorHandler);
			};
		},
	};
}

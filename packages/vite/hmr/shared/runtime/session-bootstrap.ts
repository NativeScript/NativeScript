import { Application } from '@nativescript/core/application';
import { assertNsDevSessionDescriptor, type NsDevSessionDescriptor, type NsRuntimeConfigurePayload, type NsRuntimeDevHostApi } from './browser-runtime-contract.js';
import { nsRuntimeDevHostApi } from './runtime-host.js';
import { ensureHmrDevOverlayRuntimeInstalled } from './dev-overlay.js';
import { formatBootTimeline, type BootTrace } from './boot-timeline.js';
import { nsDev } from './dev-globals.js';
import { devServerWsUrl, importMapOnOrigin, type DevServerLocation } from './dev-server-urls.js';
import type { NsDevClientStartOptions } from '../../client/index.js';

/** The dev server the device booted from, and where on it the session and loader config are; both are served as modules. */
export interface DevSessionSource extends DevServerLocation {
	sessionPath: string;
	importMapPath: string;
}

/** What the served dev client bootstrap (`virtual:ns-dev-client`) exports. */
export interface DevClientModule {
	startDevClient(options: NsDevClientStartOptions): void;
}

/** Why the dev boot failed before the app entry launched the app; `bundle.mjs` shows it. */
export interface DevBootFailure {
	message: string;
	stack?: string;
}

export interface BrowserRuntimeSessionDeps {
	importModule?: (url: string) => Promise<unknown>;
}

function describeError(error: unknown) {
	return error instanceof Error ? error.message : String(error);
}

function configureLoaderImportMap(config: NsRuntimeConfigurePayload, origin: string, runtimeApi: NsRuntimeDevHostApi) {
	if (!config || typeof config !== 'object' || !config.importMap || typeof config.importMap !== 'object') {
		throw new Error('Invalid NativeScript import map payload');
	}
	runtimeApi.configureLoader({
		importMap: importMapOnOrigin(config.importMap, origin),
		volatilePatterns: Array.isArray(config.volatilePatterns) ? config.volatilePatterns : [],
	});
}

function stamp(verbose: boolean | undefined, phase: string): void {
	if (verbose) console.info(`[ns-entry] ${phase} t=${Date.now()}`);
}

// Boot completes once the app has launched. On iOS that is after
// `UIApplicationMain` took over, on Android `run` returns first: neither
// ordering is assumed. Returns a function that cancels it.
function completeBootOnLaunch(verbose?: boolean): () => void {
	const app: any = Application;
	let done = false;
	const complete = () => {
		if (done) return;
		done = true;
		setTimeout(() => {
			nsDev().bootComplete = true;
		}, 0);
	};
	if (typeof app.hasLaunched === 'function' && app.hasLaunched()) {
		complete();
		return () => {};
	}
	const onLaunch = () => {
		stamp(verbose, 'launch event');
		app.off(app.launchEvent, onLaunch);
		complete();
	};
	app.on(app.launchEvent, onLaunch);
	return () => app.off(app.launchEvent, onLaunch);
}

function bootFailure(error: unknown, cancelBootComplete: () => void): DevBootFailure | undefined {
	console.error('[ns-entry] dev boot failed', error instanceof Error && error.stack ? error.stack : error);
	// The entry already launched the app; it reports its own errors from here.
	if ((Application as any).started) return undefined;
	// The fallback screen launches the app without the entry: core's launch
	// event still fires, and an HMR client started then would apply updates
	// to an app that never booted.
	cancelBootComplete();
	return { message: describeError(error), stack: error instanceof Error ? error.stack : undefined };
}

/**
 * Boots the dev session: loads the session descriptor and the loader config,
 * installs the import map, imports the dev client, then the app entry, whose
 * own `Application.run` launches the app as in release.
 *
 * Never rejects: a rejected main module is fatal on iOS, even after `run`.
 * Resolves the failure when the boot failed before the entry called `run`,
 * so the caller can launch something that shows it.
 */
export async function startBrowserRuntimeSession(source: DevSessionSource, verbose?: boolean, deps: BrowserRuntimeSessionDeps = {}): Promise<DevBootFailure | undefined> {
	const importModule = deps.importModule ?? ((url: string) => import(/* @vite-ignore */ url));
	ensureHmrDevOverlayRuntimeInstalled(verbose);
	const trace: BootTrace = { t0: Date.now() };
	stamp(verbose, 'session start');
	let cancelBootComplete = () => {};
	const { origin, token } = source;
	try {
		// Modules, not `fetch`: the local main module's settle window services
		// module fetches but not the run loop `fetch` completes on.
		const [sessionModule, configModule] = (await Promise.all([importModule(origin + source.sessionPath), importModule(origin + source.importMapPath)])) as [{ default: NsDevSessionDescriptor }, { default: NsRuntimeConfigurePayload }];
		const session = sessionModule.default;
		assertNsDevSessionDescriptor(session);
		trace.session = { ok: true, ms: Date.now() - trace.t0 };

		const tImap = Date.now();
		configureLoaderImportMap(configModule.default, origin, nsRuntimeDevHostApi());
		trace.importMap = { ok: true, ms: Date.now() - tImap };
		stamp(verbose, 'session ready');

		const tBoot = Date.now();
		const entryUrl = origin + session.entryPath;
		// The dev client goes first: it schedules the HMR client for after launch.
		const devClient = (await importModule(origin + session.clientPath)) as Partial<DevClientModule>;
		if (typeof devClient?.startDevClient !== 'function') throw new Error(`${session.clientPath} exports no startDevClient`);
		devClient.startDevClient({ wsUrl: devServerWsUrl(origin, session, token), wsProtocol: session.wsProtocol, entryUrl, origin });
		cancelBootComplete = completeBootOnLaunch(verbose);
		stamp(verbose, 'importing entry');
		await importModule(entryUrl);
		trace.entry = { ok: true, ms: Date.now() - tBoot };
		stamp(verbose, 'entry evaluated');
		return undefined;
	} catch (error) {
		trace.error = { message: describeError(error) };
		return bootFailure(error, cancelBootComplete);
	} finally {
		trace.t1 = Date.now();
		if (verbose) console.info(formatBootTimeline(trace));
	}
}

export interface AppFilesSession {
	/** The dev server the CLI launched the app from, when it named one. */
	server: DevServerLocation | undefined;
	session: NsDevSessionDescriptor;
	startDevClient: DevClientModule['startDevClient'];
	importEntry: () => Promise<unknown>;
	verbose?: boolean;
}

/**
 * Launches an app that boots from its own files (`bootFromFiles`). The dev
 * client is there for the dev server's errors and restart notices only: the
 * app doesn't need the server and says nothing when there is none.
 *
 * Never rejects, like {@link startBrowserRuntimeSession}.
 */
export async function startAppFromFiles({ server, session, startDevClient, importEntry, verbose }: AppFilesSession): Promise<DevBootFailure | undefined> {
	let cancelBootComplete = () => {};
	try {
		if (server) {
			ensureHmrDevOverlayRuntimeInstalled(verbose);
			startDevClient({ wsUrl: devServerWsUrl(server.origin, session, server.token), wsProtocol: session.wsProtocol, entryUrl: server.origin + session.entryPath, origin: server.origin, optionalServer: true });
		}
		cancelBootComplete = completeBootOnLaunch(verbose);
		stamp(verbose, 'importing entry');
		await importEntry();
		stamp(verbose, 'entry evaluated');
		return undefined;
	} catch (error) {
		return bootFailure(error, cancelBootComplete);
	}
}

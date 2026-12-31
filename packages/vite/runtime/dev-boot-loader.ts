/**
 * The dev `bundle.mjs` under HMR: loads the app from the dev server named in
 * the `dev-server.json` next to it and, when that fails before the app
 * launched, launches a minimal screen that says why.
 *
 * Imports nothing: the dev server writes this file's compiled output into
 * `bundle.mjs` as is (`helpers/dev-boot-bundle.ts`), and it must not depend on
 * anything the dev server serves (core included), so it drives UIKit and the
 * Android SDK through the runtime directly.
 */

export interface DevBootLoaderOptions {
	/** The served dev boot module's root-relative URL. */
	bootPath: string;
	verbose?: boolean;
	/** Boots {@link APP_FILES} instead (`bootFromFiles`). */
	fromFiles?: boolean;
}

/** What the NativeScript CLI writes into each device's `dev-server.json`. */
export interface DevServerFile {
	/** Used verbatim: the runtimes key a module by its URL as written. */
	origin: string;
	/** The dev server's WebSocket token, which its action routes require. */
	token: string;
}

/** What the served dev boot module exports. */
export interface DevBootModule {
	bootDevSession(server: DevServerFile): Promise<DevBootFailure | undefined>;
}

export interface DevBootFailure {
	message: string;
	stack?: string;
}

/** Relative to `bundle.mjs`, which this module's code is inlined into. */
export const DEV_SERVER_FILE = './dev-server.json';

/** The dev server's snapshot of the app as the device last loaded it, next to `bundle.mjs` (`hmr/server/offline-snapshot.ts`). */
export const OFFLINE_SNAPSHOT_DIR = 'ns-vite-dev-snapshot';
export const OFFLINE_SNAPSHOT_MANIFEST = 'manifest.json';

/** What the app boots from under `bootFromFiles`, in {@link OFFLINE_SNAPSHOT_DIR} (`hmr/server/app-files.ts`). */
export const APP_FILES = { env: 'env.mjs', boot: 'boot.mjs', client: 'client.mjs', entry: 'main.mjs' } as const;

/** What {@link APP_FILES}`.client` exports. */
export interface AppFilesClientModule {
	bootAppFiles(server: DevServerFile | undefined, importEntry: () => Promise<unknown>): Promise<DevBootFailure | undefined>;
}

export interface OfflineSnapshotManifest {
	/**
	 * Files in {@link OFFLINE_SNAPSHOT_DIR} to import in order: `/@vite/env`, the
	 * dev boot module and the app entry, or a full build's `bundle.mjs`.
	 */
	modules: string[];
	/** `build` for a full development build; otherwise the modules the device last loaded. */
	kind?: 'build';
	writtenAt?: string;
}

// Short enough that the fallback screen is up well inside the iOS launch
// watchdog (about 20 s on a device); an unroutable host otherwise takes the
// runtime's 30 s fetch timeout plus a retry.
const REACHABILITY_TIMEOUT_MS = 6000;
const RECONNECT_INTERVAL_MS = 2000;
const ANDROID_PROBE_TIMEOUT_MS = 2000;
// Copies of `NS_DEV_RESTART_PATH` and `NS_DEV_BOOT_FAILED_PATH` (`hmr/server/dev-routes.ts`).
export const RESTART_PATH = '/__ns_dev__/restart';
export const BOOT_FAILED_PATH = '/__ns_dev__/boot-failed';

const g: any = globalThis;

export type FallbackPlatform = 'ios' | 'android';

function fallbackPlatform(): FallbackPlatform | null {
	if (typeof g.UIApplicationMain === 'function' && typeof g.UIResponder === 'function') return 'ios';
	if (typeof g.android === 'object' && g.android && typeof g.androidx === 'object' && g.androidx) return 'android';
	return null;
}

type ImportModule = (url: string, options?: ImportCallOptions) => Promise<any>;

function withTimeout<T>(promise: Promise<T>, ms: number, message: string): Promise<T> {
	return new Promise<T>((resolve, reject) => {
		const timer = setTimeout(() => reject(new Error(message)), ms);
		promise.then(
			(value) => {
				clearTimeout(timer);
				resolve(value);
			},
			(error) => {
				clearTimeout(timer);
				reject(error);
			},
		);
	});
}

function describe(error: unknown): DevBootFailure {
	if (error instanceof Error) return { message: error.message, stack: error.stack };
	return { message: String(error) };
}

function readDevServerFile(module: { default: any }): DevServerFile {
	const data = module.default;
	if (!data || typeof data.origin !== 'string' || !data.origin || typeof data.token !== 'string' || !data.token) {
		throw new Error(`${DEV_SERVER_FILE} has no origin and token`);
	}
	return { origin: data.origin, token: data.token };
}

/**
 * Reads `dev-server.json`, then loads `/@vite/env` and the dev boot module
 * from the dev server it names; never rejects on iOS and Android.
 */
export async function bootFromDevServer(options: DevBootLoaderOptions, importModule: ImportModule = (url, options) => import(/* @vite-ignore */ url, options)): Promise<void> {
	const startedAt = Date.now();
	let server: DevServerFile;
	try {
		server = readDevServerFile(await importModule(DEV_SERVER_FILE, { with: { type: 'json' } }));
	} catch (error) {
		const platform = fallbackPlatform();
		if (!platform) throw error;
		showDevServerFileMissing(describe(error), platform);
		return;
	}
	if (fallbackPlatform() === 'android') {
		const unreachable = probeAndroidDevServer(server.origin, ANDROID_PROBE_TIMEOUT_MS);
		if (unreachable) {
			if (await bootFromOfflineSnapshot(server, unreachable, startedAt, 'android', importModule)) return;
			showDevServerUnreachable(server, unreachable, startedAt, 'android');
			return;
		}
	}
	try {
		// `/@vite/env` installs `config.define` on globalThis (Vite's client
		// environment does no define substitution in served modules), so it
		// evaluates before the boot module's graph.
		await withTimeout(importModule(`${server.origin}/@vite/env`), REACHABILITY_TIMEOUT_MS, `no answer within ${REACHABILITY_TIMEOUT_MS / 1000} s`);
	} catch (error) {
		const platform = fallbackPlatform();
		if (!platform) throw error;
		if (await bootFromOfflineSnapshot(server, describe(error), startedAt, platform, importModule)) return;
		showDevServerUnreachable(server, describe(error), startedAt, platform);
		return;
	}
	let failure: DevBootFailure | undefined;
	try {
		const bootModule: Partial<DevBootModule> = await importModule(server.origin + options.bootPath);
		if (typeof bootModule.bootDevSession !== 'function') throw new Error(`${options.bootPath} exports no bootDevSession`);
		failure = await bootModule.bootDevSession({ origin: server.origin, token: server.token });
	} catch (error) {
		failure = describe(error);
	}
	if (!failure) return;
	const platform = fallbackPlatform();
	if (!platform) throw new Error(failure.message);
	showBootFailure(server, failure, platform);
}

/**
 * Boots the app from the files the dev server wrote next to `bundle.mjs`,
 * whether or not that server is reachable; never rejects on iOS and Android.
 */
export async function bootFromAppFiles(importModule: ImportModule = (url, options) => import(/* @vite-ignore */ url, options)): Promise<void> {
	const load = (file: string) => importModule(`./${OFFLINE_SNAPSHOT_DIR}/${file}`);
	let failure: DevBootFailure | undefined;
	try {
		// `config.define`s, then the polyfills and core, before anything that uses them.
		await load(APP_FILES.env);
		await load(APP_FILES.boot);
		const client: AppFilesClientModule = await load(APP_FILES.client);
		const server = await importModule(DEV_SERVER_FILE, { with: { type: 'json' } })
			.then(readDevServerFile)
			.catch(() => undefined);
		failure = await client.bootAppFiles(server, () => load(APP_FILES.entry));
	} catch (error) {
		failure = describe(error);
		console.error('[ns-entry] the app failed to boot', failure.stack || failure.message);
	}
	if (!failure) return;
	const platform = fallbackPlatform();
	if (!platform) throw new Error(failure.message);
	showFallback(platform, bootFailureContent(failure));
}

/**
 * Connects to the dev server's port, blocking for at most `timeoutMs`.
 * Android runs `bundle.mjs` inside
 * `Application.onCreate`, which the runtime holds while any module fetch is
 * in flight, abandoned or not: a fetch to an unroutable host would hold it
 * past the system's startup timeout (an ANR) even after the loader gave up.
 */
function probeAndroidDevServer(origin: string, timeoutMs: number): DevBootFailure | undefined {
	const match = /^https?:\/\/(\[[^\]]+\]|[^:/]+)(?::(\d+))?/.exec(origin);
	if (!match) return undefined;
	const host = match[1].replace(/^\[|\]$/g, '');
	const port = match[2] ? Number(match[2]) : origin.startsWith('https:') ? 443 : 80;
	const StrictMode = g.android.os.StrictMode;
	let previousPolicy: any;
	let socket: any;
	try {
		previousPolicy = StrictMode.getThreadPolicy();
		StrictMode.setThreadPolicy(new StrictMode.ThreadPolicy.Builder(previousPolicy).permitNetwork().build());
		socket = new g.java.net.Socket();
		socket.connect(new g.java.net.InetSocketAddress(host, port), timeoutMs);
		return undefined;
	} catch (error) {
		return { message: `no connection to port ${port} within ${timeoutMs / 1000} s: ${describe(error).message}` };
	} finally {
		try {
			socket?.close();
		} catch {}
		if (previousPolicy) StrictMode.setThreadPolicy(previousPolicy);
	}
}

function showFallback(platform: FallbackPlatform, content: { title: string; text: string; alert?: boolean }): FallbackScreen {
	return platform === 'ios' ? launchFallback(content) : showAndroidFallback(content);
}

// No dev server to poll: `ns run` restarts the app once it synced the file.
function showDevServerFileMissing(failure: DevBootFailure, platform: FallbackPlatform): void {
	console.error(`[ns-entry] no dev server to boot from: ${failure.message}`);
	const text = `This app boots from the dev server named in ${DEV_SERVER_FILE.slice(2)}, which \`ns run\` writes when it syncs the app (${failure.message}).\n\nIf \`ns run\` is still syncing, it restarts the app once it is done. Otherwise this @nativescript/vite needs a newer NativeScript CLI: update it and run again.`;
	showFallback(platform, { title: 'Waiting for ns run', text });
}

function readOfflineSnapshotManifest(module: { default: any }): OfflineSnapshotManifest {
	const data = module.default;
	if (!data || !Array.isArray(data.modules) || !data.modules.length || !data.modules.every((file: unknown) => typeof file === 'string' && /^[\w.-]+$/.test(file))) {
		throw new Error(`${OFFLINE_SNAPSHOT_MANIFEST} names no modules`);
	}
	return { modules: data.modules, kind: data.kind === 'build' ? 'build' : undefined, writtenAt: typeof data.writtenAt === 'string' ? data.writtenAt : undefined };
}

/**
 * Boots the snapshot of the app the dev server last wrote next to
 * `bundle.mjs`; false when there is none. The app's own launch follows, so
 * the notice is shown over it.
 */
async function bootFromOfflineSnapshot(server: DevServerFile, failure: DevBootFailure, startedAt: number, platform: FallbackPlatform, importModule: ImportModule): Promise<boolean> {
	let manifest: OfflineSnapshotManifest;
	try {
		manifest = readOfflineSnapshotManifest(await importModule(`./${OFFLINE_SNAPSHOT_DIR}/${OFFLINE_SNAPSHOT_MANIFEST}`, { with: { type: 'json' } }));
	} catch {
		return false;
	}
	const written = manifest.writtenAt ? ` from ${new Date(manifest.writtenAt).toLocaleString()}` : '';
	console.warn(`[ns-entry] the dev server at ${server.origin} is unreachable (${failure.message}); booting the offline ${manifest.kind === 'build' ? 'build' : 'snapshot'}${written}`);
	const runs = manifest.kind === 'build' ? `the last build of the app${written}` : `the version it last loaded${written}. Code it hadn't loaded by then, such as a route never opened, is missing`;
	const cancelNotice = showOfflineNotice(platform, {
		title: 'Dev server unreachable',
		text: `The app can't reach the dev server at ${server.origin}, so it runs ${runs}.\n\nThe app restarts once the server answers.`,
	});
	reconnectWhenReachable(server, startedAt, platform);
	try {
		// On iOS the entry's `Application.run` never returns.
		for (const file of manifest.modules) await importModule(`./${OFFLINE_SNAPSHOT_DIR}/${file}`);
	} catch (error) {
		const details = describe(error);
		console.error('[ns-entry] the offline snapshot failed to boot', details.stack || details.message);
		cancelNotice();
		showFallback(platform, { title: 'Dev server unreachable', text: `The app can't reach the dev server at ${server.origin} (${failure.message}), and ${manifest.kind === 'build' ? 'its last build' : 'the version it last loaded'} failed to boot: ${details.message}\n\nThe app restarts once the server answers.` });
	}
	return true;
}

function showDevServerUnreachable(server: DevServerFile, failure: DevBootFailure, startedAt: number, platform: FallbackPlatform): void {
	console.error(`[ns-entry] the dev server at ${server.origin} is unreachable: ${failure.message}`);
	const text = `The app can't reach the dev server at ${server.origin} (${failure.message}).\n\nStart it with \`ns run\`, or check that this device is on the same network. The app restarts once the server answers.`;
	showFallback(platform, { title: 'Dev server unreachable', text, alert: true });
	reconnectWhenReachable(server, startedAt, platform);
}

/**
 * Polls the dev server until it answers, then has it restart the app into a
 * live session. It compares `age` with its own uptime.
 */
function reconnectWhenReachable(server: DevServerFile, startedAt: number, platform: FallbackPlatform): void {
	const reconnect = () => {
		const query = `reason=${encodeURIComponent('the dev server is reachable again')}&age=${Date.now() - startedAt}&token=${encodeURIComponent(server.token)}`;
		requestRoute(platform, `${server.origin}${RESTART_PATH}?${query}`, 3, (ok) => {
			if (!ok) setTimeout(reconnect, RECONNECT_INTERVAL_MS);
			else console.info('[ns-entry] the dev server is reachable again; it restarts the app');
		});
	};
	setTimeout(reconnect, RECONNECT_INTERVAL_MS);
}

function bootFailureContent(failure: DevBootFailure, serverError = ''): { title: string; text: string } {
	const details = failure.stack && failure.stack.indexOf(failure.message) === -1 ? `${failure.message}\n\n${failure.stack}` : failure.stack || failure.message;
	return { title: 'The app failed to boot', text: `${serverError && `${serverError}\n\n`}${details}\n\nFix the error and save: the app restarts.` };
}

function showBootFailure(server: DevServerFile, failure: DevBootFailure, platform: FallbackPlatform): void {
	const screen = showFallback(platform, bootFailureContent(failure));
	requestRoute(platform, `${server.origin}${BOOT_FAILED_PATH}?reason=${encodeURIComponent(failure.message)}&token=${encodeURIComponent(server.token)}`, 5, (ok, answer) => {
		const serverError = ok && answer ? answer.serverError : undefined;
		if (typeof serverError === 'string' && serverError) screen.setText(bootFailureContent(failure, serverError).text);
	});
}

/** GETs one of the dev server's action routes, which answer JSON. */
function requestRoute(platform: FallbackPlatform, url: string, timeoutSeconds: number, done: (ok: boolean, answer?: any) => void): void {
	httpGet(platform, url, timeoutSeconds, (ok, body) => {
		let answer: any;
		try {
			answer = body ? JSON.parse(body) : undefined;
		} catch {}
		done(ok, answer);
	});
}

/**
 * GETs `url` through the platform's own HTTP client, which core's JS isn't
 * needed for. Calls `done` once, on the main thread; `ok` is a 2xx answer.
 * @param timeoutSeconds Bounds the connection and each read.
 */
export function httpGet(platform: FallbackPlatform, url: string, timeoutSeconds: number, done: (ok: boolean, body?: string) => void): void {
	let settled = false;
	let timer: ReturnType<typeof setTimeout> | undefined;
	const settle = (ok: boolean, body?: string) => {
		if (settled) return;
		settled = true;
		if (timer !== undefined) clearTimeout(timer);
		done(ok, body);
	};
	try {
		if (platform === 'ios') iosHttpGet(url, timeoutSeconds, settle);
		else {
			// Java times the connection and each read separately.
			timer = setTimeout(() => settle(false), (timeoutSeconds + 1) * 1000);
			androidHttpGet(url, timeoutSeconds, settle);
		}
	} catch (error) {
		console.error('[ns-entry] dev server request failed', error);
		settle(false);
	}
}

function iosHttpGet(url: string, timeoutSeconds: number, done: (ok: boolean, body?: string) => void): void {
	const config = g.NSURLSessionConfiguration.ephemeralSessionConfiguration;
	config.timeoutIntervalForRequest = timeoutSeconds;
	const session = g.NSURLSession.sessionWithConfigurationDelegateDelegateQueue(config, null, g.NSOperationQueue.mainQueue);
	session
		.dataTaskWithURLCompletionHandler(g.NSURL.URLWithString(url), (data: any, response: any, error: any) => {
			const status = response && typeof response.statusCode === 'number' ? response.statusCode : 0;
			let body: string | undefined;
			try {
				body = data ? String(g.NSString.alloc().initWithDataEncoding(data, 4 /* NSUTF8StringEncoding */)) : undefined;
			} catch {}
			done(!error && status >= 200 && status < 300, body);
		})
		.resume();
}

/**
 * Uses the HTTP client in core's widgets library, which every app's APK
 * ships. Its callback is posted to the calling thread's Looper.
 */
function androidHttpGet(url: string, timeoutSeconds: number, done: (ok: boolean, body?: string) => void): void {
	const Http = g.org.nativescript.widgets.Async.Http;
	const options = new Http.RequestOptions();
	options.url = url;
	options.method = 'GET';
	options.timeout = timeoutSeconds * 1000;
	const headers = new g.java.util.ArrayList();
	headers.add(new Http.KeyValuePair('Accept', 'application/json'));
	options.headers = headers;
	const callback = new g.org.nativescript.widgets.Async.CompleteCallback({
		onComplete(result: any) {
			let ok = false;
			let body: string | undefined;
			try {
				const status = typeof result?.statusCode === 'number' ? result.statusCode : 0;
				ok = !result.error && status >= 200 && status < 300;
				body = result.responseAsString == null ? undefined : String(result.responseAsString);
			} catch {}
			done(ok, body);
		},
		onError(error: string) {
			console.error('[ns-entry] dev server request failed', error);
			done(false);
		},
	});
	Http.MakeRequest(options, callback, null);
}

/** A dismissable notice over the app's own first screen; returns a function that cancels it unless it is up. */
function showOfflineNotice(platform: FallbackPlatform, content: { title: string; text: string }): () => void {
	const state = { cancelled: false };
	try {
		if (platform === 'ios') showIosNotice(content, state);
		else showAndroidNotice(content, state);
	} catch (error) {
		console.error('[ns-entry] could not show the offline notice', error);
	}
	return () => {
		state.cancelled = true;
	};
}

const NOTICE_DELAY_MS = 1000;
const NOTICE_ATTEMPTS = 40;

function showIosNotice(content: { title: string; text: string }, state: { cancelled: boolean }): void {
	let attempts = 0;
	const present = () => {
		if (state.cancelled) return;
		const controller = iosTopViewController();
		if (!controller) {
			if (++attempts < NOTICE_ATTEMPTS) setTimeout(present, 250);
			else console.warn('[ns-entry] found no screen to show the offline notice on');
			return;
		}
		const alert = g.UIAlertController.alertControllerWithTitleMessagePreferredStyle(content.title, content.text, 1 /* UIAlertControllerStyleAlert */);
		alert.addAction(g.UIAlertAction.actionWithTitleStyleHandler('OK', 0, null));
		controller.presentViewControllerAnimatedCompletion(alert, true, null);
	};
	setTimeout(present, NOTICE_DELAY_MS);
}

function iosTopViewController(): any {
	const app = g.UIApplication.sharedApplication;
	let window: any = null;
	const scenes = app.connectedScenes ? app.connectedScenes.allObjects : null;
	for (let i = 0; scenes && !window && i < scenes.count; i++) {
		const scene = scenes.objectAtIndex(i);
		if (!(scene instanceof g.UIWindowScene)) continue;
		const windows = scene.windows;
		for (let j = 0; j < windows.count; j++) {
			const candidate = windows.objectAtIndex(j);
			// The runtime names UIKit's `isKeyWindow` getter after the property.
			if (candidate.keyWindow) window = candidate;
		}
		if (!window && windows.count) window = windows.objectAtIndex(0);
	}
	let controller = window ? window.rootViewController : null;
	while (controller && controller.presentedViewController) controller = controller.presentedViewController;
	return controller && controller.view && controller.view.window ? controller : null;
}

function showAndroidNotice(content: { title: string; text: string }, state: { cancelled: boolean }): void {
	const app = androidApplication();
	if (!app) return;
	let shown = false;
	const noop = () => {};
	const callbacks = new g.android.app.Application.ActivityLifecycleCallbacks({
		onActivityCreated: noop,
		onActivityStarted: noop,
		onActivityResumed(activity: any) {
			if (shown) return;
			shown = true;
			app.unregisterActivityLifecycleCallbacks(callbacks);
			if (state.cancelled) return;
			try {
				new g.android.app.AlertDialog.Builder(activity).setTitle(content.title).setMessage(content.text).setPositiveButton('OK', null).show();
			} catch (error) {
				console.error('[ns-entry] could not show the offline notice', error);
			}
		},
		onActivityPaused: noop,
		onActivityStopped: noop,
		onActivitySaveInstanceState: noop,
		onActivityDestroyed: noop,
	});
	app.registerActivityLifecycleCallbacks(callbacks);
}

interface FallbackScreen {
	setText(text: string): void;
}

let fallbackLaunched = false;

// No layout of the app defines it; it finds the fallback's view again.
const ANDROID_FALLBACK_VIEW_ID = 0x0e5d0b07;

/**
 * Shows `text` in whichever activity Android launches. It registers the
 * manifest's launcher activity class (and core's), so a boot that failed
 * before the served module declaring it ran still launches; when that module
 * ran first, its class stays registered, and the lifecycle callbacks put the
 * screen over it.
 */
function showAndroidFallback(content: { title: string; text: string }): FallbackScreen {
	let pendingText = `${content.title}\n\n${content.text}`;
	const textViews: any[] = [];
	const screen: FallbackScreen = {
		setText(text: string) {
			pendingText = `${content.title}\n\n${text}`;
			for (const view of textViews) view.setText(pendingText);
		},
	};
	if (fallbackLaunched) return screen;
	fallbackLaunched = true;

	const show = (activity: any) => {
		try {
			if (activity.findViewById(ANDROID_FALLBACK_VIEW_ID)) return;
			const textView = new g.android.widget.TextView(activity);
			textView.setId(ANDROID_FALLBACK_VIEW_ID);
			textView.setText(pendingText);
			textView.setTextIsSelectable(true);
			textView.setTypeface(g.android.graphics.Typeface.MONOSPACE);
			textView.setTextSize(13);
			textView.setTextColor(0xff000000 | 0);
			textView.setPadding(48, 192, 48, 96);
			const scrollView = new g.android.widget.ScrollView(activity);
			scrollView.setBackgroundColor(0xffffffff | 0);
			scrollView.addView(textView);
			activity.setContentView(scrollView);
			textViews.push(textView);
		} catch (error) {
			console.error('[ns-entry] could not show the fallback screen', error);
		}
	};

	const app = androidApplication();
	const base = g.androidx.appcompat.app.AppCompatActivity;
	const superOnCreate = base.prototype.onCreate;
	for (const name of fallbackActivityNames(app)) {
		try {
			base.extend(name, {
				onCreate(savedInstanceState: any) {
					superOnCreate.call(this, savedInstanceState);
					show(this);
				},
			});
		} catch (error) {
			console.error(`[ns-entry] could not register the fallback activity ${name}`, error);
		}
	}

	try {
		const noop = () => {};
		const callbacks = new g.android.app.Application.ActivityLifecycleCallbacks({
			onActivityCreated: noop,
			onActivityStarted: noop,
			onActivityResumed: show,
			onActivityPaused: noop,
			onActivityStopped: noop,
			onActivitySaveInstanceState: noop,
			onActivityDestroyed: noop,
		});
		app?.registerActivityLifecycleCallbacks(callbacks);
	} catch (error) {
		console.error('[ns-entry] could not watch the activity lifecycle', error);
	}
	return screen;
}

/** The manifest's launcher activity, which may be an app component, and core's. */
function fallbackActivityNames(app: any): string[] {
	const names = ['com.tns.NativeScriptActivity'];
	try {
		const launcher = app.getPackageManager().getLaunchIntentForPackage(app.getPackageName()).getComponent().getClassName();
		if (launcher && names.indexOf(launcher) === -1) names.unshift(launcher);
	} catch {}
	return names;
}

function androidApplication(): any {
	try {
		const app = g.com.tns.NativeScriptApplication.getInstance();
		if (app) return app;
	} catch {}
	try {
		return g.java.lang.Class.forName('android.app.ActivityThread').getMethod('currentApplication', null).invoke(null, null);
	} catch {
		return null;
	}
}

/**
 * Launches the app with one screen showing `text`. Owns `UIApplicationMain`,
 * so it is only for a boot that never reached the app's own `run`.
 */
function launchFallback(content: { title: string; text: string; alert?: boolean }): FallbackScreen {
	let textView: any = null;
	let pendingText = `${content.title}\n\n${content.text}`;
	const screen: FallbackScreen = {
		setText(text: string) {
			pendingText = `${content.title}\n\n${text}`;
			if (textView) textView.text = pendingText;
		},
	};
	if (fallbackLaunched) return screen;
	fallbackLaunched = true;

	const windows: any[] = [];
	const attachedScenes: any[] = [];
	const buildWindow = (window: any) => {
		const controller = g.UIViewController.new();
		const view = controller.view;
		// A fresh controller's view has no size until it is laid out in the window.
		view.frame = window.bounds;
		view.backgroundColor = g.UIColor.systemBackgroundColor;
		textView = g.UITextView.alloc().initWithFrame(g.CGRectInset(view.bounds, 16, 64));
		textView.autoresizingMask = 2 | 16; // flexible width | flexible height
		textView.editable = false;
		textView.font = g.UIFont.monospacedSystemFontOfSizeWeight(13, 0);
		textView.textColor = g.UIColor.labelColor;
		textView.backgroundColor = g.UIColor.clearColor;
		textView.text = pendingText;
		view.addSubview(textView);
		window.rootViewController = controller;
		// When the boot failed after core loaded, core's Application still answers
		// the launch with a window of its own; this one stays above it (and below
		// the dev overlay's alert-level window, which shows the server's error).
		window.windowLevel = g.UIWindowLevelNormal + 1;
		window.makeKeyAndVisible();
		windows.push(window);
		if (content.alert) {
			setTimeout(() => {
				const alert = g.UIAlertController.alertControllerWithTitleMessagePreferredStyle(content.title, content.text, 1 /* UIAlertControllerStyleAlert */);
				alert.addAction(g.UIAlertAction.actionWithTitleStyleHandler('OK', 0, null));
				controller.presentViewControllerAnimatedCompletion(alert, true, null);
			}, 300);
		}
	};

	const usesScenes = !!g.NSBundle.mainBundle.objectForInfoDictionaryKey('UIApplicationSceneManifest');
	// Any window scene gets the screen, whichever delegate UIKit gave it: a
	// session restored from an earlier launch keeps the delegate class it was
	// saved with (core's, when the app booted normally before) and never asks
	// this app delegate for a configuration.
	const attachToScene = (scene: any) => {
		if (!scene || !(scene instanceof g.UIWindowScene) || attachedScenes.indexOf(scene) !== -1) return;
		attachedScenes.push(scene);
		buildWindow(g.UIWindow.alloc().initWithWindowScene(scene));
	};
	const attachToConnectedScenes = () => {
		const scenes = g.UIApplication.sharedApplication.connectedScenes.allObjects;
		for (let i = 0; i < scenes.count; i++) attachToScene(scenes.objectAtIndex(i));
	};
	const SceneDelegate = g.UIResponder.extend(
		{
			sceneWillConnectToSessionOptions(scene: any) {
				attachToScene(scene);
			},
		},
		{ name: 'NSDevBootFallbackSceneDelegate', protocols: [g.UIWindowSceneDelegate] },
	);
	const appDelegateMethods: Record<string, unknown> = {
		applicationDidFinishLaunchingWithOptions() {
			if (!usesScenes) {
				buildWindow(g.UIWindow.alloc().initWithFrame(g.UIScreen.mainScreen.bounds));
				return true;
			}
			const center = g.NSNotificationCenter.defaultCenter;
			for (const name of [g.UISceneWillConnectNotification, g.UISceneDidActivateNotification]) {
				center.addObserverForNameObjectQueueUsingBlock(name, null, g.NSOperationQueue.mainQueue, (notification: any) => attachToScene(notification.object));
			}
			setTimeout(attachToConnectedScenes, 0);
			return true;
		},
	};
	if (usesScenes) {
		appDelegateMethods.applicationConfigurationForConnectingSceneSessionOptions = (_app: any, session: any) => {
			const configuration = g.UISceneConfiguration.configurationWithNameSessionRole('Default', session.role);
			configuration.delegateClass = SceneDelegate;
			return configuration;
		};
	}
	g.UIResponder.extend(appDelegateMethods, { name: 'NSDevBootFallbackAppDelegate', protocols: [g.UIApplicationDelegate] });
	g.UIApplicationMain(0, null, null, 'NSDevBootFallbackAppDelegate');
	return screen;
}

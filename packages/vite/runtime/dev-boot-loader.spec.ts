import fs from 'node:fs';
import { transformSync } from 'esbuild';
import { init, parse } from 'es-module-lexer';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { APP_FILES, BOOT_FAILED_PATH, DEV_SERVER_FILE, OFFLINE_SNAPSHOT_DIR, OFFLINE_SNAPSHOT_MANIFEST, RESTART_PATH, bootFromAppFiles, bootFromDevServer, httpGet } from './dev-boot-loader.js';
import { NS_DEV_BOOT_FAILED_PATH, NS_DEV_RESTART_PATH } from '../hmr/server/dev-routes.js';

const OPTIONS = { bootPath: '/@id/__x00__virtual:ns-dev-boot' };
const SERVER = { origin: 'http://192.168.1.5:5173', token: 'a+b' };
const BOOT_URL = `${SERVER.origin}${OPTIONS.bootPath}`;
const SNAPSHOT_MANIFEST = `./${OFFLINE_SNAPSHOT_DIR}/${OFFLINE_SNAPSHOT_MANIFEST}`;

type Failure = { message: string } | undefined;

/** An importer serving `dev-server.json`, the dev boot module (booting to `failure`) and `others`. */
function device(options: { server?: unknown; failure?: Failure; others?: (url: string) => Promise<any> } = {}) {
	const imported: string[] = [];
	const bootDevSession = vi.fn(async (_server: unknown) => options.failure);
	const importModule = vi.fn(async (url: string, _options?: ImportCallOptions): Promise<any> => {
		imported.push(url);
		if (url === DEV_SERVER_FILE) return { default: 'server' in options ? options.server : SERVER };
		if (url.endsWith(OPTIONS.bootPath)) return { bootDevSession };
		return options.others ? options.others(url) : {};
	});
	return { imported, importModule, bootDevSession };
}

const SNAPSHOT_MODULES = ['env-1a2b3c4d5e.mjs', 'virtual_ns-dev-boot-2b3c4d5e6f.mjs', 'main.ts-3c4d5e6f70.mjs'];
const SNAPSHOT_FILES = SNAPSHOT_MODULES.map((file) => `./${OFFLINE_SNAPSHOT_DIR}/${file}`);

/** An importer for a device that has an offline snapshot but whose dev server's imports all fail. */
function snapshotDevice(options: { manifest?: unknown; failing?: string } = {}) {
	const imported: string[] = [];
	const importModule = vi.fn(async (url: string, _options?: ImportCallOptions): Promise<any> => {
		imported.push(url);
		if (url === DEV_SERVER_FILE) return { default: SERVER };
		if (url === SNAPSHOT_MANIFEST) return { default: 'manifest' in options ? options.manifest : { modules: SNAPSHOT_MODULES, writtenAt: '2026-12-01T10:00:00.000Z' } };
		if (url === options.failing) throw new Error('snapshot module threw');
		if (SNAPSHOT_FILES.includes(url)) return {};
		throw new Error(`fetch failed: ${url}`);
	});
	return { imported, importModule };
}

function stubIos(requested: string[] = [], resume: () => void = () => {}) {
	const UIApplicationMain = vi.fn();
	const extend = vi.fn(() => ({}));
	vi.stubGlobal('UIApplicationMain', UIApplicationMain);
	vi.stubGlobal(
		'UIResponder',
		Object.assign(function UIResponder() {}, { extend }),
	);
	vi.stubGlobal('UIWindowSceneDelegate', {});
	vi.stubGlobal('UIApplicationDelegate', {});
	vi.stubGlobal('NSBundle', { mainBundle: { objectForInfoDictionaryKey: () => null } });
	vi.stubGlobal('NSURLSessionConfiguration', { ephemeralSessionConfiguration: {} });
	vi.stubGlobal('NSURLSession', { sessionWithConfigurationDelegateDelegateQueue: () => ({ dataTaskWithURLCompletionHandler: (url: string) => (requested.push(url), { resume }) }) });
	vi.stubGlobal('NSOperationQueue', { mainQueue: {} });
	vi.stubGlobal('NSURL', { URLWithString: (url: string) => url });
	return { UIApplicationMain, extend };
}

/** `org.nativescript.widgets.Async.Http` and `java.util.ArrayList`, with each request's options and callback. */
function stubAndroidHttp(makeRequest: (options: any, callback: any) => void = () => {}) {
	const requests: Array<{ options: any; callback: any }> = [];
	const MakeRequest = vi.fn((options: any, callback: any, _context: unknown) => {
		requests.push({ options, callback });
		makeRequest(options, callback);
	});
	const Http = {
		RequestOptions: function RequestOptions(this: any) {
			this.timeout = -1;
		},
		KeyValuePair: function KeyValuePair(this: any, key: string, value: string) {
			this.key = key;
			this.value = value;
		},
		MakeRequest,
	};
	const CompleteCallback = function CompleteCallback(impl: unknown) {
		return impl;
	};
	vi.stubGlobal('org', { nativescript: { widgets: { Async: { Http, CompleteCallback } } } });
	return { MakeRequest, requests };
}

class ArrayList<T> {
	items: T[] = [];
	add(item: T) {
		this.items.push(item);
		return true;
	}
}

// A fresh module: the fallback launches once per process.
async function freshLoader(): Promise<typeof bootFromDevServer> {
	vi.resetModules();
	return (await import('./dev-boot-loader.js')).bootFromDevServer;
}

afterEach(() => {
	vi.unstubAllGlobals();
	vi.restoreAllMocks();
	vi.useRealTimers();
});

describe('dev boot loader module', () => {
	it('imports nothing, so its compiled output is bundle.mjs without bundling', async () => {
		await init;
		const { code } = transformSync(fs.readFileSync(new URL('./dev-boot-loader.ts', import.meta.url), 'utf8'), { loader: 'ts', format: 'esm' });
		const [imports] = parse(code);
		expect(imports.filter((entry) => entry.d === -1)).toEqual([]);
	});

	it("names the dev server's routes", () => {
		expect(RESTART_PATH).toBe(NS_DEV_RESTART_PATH);
		expect(BOOT_FAILED_PATH).toBe(NS_DEV_BOOT_FAILED_PATH);
	});

	it('reads dev-server.json next to bundle.mjs', () => {
		expect(DEV_SERVER_FILE).toBe('./dev-server.json');
	});
});

describe('bootFromDevServer', () => {
	it('reads dev-server.json, then evaluates /@vite/env before the dev boot module, and boots the session with its origin and token', async () => {
		const { imported, importModule, bootDevSession } = device();
		await bootFromDevServer(OPTIONS, importModule);
		expect(imported).toEqual([DEV_SERVER_FILE, `${SERVER.origin}/@vite/env`, BOOT_URL]);
		expect(bootDevSession).toHaveBeenCalledWith(SERVER);
	});

	it('uses the origin verbatim, an IPv6 host bracketed as written', async () => {
		const server = { origin: 'http://[fd6f:72e:8d34::2]:5173', token: 'tok' };
		const { imported, importModule, bootDevSession } = device({ server });
		await bootFromDevServer(OPTIONS, importModule);
		expect(imported).toEqual([DEV_SERVER_FILE, 'http://[fd6f:72e:8d34::2]:5173/@vite/env', `http://[fd6f:72e:8d34::2]:5173${OPTIONS.bootPath}`]);
		expect(bootDevSession).toHaveBeenCalledWith(server);
	});

	it('imports dev-server.json as a JSON module', async () => {
		const { importModule } = device();
		await bootFromDevServer(OPTIONS, importModule);
		expect(importModule).toHaveBeenCalledWith(DEV_SERVER_FILE, { with: { type: 'json' } });
	});

	it('rethrows where it cannot launch a fallback screen (no UIKit)', async () => {
		await expect(bootFromDevServer(OPTIONS, async () => Promise.reject(new Error('HTTP import failed')))).rejects.toThrow('HTTP import failed');
		await expect(bootFromDevServer(OPTIONS, device({ others: () => Promise.reject(new Error('HTTP import failed')) }).importModule)).rejects.toThrow('HTTP import failed');
		await expect(bootFromDevServer(OPTIONS, device({ failure: { message: 'entry threw' } }).importModule)).rejects.toThrow('entry threw');
	});

	it('rejects a dev-server.json without an origin or a token, before any request', async () => {
		for (const server of [{ token: 't' }, { origin: SERVER.origin }, { origin: '', token: 't' }, null]) {
			const { imported, importModule } = device({ server });
			await expect(bootFromDevServer(OPTIONS, importModule)).rejects.toThrow(`${DEV_SERVER_FILE} has no origin and token`);
			expect(imported).toEqual([DEV_SERVER_FILE]);
		}
	});

	it('shows the waiting screen, and requests nothing, when dev-server.json is missing', async () => {
		const error = vi.spyOn(console, 'error').mockImplementation(() => {});
		const requested: string[] = [];
		const { UIApplicationMain } = stubIos(requested);
		const importModule = vi.fn(async (url: string) => {
			if (url === DEV_SERVER_FILE) throw new Error(`Cannot find module '${url}'`);
			return {};
		});
		await (
			await freshLoader()
		)(OPTIONS, importModule);
		expect(importModule.mock.calls.map((call) => call[0])).toEqual([DEV_SERVER_FILE]);
		expect(UIApplicationMain).toHaveBeenCalledWith(0, null, null, 'NSDevBootFallbackAppDelegate');
		expect(requested).toEqual([]);
		expect(error.mock.calls[0][0]).toContain('no dev server to boot from');
	});

	it('launches the fallback app when the boot failed, and reports it with the token', async () => {
		vi.spyOn(console, 'error').mockImplementation(() => {});
		const taskResume = vi.fn();
		const requested: string[] = [];
		const { UIApplicationMain, extend } = stubIos(requested, taskResume);

		await (
			await freshLoader()
		)(OPTIONS, device({ failure: { message: 'entry threw' } }).importModule);

		expect(UIApplicationMain).toHaveBeenCalledWith(0, null, null, 'NSDevBootFallbackAppDelegate');
		expect(extend.mock.calls.map((c: any[]) => c[1].name)).toEqual(['NSDevBootFallbackSceneDelegate', 'NSDevBootFallbackAppDelegate']);
		// The failure is reported, so the dev server restarts the app on the fixing edit.
		expect(taskResume).toHaveBeenCalledOnce();
		expect(requested).toEqual([`${SERVER.origin}/__ns_dev__/boot-failed?reason=entry%20threw&token=a%2Bb`]);
	});

	it('treats a dev boot module without bootDevSession as a failed boot', async () => {
		const { importModule } = device();
		importModule.mockImplementation(async (url: string) => (url === DEV_SERVER_FILE ? { default: SERVER } : {}));
		await expect(bootFromDevServer(OPTIONS, importModule)).rejects.toThrow('exports no bootDevSession');
	});

	it("polls the restart route with the loader's age and the token while the dev server is unreachable", async () => {
		vi.useFakeTimers({ now: 10_000 });
		vi.spyOn(console, 'error').mockImplementation(() => {});
		const requested: string[] = [];
		stubIos(requested);

		const boot = (await freshLoader())(OPTIONS, async (url) => {
			if (url === DEV_SERVER_FILE) return { default: SERVER };
			if (url === SNAPSHOT_MANIFEST) throw new Error(`Cannot find module '${url}'`);
			return new Promise(() => {});
		});
		await vi.advanceTimersByTimeAsync(6000);
		await boot;
		await vi.advanceTimersByTimeAsync(2000);

		expect(requested).toEqual([`${SERVER.origin}/__ns_dev__/restart?reason=the%20dev%20server%20is%20reachable%20again&age=8000&token=a%2Bb`]);
	});

	describe('on Android', () => {
		function stubAndroid(connect: () => void) {
			const extend = vi.fn(() => ({}));
			const registerActivityLifecycleCallbacks = vi.fn();
			const Builder = function (this: any) {
				this.permitNetwork = () => this;
				this.build = () => ({});
			};
			const InetSocketAddress = vi.fn(function () {});
			const dialogs: Array<{ activity: unknown; title?: string; message?: string; button?: string }> = [];
			const AlertDialogBuilder = function (this: any, activity: unknown) {
				const dialog: (typeof dialogs)[number] = { activity };
				this.setTitle = (title: string) => ((dialog.title = title), this);
				this.setMessage = (message: string) => ((dialog.message = message), this);
				this.setPositiveButton = (button: string) => ((dialog.button = button), this);
				this.show = () => dialogs.push(dialog);
			};
			vi.stubGlobal('android', {
				os: { StrictMode: { getThreadPolicy: () => ({}), setThreadPolicy: vi.fn(), ThreadPolicy: { Builder } } },
				app: {
					AlertDialog: { Builder: AlertDialogBuilder },
					Application: {
						ActivityLifecycleCallbacks: function (impl: unknown) {
							return impl;
						},
					},
				},
			});
			vi.stubGlobal('androidx', { appcompat: { app: { AppCompatActivity: { prototype: { onCreate() {} }, extend } } } });
			vi.stubGlobal('java', {
				util: { ArrayList },
				net: {
					Socket: function (this: any) {
						this.connect = connect;
						this.close = () => {};
					},
					InetSocketAddress,
				},
			});
			const unregisterActivityLifecycleCallbacks = vi.fn();
			const app = {
				registerActivityLifecycleCallbacks,
				unregisterActivityLifecycleCallbacks,
				getPackageName: () => 'org.example',
				getPackageManager: () => ({ getLaunchIntentForPackage: () => ({ getComponent: () => ({ getClassName: () => 'org.example.MainActivity' }) }) }),
			};
			vi.stubGlobal('com', { tns: { NativeScriptApplication: { getInstance: () => app } } });
			return { extend, registerActivityLifecycleCallbacks, unregisterActivityLifecycleCallbacks, InetSocketAddress, dialogs };
		}

		it('registers the launcher activities and reports the failure over HTTP instead of rethrowing', async () => {
			vi.useFakeTimers();
			vi.spyOn(console, 'error').mockImplementation(() => {});
			const { extend, registerActivityLifecycleCallbacks } = stubAndroid(() => {});
			const { requests } = stubAndroidHttp();
			const { imported, importModule } = device({ failure: { message: 'entry threw' } });
			await (
				await freshLoader()
			)(OPTIONS, importModule);
			expect(extend.mock.calls.map((call: any[]) => call[0])).toEqual(['org.example.MainActivity', 'com.tns.NativeScriptActivity']);
			expect(registerActivityLifecycleCallbacks).toHaveBeenCalledOnce();
			expect(requests.map((request) => request.options.url)).toEqual([`${SERVER.origin}/__ns_dev__/boot-failed?reason=entry%20threw&token=a%2Bb`]);
			expect(imported).toEqual([DEV_SERVER_FILE, `${SERVER.origin}/@vite/env`, BOOT_URL]);
		});

		it('probes the host of a bracketed IPv6 origin', async () => {
			const { InetSocketAddress } = stubAndroid(() => {});
			await (
				await freshLoader()
			)(OPTIONS, device({ server: { origin: 'http://[fd00::2]:5180', token: 't' } }).importModule);
			expect(InetSocketAddress).toHaveBeenCalledWith('fd00::2', 5180);
		});

		it('shows the unreachable screen without fetching from the dev server when the port does not connect', async () => {
			vi.spyOn(console, 'error').mockImplementation(() => {});
			const { extend } = stubAndroid(() => {
				throw new Error('connect timed out');
			});
			const { imported, importModule } = device();
			await (
				await freshLoader()
			)(OPTIONS, importModule);
			expect(imported).toEqual([DEV_SERVER_FILE, SNAPSHOT_MANIFEST]);
			expect(extend).toHaveBeenCalledTimes(2);
		});

		it('polls the restart route over HTTP without probing the port again', async () => {
			vi.useFakeTimers();
			vi.spyOn(console, 'error').mockImplementation(() => {});
			const connect = vi.fn(() => {
				throw new Error('connect timed out');
			});
			stubAndroid(connect);
			const { requests } = stubAndroidHttp();
			await (
				await freshLoader()
			)(OPTIONS, device().importModule);
			expect(connect).toHaveBeenCalledOnce();

			await vi.advanceTimersByTimeAsync(2000);
			expect(connect).toHaveBeenCalledOnce();
			expect(requests.map((request) => request.options.url)).toEqual([expect.stringContaining(`${SERVER.origin}/__ns_dev__/restart?`)]);
		});

		it('shows the waiting screen without probing when dev-server.json is missing', async () => {
			vi.spyOn(console, 'error').mockImplementation(() => {});
			const connect = vi.fn();
			const { extend } = stubAndroid(connect);
			await (
				await freshLoader()
			)(OPTIONS, async (url) => {
				throw new Error(`Cannot find module '${url}'`);
			});
			expect(connect).not.toHaveBeenCalled();
			expect(extend).toHaveBeenCalledTimes(2);
		});

		it('boots the offline snapshot when the port does not connect, and shows the notice over the first resumed activity once', async () => {
			vi.useFakeTimers();
			vi.spyOn(console, 'warn').mockImplementation(() => {});
			const { extend, registerActivityLifecycleCallbacks, unregisterActivityLifecycleCallbacks, dialogs } = stubAndroid(() => {
				throw new Error('connect timed out');
			});
			const { requests } = stubAndroidHttp();
			const { imported, importModule } = snapshotDevice();
			await (
				await freshLoader()
			)(OPTIONS, importModule);

			expect(imported).toEqual([DEV_SERVER_FILE, SNAPSHOT_MANIFEST, ...SNAPSHOT_FILES]);
			expect(extend).not.toHaveBeenCalled();
			expect(registerActivityLifecycleCallbacks).toHaveBeenCalledOnce();

			const callbacks = registerActivityLifecycleCallbacks.mock.calls[0][0];
			const activity = {};
			callbacks.onActivityResumed(activity);
			callbacks.onActivityResumed(activity);
			expect(unregisterActivityLifecycleCallbacks).toHaveBeenCalledWith(callbacks);
			expect(dialogs).toEqual([{ activity, title: 'Dev server unreachable', message: expect.stringContaining('runs the version it last loaded'), button: 'OK' }]);

			await vi.advanceTimersByTimeAsync(2000);
			expect(requests.map((request) => request.options.url)).toEqual([expect.stringContaining(`${SERVER.origin}/__ns_dev__/restart?`)]);
		});
	});

	describe('offline snapshot on iOS', () => {
		function list<T>(items: T[]) {
			return { count: items.length, objectAtIndex: (index: number) => items[index] };
		}

		/** A key window whose root view controller presents what it is handed, attached to a window once `attached`. */
		function stubIosScreen(attached = true) {
			class UIWindowScene {}
			const presented: any[] = [];
			const root = {
				presentedViewController: null,
				view: { window: attached ? {} : null },
				presentViewControllerAnimatedCompletion: vi.fn((alert: unknown) => presented.push(alert)),
			};
			const scene = Object.assign(new UIWindowScene(), { windows: list([{ keyWindow: true, rootViewController: root }]) });
			vi.stubGlobal('UIWindowScene', UIWindowScene);
			vi.stubGlobal('UIApplication', { sharedApplication: { connectedScenes: { allObjects: list([scene]) } } });
			vi.stubGlobal('UIAlertController', {
				alertControllerWithTitleMessagePreferredStyle: (title: string, message: string) => ({
					title,
					message,
					actions: [] as unknown[],
					addAction(action: unknown) {
						this.actions.push(action);
					},
				}),
			});
			vi.stubGlobal('UIAlertAction', { actionWithTitleStyleHandler: (title: string) => ({ title }) });
			return { presented, root };
		}

		it('imports the snapshot in manifest order instead of launching the fallback app, and alerts over the first screen', async () => {
			vi.useFakeTimers({ now: 10_000 });
			const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
			const requested: string[] = [];
			const { UIApplicationMain } = stubIos(requested);
			const { presented } = stubIosScreen();
			const { imported, importModule } = snapshotDevice();

			await (
				await freshLoader()
			)(OPTIONS, importModule);

			expect(imported).toEqual([DEV_SERVER_FILE, `${SERVER.origin}/@vite/env`, SNAPSHOT_MANIFEST, ...SNAPSHOT_FILES]);
			expect(importModule).toHaveBeenCalledWith(SNAPSHOT_MANIFEST, { with: { type: 'json' } });
			expect(UIApplicationMain).not.toHaveBeenCalled();
			expect(warn.mock.calls[0][0]).toContain('booting the offline snapshot');

			await vi.advanceTimersByTimeAsync(1000);
			expect(presented).toEqual([expect.objectContaining({ title: 'Dev server unreachable', message: expect.stringContaining('runs the version it last loaded'), actions: [{ title: 'OK' }] })]);

			await vi.advanceTimersByTimeAsync(1000);
			expect(requested).toEqual([expect.stringContaining(`${SERVER.origin}/__ns_dev__/restart?`)]);
		});

		it('waits for a screen attached to a window before alerting', async () => {
			vi.useFakeTimers();
			vi.spyOn(console, 'warn').mockImplementation(() => {});
			stubIos();
			const { presented, root } = stubIosScreen(false);
			await (
				await freshLoader()
			)(OPTIONS, snapshotDevice().importModule);

			await vi.advanceTimersByTimeAsync(1500);
			expect(presented).toEqual([]);
			root.view.window = {};
			await vi.advanceTimersByTimeAsync(250);
			expect(presented).toHaveLength(1);
		});

		it('launches the fallback app, without the notice, when a snapshot module fails', async () => {
			vi.useFakeTimers();
			vi.spyOn(console, 'warn').mockImplementation(() => {});
			const error = vi.spyOn(console, 'error').mockImplementation(() => {});
			const { UIApplicationMain } = stubIos();
			const { presented } = stubIosScreen();
			const { imported, importModule } = snapshotDevice({ failing: SNAPSHOT_FILES[1] });

			await (
				await freshLoader()
			)(OPTIONS, importModule);
			await vi.advanceTimersByTimeAsync(1000);

			expect(imported.slice(-2)).toEqual(SNAPSHOT_FILES.slice(0, 2));
			expect(UIApplicationMain).toHaveBeenCalledWith(0, null, null, 'NSDevBootFallbackAppDelegate');
			expect(error.mock.calls[0][0]).toContain('the offline snapshot failed to boot');
			expect(presented).toEqual([]);
		});

		it("boots a full build's bundle.mjs and says the app runs its last build", async () => {
			vi.useFakeTimers();
			const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
			const { UIApplicationMain } = stubIos();
			const { presented } = stubIosScreen();
			const bundle = `./${OFFLINE_SNAPSHOT_DIR}/bundle.mjs`;
			const imported: string[] = [];
			const importModule = vi.fn(async (url: string, _options?: ImportCallOptions): Promise<any> => {
				imported.push(url);
				if (url === DEV_SERVER_FILE) return { default: SERVER };
				if (url === SNAPSHOT_MANIFEST) return { default: { modules: ['bundle.mjs'], kind: 'build', writtenAt: '2026-12-01T10:00:00.000Z' } };
				if (url === bundle) return {};
				throw new Error(`fetch failed: ${url}`);
			});

			await (
				await freshLoader()
			)(OPTIONS, importModule);
			await vi.advanceTimersByTimeAsync(1000);

			expect(imported.slice(-2)).toEqual([SNAPSHOT_MANIFEST, bundle]);
			expect(UIApplicationMain).not.toHaveBeenCalled();
			expect(warn.mock.calls[0][0]).toContain('booting the offline build');
			expect(presented[0].message).toContain('runs the last build of the app');
			expect(presented[0].message).not.toContain('is missing');
		});

		it('shows the unreachable screen when the manifest names no modules or names one outside the snapshot', async () => {
			vi.spyOn(console, 'error').mockImplementation(() => {});
			for (const manifest of [null, {}, { modules: [] }, { modules: ['../bundle.mjs'] }, { modules: ['nested/main.mjs'] }, { modules: [42] }]) {
				const { UIApplicationMain } = stubIos();
				const { imported, importModule } = snapshotDevice({ manifest });
				await (
					await freshLoader()
				)(OPTIONS, importModule);
				expect(imported.at(-1)).toBe(SNAPSHOT_MANIFEST);
				expect(UIApplicationMain).toHaveBeenCalledWith(0, null, null, 'NSDevBootFallbackAppDelegate');
			}
		});
	});
});

describe('bootFromAppFiles', () => {
	const file = (name: string) => `./${OFFLINE_SNAPSHOT_DIR}/${name}`;

	/** A device with the app's files, and a `dev-server.json` if `server` is given. */
	function appDevice(options: { server?: unknown; failure?: Failure; failing?: string } = {}) {
		const imported: string[] = [];
		const bootAppFiles = vi.fn(async (_server: unknown, importEntry: () => Promise<unknown>) => {
			await importEntry();
			return options.failure;
		});
		const importModule = vi.fn(async (url: string, _options?: ImportCallOptions): Promise<any> => {
			imported.push(url);
			if (url === options.failing) throw new Error('module threw');
			if (url === DEV_SERVER_FILE && options.server === undefined) throw new Error(`Cannot find module '${url}'`);
			if (url === DEV_SERVER_FILE) return { default: options.server };
			return url === file(APP_FILES.client) ? { bootAppFiles } : {};
		});
		return { imported, importModule, bootAppFiles };
	}

	it('boots the env, the boot module, the client and the entry in that order, from files only', async () => {
		const { imported, importModule, bootAppFiles } = appDevice({ server: SERVER });
		await bootFromAppFiles(importModule);
		expect(imported).toEqual([file(APP_FILES.env), file(APP_FILES.boot), file(APP_FILES.client), DEV_SERVER_FILE, file(APP_FILES.entry)]);
		expect(bootAppFiles).toHaveBeenCalledWith(SERVER, expect.any(Function));
	});

	it.each([
		['there is no dev-server.json', undefined],
		['dev-server.json names no server', {}],
	])('boots the same, without a word or a request, when %s', async (_what, server) => {
		const logged = (['log', 'info', 'warn', 'error'] as const).map((level) => vi.spyOn(console, level).mockImplementation(() => {}));
		const requested: string[] = [];
		const { UIApplicationMain } = stubIos(requested);
		const { imported, importModule, bootAppFiles } = appDevice({ server });
		await bootFromAppFiles(importModule);
		expect(imported.at(-1)).toBe(file(APP_FILES.entry));
		expect(bootAppFiles).toHaveBeenCalledWith(undefined, expect.any(Function));
		expect(requested).toEqual([]);
		expect(UIApplicationMain).not.toHaveBeenCalled();
		for (const spy of logged) expect(spy).not.toHaveBeenCalled();
	});

	it.each([
		['the entry fails to boot', { failure: { message: 'entry threw' } }],
		['a file fails to load', { failing: file(APP_FILES.boot) }],
	])('launches the fallback app, without a request, when %s', async (_what, options) => {
		vi.spyOn(console, 'error').mockImplementation(() => {});
		const requested: string[] = [];
		const { UIApplicationMain } = stubIos(requested);
		vi.resetModules();
		await (await import('./dev-boot-loader.js')).bootFromAppFiles(appDevice({ server: SERVER, ...options }).importModule);
		expect(UIApplicationMain).toHaveBeenCalledWith(0, null, null, 'NSDevBootFallbackAppDelegate');
		expect(requested).toEqual([]);
	});
});

describe('httpGet on Android', () => {
	const ROUTE_URL = `${SERVER.origin}/__ns_dev__/restart?token=t`;

	function get(timeoutSeconds = 3) {
		const done = vi.fn();
		httpGet('android', ROUTE_URL, timeoutSeconds, done);
		return done;
	}

	it('GETs the URL through Async.Http.MakeRequest, timing out in milliseconds', () => {
		vi.useFakeTimers();
		vi.stubGlobal('java', { util: { ArrayList } });
		const { MakeRequest, requests } = stubAndroidHttp();
		get(5);
		expect(MakeRequest).toHaveBeenCalledOnce();
		const { options } = requests[0];
		expect(options.url).toBe(ROUTE_URL);
		expect(options.method).toBe('GET');
		expect(options.timeout).toBe(5000);
		expect(options.headers.items).toEqual([{ key: 'Accept', value: 'application/json' }]);
	});

	it('answers once with the body on a 2xx status, the timer cleared', () => {
		vi.useFakeTimers();
		vi.stubGlobal('java', { util: { ArrayList } });
		const { requests } = stubAndroidHttp();
		const done = get();
		requests[0].callback.onComplete({ statusCode: 200, responseAsString: '{"ok":true}', error: null }, null);
		vi.advanceTimersByTime(10_000);
		expect(done.mock.calls).toEqual([[true, '{"ok":true}']]);
	});

	it('is not ok on a non-2xx status, and passes its body on', () => {
		vi.useFakeTimers();
		vi.stubGlobal('java', { util: { ArrayList } });
		const { requests } = stubAndroidHttp();
		const done = get();
		requests[0].callback.onComplete({ statusCode: 409, responseAsString: '{"ok":false}', error: null }, null);
		expect(done.mock.calls).toEqual([[false, '{"ok":false}']]);
	});

	it('is not ok when the result carries an error, whatever its status', () => {
		vi.useFakeTimers();
		vi.stubGlobal('java', { util: { ArrayList } });
		const { requests } = stubAndroidHttp();
		const done = get();
		requests[0].callback.onComplete({ statusCode: 200, responseAsString: null, error: { message: 'reset' } }, null);
		expect(done.mock.calls).toEqual([[false, undefined]]);
	});

	it('answers once on onError', () => {
		vi.useFakeTimers();
		vi.spyOn(console, 'error').mockImplementation(() => {});
		vi.stubGlobal('java', { util: { ArrayList } });
		const { requests } = stubAndroidHttp();
		const done = get();
		requests[0].callback.onError('no result', null);
		vi.advanceTimersByTime(10_000);
		expect(done.mock.calls).toEqual([[false, undefined]]);
	});

	it('answers once when no callback arrives within the timeout plus a second, ignoring a late one', () => {
		vi.useFakeTimers();
		vi.stubGlobal('java', { util: { ArrayList } });
		const { requests } = stubAndroidHttp();
		const done = get(3);
		vi.advanceTimersByTime(3999);
		expect(done).not.toHaveBeenCalled();
		vi.advanceTimersByTime(1);
		expect(done.mock.calls).toEqual([[false, undefined]]);
		requests[0].callback.onComplete({ statusCode: 200, responseAsString: '{}', error: null }, null);
		expect(done).toHaveBeenCalledOnce();
	});

	it('answers once when MakeRequest throws', () => {
		vi.useFakeTimers();
		vi.spyOn(console, 'error').mockImplementation(() => {});
		vi.stubGlobal('java', { util: { ArrayList } });
		stubAndroidHttp(() => {
			throw new Error('no such class');
		});
		const done = get();
		vi.advanceTimersByTime(10_000);
		expect(done.mock.calls).toEqual([[false, undefined]]);
	});
});

import type { InstrumentationMode } from '../profiling';

export interface IConfigPlatform {
	/**
	 * App's bundle id
	 */
	id?: string;
	/**
	 * @deprecated Since runtime 9.1 uncaught JS errors no longer crash the app by default, so this flag is
	 * no longer needed; remove it, or set the top-level `uncaughtErrorPolicy` instead.
	 * The CLI copies a `true` value here to the top level of the emitted `package.json`, where it is still
	 * honored exactly like the top-level `discardUncaughtJsExceptions`.
	 */
	discardUncaughtJsExceptions?: boolean;
	/**
	 * Custom runtime package name.
	 * Override the npm package name of the NativeScript runtime used for this platform.
	 * For example, "@nativescript/ios-hermes"
	 */
	runtimePackageName?: string;
}

interface IOSSPMPackageBase {
	name: string;
	libs: string[];
	/**
	 * Optional: If you have more targets (like widgets for example)
	 * you can list their names here to include the Swift Package with them
	 */
	targets?: string[];
}

export interface IOSRemoteSPMPackage extends IOSSPMPackageBase {
	repositoryURL: string;
	version: string;
}

export interface IOSLocalSPMPackage extends IOSSPMPackageBase {
	path: string;
}

export type IOSSPMPackage = IOSRemoteSPMPackage | IOSLocalSPMPackage;

interface IConfigIOS extends IConfigPlatform {
	/**
	 * Swift Package Manager
	 * List packages to be included in the iOS build.
	 */
	SPMPackages?: Array<IOSSPMPackage>;
	/**
	 * Include native source code from anywhere
	 */
	NativeSource?: Array<{
		/**
		 * The folder name which will group these referenced files together in Xcode
		 */
		name: string;
		/**
		 * The path to the native source code.
		 * You can also use glob patterns, including directories outside of the project root.
		 */
		path: string;
	}>;
}

interface IConfigVisionOS extends IConfigIOS {}

interface IConfigTvOS extends IConfigIOS {}

interface IConfigAndroid extends IConfigPlatform {
	/**
	 * These are the v8 runtime flags you can pass in, you must have "--expose_gc" as this is used in the runtime
	 */
	v8Flags?: string;

	/**
	 * Enable code cache by setting this to "true"
	 */
	codeCache?: boolean;

	/**
	 * Depreciated
	 * Do not change
	 */
	heapSnapshotScript?: string;

	/**
	 * Depreciated
	 * Do No change - File to use for Snapshots
	 */
	SnapshotFile?: string;

	/**
	 * Directory of profiler out put files
	 */
	profilerOutputDir?: string;

	/**
	 * How frequently in MS to automatically trigger a gc (0 = Disabled & Default)
	 * Docs: https://docs.nativescript.org/core-concepts/android-runtime/advanced-topics/memory-management
	 */
	gcThrottleTime?: number;

	/**
	 * "none" & "full" is supported, "full" is depreciated
	 * Default: none
	 */
	markingMode?: string;

	/**
	 * Allow time zone changes to notify app, default: false
	 */
	handleTimeZoneChanges?: boolean;

	/**
	 * Maximum size of a single output string; default: 1024
	 */
	maxLogcatObjectSize?: number;

	/**
	 * Enable logging in Release applications, default: false
	 */
	forceLog?: boolean;

	/**
	 * How frequently in ms that it does the freeMemoryRatio check
	 * Docs: https://docs.nativescript.org/core-concepts/android-runtime/advanced-topics/memory-management
	 */
	memoryCheckInterval?: number;

	/**
	 * Percentage of memory (0.0 to 1.0) before it forces a GC (default & disabled = 0)
	 * Paired with he memoryCheckInterval
	 * Docs: https://docs.nativescript.org/core-concepts/android-runtime/advanced-topics/memory-management
	 */
	freeMemoryRatio?: number;

	/**
	 * Used for Advanced debugging
	 */
	enableLineBreakpoints?: boolean;

	/**
	 * Enable the multithreaded JavaScript engine, this will probably break plugins...
	 * Default: false - disabled.
	 */
	enableMultithreadedJavascript?: boolean;
}

interface IConfigHarmonyOS extends IConfigPlatform {}

/**
 * New windows on desktop. Sizes are in logical pixels.
 */
interface IConfigDesktopWindow {
	/**
	 * Linux: the window title. Default: the app name.
	 * Windows: only for apps without package identity (unpackaged and MSI builds); packaged apps
	 * take the package display name.
	 */
	title?: string;
	/** Linux default: 1024. Windows default: picked by the system. */
	width?: number;
	/** Linux default: 768. Windows default: picked by the system. */
	height?: number;
	minWidth?: number;
	minHeight?: number;
	/** Not supported on Linux: GTK 4 has no maximum window size. */
	maxWidth?: number;
	/** Not supported on Linux: GTK 4 has no maximum window size. */
	maxHeight?: number;
	/** Default: true */
	resizable?: boolean;
	/**
	 * 'hidden' removes the title bar and lets the content fill the window. The window buttons
	 * stay, drawn over the content, and the ActionBar makes room for them.
	 * Default: 'default' (the system's title bar)
	 */
	titleBar?: 'default' | 'hidden';
}

interface IConfigLinux extends IConfigPlatform {
	/**
	 * V8 flags set before the runtime starts, e.g. '--expose_gc'.
	 * Development runtimes also take $NS_V8_FLAGS.
	 */
	v8Flags?: string;
	/**
	 * Title and size of new windows.
	 */
	window?: IConfigDesktopWindow;
	/**
	 * Keeps the app's native controls light or dark whatever the desktop uses, like a fixed
	 * light/dark app theme on Android or iOS.
	 * Default: 'system' (follows the desktop)
	 */
	appearance?: 'system' | 'light' | 'dark';
	/**
	 * Exit once the last window closes, even with timers or watchers still running.
	 * Set false to keep running without a window and exit with `process.exit()`.
	 * Default: true
	 */
	quitOnLastWindowClosed?: boolean;
	/**
	 * Release builds ship the app folder as one read-only archive, app.nsbundle, next to the
	 * executable. App code reads it through the usual file APIs; writing to app files fails.
	 * Debug builds (LiveSync, HMR) always use the plain folder.
	 * Default: true
	 */
	bundle?: boolean;
	/**
	 * Globs (relative to the app folder) of files that stay real files in app.nsbundle.unpacked,
	 * for code that opens them by path. Native addons (.node, .so) are always unpacked.
	 * Default: ['fonts/**']
	 */
	bundleUnpack?: string[];
	/**
	 * Encrypt the bundle with a key generated for each build and embedded in the executable,
	 * so the app's sources don't ship readable. Release builds only; overridable with
	 * --source-protect / --no-source-protect, and --source-protect-key-hex sets the key.
	 * A requested source protection that can't be applied fails the build.
	 * Default: false
	 */
	sourceProtect?: boolean;
	/**
	 * Release build switches baked into the executable.
	 */
	fuses?: {
		/** Refuse an app.nsbundle that doesn't match the build. Default: true when bundled */
		bundleIntegrity?: boolean;
		/** Run only from app.nsbundle, never from a plain app folder. Default: true when bundled */
		onlyLoadAppFromBundle?: boolean;
		/** Allow attaching DevTools with --inspect. Default: false */
		inspector?: boolean;
		/** Honor runtime command line flags and environment overrides. Default: false */
		envOverrides?: boolean;
	};
}

interface IConfigWindows extends IConfigPlatform {
	/**
	 * Seal the app's webpack output into an encrypted app.nsbundle instead of shipping it as plaintext.
	 * Only takes effect on release builds; overridable per-invocation with
	 * --source-protect / --no-source-protect.
	 * Default: false
	 */
	sourceProtect?: boolean;
	/**
	 * Title and size of new windows. Ignored on Xbox, where apps fill the screen.
	 */
	window?: IConfigDesktopWindow;
}

interface IConfigCLI {
	/**
	 * Set the package manager to use for this project.
	 * Defaults to the CLI set package manager, or `npm` if not set globally
	 */
	packageManager: 'yarn' | 'pnpm' | 'npm';

	/**
	 * Optional - Override the files or paths to clean when running the `ns clean` command
	 */
	pathsToClean?: string[];

	/**
	 * Optional - Additional files or paths to clean when running the `ns clean` command, the paths are appended to the default list of paths.
	 */
	additionalPathsToClean?: string[];
}

interface IConfigHook {
	// prettier-ignore
	/**
	 * Event name for when to run the hook.
	 * Possible event names are any of the following with the pattern
	 * `before-*` and `after-*`
	 *
	 *	* `buildAndroidPlugin` - Builds aar file for Android plugin, runs during prepareNativeApp
	 *	* `buildAndroid` - Builds Android app
	 *	* `buildIOS` - Builds iOS app
	 *	* `checkEnvironment` - Validate project env, runs during ns doctor, clean, and most build commands
	 *	* `checkForChanges` - Changes occurred during watch
	 *	* `install` - Application installed to device/emulator
	 *	* `prepare` - Compiles webpack and prepares native app in platforms folder
	 *	* `prepareNativeApp` - Preparing the actual native app, runs during prepare/watch hook
	 *	* `resolveCommand` - Resolves command and arguments, runs before all cli commands
	 *	* `watch` - Setup watchers for live sync, runs during prepare hook
	 *	* `watchPatterns` - Setup watch patterns, runs during watch hook
	 */
	type:
		| 'before-buildAndroidPlugin'	| 'after-buildAndroidPlugin'
		| 'before-buildAndroid'			| 'after-buildAndroid'
		| 'before-buildIOS'				| 'after-buildIOS'
		| 'before-checkEnvironment'		| 'after-checkEnvironment'
		| 'before-checkForChanges'		| 'after-checkForChanges'
		| 'before-install'				| 'after-install'
		| 'before-prepare'				| 'after-prepare'
		| 'before-prepareNativeApp'		| 'after-prepareNativeApp'
		| 'before-resolveCommand'		| 'after-resolveCommand'
		| 'before-watch'				| 'after-watch'
		| 'before-watchPatterns'		| 'after-watchPatterns';

	/**
	 * Path to the hook script file to run
	 */
	script: string;
}

interface IConfigEmbedProps {
	/**
	 * Relative path to the platform host project directory.
	 */
	hostProjectPath?: string;
	/**
	 * (Android only) Optional custom module name.
	 */
	hostProjectModuleName?: string;
}

interface IConfigEmbed extends IConfigEmbedProps {
	/**
	 * iOS specific embed configurations
	 */
	ios?: IConfigEmbedProps;
	/**
	 * Android specific embed configurations
	 */
	android?: IConfigEmbedProps;
}

interface ISecurityConfig {
	/**
	 * Enable remote ES module loading in production.
	 * Default: false
	 *
	 * When false, any attempt to import("https://...") in production
	 * will throw an error.
	 */
	allowRemoteModules: boolean;

	/**
	 * Restrict remote modules to specific URL prefixes.
	 * Only used when allowRemoteModules is true.
	 *
	 * If empty or not provided, all HTTPS URLs are allowed
	 * (not recommended for production).
	 */
	remoteModuleAllowlist?: string[];
}

type BundlerType = 'webpack' | 'vite';

/**
 * What the runtime does with an uncaught JS error or unhandled promise rejection once no
 * `globalThis` `error` / `unhandledrejection` listener has called `preventDefault()` on it.
 *
 * - `'report'` - log the error, fire `Application.uncaughtErrorEvent` and keep the app running.
 * - `'throw'` - after reporting, rethrow the error natively. An error thrown while a native
 *   caller is on the stack is rethrown synchronously at that boundary (a native try/catch
 *   around the call can handle it); errors from timers, microtasks and rejections are thrown
 *   from a clean frame on the runtime loop. The app terminates only if nothing catches it,
 *   in which case crash reporters capture it with the JavaScript stack attached.
 */
export type UncaughtErrorPolicy = 'report' | 'throw';

export interface NativeScriptConfig {
	/**
	 * App's bundle id
	 * Used for both iOS and Android if they use the same bundle id. You can override per platform in the respective platform specific configurations.
	 */
	id?: string;
	/**
	 * App's main entry file - this setting overrides the value set in package.json
	 */
	main?: string;
	/**
	 * Path to the app source directory
	 * This is often the `src` or `app` directory however can be changed.
	 */
	appPath?: string;
	/**
	 * App_Resources path
	 * This is often at the root or inside `src` or `app` directory however can be anywhere.
	 */
	appResourcesPath?: string;
	shared?: boolean;
	previewAppSchema?: string;
	overridePods?: string;
	/**
	 * Custom platform project name.
	 * By default, the platforms/{platform}/{name} is based on the basename of the project directory.
	 * You can override that to use a name of your choice by setting this.
	 */
	projectName?: string;
	/**
	 * For embedding into existing platform host projects.
	 */
	embed?: IConfigEmbed;
	/**
	 * @deprecated Use `bundlerConfigPath` instead.
	 * Custom webpack config path
	 * The default is `webpack.config.js` in the root however you can use a custom name and place elsewhere.
	 */
	webpackConfigPath?: string;
	/**
	 * Custom bundler config path
	 * For example, `vite.config.ts`, `webpack.config.js`, etc.
	 * The default is `webpack.config.js` however you can use a custom name and place elsewhere.
	 */
	bundlerConfigPath?: string;
	/**
	 * Bundler to use for this project.
	 * Default is 'webpack'.
	 */
	bundler?: BundlerType;
	/**
	 * Enable runtime logging of script loading.
	 */
	logScriptLoading?: boolean;
	/**
	 * Show visual error display when an uncaught JS exception occurs.
	 */
	showErrorDisplay?: boolean;
	/**
	 * Policy for uncaught JS errors and unhandled promise rejections that no listener handled.
	 * Default: `'report'` - the app keeps running.
	 *
	 * Requires runtime 9.1+ (iOS and Android); older runtimes ignore the key and crash on
	 * uncaught errors as before. Read only from the top level of the config - a value nested
	 * under `ios` / `android` has no effect.
	 *
	 * To handle individual errors instead, add a `globalThis` listener and cancel the event:
	 * `globalThis.addEventListener('unhandledrejection', (e) => e.preventDefault())`.
	 */
	uncaughtErrorPolicy?: UncaughtErrorPolicy;
	/**
	 * @deprecated Since runtime 9.1 uncaught JS errors no longer crash the app by default, so this flag is
	 * no longer needed. Remove it, or use `uncaughtErrorPolicy`.
	 *
	 * Still honored while deprecated, with a one-time runtime warning: `true` routes uncaught errors to
	 * `Application.discardedErrorEvent` (instead of `uncaughtErrorEvent`), skips the fatal log and
	 * suppresses `uncaughtErrorPolicy: 'throw'`. `false` is ignored - it does NOT restore the old
	 * crash-on-uncaught behavior; set `uncaughtErrorPolicy: 'throw'` for that.
	 */
	discardUncaughtJsExceptions?: boolean;
	/**
	 * iOS specific configurations
	 * Various iOS specific configurations including iOS runtime flags.
	 */
	ios?: IConfigIOS;
	/**
	 * Vision Pro specific configurations
	 * Various VisionOS specific configurations including iOS runtime flags.
	 */
	visionos?: IConfigVisionOS;
	/**
	 * Apple TV specific configurations
	 * Various tvOS specific configurations including iOS runtime flags.
	 */
	tvos?: IConfigTvOS;
	/**
	 * Android specific configurations
	 * Various Android specific configurations including Android runtime flags.
	 */
	android?: IConfigAndroid;
	/**
	 * Windows specific configurations
	 * Various Windows specific configurations (WinUI 3 / windows-runtime).
	 */
	windows?: IConfigWindows;
	/**
	 * Linux specific configurations.
	 */
	linux?: IConfigLinux;
	/**
	 * HarmonyOS specific configurations.
	 */
	harmonyos?: IConfigHarmonyOS;
	/**
	 * Enable profiling for the application. Default: no profiling
	 * In most cases when profiling, you will want to use "timeline"
	 */
	profiling?: InstrumentationMode;
	/**
	 * Set the default CSS parser that NativeScript will use.
	 * Default: css-tree
	 */
	cssParser?: 'rework' | 'nativescript' | 'css-tree';

	/**
	 * Optionally specify a list of npm package names for which you would like the NativeScript CLI to ignore when attaching native dependencies to the build
	 */
	ignoredNativeDependencies?: string[];

	/**
	 * Set cli options
	 */
	cli?: IConfigCLI;

	/**
	 * Set project persistent hooks to run
	 */
	hooks?: IConfigHook[];

	/**
	 * Security configurations
	 */
	security?: ISecurityConfig;
}

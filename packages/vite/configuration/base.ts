import { searchForWorkspaceRoot, type UserConfig } from 'vite';
import path from 'path';
import { existsSync, readFileSync } from 'fs';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import { viteStaticCopy } from 'vite-plugin-static-copy';
// Plain JavaScript apps load this file without `typescript` installed: never import
// it here or in anything this file pulls in; go through helpers/typescript.ts.
import { getCliFlags } from '../helpers/cli-flags.js';
import { isOfflineFallbackBuild, nativescriptDevServer, offlineFallbackBuildOutputPlugin, type NativeScriptDevServerOptions } from '../helpers/dev-server-options.js';
import { nsSkipStaticCopyPlugin } from '../hmr/server/dev-static-copy.js';
import NativeScriptPlugin from '../helpers/resolver.js';
import nsConfigAsJsonPlugin from '../helpers/config-as-json.js';
import { getDevServerFsAllow, getPackageJson, getProjectRootPath } from '../helpers/project.js';
import { aliasCssTree } from '../helpers/css-tree.js';
import { coreSupportsCssLayers } from '../helpers/css-ast.js';
import { getGlobalDefines } from '../helpers/global-defines.js';
import { getWorkerPlugins, workerHmrUrlPlugin, nativescriptWorkerLoaderStubPlugin } from '../helpers/workers.js';
import { resolveShareWorkerChunks, shareWorkerChunksPlugin, type ShareWorkerChunksOptions } from '../helpers/share-worker-chunks.js';
import { getTsConfigData, getTsConfigFile } from '../helpers/ts-config-paths.js';
import { cliPlugin } from '../helpers/ns-cli-plugins.js';
import { dynamicImportPlugin } from '../helpers/dynamic-import-plugin.js';
import { mainEntryPlugin, mainEntrySideEffectsPlugin } from '../helpers/main-entry.js';
import { inspectorEntryPlugin } from '../helpers/inspector-entry.js';
import { createUiRegistrationPlugin } from '../helpers/ui-registration.js';
import { getProjectFlavor, setProjectFlavor } from '../helpers/flavor.js';
import { optimizeDepsPlatformResolver } from '../helpers/esbuild-platform-resolver.js';
import { resolveVerboseFlag, createFilteredViteLogger } from '../helpers/logging.js';
import { applyDependencyConfigs, type DependencyConfigsOptions } from '../helpers/external-configs.js';
import { getHMRPlugins } from '../hmr/server/index.js';
import type { Platform } from '../helpers/platform-types.js';
import { packagePlatformResolverPlugin } from '../helpers/package-platform-aliases.js';
import { getPlatformExtensions } from '../helpers/platform-extensions.js';
import { findPackageInNodeModules } from '../helpers/module-resolution.js';
import { createPlatformCssPlugin } from '../helpers/css-platform-plugin.js';
import { createNativeClassTransformerPlugin } from '../helpers/nativeclass-transformer-plugin.js';
import { isNativeESClassesEnabled } from '../helpers/nativeclass-transform.js';
import { nativescriptLegacyInterop, nativescriptNativeNamespaceImports } from '../helpers/native-interop-plugin.js';
import { getThemeCoreGenericAliases } from '../helpers/theme-core-plugins.js';
import { postcssConfigPlugin } from '../helpers/postcss-platform-config.js';
import { getProjectAppPath, getProjectAppRelativePath } from '../helpers/utils.js';
import { appComponentsPlugin } from '../helpers/app-components.js';
import { normalizeModuleId } from '../helpers/normalize-id.js';
import { getHmrWatchIgnoreGlobs, getNodeModulesWatchGlobs } from '../helpers/hmr-scope.js';
import { getDevOptimizeDeps, nsDepScanUnresolvedPlugin } from '../helpers/dev-optimize-deps.js';
import { getOptimizeDepsDefine, optimizeDepsEsmRequirePlugin } from '../helpers/optimize-deps.js';
import { nonWebpackRequirePlugin } from '../helpers/non-webpack-require.js';
import { unicodePropertiesPlugin } from '../helpers/unicode-properties.js';
import { nonAsciiNamesPlugin } from '../helpers/non-ascii-names.js';
import { bundledRequirePlugin } from '../helpers/bundled-require.js';
import { sbgClassNamesPlugin } from '../helpers/sbg-class-names.js';
import { minifyOptionsPlugin } from '../helpers/minify-options.js';
import { assetFileNames, chunkFileNames } from '../helpers/chunk-file-names.js';
import { nativescriptBuiltinModules } from '../helpers/builtin-modules.js';
const require = createRequire(import.meta.url);
// Optional PostCSS import plugin (only used if available)
// Try to load postcss-import to control CSS @import resolution simply
let postcssImport: any = null;
try {
	// use CommonJS require to load from workspace
	postcssImport = require('postcss-import');
} catch {}

const distOutputFolder = process.env.NS_VITE_DIST_DIR || '.ns-vite-build';
const hmrPort = process.env.NS_HMR_PORT ? Number(process.env.NS_HMR_PORT) : 5173;
// HMR dev server options with socket
const useHttps = process.env.NS_HTTPS === '1' || process.env.NS_HTTPS === 'true';

const projectRoot = getProjectRootPath();
const appSourceDir = getProjectAppPath();
const resolveFromAppRoot = (subPath: string) => path.resolve(projectRoot, getProjectAppRelativePath(subPath));

let packageRoots: { coreRoot: string; themeCoreRoot: string | undefined } | undefined;

// Resolved on first use: importing this module must not require cwd to be an app.
function resolvePackageRoots() {
	if (packageRoots) return packageRoots;
	// Prefer monorepo source (packages/core) when present to match webpack5 behavior,
	// else fall back to node_modules resolution.
	const workspaceCorePkg = path.resolve(projectRoot, '../../packages/core/package.json');
	const coreRoot = normalizeModuleId(path.dirname(existsSync(workspaceCorePkg) ? workspaceCorePkg : require.resolve('@nativescript/core/package.json', { paths: [projectRoot] })));
	// Hoisted workspace dependencies: declared at the workspace root, consumed
	// by an app package without its own node_modules copy.
	const themePkgDir = findPackageInNodeModules('nativescript-theme-core', projectRoot);
	packageRoots = { coreRoot, themeCoreRoot: themePkgDir && existsSync(themePkgDir) ? normalizeModuleId(themePkgDir) : undefined };
	return packageRoots;
}

/**
 * The options `baseConfig` takes for every flavor. A flavor config takes them
 * as its `baseConfig` option and passes them on, so an option added here
 * reaches every flavor without a change to it.
 *
 * `dependencyConfigs`: which dependencies' `nativescript.vite.mjs` the config
 * gets, or `'last'` when its caller applies them itself, with
 * `applyDependencyConfigs`, after adding its own config.
 */
export interface BaseConfigOptions extends DependencyConfigsOptions, NativeScriptDevServerOptions, ShareWorkerChunksOptions {
	/**
	 * Whether to write out Unicode properties like `\p{L}` in regular expression
	 * literals, which the runtimes can't parse, and to quote non-ASCII property
	 * names in minified output, some of which they can't parse either. On by
	 * default; turn it off for a runtime whose V8 has Unicode data.
	 */
	expandUnicodeProperties?: boolean;
	/**
	 * Whether an HMR session terminates the workers a module created right before
	 * that module re-runs. Off by default: the app stops its own workers, e.g. on
	 * `nativescript:beforeRerun`. They are terminated without a chance to clean up.
	 */
	terminateWorkersOnRerun?: boolean;
}

export const baseConfig = ({ mode, flavor, dependencyConfigs, offlineFallback, shareWorkerChunks, warmupAfterLaunch, expandUnicodeProperties = true, terminateWorkersOnRerun = false }: { mode: string; flavor?: string } & BaseConfigOptions): UserConfig => {
	const targetMode = mode === 'development' ? 'development' : 'production';
	const { coreRoot: NS_CORE_ROOT, themeCoreRoot: THEME_CORE_ROOT } = resolvePackageRoots();

	const cliFlags = getCliFlags();
	const verbose = resolveVerboseFlag({ env: process.env, cliFlags });
	// console.log("cliFlags:", cliFlags);
	const isDevMode = targetMode === 'development';
	const debug = !!process.env.DEBUG || isDevMode;
	const hmrActive = isDevMode && !!cliFlags.hmr;
	// The `vite build --watch` the HMR dev server runs for `offlineFallback: 'build'`.
	const offlineFallbackBuild = !hmrActive && isOfflineFallbackBuild();
	let platform = cliFlags.platform as Platform;
	if (cliFlags.android) {
		platform = 'android';
	} else if (cliFlags.tvos) {
		platform = 'tvos';
	} else if (cliFlags.ios) {
		platform = 'ios';
	} else if (cliFlags.visionos) {
		platform = 'visionos';
	}
	if (verbose) {
		console.log('--------------');
		// console.log("Vite config mode:", mode);
		console.log('Platform:', platform);
		console.log('Mode:', targetMode);
		console.log('HMR active:', hmrActive);
		console.log('--------------');
	}

	flavor = flavor || (getProjectFlavor() as string);
	// Seed the flavor singleton with the config-declared flavor so every later
	// getProjectFlavor() consumer sees the truth even when package.json
	// detection can't — see setProjectFlavor for the hoisted-monorepo case.
	setProjectFlavor(flavor);
	if (verbose) {
		console.log(`Building for ${flavor}.`);
	}

	// Filtered logger to suppress noisy warnings
	const filteredLogger = createFilteredViteLogger();

	const tsConfig = getTsConfigData({ platform, verbose });
	const tsConfigFile = getTsConfigFile();

	// Common resolve configuration for both main and worker builds
	const platformExtensions = getPlatformExtensions(platform);

	const themeGenericAliases = getThemeCoreGenericAliases(THEME_CORE_ROOT, platform);

	const resolveConfig = {
		// ensures Vite prefers ESM entry‑points
		// A few packages have react-native specifiers which work well for NS as well
		mainFields: ['module', 'react-native', 'main'],
		conditions: ['module', 'react-native', 'import', 'browser', 'default'],
		// use this with merge config if need
		// we list common dedupes here
		dedupe: ['@nativescript/core', 'nativescript-vue', 'vue', '@tanstack/solid-router', '@tanstack/react-router', '@tanstack/router-core', '@tanstack/history'],
		// Alias "@" and "~" to your src directory for cleaner imports
		alias: [
			// Hard dedupe for @nativescript/core across monorepos / linked workspaces
			// Map all specifiers to the single resolved root under the app's node_modules
			// Canonicalize trailing /index subpath imports so '@nativescript/core/foo' and '@nativescript/core/foo/index'
			// resolve to the exact same module id. This prevents duplicate evaluation of core submodules (profiling, layouts)
			// which can break timers, decorators and alignment tests under Vite.
			{ find: /^@nativescript\/core\/(.+)\/index$/, replacement: `${NS_CORE_ROOT}/$1` },
			{ find: /^@nativescript\/core$/, replacement: NS_CORE_ROOT },
			{
				find: /^@nativescript\/core\/(.*)$/,
				// Keep capture group to preserve deep paths
				replacement: `${NS_CORE_ROOT}/$1`,
			},
			// nativescript-theme-core 1.x ships only platform files for its generic
			// stylesheets (core.light.css -> core.light.ios.css), so these precede the
			// package's catch-all alias.
			...themeGenericAliases,
			...(THEME_CORE_ROOT
				? [
						{ find: /^nativescript-theme-core$/, replacement: THEME_CORE_ROOT },
						{ find: /^nativescript-theme-core\/(.*)$/, replacement: `${THEME_CORE_ROOT}/$1` },
					]
				: []),
			...aliasCssTree,
			// 1) Catch exactly `~/package.json` → virtual module (MUST be first!)
			{ find: /^~\/package\.json$/, replacement: '~/package.json' },
			// 2) Catch everything else under "~/" → your src/
			//    Normalize so app-file ids use the same forward-slash + uppercase-drive
			//    form as core/Vite-resolved ids — otherwise a Windows backslash app id
			//    importing core could anchor a divergent relative-resolution chain.
			{ find: /^~\/(.*)$/, replacement: normalizeModuleId(path.resolve(projectRoot, `${appSourceDir}/$1`)) },
			// optional: "@" → src/
			{ find: '@', replacement: normalizeModuleId(path.resolve(projectRoot, appSourceDir)) },
		],
		extensions: platformExtensions,
		preserveSymlinks: true,
		tsconfigPaths: true,
	};

	// Common define configuration for both main and worker builds
	const defineConfig = getGlobalDefines({
		platform,
		targetMode,
		verbose,
		flavor,
		isCI: !!process.env.CI,
	});

	// Default static copy: copy/merge assets and fonts when present
	const assetsDir = resolveFromAppRoot('assets');
	const fontsDir = resolveFromAppRoot('fonts');
	const staticCopyTargets: any[] = [];
	// vite-plugin-static-copy v4 preserves directory structure relative to the glob match.
	// Since our src globs resolve to absolute paths (e.g. /abs/src/assets/**/*),
	// matched paths include the app-relative prefix (e.g. src/assets/images/file.png).
	// Use rename.stripBase with the exact segment count of that prefix to strip it
	// while preserving any subdirectory structure within the source folder itself.
	// e.g. src/assets/images/foo.png → strip 2 ("src","assets") → images/foo.png → dest: assets/images/foo.png
	const assetsStripBase = getProjectAppRelativePath('assets').replace(/\\/g, '/').split('/').length;
	const fontsStripBase = getProjectAppRelativePath('fonts').replace(/\\/g, '/').split('/').length;
	if (existsSync(assetsDir)) {
		// Replace \ with / to avoid issues with glob in windows
		staticCopyTargets.push({ src: `${assetsDir}/**/*`.replace(/\\/g, '/'), dest: 'assets', rename: { stripBase: assetsStripBase } });
	}
	if (existsSync(fontsDir)) {
		staticCopyTargets.push({ src: `${fontsDir}/**/*`.replace(/\\/g, '/'), dest: 'fonts', rename: { stripBase: fontsStripBase } });
	}
	// Under HMR `vite serve` writes the app's output itself (`hmr/server/dev-output.ts`),
	// static copies included.
	const devOutput = hmrActive ? { platform, outDir: path.resolve(projectRoot, distOutputFolder) } : undefined;

	// --env.legacyInterop: compile ns:interop/ns:native for runtimes without them.
	if (cliFlags.legacyInterop && isNativeESClassesEnabled(platform)) {
		throw new Error('--env.legacyInterop needs the NativeClass downlevel and cannot be combined with --env.nativeESClasses.');
	}
	const createNativeImports = () => (cliFlags.legacyInterop ? nativescriptLegacyInterop({ platform }) : [nativescriptNativeNamespaceImports()]);
	const nativeImports = createNativeImports();
	// Dependencies are compiled JS; the source class pass has nothing to lower there.
	const optimizeDepsNativeImports = nativeImports.filter((plugin) => plugin.name !== 'ns-legacy-interop-classes').map((plugin) => (plugin.transform ? { name: plugin.name, transform: plugin.transform as any } : plugin));

	// Dev (serve) only; builds never read it.
	const [nativeClassTransform] = createNativeClassTransformerPlugin();
	const devOptimizeDeps = isDevMode ? getDevOptimizeDeps({ projectRoot, flavor, platform, verbose, extensions: platformExtensions, packageDirs: { '@nativescript/core': NS_CORE_ROOT } }) : undefined;
	const optimizeDepsConfig = {
		...devOptimizeDeps,
		rolldownOptions: {
			resolve: {
				conditionNames: ['module', 'react-native', 'import', 'browser', 'default'],
				extensions: platformExtensions as any,
			},
			transform: {
				define: getOptimizeDepsDefine(targetMode),
			},
			plugins: [...(devOptimizeDeps ? [optimizeDepsEsmRequirePlugin(devOptimizeDeps.exclude)] : []), ...optimizeDepsNativeImports, nativescriptBuiltinModules(), nonWebpackRequirePlugin(), ...(expandUnicodeProperties ? [unicodePropertiesPlugin() as any] : []), optimizeDepsPlatformResolver({ platform, verbose }), { name: 'ns-nativeclass-optimize-deps', transform: nativeClassTransform.transform as any }],
		},
	};

	const dropConsole = !isDevMode;

	const baseViteConfig: UserConfig = {
		// Suppress logs during HMR development if desired:
		// ...(hmrActive ? { logLevel: "warn" as const } : {}),
		// Filter out noisy sourcemap warnings from dependencies while keeping other warnings intact
		customLogger: filteredLogger,
		// One cache per platform: an app's iOS and Android dev servers run at the same
		// time, and their pre-bundles resolve platform files.
		...(platform ? { cacheDir: path.join(projectRoot, 'node_modules', '.vite', platform) } : {}),
		// Without it Vite reads the nearest tsconfig.json per module, missing `paths`
		// kept in tsconfig.app.json or jsconfig.json.
		...(tsConfigFile ? { tsconfig: tsConfigFile } : {}),
		resolve: resolveConfig,
		define: defineConfig,
		optimizeDeps: optimizeDepsConfig,
		plugins: [
			// Ahead of the builtin modules so a leftover ns:interop/ns:native import fails.
			...nativeImports,
			// Must be the first resolver: Vite stubs `node:` builtins for the browser otherwise.
			nativescriptBuiltinModules(),
			createPlatformCssPlugin(platform),
			postcssConfigPlugin({ platform, postcssImport }),
			...createNativeClassTransformerPlugin(),
			// HMR plugins (source streaming replaces prior exploded source plugin when enabled)
			...(hmrActive ? [...getHMRPlugins({ platform, flavor, verbose, devOutput })] : []),
			// TODO: make flavor plugins dynamic
			// ...flavorPlugins,
			packagePlatformResolverPlugin({ tsConfig, platform, verbose }),
			// Stub legacy webpack `nativescript-worker-loader!` imports so they don't
			// fail static resolution under Rolldown (see helper for full rationale).
			nativescriptWorkerLoaderStubPlugin(),
			// The fallback build's directory holds the dev server's own package.json.
			nsConfigAsJsonPlugin({ emit: !offlineFallbackBuild }),
			...(offlineFallbackBuild ? [offlineFallbackBuildOutputPlugin(path.resolve(projectRoot, distOutputFolder)), nsSkipStaticCopyPlugin()] : []),
			...(offlineFallback || warmupAfterLaunch ? [nativescriptDevServer({ offlineFallback, warmupAfterLaunch })] : []),
			NativeScriptPlugin({ platform }),
			// XML-driven flavors: provide the virtual UI-registration module the
			// entry imports (see main-entry.ts). Registered HERE, from the same
			// authoritative flavor the entry's emission gate uses, so the import
			// and its resolver can never diverge — deps-based flavor detection
			// alone misfires in workspaces whose app package.json doesn't list
			// the framework package (hoisted to the workspace root).
			...(flavor === 'typescript' || flavor === 'javascript' ? [createUiRegistrationPlugin(flavor as 'typescript' | 'javascript')] : []),
			// Ensure globals and Android activity are included early via virtual entry
			mainEntrySideEffectsPlugin(),
			mainEntryPlugin({ platform, isDevMode, verbose, hmrActive, flavor, supportsCssLayers: coreSupportsCssLayers(NS_CORE_ROOT) }),
			// The runtime never loads the offline fallback build's.
			...(isDevMode && !hmrActive && !offlineFallbackBuild ? [inspectorEntryPlugin()] : []),
			// Handle custom Android Activity/Application components (auto-detected or configured)
			appComponentsPlugin({ platform, verbose }),
			dynamicImportPlugin(),
			nonWebpackRequirePlugin(),
			...(expandUnicodeProperties ? [unicodePropertiesPlugin(), nonAsciiNamesPlugin()] : []),
			bundledRequirePlugin(),
			// Dev only: worker module URLs, resolved against the served module's `import.meta.url`.
			...(hmrActive ? [workerHmrUrlPlugin({ verbose, terminateOnRerun: terminateWorkersOnRerun })] : []),
			...(resolveShareWorkerChunks(shareWorkerChunks) ? [shareWorkerChunksPlugin(() => baseViteConfig.worker)] : []),
			...(devOptimizeDeps ? [nsDepScanUnresolvedPlugin()] : []),
			...(platform === 'android' ? [sbgClassNamesPlugin()] : []),
			minifyOptionsPlugin({ platform, dropConsole }),
			// Copy static assets and fonts when present in project app root.
			...(staticCopyTargets.length
				? viteStaticCopy({
						targets: staticCopyTargets,
						// The folders are optional: one that is or becomes empty copies
						// nothing, where the plugin would fail every target's copy.
						silent: true,
						watch: { reloadPageOnChange: true },
					})
				: []),
			// NativeScript CLI integration
			...(hmrActive ? [] : [cliPlugin({ distOutputFolder, isDevMode, verbose })]),
		],
		// The dev server serves ES modules to the device, never HTML. Vite's
		// default 'spa' app type answers unknown paths with index.html when one
		// exists, and the runtime's module loader now rejects any non-JavaScript
		// MIME outright — 'custom' drops those HTML middlewares so a bad module
		// path fails as a plain 404 that names the URL.
		...(isDevMode ? { appType: 'custom' as const } : {}),
		// Development server configuration for HMR
		server: isDevMode
			? {
					// Bind all interfaces so every consumer can connect: Android
					// emulator NAT / adb-reverse, the iOS Simulator (loopback),
					// physical devices over the LAN, AND an iPhone over the USB
					// tunnel, whose host-side address is IPv6. `true` leaves the
					// address to Node: dual-stack `::`, or `0.0.0.0` where IPv6
					// can't bind. The CLI tells each device the origin to use in
					// its `dev-server.json` (`NS_HMR_HOST` sets that, never this
					// bind).
					host: true,
					// The CLI picks a free port per platform session and hands
					// it in as `NS_HMR_PORT`; that same port is in every device's
					// origin and tunnelled with `adb reverse`, so Vite must not
					// silently move off it — bind it or fail loudly.
					port: hmrPort,
					strictPort: true,
					https: useHttps
						? {
								// Optional: allow self-signed certs via env paths
								key: process.env.NS_HTTPS_KEY && readFileSync(process.env.NS_HTTPS_KEY),
								cert: process.env.NS_HTTPS_CERT && readFileSync(process.env.NS_HTTPS_CERT),
							}
						: undefined,
					// Keep HMR on the primary server port (Vite browser client stays on /vite-hmr)
					hmr: {
						protocol: useHttps ? 'wss' : 'ws',
						path: '/vite-hmr',
					},
					cors: true,
					watch: {
						// `--env.watchNodeModules` (webpack's flag) watches the app's direct dependencies.
						ignored: [...getHmrWatchIgnoreGlobs(distOutputFolder), ...(cliFlags.watchNodeModules ? getNodeModulesWatchGlobs(Object.keys(getPackageJson().dependencies ?? {})) : [])],
					},
					// Widen `fs.allow` to the detected monorepo workspace root.
					//
					// Vite's default `searchForWorkspaceRoot` recognises pnpm /
					// lerna / `package.json#workspaces` / Deno workspaces, but
					// not Nx / Rush / Turborepo. In an Nx layout where the app
					// lives at `apps/<name>/`, Vite's default falls back to
					// the app dir as the fs-serving root, so any
					// `transformRequest` for a file in the *hoisted* root
					// `node_modules/…` (e.g. `@nativescript/core/bundle-entry-points.js`)
					// trips `isFileLoadingAllowed` and fails with
					// `Failed to load url … Does the file exist?` — even
					// though the file is right there on disk.
					//
					// Detect the real workspace root once at config time and
					// add it to `fs.allow`, alongside the workspace roots of any
					// linked dependency checkouts whose files the dev server must
					// serve. Setting `fs.allow` replaces Vite's default, so that
					// default stays first. `mergeConfig` concatenates arrays, so
					// apps that pass their own `server.fs.allow` keep their
					// entries on top of this baseline. The HMR plugin adds the
					// `@nativescript/vite` directory.
					...(() => {
						const allow = getDevServerFsAllow(projectRoot);
						return allow.length ? { fs: { allow: [searchForWorkspaceRoot(projectRoot), ...allow] } } : {};
					})(),
				}
			: {},
		// Configure worker builds to bundle everything into standalone workers
		worker: {
			format: 'es',
			// `worker.plugins` is a factory that's called fresh per worker bundle, so
			// each Rolldown worker build gets its own resolver instances.
			plugins: () => getWorkerPlugins({ platform, verbose, expandUnicodeProperties, dropConsole, nativeImports: createNativeImports() }),
			rolldownOptions: {
				// Don't externalize anything - bundle everything into the worker
				external: [],
				output: {
					// Vite's defaults put worker bundles under `build.assetsDir`.
					entryFileNames: chunkFileNames,
					chunkFileNames,
					assetFileNames,
					// Inline all dynamic imports into a single worker bundle.
					// `codeSplitting: false` is the modern Rolldown spelling of the
					// deprecated `inlineDynamicImports: true`. See:
					// https://rolldown.rs/options/output#codesplitting
					codeSplitting: false,
				},
			},
		},
		build: {
			// Ensure Vite and plugins (like vite-plugin-static-copy) use the same output directory
			outDir: path.resolve(projectRoot, distOutputFolder),
			target: 'esnext',
			minify: !debug,
			// Minifiers turn unitless (dip) sizes into `px`, which are physical pixels.
			cssMinify: false,
			// NativeScript apps commonly produce larger single-file bundles than web apps.
			// Keep the default threshold high, while still allowing standard Vite per-project override
			// through `build.chunkSizeWarningLimit` in the app's vite.config.ts.
			chunkSizeWarningLimit: 2000,
			// Generate source maps for debugging
			// External sourcemaps so DevTools loads small .mjs files and fetches maps on demand
			sourcemap: debug,
			// Disable module preloading to avoid browser APIs
			modulePreload: false,
			// Optimize for development speed
			...(isDevMode && {
				// Faster builds in development
				reportCompressedSize: false,
			}),
			rolldownOptions: {
				treeshake: {
					// Preserve side effects for NativeScript core so classes/functions
					// aren't tree-shaken out inadvertently. This does NOT cause cross‑chunk duplication;
					// it only prevents Rollup from dropping modules it considers side‑effect free.
					// Also preserve side effects for platform files which may contain
					// other decorated classes that register with the native runtime
					moduleSideEffects: (id) => {
						if (/node_modules[\\\/]\@nativescript[\\\/]core[\\\/]/.test(id)) return true;
						// Activity and Application files have side effects (class registration)
						if (/\.(android|ios|visionos|tvos)\.(ts|js)$/.test(id)) return true;
						return null;
					},
				},
				input: 'virtual:entry-with-polyfills',
				output: {
					format: 'es', // Emit ES modules (.mjs)
					entryFileNames: 'bundle.mjs',
					// Point source map URLs to absolute file:// paths on the host so
					// Chrome DevTools can fetch them even though the running code comes
					// from file:///app on the simulator/device.
					sourcemapBaseUrl: pathToFileURL(path.resolve(projectRoot, distOutputFolder)).toString() + '/',
					// Java classes generated for the installed Android app load chunks by name, and a
					// watch rebuild does not update them.
					chunkFileNames: isDevMode ? '[name].mjs' : chunkFileNames,
					assetFileNames,
				},
			},
		},
		experimental: {
			// Relative to `import.meta.url`, so OTA updates can move the output.
			renderBuiltUrl: () => ({ relative: true }),
		},
	} as UserConfig;

	return applyDependencyConfigs(baseViteConfig, { mode, flavor, dependencyConfigs });
};

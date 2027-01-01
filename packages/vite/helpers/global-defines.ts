import { isWindowsPlatform } from './platform-types.js';

/**
 * Opt-out flag for the HMR-applying progress overlay.
 *
 * Default: enabled. Set `NS_VITE_PROGRESS_OVERLAY=0` (or `false`) in
 * the environment to suppress the overlay if a developer finds it
 * distracting. We accept the same falsy spellings webpack-era tooling
 * used (`0`, `false`, `off`, `no`) and treat anything else as
 * enabled-by-default; this avoids surprising users who pass quoted
 * truthy strings ("1", "true").
 */
export function isHmrProgressOverlayEnabled(env: NodeJS.ProcessEnv = process.env): boolean {
	const raw = (env.NS_VITE_PROGRESS_OVERLAY ?? '').toString().trim().toLowerCase();
	if (!raw) return true;
	return !['0', 'false', 'off', 'no'].includes(raw);
}

export function getGlobalDefines(opts: { platform: string; targetMode: string; verbose: boolean; flavor: string; isCI?: boolean }) {
	const isAndroid = opts.platform === 'android';
	const isApple = opts.platform === 'ios' || opts.platform === 'visionos' || opts.platform === 'tvos';
	// Xbox runs the Windows runtime, so it is also Windows.
	const isWindows = isWindowsPlatform(opts.platform);
	const isLinux = opts.platform === 'linux';
	const isHarmonyOS = opts.platform === 'harmonyos';
	const isTizen = opts.platform === 'tizen';
	return {
		// Define platform flags for runtime checks
		__ANDROID__: JSON.stringify(isAndroid),
		__IOS__: JSON.stringify(opts.platform === 'ios'),
		__VISIONOS__: JSON.stringify(opts.platform === 'visionos'),
		__TVOS__: JSON.stringify(opts.platform === 'tvos'),
		__APPLE__: JSON.stringify(isApple),
		__WINDOWS__: JSON.stringify(isWindows),
		__XBOX__: JSON.stringify(opts.platform === 'xbox'),
		__LINUX__: JSON.stringify(isLinux),
		__HARMONYOS__: JSON.stringify(isHarmonyOS),
		__TIZEN__: JSON.stringify(isTizen),
		'global.isAndroid': JSON.stringify(isAndroid),
		'global.isIOS': JSON.stringify(isApple),
		'global.isTvOS': JSON.stringify(opts.platform === 'tvos'),
		'global.isWindows': JSON.stringify(isWindows),
		'global.isLinux': JSON.stringify(isLinux),
		'global.isHarmonyOS': JSON.stringify(isHarmonyOS),
		'global.isTizen': JSON.stringify(isTizen),
		__DEV__: JSON.stringify(opts.targetMode === 'development'),
		__COMMONJS__: false,
		__NS_WEBPACK__: false,
		__NS_ENV_VERBOSE__: JSON.stringify(!!opts.verbose),
		// whether to show the HMR in-progress overlay.
		__NS_HMR_PROGRESS_OVERLAY_ENABLED__: JSON.stringify(isHmrProgressOverlayEnabled()),
		__CSS_PARSER__: JSON.stringify('css-tree'),
		__UI_USE_XML_PARSER__: true,
		__UI_USE_EXTERNAL_RENDERER__: false,
		// various ecosystems use this global (react for example)
		__TEST__: false,
		// determine if running in CI environment
		__CI__: JSON.stringify(!!opts.isCI),
		// Critical for various integrations (e.g. Vue only includes hmr runtime on this condition)
		'process.env.NODE_ENV': JSON.stringify(opts.targetMode === 'development' ? 'development' : 'production'),
	};
}

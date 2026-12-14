import { env as _env, IWebpackEnv } from '../index';

/**
 * Whether to leave `@NativeClass` classes to a runtime that registers ES classes itself.
 * Set by `--env.nativeESClasses` or `NS_NATIVE_ES_CLASSES` (`0`/`false` disables); never on Android.
 * @param platform The target platform.
 * @param env The webpack env.
 * @returns True when the NativeClass downlevel is skipped.
 */
export function isNativeESClassesEnabled(
	platform: string,
	env: IWebpackEnv = _env,
): boolean {
	// the Android static binding generator reads the ES5 downlevel
	if (platform === 'android') return false;
	const envValue = process.env.NS_NATIVE_ES_CLASSES;
	if (envValue !== undefined) {
		return envValue !== '0' && envValue.toLowerCase() !== 'false';
	}
	return !!env.nativeESClasses;
}

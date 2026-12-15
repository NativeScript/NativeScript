import type { Plugin, ResolvedConfig } from 'vite';
import { getCliFlags } from './cli-flags.js';

/**
 * What an HMR app boots when its dev server is unreachable:
 * - `'snapshot'`: the modules the device last loaded from the dev server.
 *   Code it never loaded, such as a lazy route never opened, is missing.
 * - `'build'`: a full development build (what `--no-hmr` builds), which the
 *   dev server keeps current with `vite build --watch` alongside itself.
 * - `'off'`: nothing; the app shows that the dev server is unreachable.
 */
export type OfflineFallback = 'snapshot' | 'build' | 'off';

export interface NativeScriptDevServerOptions {
	/** Default `'snapshot'`; `--env.offlineFallback` and `NS_VITE_OFFLINE_FALLBACK` override it. */
	offlineFallback?: OfflineFallback;
}

const PLUGIN_NAME = 'ns-dev-server-options';

/** Set in the `vite build --watch` the dev server runs for `offlineFallback: 'build'`. */
export const OFFLINE_FALLBACK_BUILD_ENV = 'NS_VITE_OFFLINE_FALLBACK_BUILD';

export function isOfflineFallbackBuild(env: NodeJS.ProcessEnv = process.env): boolean {
	return env[OFFLINE_FALLBACK_BUILD_ENV] === '1';
}

/**
 * Pins the fallback build's output over the app config's own `build` options:
 * the dev server syncs that directory to the device. Vite empties the
 * directory before every watch rebuild; the dev server deletes the build's
 * stale files itself, and keeps its own files there.
 */
export function offlineFallbackBuildOutputPlugin(outDir: string): Plugin {
	return { name: 'ns-offline-fallback-build-output', enforce: 'post', config: () => ({ build: { outDir, emptyOutDir: false } }) };
}

/** Configures the HMR dev server. With several in a config, the last one's options win. */
export function nativescriptDevServer(options: NativeScriptDevServerOptions = {}): Plugin {
	return { name: PLUGIN_NAME, api: { options } };
}

/** The plugins a flavor config adds for the dev server options it was given. */
export function devServerOptionPlugins(options: NativeScriptDevServerOptions): Plugin[] {
	return options.offlineFallback ? [nativescriptDevServer({ offlineFallback: options.offlineFallback })] : [];
}

export function readDevServerOptions(config: Pick<ResolvedConfig, 'plugins'>): NativeScriptDevServerOptions {
	let options: NativeScriptDevServerOptions = {};
	for (const plugin of config.plugins) {
		if (plugin.name === PLUGIN_NAME) options = { ...options, ...plugin.api?.options };
	}
	return options;
}

function coerceOfflineFallback(value: unknown): OfflineFallback | undefined {
	return value === 'snapshot' || value === 'build' || value === 'off' ? value : undefined;
}

/** `--env.offlineFallback`, then `NS_VITE_OFFLINE_FALLBACK`, then `option`, then `'snapshot'`. */
export function resolveOfflineFallback(option: OfflineFallback | undefined, flags: Record<string, unknown> = getCliFlags(), env: NodeJS.ProcessEnv = process.env): OfflineFallback {
	return coerceOfflineFallback(flags.offlineFallback) ?? coerceOfflineFallback(env.NS_VITE_OFFLINE_FALLBACK) ?? coerceOfflineFallback(option) ?? 'snapshot';
}

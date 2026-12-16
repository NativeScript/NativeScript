import type { UserConfig } from 'vite';
import { mergeConfig } from 'vite';
import path from 'path';
import fs from 'fs';
import { createRequire } from 'module';

import { getCliFlags, resolvePlatform } from './cli-flags.js';
import { getAllDependencies, getDependencyPath } from './utils.js';
import { resolveVerboseFlag } from './logging.js';
const require = createRequire(import.meta.url);

/** What a dependency config function is told about the build. */
export interface DependencyConfigContext {
	mode: 'development' | 'production';
	platform: string | undefined;
	hmr: boolean;
	flavor: string;
}

/**
 * The default export of a dependency's `nativescript.vite.mjs`: a config to
 * merge, or a function given the config built so far, which it may change in
 * place, and that may return a config to merge.
 */
export type DependencyViteConfig = UserConfig | ((config: UserConfig, context: DependencyConfigContext) => UserConfig | void);

interface LoadedDependencyConfig {
	configPath: string;
	config: DependencyViteConfig;
}

let cached: LoadedDependencyConfig[] | null = null;

/**
 * Each dependency's optional `nativescript.vite.mjs`, in dependency order,
 * loaded once per process.
 *
 * Loaded synchronously, so that the flavor configs return the final config and
 * the app's own config can change any of it. `require()` loads ES modules on
 * every Node version Vite supports, except ones with a top-level await.
 */
export function loadExternalConfigs(): LoadedDependencyConfig[] {
	if (cached) return cached;
	const configs: LoadedDependencyConfig[] = [];

	for (const dependency of getAllDependencies()) {
		const packagePath = getDependencyPath(dependency);
		if (!packagePath) continue;

		const configPath = path.join(packagePath, 'nativescript.vite.mjs');
		if (!fs.existsSync(configPath)) continue;

		let externalModule: any;
		try {
			externalModule = require(configPath);
		} catch (err: any) {
			if (err?.code === 'ERR_REQUIRE_ASYNC_MODULE') {
				throw new Error(`${configPath} (from ${dependency}) uses a top-level await, so it can't be loaded while the app's Vite config is built. Its package should do that work in a plugin hook instead.`);
			}
			if (err?.code === 'ERR_REQUIRE_ESM') {
				throw new Error(`${configPath} (from ${dependency}) is an ES module, which this Node.js version can't load synchronously. Use the Node.js version Vite requires (^20.19.0 or >=22.12.0).`);
			}
			console.warn(`Unable to apply external config ${configPath}: ${err}`);
			continue;
		}
		const config = externalModule?.default ?? externalModule;
		if (typeof config !== 'function' && (typeof config !== 'object' || config === null)) {
			console.warn(`Unable to apply external config ${configPath}: its default export must be a Vite config or a function.`);
			continue;
		}
		configs.push({ configPath, config });
	}

	cached = configs;
	return configs;
}

/**
 * Applies the dependency configs to a flavor's config. Every flavor config
 * returns its config through this, last, so that each dependency config sees
 * the flavor's whole config, and the app's own config sees theirs.
 */
export function applyDependencyConfigs(config: UserConfig, { mode, flavor }: { mode: string; flavor: string }): UserConfig {
	const cliFlags = getCliFlags();
	const targetMode = mode === 'development' ? 'development' : 'production';
	const context: DependencyConfigContext = { mode: targetMode, platform: resolvePlatform(cliFlags), hmr: targetMode === 'development' && !!cliFlags.hmr, flavor };
	const verbose = resolveVerboseFlag();

	for (const { configPath, config: dependencyConfig } of loadExternalConfigs()) {
		try {
			const result = typeof dependencyConfig === 'function' ? dependencyConfig(config, context) : dependencyConfig;
			if (result) config = mergeConfig(config, result);
			if (verbose) console.log(`Applied external config: ${configPath}`);
		} catch (err) {
			console.warn(`Unable to apply external config ${configPath}: ${err}`);
		}
	}
	return config;
}

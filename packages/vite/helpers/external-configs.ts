import type { PluginOption, UserConfig } from 'vite';
import { mergeConfig } from 'vite';
import path from 'path';
import fs from 'fs';
import { createRequire } from 'module';

import { getAllDependencies, getDependencyPath } from './utils.js';
import { resolveVerboseFlag } from './logging.js';
const require = createRequire(import.meta.url);

let cached: UserConfig[] | null = null;

/**
 * The config each dependency's optional `nativescript.vite.mjs` returns, in
 * dependency order, loaded once per process.
 *
 * Loaded synchronously, so that the flavor configs return the merged config
 * and the app's own config can change any of it. `require()` loads ES modules
 * on every Node version Vite supports, except ones with a top-level await.
 */
export function loadExternalConfigs(): UserConfig[] {
	if (cached) return cached;
	const configs: UserConfig[] = [];
	const verbose = resolveVerboseFlag();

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
		try {
			const externalConfig = externalModule?.default ?? externalModule;
			configs.push(externalConfig());
			if (verbose) console.log(`Merged external config: ${configPath}`);
		} catch (err) {
			console.warn(`Unable to apply external config ${configPath}: ${err}`);
		}
	}

	cached = configs;
	return configs;
}

/** The plugins the dependency configs add. */
export function externalConfigPlugins(configs: UserConfig[]): PluginOption[] {
	return configs.flatMap((config) => config.plugins ?? []);
}

/** `config` with each dependency config merged over it, except their plugins (see {@link externalConfigPlugins}). */
export function mergeExternalConfigs(config: UserConfig, configs: UserConfig[]): UserConfig {
	return configs.reduce<UserConfig>((merged, { plugins: _plugins, ...external }) => mergeConfig(merged, external), config);
}

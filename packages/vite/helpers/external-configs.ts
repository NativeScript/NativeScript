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

/**
 * Which dependencies' `nativescript.vite.mjs` apply, by package name: all of
 * them (`true`, the default), none (`false`), only those in `include`, or all
 * but those in `exclude`. A package in both lists is excluded.
 */
export type DependencyConfigsSetting = boolean | { include?: string[]; exclude?: string[] };

export interface DependencyConfigsOptions {
	/**
	 * Default `true`: every dependency's `nativescript.vite.mjs` applies.
	 * `'last'` applies none here: the caller applies them, with
	 * `applyDependencyConfigs`, after adding its own config.
	 */
	dependencyConfigs?: DependencyConfigsSetting | 'last';
}

interface LoadedDependencyConfig {
	dependency: string;
	configPath: string;
	config: DependencyViteConfig;
}

// Keyed by dependency; `null` when it has no usable config.
const loaded = new Map<string, LoadedDependencyConfig | null>();

function isSelected(dependency: string, setting: DependencyConfigsSetting = true): boolean {
	if (typeof setting === 'boolean') return setting;
	if (setting.exclude?.includes(dependency)) return false;
	return !setting.include || setting.include.includes(dependency);
}

/**
 * Loads a dependency's optional `nativescript.vite.mjs`, once per process.
 *
 * Loaded synchronously, so that the flavor configs return the final config and
 * the app's own config can change any of it. `require()` loads ES modules on
 * every Node version Vite supports, except ones with a top-level await.
 */
function loadDependencyConfig(dependency: string): LoadedDependencyConfig | null {
	if (loaded.has(dependency)) return loaded.get(dependency)!;
	let result: LoadedDependencyConfig | null = null;
	const packagePath = getDependencyPath(dependency);
	const configPath = packagePath ? path.join(packagePath, 'nativescript.vite.mjs') : undefined;
	if (configPath && fs.existsSync(configPath)) {
		let externalModule: any;
		try {
			externalModule = require(configPath);
		} catch (err: any) {
			if (err?.code === 'ERR_REQUIRE_ASYNC_MODULE') {
				throw new Error(`${configPath} (from ${dependency}) uses a top-level await, so it can't be loaded while the app's Vite config is built. Its package should do that work in a plugin hook instead; until then, the app can leave it out with the flavor config's \`dependencyConfigs: { exclude: ['${dependency}'] }\`.`);
			}
			if (err?.code === 'ERR_REQUIRE_ESM') {
				throw new Error(`${configPath} (from ${dependency}) is an ES module, which this Node.js version can't load synchronously. Use the Node.js version Vite requires (^20.19.0 or >=22.12.0).`);
			}
			console.warn(`Unable to apply external config ${configPath}: ${err}`);
		}
		const config = externalModule?.default ?? externalModule;
		if (typeof config === 'function' || (typeof config === 'object' && config !== null)) {
			result = { dependency, configPath, config };
		} else if (externalModule) {
			console.warn(`Unable to apply external config ${configPath}: its default export must be a Vite config or a function.`);
		}
	}
	loaded.set(dependency, result);
	return result;
}

/** The selected dependencies' `nativescript.vite.mjs`, in dependency order. */
export function loadExternalConfigs(setting?: DependencyConfigsSetting): LoadedDependencyConfig[] {
	return getAllDependencies()
		.filter((dependency) => isSelected(dependency, setting))
		.map(loadDependencyConfig)
		.filter((entry): entry is LoadedDependencyConfig => !!entry);
}

// Marks a config the dependency configs were applied to; survives `mergeConfig`.
const APPLIED_MARKER = 'ns-dependency-configs-applied';

function isPlainObject(value: unknown): value is Record<string, unknown> {
	if (typeof value !== 'object' || value === null) return false;
	const proto = Object.getPrototypeOf(value);
	return proto === Object.prototype || proto === null;
}

/**
 * Copies the plain objects and arrays of a config. `mergeConfig` shares nested
 * objects between its inputs and its result, so without this a function that
 * changes its config in place could change other configs built from the same
 * objects, or a dependency's own exported config. Plugins (and other class
 * instances, functions, RegExps) are kept, not copied: they may hold state.
 */
function copyConfig<T>(value: T, inPlugins = false, seen = new Map<object, unknown>()): T {
	if (Array.isArray(value)) {
		if (seen.has(value)) return seen.get(value) as T;
		const copy: unknown[] = [];
		seen.set(value, copy);
		for (const item of value) copy.push(copyConfig(item, inPlugins, seen));
		return copy as T;
	}
	if (inPlugins || !isPlainObject(value)) return value;
	if (seen.has(value)) return seen.get(value) as T;
	const copy: Record<string, unknown> = Object.create(Object.getPrototypeOf(value));
	seen.set(value, copy);
	for (const [key, item] of Object.entries(value)) copy[key] = copyConfig(item, key === 'plugins', seen);
	return copy as T;
}

/**
 * Applies the dependency configs to a flavor's config. A flavor config returns
 * its config through this, last, having passed `dependencyConfigs: 'last'` to
 * `baseConfig` (or to the flavor config it builds on), so that each dependency
 * config sees the flavor's whole config, and the app's own config sees theirs.
 * Without that, `baseConfig` applies them.
 *
 * Applying them again duplicates what they add, so a config they were applied
 * to is returned as it is. Otherwise the result is a copy that shares no plain
 * objects or arrays with any other config, so the app may change it in place.
 */
export function applyDependencyConfigs(config: UserConfig, { mode, flavor, dependencyConfigs }: { mode: string; flavor: string } & DependencyConfigsOptions): UserConfig {
	if (dependencyConfigs === 'last') return config;
	if ((config.plugins ?? []).flat(Infinity as 1).some((plugin: any) => plugin?.name === APPLIED_MARKER)) {
		console.warn(`[NativeScript] the dependency configs were already applied to this ${flavor} config; pass \`dependencyConfigs: 'last'\` to baseConfig, or to the flavor config it builds on, to apply them after its own config.`);
		return config;
	}
	const dependencies = loadExternalConfigs(dependencyConfigs);
	if (!dependencies.length) return copyConfig(config);
	config = { ...config, plugins: [...(config.plugins ?? []), { name: APPLIED_MARKER }] };
	const cliFlags = getCliFlags();
	const targetMode = mode === 'development' ? 'development' : 'production';
	const context: DependencyConfigContext = { mode: targetMode, platform: resolvePlatform(cliFlags), hmr: targetMode === 'development' && !!cliFlags.hmr, flavor };
	const verbose = resolveVerboseFlag();

	for (const { configPath, config: dependencyConfig } of dependencies) {
		try {
			let result: UserConfig | void;
			if (typeof dependencyConfig === 'function') {
				config = copyConfig(config);
				result = dependencyConfig(config, context);
			} else {
				result = dependencyConfig;
			}
			if (result) config = mergeConfig(config, result);
			if (verbose) console.log(`Applied external config: ${configPath}`);
		} catch (err) {
			console.warn(`Unable to apply external config ${configPath}: ${err}`);
		}
	}
	return copyConfig(config);
}

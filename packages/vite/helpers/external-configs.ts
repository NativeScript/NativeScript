import type { UserConfig } from 'vite';
import { mergeConfig } from 'vite';
import path from 'path';
import fs from 'fs';
import { createRequire } from 'module';

import { getCliFlags, resolvePlatform } from './cli-flags.js';
import { getAllDependencies, getDependencyPath } from './utils.js';
import { findMonorepoWorkspaceRoot, getProjectRootPath } from './project.js';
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
 * Which dependencies' `nativescript.vite.mjs` apply, by package name.
 *
 * - `true` (the default): those the app's package.json lists. `false`: none.
 * - `include`: exactly these, in this order, whether or not a package.json
 *   lists them. One that isn't installed is an error.
 * - `scope`: whose package.json files list them: the `'app'`'s (the default),
 *   or with `'workspace'` also each one above it, up to the workspace root.
 * - `exclude`: leaves these out, even ones in `include`.
 */
export type DependencyConfigsSetting = boolean | { include: string[]; exclude?: string[]; scope?: never } | { scope?: 'app' | 'workspace'; exclude?: string[]; include?: never };

export interface DependencyConfigsOptions {
	/**
	 * Default `true`: the `nativescript.vite.mjs` of every dependency in the
	 * app's package.json applies.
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

const CONFIG_NAME = 'nativescript.vite.mjs';

// Keyed by dependency; `null` when it has no usable config.
const loaded = new Map<string, LoadedDependencyConfig | null>();

function directoriesUp(dir: string, last?: string): string[] {
	const parent = path.dirname(dir);
	return dir === last || dir === parent ? [dir] : [dir, ...directoriesUp(parent, last)];
}

function getWorkspaceDependencies(): string[] {
	const appRoot = path.resolve(getProjectRootPath());
	const dependencies = new Set(getAllDependencies());
	for (const dir of directoriesUp(appRoot, findMonorepoWorkspaceRoot(appRoot) ?? appRoot).slice(1)) {
		const packageJsonPath = path.join(dir, 'package.json');
		if (!fs.existsSync(packageJsonPath)) continue;
		const packageJson = require(packageJsonPath);
		for (const dependency of Object.keys({ ...packageJson.dependencies, ...packageJson.devDependencies })) dependencies.add(dependency);
	}
	return [...dependencies];
}

function getNodeModulesDirs(): string[] {
	return directoriesUp(path.resolve(getProjectRootPath())).map((dir) => path.join(dir, 'node_modules'));
}

function findInstalledPackage(dependency: string): string | null {
	// `getDependencyPath` can't see a package whose `exports` hides `./package.json`.
	const nodeModules = getNodeModulesDirs().find((dir) => fs.existsSync(path.join(dir, dependency, 'package.json')));
	// Not `realpathSync`: the CLI runs with `--preserve-symlinks`, which lets a
	// linked package find the app's packages.
	return nodeModules ? path.dirname(require.resolve(path.join(nodeModules, dependency, 'package.json'))) : getDependencyPath(dependency);
}

function selectDependencies(setting: DependencyConfigsSetting = true): Array<{ dependency: string; packagePath: string }> {
	if (setting === false) return [];
	const { include, exclude = [], scope = 'app' } = setting === true ? ({} as Exclude<DependencyConfigsSetting, boolean>) : setting;
	if (include) {
		return [...new Set(include)]
			.filter((dependency) => !exclude.includes(dependency))
			.map((dependency) => {
				const packagePath = findInstalledPackage(dependency);
				if (!packagePath) {
					const searched = getNodeModulesDirs().map((dir) => `- ${dir}`);
					throw new Error(`\`dependencyConfigs.include\` names "${dependency}", which isn't installed. Looked for it in:\n${searched.join('\n')}`);
				}
				if (!fs.existsSync(path.join(packagePath, CONFIG_NAME))) console.warn(`[NativeScript] \`dependencyConfigs.include\` names "${dependency}", which has no ${CONFIG_NAME} in ${packagePath}.`);
				return { dependency, packagePath };
			});
	}
	if (scope !== 'app' && scope !== 'workspace') throw new Error(`Unknown \`dependencyConfigs.scope\` ${JSON.stringify(scope)}. Use 'app' or 'workspace'.`);
	return (scope === 'workspace' ? getWorkspaceDependencies() : getAllDependencies())
		.filter((dependency) => !exclude.includes(dependency))
		.map((dependency) => ({ dependency, packagePath: findInstalledPackage(dependency) }))
		.filter(({ packagePath }) => !!packagePath);
}

/**
 * Loads a dependency's optional `nativescript.vite.mjs`, once per process.
 *
 * Loaded synchronously, so that the flavor configs return the final config and
 * the app's own config can change any of it. `require()` loads ES modules on
 * every Node version Vite supports, except ones with a top-level await.
 */
function loadDependencyConfig({ dependency, packagePath }: { dependency: string; packagePath: string }): LoadedDependencyConfig | null {
	if (loaded.has(dependency)) return loaded.get(dependency)!;
	let result: LoadedDependencyConfig | null = null;
	const configPath = path.join(packagePath, CONFIG_NAME);
	if (fs.existsSync(configPath)) {
		let externalModule: any;
		try {
			externalModule = require(configPath);
		} catch (err: any) {
			if (err?.code === 'ERR_REQUIRE_ASYNC_MODULE') {
				throw new Error(`${configPath} (from ${dependency}) uses a top-level await, so it can't be loaded while the app's Vite config is built. Its package should do that work in a plugin hook instead; until then, the app can leave it out with the flavor config's \`baseConfig: { dependencyConfigs: { exclude: ['${dependency}'] } }\` option.`);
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

/** The selected dependencies' `nativescript.vite.mjs`, in the order they apply. */
export function loadExternalConfigs(setting?: DependencyConfigsSetting): LoadedDependencyConfig[] {
	return selectDependencies(setting)
		.map(loadDependencyConfig)
		.filter((entry): entry is LoadedDependencyConfig => !!entry);
}

// Marks a config the dependency configs were applied to; survives `mergeConfig`.
const APPLIED_MARKER = 'ns-dependency-configs-applied';

/**
 * Applies the dependency configs to a flavor's config. A flavor config returns
 * its config through this, last, having passed `dependencyConfigs: 'last'` to
 * `baseConfig` (or in the `baseConfig` option of the flavor config it builds
 * on), so that each dependency
 * config sees the flavor's whole config, and the app's own config sees theirs.
 * Without that, `baseConfig` applies them.
 *
 * Applying them again duplicates what they add, so a config they were applied
 * to is returned as it is.
 */
export function applyDependencyConfigs(config: UserConfig, { mode, flavor, dependencyConfigs }: { mode: string; flavor: string } & DependencyConfigsOptions): UserConfig {
	if (dependencyConfigs === 'last') return config;
	if ((config.plugins ?? []).flat(Infinity as 1).some((plugin: any) => plugin?.name === APPLIED_MARKER)) {
		console.warn(`[NativeScript] the dependency configs were already applied to this ${flavor} config; pass \`dependencyConfigs: 'last'\` to baseConfig, or in the \`baseConfig\` option of the flavor config it builds on, to apply them after its own config.`);
		return config;
	}
	const dependencies = loadExternalConfigs(dependencyConfigs);
	if (!dependencies.length) return config;
	config = { ...config, plugins: [...(config.plugins ?? []), { name: APPLIED_MARKER }] };
	const cliFlags = getCliFlags();
	const targetMode = mode === 'development' ? 'development' : 'production';
	const context: DependencyConfigContext = { mode: targetMode, platform: resolvePlatform(cliFlags), hmr: targetMode === 'development' && !!cliFlags.hmr, flavor };
	const verbose = resolveVerboseFlag();

	for (const { configPath, config: dependencyConfig } of dependencies) {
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

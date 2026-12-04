import fs from 'fs';
import path from 'path';
import { getProjectFilePath } from './project.js';

// Read TypeScript path mappings
function getTsConfigPaths(tsConfigPath: string, debugViteLogs: boolean = false) {
	try {
		if (debugViteLogs) console.log('📁 Parsing tsconfig at:', tsConfigPath);
		// The configDir should be the directory of the starting tsconfig file
		const startingConfigDir = path.dirname(tsConfigPath);
		// Recursive function to resolve tsconfig extends chain
		function resolveTsConfigChain(configPath, visitedPaths = new Set()) {
			// Prevent infinite loops
			if (visitedPaths.has(configPath)) {
				if (debugViteLogs) console.log('📁 Warning: Circular tsconfig extends detected, skipping:', configPath);
				return { paths: {}, baseUrl: '.' };
			}
			visitedPaths.add(configPath);
			const tsConfigContent = fs.readFileSync(configPath, 'utf8');
			// Parse JSON (handle JSONC)
			let tsConfig;
			try {
				tsConfig = JSON.parse(tsConfigContent);
			} catch (parseError) {
				// Clean up JSONC
				if (debugViteLogs) console.log('📁 Cleaning JSONC for:', configPath);
				const cleanContent = tsConfigContent
					.replace(/\/\/.*$/gm, '')
					.replace(/\/\*[\s\S]*?\*\//g, '')
					.replace(/,(\s*[}\]])/g, '$1');
				tsConfig = JSON.parse(cleanContent);
			}
			// Start with current config's options
			let currentPaths = { ...(tsConfig.compilerOptions?.paths || {}) };
			let mergedBaseUrl = tsConfig.compilerOptions?.baseUrl || '.';
			const currentConfigDir = path.dirname(configPath);

			// Handle path resolution for this config file
			if (currentPaths) {
				const resolvedPaths = {};
				for (const [key, values] of Object.entries(currentPaths)) {
					if (Array.isArray(values)) {
						resolvedPaths[key] = values.map((value) => {
							// Handle ${configDir} substitution - use the STARTING config directory
							if (value.includes('${configDir}')) {
								return value.replace(/\$\{configDir\}/g, startingConfigDir);
							}
							// For other paths, resolve relative to THIS config file's directory
							if (!path.isAbsolute(value)) {
								return path.resolve(currentConfigDir, value);
							}
							return value;
						});
					} else {
						resolvedPaths[key] = values;
					}
				}
				currentPaths = resolvedPaths;
			}
			// If this config extends another, resolve it first
			if (tsConfig.extends) {
				const baseConfigPath = path.resolve(path.dirname(configPath), tsConfig.extends);
				if (debugViteLogs) console.log('📁 Following extends to:', baseConfigPath);
				if (fs.existsSync(baseConfigPath)) {
					try {
						const baseResult = resolveTsConfigChain(baseConfigPath, visitedPaths);
						// Base config comes first, then override with current
						const mergedPaths = { ...baseResult.paths, ...currentPaths };
						// Use current baseUrl if specified, otherwise inherit from base
						if (!tsConfig.compilerOptions?.baseUrl) {
							mergedBaseUrl = baseResult.baseUrl;
						}
						return { paths: mergedPaths, baseUrl: mergedBaseUrl };
					} catch (e) {
						if (debugViteLogs) console.log('📁 Warning: Could not load extended config:', baseConfigPath, e.message);
					}
				} else {
					if (debugViteLogs) console.log('📁 Warning: Extended config not found:', baseConfigPath);
				}
			}
			return { paths: currentPaths, baseUrl: mergedBaseUrl };
		}
		const result = resolveTsConfigChain(tsConfigPath);
		if (debugViteLogs) {
			console.log('📁 Found paths in tsconfig:', Object.keys(result.paths));
			console.log('📁 Base URL:', result.baseUrl);
			console.log('📁 Starting configDir:', startingConfigDir);
			// Show first few resolved paths for debugging
			Object.entries(result.paths)
				.slice(0, 3)
				.forEach(([key, values]) => {
					console.log(`📁 Path example: ${key} -> ${values[0]}`);
				});
		}
		return result;
	} catch (e) {
		console.warn('Failed to parse tsconfig paths:', e.message);
		return { paths: {}, baseUrl: '.' };
	}
}

/**
 * The project's TypeScript config: `tsconfig.app.json`, else `tsconfig.json`,
 * else `jsconfig.json` (where a plain JavaScript app keeps its `paths`).
 */
export function getTsConfigFile(): string | undefined {
	return ['tsconfig.app.json', 'tsconfig.json', 'jsconfig.json'].map(getProjectFilePath).find((candidate) => fs.existsSync(candidate));
}

/**
 * Whether `specifier` matches one of the tsconfig `paths` patterns (`@org/lib`,
 * `@org/*`). A catch-all such as `"*": ["./node_modules/*"]` (older NativeScript
 * templates) matches nothing, or it would claim every package.
 */
export function matchesTsConfigPaths(paths: Record<string, unknown> | undefined, specifier: string): boolean {
	if (!paths) return false;
	return Object.keys(paths).some((pattern) => {
		const star = pattern.indexOf('*');
		if (star === -1) return pattern === specifier;
		const prefix = pattern.slice(0, star);
		if (!prefix) return false;
		const suffix = pattern.slice(star + 1);
		return specifier.length >= prefix.length + suffix.length && specifier.startsWith(prefix) && specifier.endsWith(suffix);
	});
}

type CachedTsConfig = {
	paths: Record<string, string[]>;
	baseUrl: string;
};

let cachedConfig: CachedTsConfig | null = null;
let cachedPath: string | null = null;

type TsConfigOptions = {
	platform: string;
	verbose?: boolean;
};

export const getTsConfigData = (options: TsConfigOptions) => {
	const verbose = !!options.verbose;

	const candidatePath = getTsConfigFile() ?? null;

	if (!cachedConfig || cachedPath !== candidatePath) {
		cachedConfig = candidatePath ? getTsConfigPaths(candidatePath, verbose) : { paths: {}, baseUrl: '.' };
		cachedPath = candidatePath;
		const catchAll = Object.keys(cachedConfig.paths).find((pattern) => pattern.startsWith('*'));
		if (candidatePath && catchAll) {
			console.warn(`[ns-vite] ${path.basename(candidatePath)} maps "${catchAll}" in compilerOptions.paths, which Vite applies to every bare import: a package can then resolve to a different entry than its "exports" give an import (its "require" one). Remove that entry; packages resolve from node_modules without it.`);
		}
		if (verbose) {
			console.log(candidatePath ? '📁 Loaded TypeScript path configuration' : '📁 No tsconfig.json or jsconfig.json found; no path aliases configured');
		}
	}

	return {
		paths: cachedConfig.paths,
		baseUrl: cachedConfig.baseUrl,
	};
};

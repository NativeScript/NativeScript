import path from 'path';
import fs from 'fs';
import type { DevEnvironment, Environment, Plugin } from 'vite';
import { findPackageInNodeModules } from './module-resolution.js';
import { getProjectRootPath } from './project.js';
import { isPreBundledPlatformMain, resolveMainFieldPlatformVariant } from './resolve-main-field-platform.js';
import { matchesTsConfigPaths } from './ts-config-paths.js';

const projectRoot = getProjectRootPath();

type PlatformMain = { file: string; preBundled: boolean };

// Environments share a plugin instance; only a dev one has a dependency optimizer.
function platformMainId(entry: PlatformMain | null, environment: Environment | undefined): string | null {
	if (!entry || (entry.preBundled && (environment as DevEnvironment | undefined)?.depsOptimizer)) return null;
	return entry.file;
}

export function packagePlatformResolverPlugin(opts: { tsConfig: { paths?: Record<string, string[]> } | null; verbose?: boolean; platform: string }): Plugin {
	// Memoize the resolution (or null) per bare package name. This runs on the
	// hot `enforce:'pre'` path for EVERY bare specifier; without a cache it does
	// a full `findPackageInNodeModules` fs-walk + `package.json` read/parse on
	// every resolve. The platform is fixed for this plugin instance (a fresh
	// instance is created per worker build via the `worker.plugins` factory), so
	// the package name is a sufficient key.
	const resolveCache = new Map<string, PlatformMain | null>();
	return {
		name: 'ns-package-platform-resolver',
		enforce: 'pre',
		async resolveId(id, importer, resolveOptions) {
			if (!/^(@[^/]+\/[^@/]+|[^@/]+)$/.test(id)) {
				return null;
			}
			// Vite resolves tsconfig `paths` after every `pre` resolver.
			if (matchesTsConfigPaths(opts.tsConfig?.paths, id)) {
				return null;
			}

			// Only handle packages that exist in node_modules (real npm packages)
			const packageName = id;
			const entry = resolveCache.has(packageName) ? resolveCache.get(packageName)! : resolvePackage(packageName);
			resolveCache.set(packageName, entry);
			const file = platformMainId(entry, this.environment);
			if (!file) return null;
			// With a dep optimizer, Vite's resolver versions node_modules files (`?v=`), as it does
			// the package's own relative imports of the same file; one URL keeps it one module.
			if ((this.environment as DevEnvironment | undefined)?.depsOptimizer) {
				return (await this.resolve(file, importer, { ...resolveOptions, skipSelf: true })) ?? file;
			}
			return file;
		},
	};

	function resolvePackage(packageName: string): PlatformMain | null {
		const packagePath = findPackageInNodeModules(packageName, projectRoot);
		if (!packagePath) return null;
		const packageJsonPath = path.join(packagePath, 'package.json');
		if (!fs.existsSync(packageJsonPath)) return null;
		try {
			const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
			// Shared main-field platform-variant rules (Case 1/2).
			const out = resolveMainFieldPlatformVariant(packagePath, packageJson.main, opts.platform);
			if (out && opts.verbose) {
				console.log(`✅ Alias resolver: ${packageName} -> ${out}`);
			}
			return out ? { file: out, preBundled: isPreBundledPlatformMain(packageJson.main, out) } : null;
		} catch {
			// Ignore parse errors and fall through.
			return null;
		}
	}
}

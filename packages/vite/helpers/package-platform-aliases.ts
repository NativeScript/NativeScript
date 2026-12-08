import path from 'path';
import fs from 'fs';
import type { Plugin } from 'vite';
import { findPackageInNodeModules } from './module-resolution.js';
import { getProjectRootPath } from './project.js';
import { resolveMainFieldPlatformVariant } from './resolve-main-field-platform.js';
import { resolveServedFile } from './resolver.js';
import { matchesTsConfigPaths } from './ts-config-paths.js';

const projectRoot = getProjectRootPath();

export function packagePlatformResolverPlugin(opts: { tsConfig: { paths?: Record<string, string[]> } | null; verbose?: boolean; platform: string }): Plugin {
	// Memoize the resolved id (or null) per bare package name. This runs on the
	// hot `enforce:'pre'` path for EVERY bare specifier; without a cache it does
	// a full `findPackageInNodeModules` fs-walk + `package.json` read/parse on
	// every resolve. The platform is fixed for this plugin instance (a fresh
	// instance is created per worker build via the `worker.plugins` factory), so
	// the package name is a sufficient key.
	const resolveCache = new Map<string, string | null>();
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
			// Only the file is cached: Vite's `?v=` changes with each re-optimization.
			const serve = (file: string | null) => (file ? resolveServedFile(this, file, importer, resolveOptions) : null);
			if (resolveCache.has(packageName)) {
				return serve(resolveCache.get(packageName)!);
			}
			// Compute once, then memoize (incl. the null "no rewrite" result so a
			// known package short-circuits on the next resolve).
			const resolved = ((): string | null => {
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
					return out;
				} catch {
					// Ignore parse errors and fall through.
					return null;
				}
			})();

			resolveCache.set(packageName, resolved);
			return serve(resolved);
		},
	};
}

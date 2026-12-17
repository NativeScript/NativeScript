import { existsSync } from 'fs';
import path from 'path';
import { normalizeModuleId, normalizeOptimizerModuleId } from './normalize-id.js';
import { getPlatformSuffixes } from './platform-extensions.js';

// Stylesheets a pre-bundled package imports stay out of the bundle, as Vite's
// own pre-bundling leaves them: rolldown would parse them as JavaScript.
const STYLESHEET_RE = /\.(?:css|less|sass|scss|styl|stylus|pcss|postcss|sss)$/;

/**
 * Rolldown-compatible resolver plugin for NativeScript platform-specific file
 * resolution during dependency optimization.
 */
export function optimizeDepsPlatformResolver(opts?: { platform: string; verbose?: boolean }) {
	const suffixes = getPlatformSuffixes(opts?.platform);

	function tryResolve(candidate: string): string | undefined {
		try {
			return existsSync(candidate) ? candidate : undefined;
		} catch {
			return undefined;
		}
	}

	function firstExisting(candidates: string[]): string | undefined {
		for (const c of candidates) {
			const hit = tryResolve(c);
			if (hit) return hit;
		}
		return undefined;
	}

	function resolveWithPlatform(basePath: string): string | undefined {
		const ext = path.extname(basePath);
		const withoutExt = ext ? basePath.slice(0, -ext.length) : basePath;
		const codeExts = ['.js', '.ts', '.mjs'];

		// 1) If an extension exists, try inserting platform before the ext
		if (ext) {
			return firstExisting([...suffixes.map((suffix) => `${withoutExt}.${suffix}${ext}`), basePath]);
		}

		return (
			// 2) No extension: try platform-specific JS/TS/MJS first
			firstExisting(suffixes.flatMap((suffix) => codeExts.map((e) => `${withoutExt}.${suffix}${e}`))) ??
			// 3) Fallback to standard extensions
			firstExisting(codeExts.map((e) => `${withoutExt}${e}`)) ??
			// 4) Directory index resolution
			firstExisting(suffixes.flatMap((suffix) => codeExts.map((e) => path.join(withoutExt, `index.${suffix}${e}`)))) ??
			firstExisting(codeExts.map((e) => path.join(withoutExt, `index${e}`)))
		);
	}

	return {
		name: 'ns-optimize-deps-platform-resolver',
		resolveId(source: string, importer?: string) {
			if (!source || !/^\.\.?\//.test(source)) {
				return null;
			}
			if (typeof importer !== 'string' || !importer.includes('node_modules')) {
				return null;
			}
			const importerDir = path.dirname(importer);
			const abs = path.resolve(importerDir, source);
			const resolved = resolveWithPlatform(abs);
			if (!resolved) {
				return null;
			}
			if (STYLESHEET_RE.test(resolved)) {
				return { id: normalizeModuleId(resolved), external: true };
			}
			if (opts?.verbose) {
				// Note: very verbose, even for verbose mode, but can uncomment this if needed for debugging resolution issues
				// try {
				// 	const relImporter = importer.split('node_modules').pop();
				// 	console.log(`ns-optimize-deps-resolver: ${relImporter ?? importer} -> ${source} => ${path.relative(process.cwd(), resolved)}`);
				// } catch {}
			}
			// The optimizer's own ids (its entries included) are native paths on
			// Windows; the same form keeps each file one module. No-op on POSIX.
			return normalizeOptimizerModuleId(resolved);
		},
	} as any;
}

// Vite emits `const` or `var` for the preload declaration depending on the output target.
// With `strictExecutionOrder` the declaration is elsewhere and this is an assignment to it.
const vitePreloadDeclaration = /(?:\b(const|var)\s+)?\b__vitePreload\s*=\s*function preload/;
// Log the stack when present — a bare Error stringifies to message-only,
// which hides WHICH module failed and turns dev-session triage into guesswork.
const nativePreloadImplementation = `__vitePreload = function preload(baseModule, deps, importerUrl) {
      return baseModule().catch(err => {
        console.error("Dynamic import error:", err && err.stack ? err.stack : err);
        throw err;
      });
    }`;

// The dependency list Vite passes to `__vitePreload`, as Vite's own `preloadMarkerRE` matches it.
const preloadMarker = /__VITE_PRELOAD__(?:[\da-f]{32})?(?:\((["'`])(?:\\.|(?!\1).)*\1\))?/g;

function findClosingBrace(code: string, declarationStart: number) {
	const functionStart = code.indexOf('{', declarationStart);
	if (functionStart === -1) {
		return -1;
	}

	let braceCount = 0;
	for (let i = functionStart; i < code.length; i++) {
		if (code[i] === '{') {
			braceCount++;
		} else if (code[i] === '}') {
			braceCount--;
			if (braceCount === 0) {
				return i;
			}
		}
	}

	return -1;
}

function simplifyVitePreload(code: string) {
	const declarationMatch = vitePreloadDeclaration.exec(code);
	if (!declarationMatch) {
		return code;
	}
	const declarationStart = declarationMatch.index;

	const functionEnd = findClosingBrace(code, declarationStart);
	if (functionEnd === -1) {
		return code;
	}

	// The plugin returns no sourcemap, so the code after the helper has to stay on its line.
	const lines = (text: string) => text.split('\n').length;
	const removedLines = lines(code.slice(declarationStart, functionEnd + 1)) - lines(nativePreloadImplementation);

	return code.slice(0, declarationStart) + (declarationMatch[1] ? 'const ' : '') + nativePreloadImplementation + '\n'.repeat(Math.max(0, removedLines)) + code.slice(functionEnd + 1);
}

/**
 * While a chunk has a marker, Vite parses all of it in `generateBundle` to fill in
 * files to preload, which `nativePreloadImplementation` ignores. The padding keeps
 * the positions of the sourcemap.
 */
function dropPreloadMarkers(code: string) {
	return code.replace(preloadMarker, (marker) => 'void 0'.padEnd(marker.length));
}

export function transformDynamicImports(code: string) {
	return simplifyVitePreload(code);
}

type ChunkInfo = { dynamicImports: string[]; exports: string[] };

/**
 * Vite removes chunks that hold only CSS and rewrites their `import()` in the same
 * pass that fills in the markers. Such a chunk has no exports.
 */
function mayImportRemovedChunk(chunk: ChunkInfo, chunks: Record<string, ChunkInfo>) {
	return chunk.dynamicImports.some((file) => !chunks[file]?.exports.length);
}

// Vite still emits its browser preload helper when modulePreload is disabled:
// https://github.com/vitejs/vite/issues/13952
// Runs in renderChunk as a post plugin: user post plugins precede Vite's
// esbuild minifier, so `__vitePreload` is still named when we look for it.
export function dynamicImportPlugin() {
	return {
		name: 'nativescript-dynamic-import-fix',
		enforce: 'post' as const,
		renderChunk(code: string, chunk: ChunkInfo, _options: unknown, meta: { chunks: Record<string, ChunkInfo> }) {
			let transformed = transformDynamicImports(code);
			if (transformed.includes('__VITE_PRELOAD__') && !mayImportRemovedChunk(chunk, meta.chunks)) {
				transformed = dropPreloadMarkers(transformed);
			}
			if (transformed === code) {
				return null;
			}
			return { code: transformed, map: null };
		},
	};
}

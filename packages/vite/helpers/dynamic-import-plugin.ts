// Vite emits `const` or `var` for the preload declaration depending on the output target.
const vitePreloadDeclaration = /(?:const|var)\s+__vitePreload\s*=\s*function preload/;
// Log the stack when present — a bare Error stringifies to message-only,
// which hides WHICH module failed and turns dev-session triage into guesswork.
const nativePreloadImplementation = `const __vitePreload = function preload(baseModule, deps, importerUrl) {
      return baseModule().catch(err => {
        console.error("Dynamic import error:", err && err.stack ? err.stack : err);
        throw err;
      });
    }`;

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

	return code.slice(0, declarationStart) + nativePreloadImplementation + '\n'.repeat(Math.max(0, removedLines)) + code.slice(functionEnd + 1);
}

export function transformDynamicImports(code: string) {
	return simplifyVitePreload(code);
}

// Vite still emits its browser preload helper when modulePreload is disabled:
// https://github.com/vitejs/vite/issues/13952
// Runs in renderChunk as a post plugin: user post plugins precede Vite's
// esbuild minifier, so `__vitePreload` is still named when we look for it.
export function dynamicImportPlugin() {
	return {
		name: 'nativescript-dynamic-import-fix',
		enforce: 'post' as const,
		renderChunk(code: string) {
			const transformed = transformDynamicImports(code);
			if (transformed === code) {
				return null;
			}
			return { code: transformed, map: null };
		},
	};
}

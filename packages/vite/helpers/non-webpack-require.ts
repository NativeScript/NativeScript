import { isCSSRequest, parseAst, type Plugin } from 'vite';
import { findFreeRequireUse } from '../hmr/server/module-require.js';

const NON_WEBPACK_REQUIRE = '__non_webpack_require__';

/**
 * Prepended to a module with a free `__non_webpack_require__`. Specifiers go
 * to the runtime unchanged and resolve against the app root on disk, as
 * webpack's `__non_webpack_require__` reached the runtime's require.
 */
export const NON_WEBPACK_REQUIRE_PRELUDE = `import { createRequire as __nsCreateRequire } from "node:module";const ${NON_WEBPACK_REQUIRE} = __nsCreateRequire("app:///");`;

/**
 * `code` with {@link NON_WEBPACK_REQUIRE_PRELUDE} on its first line (after a
 * hashbang), or `null` when no scope leaves `__non_webpack_require__` free.
 */
export function injectNonWebpackRequire(code: string): string | null {
	if (!code.includes(NON_WEBPACK_REQUIRE)) return null;
	let program: any;
	try {
		program = parseAst(code, { lang: 'js' });
	} catch {
		return null;
	}
	if (!findFreeRequireUse(program).nonWebpackRequire) return null;
	// Kept on the first line so no line moves and the incoming source map still fits.
	const at = code.startsWith('#!') ? code.indexOf('\n') + 1 : 0;
	if (code.startsWith('#!') && at === 0) return null;
	return code.slice(0, at) + NON_WEBPACK_REQUIRE_PRELUDE + code.slice(at);
}

/**
 * Binds webpack's `__non_webpack_require__` to `createRequire('app:///')`
 * from `node:module`. One plugin for the build, the dev server, the dev dep
 * optimizer and worker bundles; each keeps `node:module` external through
 * `nativescriptBuiltinModules`.
 */
export function nonWebpackRequirePlugin(): Plugin {
	return {
		name: 'ns-non-webpack-require',
		// After the framework compilers and the TS transform, so the module is plain JS.
		enforce: 'post',
		transform(code, id) {
			if (isCSSRequest(id)) return null;
			const out = injectNonWebpackRequire(code);
			return out === null ? null : { code: out, map: null };
		},
	};
}

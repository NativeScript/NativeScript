import MagicString from 'magic-string';
import { parseAst, type Plugin } from 'vite';
import { findFreeRequireUse } from '../hmr/server/module-require.js';

const CREATE_REQUIRE_LOCAL = '__nsCreateRequire';

/**
 * `code` with a module-scoped `require` bound to `createRequire('app:///')`
 * from `node:module` at its top (after a hashbang), or `null` when no scope
 * leaves `require` free.
 */
export function injectChunkRequire(code: string): MagicString | null {
	if (!code.includes('require')) return null;
	let program: any;
	try {
		program = parseAst(code, { lang: 'js' });
	} catch {
		return null;
	}
	// A top-level `require` binding makes every reference non-free.
	if (!findFreeRequireUse(program).require) return null;
	let local = CREATE_REQUIRE_LOCAL;
	for (let i = 1; code.includes(local); i++) local = `${CREATE_REQUIRE_LOCAL}$${i}`;
	const prelude = `import { createRequire as ${local} } from "node:module";const require = ${local}("app:///");`;
	const output = new MagicString(code);
	if (!code.startsWith('#!')) return output.prepend(prelude);
	const at = code.indexOf('\n') + 1;
	return at === 0 ? null : output.appendLeft(at, prelude);
}

/**
 * Gives each ES chunk of a build that reaches a free `require` its own
 * `require` from `createRequire('app:///')`, the binding
 * `__non_webpack_require__` gets. Rolldown's `__require` helper for a
 * bundled CommonJS module's non-literal `require(x)` otherwise falls back to
 * the runtime's global `require`. Chunks are flat at the app root, so the
 * runtime resolves specifiers from where the chunk lives.
 */
export function bundledRequirePlugin(): Plugin {
	return {
		name: 'ns-bundled-require',
		apply: 'build',
		enforce: 'post',
		renderChunk(code, _chunk, outputOptions) {
			if (outputOptions.format !== 'es') return null;
			const output = injectChunkRequire(code);
			return output ? { code: output.toString(), map: output.generateMap({ hires: 'boundary' }) } : null;
		},
	};
}

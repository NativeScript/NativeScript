// Shadows the runtime's global `require` for the dev session (opt out: NS_VITE_STRICT_REQUIRE=0).
// It must stay a function: core reads `global.require` at boot, and iOS `RunScript` checks it is
// one before running a script.
const runtimeRequire: unknown = (globalThis as any).require;

// Builtins resolve before any base, so never reach app files.
const builtinSpecifierRE = /^(?:ns|node):/;

function require(specifier?: unknown): unknown {
	if (typeof runtimeRequire === 'function' && typeof specifier === 'string' && builtinSpecifierRE.test(specifier)) {
		return runtimeRequire(specifier);
	}
	throw new Error(`require(${JSON.stringify(specifier)}): the global require is not available in dev, except for ns: and node: builtins. Use import, or a require from createRequire (node:module) for files on disk. NS_VITE_STRICT_REQUIRE=0 turns this check off.`);
}

(globalThis as any).require = require;

export {};

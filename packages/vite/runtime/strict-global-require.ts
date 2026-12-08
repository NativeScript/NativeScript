// Shadows the runtime's global `require` for the dev session (opt out: NS_VITE_STRICT_REQUIRE=0).
// It must stay a function: core reads `global.require` at boot, and iOS `RunScript` checks it is
// one before running a script.
function require(specifier?: unknown): never {
	throw new Error(`require(${JSON.stringify(specifier)}): the global require is not available in dev. Use import, or a require from createRequire (node:module) for runtime builtins and files on disk. NS_VITE_STRICT_REQUIRE=0 turns this check off.`);
}

(globalThis as any).require = require;

export {};

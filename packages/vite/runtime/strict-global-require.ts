// Shadows the runtime's global `require` for the dev session (opt in: NS_VITE_STRICT_REQUIRE=1).
// It must stay a function: core reads `global.require` at boot, and iOS `RunScript` checks it is
// one before running a script.
const runtimeRequire: unknown = (globalThis as any).require;

// Builtins resolve before any base, so never reach app files.
const builtinSpecifierRE = /^(?:ns|node):/;

const warned = new Set<string>();

function require(specifier?: unknown): unknown {
	if (typeof runtimeRequire === 'function' && typeof specifier === 'string' && builtinSpecifierRE.test(specifier)) {
		if (!warned.has(specifier)) {
			warned.add(specifier);
			const caller = new Error().stack?.split('\n').slice(2).join('\n') ?? '';
			console.warn(`require(${JSON.stringify(specifier)}) reached the global require, which lets builtins through in dev. Use import, or a require from createRequire (node:module).${caller ? `\n${caller}` : ''}`);
		}
		return runtimeRequire(specifier);
	}
	throw new Error(`require(${JSON.stringify(specifier)}): the global require is not available in dev, except for ns: and node: builtins. Use import, or a require from createRequire (node:module) for files on disk. Unset NS_VITE_STRICT_REQUIRE to turn this check off.`);
}

(globalThis as any).require = require;

export {};

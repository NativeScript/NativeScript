import type { Plugin } from 'vite';

export interface NativeScriptBuiltinModulesOptions {
	/**
	 * Additional specifiers the NativeScript runtime resolves itself, e.g. the
	 * `node:` shims a runtime version ships. Every `ns:` specifier,
	 * `node:module` and HarmonyOS's system modules (`@kit.ArkUI`,
	 * `@ohos.window`, ...) are always included.
	 */
	include?: Array<string | RegExp>;
}

const DEFAULT_INCLUDES: ReadonlyArray<string | RegExp> = [/^ns:/, 'node:module', /^@(ohos|kit|hms|system|arkts)\./];

// Shared by every plugin instance: workers and the HMR server read it too.
const includes: Array<string | RegExp> = [...DEFAULT_INCLUDES];

/**
 * Leaves imports of runtime builtin modules (`ns:util`, `ns:worker_threads`,
 * `node:module`, ...) for the NativeScript runtime instead of bundling them. The
 * base config already adds it for the ones listed below; add another instance
 * to include more specifiers. To polyfill
 * a builtin instead, point a `resolve.alias` entry at the replacement module.
 *
 * @param options Extra specifiers to keep for the runtime.
 * @returns The Vite plugin.
 */
export function nativescriptBuiltinModules(options: NativeScriptBuiltinModulesOptions = {}): Plugin {
	for (const matcher of options.include ?? []) {
		if (!includes.includes(matcher)) {
			includes.push(matcher);
		}
	}
	return {
		name: 'ns-builtin-modules',
		enforce: 'pre',
		resolveId(source) {
			return isBuiltinModuleId(source) ? { id: source, external: true } : null;
		},
		// The dev server still pre-transforms external ids; the device never fetches these.
		load(id) {
			if (isBuiltinModuleId(id)) {
				return `throw new Error(${JSON.stringify(`${id} is a NativeScript runtime builtin and must be imported directly`)});`;
			}
			return null;
		},
	};
}

/**
 * @internal
 */
export function resetBuiltinModules(): void {
	includes.length = 0;
	includes.push(...DEFAULT_INCLUDES);
}

/**
 * True when `id` is a runtime builtin the output must reference verbatim.
 *
 * @internal
 */
export function isBuiltinModuleId(id: string): boolean {
	if (!id) {
		return false;
	}
	return includes.some((matcher) => {
		if (typeof matcher === 'string') {
			return matcher === id;
		}
		matcher.lastIndex = 0;
		return matcher.test(id);
	});
}

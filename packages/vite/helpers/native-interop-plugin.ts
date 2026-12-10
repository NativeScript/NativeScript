import MagicString from 'magic-string';
import type { Plugin } from 'vite';
import { lowerCompiledNativeClasses, lowerNativeClasses, rewriteNativeModules, type NativeInteropPlatform, type NativeInteropResult } from './native-interop.js';
import { loadTypeScript } from './typescript.js';

export interface NativeScriptLegacyInteropOptions {
	/** The build platform, whose native globals `ns:native` imports become. */
	platform: NativeInteropPlatform;
}

interface PhaseContext {
	warn(message: string): void;
	error(message: string): never;
}

const BUILTIN = /^ns:(interop|native)(\/|$)/;
const SCRIPT = /\.(m?[jt]sx?|cjs|mts|cts)$/;

function scriptFileName(id: string): string | undefined {
	const [file, query = ''] = id.split('?');
	if (SCRIPT.test(file)) return file;
	const lang = /(?:^|&)lang\.([jt]sx?)\b/.exec(query);
	return lang ? `${file}.${lang[1]}` : undefined;
}

function applyResult(this: PhaseContext, code: string, id: string, result: NativeInteropResult) {
	for (const warning of result.warnings) this.warn(warning);
	if (result.errors.length) this.error(result.errors.join('\n'));
	if (!result.edits.length) return null;
	const s = new MagicString(code);
	for (const edit of result.edits) {
		if (edit.start === edit.end) s.appendLeft(edit.start, edit.text);
		else if (edit.text) s.overwrite(edit.start, edit.end, edit.text);
		else s.remove(edit.start, edit.end);
	}
	return { code: s.toString(), map: s.generateMap({ hires: true, source: id }) };
}

function runPhase(this: PhaseContext, phase: typeof lowerNativeClasses, platform: NativeInteropPlatform, code: string, id: string) {
	if (!code.includes('ns:interop') && !code.includes('ns:native')) return null;
	const fileName = scriptFileName(id);
	if (!fileName) return null;
	const ts = loadTypeScript();
	if (!ts) this.error(`${fileName} imports ns:interop or ns:native; compiling them for runtimes without those modules needs the 'typescript' package.`);
	return applyResult.call(this, code, id, phase(ts, code, fileName, platform));
}

/**
 * Compiles `ns:interop` and `ns:native` usage for runtimes that don't provide
 * those builtin modules: classes decorated with `ns:interop`'s `NativeClass`
 * become the global `@NativeClass` form (compiled ones, from plugins or
 * Angular, become ES5 classes in that form), and the imports read the native
 * globals. List it before `nativescriptBuiltinModules` so a remaining
 * `ns:interop`/`ns:native` import fails the build.
 * @param options The build platform.
 * @returns The Vite plugins.
 */
export function nativescriptLegacyInterop(options: NativeScriptLegacyInteropOptions): Plugin[] {
	const { platform } = options;
	return [
		{
			name: 'ns-legacy-interop-resolve',
			enforce: 'pre',
			resolveId(source, importer) {
				if (BUILTIN.test(source)) {
					this.error(`${importer ?? 'A module'} imports "${source}", which has no global equivalent on runtimes without ns:interop/ns:native.`);
				}
				return null;
			},
		},
		{
			name: 'ns-legacy-interop-classes',
			enforce: 'pre',
			transform(code, id) {
				return runPhase.call(this, lowerNativeClasses, platform, code, id);
			},
		},
		{
			name: 'ns-legacy-interop-compiled-classes',
			enforce: 'post',
			transform(code, id) {
				return runPhase.call(this, lowerCompiledNativeClasses, platform, code, id);
			},
		},
		{
			name: 'ns-legacy-interop-modules',
			enforce: 'post',
			transform(code, id) {
				return runPhase.call(this, rewriteNativeModules, platform, code, id);
			},
		},
	];
}

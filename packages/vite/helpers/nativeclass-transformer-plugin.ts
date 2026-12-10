import type { Plugin } from 'vite';
import { getCliFlags, resolvePlatform } from './cli-flags.js';
import { downlevelNativeClasses, lowerCompiledNativeClasses, type NativeClassResult } from './native-interop/index.js';
import { applyResult, scriptFileName, type PhaseContext } from './native-interop-plugin.js';
import { isNativeESClassesEnabled } from './nativeclass-transform.js';
import { parseModule } from './parse.js';
import type { Platform } from './platform-types.js';

function buildPlatform(): Platform | undefined {
	try {
		const flags = getCliFlags();
		return resolvePlatform(flags) ?? (flags.android ? 'android' : 'ios');
	} catch {
		return undefined;
	}
}

function isOtherPlatformFile(fileName: string, platform: Platform | undefined): boolean {
	if (!platform) return false;
	if (fileName.includes('.android.')) return platform !== 'android';
	if (fileName.includes('.ios.') || fileName.includes('.visionos.') || fileName.includes('.tvos.')) return platform === 'android';
	return false;
}

function applyDownlevel(this: PhaseContext, result: NativeClassResult) {
	for (const warning of result.warnings) this.warn(warning);
	if (result.errors.length) this.error(result.errors.join('\n'));
	return result.code === undefined ? null : { code: result.code, map: result.map };
}

/**
 * Downlevels `@NativeClass` classes in `code` to the ES5 shape the runtimes and
 * the Android static binding generator read.
 * @returns The rewritten module and its map, or null when nothing changed.
 */
export function transformNativeClasses(this: PhaseContext, code: string, id: string) {
	if (!code.includes('NativeClass')) return null;
	const fileName = scriptFileName(id);
	if (!fileName) return null;
	const platform = buildPlatform();
	if (isNativeESClassesEnabled(platform) || isOtherPlatformFile(fileName, platform)) return null;
	return applyDownlevel.call(this, downlevelNativeClasses(code, fileName, parseModule));
}

/**
 * The NativeClass downlevel, before any compiler (`ns-nativeclass-transformer`)
 * and again on compiled output (`ns-nativeclass-post-cleanup`): the Angular
 * plugin compiles from its own program, ignoring what earlier plugins returned.
 * `ns-nativeclass-compiled-markers` first lowers a global `NativeClass` applied
 * through standard decorators (`__esDecorate`) to the `__decorate` form.
 * @returns The Vite plugins.
 */
export function createNativeClassTransformerPlugin(): Plugin[] {
	return [
		{
			name: 'ns-nativeclass-transformer',
			enforce: 'pre',
			transform(code, id) {
				return transformNativeClasses.call(this, code, id);
			},
		},
		{
			name: 'ns-nativeclass-compiled-markers',
			enforce: 'post',
			transform(code, id) {
				if (!code.includes('NativeClass') || !code.includes('__esDecorate')) return null;
				const fileName = scriptFileName(id);
				const platform = buildPlatform();
				if (!fileName || isNativeESClassesEnabled(platform)) return null;
				return applyResult.call(this, code, id, lowerCompiledNativeClasses(code, fileName, platform ?? 'ios', parseModule, { marker: 'global' }));
			},
		},
		{
			name: 'ns-nativeclass-post-cleanup',
			enforce: 'post',
			transform(code, id) {
				return transformNativeClasses.call(this, code, id);
			},
		},
	];
}

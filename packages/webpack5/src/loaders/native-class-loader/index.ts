import { sources, type LoaderContext } from 'webpack';

import {
	downlevelNativeClasses,
	lowerCompiledNativeClasses,
	lowerNativeClasses,
	type NativeInteropPlatform,
	type NativeInteropResult,
} from '../../helpers/native-interop';
import { parseModule } from '../../helpers/parse';

export interface NativeClassLoaderOptions {
	platform: NativeInteropPlatform;
	/**
	 * Lowers `ns:interop`'s NativeClass to the global form first, for runtimes
	 * without `ns:interop` (`--env.legacyInterop`).
	 */
	legacyInterop?: boolean;
	/**
	 * The module is compiler output (Angular's): the global marker may also be
	 * applied through `__esDecorate`.
	 */
	compiled?: boolean;
}

/**
 * Downlevels `@NativeClass` classes to the ES5 shape the runtimes and the
 * static binding generator read, before or after any compiler.
 */
export default function nativeClassLoader(
	this: LoaderContext<NativeClassLoaderOptions>,
	content: string,
	map: any,
) {
	if (!content.includes('NativeClass')) {
		this.callback(null, content, map);
		return;
	}
	const { platform, legacyInterop, compiled } = this.getOptions();
	const fileName = this.resourcePath;
	let code = content;
	let codeMap = map;
	const report = ({
		warnings,
		errors,
	}: {
		warnings: string[];
		errors: string[];
	}) => {
		for (const warning of warnings) this.emitWarning(new Error(warning));
		for (const error of errors) this.emitError(new Error(error));
	};
	const applyEdits = (result: NativeInteropResult) => {
		report(result);
		if (!result.edits.length) return;
		const source = new sources.ReplaceSource(
			codeMap
				? new sources.SourceMapSource(code, fileName, codeMap)
				: new sources.OriginalSource(code, fileName),
		);
		for (const edit of result.edits) {
			if (edit.start === edit.end) source.insert(edit.start, edit.text);
			else source.replace(edit.start, edit.end - 1, edit.text);
		}
		const next = source.sourceAndMap();
		code = next.source as string;
		codeMap = next.map;
	};
	try {
		if (legacyInterop) {
			applyEdits(lowerNativeClasses(code, fileName, platform, parseModule));
		}
		if (compiled && code.includes('__esDecorate')) {
			applyEdits(
				lowerCompiledNativeClasses(code, fileName, platform, parseModule, {
					marker: 'global',
				}),
			);
		}
		const result = downlevelNativeClasses(code, fileName, parseModule);
		report(result);
		if (result.code !== undefined) {
			const next = new sources.SourceMapSource(
				result.code,
				fileName,
				result.map as any,
				code,
				codeMap,
				true,
			).sourceAndMap();
			code = next.source as string;
			codeMap = next.map;
		}
	} catch (error) {
		this.callback(error as Error);
		return;
	}
	this.callback(null, code, codeMap);
}

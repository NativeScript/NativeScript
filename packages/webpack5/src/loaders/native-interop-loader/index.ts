import { sources, type LoaderContext } from 'webpack';

import {
	lowerCompiledNativeClasses,
	rewriteNativeModules,
	rewriteNativeNamespaceImports,
	type NativeInteropPlatform,
	type NativeInteropResult,
} from '../../helpers/native-interop';
import { parseModule } from '../../helpers/parse';

export interface NativeInteropLoaderOptions {
	platform: NativeInteropPlatform;
	/**
	 * `modules` lowers the compiled classes of plugins and Angular, then
	 * rewrites `ns:interop`/`ns:native` imports to globals, on the compiled
	 * module. `namespaces`, for runtimes that provide `ns:native`, turns named
	 * imports of its namespaces into reads of their default export.
	 */
	phase: 'modules' | 'namespaces';
}

/**
 * Compiles `ns:interop` and `ns:native` usage for runtimes that don't
 * provide those builtin modules.
 */
export default function nativeInteropLoader(
	this: LoaderContext<NativeInteropLoaderOptions>,
	content: string,
	map: any,
) {
	if (!content.includes('ns:interop') && !content.includes('ns:native')) {
		this.callback(null, content, map);
		return;
	}
	const { platform, phase } = this.getOptions();
	const transforms: ((code: string) => NativeInteropResult)[] =
		phase === 'namespaces'
			? [
					(code) =>
						rewriteNativeNamespaceImports(code, this.resourcePath, parseModule),
				]
			: [
					(code) =>
						lowerCompiledNativeClasses(
							code,
							this.resourcePath,
							platform,
							parseModule,
						),
					(code) =>
						rewriteNativeModules(
							code,
							this.resourcePath,
							platform,
							parseModule,
						),
				];
	let output = content;
	let outputMap = map;
	try {
		for (const transform of transforms) {
			const result = transform(output);
			for (const warning of result.warnings) {
				this.emitWarning(new Error(warning));
			}
			for (const error of result.errors) {
				this.emitError(new Error(error));
			}
			if (!result.edits.length) continue;
			const source = new sources.ReplaceSource(
				outputMap
					? new sources.SourceMapSource(output, this.resourcePath, outputMap)
					: new sources.OriginalSource(output, this.resourcePath),
			);
			for (const edit of result.edits) {
				if (edit.start === edit.end) {
					source.insert(edit.start, edit.text);
				} else {
					source.replace(edit.start, edit.end - 1, edit.text);
				}
			}
			const next = source.sourceAndMap();
			output = next.source as string;
			outputMap = next.map;
		}
	} catch (error) {
		this.callback(error as Error);
		return;
	}
	this.callback(null, output, outputMap);
}

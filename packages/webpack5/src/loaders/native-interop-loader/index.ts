import ts from 'typescript';
import { sources, type LoaderContext } from 'webpack';

import {
	lowerCompiledNativeClasses,
	lowerNativeClasses,
	rewriteNativeModules,
	type NativeInteropPlatform,
	type NativeInteropResult,
} from '../../helpers/nativeInterop';

export interface NativeInteropLoaderOptions {
	platform: NativeInteropPlatform;
	/**
	 * `classes` lowers `ns:interop` NativeClass classes and must run before
	 * TypeScript; `modules` lowers the compiled classes of plugins and
	 * Angular, then rewrites `ns:interop`/`ns:native` imports to globals, on
	 * the compiled module.
	 */
	phase: 'classes' | 'modules';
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
	const transforms =
		phase === 'classes'
			? [lowerNativeClasses]
			: [lowerCompiledNativeClasses, rewriteNativeModules];
	let output = content;
	let outputMap = map;
	for (const transform of transforms) {
		const result: NativeInteropResult = transform(
			ts,
			output,
			this.resourcePath,
			platform,
		);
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
	this.callback(null, output, outputMap);
}

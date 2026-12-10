import ts from 'typescript';
import { sources, type LoaderContext } from 'webpack';

import {
	lowerNativeClasses,
	rewriteNativeModules,
	type NativeInteropPlatform,
	type NativeInteropResult,
} from '../../helpers/nativeInterop';

export interface NativeInteropLoaderOptions {
	platform: NativeInteropPlatform;
	/**
	 * `classes` lowers `ns:interop` NativeClass classes and must run before
	 * TypeScript; `modules` rewrites `ns:interop`/`ns:native` imports to
	 * globals and runs on the compiled module.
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
	const transform =
		phase === 'classes' ? lowerNativeClasses : rewriteNativeModules;
	const result: NativeInteropResult = transform(
		ts,
		content,
		this.resourcePath,
		platform,
	);
	for (const warning of result.warnings) {
		this.emitWarning(new Error(warning));
	}
	for (const error of result.errors) {
		this.emitError(new Error(error));
	}
	if (!result.edits.length) {
		this.callback(null, content, map);
		return;
	}

	const source = new sources.ReplaceSource(
		map
			? new sources.SourceMapSource(content, this.resourcePath, map)
			: new sources.OriginalSource(content, this.resourcePath),
	);
	for (const edit of result.edits) {
		if (edit.start === edit.end) {
			source.insert(edit.start, edit.text);
		} else {
			source.replace(edit.start, edit.end - 1, edit.text);
		}
	}
	const { source: output, map: outputMap } = source.sourceAndMap();
	this.callback(null, output as string, outputMap as any);
}

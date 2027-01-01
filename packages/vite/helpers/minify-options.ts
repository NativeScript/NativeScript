import { mergeConfig, type Plugin } from 'vite';

export interface MinifyOptionsPluginOptions {
	platform: string;
	/** Whether to remove `console` calls. */
	dropConsole: boolean;
}

/**
 * Minifies like `@nativescript/webpack`: without `console` calls in production,
 * and with function and class names kept. For the app's build and worker bundles.
 *
 * A plugin because options set in the config itself would override an app's
 * `build.minify: false`.
 */
export function minifyOptionsPlugin({ platform, dropConsole }: MinifyOptionsPluginOptions): Plugin {
	const defaults = {
		compress: {
			dropConsole,
			keepNames: { function: true, class: true },
			// The Android static binding generator finds a decorated class only from its own
			// `X = __decorate([JavaProxy('name')], X)` statement; compressing statements into comma
			// sequences hides those classes from it.
			...(platform === 'android' ? { sequences: false } : {}),
		},
		mangle: { keepNames: true },
		codegen: true,
	};
	return {
		name: 'ns-minify-options',
		apply: 'build',
		outputOptions(options) {
			const { minify } = options;
			if (!minify || minify === 'dce-only') return null;
			return {
				...options,
				keepNames: options.keepNames ?? true,
				minify: mergeConfig(defaults, minify === true ? {} : minify, false),
			};
		},
	};
}

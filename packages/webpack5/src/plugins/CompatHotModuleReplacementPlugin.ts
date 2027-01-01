import type { Compiler } from 'webpack';

/**
 * HotModuleReplacementPlugin of the webpack that runs the build. The one this package
 * imports is another copy when the project's path has a symlink (the CLI passes
 * --preserve-symlinks), and its dependencies have no templates in that build.
 */
export class CompatHotModuleReplacementPlugin {
	apply(compiler: Compiler) {
		new compiler.webpack.HotModuleReplacementPlugin().apply(compiler);
	}
}

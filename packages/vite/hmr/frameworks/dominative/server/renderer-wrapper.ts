import path from 'node:path';
import type { Plugin } from 'vite';

/**
 * Resolves the device's imports of a DOMiNATIVE renderer package to a
 * wrapper that re-exports it and records each mount for the soft reboot
 * ({@link import('../client/reboot.js').trackHmrMount}). The wrapper's own
 * import of the package resolves normally, and the dependency scan is left
 * alone so the package is still pre-bundled.
 *
 * The wrapper is resolved by bare specifier, as the app entry imports the
 * reboot module: a linked or pnpm install is otherwise reached both through
 * its symlink and its real path, and the two would hold separate mount
 * registries.
 */
export function rendererWrapperPlugin(rendererPackage: string, wrapperSpecifier: string): Plugin {
	let root = process.cwd();
	return {
		name: `nativescript-renderer-wrapper:${rendererPackage}`,
		apply: 'serve',
		enforce: 'pre',
		configResolved(config) {
			root = config.root;
		},
		async resolveId(id, importer, options) {
			if (id !== rendererPackage || (options as { scan?: boolean }).scan || this.environment?.name !== 'client') return null;
			const wrapper = await this.resolve(wrapperSpecifier, path.join(root, 'index.html'), { ...options, skipSelf: true });
			if (!wrapper || wrapper.external) return null;
			const wrapperId = wrapper.id.split('?', 1)[0];
			if (importer?.split('?', 1)[0] === wrapperId) return null;
			return wrapperId;
		},
	};
}

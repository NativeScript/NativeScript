import type { DevEnvironment, Plugin, Rolldown } from 'vite';
import path from 'path';
import { resolveNativeScriptPlatformModule } from './utils.js';
import { normalizeModuleId } from './normalize-id.js';

const normalizeImporterId = (importer: string): string => {
	const cleanImporter = importer.split('?', 1)[0];

	if (!cleanImporter.startsWith('/@fs/')) {
		return cleanImporter;
	}

	return /^\/\@fs\/[A-Za-z]:/.test(cleanImporter) ? cleanImporter.slice('/@fs/'.length) : cleanImporter.slice('/@fs'.length);
};

export default function NativeScriptPlugin(options: { platform: 'ios' | 'android' | 'visionos' }): Plugin {
	return {
		name: 'vite:nativescript',
		enforce: 'pre',

		async resolveId(source, importer, resolveOptions) {
			const platform = options.platform;
			if (!platform || !importer || source.startsWith('.') === false) {
				return null;
			}

			const resolved = path.resolve(path.dirname(normalizeImporterId(importer)), source);
			const file = resolveNativeScriptPlatformModule(resolved, ['.ts', '.js'], platform);
			if (!file) {
				return null;
			}
			// Canonicalize before handing the id to Rolldown. `path.resolve`
			// emits backslashes on Windows; the @nativescript/core alias and
			// Vite's own resolver emit forward slashes. Returning the raw
			// backslash form here makes Rolldown treat the same core file as a
			// second module, double-evaluating widthProperty.register. No-op on
			// POSIX. See normalize-id.ts for the full rationale.
			return resolveServedFile(this, normalizeModuleId(file), importer, resolveOptions);
		},
	};
}

/**
 * Hands a file a NativeScript resolver picked back to Vite's resolver when a
 * deps optimizer exists, which versions node_modules files (`?v=`), so every
 * resolver yields the same id, and the device one URL, for a file.
 */
export async function resolveServedFile(context: Rolldown.PluginContext, file: string, importer: string | undefined, options: Parameters<Rolldown.PluginContext['resolve']>[2]): Promise<Rolldown.ResolveIdResult> {
	if (!(context.environment as DevEnvironment | undefined)?.depsOptimizer) return file;
	return (await context.resolve(file, importer, { ...options, skipSelf: true })) ?? file;
}

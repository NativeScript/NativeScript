import { mergeConfig, type Plugin, type UserConfig } from 'vite';
import path from 'node:path';
import { baseConfig } from './base.js';
import { applyDependencyConfigs, type DependencyConfigsOptions } from '../helpers/external-configs.js';
import { getCliFlags, resolvePlatform } from '../helpers/cli-flags.js';
import { getProjectAppPath, resolveProjectGlobalCssPath } from '../helpers/utils.js';
import { resolveProjectMainEntryPath } from '../hmr/server/vite-plugin.js';
import { BUNDLER_CONTEXT_VIRTUAL_ID, type BundlerPlatform, createContextUnregisterCode, createEntryBundlerContextImportPlugin, createXmlLoaderPlugin, listBundlerContextCodeFiles, shouldExcludePlatformFile, toContextImportSpecifier, walkAppFiles } from '../helpers/bundler-context.js';
import { devServerOptionPlugins, type NativeScriptDevServerOptions } from '../helpers/dev-server-options.js';

/**
 * Registers bundler modules for plain JavaScript apps (no .ts files),
 * mimicking webpack's require.context used by NativeScript's XML builder.
 * It generates a virtual context whose keys() return './<relative-path>' entries
 * and invokes global.registerBundlerModules(context).
 */
function createBundlerContextPlugin(opts: { excludeGlobalStylesheet?: boolean } = {}): Plugin {
	const VIRTUAL_ID = BUNDLER_CONTEXT_VIRTUAL_ID;
	const RESOLVED_ID = '\0' + VIRTUAL_ID;
	const platform: BundlerPlatform = resolvePlatform();
	const appRoot = getProjectAppPath();
	const appRootPrefix = `${appRoot}/`;
	let serve = false;
	let entryFile: string | undefined;

	return {
		name: 'ns-bundler-context-js',
		enforce: 'pre',
		configResolved(config) {
			serve = config.command === 'serve';
			entryFile = path.resolve(config.root, '.' + resolveProjectMainEntryPath(config.root));
		},
		resolveId(id) {
			if (id === VIRTUAL_ID) return RESOLVED_ID;
			return null;
		},
		load(id) {
			if (id !== RESOLVED_ID) return null;
			// Build a platform-filtered static module registry at build time using recursive fs walk (no fast-glob dependency).
			const styleExtsSet = new Set(['css', 'scss', 'less', 'sass']);
			function enumerate(filter: (ext: string) => boolean) {
				return walkAppFiles(appRoot).filter((f) => filter(f.split('.').pop() || ''));
			}
			function toCtxKey(abs: string) {
				let rel = abs;
				if (rel.startsWith(appRootPrefix)) rel = rel.slice(appRootPrefix.length);
				return './' + rel;
			}
			const shouldExcludeAbsolute = (p: string) => shouldExcludePlatformFile(p, platform);
			const toImportSpecifier = toContextImportSpecifier;
			const xmlFiles = enumerate((ext) => ext === 'xml').filter((f) => !shouldExcludeAbsolute(f));
			// Under HMR the app entry imports the global stylesheet as a Vite CSS
			// module; a raw copy here would reach core's launch-time `loadAppCss`
			// as an untagged base stylesheet whose rules no edit can remove.
			const globalStylesheet = opts.excludeGlobalStylesheet ? resolveProjectGlobalCssPath(platform) : null;
			const styleFiles = enumerate((ext) => styleExtsSet.has(ext)).filter((f) => !shouldExcludeAbsolute(f) && !(globalStylesheet && path.resolve(f) === globalStylesheet));
			// Served, the entry imports this context: listing the entry here too
			// would make it its own importer.
			const jsFiles = listBundlerContextCodeFiles(
				'javascript',
				enumerate((ext) => ext === 'js').filter((f) => !shouldExcludeAbsolute(f)),
				serve ? entryFile : undefined,
			);
			const importLines: string[] = [];
			const registryEntries: string[] = [];
			const moduleMapLines: string[] = [];
			let index = 0;
			function pushImport(abs: string, raw: boolean) {
				const id = `__m${index++}`;
				const spec = toImportSpecifier(abs) + (raw ? '?raw' : '');
				importLines.push(`import ${raw ? id : `* as ${id}`} from ${JSON.stringify(spec)};`);
				const ctxKey = toCtxKey(abs);
				registryEntries.push(`registry.set(${JSON.stringify(ctxKey)}, ${JSON.stringify(spec.replace(/\?raw$/, ''))});`);
				moduleMapLines.push(`all[${JSON.stringify(spec.replace(/\?raw$/, ''))}] = ${id};`);
			}
			xmlFiles.forEach((f) => pushImport(f, true));
			styleFiles.forEach((f) => pushImport(f, true));
			jsFiles.forEach((f) => pushImport(f, false));
			const code = `// Generated virtual bundler context (platform=${platform || 'unknown'})\n${importLines.join('\n')}\n(function(){\n  const registry = new Map();\n  const all = {};\n  ${moduleMapLines.join('\n  ')}\n  ${registryEntries.join('\n  ')}\n  function context(key){\n    const real = registry.get(key);\n    if(!real) throw new Error('[ns-vite] Module not found in context: '+key);\n    return all[real];\n  }\n  context.keys = function(){ return Array.from(registry.keys()); };\n  ${serve ? createContextUnregisterCode('context') + '\n  ' : ''}global.registerBundlerModules(context);\n})();`;
			return { code, map: null } as any;
		},
	};
}

export const javascriptConfig = ({ mode }, options: DependencyConfigsOptions & NativeScriptDevServerOptions = {}): UserConfig => {
	// Declare the flavor explicitly (like every other config) so baseConfig's
	// flavor — which gates the virtual:ns-ui-registration plugin paired with
	// the entry's import emission — never depends on deps-based detection.
	const hmrActive = mode === 'development' && !!getCliFlags().hmr;
	const config = mergeConfig(baseConfig({ mode, flavor: 'javascript', dependencyConfigs: 'last' }), {
		plugins: [createXmlLoaderPlugin('ns-xml-loader-js'), createBundlerContextPlugin({ excludeGlobalStylesheet: hmrActive }), createEntryBundlerContextImportPlugin('ns-bundler-context-entry-js'), ...devServerOptionPlugins(options)],
	});
	return applyDependencyConfigs(config, { mode, flavor: 'javascript', dependencyConfigs: options.dependencyConfigs });
};

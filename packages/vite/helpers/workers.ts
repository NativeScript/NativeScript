import path from 'path';
import MagicString from 'magic-string';
import { parseAst, Visitor, type Plugin } from 'vite';
import { nsConfigToJson, resolveNativeScriptPlatformModule } from './utils.js';
import { createFileLookup, type FileLookup } from './file-lookup.js';
import { getTsConfigData } from './ts-config-paths.js';
import { packagePlatformResolverPlugin } from './package-platform-aliases.js';
import { normalizeModuleId } from './normalize-id.js';
import { sbgClassNamesPlugin } from './sbg-class-names.js';
import { minifyOptionsPlugin } from './minify-options.js';
import { nativescriptBuiltinModules } from './builtin-modules.js';
import { nonWebpackRequirePlugin } from './non-webpack-require.js';
import { unicodePropertiesPlugin } from './unicode-properties.js';
import { nonAsciiNamesPlugin } from './non-ascii-names.js';
import { bundledRequirePlugin } from './bundled-require.js';
import { createNativeClassTransformerPlugin } from './nativeclass-transformer-plugin.js';
import { NS_BEFORE_RERUN_EVENT } from '../hmr/shared/protocol.js';

export interface WorkerPluginsOptions {
	platform: string;
	verbose?: boolean;
	expandUnicodeProperties?: boolean;
	dropConsole?: boolean;
	/** The plugins that compile `ns:interop` and `ns:native` in the app's build. */
	nativeImports?: Plugin[];
}

// Stub out webpack-style `nativescript-worker-loader!./worker.js` imports.
// Some packages (e.g. `nativescript-sqlite-commercial`) still ship a webpack 4
// branch like:
//   if (global.TNS_WEBPACK >= 5) { worker = new Worker("./worker.js"); }
//   else { require("nativescript-worker-loader!./worker.js"); }
// At runtime under @nativescript/vite, `global.TNS_WEBPACK` is undefined so the
// loader-prefix branch is never executed — but Rolldown still statically scans
// it and fails to resolve the webpack-only specifier. Returning a virtual stub
// module satisfies the static graph without touching runtime semantics.
const NS_WORKER_LOADER_STUB_ID = '\0ns-worker-loader-stub';
export function nativescriptWorkerLoaderStubPlugin(): Plugin {
	return {
		name: 'nativescript-worker-loader-stub',
		enforce: 'pre',
		resolveId(id) {
			if (typeof id === 'string' && id.startsWith('nativescript-worker-loader!')) {
				return NS_WORKER_LOADER_STUB_ID;
			}
			return null;
		},
		load(id) {
			if (id === NS_WORKER_LOADER_STUB_ID) {
				// The default export is a constructor — emulate `new SqliteWorker()`
				// so the legacy code path doesn't crash if it ever runs accidentally.
				return ['const message = "nativescript-worker-loader! is a webpack-only loader prefix and is not supported under Vite. Update the calling package to use `new Worker(new URL(...))` for worker entry points.";', 'function NSWorkerLoaderStub() { throw new Error(message); }', 'export default NSWorkerLoaderStub;'].join('\n');
			}
			return null;
		},
	};
}

// Worker bundles run as separate Rolldown builds and do NOT inherit `config.plugins`
// at build time (see https://vite.dev/config/worker-options#worker-plugins). To match
// the main bundle's module resolution behavior, mirror the bare-specifier resolvers
// that the main config registers. Vite's own resolver, and with it tsconfig `paths`,
// does apply to worker bundles.
export function getWorkerPlugins(platformOrOpts: string | WorkerPluginsOptions) {
	const opts: WorkerPluginsOptions = typeof platformOrOpts === 'string' ? { platform: platformOrOpts } : platformOrOpts;
	const { platform, verbose, expandUnicodeProperties = true, dropConsole = false, nativeImports = [] } = opts;

	const tsConfig = getTsConfigData({ platform, verbose });

	let lookup: FileLookup | undefined;

	const plugins: any[] = [
		// Ahead of the builtin modules so a leftover ns:interop/ns:native import fails.
		...nativeImports,
		nativescriptBuiltinModules(),
		...createNativeClassTransformerPlugin(),
		// Handle ~/package.json virtual module for workers
		{
			name: 'worker-virtual-package-json',
			resolveId(id) {
				if (id === '~/package.json') {
					return '\0worker:nsconfig-json'; // Use a completely different virtual ID that doesn't look like JSON
				}
				return null;
			},
			load(id) {
				if (id === '\0worker:nsconfig-json') {
					const configObject = nsConfigToJson();
					// Return the NativeScript config as a JavaScript module
					return {
						code: `export default ${JSON.stringify(configObject, null, 2)};`,
						moduleType: 'js',
					};
				}
				return null;
			},
		},
		// Resolve NativeScript platform-specific files for workers
		{
			name: 'nativescript-platform-resolver-worker',
			buildStart() {
				lookup = createFileLookup();
			},
			resolveId(id, importer) {
				// Handle relative imports from node_modules (not just @nativescript/core)
				if (importer) {
					const resolvedPath = path.resolve(path.dirname(importer), id);

					const platformResolvedFile = resolveNativeScriptPlatformModule(resolvedPath, ['.js', '.mjs', '.ts'], platform, lookup);
					if (platformResolvedFile) {
						// Canonicalize so the worker bundle dedupes core the same way
						// the main bundle does (forward slash + uppercase Windows drive).
						return normalizeModuleId(platformResolvedFile);
					}

					return null;
				}
				return null;
			},
		},
	];

	// Mirror the main-config bare-specifier resolver for workers. Without it,
	// platform-specific package mains fail to resolve when code is pulled into a
	// worker bundle.
	plugins.push(packagePlatformResolverPlugin({ tsConfig, platform, verbose }));
	plugins.push(nativescriptWorkerLoaderStubPlugin());
	plugins.push(nonWebpackRequirePlugin());
	if (expandUnicodeProperties) {
		plugins.push(unicodePropertiesPlugin(), nonAsciiNamesPlugin());
	}
	plugins.push(bundledRequirePlugin());
	if (platform === 'android') {
		plugins.push(sbgClassNamesPlugin());
	}
	plugins.push(minifyOptionsPlugin({ platform, dropConsole }));

	return plugins;
}

// Vite's `workerImportMetaUrlPlugin` serves `new Worker(new URL('./x', import.meta.url))`
// in dev as
//   new Worker(new URL(/* @vite-ignore */ "/src/x.ts?worker_file&type=classic", '' + import.meta.url))
// which the dev rewrite below turns into the module-worker URL, resolved
// against the served module's http `import.meta.url`:
//   - NativeScript always evaluates an HTTP worker entry as an ES module, so
//     the URL asks for `type=module`. For it Vite's worker plugin prepends
//     `import "/@vite/env"` to the entry: the worker realm has no `bundle.mjs`,
//     and that module is what installs `config.define` on its `globalThis`
//     before served core reads the defines. `type=classic` would prepend
//     `importScripts(...)`, a browser classic-worker API.
//   - The URL is a string, not an import, so the worker entry has no importer in
//     Vite's module graph. An edit to it, or to anything it imports, dead-ends
//     there and becomes a `full-reload`, i.e. an app restart: the device's HMR
//     client lives on the main realm and can't update a worker isolate.

const SKIP_TRANSFORM_ID_RE = /(?:^|\/)(?:node_modules|\.vite)\//;

export interface WorkerHmrUrlPluginOptions {
	verbose?: boolean;
	/** `BaseConfigOptions.terminateWorkersOnRerun`. */
	terminateOnRerun?: boolean;
}

/**
 * The module-worker form (`?worker_file&type=module`) of a root-relative
 * worker URL Vite emitted in dev, or `null` for any other URL.
 */
export function toModuleWorkerUrl(assetPath: string): string | null {
	if (typeof assetPath !== 'string' || !assetPath.startsWith('/')) {
		return null;
	}
	const queryIdx = assetPath.indexOf('?');
	if (queryIdx === -1) {
		return null;
	}
	const params = assetPath.slice(queryIdx + 1).split('&');
	// Leaves non-worker URLs (e.g. asset URLs from `assetImportMetaUrlPlugin`) alone.
	if (!params.includes('worker_file')) {
		return null;
	}
	const rest = params.filter((p) => p !== 'worker_file' && !p.startsWith('type='));
	return `${assetPath.slice(0, queryIdx)}?${['worker_file', 'type=module', ...rest].join('&')}`;
}

// With `terminateOnRerun`, injected into each served module that constructs a worker. The workers belong
// to this module instance and are terminated when it is re-evaluated
// (`nativescript:beforeRerun`, which reaches every re-run module, accepted
// boundaries included) or pruned. `hot.dispose` is deliberately unused: a module
// has one dispose slot, and the module's own callback (the app entry's is the
// framework teardown) must keep it. A module's own `hot.prune` replaces this one.
const HMR_WORKER_OWNER_HELPER = ['const __nsHmrTrackWorker = (function () {', '\tconst workers = new Set();', '\tconst terminateAll = () => {', '\t\tfor (const w of workers) {', '\t\t\ttry { w.terminate(); } catch (_e) {}', '\t\t}', '\t\tworkers.clear();', '\t};', '\tif (import.meta.hot) {', `\t\timport.meta.hot.on(${JSON.stringify(NS_BEFORE_RERUN_EVENT)}, terminateAll);`, '\t\timport.meta.hot.prune(terminateAll);', '\t}', '\treturn (w) => (workers.add(w), w);', '})();', ''].join('\n');

/** The string `node` always evaluates to, if it is a literal. */
function getStaticString(node: any): string | undefined {
	if (node?.type === 'Literal' && typeof node.value === 'string') return node.value;
	if (node?.type === 'TemplateLiteral' && node.expressions.length === 0) return node.quasis[0].value.cooked;
	return undefined;
}

/** The `new URL('<literal>', <base>)` a `new Worker(...)` expression is given, with its literal. */
export function getWorkerUrl(node: any): { start: number; end: number; assetPath: string; base: any } | undefined {
	const isNew = (candidate: any, name: string) => candidate?.type === 'NewExpression' && candidate.callee.type === 'Identifier' && candidate.callee.name === name;
	const url = node.arguments[0];
	if (!isNew(node, 'Worker') || !isNew(url, 'URL') || url.arguments.length !== 2) return undefined;
	const assetPath = getStaticString(url.arguments[0]);
	return assetPath === undefined ? undefined : { start: url.start, end: url.end, assetPath, base: url.arguments[1] };
}

export function workerHmrUrlPlugin(opts?: WorkerHmrUrlPluginOptions): Plugin {
	const { verbose, terminateOnRerun = false } = opts || {};

	return {
		name: 'nativescript-worker-hmr-url-transform',
		// After Vite's `workerImportMetaUrlPlugin`, and after the Angular plugin,
		// which re-compiles from disk and discards upstream `code`.
		enforce: 'post',
		apply: 'serve',

		transform(code, id) {
			if (!code || !code.includes('Worker') || !code.includes('worker_file')) {
				return null;
			}

			const cleanId = id.split('?', 1)[0];
			if (!cleanId || SKIP_TRANSFORM_ID_RE.test(cleanId)) {
				return null;
			}

			let program: any;
			try {
				program = parseAst(code, { lang: 'js' });
			} catch {
				return null;
			}

			let rewrites = 0;
			const output = new MagicString(code);
			new Visitor({
				NewExpression(node: any) {
					const url = getWorkerUrl(node);
					if (!url) return;
					const workerUrl = toModuleWorkerUrl(url.assetPath);
					if (!workerUrl) {
						if (verbose) {
							// eslint-disable-next-line no-console
							console.warn(`[ns-worker-hmr] worker URL ${JSON.stringify(url.assetPath)} in ${cleanId} is not a Vite worker URL; left as is`);
						}
						return;
					}
					rewrites++;
					output.update(url.start, url.end, `new URL(${JSON.stringify(workerUrl)}, import.meta.url)`);
					if (terminateOnRerun) output.appendRight(node.start, '__nsHmrTrackWorker(').appendLeft(node.end, ')');
				},
			}).visit(program);

			if (!rewrites) {
				return null;
			}

			if (verbose) {
				// eslint-disable-next-line no-console
				console.log(`[ns-worker-hmr] rewrote ${rewrites} worker URL${rewrites === 1 ? '' : 's'} in ${cleanId}`);
			}

			return { code: (terminateOnRerun ? HMR_WORKER_OWNER_HELPER : '') + output.toString(), map: null };
		},
	};
}

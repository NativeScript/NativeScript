import type { Rolldown, TransformResult, ViteDevServer } from 'vite';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { initSync, parse } from 'es-module-lexer';
import { toModuleWorkerUrl } from '../../helpers/workers.js';
import { rewriteDeviceImports } from './device-imports.js';
import type { FrameworkServerStrategy } from './framework-strategy.js';
import { transformIdForViteUrl } from './vite-url.js';

/** One module as Vite serves it, ready to bundle. */
export interface CompiledModule {
	/** The file on this machine it was compiled from, if any. */
	file: string | undefined;
	code: string;
	map: Rolldown.ExistingRawSourceMap | null;
	/** Graph URLs by specifier; a specifier missing here stays for the device runtime to resolve. */
	imports: Map<string, string>;
	/** Graph URLs it imports statically. */
	staticImports: string[];
	/** Graph URLs that load on their own: dynamic imports and workers. */
	otherImports: string[];
	workers: string[];
	/** Files its `new URL(…, import.meta.url)`s name, by output name. */
	assets: Map<string, string>;
}

export interface CompiledModuleSource {
	/** The graph URL a specifier or id names and its current compiled module; rejects when it doesn't compile. */
	load(specifier: string): Promise<{ url: string; module: CompiledModule }>;
}

// A pre-bundle's `v` changes with every dependency added.
const hashed = (url: string) =>
	createHash('sha1')
		.update(url.replace(/([?&])v=[^&]*/, '$1'))
		.digest('hex')
		.slice(0, 10);
const baseName = (url: string) => (url.split('?', 1)[0].split('/').pop() || 'module').replace(/[^\w.-]/g, '_').slice(0, 60);

/** Stable across edits, unique per URL. */
const chunkName = (url: string) => `${baseName(url)}-${hashed(url)}.mjs`;
const assetName = (file: string) => `${hashed(file)}-${baseName(file)}`;

// `new URL("/x", import.meta.url)`, also with the comment and the coercion Vite adds to a worker's.
const NEW_URL_RE = /(new\s+URL\s*\(\s*(?:\/\*\s*@vite-ignore\s*\*\/\s*)?)(["'`])(\/[^"'`]+)\2(\s*,\s*(?:(["'`])\s*\5\s*\+\s*)?import\.meta\.url\s*\))/g;
// The constructor a `?worker` import's module exports.
const NEW_WORKER_RE = /(new\s+(?:Shared)?Worker\s*\(\s*)(["'`])(\/[^"'`]*[?&]worker_file[^"'`]*)\2/g;

// What import analysis adds to an import that isn't JavaScript by its extension; the graph doesn't keep it.
const IMPORT_QUERY_RE = /([?&])import=?(?:&|$)/;

const META = '__nsImportMeta';

export interface CompileModuleOptions {
	/** The graph URL of an import; rejects when the module doesn't compile. */
	resolve(specifier: string): Promise<string>;
	/** The file a root-relative URL that is no module names, if it exists. */
	assetFile(url: string): string | undefined;
}

/**
 * Prepares a module's served code for bundling. Several modules share a chunk
 * and with it one `import.meta`, which each assigns its own `hot` and `env`
 * to, so each gets an object of its own that inherits the chunk's `url`.
 * Every edit stays within its line, which keeps the module's source map valid.
 */
export async function compileModule(served: string, options: CompileModuleOptions): Promise<Omit<CompiledModule, 'map' | 'file'>> {
	const workers: string[] = [];
	const assets = new Map<string, string>();
	const worker = (url: string) => {
		workers.push(url);
		return JSON.stringify(`./${chunkName(url)}`);
	};
	const source = rewriteDeviceImports(served)
		.replace(NEW_URL_RE, (match, start: string, _quote, url: string, end: string) => {
			const workerUrl = toModuleWorkerUrl(url);
			if (workerUrl) return start + worker(workerUrl) + end;
			const file = options.assetFile(url);
			if (!file) return match;
			assets.set(assetName(file), file);
			return start + JSON.stringify(`./${assetName(file)}`) + end;
		})
		.replace(NEW_WORKER_RE, (match, start: string, _quote, url: string) => {
			const workerUrl = toModuleWorkerUrl(url);
			return workerUrl ? `${start}new URL(${worker(workerUrl)}, import.meta.url)` : match;
		});

	initSync();
	const [found] = parse(source);
	const specifiers = new Map<string, { dynamic: boolean }>();
	let code = '';
	let last = 0;
	for (const imp of found) {
		if (imp.d === -2) {
			code += `${source.slice(last, imp.s)}${META}()`;
			last = imp.e;
			continue;
		}
		if (!imp.n || imp.n[0] !== '/' || imp.n[1] === '/') continue;
		const dynamic = imp.d > -1;
		if (dynamic && /@vite-ignore/.test(source.slice(imp.d, imp.e))) continue;
		const known = specifiers.get(imp.n);
		specifiers.set(imp.n, { dynamic: dynamic && (known?.dynamic ?? true) });
	}
	code += source.slice(last);
	if (last) code += `\nfunction ${META}() { return (${META}.value ??= Object.create(import.meta)); }`;
	// Rolldown takes a module without module syntax for a script, which would give a UMD library a CommonJS `module`.
	code += '\nexport {};\n';

	const imports = new Map<string, string>();
	const staticImports: string[] = [];
	const otherImports = [...workers];
	await Promise.all(
		[...specifiers].map(async ([specifier]) => {
			imports.set(specifier, await options.resolve(specifier));
		}),
	);
	for (const [specifier, { dynamic }] of specifiers) (dynamic ? otherImports : staticImports).push(imports.get(specifier)!);
	return { code, imports, staticImports, otherImports, workers, assets };
}

/** The served modules of `server`'s client environment, compiled once per transform result. */
export function createCompiledModuleSource(server: Pick<ViteDevServer, 'environments' | 'config'>, strategy?: Pick<FrameworkServerStrategy, 'verifyTransform'>): CompiledModuleSource {
	const env = server.environments.client;
	// Vite replaces the result object whenever the module changes.
	const compiled = new WeakMap<TransformResult, CompiledModule>();
	const { root } = server.config;

	// The URL to request each graph URL under: Vite completes some with a file extension it then doesn't resolve (`/@vite/client.js`).
	const requestUrls = new Map<string, string>();

	// The graph has one URL per module, whatever query or stamp the specifier carries, and no module it hasn't transformed yet.
	const resolve = async (specifier: string): Promise<{ url: string; result: TransformResult }> => {
		const request = requestUrls.get(specifier) ?? transformIdForViteUrl(decodeURI(specifier)).replace(IMPORT_QUERY_RE, '$1').replace(/[?&]$/, '');
		let node = env.moduleGraph.urlToModuleMap.get(specifier) ?? (await env.moduleGraph.getModuleByUrl(request));
		const result = node?.transformResult ?? (await env.transformRequest(request));
		node ??= await env.moduleGraph.getModuleByUrl(request);
		if (!result || !node) throw new Error(`Failed to load ${specifier}`);
		requestUrls.set(node.url, request);
		return { url: node.url, result };
	};

	const assetFile = (url: string) => {
		const pathname = decodeURI(url.split(/[?#]/, 1)[0]);
		const file = pathname.startsWith('/@fs/') ? pathname.slice('/@fs'.length) : path.join(root, pathname);
		return fs.statSync(file, { throwIfNoEntry: false })?.isFile() ? file : undefined;
	};

	return {
		async load(specifier) {
			const { url, result } = await resolve(specifier);
			let module = compiled.get(result);
			if (!module) {
				const node = env.moduleGraph.urlToModuleMap.get(url);
				const failure = node?.id ? await strategy?.verifyTransform?.({ id: node.id, url, code: result.code }) : undefined;
				if (failure) throw failure;
				module = {
					...(await compileModule(result.code, { resolve: async (target) => (await resolve(target)).url, assetFile })),
					map: absoluteSources(result.map, node?.file),
					file: node?.file && path.isAbsolute(node.file) ? node.file : undefined,
				};
				compiled.set(result, module);
			}
			return { url, module };
		},
	};
}

function absoluteSources(map: TransformResult['map'], file: string | null | undefined): Rolldown.ExistingRawSourceMap | null {
	if (!map || !('version' in map) || !map.mappings || !file) return null;
	const dir = path.dirname(file);
	return { ...map, sources: map.sources.map((source) => (source ? path.resolve(dir, source) : source)) } as Rolldown.ExistingRawSourceMap;
}

export interface AppBundleOptions {
	/** The modules the device imports to boot, by output name. */
	roots: () => Record<string, string>;
	source: CompiledModuleSource;
	/** Where the source maps are written on this machine; their files name them by absolute URL. */
	mapDir: string;
}

export interface AppBundle {
	files: Map<string, string | Uint8Array>;
	/** By name relative to `mapDir`. */
	maps: Map<string, string>;
	/** Files copied as they are, which the module graph doesn't know. */
	assets: Set<string>;
}

/** App chunks the boot modules are spread over, so that an edit rewrites a small part of the app. */
const APP_CHUNKS = 16;

const isDependency = (url: string) => url.includes('/node_modules/') || url.startsWith('/@vite/') || !url.startsWith('/');

function reachable(urls: Iterable<string>, modules: ReadonlyMap<string, CompiledModule>): Set<string> {
	const seen = new Set(urls);
	for (const url of seen) for (const next of modules.get(url)!.staticImports) seen.add(next);
	return seen;
}

/** Vite's own copy of Rolldown, which this package doesn't depend on itself. */
async function loadRolldown(): Promise<typeof Rolldown> {
	const vitePackage = createRequire(import.meta.url).resolve('vite/package.json');
	return import(pathToFileURL(createRequire(vitePackage).resolve('rolldown')).href);
}

/**
 * Bundles the modules Vite compiled for the dev server into the files the app
 * boots from: everything reachable from the roots, dynamic imports and
 * workers included. Nothing is compiled again. Rejects when any module
 * fails to compile or resolve.
 */
export async function bundleApp(options: AppBundleOptions): Promise<AppBundle> {
	const modules = new Map<string, CompiledModule>();
	const visit = async (specifier: string): Promise<string> => {
		const { url, module } = await options.source.load(specifier);
		if (!modules.has(url)) {
			modules.set(url, module);
			await Promise.all([...module.staticImports, ...module.otherImports].map((next) => (modules.has(next) ? undefined : visit(next))));
		}
		return url;
	};
	const roots = await Promise.all(Object.entries(options.roots()).map(async ([name, specifier]) => [name, await visit(specifier)] as const));

	const workers = new Set<string>();
	const assets = new Map<string, string>();
	for (const module of modules.values()) {
		for (const url of module.workers) workers.add(url);
		for (const [name, file] of module.assets) assets.set(name, file);
	}
	const booted = reachable(
		roots.map(([, url]) => url),
		modules,
	);
	const inWorkers = reachable(workers, modules);
	// A worker loads the chunks it shares with the app whole, so those hold nothing else.
	const groupOf = (url: string) => {
		if (!booted.has(url) || inWorkers.has(url)) return null;
		return isDependency(url) ? 'dependencies' : `app-${parseInt(hashed(url).slice(0, 8), 16) % APP_CHUNKS}`;
	};

	// Names that collide are numbered in input order, so a changing order would rewrite every chunk.
	const input = Object.fromEntries(roots.map(([name, url]) => [name.replace(/\.mjs$/, ''), url]));
	for (const url of [...workers].sort()) input[chunkName(url).replace(/\.mjs$/, '')] = url;

	const { rolldown } = await loadRolldown();
	const bundle = await rolldown({
		// Graph URLs are root-relative, and errors name modules relative to it.
		cwd: path.parse(process.cwd()).root,
		input,
		platform: 'neutral',
		treeshake: false,
		preserveEntrySignatures: 'allow-extension',
		optimization: { inlineConst: false },
		logLevel: 'silent',
		plugins: [
			{
				name: 'nativescript-compiled-modules',
				resolveId(specifier, importer) {
					if (importer === undefined) return specifier;
					return modules.get(importer)?.imports.get(specifier) ?? { id: specifier, external: true };
				},
				load(url) {
					const module = modules.get(url);
					return module && { code: module.code, map: module.map, moduleType: 'js' };
				},
			},
		],
	});
	try {
		const { output } = await bundle.generate({
			format: 'es',
			minify: false,
			keepNames: true,
			// Without it a module two chunks share runs before the ones its importer imports ahead of it, such as the polyfills it needs.
			strictExecutionOrder: true,
			// Single letters are handed out by position, so an edit would rename every chunk's exports.
			minifyInternalExports: false,
			entryFileNames: '[name].mjs',
			chunkFileNames: ({ name, moduleIds, facadeModuleId }) => {
				const group = moduleIds.length ? groupOf(moduleIds[0]) : null;
				return group ? `${group}.mjs` : chunkName(facadeModuleId ?? moduleIds[0] ?? name);
			},
			codeSplitting: {
				includeDependenciesRecursively: false,
				groups: [{ name: groupOf, debugName: 'boot' }],
			},
			sourcemap: true,
			sourcemapBaseUrl: `${pathToFileURL(options.mapDir).href}/`,
			// Rolldown writes them relative to an output directory this pass doesn't have, and names a module without a map by its URL.
			sourcemapPathTransform(source, map) {
				const file = path.resolve(path.dirname(map), source);
				return path
					.relative(options.mapDir, modules.get(file)?.file ?? file)
					.split(path.sep)
					.join('/');
			},
		});
		const files = new Map<string, string | Uint8Array>();
		const maps = new Map<string, string>();
		for (const item of output) {
			if (item.type === 'chunk') files.set(item.fileName, item.code);
			else maps.set(item.fileName, String(item.source));
		}
		for (const [name, file] of assets) files.set(name, fs.readFileSync(file));
		return { files, maps, assets: new Set(assets.values()) };
	} finally {
		await bundle.close();
	}
}

/** The first failure of a bundling pass, as the device's error overlay shows it. */
export function bundleError(error: any): unknown {
	const first = error?.errors?.[0];
	return first ? Object.assign(new Error(first.message), { id: first.id, loc: first.loc, frame: first.frame, plugin: first.plugin, stack: '' }) : error;
}

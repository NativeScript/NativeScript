import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createServer, type Plugin, type ViteDevServer } from 'vite';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { bundleApp, bundleError, createCompiledModuleSource, type AppBundle, type CompiledModuleSource } from './app-bundle.js';
import type { FrameworkServerStrategy } from './framework-strategy.js';

/** Stands in for `nsViteClientPlugin`, which gives `/@vite/client` a file too. */
const viteClient: Plugin = {
	name: 'spec-vite-client',
	enforce: 'pre',
	// Vite's alias has replaced the id by now.
	resolveId: (id) => (/vite\/dist\/client\/client\.mjs$/.test(id) ? '/spec/client.js' : undefined),
	load: (id) => (id === '/spec/client.js' ? 'export const createHotContext = (owner) => ({ owner, accept() {} });\n' : undefined),
};

const FILES = {
	'package.json': '{}',
	'main.js': "import './polyfill.js';\nimport { ready } from './shared.js';\nimport { other } from './other.js';\nexport { ready, other };\nexport const openRoute = () => import('./route.js');\n",
	'polyfill.js': 'globalThis.polyfilled = true;\n',
	'shared.js': 'export const ready = globalThis.polyfilled === true;\n',
	'other.js': "export const other = 'other 1';\n",
	'route.js': "import { ready } from './shared.js';\nimport { nested } from './nested.js';\nexport const route = [ready, nested];\n",
	'nested.js': "export const nested = 'nested 1';\n",
};

describe('bundleApp on a real Vite server', () => {
	let root: string;
	let server: ViteDevServer;
	let source: CompiledModuleSource;

	async function start(files: Record<string, string>, strategy?: Pick<FrameworkServerStrategy, 'verifyTransform'>) {
		root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ns-app-bundle-')));
		for (const [name, content] of Object.entries(files)) write(name, content);
		server = await createServer({
			root,
			configFile: false,
			logLevel: 'silent',
			appType: 'custom',
			optimizeDeps: { noDiscovery: true, include: [] },
			server: { middlewareMode: true, ws: false, watch: null },
			plugins: [viteClient],
		});
		source = createCompiledModuleSource(server, strategy);
		return () => bundleApp({ roots: () => ({ 'main.mjs': '/main.js' }), source, mapDir: path.join(root, 'maps') });
	}

	function write(name: string, content: string) {
		fs.mkdirSync(path.dirname(path.join(root, name)), { recursive: true });
		fs.writeFileSync(path.join(root, name), content);
	}

	function edit(name: string, content: string) {
		write(name, content);
		server.environments.client.moduleGraph.onFileChange(path.join(root, name));
	}

	/** Runs `code` in a process that has only the bundle's files, with `main.mjs` imported as `main`. */
	function run(bundle: AppBundle, code: string): any {
		const dir = path.join(root, 'out');
		fs.rmSync(dir, { recursive: true, force: true });
		fs.mkdirSync(dir);
		for (const [name, content] of bundle.files) fs.writeFileSync(path.join(dir, name), content);
		fs.writeFileSync(path.join(dir, 'run.mjs'), `const main = await import('./main.mjs');\nconst result = await (async () => { ${code} })();\nconsole.log(JSON.stringify(result));\n`);
		return JSON.parse(execFileSync(process.execPath, ['run.mjs'], { cwd: dir, encoding: 'utf8' }));
	}

	const changedFiles = (before: AppBundle, after: AppBundle) => [...new Set([...before.files.keys(), ...after.files.keys()])].filter((name) => before.files.get(name) !== after.files.get(name));
	const fileOf = (bundle: AppBundle, text: string) => [...bundle.files].filter(([, content]) => String(content).includes(text)).map(([name]) => name);

	afterEach(async () => {
		await server?.close();
		fs.rmSync(root, { recursive: true, force: true });
	});

	it('includes a lazy route nobody opened, with what it imports', async () => {
		const bundle = await (await start(FILES))();
		expect(run(bundle, 'return (await main.openRoute()).route')).toEqual([true, 'nested 1']);
	});

	it('includes each worker as a file of its own, with its own dynamic imports', async () => {
		const bundle = await (
			await start({
				...FILES,
				'main.js': "import { ready } from './shared.js';\nexport { ready };\nexport const work = () => new Worker(new URL('./worker.js', import.meta.url), { type: 'module' });\n",
				'worker.js': "import { ready } from './shared.js';\nexport const inWorker = async () => [ready, (await import('./nested.js')).nested];\n",
			})
		)();
		const result = run(bundle, 'globalThis.Worker = class { constructor(url) { this.url = url; } };\nreturn (await import(main.work().url)).inWorker()');
		expect(result).toEqual([false, 'nested 1']);
	});

	it('runs modules in import order when they are in different files', async () => {
		// The package's modules share a file, `shared.js` has one of its own for the worker that imports it too.
		const bundle = await (
			await start({
				'package.json': '{}',
				'main.js': "export { ready } from './node_modules/pkg/index.js';\nexport const work = () => new Worker(new URL('./worker.js', import.meta.url), { type: 'module' });\n",
				'node_modules/pkg/index.js': "import './polyfill.js';\nexport { ready } from '../../shared.js';\n",
				'node_modules/pkg/polyfill.js': FILES['polyfill.js'],
				'shared.js': FILES['shared.js'],
				'worker.js': "import './shared.js';\n",
			})
		)();
		expect(run(bundle, 'return main.ready')).toBe(true);
	});

	it('gives each module in a file its own import.meta.hot, and the URL of that file', async () => {
		const hot = (name: string) => `export const ${name} = { owner: import.meta.hot.owner, url: import.meta.url };\nimport.meta.hot.accept();\nexport const ${name}Later = () => import.meta.hot.owner;\n`;
		const [a, b] = ['/node_modules/pkg/a.js', '/node_modules/pkg/b.js'];
		const bundle = await (await start({ 'package.json': '{}', 'main.js': `export * from '.${a}';\nexport * from '.${b}';\n`, [a]: hot('a'), [b]: hot('b') }))();
		const result = run(bundle, 'return [main.a, main.b, main.aLater(), main.bLater()]');
		expect(result.map((entry: any) => entry.owner ?? entry)).toEqual([a, b, a, b]);
		expect(result[0].url).toBe(result[1].url);
		expect(fs.existsSync(fileURLToPath(result[0].url))).toBe(true);
	});

	it('copies the files a `new URL(…, import.meta.url)` names', async () => {
		const bundle = await (await start({ 'package.json': '{}', 'main.js': "export const url = new URL('./img/logo.png', import.meta.url).href;\n", 'img/logo.png': 'png bytes' }))();
		expect(bundle.assets).toEqual(new Set([path.join(root, 'img/logo.png')]));
		expect(run(bundle, "return (await import('node:fs')).readFileSync(new URL(main.url), 'utf8')")).toBe('png bytes');
	});

	it('runs the code as served: class names, unused pure calls, a UMD library that finds no CommonJS module', async () => {
		const bundle = await (
			await start({
				'package.json': '{}',
				'main.js': "import { A } from './node_modules/pkg/a.js';\nimport { B } from './node_modules/pkg/b.js';\nimport './umd.js';\nexport const names = [A.name, B.name];\n",
				'node_modules/pkg/a.js': 'class Page {}\nexport { Page as A };\n',
				'node_modules/pkg/b.js': 'class Page {}\nconst unused = /* @__PURE__ */ (() => (globalThis.registered = true))();\nexport { Page as B };\n',
				'umd.js': "(function (root) { root.umd = typeof module === 'object' ? 'cjs' : 'global'; })(globalThis);\n",
			})
		)();
		expect(run(bundle, 'return [main.names, globalThis.registered, globalThis.umd]')).toEqual([['Page', 'Page'], true, 'global']);
	});

	it('changes only the files an edit changes, under the same names', async () => {
		const bundle = await start(FILES);
		const first = await bundle();
		expect(changedFiles(first, await bundle())).toEqual([]);

		edit('nested.js', "export const nested = 'nested 2';\n");
		const second = await bundle();
		expect(changedFiles(first, second)).toEqual(fileOf(first, 'nested 1'));
		expect(fileOf(second, 'nested 2')).toEqual(fileOf(first, 'nested 1'));
		expect(run(second, 'return (await main.openRoute()).route')).toEqual([true, 'nested 2']);

		edit('main.js', FILES['main.js'].replace(/export const openRoute.*\n/, ''));
		const third = await bundle();
		expect([...first.files.keys()].filter((name) => !third.files.has(name))).toEqual(fileOf(first, 'nested 1'));
	});

	it('leaves a file alone when another imports more from the one they share', async () => {
		const lazy = (name: string) => `import { ${name} } from './node_modules/pkg/index.js';\nexport const lazy = '${name}';\nconsole.debug(${name});\n`;
		const bundle = await start({
			'package.json': '{}',
			'main.js': "import './node_modules/pkg/index.js';\nexport const open = () => [import('./x.js'), import('./y.js')];\n",
			'node_modules/pkg/index.js': 'export const one = 1;\nexport const two = 2;\nexport const three = 3;\n',
			'x.js': lazy('two'),
			'y.js': lazy('three'),
		});
		const first = await bundle();
		edit('y.js', `${lazy('three')}import { one } from './node_modules/pkg/index.js';\nconsole.debug(one);\n`);
		const changed = changedFiles(first, await bundle());
		expect(changed).toEqual(expect.arrayContaining(fileOf(first, 'lazy = "three"')));
		expect(changed).not.toEqual(expect.arrayContaining(fileOf(first, 'lazy = "two"')));
	});

	it('loads a module by its graph URL again once Vite invalidated it', async () => {
		await start({ 'package.json': '{}', 'main.js': 'import.meta.hot.accept();\n' });
		const { module } = await source.load('/main.js');
		// Vite completes the URL of its client with an extension, and forgets which module that is once asked for it.
		const [client] = module.staticImports;
		for (let i = 0; i < 3; i++) {
			server.environments.client.moduleGraph.invalidateAll();
			await expect(source.load(client)).resolves.toMatchObject({ url: client });
		}
	});

	it.each([
		['a syntax error', 'export const nested = ;\n', /nested\.js/],
		['an import of a file that does not exist', "import { gone } from './gone.js';\nexport const nested = gone;\n", /gone\.js/],
		['an import of an export that does not exist', "import { gone } from './other.js';\nexport const nested = gone;\n", /gone/],
	])('rejects for %s in a lazy route', async (_what, content, message) => {
		const bundle = await start({ ...FILES, 'nested.js': content });
		const error: any = bundleError(await bundle().catch((e) => e));
		expect(error).toBeInstanceOf(Error);
		expect(error.message).toMatch(message);
	});

	it('rejects for a module the framework says did not compile', async () => {
		const verifyTransform = vi.fn(async ({ url }: { url: string }) => (url === '/nested.js' ? new Error('template error') : undefined));
		const bundle = await start(FILES, { verifyTransform } as any);
		await expect(bundle()).rejects.toThrow('template error');
	});

	it('writes maps to the sources, which the files name by absolute URL', async () => {
		const bundle = await (await start(FILES))();
		const maps = path.join(root, 'maps');
		const [name] = fileOf(bundle, 'nested 1');
		expect(String(bundle.files.get(name))).toContain(`//# sourceMappingURL=${pathToFileURL(maps).href}/${name}.map`);
		const sources = [...bundle.maps.values()].flatMap((map) => JSON.parse(map).sources.map((source: string) => path.resolve(maps, source)));
		expect(sources).toEqual(expect.arrayContaining(['main.js', 'shared.js', 'nested.js'].map((file) => path.join(root, file))));
	});
});

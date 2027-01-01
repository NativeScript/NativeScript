import { afterEach, describe, expect, it, vi } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createServer, type ViteDevServer } from 'vite';
import { getPlatformMainPackageNames, hasJavaScriptEntry, packageNameOf, resolveFileWithExtensions, resolvePackageEntryFile, staticImportSpecifiers, toEntryPattern } from './dev-optimize-deps.js';

let tmp: string | undefined;
let server: ViteDevServer | undefined;
const cwd = process.cwd();
afterEach(async () => {
	await server?.close();
	server = undefined;
	process.chdir(cwd);
	if (tmp) fs.rmSync(tmp, { recursive: true, force: true });
	tmp = undefined;
});
const EXTENSIONS = ['.ios.ts', '.ios.js', '.ts', '.js'];

const makeRoot = () => (tmp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ns-dev-optimize-deps-'))));
const write = (file: string, content = '') => {
	fs.mkdirSync(path.dirname(file), { recursive: true });
	fs.writeFileSync(file, content);
};
const pkg = (dir: string, json: Record<string, unknown>) => write(path.join(dir, 'package.json'), JSON.stringify(json));

describe('specifier helpers', () => {
	it('packageNameOf strips subpaths, scoped or not', () => {
		expect(packageNameOf('@scope/pkg/sub/file.js')).toBe('@scope/pkg');
		expect(packageNameOf('@scope/pkg')).toBe('@scope/pkg');
		expect(packageNameOf('pkg/sub')).toBe('pkg');
	});

	it('staticImportSpecifiers reads top-level import statements only', () => {
		const code = ["import 'a';", "import { b } from 'b/sub';", 'import * as c from "c";', "console.info('import d from x');", "  import('dynamic');", "import { e as f } from '/src/e.ts';"].join('\n');
		expect(staticImportSpecifiers(code)).toEqual(['a', 'b/sub', 'c', '/src/e.ts']);
	});

	it('toEntryPattern makes a root-relative pattern matching only that file', () => {
		expect(toEntryPattern('/app/src/pages/[id].ts', '/app')).toBe('src/pages/\\[id\\].ts');
		expect(toEntryPattern('/repo/packages/core/index.ts', '/repo/apps/app')).toBe('../../packages/core/index.ts');
	});
});

describe('package helpers', () => {
	it('resolveFileWithExtensions tries the path, then each extension, then index with each extension', () => {
		const root = makeRoot();
		write(path.join(root, 'a.ios.ts'));
		write(path.join(root, 'a.ts'));
		write(path.join(root, 'dir/index.ios.js'));
		write(path.join(root, 'exact.js'));
		const exts = ['.ios.ts', '.ts', '.ios.js', '.js'];
		expect(resolveFileWithExtensions(path.join(root, 'a'), exts)).toBe(path.join(root, 'a.ios.ts'));
		expect(resolveFileWithExtensions(path.join(root, 'dir'), exts)).toBe(path.join(root, 'dir/index.ios.js'));
		expect(resolveFileWithExtensions(path.join(root, 'exact.js'), exts)).toBe(path.join(root, 'exact.js'));
		expect(resolveFileWithExtensions(path.join(root, 'missing'), exts)).toBeUndefined();
	});

	it('finds the platform-main packages and the packages with a JavaScript entry', () => {
		const root = makeRoot();
		const nm = path.join(root, 'node_modules');
		pkg(path.join(nm, 'ns-plugin'), { name: 'ns-plugin', main: 'index.js' });
		write(path.join(nm, 'ns-plugin/index.ios.js'), 'export {};\n');
		pkg(path.join(nm, 'cjs-plugin'), { name: 'cjs-plugin', main: 'index' });
		write(path.join(nm, 'cjs-plugin/index.ios.js'), "exports.a = require('./common');\n");
		pkg(path.join(nm, 'esm-lib'), { name: 'esm-lib', module: 'index.mjs' });
		pkg(path.join(nm, 'css-only'), { name: 'css-only' });
		write(path.join(nm, 'css-only/theme.css'));
		pkg(path.join(nm, 'index-only'), { name: 'index-only' });
		write(path.join(nm, 'index-only/index.js'));
		expect(getPlatformMainPackageNames(['ns-plugin', 'cjs-plugin', 'esm-lib', 'css-only', 'missing'], root, 'ios')).toEqual(['ns-plugin']);
		expect(['ns-plugin', 'esm-lib', 'css-only', 'index-only', 'missing'].filter((name) => hasJavaScriptEntry(name, root))).toEqual(['ns-plugin', 'esm-lib', 'index-only']);
	});

	it('resolvePackageEntryFile prefers a platform file for a missing main, then the root export, module, main and index', () => {
		const root = makeRoot();
		const entry = (name: string, json: Record<string, unknown>, files: string[]) => {
			const dir = path.join(root, name);
			pkg(dir, { name, ...json });
			for (const file of files) write(path.join(dir, file));
			return resolvePackageEntryFile(dir, 'ios', EXTENSIONS) && path.relative(dir, resolvePackageEntryFile(dir, 'ios', EXTENSIONS)!);
		};
		expect(entry('platform-main', { main: 'index.js', module: 'esm.js' }, ['index.ios.js', 'esm.js'])).toBe('index.ios.js');
		expect(entry('extensionless-main', { main: 'index' }, ['index.ios.js', 'index.js'])).toBe('index.ios.js');
		expect(entry('exports-string', { exports: './dist/esm.js', main: 'cjs.js' }, ['dist/esm.js', 'cjs.js'])).toBe('dist/esm.js');
		expect(entry('exports-conditions', { exports: { '.': { require: './cjs.js', import: './esm.mjs' }, './package.json': './package.json' } }, ['cjs.js', 'esm.mjs'])).toBe('esm.mjs');
		expect(entry('module-field', { module: 'm.js', main: 'c.js' }, ['m.js', 'c.js'])).toBe('m.js');
		expect(entry('index-only', {}, ['index.ts'])).toBe('index.ts');
		expect(entry('none', { main: 'missing.js' }, [])).toBeUndefined();
	});
});

describe('getDevOptimizeDeps', () => {
	it('derives entries, include and exclude from the app, the dev boot module and the dev client', async () => {
		const root = makeRoot();
		const nm = path.join(root, 'node_modules');
		pkg(root, { name: 'app', main: 'src/main.ts', dependencies: { '@nativescript/core': '*', 'cjs-lib': '*', 'css-only': '*', 'ns-plugin': '*', 'linked-lib': '*', '@valor/nativescript-websockets': '*' }, devDependencies: { 'linked-tool': '*' } });
		write(path.join(root, 'src/main.ts'));
		write(path.join(root, 'src/polyfills.ts'));
		write(path.join(root, 'src/pages/home.xml'));
		write(path.join(root, 'src/pages/home.ts'));
		write(path.join(root, 'src/pages/home.android.xml'));
		write(path.join(root, 'src/pages/home.android.ts'));
		write(path.join(root, 'src/util.ts'));
		pkg(path.join(nm, 'cjs-lib'), { name: 'cjs-lib', main: 'index.js' });
		pkg(path.join(nm, 'css-only'), { name: 'css-only' });
		pkg(path.join(nm, 'ns-plugin'), { name: 'ns-plugin', main: 'index' });
		write(path.join(nm, 'ns-plugin/index.ios.js'), 'export {};\n');
		pkg(path.join(nm, '@valor/nativescript-websockets'), { name: '@valor/nativescript-websockets', main: 'index' });
		write(path.join(nm, '@valor/nativescript-websockets/index.js'), 'export {};\n');
		for (const name of ['linked-lib', 'linked-tool']) {
			pkg(path.join(root, 'libs', name), { name, main: 'index.js' });
			write(path.join(root, 'libs', name, 'index.js'));
			fs.symlinkSync(path.join(root, 'libs', name), path.join(nm, name));
		}
		const core = path.join(root, 'core-src');
		for (const file of ['index.ts', 'globals/index.ts', 'bundle-entry-points.ts', 'inspector_modules.ts']) write(path.join(core, file));
		const nsVite = path.join(nm, '@nativescript/vite');
		for (const file of ['hmr/shared/runtime/session-bootstrap.js', 'hmr/shared/runtime/dev-globals.js']) write(path.join(nsVite, file));

		process.chdir(root);
		vi.resetModules();
		const { getDevOptimizeDeps } = await import('./dev-optimize-deps.js');
		const deps = getDevOptimizeDeps({ projectRoot: root, flavor: 'typescript', platform: 'ios', extensions: EXTENSIONS, packageDirs: { '@nativescript/core': core } });

		expect(deps.exclude).toEqual(['@nativescript/core', '@nativescript/vite', 'module', 'linked-lib', 'linked-tool']);
		expect(deps.include).toEqual(['@valor/nativescript-websockets', 'cjs-lib', 'ns-plugin']);
		expect(deps.entries).toEqual(['src/main.ts', 'src/polyfills.ts', 'src/pages/home.ts', 'core-src/globals/index.ts', 'core-src/bundle-entry-points.ts', 'node_modules/@nativescript/vite/hmr/shared/runtime/session-bootstrap.js', 'core-src/inspector_modules.ts', 'node_modules/@nativescript/vite/hmr/shared/runtime/dev-globals.js', 'core-src/index.ts', 'node_modules/linked-lib/index.js']);
	});

	it('serves the Solid libraries that publish JSX', async () => {
		const root = makeRoot();
		const nm = path.join(root, 'node_modules');
		pkg(root, { name: 'app', main: 'src/main.ts', dependencies: { 'solid-nav': '*', 'solid-plain': '*', 'jsx-other': '*' } });
		write(path.join(root, 'src/main.ts'));
		pkg(path.join(nm, 'solid-nav'), { name: 'solid-nav', main: 'dist/index.js', peerDependencies: { '@nativescript-community/solid-js': '*' } });
		write(path.join(nm, 'solid-nav/dist/index.js'), "export * from './src/router';\n");
		write(path.join(nm, 'solid-nav/dist/src/router.jsx'));
		pkg(path.join(nm, 'solid-plain'), { name: 'solid-plain', main: 'index.js', dependencies: { 'solid-js': '*' } });
		write(path.join(nm, 'solid-plain/index.js'));
		pkg(path.join(nm, 'jsx-other'), { name: 'jsx-other', main: 'index.js' });
		write(path.join(nm, 'jsx-other/index.js'));
		write(path.join(nm, 'jsx-other/view.jsx'));

		process.chdir(root);
		vi.resetModules();
		const { getDevOptimizeDeps } = await import('./dev-optimize-deps.js');
		const deps = getDevOptimizeDeps({ projectRoot: root, flavor: 'solid', platform: 'ios', extensions: EXTENSIONS });
		expect(deps.exclude).toContain('solid-nav');
		expect(deps.exclude).not.toEqual(expect.arrayContaining(['solid-plain', 'jsx-other']));
		expect(deps.include).toEqual(expect.arrayContaining(['solid-plain', 'jsx-other']));
		expect(deps.include).not.toContain('solid-nav');
		expect(deps.entries).toContain('node_modules/solid-nav/dist/index.js');
	});

	it("pre-bundles a registered flavor's entry boundary module, which the scanner never sees", async () => {
		const root = makeRoot();
		const nm = path.join(root, 'node_modules');
		pkg(root, { name: 'app', main: 'src/main.ts', dependencies: { '@nativescript/core': '*' }, devDependencies: { 'fw-vite': '*' } });
		write(path.join(root, 'src/main.ts'));
		pkg(path.join(nm, 'fw-vite'), { name: 'fw-vite', type: 'module', exports: { './runtime': './runtime.js' } });
		write(path.join(nm, 'fw-vite/runtime.js'));

		process.chdir(root);
		vi.resetModules();
		const { registerFrameworkFlavor } = await import('../hmr/framework-flavors.js');
		registerFrameworkFlavor({ flavor: 'fw', server: { flavor: 'fw', entryBoundary: { module: 'fw-vite/runtime', dispose: 'prepareHmrReboot' } } });
		const { getDevOptimizeDeps } = await import('./dev-optimize-deps.js');
		expect(getDevOptimizeDeps({ projectRoot: root, flavor: 'fw', platform: 'ios', extensions: EXTENSIONS }).include).toContain('fw-vite/runtime');
		expect(getDevOptimizeDeps({ projectRoot: root, flavor: 'typescript', platform: 'ios', extensions: EXTENSIONS }).include).not.toContain('@nativescript/vite/hmr/frameworks/core/client/reboot.js');

		registerFrameworkFlavor({ flavor: 'fw-alias', server: { flavor: 'fw-alias', entryBoundary: { module: 'fw-local/runtime', dispose: 'prepareHmrReboot' } } });
		expect(getDevOptimizeDeps({ projectRoot: root, flavor: 'fw-alias', platform: 'ios', extensions: EXTENSIONS }).include).not.toContain('fw-local/runtime');
	});

	it('pre-bundles the third-party imports of served linked and platform-main packages at scan time', async () => {
		const root = makeRoot();
		const nm = path.join(root, 'node_modules');
		pkg(root, { name: 'app', main: 'src/main.ts', dependencies: { 'linked-plugin': '*', 'platform-plugin': '*' } });
		write(path.join(root, 'src/main.ts'), "import { a } from 'linked-plugin';\nimport { b } from 'platform-plugin';\nconsole.log(a, b);\n");
		pkg(path.join(root, 'libs/linked-plugin'), { name: 'linked-plugin', main: 'index.js', type: 'module' });
		write(path.join(root, 'libs/linked-plugin/index.js'), "import dep from 'cjs-a';\nexport const a = dep.value;\n");
		pkg(path.join(nm, 'platform-plugin'), { name: 'platform-plugin', main: 'index.js' });
		write(path.join(nm, 'platform-plugin/index.ios.js'), "import dep from 'cjs-b';\nexport const b = dep.value;\n");
		fs.symlinkSync(path.join(root, 'libs/linked-plugin'), path.join(nm, 'linked-plugin'));
		for (const name of ['cjs-a', 'cjs-b']) {
			pkg(path.join(nm, name), { name, version: '1.0.0', main: 'index.js' });
			write(path.join(nm, name, 'index.js'), `module.exports = { value: '${name}' };\n`);
		}

		process.chdir(root);
		vi.resetModules();
		const { getDevOptimizeDeps } = await import('./dev-optimize-deps.js');
		const deps = getDevOptimizeDeps({ projectRoot: root, flavor: 'typescript', platform: 'ios', extensions: EXTENSIONS });
		expect(deps.exclude).toEqual(expect.arrayContaining(['linked-plugin', 'platform-plugin']));
		server = await createServer({
			root,
			configFile: false,
			logLevel: 'silent',
			appType: 'custom',
			resolve: { preserveSymlinks: true, extensions: EXTENSIONS },
			server: { middlewareMode: true, ws: false, watch: null },
			// Without a crawl, the default hold would keep the optimizer (and `server.close()`) waiting for one.
			optimizeDeps: { ...deps, holdUntilCrawlEnd: false },
		});
		const env = server.environments.client;
		await env.depsOptimizer!.init();
		await env.depsOptimizer!.scanProcessing;
		expect(Object.keys(env.depsOptimizer!.metadata.discovered)).toEqual(expect.arrayContaining(['cjs-a', 'cjs-b']));

		for (const [url, dep] of [
			['/node_modules/linked-plugin/index.js', 'cjs-a'],
			['/node_modules/platform-plugin/index.ios.js', 'cjs-b'],
		]) {
			const served = await env.transformRequest(url);
			expect(served!.code).toMatch(new RegExp(`from "/node_modules/\\.vite/deps/${dep}\\.js\\?v=`));
		}
	});

	it("pre-bundles the inspector modules with an installed core, though the boot module's import of them is not static", async () => {
		const root = makeRoot();
		pkg(root, { name: 'app', main: 'src/main.ts' });
		write(path.join(root, 'src/main.ts'));
		pkg(path.join(root, 'node_modules/@nativescript/core'), { name: '@nativescript/core', main: 'index' });

		process.chdir(root);
		vi.resetModules();
		const { getDevOptimizeDeps } = await import('./dev-optimize-deps.js');
		expect(getDevOptimizeDeps({ projectRoot: root, flavor: 'typescript', platform: 'ios', extensions: EXTENSIONS }).include).toContain('@nativescript/core/inspector_modules');
	});

	it('pre-bundles packages whose extensionless main resolves to a platform file, CommonJS or ESM', async () => {
		const root = makeRoot();
		const nm = path.join(root, 'node_modules');
		pkg(root, { name: 'app', main: 'src/main.ts', dependencies: { 'cjs-plugin': '*', 'esm-plugin': '*' } });
		write(path.join(root, 'src/main.ts'), "import { a } from 'cjs-plugin';\nimport { b } from 'esm-plugin';\nconsole.log(a, b);\n");
		pkg(path.join(nm, 'cjs-plugin'), { name: 'cjs-plugin', version: '1.0.0', main: 'index' });
		write(path.join(nm, 'cjs-plugin/index.ios.js'), "var common = require('./index-common');\nexports.a = common.value;\n");
		write(path.join(nm, 'cjs-plugin/index.android.js'), "exports.a = 'android';\n");
		write(path.join(nm, 'cjs-plugin/index-common.js'), "exports.value = 'ios';\n");
		pkg(path.join(nm, 'esm-plugin'), { name: 'esm-plugin', version: '1.0.0', main: './index' });
		write(path.join(nm, 'esm-plugin/index.ios.js'), 'export const b = 1;\n');

		process.chdir(root);
		vi.resetModules();
		const { getDevOptimizeDeps } = await import('./dev-optimize-deps.js');
		const { packagePlatformResolverPlugin } = await import('./package-platform-aliases.js');
		const deps = getDevOptimizeDeps({ projectRoot: root, flavor: 'typescript', platform: 'ios', extensions: EXTENSIONS });
		expect(deps.exclude).not.toContain('cjs-plugin');
		expect(deps.exclude).not.toContain('esm-plugin');
		expect(deps.include).toEqual(expect.arrayContaining(['cjs-plugin', 'esm-plugin']));
		server = await createServer({
			root,
			configFile: false,
			logLevel: 'silent',
			appType: 'custom',
			resolve: { preserveSymlinks: true, extensions: EXTENSIONS },
			server: { middlewareMode: true, ws: false, watch: null },
			optimizeDeps: { ...deps, holdUntilCrawlEnd: false },
			plugins: [packagePlatformResolverPlugin({ tsConfig: null, platform: 'ios' })],
		});
		const env = server.environments.client;
		await env.depsOptimizer!.init();
		await env.depsOptimizer!.scanProcessing;
		const optimized = { ...env.depsOptimizer!.metadata.optimized, ...env.depsOptimizer!.metadata.discovered };
		expect(optimized['cjs-plugin']?.src).toBe(path.join(nm, 'cjs-plugin/index.ios.js'));
		expect(optimized['esm-plugin']?.src).toBe(path.join(nm, 'esm-plugin/index.ios.js'));

		const served = await env.transformRequest('/src/main.ts');
		const preBundleUrl = served!.code.match(/from "(\/node_modules\/\.vite\/deps\/cjs-plugin\.js\?v=[^"]+)"/)?.[1];
		expect(preBundleUrl).toBeDefined();
		expect(served!.code).toMatch(/from "\/node_modules\/\.vite\/deps\/esm-plugin\.js\?v=[^"]+"/);
		const preBundle = await env.transformRequest(preBundleUrl!);
		expect(preBundle!.code).toContain('"ios"');
		expect(preBundle!.code).not.toContain('"android"');
	});

	it.each([
		['still pre-bundles the rest', true],
		['fails the whole scan without the guard', false],
	])('a bare import the scan cannot resolve: %s', async (_name, guarded) => {
		const root = makeRoot();
		const nm = path.join(root, 'node_modules');
		pkg(root, { name: 'app', main: 'src/main.ts', dependencies: { 'linked-plugin': '*' } });
		write(path.join(root, 'src/main.ts'), "import { a } from 'linked-plugin';\nconsole.log(a);\n");
		pkg(path.join(root, 'libs/linked-plugin'), { name: 'linked-plugin', main: 'index.js', type: 'module' });
		write(path.join(root, 'libs/linked-plugin/index.js'), "import dep from 'cjs-a';\nexport const a = dep.value;\nexport const optional = () => import('not-installed');\n");
		pkg(path.join(nm, 'cjs-a'), { name: 'cjs-a', version: '1.0.0', main: 'index.js' });
		write(path.join(nm, 'cjs-a/index.js'), "module.exports = { value: 'cjs-a' };\n");
		fs.symlinkSync(path.join(root, 'libs/linked-plugin'), path.join(nm, 'linked-plugin'));

		process.chdir(root);
		vi.resetModules();
		const { getDevOptimizeDeps, nsDepScanUnresolvedPlugin } = await import('./dev-optimize-deps.js');
		const deps = getDevOptimizeDeps({ projectRoot: root, flavor: 'typescript', platform: 'ios', extensions: EXTENSIONS });
		server = await createServer({
			root,
			configFile: false,
			logLevel: 'silent',
			appType: 'custom',
			resolve: { preserveSymlinks: true, extensions: EXTENSIONS },
			server: { middlewareMode: true, ws: false, watch: null },
			optimizeDeps: { ...deps, holdUntilCrawlEnd: false },
			plugins: guarded ? [nsDepScanUnresolvedPlugin()] : [],
		});
		const env = server.environments.client;
		await env.depsOptimizer!.init();
		await env.depsOptimizer!.scanProcessing;
		const discovered = Object.keys(env.depsOptimizer!.metadata.discovered);
		if (guarded) expect(discovered).toContain('cjs-a');
		else expect(discovered).not.toContain('cjs-a');
		expect(discovered).not.toContain('not-installed');
	});

	it("ignores Vite's entry resolves, which are not dependency imports", async () => {
		const { nsDepScanUnresolvedPlugin } = await import('./dev-optimize-deps.js');
		const warn = vi.fn();
		const resolveId = nsDepScanUnresolvedPlugin().resolveId as (this: unknown, id: string, importer: string | undefined, options: object) => unknown;
		const context = { environment: { logger: { warn } } };
		expect(resolveId.call(context, 'index.html', undefined, { scan: true, isEntry: true })).toBeNull();
		expect(warn).not.toHaveBeenCalled();
		expect(resolveId.call(context, 'not-installed', '/app/src/main.ts', { scan: true, isEntry: false })).toEqual({ id: 'not-installed', external: true });
		expect(warn).toHaveBeenCalledTimes(1);
	});
});

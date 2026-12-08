import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { transformSync } from 'esbuild';
import { afterAll, afterEach, describe, expect, it, vi } from 'vitest';
import { createServer, resolveConfig, type UserConfig, type ViteDevServer } from 'vite';
import { postcssConfigPlugin } from './postcss-platform-config.js';
import { loadPostCssConfig } from './postcss-load-config.js';

const postcssImport = createRequire(import.meta.url)('postcss-import');

const MARKER_CONFIG = "module.exports = { plugins: [{ postcssPlugin: 'app-marker', Once(root) { root.append('.marker { color: red; }'); } }] };\n";
const APP_FILES = {
	'package.json': '{"name":"app","private":true}',
	'src/img/rel.png': 'PNG',
	'src/app.css': ".rel { background-image: url('./img/rel.png'); }\n",
};

const roots: string[] = [];
function project(files: Record<string, string>): string {
	const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ns-postcss-config-')));
	roots.push(root);
	for (const [name, content] of Object.entries(files)) {
		fs.mkdirSync(path.dirname(path.join(root, name)), { recursive: true });
		fs.writeFileSync(path.join(root, name), content);
	}
	return root;
}

function pluginNames(plugins: any[]): string[] {
	return plugins.map((plugin) => (plugin.postcss === true ? plugin() : plugin).postcssPlugin);
}

async function resolvedPostcss(root: string, factory: any = postcssImport, css?: UserConfig['css']) {
	const resolved = await resolveConfig({ root, configFile: false, logLevel: 'silent', css, plugins: [postcssConfigPlugin({ platform: 'ios', postcssImport: factory })] }, 'serve', 'development');
	return resolved.css.postcss as { plugins: any[]; [option: string]: any };
}

let server: ViteDevServer | undefined;
async function serve(root: string, factory: any) {
	server = await createServer({
		root,
		mode: 'development',
		configFile: false,
		logLevel: 'silent',
		appType: 'custom',
		cacheDir: path.join(root, 'node_modules/.vite'),
		optimizeDeps: { noDiscovery: true, include: [] },
		server: { middlewareMode: true, ws: false, watch: null },
		plugins: [postcssConfigPlugin({ platform: 'ios', postcssImport: factory })],
	});
	return server;
}

afterEach(async () => {
	await server?.close();
	server = undefined;
});

afterAll(() => {
	for (const root of roots) fs.rmSync(root, { recursive: true, force: true });
});

describe('postcssConfigPlugin', () => {
	it.each([
		['resolves', postcssImport],
		['does not resolve', null],
	])('runs the app plugin and keeps url() as written when postcss-import %s', async (_, factory) => {
		const root = project({ ...APP_FILES, 'postcss.config.cjs': MARKER_CONFIG });
		const css = (await (await serve(root, factory)).environments.client.transformRequest('/src/app.css?direct'))!.code;
		expect(css).toContain(".rel { background-image: url('./img/rel.png'); }");
		expect(css).toContain('.marker { color: red; }');
		expect(css).not.toContain('/src/');
	});

	it("orders our postcss-import, the app's plugins, then preserveCssUrls, keeping the app's process options", async () => {
		const root = project({ ...APP_FILES, 'postcss.config.cjs': MARKER_CONFIG.replace('module.exports = {', 'module.exports = { map: { annotation: false },') });
		const postcss = await resolvedPostcss(root);
		expect(pluginNames(postcss.plugins)).toEqual(['postcss-import', 'app-marker', 'ns-preserve-css-urls']);
		expect(postcss.map).toEqual({ annotation: false });
	});

	it('calls a function config with the context', async () => {
		const root = project({ ...APP_FILES, 'postcss.config.cjs': 'module.exports = async (ctx) => ({ plugins: [{ postcssPlugin: `app-${ctx.env}-${typeof ctx.cwd}` }] });\n' });
		expect(pluginNames((await resolvedPostcss(root, null)).plugins)).toEqual([`app-${process.env.NODE_ENV}-string`, 'ns-preserve-css-urls']);
	});

	it('works without an app config', async () => {
		const root = project(APP_FILES);
		expect(pluginNames((await resolvedPostcss(root)).plugins)).toEqual(['postcss-import', 'ns-preserve-css-urls']);
	});

	it("doesn't add a second postcss-import when the app's config has one", async () => {
		const appPostcssImport = "function AtImport() { return { postcssPlugin: 'postcss-import' }; }\nAtImport.postcss = true;\nmodule.exports = AtImport;\n";
		const root = project({ ...APP_FILES, 'node_modules/postcss-import/index.js': appPostcssImport, 'postcss.config.cjs': "module.exports = { plugins: { 'postcss-import': {}, 'unused-plugin': false } };\n" });
		const { plugins } = await resolvedPostcss(root);
		expect(pluginNames(plugins)).toEqual(['postcss-import', 'ns-preserve-css-urls']);
		expect(plugins[0]).not.toBe(postcssImport);
		expect(plugins[0].postcss).toBe(true);
	});

	it("takes an inline css.postcss object as the app's config", async () => {
		const root = project({ ...APP_FILES, 'postcss.config.cjs': MARKER_CONFIG });
		const postcss = await resolvedPostcss(root, postcssImport, { postcss: { map: false, plugins: [{ postcssPlugin: 'inline' }] } });
		expect(pluginNames(postcss.plugins)).toEqual(['postcss-import', 'inline', 'ns-preserve-css-urls']);
		expect(postcss.map).toBe(false);
	});

	it('searches from an inline css.postcss path', async () => {
		const root = project({ ...APP_FILES, 'postcss.config.cjs': "module.exports = { plugins: [{ postcssPlugin: 'root' }] };\n", 'config/postcss.config.cjs': MARKER_CONFIG });
		expect(pluginNames((await resolvedPostcss(root, null, { postcss: path.join(root, 'config') })).plugins)).toEqual(['app-marker', 'ns-preserve-css-urls']);
	});

	it("restarts the dev server when the app's PostCSS config changes", async () => {
		const root = project({ ...APP_FILES, 'postcss.config.cjs': MARKER_CONFIG });
		const devServer = await serve(root, postcssImport);
		const restart = vi.spyOn(devServer, 'restart').mockResolvedValue();
		devServer.watcher.emit('change', path.join(root, 'src/app.css'));
		expect(restart).not.toHaveBeenCalled();
		devServer.watcher.emit('change', path.join(root, 'postcss.config.cjs'));
		devServer.watcher.emit('add', path.join(root, '.postcssrc.json'));
		expect(restart).toHaveBeenCalledTimes(2);
	});
});

describe('loadPostCssConfig', () => {
	const ctx = { cwd: process.cwd(), env: 'development' };

	// Vitest's module runner caches dynamic imports regardless of query.
	it.each([
		['postcss.config.cjs', 'module.exports = '],
		['postcss.config.mjs', 'export default '],
		['postcss.config.js', 'export default '],
	])('loads an edited %s afresh', (name, exportPrefix) => {
		const root = project({ 'loader.mjs': transformSync(fs.readFileSync(path.join(import.meta.dirname, 'postcss-load-config.ts'), 'utf8'), { loader: 'ts', format: 'esm' }).code });
		const config = (plugin: string) => `${exportPrefix}{ plugins: [{ postcssPlugin: '${plugin}' }] };\n`;
		const runner = `
			import fs from 'node:fs';
			import { loadPostCssConfig } from './loader.mjs';
			const [root, name, first, second] = process.argv.slice(2);
			const load = async () => (await loadPostCssConfig(root, root, { cwd: root, env: 'development' })).plugins[0].postcssPlugin;
			fs.writeFileSync(root + '/' + name, first);
			const before = await load();
			fs.writeFileSync(root + '/' + name, second);
			console.log(JSON.stringify([before, await load()]));
		`;
		fs.writeFileSync(path.join(root, 'runner.mjs'), runner);
		const output = execFileSync(process.execPath, [path.join(root, 'runner.mjs'), root, name, config('first'), config('second')], { encoding: 'utf8', timeout: 30_000 });
		expect(JSON.parse(output)).toEqual(['first', 'second']);
	});

	it('loads ES module configs', async () => {
		const root = project({ 'postcss.config.mjs': "export default { plugins: [{ postcssPlugin: 'esm' }] };\n" });
		expect(pluginNames((await loadPostCssConfig(root, root, ctx))!.plugins)).toEqual(['esm']);
	});

	it('searches parent directories up to the stop directory, honouring package.json#postcss', async () => {
		const root = project({ 'package.json': '{"postcss":{"plugins":[]}}', 'app/package.json': '{"name":"app"}', 'app/src/.keep': '' });
		expect((await loadPostCssConfig(path.join(root, 'app/src'), root, ctx))?.file).toBe(path.join(root, 'package.json'));
		expect(await loadPostCssConfig(path.join(root, 'app/src'), path.join(root, 'app'), ctx)).toBeUndefined();
	});

	it('throws for a config that fails to load', async () => {
		const root = project({ '.postcssrc': '{ not json' });
		await expect(loadPostCssConfig(root, root, ctx)).rejects.toThrow('Failed to load PostCSS config');
	});
});

import fs from 'node:fs';
import { SourceMap } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import { build } from 'vite';
import { afterAll, describe, expect, it } from 'vitest';
import { dynamicImportPlugin, transformDynamicImports } from './dynamic-import-plugin.js';

// The shape Vite 8 inlines into a chunk; only `__vitePreload` touches the DOM
// when called, the declarations before it are inert outside a browser.
const vitePreloadHelper = `const scriptRel = /* @__PURE__ */ (function detectScriptRel() {
  const relList = typeof document !== "undefined" && document.createElement("link").relList;
  return relList && relList.supports && relList.supports("modulepreload") ? "modulepreload" : "preload";
})();const assetsURL = function(dep) { return "/"+dep };const seen = {};const failedCssLinks = {};const isCssPreloadUrl = function isCssPreloadUrl(dep) { return dep.endsWith(".css"); };const preloadOnce = function preloadOnce(seen, href, preload) { return preload(); };const __vitePreload = function preload(baseModule, deps, importerUrl) {
  let promise = Promise.resolve();
  if (deps && deps.length > 0) {
    const link = document.createElement("link");
    seen[assetsURL(deps[0], importerUrl)] = link;
  }
  function handlePreloadError(err) {
    const e = new Event("vite:preloadError", { cancelable: true });
    window.dispatchEvent(e);
  }
  return promise.then(() => baseModule());
};`;

function preloadBody(code: string) {
	return code.slice(code.indexOf('const __vitePreload'));
}

describe('dynamic import plugin', () => {
	it('replaces the browser preload function and keeps the inert declarations before it', () => {
		const result = transformDynamicImports(`${vitePreloadHelper}\nconst page = () => __vitePreload(() => import('./page.js'), []);`);

		expect(preloadBody(result)).not.toContain('document');
		expect(preloadBody(result)).not.toContain('window');
		expect(result).toContain('const __vitePreload = function preload');
		expect(result).toContain('const preloadOnce = function preloadOnce');
		expect(result).toContain("import('./page.js')");
	});

	it('does not remove unrelated declarations', () => {
		const source = `const scriptRel = "application-value";\nconst __vitePreload = function preload(baseModule) { return baseModule(); };`;
		const result = transformDynamicImports(source);

		expect(result).toContain('const scriptRel = "application-value";');
		expect(result).toContain('const __vitePreload = function preload');
	});

	it('leaves chunks without dynamic imports or the Vite helper unchanged', () => {
		const source = 'export const value = 42;';
		expect(transformDynamicImports(source)).toBe(source);
		// The runtime resolves a relative import() against the importing chunk.
		const relative = "export const page = () => import('./page-abc123.mjs');";
		expect(transformDynamicImports(relative)).toBe(relative);
	});

	// Minified builds rename __vitePreload before generateBundle; the browser
	// helper then survived and its window.dispatchEvent masked every dynamic
	// import failure as "window is not defined".
	it('replaces the helper in renderChunk as a post plugin, ahead of esbuild minification', () => {
		const plugin = dynamicImportPlugin() as any;
		expect(plugin.enforce).toBe('post');
		expect(plugin.generateBundle).toBeUndefined();
		const result = plugin.renderChunk(`${vitePreloadHelper}\nconst page = () => __vitePreload(() => import('./page.js'), []);`);
		expect(preloadBody(result.code)).not.toContain('window');
		expect(result.code).toContain("import('./page.js')");
	});

	it('returns null from renderChunk when nothing changes, including on already-transformed code', () => {
		const plugin = dynamicImportPlugin() as any;
		expect(plugin.renderChunk('export const value = 42;')).toBeNull();
		const once = transformDynamicImports(`${vitePreloadHelper}\nexport const page = () => __vitePreload(() => import('./page.js'), []);`);
		expect(plugin.renderChunk(once)).toBeNull();
	});
});

describe('dynamic import plugin sourcemaps', () => {
	const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ns-dynamic-import-map-')));
	afterAll(() => fs.rmSync(root, { recursive: true, force: true }));

	it.each([false, true])('still map the code after the preload helper (minify: %s)', async (minify) => {
		fs.writeFileSync(path.join(root, 'page.js'), 'export const page = 1;\n');
		fs.writeFileSync(path.join(root, 'entry.js'), "export const load = () => import('./page.js');\n\nexport function fail() {\n\tthrow new Error('here');\n}\n");
		const result: any = await build({
			root,
			configFile: false,
			logLevel: 'silent',
			plugins: [dynamicImportPlugin()],
			build: { write: false, minify, sourcemap: true, modulePreload: false, rolldownOptions: { input: path.join(root, 'entry.js'), preserveEntrySignatures: 'strict' } },
		});
		const { code, map } = result.output.find((file: any) => file.isEntry);
		const before = code.slice(0, code.search(/["'`]here/)).split('\n');
		const entry = new SourceMap(JSON.parse(map.toString())).findEntry(before.length - 1, before.at(-1).length) as any;
		expect([path.basename(entry.originalSource ?? ''), entry.originalLine, entry.originalColumn]).toEqual(['entry.js', 3, 17]);
	});
});

describe('dynamic import plugin in a build', () => {
	const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ns-dynamic-import-')));
	afterAll(() => fs.rmSync(root, { recursive: true, force: true }));
	fs.writeFileSync(path.join(root, 'page.js'), "import './page.css';\nexport const page = 'page';\n");
	fs.writeFileSync(path.join(root, 'page.css'), '.page { color: red; }\n');
	fs.writeFileSync(path.join(root, 'theme.css'), '.theme { color: red; }\n');

	const buildEntry = async (name: string, code: string) => {
		fs.writeFileSync(path.join(root, name), code);
		let markersLeft = false;
		const result: any = await build({
			root,
			configFile: false,
			logLevel: 'silent',
			plugins: [dynamicImportPlugin(), { name: 'markers', enforce: 'post', renderChunk: (chunk) => ((markersLeft ||= chunk.includes('__VITE_PRELOAD__')), null) }],
			build: { write: false, minify: false, modulePreload: false, rolldownOptions: { input: path.join(root, name), preserveEntrySignatures: 'strict' } },
		});
		return { code: result.output.find((file: any) => file.isEntry).code as string, markersLeft };
	};

	it('leaves Vite no preload marker to fill in', async () => {
		const { code, markersLeft } = await buildEntry('entry.js', "export const load = () => import('./page.js').then((m) => m.page);\n");
		expect(markersLeft).toBe(false);
		expect(code).toMatch(/__vitePreload\(\(\) => import\("\.\/page-[^"]+\.js"\)\.then\(\(m\) => m\.page\), void 0 *\)/);
	});

	it('lets Vite replace the import of a stylesheet, whose chunk it removes', async () => {
		const { code } = await buildEntry('css-entry.js', "export const load = () => import('./theme.css');\n");
		expect(code).toContain('Promise.resolve({');
		expect(code).not.toContain('import(');
		expect(code).not.toContain('__VITE_PRELOAD__');
	});
});

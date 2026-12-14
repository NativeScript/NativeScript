import { afterAll, describe, expect, it } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build, createServer } from 'vite';
import { nativescriptBuiltinModules } from './builtin-modules.js';
import { getOptimizeDepsDefine, optimizeDepsEsmRequirePlugin } from './optimize-deps.js';
import { injectNonWebpackRequire, NON_WEBPACK_REQUIRE_PRELUDE, nonWebpackRequirePlugin } from './non-webpack-require.js';
import { rewriteDeviceImports } from '../hmr/server/device-imports.js';

describe('injectNonWebpackRequire', () => {
	it('prepends the createRequire binding on the first line when __non_webpack_require__ is free', () => {
		const code = "export const a = () => __non_webpack_require__('./x.json');\n";
		expect(injectNonWebpackRequire(code)).toBe(NON_WEBPACK_REQUIRE_PRELUDE + code);
		expect(NON_WEBPACK_REQUIRE_PRELUDE).toBe('import { createRequire as __nsCreateRequire } from "node:module";const __non_webpack_require__ = __nsCreateRequire("app:///");');
	});

	it('keeps a hashbang first', () => {
		expect(injectNonWebpackRequire("#!/usr/bin/env node\n__non_webpack_require__('x');")).toBe(`#!/usr/bin/env node\n${NON_WEBPACK_REQUIRE_PRELUDE}__non_webpack_require__('x');`);
	});

	it('leaves modules where it is bound or absent', () => {
		expect(injectNonWebpackRequire('export const a = 1;')).toBeNull();
		expect(injectNonWebpackRequire("const __non_webpack_require__ = r; __non_webpack_require__('x');")).toBeNull();
		expect(injectNonWebpackRequire("(function (__non_webpack_require__) { __non_webpack_require__('x'); })(r);")).toBeNull();
		expect(injectNonWebpackRequire("a.__non_webpack_require__('x');")).toBeNull();
		expect(injectNonWebpackRequire(injectNonWebpackRequire("__non_webpack_require__('x');")!)).toBeNull();
	});
});

// In every mode a module calling `__non_webpack_require__` must end up calling
// `createRequire('app:///')`'s require with the specifier unchanged.
describe('__non_webpack_require__ in each mode', () => {
	const tmp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ns-non-webpack-require-')));
	afterAll(() => fs.rmSync(tmp, { recursive: true, force: true }));

	let runs = 0;
	const write = (file: string, code: string) => {
		fs.mkdirSync(path.dirname(file), { recursive: true });
		fs.writeFileSync(file, code);
	};
	const project = (name: string) => {
		const root = path.join(tmp, name);
		write(path.join(root, 'package.json'), '{"name":"app","private":true}');
		write(path.join(root, 'src/a.js'), "export const json = () => __non_webpack_require__('./x.json');\nexport const load = (v) => __non_webpack_require__(v);\n");
		write(path.join(root, 'node_modules/cjs-dep/package.json'), '{"name":"cjs-dep","version":"1.0.0","main":"index.js"}');
		write(path.join(root, 'node_modules/cjs-dep/index.js'), "exports.json = () => __non_webpack_require__('./x.json');\nexports.load = (v) => __non_webpack_require__(v);\n");
		return root;
	};

	// Runs `code` with `node:module` swapped for a createRequire that records its calls.
	const run = async (code: string) => {
		expect(code).toMatch(/from\s*["']node:module["']/);
		expect(code).not.toContain('globalThis.require');
		expect(code).not.toMatch(/(?<![\w$.])require\s*\(/);
		const dir = path.join(tmp, `run-${runs++}`);
		write(path.join(dir, 'node-module.mjs'), 'export const calls = [];\nexport function createRequire(base) {\n\treturn (specifier) => (calls.push([base, specifier]), `required ${specifier}`);\n}\n');
		write(path.join(dir, 'module.mjs'), code.replace(/(["'])node:module\1/g, '"./node-module.mjs"'));
		const mod = await import(pathToFileURL(path.join(dir, 'module.mjs')).href);
		const { calls } = await import(pathToFileURL(path.join(dir, 'node-module.mjs')).href);
		return { mod, calls: calls as Array<[string, string]> };
	};

	const expectCalls = async (exports: { json: () => unknown; load: (v: string) => unknown }, calls: Array<[string, string]>) => {
		expect(exports.json()).toBe('required ./x.json');
		expect(exports.load('some-package/data')).toBe('required some-package/data');
		expect(calls).toEqual([
			['app:///', './x.json'],
			['app:///', 'some-package/data'],
		]);
	};

	it('release build: app code and CommonJS dependencies', async () => {
		const root = project('release');
		write(path.join(root, 'src/entry.js'), "import * as app from './a.js';\nimport dep from 'cjs-dep';\nexport { app, dep };\n");
		const result: any = await build({
			root,
			configFile: false,
			logLevel: 'silent',
			plugins: [nativescriptBuiltinModules(), nonWebpackRequirePlugin()],
			build: { write: false, minify: false, rolldownOptions: { input: path.join(root, 'src/entry.js'), preserveEntrySignatures: 'strict', output: { format: 'es', codeSplitting: false } } },
		});
		const code = (Array.isArray(result) ? result[0] : result).output[0].code as string;
		expect(code).toMatch(/^import \{ createRequire[^}]*\} from "node:module";$/m);
		const app = await run(code);
		await expectCalls(app.mod.app, app.calls);
		const dep = await run(code);
		await expectCalls(dep.mod.dep, dep.calls);
	});

	it('dev server: served modules, as the device receives them', async () => {
		const root = project('serve');
		const server = await createServer({ root, configFile: false, logLevel: 'silent', appType: 'custom', plugins: [nativescriptBuiltinModules(), nonWebpackRequirePlugin()], optimizeDeps: { noDiscovery: true }, server: { middlewareMode: true, ws: false, watch: null } });
		try {
			const served = rewriteDeviceImports((await server.environments.client.transformRequest('/src/a.js'))!.code);
			expect(served.split('\n')[0]).toContain(NON_WEBPACK_REQUIRE_PRELUDE);
			const { mod, calls } = await run(served);
			await expectCalls(mod, calls);
		} finally {
			await server.close();
		}
	});

	it('dev dep optimizer: pre-bundles', async () => {
		const root = project('optimize');
		const server = await createServer({
			root,
			configFile: false,
			logLevel: 'silent',
			appType: 'custom',
			server: { middlewareMode: true, ws: false, watch: null },
			optimizeDeps: { noDiscovery: true, include: ['cjs-dep'], rolldownOptions: { plugins: [optimizeDepsEsmRequirePlugin([]), nativescriptBuiltinModules(), nonWebpackRequirePlugin()], transform: { define: getOptimizeDepsDefine('development') } } },
		});
		try {
			const optimizer = server.environments.client.depsOptimizer!;
			await optimizer.init();
			const prebundle = fs.readFileSync(optimizer.metadata.optimized['cjs-dep'].file, 'utf8');
			const { mod, calls } = await run(prebundle);
			await expectCalls(mod.default, calls);
		} finally {
			await server.close();
		}
	});
});

import { afterAll, describe, expect, it } from 'vitest';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { SourceMap } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';
import { nativescriptBuiltinModules } from './builtin-modules.js';
import { bundledRequirePlugin, injectChunkRequire } from './bundled-require.js';

const PRELUDE = 'import { createRequire as __nsCreateRequire } from "node:module";const require = __nsCreateRequire("app:///");';

const tmp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ns-bundled-require-')));
afterAll(() => fs.rmSync(tmp, { recursive: true, force: true }));

const write = (file: string, code: string) => {
	fs.mkdirSync(path.dirname(file), { recursive: true });
	fs.writeFileSync(file, code);
};

const root = path.join(tmp, 'app');
write(path.join(root, 'package.json'), '{"name":"app","private":true}');
write(path.join(root, 'node_modules/cjs-dep/package.json'), '{"name":"cjs-dep","version":"1.0.0","main":"index.js"}');
write(path.join(root, 'node_modules/cjs-dep/index.js'), "const name = 'x';\nmodule.exports = (n) => require(n);\nmodule.exports.tag = 'ns-marker';\n");
write(path.join(root, 'src/entry.js'), "import dep from 'cjs-dep';\nexport { dep };\nexport const later = () => import('./later.js');\n");
write(path.join(root, 'src/later.js'), "export const later = 'later';\n");
write(path.join(root, 'src/own.js'), "import { createRequire } from 'node:module';\nconst require = createRequire(import.meta.url);\nexport const own = (n) => require(n);\n");
write(path.join(root, 'src/own-entry.js'), "import dep from 'cjs-dep';\nexport { dep };\nexport { own } from './own.js';\n");

type Minify = boolean | Record<string, unknown>;
type Chunk = { fileName: string; name: string; isEntry: boolean; code: string; map: { toString(): string } | null };

const MINIFY: Array<[string, Minify]> = [
	['unminified', false],
	['minified', true],
	['minified for the Android SBG', { compress: { sequences: false }, mangle: true, codegen: true }],
];

const buildApp = async (plugin: boolean, minify: Minify, sourcemap = false, entry = 'src/entry.js'): Promise<Chunk[]> => {
	const result: any = await build({
		root,
		configFile: false,
		logLevel: 'silent',
		plugins: [nativescriptBuiltinModules(), ...(plugin ? [bundledRequirePlugin()] : [])],
		build: {
			write: false,
			sourcemap,
			modulePreload: false,
			rolldownOptions: { input: path.join(root, entry), preserveEntrySignatures: 'strict', output: { format: 'es', minify: minify as any } },
		},
	});
	return (Array.isArray(result) ? result[0] : result).output.filter((file: any) => file.type === 'chunk');
};

const entryOf = (chunks: Chunk[]) => chunks.find((chunk) => chunk.isEntry)!;

const RUNNER = `let globalReads = 0;
Object.defineProperty(globalThis, 'require', { configurable: true, get() { globalReads++; throw new Error('global require read'); } });
try {
	const mod = await import(process.argv[2]);
	const result = mod.dep('some-package/data');
	const { calls } = await import(process.argv[3]);
	console.log(JSON.stringify({ result, calls, globalReads }));
} catch (error) {
	console.log(JSON.stringify({ error: error.message, globalReads }));
}
`;

let runs = 0;
// A plain Node process: Vitest's module runner provides a CommonJS `require`.
const run = (chunks: Chunk[]) => {
	const dir = path.join(tmp, `run-${runs++}`);
	const nodeModule = pathToFileURL(path.join(dir, 'node-module.mjs')).href;
	write(path.join(dir, 'package.json'), '{"type":"module"}');
	write(path.join(dir, 'runner.mjs'), RUNNER);
	write(path.join(dir, 'node-module.mjs'), 'export const calls = [];\nexport function createRequire(base) {\n\treturn (specifier) => (calls.push([base, specifier]), `required ${specifier}`);\n}\n');
	for (const chunk of chunks) write(path.join(dir, chunk.fileName), chunk.code.replace(/(["'`])node:module\1/g, JSON.stringify(nodeModule)));
	const entry = pathToFileURL(path.join(dir, entryOf(chunks).fileName)).href;
	return JSON.parse(execFileSync(process.execPath, [path.join(dir, 'runner.mjs'), entry, nodeModule], { encoding: 'utf8', timeout: 30_000 }));
};

describe('injectChunkRequire', () => {
	it('binds require at the top of a chunk where it is free', () => {
		const code = 'var r = typeof require !== "undefined" ? require : null;\n';
		expect(injectChunkRequire(code)!.toString()).toBe(PRELUDE + code);
	});

	it('keeps a hashbang first', () => {
		expect(injectChunkRequire('#!/usr/bin/env node\nrequire("x");')!.toString()).toBe(`#!/usr/bin/env node\n${PRELUDE}require("x");`);
	});

	it('picks a createRequire local the chunk does not use', () => {
		const out = injectChunkRequire('const __nsCreateRequire = 1; require("x");')!.toString();
		expect(out.startsWith('import { createRequire as __nsCreateRequire$1 } from "node:module";const require = __nsCreateRequire$1("app:///");')).toBe(true);
	});

	it('leaves chunks where require is bound or absent', () => {
		expect(injectChunkRequire('export const a = 1;')).toBeNull();
		expect(injectChunkRequire('const require = r; require("x");')).toBeNull();
		expect(injectChunkRequire('import { createRequire as require } from "node:module"; require("x");')).toBeNull();
		expect(injectChunkRequire('function require() {} typeof require;')).toBeNull();
		expect(injectChunkRequire('a.require("x");')).toBeNull();
		expect(injectChunkRequire(injectChunkRequire('require("x");')!.toString())).toBeNull();
	});

	it('parses only the modules that mention require', () => {
		const modules = (...codes: Array<string | null>) => Object.fromEntries(codes.map((code, i) => [`${i}.js`, { code }])) as any;
		// Not valid JavaScript, so parsing it would find nothing.
		const other = 'const = "required";';
		expect(injectChunkRequire(`${other}\nrequire("x");`, modules(other, null, 'require("x");'))).not.toBeNull();
		expect(injectChunkRequire(`${other}\na.require("x");`, modules(other, 'a.require("x");'))).toBeNull();
	});

	it('considers every module, and what is in the chunk outside of them', () => {
		const modules = (...codes: string[]) => Object.fromEntries(codes.map((code, i) => [`${i}.js`, { code }])) as any;
		expect(injectChunkRequire('var require = r;\nrequire("x");', modules('var require = r;', 'require("x");'))).toBeNull();
		expect(injectChunkRequire('import { createRequire as require } from "node:module";\nrequire("x");', modules('require("x");'))).toBeNull();
		expect(injectChunkRequire('// require\nrequire("x");', modules('// require'))).not.toBeNull();
	});

	it.each(MINIFY)("finds the free require in Rolldown's %s __require helper", async (_, minify) => {
		const entry = entryOf(await buildApp(false, minify));
		expect(entry.code).toMatch(/typeof require/);
		expect(entry.code.includes('__require')).toBe(!minify);
		expect(injectChunkRequire(entry.code)).not.toBeNull();
	});
});

describe('bundledRequirePlugin', () => {
	const renderChunk = (code: string, format: string) => (bundledRequirePlugin().renderChunk as any).call({}, code, {}, { format }, {});

	it('returns a map that moves the code after the prelude', () => {
		const out = renderChunk('const a = require("x");', 'es');
		const map = new SourceMap(JSON.parse(out.map.toString()));
		expect(map.findEntry(0, out.code.indexOf('require("x")'))).toMatchObject({ originalLine: 0, originalColumn: 10 });
	});

	it('leaves chunks that are not ES modules', () => {
		expect(renderChunk('require("x");', 'cjs')).toBeNull();
	});

	it.each(MINIFY)("routes a CommonJS dependency's require(x) to createRequire('app:///') when %s", async (_, minify) => {
		const chunks = await buildApp(true, minify);
		expect(entryOf(chunks).code).toMatch(/from\s*["']node:module["']/);
		expect(run(chunks)).toEqual({ result: 'required some-package/data', calls: [['app:///', 'some-package/data']], globalReads: 0 });
	});

	it('reaches the global require without the plugin, so the test above is not vacuous', async () => {
		expect(run(await buildApp(false, true))).toEqual({ error: 'global require read', globalReads: 1 });
	});

	it.each(MINIFY)('leaves a module-level require binding to the module that declares it when %s', async (_, minify) => {
		const chunks = await buildApp(true, minify, false, 'src/own-entry.js');
		const code = entryOf(chunks).code;
		// Rolldown renames the module's binding, so the chunk declares no top-level require.
		if (!minify) expect(code).toContain('var require$1 = createRequire(import.meta.url);');
		expect(code).toMatch(/\(["'`]app:\/\/\/["'`]\)/);
		expect(injectChunkRequire(code)).toBeNull();
		expect(run(chunks)).toEqual({ result: 'required some-package/data', calls: [['app:///', 'some-package/data']], globalReads: 0 });
	});

	it.each(MINIFY)('leaves a chunk without the helper byte-identical when %s', async (_, minify) => {
		const without = await buildApp(false, minify, true);
		const withPlugin = await buildApp(true, minify, true);
		const later = (chunks: Chunk[]) => chunks.find((chunk) => !chunk.isEntry)!;
		expect(later(withPlugin).code).toBe(later(without).code);
		expect(later(withPlugin).map!.toString()).toBe(later(without).map!.toString());
		expect(entryOf(withPlugin).code).not.toBe(entryOf(without).code);
	});

	it.each(MINIFY)('keeps the source map pointing at the original code when %s', async (_, minify) => {
		const trace = (chunk: Chunk) => {
			const index = chunk.code.search(/["'`]ns-marker["'`]/);
			const before = chunk.code.slice(0, index).split('\n');
			const entry = new SourceMap(JSON.parse(chunk.map!.toString())).findEntry(before.length - 1, before[before.length - 1].length) as { originalSource?: string; originalLine?: number; originalColumn?: number };
			return { source: entry.originalSource?.replace(/^.*\/(node_modules\/)/, '$1'), line: entry.originalLine, column: entry.originalColumn };
		};
		const traced = trace(entryOf(await buildApp(true, minify, true)));
		expect(traced).toEqual({ source: 'node_modules/cjs-dep/index.js', line: 2, column: 21 });
		expect(traced).toEqual(trace(entryOf(await buildApp(false, minify, true))));
	});
});

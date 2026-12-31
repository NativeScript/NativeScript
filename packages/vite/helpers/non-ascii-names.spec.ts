import { afterAll, describe, expect, it } from 'vitest';
import fs from 'node:fs';
import { SourceMap } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import { build, parseAst, Visitor, type InlineConfig } from 'vite';
import { nonAsciiNamesPlugin } from './non-ascii-names.js';

const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ns-non-ascii-names-')));
afterAll(() => fs.rmSync(root, { recursive: true, force: true }));
fs.writeFileSync(path.join(root, 'package.json'), '{"name":"app","private":true}');

interface Options {
	plugin?: boolean;
	minify?: any;
	sourcemap?: boolean | 'inline';
}

let builds = 0;
async function buildApp(files: Record<string, string>, { plugin = true, minify = true, sourcemap = false }: Options = {}) {
	const dir = path.join(root, `app-${builds++}`);
	for (const [name, content] of Object.entries(files)) {
		fs.mkdirSync(path.dirname(path.join(dir, name)), { recursive: true });
		fs.writeFileSync(path.join(dir, name), content);
	}
	const warnings: string[] = [];
	const plugins = () => (plugin ? [nonAsciiNamesPlugin()] : []);
	const result: any = await build({
		root: dir,
		configFile: false,
		logLevel: 'silent',
		plugins: plugins(),
		worker: { format: 'es', plugins, rolldownOptions: { output: { minify } } },
		build: {
			write: false,
			target: 'esnext',
			modulePreload: false,
			sourcemap,
			rolldownOptions: { input: path.join(dir, 'main.js'), preserveEntrySignatures: 'strict', output: { minify }, onwarn: (warning) => void warnings.push(warning.message) },
		},
	} as InlineConfig);
	const output: any[] = (Array.isArray(result) ? result[0] : result).output;
	return { output, warnings, code: output[0].code as string };
}

function nonAsciiNames(code: string): string[] {
	const names: string[] = [];
	const visit = (node: any) => void (/[^\0-\x7f]/.test(node.name) && names.push(node.name));
	new Visitor({ Identifier: visit, PrivateIdentifier: visit }).visit(parseAst(code, { lang: 'js' }) as any);
	return names;
}

const evaluate = (code: string) => import(/* @vite-ignore */ `data:text/javascript;base64,${Buffer.from(code).toString('base64')}`);

describe('non-ASCII property names in minified output', () => {
	const main = `const text = '😀 é 𝔷';
const holder = () => ({ '𝔷': 1, é: 2, '𝔶': { '𝔴': 3 }, '\\u{1D533}': 4 });
class Member { '𝔷' = 1; static '𝔶' = 2; '𝔴'() { return 3; } get '𝔵'() { return 4; } static async '𝔳'() { return 5; } }
const methods = { '𝔷'() { return 1; }, get '𝔶'() { return 2; }, *'𝔴'() { yield 3; } };
function pick({ '𝔷': first, '𝔶': { '𝔴': second }, '𝔵': third = 9 }) { return [first, second, third]; }
const value = holder();
let assigned;
({ '𝔷': assigned } = value);
value['𝔷'] += 10;
delete value['\\u{1D533}'];
export const result = [
	text, assigned, value['𝔷'], value['𝔶']['𝔴'], value?.['𝔶']?.['𝔴'], (1)['𝔷'], '𝔷' in value, Object.keys(value), pick(holder()),
	new Member()['𝔷'], Member['𝔶'], new Member()['𝔴'](), new Member()['𝔵'], await Member['𝔳'](),
	methods['𝔷'](), methods['𝔶'], [...methods['𝔴']()],
];
`;
	const expected = ['😀 é 𝔷', 1, 11, 3, 3, undefined, true, ['𝔷', 'é', '𝔶'], [1, 3, 9], 1, 2, 3, 4, 5, 1, 2, [3]];

	it('are quoted without changing what the code does', async () => {
		const before = await buildApp({ 'main.js': main }, { plugin: false });
		expect(nonAsciiNames(before.code), 'the minifier takes the quotes off').not.toEqual([]);

		const { code, warnings } = await buildApp({ 'main.js': main });
		expect(nonAsciiNames(code)).toEqual([]);
		expect((await evaluate(code)).result).toEqual(expected);
		expect(warnings).toEqual([]);
	});

	it('are quoted when a newer Unicode version added the letter', async () => {
		const files = { 'main.js': "const make = () => ({ 'Ꟁ': 2 });\nexport const shown = make();\nexport const read = (o) => o['Ꟁ'];\n" };
		const before = (await buildApp(files, { plugin: false })).code;
		expect(before).toContain('{Ꟁ:2}');
		expect(before).toMatch(/\w\.Ꟁ/);

		const { code } = await buildApp(files);
		expect(code).toContain('{"Ꟁ":2}');
		expect(code).toMatch(/\w\["Ꟁ"\]/);
		expect(nonAsciiNames(code)).toEqual([]);
	});

	it('are quoted in worker bundles', async () => {
		const { output } = await buildApp({
			'main.js': "export const worker = () => new Worker(new URL('./x.worker.js', import.meta.url), { type: 'module' });\n",
			'x.worker.js': "postMessage({ '𝔷': 1 });\n",
		});
		const worker = output.find((file) => file.fileName.includes('x.worker'));
		expect(String(worker.source)).toContain('postMessage({"𝔷":1})');
	});

	it('are not reported when they work as a variable', async () => {
		const { code, warnings } = await buildApp({ 'main.js': "export const result = [{ 'é': 1 }, () => ({ é }), () => é];\n" });
		expect(code).toContain('{"é":1}');
		expect(warnings).toEqual([]);
	});

	it('are left alone in unminified output', async () => {
		const { code, warnings } = await buildApp({ 'main.js': 'export const result = { 𝔷: 1 };\n' }, { minify: false });
		expect(code).toContain('{ 𝔷: 1 }');
		expect(warnings).toEqual([]);
	});

	it('are reported when they cannot be quoted', async () => {
		const { code, warnings } = await buildApp({ 'main.js': "export const result = [{ '𝔷': 1 }, () => ({ 𝔶 }), () => 𝔶];\n" });
		expect(code).toContain('{"𝔷":1}');
		expect(warnings.filter((message) => message.includes('NativeScript'))).toEqual([expect.stringMatching(/^(\[.*\] )?\S+ uses the identifier 𝔶, which can't run on NativeScript/)]);
	});
});

describe('source maps of quoted names', () => {
	const main = "const license = `a\nb`;\nexport const result = [license, { '𝔷': 1, '𝔶': 2 }, (o) => o['𝔷'].first(o['𝔶'], firstMarker()), secondMarker()];\n";
	const worker = "postMessage({ '𝔷': 1 }, firstMarker());\n";
	const files = { 'main.js': `${main}export const start = () => new Worker(new URL('./x.worker.js', import.meta.url), { type: 'module' });\n`, 'x.worker.js': worker };

	const originalOf = (code: string, map: any, text: string) => {
		const lines = code.slice(0, code.indexOf(text)).split('\n');
		const { generatedColumn, originalLine, originalColumn } = new SourceMap(map).findEntry(lines.length - 1, lines.at(-1)!.length) as any;
		expect(generatedColumn, `a mapping starts at ${text}`).toBe(lines.at(-1)!.length);
		return [originalLine, originalColumn];
	};
	const positionOf = (source: string, text: string) => {
		const lines = source.slice(0, source.indexOf(text)).split('\n');
		return [lines.length - 1, lines.at(-1)!.length];
	};

	it('follow the added quotes, in the app and in workers', async () => {
		const { output, code } = await buildApp(files, { sourcemap: true });
		const mapOf = (part: string) => JSON.parse(String(output.find((file) => file.fileName.includes(part) && file.fileName.endsWith('.map')).source));
		expect(nonAsciiNames(code)).toEqual([]);
		for (const marker of ['firstMarker', 'secondMarker']) expect(originalOf(code, mapOf('main'), marker)).toEqual(positionOf(files['main.js'], marker));
		expect(output[0].map.mappings).toBe(mapOf('main').mappings);

		const workerCode = String(output.find((file) => /x\.worker.*js$/.test(file.fileName)).source);
		expect(workerCode).toContain('"𝔷"');
		expect(originalOf(workerCode, mapOf('x.worker'), 'firstMarker')).toEqual(positionOf(worker, 'firstMarker'));
	});

	it('follow them when inlined', async () => {
		const { code } = await buildApp(files, { sourcemap: 'inline' });
		const map = JSON.parse(Buffer.from(code.split('sourceMappingURL=data:application/json;charset=utf-8;base64,')[1], 'base64').toString());
		expect(originalOf(code, map, 'secondMarker')).toEqual(positionOf(files['main.js'], 'secondMarker'));
	});
});

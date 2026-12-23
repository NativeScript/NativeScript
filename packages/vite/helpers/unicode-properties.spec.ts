import { afterAll, describe, expect, it, vi } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { build, createServer } from 'vite';
import { nativescriptBuiltinModules } from './builtin-modules.js';
import { expandPattern, expandUnicodeProperties, unicodePropertiesPlugin } from './unicode-properties.js';

const expand = (code: string) => expandUnicodeProperties(code)?.toString() ?? null;

describe('expandPattern', () => {
	const samples = ['a', 'Z', 'é', 'ß', 'Σ', 'ς', '漢', 'ا', '𝒜', '𐐀', '😀', '5', '٣', '_', '-', ' ', '\n', '\u{e000}', 'p', 'L', '{', '(abc', '[a'];

	it.each([
		['\\p{L}', 'u'],
		['\\P{L}', 'u'],
		['\\p{Lu}', 'iu'],
		['\\P{Lu}', 'iu'],
		['[\\p{L}\\p{N}_-]', 'u'],
		['[^\\p{L}\\d]', 'u'],
		['[\\]\\P{L}]', 'u'],
		['^(?<word>\\p{Script=Greek}+)$', 'u'],
		['\\p{Any}|\\P{Any}', 'u'],
		['[\\p{L}--[a-z]]', 'v'],
		['[\\p{L}&&\\p{ASCII}]', 'v'],
		['^[[(]\\p{L}+$', 'u'],
		['^\\P{Lu}$', 'iv'],
		['^[\\P{Lu}&&\\p{ASCII}]$', 'iv'],
	])('/%s/%s matches the same', (pattern, flags) => {
		const expanded = expandPattern(pattern, flags);
		expect(expanded).not.toMatch(/\\p/i);
		const [original, result] = [new RegExp(pattern, flags), new RegExp(expanded, flags)];
		for (const sample of samples) expect(result.test(sample), JSON.stringify(sample)).toBe(original.test(sample));
	});

	it('leaves patterns where `\\p` is a letter', () => {
		expect(expandPattern('\\p{L}', 'g')).toBe('\\p{L}');
		expect(expandPattern('\\\\p{2}', 'u')).toBe('\\\\p{2}');
	});
});

describe('expandUnicodeProperties', () => {
	it('changes regular expression literals only', () => {
		const rest = 'const text = "/\\\\p{L}/u"; // é /\\p{L}/u\nconst half = 4 / 2; const template = `/\\\\p{L}/u`; const dynamic = new RegExp("\\\\p{L}", "u");';
		expect(expand(rest)).toBeNull();
		expect(expand(`${rest}\nexport const pattern = /\\p{ASCII_Hex_Digit}/gu;`)).toBe(`${rest}\nexport const pattern = /[\\x30-\\x39\\x41-\\x46\\x61-\\x66]/gu;`);
	});

	it('leaves code without properties or that does not parse', () => {
		expect(expand('export const a = /a/u;')).toBeNull();
		expect(expand('const = /\\p{L}/u;')).toBeNull();
	});

	it('reports a property of strings and leaves it', () => {
		const onUnsupported = vi.fn();
		expect(expandUnicodeProperties('export const a = /\\p{RGI_Emoji}/v;', onUnsupported)).toBeNull();
		expect(onUnsupported).toHaveBeenCalledWith('/\\p{RGI_Emoji}/v', expect.any(SyntaxError));
	});
});

describe('Unicode properties in each mode', () => {
	const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ns-unicode-properties-')));
	afterAll(() => fs.rmSync(root, { recursive: true, force: true }));
	const files: Record<string, string> = {
		'package.json': '{"name":"app","private":true}',
		'src/entry.ts': "import dep from 'cjs-dep';\nconst letters: RegExp = /^\\p{Lu}$/u;\nexport { dep, letters };\n",
		'node_modules/cjs-dep/package.json': '{"name":"cjs-dep","version":"1.0.0","main":"index.js"}',
		'node_modules/cjs-dep/index.js': 'module.exports = /^\\p{Lu}$/u;\n',
	};
	for (const [name, content] of Object.entries(files)) {
		fs.mkdirSync(path.dirname(path.join(root, name)), { recursive: true });
		fs.writeFileSync(path.join(root, name), content);
	}

	it('release build: app code and dependencies', async () => {
		const result: any = await build({
			root,
			configFile: false,
			logLevel: 'silent',
			plugins: [nativescriptBuiltinModules(), unicodePropertiesPlugin()],
			build: { write: false, rolldownOptions: { input: path.join(root, 'src/entry.ts'), preserveEntrySignatures: 'strict' } },
		});
		const code = (Array.isArray(result) ? result[0] : result).output[0].code as string;
		expect(code).not.toMatch(/\\p\{/i);
		expect(code.match(/\^\[\\x41-\\x5a/g)).toHaveLength(2);
	});

	it('dev server: served modules and pre-bundles', async () => {
		const server = await createServer({
			root,
			configFile: false,
			logLevel: 'silent',
			appType: 'custom',
			plugins: [nativescriptBuiltinModules(), unicodePropertiesPlugin()],
			server: { middlewareMode: true, ws: false, watch: null },
			optimizeDeps: { noDiscovery: true, include: ['cjs-dep'], rolldownOptions: { plugins: [unicodePropertiesPlugin() as any] } },
		});
		try {
			const optimizer = server.environments.client.depsOptimizer!;
			await optimizer.init();
			const prebundle = fs.readFileSync(optimizer.metadata.optimized['cjs-dep'].file, 'utf8');
			const served = (await server.environments.client.transformRequest('/src/entry.ts'))!.code;
			for (const code of [prebundle, served]) {
				expect(code).toContain('/^[\\x41-\\x5a');
				expect(code).not.toMatch(/\\p\{/i);
			}
		} finally {
			await server.close();
		}
	});
});

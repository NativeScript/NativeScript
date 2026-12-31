import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterAll, describe, expect, it, vi } from 'vitest';
import { build, mergeConfig, type UserConfig } from 'vite';

const flags = vi.hoisted(() => ({ current: {} as Record<string, boolean> }));
vi.mock('../helpers/cli-flags.js', () => ({ getCliFlags: vi.fn(() => flags.current) }));

const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ns-minify-')));
const source = (tag: string) => `import { Same as Other, helper } from './shared.js';
class Same { tag = '${tag}'; }
function named(longParameter) { return longParameter; }
console.log('${tag}-log');
console.error('${tag}-error');
globalThis.first?.();
globalThis.second?.();
globalThis.names = [Same.name, new Other().constructor.name, named.name, helper.name, named(new Same().tag)];
`;
const files: Record<string, string> = {
	'package.json': '{"name":"app","private":true,"main":"src/main.js"}',
	'node_modules/@nativescript/core/package.json': '{"name":"@nativescript/core","version":"9.0.0"}',
	'src/shared.js': 'export class Same { other = 1; }\nexport function helper() { return new Same(); }\n',
	'src/x.worker.js': source('worker'),
	'src/main.js': `${source('app')}globalThis.start = () => new Worker(new URL('./x.worker.js', import.meta.url));\n`,
};
for (const [name, content] of Object.entries(files)) {
	fs.mkdirSync(path.dirname(path.join(root, name)), { recursive: true });
	fs.writeFileSync(path.join(root, name), content);
}

afterAll(() => {
	vi.restoreAllMocks();
	fs.rmSync(root, { recursive: true, force: true });
});

async function buildApp({ platform = 'ios', mode = 'production', user = {} }: { platform?: string; mode?: string; user?: UserConfig } = {}) {
	flags.current = { [platform]: true };
	vi.spyOn(process, 'cwd').mockReturnValue(root);
	const { baseConfig } = await import('./base.js');
	const { build: buildOptions, worker, plugins } = baseConfig({ mode, flavor: 'typescript' });
	const config = mergeConfig(
		{
			root,
			mode,
			configFile: false,
			logLevel: 'silent',
			worker,
			plugins: (plugins as any[]).flat(Infinity).filter((plugin) => plugin?.name === 'ns-minify-options'),
			build: { ...buildOptions, sourcemap: false, write: false, rolldownOptions: { ...buildOptions!.rolldownOptions, input: path.join(root, 'src/main.js') } },
		},
		user,
	);
	const result: any = await build(config);
	const { output } = Array.isArray(result) ? result[0] : result;
	return { app: output[0].code as string, worker: String(output.find((file: any) => file.fileName.includes('x.worker')).source) };
}

const namesIn = (code: string) => {
	const scope: any = {};
	new Function('globalThis', 'console', code.replaceAll('import.meta.url', '""'))(scope, { log() {}, error() {} });
	return scope.names;
};

const SEQUENCE = /first\?\.\(\),/;

describe('release minification', () => {
	it.each(['ios', 'android'])('removes console calls and keeps names, in the app and workers (%s)', async (platform) => {
		const output = await buildApp({ platform });
		for (const [tag, code] of Object.entries(output)) {
			expect(code, tag).not.toMatch(/console|longParameter/);
			expect(namesIn(code), tag).toEqual(['Same', 'Same', 'named', 'helper', tag]);
			expect(SEQUENCE.test(code), `${tag} joins statements`).toBe(platform !== 'android');
		}
	});

	it('merges the options of the app', async () => {
		const output = { minify: { compress: { dropConsole: false } } };
		const app = await buildApp({ platform: 'android', user: { build: { rolldownOptions: { output } } } });
		expect(app.app).toContain('app-log');
		expect(app.app).not.toMatch(SEQUENCE);
		expect(namesIn(app.app)).toEqual(['Same', 'Same', 'named', 'helper', 'app']);
		expect(app.worker).not.toContain('worker-log');

		const worker = await buildApp({ user: { worker: { rolldownOptions: { output } } } });
		expect(worker.worker).toContain('worker-log');
		expect(worker.app).not.toContain('app-log');
	});

	it('lets the app give up names', async () => {
		const output = { keepNames: false, minify: { compress: { keepNames: { function: false, class: false } }, mangle: { keepNames: false } } };
		const { app } = await buildApp({ user: { build: { rolldownOptions: { output } } } });
		expect(namesIn(app)).not.toContain('named');
	});

	it.each(['ios', 'android'])('stays off with build.minify: false (%s)', async (platform) => {
		const output = await buildApp({ platform, user: { build: { minify: false } } });
		for (const [tag, code] of Object.entries(output)) {
			expect(code, tag).toContain(`console.log("${tag}-log")`);
			expect(code, tag).toContain('longParameter');
		}
	});

	it('keeps console calls in a development build that is minified', async () => {
		const output = await buildApp({ mode: 'development', user: { build: { minify: true } } });
		expect(output.app).toContain('app-log');
		expect(output.worker).toContain('worker-log');
		expect(output.app).not.toContain('longParameter');
	});
});

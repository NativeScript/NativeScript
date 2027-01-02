import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterAll, beforeAll, expect, it, vi } from 'vitest';
import { build, mergeConfig, type Rolldown } from 'vite';

vi.mock('../helpers/cli-flags.js', () => ({ getCliFlags: () => ({ android: true }), resolvePlatform: () => 'android' }));

const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ns-dev-chunk-names-')));
const core = 'node_modules/@nativescript/core';
const write = (files: Record<string, string>) => {
	for (const [name, content] of Object.entries(files)) {
		fs.mkdirSync(path.dirname(path.join(root, name)), { recursive: true });
		fs.writeFileSync(path.join(root, name), content);
	}
};
const edit = (version: number) =>
	write({
		'src/main.ts': `console.log(${version}, new Worker(new URL('./a/index.worker.ts', import.meta.url)), new Worker(new URL('./b/index.worker.ts', import.meta.url)));\nimport('./a/page');\nimport('./b/page');\n`,
		'src/a/page.ts': `console.log('a', ${version});\n`,
		'src/b/page.ts': `console.log('b', ${version});\n`,
		'src/a/index.worker.ts': `postMessage('a${version}');\n`,
		'src/b/index.worker.ts': `postMessage('b${version}');\n`,
	});

async function buildFileNames(mode: string): Promise<string[]> {
	const { baseConfig } = await import('./base.js');
	const config = mergeConfig(baseConfig({ mode, flavor: 'vue', dependencyConfigs: false }), { root, mode, configFile: false, logLevel: 'silent', build: { write: false, minify: false } });
	// The CLI plugin and vitest's workers would both use the process's IPC channel.
	config.plugins = config.plugins.filter((plugin: any) => plugin?.name !== 'nativescript-cli-integration');
	const { output } = (await build(config)) as Rolldown.RolldownOutput;
	return output.map((file) => file.fileName).filter((name) => name.endsWith('.mjs'));
}

beforeAll(() => {
	write({
		'package.json': '{"name":"app","private":true,"main":"src/main.ts"}',
		[`${core}/package.json`]: '{"name":"@nativescript/core","version":"9.0.0"}',
		[`${core}/xhr/index.js`]: 'export {};\n',
		[`${core}/globals/index.js`]: 'globalThis.core = 1;\n',
		[`${core}/bundle-entry-points.js`]: 'globalThis.entryPoints = 1;\n',
		[`${core}/inspector_modules.js`]: "import './globals/index';\n",
		[`${core}/ui/frame/activity.android.js`]: "Activity.extend('com.tns.NativeScriptActivity', {});\n",
		[`${core}/ui/styling/style-scope.js`]: 'export function addTaggedAdditionalCSS() {}\n',
	});
	vi.spyOn(process, 'cwd').mockReturnValue(root);
});

afterAll(() => {
	vi.restoreAllMocks();
	fs.rmSync(root, { recursive: true, force: true });
});

it('keeps the chunk names of a development build across edits, and tells same-named files apart', async () => {
	edit(1);
	const first = await buildFileNames('development');
	edit(2);
	const second = await buildFileNames('development');
	const chunks = (names: string[]) => names.filter((name) => !name.includes('worker')).sort();
	expect(chunks(first)).toEqual(expect.arrayContaining(['bundle.mjs', 'page.mjs', 'page2.mjs']));
	expect(chunks(second)).toEqual(chunks(first));
	// Each worker is a build of its own, so nothing else tells these two apart.
	expect(new Set([...first, ...second].filter((name) => name.includes('worker'))).size).toBe(4);
});

it('hashes the chunk names of a release build', async () => {
	expect((await buildFileNames('production')).filter((name) => name.startsWith('page'))).toEqual([expect.stringMatching(/^page-[\w-]+\.mjs$/), expect.stringMatching(/^page-[\w-]+\.mjs$/)]);
});

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { build, mergeConfig, type Rolldown, type UserConfig } from 'vite';
import { INSPECTOR_STUB } from '../helpers/inspector-entry.js';

const flags = vi.hoisted((): Record<string, unknown> => ({ ios: true }));
vi.mock('../helpers/cli-flags.js', () => ({ getCliFlags: () => flags, resolvePlatform: () => 'ios' }));

const INSPECTOR_ENTRY = 'tns_modules/inspector_modules.mjs';
const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ns-inspector-entry-')));
const core = 'node_modules/@nativescript/core';
const logs = (name: string) => `log.push('${name}');\n`;
const files: Record<string, string> = {
	'package.json': '{"name":"app","private":true,"main":"src/main.ts"}',
	[`${core}/package.json`]: '{"name":"@nativescript/core","version":"9.0.0"}',
	[`${core}/xhr/index.js`]: 'export {};\n',
	[`${core}/globals/index.js`]: logs('globals'),
	[`${core}/bundle-entry-points.js`]: logs('bundle-entry-points'),
	[`${core}/view.js`]: `${logs('view')}export const views = [];\n`,
	[`${core}/inspector_modules.js`]: `import './globals/index';\nimport { views } from './view';\n${logs('inspector')}globalThis.inspectedViews = views;\n`,
	[`${core}/ui/styling/style-scope.js`]: 'export function addTaggedAdditionalCSS() {}\n',
	'src/polyfills.ts': logs('polyfills'),
	'src/main.ts': `import { views } from '@nativescript/core/view';\n${logs('main')}(globalThis as any).appViews = views;\nimport('./lazy');\n`,
	'src/lazy.ts': `import '@nativescript/core/view';\n${logs('lazy')}`,
};

let builds = 0;

async function buildApp(mode: string, user: UserConfig = {}) {
	const { baseConfig } = await import('./base.js');
	const outDir = path.join(root, `dist-${builds++}`);
	const config = mergeConfig(mergeConfig(baseConfig({ mode, flavor: 'vue', dependencyConfigs: false }), { root, mode, configFile: false, logLevel: 'silent', build: { outDir, minify: false } }), user);
	// The CLI plugin and vitest's workers would both use the process's IPC channel.
	config.plugins = config.plugins.filter((plugin: any) => plugin?.name !== 'nativescript-cli-integration');
	const { output } = (await build(config)) as Rolldown.RolldownOutput;
	return { output, outDir, file: (name: string) => output.find((file) => file.fileName === name) };
}

/** Runs the output files in order, as the runtime does: what their modules log, and whether the inspector has the app's views. */
function run(outDir: string, ...fileNames: string[]): { log: string[]; sharesCore: boolean } {
	const urls = fileNames.map((fileName) => pathToFileURL(path.join(outDir, fileName)).href);
	const script = `
		globalThis.log = [];
		for (const url of ${JSON.stringify(urls)}) await import(url);
		await new Promise((resolve) => setTimeout(resolve, 20));
		console.log(JSON.stringify({ log, sharesCore: globalThis.appViews === globalThis.inspectedViews }));`;
	return JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', script], { encoding: 'utf8' }));
}

const BOOT_LOG = ['globals', 'bundle-entry-points', 'polyfills', 'view', 'main', 'lazy'];

beforeAll(() => {
	for (const [name, content] of Object.entries(files)) {
		fs.mkdirSync(path.dirname(path.join(root, name)), { recursive: true });
		fs.writeFileSync(path.join(root, name), content);
	}
	vi.spyOn(process, 'cwd').mockReturnValue(root);
});

afterAll(() => {
	vi.restoreAllMocks();
	fs.rmSync(root, { recursive: true, force: true });
});

const output = (options: object): UserConfig => ({ build: { rolldownOptions: { output: options as any } } });

describe('inspector modules in a development build', () => {
	it.each([
		['by default', {}],
		['with a chunk group that mixes app and core code', output({ codeSplitting: { groups: [{ name: 'common', test: /src|core/ }] } })],
	])('are an entry the app does not load, and run without running the app: %s', async (_name, user) => {
		const { outDir, file } = await buildApp('development', user);
		expect(file(INSPECTOR_ENTRY)).toMatchObject({ type: 'chunk', isEntry: true });
		expect(run(outDir, 'bundle.mjs').log).toEqual(BOOT_LOG);
		expect(run(outDir, INSPECTOR_ENTRY).log).toEqual(['globals', 'view', 'inspector']);
		expect(run(outDir, INSPECTOR_ENTRY, 'bundle.mjs')).toEqual({ log: ['globals', 'view', 'inspector', 'bundle-entry-points', 'polyfills', 'main', 'lazy'], sharesCore: true });
	});

	it('stay in a bundle that is one file, and run only when the runtime loads the entry', async () => {
		const { output: emitted, outDir, file } = await buildApp('development', output({ codeSplitting: false }));
		expect(emitted.filter((item) => item.type === 'chunk').map((item) => item.fileName)).toEqual(['bundle.mjs']);
		expect(file(INSPECTOR_ENTRY)).toMatchObject({ type: 'asset' });
		expect(run(outDir, 'bundle.mjs').log).toEqual(BOOT_LOG);
		const debugged = run(outDir, INSPECTOR_ENTRY, 'bundle.mjs');
		expect(debugged.log).toContain('inspector');
		expect(debugged.sharesCore).toBe(true);
	});

	it("are loaded by the offline fallback build's bundle when the dev session's stub ran", async () => {
		vi.stubEnv('NS_VITE_OFFLINE_FALLBACK_BUILD', '1');
		try {
			const { file } = await buildApp('development');
			expect(file(INSPECTOR_ENTRY)).toBeUndefined();
		} finally {
			vi.unstubAllEnvs();
		}
		// Its output directory is fixed.
		const outDir = path.join(root, '.ns-vite-build');
		fs.writeFileSync(path.join(outDir, 'stub.mjs'), INSPECTOR_STUB);
		expect(run(outDir, 'bundle.mjs').log).toEqual(BOOT_LOG);
		const debugged = run(outDir, 'stub.mjs', 'bundle.mjs');
		expect(debugged.log).toContain('inspector');
		expect(debugged.sharesCore).toBe(true);
	});
});

it('leaves the inspector modules out of release builds', async () => {
	const { output: emitted } = await buildApp('production');
	expect(emitted.filter((item) => item.type === 'chunk').some((chunk) => chunk.moduleIds.some((id) => id.includes('inspector_modules')))).toBe(false);
	expect(emitted.some((item) => item.fileName === INSPECTOR_ENTRY)).toBe(false);
});

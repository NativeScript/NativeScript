import { beforeEach, describe, expect, it, vi } from 'vitest';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { mergeConfig } from 'vite';

const root = mkdtempSync(path.join(tmpdir(), 'ns-ext-cfg-'));
function fixture(name: string, source: string): string {
	const dir = path.join(root, name);
	mkdirSync(dir, { recursive: true });
	writeFileSync(path.join(dir, 'nativescript.vite.mjs'), source);
	return dir;
}

const esmDir = fixture(
	'esm-dep',
	`export default () => {
	globalThis.__nsExternalConfigCalls = (globalThis.__nsExternalConfigCalls ?? 0) + 1;
	return {
		define: { __EXTERNAL__: '"dep"' },
		build: { sourcemap: 'hidden' },
		plugins: [{ name: 'fixture-external-plugin' }],
	};
};
`,
);
const tlaDir = fixture('tla-dep', `await Promise.resolve();\nexport default () => ({});\n`);
const throwingDir = fixture('throwing-dep', `export default () => {\n\tthrow new Error('broken');\n};\n`);

const dependencies = vi.hoisted(() => ({ list: [] as Array<[string, string]> }));
vi.mock('./utils.js', () => ({
	getAllDependencies: () => dependencies.list.map(([name]) => name),
	getDependencyPath: (name: string) => dependencies.list.find(([dep]) => dep === name)?.[1],
}));

const globals = globalThis as { __nsExternalConfigCalls?: number };

async function load() {
	vi.resetModules();
	return import('./external-configs.js');
}

describe('external configs', () => {
	beforeEach(() => {
		globals.__nsExternalConfigCalls = 0;
	});

	it('loads an ES module config synchronously, once per process', async () => {
		dependencies.list = [['esm-dep', esmDir]];
		const { loadExternalConfigs } = await load();
		const configs = loadExternalConfigs();
		expect(configs).toHaveLength(1);
		expect(configs[0].define).toEqual({ __EXTERNAL__: '"dep"' });
		expect(loadExternalConfigs()).toBe(configs);
		expect(globals.__nsExternalConfigCalls).toBe(1);
	});

	it('merges the configs over the base config, apart from their plugins, and the app config over both', async () => {
		dependencies.list = [['esm-dep', esmDir]];
		const { externalConfigPlugins, loadExternalConfigs, mergeExternalConfigs } = await load();
		const configs = loadExternalConfigs();
		const merged = mergeExternalConfigs({ build: { sourcemap: true, target: 'esnext' }, plugins: [{ name: 'base' }] }, configs);
		expect(merged.build).toEqual({ sourcemap: 'hidden', target: 'esnext' });
		expect(merged.plugins).toEqual([{ name: 'base' }]);
		expect(externalConfigPlugins(configs)).toEqual([{ name: 'fixture-external-plugin' }]);
		expect(mergeConfig(merged, { build: { sourcemap: true } }).build?.sourcemap).toBe(true);
	});

	it('skips a config that throws, with a warning, and applies the others', async () => {
		dependencies.list = [
			['throwing-dep', throwingDir],
			['esm-dep', esmDir],
		];
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
		const { loadExternalConfigs } = await load();
		expect(loadExternalConfigs().map((config) => config.define)).toEqual([{ __EXTERNAL__: '"dep"' }]);
		expect(warn).toHaveBeenCalledWith(expect.stringContaining(path.join(throwingDir, 'nativescript.vite.mjs')));
		warn.mockRestore();
	});

	it('names the dependency whose config uses a top-level await', async () => {
		dependencies.list = [['tla-dep', tlaDir]];
		const { loadExternalConfigs } = await load();
		expect(() => loadExternalConfigs()).toThrow(/tla-dep.*top-level await/);
	});
});

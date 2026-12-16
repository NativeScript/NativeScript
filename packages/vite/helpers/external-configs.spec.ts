import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import type { UserConfig } from 'vite';

const root = mkdtempSync(path.join(tmpdir(), 'ns-ext-cfg-'));
function fixture(name: string, source: string): string {
	const dir = path.join(root, name);
	mkdirSync(dir, { recursive: true });
	writeFileSync(path.join(dir, 'nativescript.vite.mjs'), source);
	return dir;
}

const objectDir = fixture('object-dep', `export default { define: { __OBJECT__: '"object"' }, build: { sourcemap: 'hidden' } };\n`);
const legacyDir = fixture(
	'legacy-dep',
	`export default () => {
	globalThis.__nsExternalConfigCalls = (globalThis.__nsExternalConfigCalls ?? 0) + 1;
	return { define: { __LEGACY__: '"legacy"' }, plugins: [{ name: 'legacy-plugin' }] };
};
`,
);
const chainDir = fixture(
	'chain-dep',
	`export default (config, context) => {
	globalThis.__nsChainContext = context;
	globalThis.__nsChainSawDefine = { ...config.define };
	config.resolve.conditions = config.resolve.conditions.filter((condition) => condition !== 'browser');
	config.build.rolldownOptions.output = { entryFileNames: 'bundle.mjs' };
};
`,
);
const throwingDir = fixture('throwing-dep', `export default () => {\n\tthrow new Error('broken');\n};\n`);
const tlaDir = fixture('tla-dep', `await Promise.resolve();\nexport default () => ({});\n`);

const dependencies = vi.hoisted(() => ({ list: [] as Array<[string, string]> }));
vi.mock('./utils.js', () => ({
	getAllDependencies: () => dependencies.list.map(([name]) => name),
	getDependencyPath: (name: string) => dependencies.list.find(([dep]) => dep === name)?.[1],
}));
vi.mock('./cli-flags.js', () => ({
	getCliFlags: () => ({ android: true, hmr: true }),
	resolvePlatform: () => 'android',
}));

const globals = globalThis as { __nsExternalConfigCalls?: number; __nsChainContext?: unknown; __nsChainSawDefine?: unknown };

async function load() {
	vi.resetModules();
	return import('./external-configs.js');
}

const flavorConfig = (): UserConfig => ({
	define: { __BASE__: 'true' },
	resolve: { conditions: ['browser', 'module'] },
	build: { sourcemap: true, rolldownOptions: { output: { entryFileNames: 'bundle.mjs', chunkFileNames: 'chunk.mjs' } } },
	plugins: [{ name: 'flavor-plugin' }],
});

describe('dependency configs', () => {
	beforeEach(() => {
		globals.__nsExternalConfigCalls = 0;
	});

	afterEach(() => {
		vi.restoreAllMocks();
	});

	it('merges a config object, and what a function returns, in dependency order', async () => {
		dependencies.list = [
			['object-dep', objectDir],
			['legacy-dep', legacyDir],
		];
		const { applyDependencyConfigs } = await load();
		const config = applyDependencyConfigs(flavorConfig(), { mode: 'development', flavor: 'typescript' });
		expect(config.define).toEqual({ __BASE__: 'true', __OBJECT__: '"object"', __LEGACY__: '"legacy"' });
		expect(config.build?.sourcemap).toBe('hidden');
		expect((config.plugins as any[]).map((plugin) => plugin.name).filter((name) => name !== 'ns-dependency-configs-applied')).toEqual(['flavor-plugin', 'legacy-plugin']);
	});

	it("gives a function the flavor's config, with what earlier dependencies applied, to change in place", async () => {
		dependencies.list = [
			['object-dep', objectDir],
			['chain-dep', chainDir],
		];
		const { applyDependencyConfigs } = await load();
		const config = applyDependencyConfigs(flavorConfig(), { mode: 'development', flavor: 'typescript' });
		expect(globals.__nsChainSawDefine).toEqual({ __BASE__: 'true', __OBJECT__: '"object"' });
		expect(globals.__nsChainContext).toEqual({ mode: 'development', platform: 'android', hmr: true, flavor: 'typescript' });
		expect(config.resolve?.conditions).toEqual(['module']);
		expect(config.build?.rolldownOptions?.output).toEqual({ entryFileNames: 'bundle.mjs' });
	});

	it('loads each file once per process, and runs its function on every flavor config', async () => {
		dependencies.list = [['legacy-dep', legacyDir]];
		const { applyDependencyConfigs, loadExternalConfigs } = await load();
		const [loaded] = loadExternalConfigs();
		expect(loadExternalConfigs()[0]).toBe(loaded);
		applyDependencyConfigs(flavorConfig(), { mode: 'production', flavor: 'typescript' });
		applyDependencyConfigs(flavorConfig(), { mode: 'production', flavor: 'typescript' });
		expect(globals.__nsExternalConfigCalls).toBe(2);
	});

	it('keeps changes made to one config out of other configs built from the same objects', async () => {
		dependencies.list = [['chain-dep', chainDir]];
		const { applyDependencyConfigs } = await load();
		const base = flavorConfig();
		const first = applyDependencyConfigs({ ...base, define: { __FIRST__: 'true' } }, { mode: 'development', flavor: 'typescript' });
		const second = applyDependencyConfigs({ ...base, define: { __SECOND__: 'true' } }, { mode: 'development', flavor: 'typescript' });
		expect(first.resolve?.conditions).toEqual(['module']);
		expect(base.resolve?.conditions).toEqual(['browser', 'module']);
		expect(base.build?.rolldownOptions?.output).toEqual({ entryFileNames: 'bundle.mjs', chunkFileNames: 'chunk.mjs' });
		second.resolve!.conditions!.push('second');
		expect(first.resolve?.conditions).toEqual(['module']);
		expect((first.plugins as any[])[0]).toBe((base.plugins as any[])[0]);
	});

	it("keeps an app's changes out of a dependency's exported config", async () => {
		dependencies.list = [['object-dep', objectDir]];
		const { applyDependencyConfigs } = await load();
		const config = applyDependencyConfigs({ plugins: [] }, { mode: 'development', flavor: 'typescript' });
		config.build!.sourcemap = true;
		expect(applyDependencyConfigs({ plugins: [] }, { mode: 'development', flavor: 'typescript' }).build?.sourcemap).toBe('hidden');
	});

	it('skips a config that throws, with a warning, and applies the others', async () => {
		dependencies.list = [
			['throwing-dep', throwingDir],
			['object-dep', objectDir],
		];
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
		const { applyDependencyConfigs } = await load();
		expect(applyDependencyConfigs(flavorConfig(), { mode: 'development', flavor: 'typescript' }).define).toEqual({ __BASE__: 'true', __OBJECT__: '"object"' });
		expect(warn).toHaveBeenCalledWith(expect.stringContaining(path.join(throwingDir, 'nativescript.vite.mjs')));
	});

	it('applies only the dependencies dependencyConfigs selects, and loads no other', async () => {
		dependencies.list = [
			['object-dep', objectDir],
			['legacy-dep', legacyDir],
			['tla-dep', tlaDir],
		];
		const { applyDependencyConfigs } = await load();
		const defines = (dependencyConfigs: unknown) => applyDependencyConfigs(flavorConfig(), { mode: 'development', flavor: 'typescript', dependencyConfigs: dependencyConfigs as any }).define;
		expect(defines({ exclude: ['tla-dep', 'legacy-dep'] })).toEqual({ __BASE__: 'true', __OBJECT__: '"object"' });
		expect(defines({ include: ['legacy-dep', 'object-dep'], exclude: ['object-dep'] })).toEqual({ __BASE__: 'true', __LEGACY__: '"legacy"' });
		expect(defines(false)).toEqual({ __BASE__: 'true' });
		expect(globals.__nsExternalConfigCalls).toBe(1);
	});

	it('names the dependency whose config uses a top-level await, and how to leave it out', async () => {
		dependencies.list = [['tla-dep', tlaDir]];
		const { loadExternalConfigs } = await load();
		expect(() => loadExternalConfigs()).toThrow(/tla-dep.*top-level await.*exclude: \['tla-dep'\]/);
	});
});

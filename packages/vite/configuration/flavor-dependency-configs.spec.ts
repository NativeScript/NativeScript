import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { mergeConfig, type UserConfig } from 'vite';

const dependency = vi.hoisted(() => ({ dir: '' }));
dependency.dir = mkdtempSync(path.join(tmpdir(), 'ns-flavor-dep-'));
writeFileSync(
	path.join(dependency.dir, 'nativescript.vite.mjs'),
	`export default (config) => {
	const plugins = config.plugins.flat(Infinity);
	globalThis.__nsDependencySawPlugins = plugins.map((plugin) => plugin?.name);
	config.plugins = plugins.filter((plugin) => plugin?.name !== 'ns-xml-loader-ts');
	return { build: { sourcemap: 'hidden' } };
};
`,
);

vi.mock('../helpers/utils.js', async (importOriginal) => ({
	...(await importOriginal<typeof import('../helpers/utils.js')>()),
	getAllDependencies: () => ['fixture-dep'],
	getDependencyPath: () => dependency.dir,
}));

describe('flavor configs with dependency configs', () => {
	let typescriptConfig: typeof import('./typescript.js').typescriptConfig;
	let baseConfig: typeof import('./base.js').baseConfig;
	let applyDependencyConfigs: typeof import('../helpers/external-configs.js').applyDependencyConfigs;

	beforeAll(async () => {
		vi.spyOn(process, 'cwd').mockReturnValue(path.resolve(import.meta.dirname, '..'));
		({ typescriptConfig } = await import('./typescript.js'));
		({ baseConfig } = await import('./base.js'));
		({ applyDependencyConfigs } = await import('../helpers/external-configs.js'));
	});

	afterAll(() => {
		vi.restoreAllMocks();
	});

	const names = (config: UserConfig) => (config.plugins as any[]).flat(Infinity).map((plugin) => plugin?.name);

	it("apply them last, over the flavor's own plugins, and return the result for the app config to change", () => {
		const config = typescriptConfig({ mode: 'production' });
		expect((globalThis as any).__nsDependencySawPlugins).toContain('ns-xml-loader-ts');
		expect(names(config)).not.toContain('ns-xml-loader-ts');
		expect(config.build?.sourcemap).toBe('hidden');
		expect(mergeConfig(config, { build: { sourcemap: true } }).build?.sourcemap).toBe(true);
	});

	it("are applied by baseConfig for a flavor that doesn't apply them last, without the flavor's own config", () => {
		const config = mergeConfig(baseConfig({ mode: 'production', flavor: 'typescript' }), { plugins: [{ name: 'ns-xml-loader-ts' }] });
		expect((globalThis as any).__nsDependencySawPlugins).not.toContain('ns-xml-loader-ts');
		expect(config.build?.sourcemap).toBe('hidden');
	});

	it('are applied once, when a flavor applies them again without telling baseConfig', () => {
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
		const flavor = mergeConfig(baseConfig({ mode: 'production', flavor: 'typescript' }), { plugins: [{ name: 'ns-xml-loader-ts' }] });
		(globalThis as any).__nsDependencySawPlugins = undefined;
		expect(applyDependencyConfigs(flavor, { mode: 'production', flavor: 'typescript' })).toBe(flavor);
		expect((globalThis as any).__nsDependencySawPlugins).toBeUndefined();
		expect(warn).toHaveBeenCalledWith(expect.stringContaining("dependencyConfigs: 'last'"));
		warn.mockRestore();
	});

	it("are left to a flavor built on another flavor, given 'last', to apply after its own config", () => {
		(globalThis as any).__nsDependencySawPlugins = undefined;
		const inner = typescriptConfig({ mode: 'production' }, { baseConfig: { dependencyConfigs: 'last' } });
		expect((globalThis as any).__nsDependencySawPlugins).toBeUndefined();
		const config = applyDependencyConfigs(mergeConfig(inner, { plugins: [{ name: 'wrapper-plugin' }] }), { mode: 'production', flavor: 'wrapper' });
		expect((globalThis as any).__nsDependencySawPlugins).toEqual(expect.arrayContaining(['ns-xml-loader-ts', 'wrapper-plugin']));
		expect(config.build?.sourcemap).toBe('hidden');
	});

	it('are applied to each config a flavor config builds, which the app can change separately', () => {
		const first = typescriptConfig({ mode: 'production' });
		const second = typescriptConfig({ mode: 'production' });
		expect(second.build?.sourcemap).toBe('hidden');
		second.build!.sourcemap = false;
		second.resolve!.conditions!.push('second-only');
		expect(first.build?.sourcemap).toBe('hidden');
		expect(first.resolve?.conditions).not.toContain('second-only');
		expect(mergeConfig({ define: { __APP__: 'true' } }, first).build?.sourcemap).toBe('hidden');
	});
});

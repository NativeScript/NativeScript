import path from 'node:path';
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest';

describe('baseConfig in the offline fallback build', () => {
	let baseConfig: typeof import('./base.js').baseConfig;

	beforeAll(async () => {
		// The project root is cwd: an app with a fonts directory to copy.
		vi.spyOn(process, 'cwd').mockReturnValue(path.resolve(import.meta.dirname, '../../../apps/toolbox'));
		({ baseConfig } = await import('./base.js'));
	});

	afterAll(() => {
		vi.restoreAllMocks();
	});

	afterEach(() => {
		delete process.env.NS_VITE_OFFLINE_FALLBACK_BUILD;
	});

	const pluginNames = (config: any) => (config.plugins as any[]).flat(Infinity).map((plugin) => plugin?.name);

	const plugin = (config: any, name: string) => (config.plugins as any[]).flat(Infinity).find((candidate) => candidate?.name === name);
	const emitsPackageJson = (config: any) => {
		const emitFile = vi.fn();
		plugin(config, 'nsvite-nsconfig-as-json').generateBundle.call({ emitFile }, {}, {});
		return emitFile.mock.calls.some(([file]) => file.fileName === 'package.json');
	};

	it('pins its output directory over the app config, keeps it between rebuilds, and copies no assets', async () => {
		const build = baseConfig({ mode: 'development', flavor: 'typescript' });
		expect(plugin(build, 'ns-offline-fallback-build-output')).toBeUndefined();
		expect(pluginNames(build).filter((name) => name?.startsWith('vite-plugin-static-copy'))).not.toEqual([]);
		expect(emitsPackageJson(build)).toBe(true);
		process.env.NS_VITE_OFFLINE_FALLBACK_BUILD = '1';
		const config = baseConfig({ mode: 'development', flavor: 'typescript' });
		const output = plugin(config, 'ns-offline-fallback-build-output');
		expect(output.enforce).toBe('post');
		expect(output.config()).toEqual({ build: { outDir: config.build?.outDir, emptyOutDir: false } });
		// The dev server copies them, into the app root; the app's own copies are dropped the same way.
		await plugin(config, 'ns-skip-static-copy').config(config);
		expect(Object.keys(plugin(config, 'vite-plugin-static-copy:build'))).toEqual(['name']);
		// The dev server writes the directory's package.json.
		expect(emitsPackageJson(config)).toBe(false);
	});

	it('adds the dev server options plugin when given one of its options', () => {
		expect(plugin(baseConfig({ mode: 'development', flavor: 'typescript', warmupAfterLaunch: ['src/lazy.ts'] }), 'ns-dev-server-options').api.options.warmupAfterLaunch).toEqual(['src/lazy.ts']);
		expect(pluginNames(baseConfig({ mode: 'development', flavor: 'typescript', offlineFallback: 'build' }))).toContain('ns-dev-server-options');
		expect(pluginNames(baseConfig({ mode: 'development', flavor: 'typescript' }))).not.toContain('ns-dev-server-options');
	});
});

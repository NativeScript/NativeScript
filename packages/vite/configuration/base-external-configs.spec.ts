import path from 'node:path';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { mergeConfig } from 'vite';

vi.mock('../helpers/external-configs.js', async (importOriginal) => ({
	...(await importOriginal<typeof import('../helpers/external-configs.js')>()),
	loadExternalConfigs: () => [{ define: { __DEP__: '"dep"' }, build: { sourcemap: 'hidden' }, plugins: [{ name: 'dep-plugin' }] }],
}));

describe('baseConfig with dependency configs', () => {
	let baseConfig: typeof import('./base.js').baseConfig;

	beforeAll(async () => {
		vi.spyOn(process, 'cwd').mockReturnValue(path.resolve(import.meta.dirname, '..'));
		({ baseConfig } = await import('./base.js'));
	});

	afterAll(() => {
		vi.restoreAllMocks();
	});

	const names = (config: any) => (config.plugins as any[]).flat(Infinity).map((plugin) => plugin?.name);

	it('returns them merged, their plugins after the builtin modules, for the app config to change', () => {
		const config = baseConfig({ mode: 'production', flavor: 'typescript' });
		expect(config.define?.__DEP__).toBe('"dep"');
		expect(config.build?.sourcemap).toBe('hidden');
		expect(names(config).indexOf('dep-plugin')).toBe(names(config).indexOf('ns-builtin-modules') + 1);

		const app = mergeConfig(config, { build: { sourcemap: true } });
		expect(app.build?.sourcemap).toBe(true);
	});
});

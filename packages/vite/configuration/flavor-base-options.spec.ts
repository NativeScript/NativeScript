import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('./base.js', () => ({ baseConfig: vi.fn(() => ({})) }));
vi.mock('../helpers/external-configs.js', () => ({ applyDependencyConfigs: (config: unknown) => config }));
vi.mock('../helpers/typescript-check.js', () => ({ getTypeCheckPlugins: vi.fn(() => []) }));

import { baseConfig } from './base.js';
import { javascriptConfig } from './javascript.js';
import { typescriptConfig } from './typescript.js';

describe('flavor configs', () => {
	beforeEach(() => {
		vi.mocked(baseConfig).mockClear();
	});

	it.each([
		['javascript', javascriptConfig],
		['typescript', typescriptConfig],
	] as const)('%s passes its baseConfig option on to baseConfig, applying the dependency configs itself', (flavor, config) => {
		config({ mode: 'development' }, { baseConfig: { offlineFallback: 'build', dependencyConfigs: { exclude: ['some-plugin'] } } });
		expect(baseConfig).toHaveBeenCalledWith({ mode: 'development', flavor, offlineFallback: 'build', dependencyConfigs: 'last' });
	});
});

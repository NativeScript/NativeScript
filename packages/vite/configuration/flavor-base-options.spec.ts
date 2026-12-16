import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('./base.js', () => ({ baseConfig: vi.fn(() => ({})) }));
vi.mock('../helpers/external-configs.js', () => ({ applyDependencyConfigs: (config: unknown) => config }));
vi.mock('../helpers/typescript-check.js', () => ({ getTypeCheckPlugins: vi.fn(() => []) }));

import { baseConfig } from './base.js';
import { javascriptConfig } from './javascript.js';
import { reactConfig } from './react.js';
import { solidConfig } from './solid.js';
import { svelteConfig } from './svelte.js';
import { typescriptConfig } from './typescript.js';
import { vueConfig } from './vue.js';

describe('flavor configs', () => {
	beforeEach(() => {
		vi.mocked(baseConfig).mockClear();
	});

	it.each([
		['javascript', javascriptConfig],
		['react', reactConfig],
		['solid', solidConfig],
		['svelte', svelteConfig],
		['typescript', typescriptConfig],
		['vue', vueConfig],
	] as const)('%s passes the app options on to baseConfig, applying the dependency configs itself', (flavor, config) => {
		config({ mode: 'development' }, { offlineFallback: 'build', dependencyConfigs: { exclude: ['some-plugin'] } });
		expect(baseConfig).toHaveBeenCalledWith(expect.objectContaining({ mode: 'development', flavor, offlineFallback: 'build', dependencyConfigs: 'last' }));
	});
});

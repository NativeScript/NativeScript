import solid from '@solidjs/vite-plugin';
import alias from '@rollup/plugin-alias';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { mergeConfig, type UserConfig } from 'vite';
import { baseConfig } from './base.js';
import { applyDependencyConfigs, type DependencyConfigsOptions } from '../helpers/external-configs.js';
import { getTypeCheckPlugins, type TypeCheckControlOptions } from '../helpers/typescript-check.js';
import { rendererWrapperPlugin } from '../hmr/frameworks/dominative/server/renderer-wrapper.js';
import { devServerOptionPlugins, type NativeScriptDevServerOptions } from '../helpers/dev-server-options.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Built-in JSX runtime shim — maps automatic JSX transform's jsx() to
// Solid's createComponent() without pulling in the web renderer.
const jsxRuntimeShimPath = resolve(dirname(__dirname), 'shims', 'solid-jsx-runtime.js');

const exactAlias = (spec: string, replacement: string) => ({ find: new RegExp(`^${spec.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}$`), replacement });

// Anchored: other subpaths (e.g. `solid-js/internal`) must fall through to the
// package's exports map.
const solidAliasEntries = [exactAlias('solid-js/jsx-runtime', jsxRuntimeShimPath), exactAlias('solid-js/jsx-dev-runtime', jsxRuntimeShimPath)];

const buildSolidPlugins = (prod: boolean) => [
	{
		...alias({ entries: solidAliasEntries }),
		enforce: 'pre',
	},
	rendererWrapperPlugin('@nativescript-community/solid-js', '@nativescript/vite/hmr/frameworks/solid/client/renderer.js'),
	solid({
		dev: !prod,
		// Component refresh off: edits go through the NativeScript entry reboot.
		refresh: false,
		solid: {
			generate: 'universal',
			hydratable: false,
			moduleName: '@nativescript-community/solid-js',
		},
	}),
];

export const solidConfig = ({ mode }, options: TypeCheckControlOptions & DependencyConfigsOptions & NativeScriptDevServerOptions = {}): UserConfig => {
	const prod = mode !== 'development';
	const config = mergeConfig(baseConfig({ mode, flavor: 'solid', dependencyConfigs: 'last' }), {
		plugins: [...getTypeCheckPlugins('solid', options.typeCheck), ...buildSolidPlugins(prod), ...devServerOptionPlugins(options)],
	});
	return applyDependencyConfigs(config, { mode, flavor: 'solid', dependencyConfigs: options.dependencyConfigs });
};

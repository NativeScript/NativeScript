import path from 'path';
import fs from 'fs';

import {
	findWorkspaceRoot,
	getDirectoriesUp,
	getProjectRootPath,
} from './project';
import { getAllDependencies, getDependencyPath } from './dependencies';
import { clearCurrentPlugin, setCurrentPlugin } from '../index';
import type { DependencyConfigsSetting } from '../index';
import { error, info, warn } from './log';
import * as lib from '../index';

const CONFIG_NAME = 'nativescript.webpack.js';

function getWorkspaceDependencies(): string[] {
	const dependencies = new Set(getAllDependencies());
	const directories = getDirectoriesUp(path.resolve(getProjectRootPath()));

	directories
		.slice(1, directories.indexOf(findWorkspaceRoot()) + 1)
		.map((dir) => path.join(dir, 'package.json'))
		.filter((packageJsonPath) => fs.existsSync(packageJsonPath))
		.forEach((packageJsonPath) => {
			const packageJson = require(packageJsonPath);
			Object.keys({
				...packageJson.dependencies,
				...packageJson.devDependencies,
			}).forEach((dependency) => dependencies.add(dependency));
		});

	return [...dependencies];
}

function getNodeModulesDirs(): string[] {
	return getDirectoriesUp(path.resolve(getProjectRootPath())).map((dir) =>
		path.join(dir, 'node_modules'),
	);
}

function findInstalledPackage(dependency: string): string | null {
	// `getDependencyPath` can't see a package whose `exports` hides `./package.json`
	const nodeModules = getNodeModulesDirs().find((dir) =>
		fs.existsSync(path.join(dir, dependency, 'package.json')),
	);
	// not `realpathSync`: the CLI runs with `--preserve-symlinks`, which lets a
	// linked package find the app's packages
	return nodeModules
		? path.dirname(
				require.resolve(path.join(nodeModules, dependency, 'package.json')),
			)
		: getDependencyPath(dependency);
}

function selectDependencies(
	setting: DependencyConfigsSetting,
): Array<{ dependency: string; packagePath: string }> {
	if (setting === false) {
		return [];
	}

	const {
		include,
		exclude = [],
		scope = 'app',
	} = setting === true
		? ({} as Exclude<DependencyConfigsSetting, boolean>)
		: setting;

	if (include) {
		return [...new Set(include)]
			.filter((dependency) => !exclude.includes(dependency))
			.map((dependency) => {
				const packagePath = findInstalledPackage(dependency);
				if (!packagePath) {
					throw error(
						[
							`useDependencyConfigs() includes "${dependency}", which isn't installed. Looked for it in:`,
							...getNodeModulesDirs().map((dir) => `- ${dir}`),
						].join('\n'),
					);
				}
				if (!fs.existsSync(path.join(packagePath, CONFIG_NAME))) {
					warn(
						`useDependencyConfigs() includes "${dependency}", which has no ${CONFIG_NAME} in ${packagePath}.`,
					);
				}
				return { dependency, packagePath };
			});
	}

	if (scope !== 'app' && scope !== 'workspace') {
		throw error(
			`Unknown useDependencyConfigs() scope ${JSON.stringify(scope)}. Use 'app' or 'workspace'.`,
		);
	}

	return (
		scope === 'workspace' ? getWorkspaceDependencies() : getAllDependencies()
	)
		.filter((dependency) => !exclude.includes(dependency))
		.map((dependency) => ({
			dependency,
			packagePath: findInstalledPackage(dependency),
		}))
		.filter(({ packagePath }) => !!packagePath);
}

/**
 * @internal
 */
export function applyExternalConfigs(setting: DependencyConfigsSetting = true) {
	selectDependencies(setting).forEach(({ dependency, packagePath }) => {
		const configPath = path.join(packagePath, CONFIG_NAME);

		if (fs.existsSync(configPath)) {
			info(`Discovered config: ${configPath}`);
			setCurrentPlugin(dependency);
			try {
				const externalConfig = require(configPath);

				if (typeof externalConfig === 'function') {
					info('Applying external config...');
					externalConfig(lib);
				} else if (externalConfig) {
					info('Merging external config...');
					lib.mergeWebpack(externalConfig);
				} else {
					warn(
						'Unsupported external config. The config must export a function or an object.',
					);
				}
			} catch (err) {
				warn(`
					Unable to apply config: ${configPath}.
					Error is: ${err}
				`);
			}
		}
	});

	clearCurrentPlugin();
}

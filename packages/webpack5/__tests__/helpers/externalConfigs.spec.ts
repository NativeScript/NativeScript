import {
	mkdirSync,
	mkdtempSync,
	realpathSync,
	rmSync,
	symlinkSync,
	writeFileSync,
} from 'fs';
import { tmpdir } from 'os';
import path from 'path';

import type { DependencyConfigsSetting } from '../../src';

const root = realpathSync(mkdtempSync(path.join(tmpdir(), 'ns-ext-cfg-')));
const workspace = path.join(root, 'workspace');
const app = path.join(workspace, 'apps', 'app');
const exportsApp = path.join(workspace, 'apps', 'exports-app');
const standaloneApp = path.join(root, 'standalone');

const applied: string[] = [];
(globalThis as any).__nsAppliedConfigs = applied;

function writePackage(dir: string, packageJson: object) {
	mkdirSync(dir, { recursive: true });
	writeFileSync(path.join(dir, 'package.json'), JSON.stringify(packageJson));
}

function install(
	dir: string,
	name: string,
	{
		config = `module.exports = () => { globalThis.__nsAppliedConfigs.push('${name}'); };`,
		...packageJson
	}: { config?: string; exports?: object } = {},
) {
	const packagePath = path.join(dir, 'node_modules', name);
	writePackage(packagePath, { name, ...packageJson });
	if (config) {
		writeFileSync(path.join(packagePath, 'nativescript.webpack.js'), config);
	}
}

function createFixtures() {
	writePackage(root, { dependencies: { 'outside-dep': '*' } });
	install(root, 'outside-dep');

	writePackage(workspace, {
		workspaces: ['apps/*'],
		dependencies: { 'shared-dep': '*', '@scope/root-dep': '*' },
		devDependencies: { 'root-dev-dep': '*', 'restricted-dep': '*' },
	});
	writePackage(path.dirname(app), { dependencies: { 'middle-dep': '*' } });
	writePackage(app, {
		dependencies: {
			'app-dep': '*',
			'uninstalled-dep': '*',
		},
		devDependencies: { 'shared-dep': '*' },
	});
	writePackage(exportsApp, {
		dependencies: { 'mapped-dep': '*' },
		devDependencies: { 'restricted-dep': '*' },
	});
	[
		'app-dep',
		'shared-dep',
		'@scope/root-dep',
		'root-dev-dep',
		'middle-dep',
		'unlisted-dep',
	].forEach((name) => install(workspace, name));
	install(workspace, 'restricted-dep', { exports: { '.': './index.js' } });
	install(workspace, 'mapped-dep', { exports: { './*': './dist/*' } });
	writePackage(path.join(workspace, 'node_modules', 'mapped-dep', 'dist'), {});
	install(workspace, 'plain-dep', { config: '' });
	install(workspace, 'selecting-dep', {
		config: `module.exports = (webpack) => webpack.useDependencyConfigs(false);`,
	});

	const pnpmStore = path.join(
		workspace,
		'node_modules',
		'.pnpm',
		'pnpm-dep@1.0.0',
	);
	install(pnpmStore, 'pnpm-dep', { exports: { '.': './index.js' } });
	mkdirSync(path.join(app, 'node_modules'));
	symlinkSync(
		path.join(pnpmStore, 'node_modules', 'pnpm-dep'),
		path.join(app, 'node_modules', 'pnpm-dep'),
		'junction',
	);

	writePackage(standaloneApp, { dependencies: { 'standalone-dep': '*' } });
	install(standaloneApp, 'standalone-dep');
}

describe('useDependencyConfigs', () => {
	const originalCwd = process.cwd;
	let webpack: typeof import('../../src');

	function resolveApplied(setting?: DependencyConfigsSetting) {
		applied.length = 0;
		webpack.useConfig(false);
		if (setting !== undefined) {
			webpack.useDependencyConfigs(setting);
		}
		webpack.resolveChainableConfig();
		return [...applied];
	}

	beforeAll(createFixtures);

	beforeEach(() => {
		process.cwd = () => app;
		applied.length = 0;
		jest.resetModules();
		webpack = require('../../src');
		webpack.init({});
	});

	afterEach(() => {
		process.cwd = originalCwd;
	});

	afterAll(() => {
		rmSync(root, { recursive: true, force: true });
		delete (globalThis as any).__nsAppliedConfigs;
	});

	it("applies the app's dependencies by default, and none when false", () => {
		expect(resolveApplied()).toEqual(['app-dep', 'shared-dep']);
		expect(resolveApplied(true)).toEqual(['app-dep', 'shared-dep']);
		expect(resolveApplied({})).toEqual(['app-dep', 'shared-dep']);
		expect(resolveApplied({ scope: 'app' })).toEqual(['app-dep', 'shared-dep']);
		expect(resolveApplied(false)).toEqual([]);
	});

	it("adds each package.json's dependencies up to the workspace root with scope 'workspace'", () => {
		expect(resolveApplied({ scope: 'workspace' })).toEqual([
			'app-dep',
			'shared-dep',
			'middle-dep',
			'@scope/root-dep',
			'root-dev-dep',
			'restricted-dep',
		]);
	});

	it("reads only the app's package.json with scope 'workspace' outside a workspace", () => {
		process.cwd = () => standaloneApp;
		expect(resolveApplied({ scope: 'workspace' })).toEqual(['standalone-dep']);
	});

	it('applies exactly the packages in include, once each, in its order, listed or not', () => {
		expect(
			resolveApplied({
				include: ['unlisted-dep', '@scope/root-dep', 'app-dep', 'unlisted-dep'],
			}),
		).toEqual(['unlisted-dep', '@scope/root-dep', 'app-dep']);
		expect(resolveApplied({ include: [] })).toEqual([]);
	});

	it('ignores scope when include is set', () => {
		const setting = {
			include: ['unlisted-dep'],
			scope: 'workspace' as const,
		};
		// @ts-expect-error the two can't be combined
		expect(resolveApplied(setting)).toEqual(['unlisted-dep']);
	});

	it('leaves out the packages in exclude, in include too', () => {
		expect(resolveApplied({ exclude: ['app-dep'] })).toEqual(['shared-dep']);
		expect(
			resolveApplied({
				scope: 'workspace',
				exclude: ['app-dep', '@scope/root-dep'],
			}),
		).toEqual(['shared-dep', 'middle-dep', 'root-dev-dep', 'restricted-dep']);
		expect(
			resolveApplied({
				include: ['app-dep', 'unlisted-dep', 'not-installed'],
				exclude: ['app-dep', 'not-installed'],
			}),
		).toEqual(['unlisted-dep']);
	});

	it('throws for a package in include that is not installed, naming it and where it was looked for', () => {
		const resolve = () =>
			resolveApplied({ include: ['app-dep', 'not-installed'] });
		expect(resolve).toThrow('"not-installed"');
		[app, path.dirname(app), workspace, root].forEach((dir) => {
			expect(resolve).toThrow(`- ${path.join(dir, 'node_modules')}\n`);
		});
		expect(applied).toEqual([]);
		expect('"not-installed", which isn\'t installed').toHaveBeenWarned();
	});

	it('warns about a package in include without a config', () => {
		expect(resolveApplied({ include: ['plain-dep', 'app-dep'] })).toEqual([
			'app-dep',
		]);
		expect(
			'"plain-dep", which has no nativescript.webpack.js',
		).toHaveBeenWarned();
	});

	it('finds a package in include whose exports hide its package.json, hoisted or linked by pnpm', () => {
		const { getDependencyPath } = webpack.Utils.dependencies;
		expect(getDependencyPath('restricted-dep')).toBeNull();
		expect(getDependencyPath('pnpm-dep')).toBeNull();
		expect(resolveApplied({ include: ['restricted-dep', 'pnpm-dep'] })).toEqual(
			['restricted-dep', 'pnpm-dep'],
		);
	});

	it("finds the app's dependencies whose exports hide their package.json, or map it elsewhere", () => {
		process.cwd = () => exportsApp;
		const { getDependencyPath } = webpack.Utils.dependencies;
		expect(getDependencyPath('mapped-dep')).toBe(
			path.join(workspace, 'node_modules', 'mapped-dep', 'dist'),
		);
		expect(getDependencyPath('restricted-dep')).toBeNull();
		expect(resolveApplied()).toEqual(['mapped-dep', 'restricted-dep']);
		expect(resolveApplied({ include: ['mapped-dep'] })).toEqual(['mapped-dep']);
	});

	it('throws for an unknown scope, listing the valid ones', () => {
		expect(() => resolveApplied({ scope: 'monorepo' as any })).toThrow(
			/"monorepo".*'app' or 'workspace'/,
		);
		expect('"monorepo"').toHaveBeenWarned();
	});

	it('works before or after the other calls', () => {
		const chainFn = jest.fn();

		webpack.useDependencyConfigs(false);
		webpack.useConfig(false);
		webpack.chainWebpack(chainFn);
		webpack.resolveChainableConfig();

		webpack.useConfig(false);
		webpack.chainWebpack(chainFn);
		webpack.useDependencyConfigs(false);
		webpack.resolveChainableConfig();

		expect(chainFn).toHaveBeenCalledTimes(2);
		expect(applied).toEqual([]);
	});

	it('applies to one resolved config only, even when resolving it fails', () => {
		expect(resolveApplied(false)).toEqual([]);
		expect(resolveApplied()).toEqual(['app-dep', 'shared-dep']);

		expect(() => resolveApplied({ include: ['not-installed'] })).toThrow();
		expect('"not-installed"').toHaveBeenWarned();
		expect(resolveApplied()).toEqual(['app-dep', 'shared-dep']);

		resolveApplied({ include: ['selecting-dep'] });
		expect(resolveApplied()).toEqual(['app-dep', 'shared-dep']);
	});
});

describe('findWorkspaceRoot', () => {
	const originalCwd = process.cwd;
	let dir: string;

	beforeEach(() => {
		dir = realpathSync(mkdtempSync(path.join(tmpdir(), 'ns-ws-root-')));
		mkdirSync(path.join(dir, 'apps', 'app'), { recursive: true });
		process.cwd = () => path.join(dir, 'apps', 'app');
	});

	afterEach(() => {
		process.cwd = originalCwd;
		rmSync(dir, { recursive: true, force: true });
	});

	it.each([
		['package.json', '{ "workspaces": ["apps/*"] }', true],
		['package.json', '{}', false],
		['pnpm-workspace.yaml', 'packages:\n  - apps/*\n', true],
		['pnpm-workspace.yaml', 'nodeLinker: hoisted\n', false],
		['nx.json', '{}', true],
		['lerna.json', '{}', true],
		['rush.json', '{}', true],
		['turbo.json', '{}', true],
		['deno.json', '{ "workspace": ["./apps/app"] }', true],
		['deno.json', '{}', false],
	])('%s containing %j: %s', (file, content, isRoot) => {
		writeFileSync(path.join(dir, file), content);
		const { findWorkspaceRoot } = require('../../src/helpers/project');
		expect(findWorkspaceRoot()).toBe(isRoot ? dir : null);
	});
});

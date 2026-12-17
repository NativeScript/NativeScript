import { afterAll, afterEach, describe, expect, it, vi } from 'vitest';
import { mkdirSync, mkdtempSync, realpathSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import type { DependencyConfigsSetting } from './external-configs.js';

const root = realpathSync(mkdtempSync(path.join(tmpdir(), 'ns-ext-cfg-selection-')));
const workspace = path.join(root, 'workspace');
const app = path.join(workspace, 'apps', 'app');
const exportsApp = path.join(workspace, 'apps', 'exports-app');
const standaloneApp = path.join(root, 'standalone');

function writePackage(dir: string, packageJson: object, config = false) {
	mkdirSync(dir, { recursive: true });
	writeFileSync(path.join(dir, 'package.json'), JSON.stringify(packageJson));
	if (config) writeFileSync(path.join(dir, 'nativescript.vite.mjs'), 'export default {};\n');
}

function install(dir: string, name: string, { config = true, ...packageJson }: Record<string, unknown> = {}) {
	writePackage(path.join(dir, 'node_modules', name), { name, ...packageJson }, !!config);
}

writePackage(root, { dependencies: { 'outside-dep': '*' } });
install(root, 'outside-dep');
writePackage(workspace, { workspaces: ['apps/*'], dependencies: { 'shared-dep': '*', '@scope/root-dep': '*' }, devDependencies: { 'root-dev-dep': '*', 'restricted-dep': '*' } });
writePackage(path.dirname(app), { dependencies: { 'middle-dep': '*' } });
writePackage(app, { dependencies: { 'app-dep': '*', 'uninstalled-dep': '*' }, devDependencies: { 'shared-dep': '*' } });
writePackage(exportsApp, { dependencies: { 'mapped-dep': '*' }, devDependencies: { 'restricted-dep': '*' } });
for (const name of ['app-dep', 'shared-dep', '@scope/root-dep', 'root-dev-dep', 'middle-dep', 'unlisted-dep']) install(workspace, name);
install(workspace, 'restricted-dep', { exports: { '.': './index.js' } });
install(workspace, 'mapped-dep', { exports: { './*': './dist/*' } });
writePackage(path.join(workspace, 'node_modules', 'mapped-dep', 'dist'), {});
install(workspace, 'plain-dep', { config: false });
const pnpmStore = path.join(workspace, 'node_modules', '.pnpm', 'pnpm-dep@1.0.0');
install(pnpmStore, 'pnpm-dep', { exports: { '.': './index.js' } });
mkdirSync(path.join(app, 'node_modules'));
symlinkSync(path.join(pnpmStore, 'node_modules', 'pnpm-dep'), path.join(app, 'node_modules', 'pnpm-dep'), 'junction');
writePackage(standaloneApp, { dependencies: { 'standalone-dep': '*' } });
install(standaloneApp, 'standalone-dep');

async function load(projectRoot = app) {
	vi.spyOn(process, 'cwd').mockReturnValue(projectRoot);
	vi.resetModules();
	const { loadExternalConfigs } = await import('./external-configs.js');
	return { loadExternalConfigs, names: (setting?: DependencyConfigsSetting) => loadExternalConfigs(setting).map(({ dependency }) => dependency) };
}

describe('dependency config selection', () => {
	afterEach(() => {
		vi.restoreAllMocks();
	});

	afterAll(() => {
		rmSync(root, { recursive: true, force: true });
	});

	it("applies the app's dependencies by default, and none when false", async () => {
		const { names } = await load();
		const warn = vi.spyOn(console, 'warn');
		expect(names()).toEqual(['app-dep', 'shared-dep']);
		expect(names(true)).toEqual(['app-dep', 'shared-dep']);
		expect(names({})).toEqual(['app-dep', 'shared-dep']);
		expect(names({ scope: 'app' })).toEqual(['app-dep', 'shared-dep']);
		expect(names(false)).toEqual([]);
		expect(warn).not.toHaveBeenCalled();
	});

	it("adds each package.json's dependencies up to the workspace root with scope 'workspace'", async () => {
		const { names } = await load();
		expect(names({ scope: 'workspace' })).toEqual(['app-dep', 'shared-dep', 'middle-dep', '@scope/root-dep', 'root-dev-dep', 'restricted-dep']);
	});

	it("reads only the app's package.json with scope 'workspace' outside a workspace", async () => {
		const { names } = await load(standaloneApp);
		expect(names({ scope: 'workspace' })).toEqual(['standalone-dep']);
	});

	it('applies exactly the packages in include, once each, in its order, listed or not', async () => {
		const { names } = await load();
		expect(names({ include: ['unlisted-dep', '@scope/root-dep', 'app-dep', 'unlisted-dep'] })).toEqual(['unlisted-dep', '@scope/root-dep', 'app-dep']);
		expect(names({ include: [] })).toEqual([]);
	});

	it('ignores scope when include is set', async () => {
		const { names } = await load();
		// @ts-expect-error the two can't be combined
		const setting: DependencyConfigsSetting = { include: ['unlisted-dep'], scope: 'workspace' };
		expect(names(setting)).toEqual(['unlisted-dep']);
	});

	it('leaves out the packages in exclude, in include too', async () => {
		const { names } = await load();
		expect(names({ exclude: ['app-dep'] })).toEqual(['shared-dep']);
		expect(names({ scope: 'workspace', exclude: ['app-dep', '@scope/root-dep'] })).toEqual(['shared-dep', 'middle-dep', 'root-dev-dep', 'restricted-dep']);
		expect(names({ include: ['app-dep', 'unlisted-dep', 'not-installed'], exclude: ['app-dep', 'not-installed'] })).toEqual(['unlisted-dep']);
	});

	it('throws for a package in include that is not installed, naming it and where it was looked for', async () => {
		const { names } = await load();
		expect(() => names({ include: ['app-dep', 'not-installed'] })).toThrow(/"not-installed"/);
		for (const dir of [app, path.dirname(app), workspace, root]) {
			expect(() => names({ include: ['not-installed'] })).toThrow(`- ${path.join(dir, 'node_modules')}\n`);
		}
	});

	it('warns about a package in include without a config', async () => {
		const { names } = await load();
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
		expect(names({ include: ['plain-dep', 'app-dep'] })).toEqual(['app-dep']);
		expect(warn).toHaveBeenCalledTimes(1);
		expect(warn).toHaveBeenCalledWith(expect.stringMatching(/"plain-dep".*no nativescript\.vite\.mjs/));
	});

	it('finds a package in include whose exports hide its package.json, hoisted or linked by pnpm', async () => {
		const { loadExternalConfigs } = await load();
		const { getDependencyPath } = await import('./utils.js');
		expect([getDependencyPath('restricted-dep'), getDependencyPath('pnpm-dep')]).toEqual([null, null]);
		expect(loadExternalConfigs({ include: ['restricted-dep', 'pnpm-dep'] }).map(({ configPath }) => configPath)).toEqual([path.join(workspace, 'node_modules', 'restricted-dep', 'nativescript.vite.mjs'), path.join(pnpmStore, 'node_modules', 'pnpm-dep', 'nativescript.vite.mjs')]);
	});

	it("finds the app's dependencies whose exports hide their package.json, or map it elsewhere", async () => {
		const { names } = await load(exportsApp);
		const { getDependencyPath } = await import('./utils.js');
		expect(getDependencyPath('mapped-dep')).toBe(path.join(workspace, 'node_modules', 'mapped-dep', 'dist'));
		expect(getDependencyPath('restricted-dep')).toBeNull();
		expect(names()).toEqual(['mapped-dep', 'restricted-dep']);
		expect(names({ include: ['mapped-dep'] })).toEqual(['mapped-dep']);
	});

	it('throws for an unknown scope, listing the valid ones', async () => {
		const { names } = await load();
		expect(() => names({ scope: 'monorepo' as any })).toThrow(/"monorepo".*'app' or 'workspace'/);
	});
});

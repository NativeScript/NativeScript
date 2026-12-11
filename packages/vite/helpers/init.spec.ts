import { describe, it, expect, beforeEach, vi } from 'vitest';
import fs from 'fs';
import path from 'path';

// We will import the compiled helper in real builds; for tests we can
// import the TS source via ts-node/vitest-transform, but here we just
// require the module path as written.
const { spawnSync } = vi.hoisted(() => ({ spawnSync: vi.fn() }));
vi.mock('child_process', () => ({ spawnSync }));

import { ensureFlavorBuildDependencies, runInit as runInitHelper } from './init.js';

function createTempProject() {
	const root = fs.mkdtempSync(path.join(process.cwd(), 'ns-vite-init-test-'));
	const pkg = {
		name: 'ns-vite-init-test-app',
		version: '1.0.0',
		dependencies: {
			'@nativescript/core': '~8.0.0',
		},
	};
	fs.writeFileSync(path.join(root, 'package.json'), JSON.stringify(pkg, null, 2));
	fs.writeFileSync(path.join(root, '.gitignore'), 'node_modules\n');
	return root;
}

describe('init helper', () => {
	let cwd: string;
	let tempRoot: string | undefined;

	beforeEach(() => {
		cwd = process.cwd();
		tempRoot = undefined;
	});

	it('adds dependencies, gitignore and vite.config.mts', async () => {
		const root = createTempProject();
		tempRoot = root;
		process.chdir(root);
		try {
			await runInitHelper();

			const pkgRaw = fs.readFileSync(path.join(root, 'package.json'), 'utf8');
			const pkg = JSON.parse(pkgRaw);

			expect(pkg.dependencies).toHaveProperty('@valor/nativescript-websockets');

			const gitignore = fs.readFileSync(path.join(root, '.gitignore'), 'utf8');
			expect(gitignore.split(/\r?\n/)).toContain('.ns-vite-build');

			const viteConfig = fs.readFileSync(path.join(root, 'vite.config.mts'), 'utf8');
			expect(viteConfig).not.toContain(';;');
			expect(viteConfig).toBe("import { defineConfig } from 'vite';\n" + "import { javascriptConfig } from '@nativescript/vite/javascript';\n\n" + 'export default defineConfig(({ mode }) => javascriptConfig({ mode }));\n');
		} finally {
			process.chdir(cwd);
			if (tempRoot && fs.existsSync(tempRoot)) {
				fs.rmSync(tempRoot, { recursive: true, force: true });
			}
		}
	});

	it('does not scaffold vite.config.mts when a vite config already exists', async () => {
		const root = createTempProject();
		tempRoot = root;
		process.chdir(root);
		try {
			const existing = 'export default {};\n';
			fs.writeFileSync(path.join(root, 'vite.config.ts'), existing);

			await runInitHelper();

			expect(fs.existsSync(path.join(root, 'vite.config.mts'))).toBe(false);
			expect(fs.readFileSync(path.join(root, 'vite.config.ts'), 'utf8')).toBe(existing);
		} finally {
			process.chdir(cwd);
			if (tempRoot && fs.existsSync(tempRoot)) {
				fs.rmSync(tempRoot, { recursive: true, force: true });
			}
		}
	});

	describe('platform runtimes', () => {
		async function initWithRuntimes(runtimes: string[]) {
			const root = createTempProject();
			tempRoot = root;
			const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
			pkg.devDependencies = Object.fromEntries(runtimes.map((name) => [name, '~9.1.0']));
			fs.writeFileSync(path.join(root, 'package.json'), JSON.stringify(pkg, null, 2));
			process.chdir(root);
			const log = vi.spyOn(console, 'log').mockImplementation(() => {});
			try {
				await runInitHelper();
				return { dependencies: JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')).dependencies, log: log.mock.calls.map((call) => String(call[0])) };
			} finally {
				log.mockRestore();
				process.chdir(cwd);
				fs.rmSync(root, { recursive: true, force: true });
			}
		}

		it('leaves @valor/nativescript-websockets out of a tvOS-only app, and says so', async () => {
			const { dependencies, log } = await initWithRuntimes(['@nativescript/tvos']);
			expect(dependencies).not.toHaveProperty('@valor/nativescript-websockets');
			expect(log).toContainEqual(expect.stringContaining('tvOS-only app: @valor/nativescript-websockets not added'));
		});

		it.each([[['@nativescript/ios', '@nativescript/tvos']], [['@nativescript/visionos', '@nativescript/tvos']], [['@nativescript/android', '@nativescript/tvos']], [['@nativescript/ios']]])('adds it when the app declares %j', async (runtimes) => {
			const { dependencies, log } = await initWithRuntimes(runtimes);
			expect(dependencies).toHaveProperty('@valor/nativescript-websockets');
			expect(log.some((line) => line.includes('tvOS-only'))).toBe(false);
		});
	});

	describe('angular apps', () => {
		function angularProject(withFlavorPackage: boolean) {
			const root = createTempProject();
			tempRoot = root;
			const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
			pkg.dependencies['@nativescript/angular'] = '^22.0.0';
			pkg.dependencies['@angular/core'] = '~22.0.0';
			if (withFlavorPackage) {
				pkg.devDependencies = { '@nativescript/vite-angular': '^1.0.0' };
				const dir = path.join(root, 'node_modules', '@nativescript', 'vite-angular');
				fs.mkdirSync(dir, { recursive: true });
				fs.writeFileSync(
					path.join(dir, 'package.json'),
					JSON.stringify({
						name: '@nativescript/vite-angular',
						peerDependencies: { '@angular/build': '^22.0.0' },
						nativescript: { vite: { flavor: 'angular', config: { import: 'angularConfig', from: '@nativescript/vite-angular' }, buildDependencies: [{ name: '@angular/build', versionFrom: ['@angular/core'] }] } },
					}),
				);
			}
			fs.writeFileSync(path.join(root, 'package.json'), JSON.stringify(pkg, null, 2));
			process.chdir(root);
			return root;
		}

		// The app's dependencies are read when the helpers load.
		async function runInitInProject() {
			vi.resetModules();
			await (await import('./init.js')).runInit();
		}

		it('scaffolds the config from @nativescript/vite-angular and adds its build dependencies', async () => {
			const root = angularProject(true);
			try {
				await runInitInProject();
				expect(fs.readFileSync(path.join(root, 'vite.config.mts'), 'utf8')).toContain("import { angularConfig } from '@nativescript/vite-angular';");
				expect(JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')).devDependencies['@angular/build']).toBe('~22.0.0');
			} finally {
				process.chdir(cwd);
				fs.rmSync(root, { recursive: true, force: true });
			}
		});

		it('asks for @nativescript/vite-angular and changes nothing without it', async () => {
			const root = angularProject(false);
			const error = vi.spyOn(console, 'error').mockImplementation(() => {});
			const before = fs.readFileSync(path.join(root, 'package.json'), 'utf8');
			try {
				await runInitInProject();
				expect(error).toHaveBeenCalledWith(expect.stringContaining('npm i -D @nativescript/vite-angular'));
				expect(process.exitCode).toBe(1);
				expect(fs.existsSync(path.join(root, 'vite.config.mts'))).toBe(false);
				expect(fs.readFileSync(path.join(root, 'package.json'), 'utf8')).toBe(before);
			} finally {
				process.exitCode = undefined;
				error.mockRestore();
				process.chdir(cwd);
				fs.rmSync(root, { recursive: true, force: true });
			}
		});
	});

	describe('bundler setting', () => {
		const NS_CONFIG = "export default {\n  id: 'org.nativescript.app',\n};\n";

		async function initWith(nsConfig: string | undefined, onSpawn: (root: string) => void = () => {}) {
			const root = createTempProject();
			tempRoot = root;
			process.chdir(root);
			spawnSync.mockReset();
			spawnSync.mockImplementation(() => onSpawn(root));
			const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
			try {
				if (nsConfig !== undefined) fs.writeFileSync(path.join(root, 'nativescript.config.ts'), nsConfig);
				await runInitHelper();
				return { warn: warn.mock.calls.map((call) => String(call[0])), root };
			} finally {
				warn.mockRestore();
				process.chdir(cwd);
				if (tempRoot && fs.existsSync(tempRoot)) {
					fs.rmSync(tempRoot, { recursive: true, force: true });
				}
			}
		}

		it('sets it through ns config set', async () => {
			const { warn } = await initWith(NS_CONFIG, (root) => fs.writeFileSync(path.join(root, 'nativescript.config.ts'), "export default {\n  id: 'org.nativescript.app',\n  bundler: 'vite',\n};\n"));
			expect(spawnSync).toHaveBeenCalledWith('ns', ['config', 'set', 'bundler', 'vite'], expect.objectContaining({ stdio: 'inherit' }));
			expect(warn).toEqual([]);
		});

		it('leaves a config that already uses vite alone', async () => {
			await initWith("export default {\n  bundler: 'vite',\n};\n");
			expect(spawnSync).not.toHaveBeenCalled();
		});

		it('says what to add when ns config set changes nothing', async () => {
			const { warn } = await initWith(NS_CONFIG);
			expect(spawnSync).toHaveBeenCalledOnce();
			expect(warn).toEqual([expect.stringContaining("Set bundler: 'vite' in nativescript.config.ts")]);
		});

		it('says what to add without a NativeScript config', async () => {
			const { warn } = await initWith(undefined);
			expect(spawnSync).not.toHaveBeenCalled();
			expect(warn).toEqual([expect.stringContaining("Set bundler: 'vite'")]);
		});
	});
});

describe('ensureFlavorBuildDependencies', () => {
	const peers = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, '..', 'package.json'), 'utf8')).peerDependencies;

	it("adds the flavor's Vite plugins at this package's peer ranges", () => {
		const pkg = { devDependencies: { typescript: '~6.0.0' } };
		expect(ensureFlavorBuildDependencies(pkg, 'vue')).toEqual(['@vitejs/plugin-vue', '@vitejs/plugin-vue-jsx', 'vue-tsc']);
		expect(pkg.devDependencies).toEqual({ typescript: '~6.0.0', '@vitejs/plugin-vue': peers['@vitejs/plugin-vue'], '@vitejs/plugin-vue-jsx': peers['@vitejs/plugin-vue-jsx'], 'vue-tsc': peers['vue-tsc'] });
	});

	const declared = {
		flavor: 'angular',
		package: '@nativescript/vite-angular',
		buildDependencies: [{ name: '@angular/build', versionFrom: ['@angular-devkit/build-angular', '@angular/core'] }],
		peerDependencies: { '@angular/build': '^22.0.0' },
	};

	it("versions a declared flavor's build dependency with the app's own tooling", () => {
		const pkg = { dependencies: { '@angular/core': '~22.0.0' }, devDependencies: { '@angular-devkit/build-angular': '~22.0.3' } };
		expect(ensureFlavorBuildDependencies(pkg, 'angular', declared)).toEqual(['@angular/build']);
		expect(pkg.devDependencies).toEqual({ '@angular-devkit/build-angular': '~22.0.3', '@angular/build': '~22.0.3' });
	});

	it("falls back to the declaring package's peer range", () => {
		const pkg = {};
		expect(ensureFlavorBuildDependencies(pkg, 'angular', declared)).toEqual(['@angular/build']);
		expect(pkg).toEqual({ devDependencies: { '@angular/build': '^22.0.0' } });
	});

	it('keeps a version the app already declares', () => {
		const pkg = { dependencies: { '@angular/build': '22.0.1' } };
		expect(ensureFlavorBuildDependencies(pkg, 'angular', declared)).toEqual([]);
		expect(pkg).toEqual({ dependencies: { '@angular/build': '22.0.1' } });
	});

	it('adds nothing for flavors without a Vite plugin', () => {
		const pkg = {};
		expect(ensureFlavorBuildDependencies(pkg, 'typescript')).toEqual([]);
		expect(pkg).toEqual({});
	});
});

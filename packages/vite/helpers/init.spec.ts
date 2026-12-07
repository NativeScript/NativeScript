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

	it("versions @angular/build with the app's Angular tooling", () => {
		const pkg = { dependencies: { '@angular/core': '~22.0.0' }, devDependencies: { '@angular-devkit/build-angular': '~22.0.3' } };
		expect(ensureFlavorBuildDependencies(pkg, 'angular')).toEqual(['@analogjs/vite-plugin-angular', '@angular/build']);
		expect(pkg.devDependencies).toEqual({ '@angular-devkit/build-angular': '~22.0.3', '@analogjs/vite-plugin-angular': peers['@analogjs/vite-plugin-angular'], '@angular/build': '~22.0.3' });
	});

	it('keeps a version the app already declares', () => {
		const pkg = { dependencies: { '@analogjs/vite-plugin-angular': '3.2.0', '@angular/build': '22.0.1' } };
		expect(ensureFlavorBuildDependencies(pkg, 'angular')).toEqual([]);
		expect(pkg).toEqual({ dependencies: { '@analogjs/vite-plugin-angular': '3.2.0', '@angular/build': '22.0.1' } });
	});

	it('adds nothing for flavors without a Vite plugin', () => {
		const pkg = {};
		expect(ensureFlavorBuildDependencies(pkg, 'typescript')).toEqual([]);
		expect(pkg).toEqual({});
	});
});

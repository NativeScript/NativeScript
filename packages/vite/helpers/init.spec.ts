import { describe, it, expect, beforeEach } from 'vitest';
import fs from 'fs';
import path from 'path';

// We will import the compiled helper in real builds; for tests we can
// import the TS source via ts-node/vitest-transform, but here we just
// require the module path as written.
import { applyViteBundlerSettings, runInit as runInitHelper } from './init.js';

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

	it('points nativescript.config.ts at the Vite config', async () => {
		const root = createTempProject();
		tempRoot = root;
		process.chdir(root);
		try {
			fs.writeFileSync(path.join(root, 'nativescript.config.ts'), "import { NativeScriptConfig } from '@nativescript/core';\n\nexport default {\n  id: 'org.nativescript.app',\n  appPath: 'app',\n} as NativeScriptConfig;\n");

			await runInitHelper();

			expect(fs.readFileSync(path.join(root, 'nativescript.config.ts'), 'utf8')).toBe("import { NativeScriptConfig } from '@nativescript/core';\n\nexport default {\n  bundler: 'vite',\n  bundlerConfigPath: 'vite.config.mts',\n  id: 'org.nativescript.app',\n  appPath: 'app',\n} as NativeScriptConfig;\n");
		} finally {
			process.chdir(cwd);
			if (tempRoot && fs.existsSync(tempRoot)) {
				fs.rmSync(tempRoot, { recursive: true, force: true });
			}
		}
	});
});

describe('applyViteBundlerSettings', () => {
	it('replaces existing bundler settings in place', () => {
		const source = "export default {\n\tid: 'a',\n\tbundler: 'webpack',\n\tbundlerConfigPath: \"webpack.config.js\",\n};\n";
		expect(applyViteBundlerSettings(source, 'vite.config.ts')).toBe("export default {\n\tid: 'a',\n\tbundler: 'vite',\n\tbundlerConfigPath: 'vite.config.ts',\n};\n");
	});

	it('is a no-op when already configured', () => {
		const source = "export default {\n\tbundler: 'vite',\n\tbundlerConfigPath: 'vite.config.mts',\n};\n";
		expect(applyViteBundlerSettings(source, 'vite.config.mts')).toBe(source);
	});

	it('updates a config exported through a variable', () => {
		const source = "const config: NativeScriptConfig = {\n    id: 'a',\n};\nexport default config;\n";
		expect(applyViteBundlerSettings(source, 'vite.config.mts')).toBe("const config: NativeScriptConfig = {\n    bundler: 'vite',\n    bundlerConfigPath: 'vite.config.mts',\n    id: 'a',\n};\nexport default config;\n");
	});

	it('updates an empty CommonJS config', () => {
		expect(applyViteBundlerSettings('module.exports = {};\n', 'vite.config.mts')).toBe("module.exports = {\n\tbundler: 'vite',\n\tbundlerConfigPath: 'vite.config.mts',\n};\n");
	});

	it('returns false when no exported object is found', () => {
		expect(applyViteBundlerSettings('export default makeConfig();\n', 'vite.config.mts')).toBe(false);
	});
});

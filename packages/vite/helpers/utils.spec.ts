import fs from 'fs';
import os from 'os';
import path from 'path';
import { afterAll, afterEach, describe, expect, it, vi } from 'vitest';

// The app directory comes from package.json `main`; cwd may be the workspace root.
vi.mock('./project.js', async (importOriginal) => ({ ...(await importOriginal<typeof import('./project.js')>()), getPackageJson: () => ({ main: 'src/main.ts' }) }));

import { resolveNativeScriptPlatformFile, resolveNativeScriptPlatformModule, resolveProjectGlobalCssPath } from './utils.js';

describe('resolveNativeScriptPlatformFile', () => {
	const root = fs.mkdtempSync(path.join(os.tmpdir(), 'ns-resolve-'));
	const write = (file: string) => {
		const full = path.join(root, file);
		fs.mkdirSync(path.dirname(full), { recursive: true });
		fs.writeFileSync(full, '');
		return full;
	};

	afterAll(() => fs.rmSync(root, { recursive: true, force: true }));

	it('prefers a file over a directory of the same name, as Node does', () => {
		const file = write('pkg/platform.js');
		write('pkg/platform/index.ios.js');
		expect(resolveNativeScriptPlatformFile(path.join(root, 'pkg/platform.js'), 'ios')).toBe(file);
	});

	it('prefers the platform file over the plain one', () => {
		write('a/view.js');
		const platform = write('a/view.ios.js');
		expect(resolveNativeScriptPlatformFile(path.join(root, 'a/view.js'), 'ios')).toBe(platform);
	});

	it('falls back to the directory barrel', () => {
		const index = write('b/application/index.ios.js');
		expect(path.normalize(resolveNativeScriptPlatformFile(path.join(root, 'b/application.js'), 'ios')!)).toBe(index);
	});

	it('returns undefined when nothing matches', () => {
		expect(resolveNativeScriptPlatformFile(path.join(root, 'missing.js'), 'ios')).toBeUndefined();
	});

	it('on visionOS prefers the .visionos file, then the .ios file, over the plain one', () => {
		write('v/view.js');
		const ios = write('v/view.ios.js');
		expect(resolveNativeScriptPlatformFile(path.join(root, 'v/view.js'), 'visionos')).toBe(ios);
		const visionos = write('v/view.visionos.js');
		expect(resolveNativeScriptPlatformFile(path.join(root, 'v/view.js'), 'visionos')).toBe(visionos);
		expect(resolveNativeScriptPlatformFile(path.join(root, 'v/view.js'), 'ios')).toBe(ios);
	});

	it('on tvOS prefers the .tvos file, then the .ios file, over the plain one', () => {
		write('t/view.js');
		const ios = write('t/view.ios.js');
		expect(resolveNativeScriptPlatformFile(path.join(root, 't/view.js'), 'tvos')).toBe(ios);
		const tvos = write('t/view.tvos.js');
		expect(resolveNativeScriptPlatformFile(path.join(root, 't/view.js'), 'tvos')).toBe(tvos);
		expect(resolveNativeScriptPlatformFile(path.join(root, 't/view.js'), 'ios')).toBe(ios);
	});
});

describe('resolveNativeScriptPlatformModule', () => {
	const root = fs.mkdtempSync(path.join(os.tmpdir(), 'ns-resolve-module-'));
	const write = (file: string) => {
		const full = path.join(root, file);
		fs.mkdirSync(path.dirname(full), { recursive: true });
		fs.writeFileSync(full, '');
		return full;
	};

	afterAll(() => fs.rmSync(root, { recursive: true, force: true }));

	it('prefers a file with a later extension over a directory barrel with an earlier one', () => {
		const file = write('pkg/platform.js');
		write('pkg/platform/index.ios.ts');
		expect(resolveNativeScriptPlatformModule(path.join(root, 'pkg/platform'), ['.ts', '.js'], 'ios')).toBe(file);
	});

	it('falls back to the directory barrel', () => {
		const index = write('b/application/index.ios.js');
		expect(path.normalize(resolveNativeScriptPlatformModule(path.join(root, 'b/application'), ['.ts', '.js'], 'ios')!)).toBe(index);
	});

	it('on visionOS falls back to the .visionos barrel, then the .ios one', () => {
		const ios = write('c/application/index.ios.js');
		expect(resolveNativeScriptPlatformModule(path.join(root, 'c/application'), ['.ts', '.js'], 'visionos')).toBe(ios);
		const visionos = write('c/application/index.visionos.js');
		expect(resolveNativeScriptPlatformModule(path.join(root, 'c/application'), ['.ts', '.js'], 'visionos')).toBe(visionos);
	});

	it('on tvOS falls back to the .tvos barrel, then the .ios one', () => {
		const ios = write('d/application/index.ios.js');
		expect(resolveNativeScriptPlatformModule(path.join(root, 'd/application'), ['.ts', '.js'], 'tvos')).toBe(ios);
		const tvos = write('d/application/index.tvos.js');
		expect(resolveNativeScriptPlatformModule(path.join(root, 'd/application'), ['.ts', '.js'], 'tvos')).toBe(tvos);
	});
});

describe('resolveProjectGlobalCssPath', () => {
	const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ns-global-css-')));
	const write = (...files: string[]) => {
		fs.mkdirSync(path.join(root, 'src'), { recursive: true });
		for (const file of files) fs.writeFileSync(path.join(root, 'src', file), '');
	};

	afterEach(() => fs.rmSync(path.join(root, 'src'), { recursive: true, force: true }));
	afterAll(() => fs.rmSync(root, { recursive: true, force: true }));

	it('prefers the platform SCSS, then platform CSS, SCSS, CSS and finally styles.css', () => {
		const order = ['app.ios.scss', 'app.ios.css', 'app.scss', 'app.css', 'styles.css'];
		write(...order);
		for (const file of order) {
			expect(resolveProjectGlobalCssPath('ios', root)).toBe(path.join(root, 'src', file));
			fs.rmSync(path.join(root, 'src', file));
		}
		expect(resolveProjectGlobalCssPath('ios', root)).toBeNull();
	});

	it.each(['ios', 'android', 'visionos', 'tvos'] as const)('picks the %s stylesheet over the other platforms', (platform) => {
		write('app.ios.scss', 'app.android.scss', 'app.visionos.scss', 'app.tvos.scss', 'app.scss');
		expect(resolveProjectGlobalCssPath(platform, root)).toBe(path.join(root, 'src', `app.${platform}.scss`));
	});

	it('skips platform stylesheets when the platform is unknown', () => {
		write('app.ios.scss', 'app.scss');
		expect(resolveProjectGlobalCssPath(undefined, root)).toBe(path.join(root, 'src', 'app.scss'));
	});
});

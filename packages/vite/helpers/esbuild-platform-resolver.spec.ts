import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'fs';
import { tmpdir } from 'os';
import path from 'path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { normalizeModuleId } from './normalize-id.js';
import { optimizeDepsPlatformResolver } from './esbuild-platform-resolver.js';

describe('optimizeDepsPlatformResolver', () => {
	let root: string;
	let pkgDir: string;
	let importer: string;
	const resolve = (source: string, platform = 'ios') => optimizeDepsPlatformResolver({ platform }).resolveId(source, importer);
	const file = (name: string) => {
		writeFileSync(path.join(pkgDir, name), '');
		return normalizeModuleId(path.join(pkgDir, name));
	};

	beforeEach(() => {
		root = mkdtempSync(path.join(tmpdir(), 'ns-platform-resolver-'));
		pkgDir = path.join(root, 'node_modules', 'plugin', 'app');
		mkdirSync(pkgDir, { recursive: true });
		importer = file('main.js');
	});

	afterEach(() => {
		rmSync(root, { recursive: true, force: true });
	});

	it('resolves a relative import to its platform file', () => {
		const ios = file('helper.ios.js');
		expect(resolve('./helper')).toBe(ios);
	});

	it('on visionOS resolves the .visionos file, then the .ios file', () => {
		const ios = file('helper.ios.js');
		expect(resolve('./helper', 'visionos')).toBe(ios);
		const visionos = file('helper.visionos.js');
		expect(resolve('./helper', 'visionos')).toBe(visionos);
		expect(resolve('./helper')).toBe(ios);
	});

	it('on tvOS resolves the .tvos file, then the .ios file', () => {
		const ios = file('helper.ios.js');
		expect(resolve('./helper', 'tvos')).toBe(ios);
		const tvos = file('helper.tvos.js');
		expect(resolve('./helper', 'tvos')).toBe(tvos);
		expect(resolve('./helper')).toBe(ios);
	});

	it('keeps a stylesheet out of the pre-bundle, preferring its platform file', () => {
		const css = file('app.css');
		expect(resolve('./app.css')).toEqual({ id: css, external: true });
		const iosScss = file('theme.ios.scss');
		file('theme.scss');
		expect(resolve('./theme.scss')).toEqual({ id: iosScss, external: true });
	});

	it('leaves imports from outside node_modules to Vite', () => {
		importer = path.join(root, 'src', 'main.js');
		expect(resolve('./app.css')).toBeNull();
	});
});

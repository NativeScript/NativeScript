import { mkdtempSync, rmSync, writeFileSync } from 'fs';
import { tmpdir } from 'os';
import path from 'path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { findPlatformCssVariant, rewritePlatformCssImports } from './css-platform-plugin.js';

describe('platform stylesheet variants', () => {
	let dir: string;
	const file = (name: string) => {
		writeFileSync(path.join(dir, name), '');
		return path.join(dir, name);
	};

	beforeEach(() => {
		dir = mkdtempSync(path.join(tmpdir(), 'ns-css-platform-'));
	});

	afterEach(() => {
		rmSync(dir, { recursive: true, force: true });
	});

	it('finds the platform variant of a missing stylesheet', () => {
		const ios = file('theme.ios.css');
		const android = file('theme.android.css');
		expect(findPlatformCssVariant(path.join(dir, 'theme.css'), 'ios')).toBe(ios);
		expect(findPlatformCssVariant(path.join(dir, 'theme.css'), 'android')).toBe(android);
		expect(findPlatformCssVariant(path.join(dir, 'other.css'), 'ios')).toBeUndefined();
	});

	it('on visionOS finds the .visionos stylesheet, then the .ios one', () => {
		const ios = file('theme.ios.css');
		expect(findPlatformCssVariant(path.join(dir, 'theme.css'), 'visionos')).toBe(ios);
		const visionos = file('theme.visionos.css');
		expect(findPlatformCssVariant(path.join(dir, 'theme.css'), 'visionos')).toBe(visionos);
		expect(findPlatformCssVariant(path.join(dir, 'theme.css'), 'ios')).toBe(ios);
	});

	it('on tvOS finds the .tvos stylesheet, then the .ios one', () => {
		const ios = file('theme.ios.css');
		expect(findPlatformCssVariant(path.join(dir, 'theme.css'), 'tvos')).toBe(ios);
		const tvos = file('theme.tvos.css');
		expect(findPlatformCssVariant(path.join(dir, 'theme.css'), 'tvos')).toBe(tvos);
		expect(findPlatformCssVariant(path.join(dir, 'theme.css'), 'ios')).toBe(ios);
	});

	it('rewrites an @import of a missing stylesheet to its platform variant', () => {
		file('theme.ios.css');
		file('theme.visionos.css');
		file('theme.tvos.css');
		const code = "@import './theme.css';";
		expect(rewritePlatformCssImports(code, dir, 'visionos')).toBe("@import './theme.visionos.css';");
		expect(rewritePlatformCssImports(code, dir, 'tvos')).toBe("@import './theme.tvos.css';");
		expect(rewritePlatformCssImports(code, dir, 'ios')).toBe("@import './theme.ios.css';");
		expect(rewritePlatformCssImports(code, dir, 'android')).toBeNull();
	});
});

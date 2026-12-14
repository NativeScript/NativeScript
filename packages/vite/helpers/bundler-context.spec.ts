import { describe, expect, it } from 'vitest';
import { listBundlerContextCodeFiles, shouldExcludePlatformFile } from './bundler-context.js';

describe('listBundlerContextCodeFiles', () => {
	const files = ['src/main.ts', 'src/main.xml', 'src/pages/b.xml', 'src/pages/b.ts', 'src/pages/b.js', 'src/pages/a.xml', 'src/pages/a.js', 'src/pages/no-xml.ts', 'src/app.js', 'src/pages/c.xml'];

	it("TypeScript: each XML file's code-behind, preferring .ts, sorted, never the entry", () => {
		expect(listBundlerContextCodeFiles('typescript', files, 'src/main.ts')).toEqual(['src/pages/a.js', 'src/pages/b.ts']);
	});

	it('JavaScript: every .js file except the entry', () => {
		expect(listBundlerContextCodeFiles('javascript', files, 'src/app.js')).toEqual(['src/pages/b.js', 'src/pages/a.js']);
		expect(listBundlerContextCodeFiles('javascript', files)).toEqual(['src/pages/b.js', 'src/pages/a.js', 'src/app.js']);
	});
});

describe('shouldExcludePlatformFile', () => {
	it('keeps Apple-tagged files out of Android builds and Android files out of Apple builds', () => {
		for (const file of ['src/a.ios.ts', 'src/a.visionos.ts', 'src/a.tvos.ts']) expect(shouldExcludePlatformFile(file, 'android')).toBe(true);
		for (const platform of ['ios', 'visionos', 'tvos'] as const) {
			expect(shouldExcludePlatformFile('src/a.android.ts', platform)).toBe(true);
			expect(shouldExcludePlatformFile('src/a.ts', platform)).toBe(false);
		}
		expect(shouldExcludePlatformFile('src/a.tvos.ts', 'tvos')).toBe(false);
		expect(shouldExcludePlatformFile('src/a.ios.ts', 'tvos')).toBe(false);
	});
});

import fs from 'node:fs';
import { describe, expect, it } from 'vitest';
import { getBuiltInServerStrategy } from './framework-strategy.js';

describe('built-in server strategies', () => {
	it('exists for every built-in flavor', () => {
		for (const flavor of ['typescript', 'javascript']) {
			expect(getBuiltInServerStrategy(flavor)?.flavor).toBe(flavor);
		}
		for (const flavor of ['unknown', 'angular', 'react', 'solid', 'svelte', 'vue']) {
			expect(getBuiltInServerStrategy(flavor)).toBeUndefined();
		}
	});

	it('gives TypeScript and JavaScript the core reboot module as their entry boundary', () => {
		for (const flavor of ['typescript', 'javascript']) {
			expect(getBuiltInServerStrategy(flavor)?.entryBoundary).toEqual({ module: '@nativescript/vite/hmr/frameworks/core/client/reboot.js', dispose: 'prepareHmrReboot', settled: 'whenHmrRebootSettled' });
		}
	});

	it('names entry boundary modules the package exports', () => {
		const exportsMap = JSON.parse(fs.readFileSync(new URL('../../package.json', import.meta.url), 'utf8')).exports;
		for (const flavor of ['typescript', 'javascript']) {
			const subpath = getBuiltInServerStrategy(flavor)!.entryBoundary!.module.replace('@nativescript/vite/', './');
			expect(exportsMap[subpath]).toBe(subpath);
			expect(fs.existsSync(new URL(subpath.replace(/\.js$/, '.ts'), new URL('../../', import.meta.url)))).toBe(true);
		}
	});
});

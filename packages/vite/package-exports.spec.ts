import { describe, expect, it } from 'vitest';
import fs from 'fs';

const packageJson = JSON.parse(fs.readFileSync(new URL('./package.json', import.meta.url), 'utf8')) as {
	exports?: Record<string, unknown>;
};

describe('@nativescript/vite package exports', () => {
	it('exports every module the served dev boot, the client bootstrap and the framework entry boundaries import by bare specifier', () => {
		const exportsMap = packageJson.exports || {};

		for (const subpath of ['./hmr/shared/runtime/session-bootstrap.js', './hmr/shared/runtime/dev-globals.js', './hmr/client/index.js', './hmr/frameworks/core/client/reboot.js', './hmr/frameworks/vue/client/reboot.js', './runtime/module-require.js', './runtime/strict-global-require.js']) {
			expect(exportsMap).toHaveProperty([subpath]);
		}
	});

	it('exports the svelte config helper', () => {
		expect(packageJson.exports?.['./svelte']).toEqual({
			types: './configuration/svelte.d.ts',
			import: './configuration/svelte.js',
			default: './configuration/svelte.js',
		});
	});
});

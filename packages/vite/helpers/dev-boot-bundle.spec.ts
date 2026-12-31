import fs from 'node:fs';
import { transformSync } from 'esbuild';
import { init, parse } from 'es-module-lexer';
import { describe, expect, it } from 'vitest';
import { composeDevBootBundle, devBootLoaderOptions } from './dev-boot-bundle.js';

const compiledLoader = () => transformSync(fs.readFileSync(new URL('../runtime/dev-boot-loader.ts', import.meta.url), 'utf8'), { loader: 'ts', format: 'esm' }).code + '//# sourceMappingURL=dev-boot-loader.js.map';

describe('devBootLoaderOptions', () => {
	it('points the loader at the served dev boot module by path only', () => {
		expect(devBootLoaderOptions(false)).toEqual({ bootPath: '/@id/__x00__virtual:ns-dev-boot', verbose: false });
	});
});

describe('composeDevBootBundle', () => {
	it('is the compiled loader and one call, with no static import', async () => {
		const options = devBootLoaderOptions(true);
		const bundle = composeDevBootBundle(compiledLoader(), options);
		expect(bundle.endsWith(`\nawait bootFromDevServer(${JSON.stringify(options)});\n`)).toBe(true);
		expect(bundle).not.toContain('sourceMappingURL');
		await init;
		const [imports] = parse(bundle);
		expect(imports.filter((entry) => entry.d === -1)).toEqual([]);
	});

	it('boots the files next to it when the dev server writes them', () => {
		const bundle = composeDevBootBundle(compiledLoader(), devBootLoaderOptions(false, true));
		expect(bundle.endsWith('\nawait bootFromAppFiles();\n')).toBe(true);
	});

	it('carries no dev server origin and no token', () => {
		const bundle = composeDevBootBundle(compiledLoader(), devBootLoaderOptions(false));
		expect(bundle).not.toMatch(/(?:https?|wss?):\/\/[^\s'"`]/);
		expect(bundle).not.toMatch(/token=[^$]/);
		expect(bundle).toContain('./dev-server.json');
	});
});

describe('package.json', () => {
	it('declares the dev-server.json capability for every single-process platform', async () => {
		const pkg = JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
		expect(pkg.nativescriptCli.devServerFile).toEqual(['ios', 'visionos', 'tvos', 'android']);
		expect(pkg.nativescriptCli.devServerFile).toEqual(pkg.nativescriptCli.singleProcessDev);
	});
});

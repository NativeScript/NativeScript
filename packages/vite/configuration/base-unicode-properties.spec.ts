import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterAll, describe, expect, it, vi } from 'vitest';

vi.mock('../helpers/cli-flags.js', () => ({
	getCliFlags: vi.fn(() => ({ android: true })),
}));

const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ns-base-unicode-')));
fs.mkdirSync(path.join(root, 'node_modules/@nativescript/core'), { recursive: true });
fs.writeFileSync(path.join(root, 'package.json'), '{"name":"app","private":true,"main":"src/main.ts"}');
fs.writeFileSync(path.join(root, 'node_modules/@nativescript/core/package.json'), '{"name":"@nativescript/core","version":"9.0.0"}');

afterAll(() => {
	vi.restoreAllMocks();
	fs.rmSync(root, { recursive: true, force: true });
});

async function countPlugins(name: string, expandUnicodeProperties?: boolean): Promise<number[]> {
	vi.spyOn(process, 'cwd').mockReturnValue(root);
	const { baseConfig } = await import('./base.js');
	const config: any = baseConfig({ mode: 'development', flavor: 'typescript', expandUnicodeProperties });
	return [config.plugins, config.optimizeDeps.rolldownOptions.plugins, config.worker.plugins()].map((plugins) => plugins.flat().filter((plugin: any) => plugin?.name === name).length);
}

describe('expandUnicodeProperties', () => {
	it('covers the app, pre-bundled dependencies and workers', async () => {
		expect(await countPlugins('ns-unicode-properties')).toEqual([1, 1, 1]);
	});

	it('quotes property names in the app and workers', async () => {
		expect(await countPlugins('ns-non-ascii-names')).toEqual([1, 0, 1]);
	});

	it('can be turned off', async () => {
		expect(await countPlugins('ns-unicode-properties', false)).toEqual([0, 0, 0]);
		expect(await countPlugins('ns-non-ascii-names', false)).toEqual([0, 0, 0]);
	});
});

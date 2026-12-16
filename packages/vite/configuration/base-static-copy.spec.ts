import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import type { Plugin, PluginOption } from 'vite';

vi.mock('../helpers/cli-flags.js', () => ({
	getCliFlags: vi.fn(() => ({ ios: true, hmr: true })),
}));

import { createDevStaticCopy } from '../hmr/server/dev-static-copy.js';

const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ns-base-static-copy-')));
const files: Record<string, string> = {
	'package.json': '{"name":"app","private":true,"main":"src/main.ts"}',
	'node_modules/@nativescript/core/package.json': '{"name":"@nativescript/core","version":"9.0.0"}',
	'src/main.ts': '',
	'src/fonts/icons.ttf': 'ttf',
	'src/assets/images/logo.png': 'png',
};
for (const [name, content] of Object.entries(files)) {
	fs.mkdirSync(path.dirname(path.join(root, name)), { recursive: true });
	fs.writeFileSync(path.join(root, name), content);
}

describe('HMR static copies', () => {
	let plugins: PluginOption[];

	beforeAll(async () => {
		vi.spyOn(process, 'cwd').mockReturnValue(root);
		const { baseConfig } = await import('./base.js');
		plugins = baseConfig({ mode: 'development', flavor: 'typescript' }).plugins as PluginOption[];
	});

	afterAll(() => {
		vi.restoreAllMocks();
		fs.rmSync(root, { recursive: true, force: true });
	});

	it("keeps the app's assets and fonts copy in an HMR config, where the dev output runs it", async () => {
		const flat = (plugins as unknown[]).flat(Infinity) as Plugin[];
		expect(flat.some((plugin) => plugin?.name === 'ns-dev-static-copy')).toBe(true);
		const builds = flat.filter((plugin) => plugin?.name === 'vite-plugin-static-copy:build');
		expect(builds).toHaveLength(1);

		const staged = path.join(root, 'node_modules/.vite/ios/ns-static-copy');
		const errors: string[] = [];
		expect(await createDevStaticCopy({ plugins: () => builds, root, mode: 'development', dir: staged, error: (message) => errors.push(message) }).run()).toBe(true);
		expect(errors).toEqual([]);
		expect(fs.readFileSync(path.join(staged, 'fonts/icons.ttf'), 'utf8')).toBe('ttf');
		expect(fs.readFileSync(path.join(staged, 'assets/images/logo.png'), 'utf8')).toBe('png');
	});
});

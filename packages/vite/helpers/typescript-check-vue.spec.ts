import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

vi.mock('node:module', async (importOriginal) => {
	const actual = await importOriginal<typeof import('node:module')>();
	const createRequire: typeof actual.createRequire = (from) => {
		const req = actual.createRequire(from);
		const resolve = ((id: string, options?: { paths?: string[] }) => {
			if (id === 'vue-tsc/package.json') throw Object.assign(new Error(`Cannot find module '${id}'`), { code: 'MODULE_NOT_FOUND' });
			return req.resolve(id, options);
		}) as NodeJS.RequireResolve;
		resolve.paths = req.resolve.paths;
		return Object.assign(((id: string) => req(id)) as NodeJS.Require, req, { resolve });
	};
	return { ...actual, createRequire, default: { ...actual, createRequire } };
});

import { vueTypeCheckPlugin } from './typescript-check.js';

describe('vue type check without vue-tsc', () => {
	let cwd: string;
	let root: string;

	beforeEach(() => {
		cwd = process.cwd();
		root = fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()), 'ns-vite-vue-check-'));
		fs.writeFileSync(path.join(root, 'package.json'), JSON.stringify({ name: 'vue-check-app', private: true }));
		fs.writeFileSync(path.join(root, 'tsconfig.json'), JSON.stringify({ compilerOptions: { noEmit: true, types: [] }, include: ['src/**/*.ts'] }));
		fs.mkdirSync(path.join(root, 'src'));
		fs.writeFileSync(path.join(root, 'src', 'main.ts'), 'export const n: number = 1;\n');
		process.chdir(root);
	});

	afterEach(() => {
		process.chdir(cwd);
		vi.restoreAllMocks();
		fs.rmSync(root, { recursive: true, force: true });
	});

	it('skips with a warning instead of failing the build', async () => {
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
		const plugin = vueTypeCheckPlugin({ platform: 'ios' });
		await expect((async () => (plugin.buildStart as unknown as () => unknown)())()).resolves.toBeUndefined();
		expect(warn).toHaveBeenCalledWith("[ns-vite] Skipping type check: the 'vue-tsc' package is not installed.");
	});
});

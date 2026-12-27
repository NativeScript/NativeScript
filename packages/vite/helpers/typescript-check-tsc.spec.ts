import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

vi.mock('./cli-flags.js', () => ({ getCliFlags: () => ({ ios: true }), resolvePlatform: () => 'ios' }));

import { getTscTypeCheckPlugins } from './typescript-check.js';

describe('getTscTypeCheckPlugins', () => {
	let cwd: string;
	let root: string;

	beforeEach(() => {
		cwd = process.cwd();
		root = fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()), 'ns-vite-tsc-check-'));
		fs.writeFileSync(path.join(root, 'package.json'), JSON.stringify({ name: 'tsc-check-app', private: true }));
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

	const run = async (resolveBin: () => string | undefined) => {
		const [plugin] = getTscTypeCheckPlugins({ name: 'fw-tsc', resolveBin }, 'error');
		expect(plugin.name).toBe('ns-fw-tsc-check');
		await (plugin.buildStart as unknown as () => unknown)();
	};

	it('skips with a warning when the checker is not installed', async () => {
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
		await run(() => undefined);
		expect(warn).toHaveBeenCalledWith("[ns-vite] Skipping type check: the 'fw-tsc' package is not installed.");
	});

	it('runs the checker with the tsconfig and the platform module suffixes, and fails the build with it', async () => {
		vi.spyOn(console, 'error').mockImplementation(() => {});
		const bin = path.join(root, 'fw-tsc.cjs');
		fs.writeFileSync(bin, "require('fs').writeFileSync('args.json', JSON.stringify(process.argv.slice(2)));\nprocess.exit(process.env.FW_TSC_EXIT | 0);\n");
		await run(() => bin);
		expect(JSON.parse(fs.readFileSync(path.join(root, 'args.json'), 'utf8'))).toEqual(['--noEmit', '--pretty', '-p', expect.stringContaining('tsconfig.json'), '--moduleSuffixes', '.ios,.native,']);

		vi.stubEnv('FW_TSC_EXIT', '2');
		await expect(run(() => bin)).rejects.toThrow(/fw-tsc/);
		vi.unstubAllEnvs();
	});

	it('is off when type checking is', () => {
		expect(getTscTypeCheckPlugins({ name: 'fw-tsc', resolveBin: () => undefined }, false)).toEqual([]);
	});
});

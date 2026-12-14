import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createServer } from 'vite';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { nsPreBundleEpochPlugin, resolvePreBundleEpoch } from './prebundle-epoch.js';

let tmp: string;

beforeAll(() => {
	tmp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ns-prebundle-epoch-')));
});

afterAll(() => {
	fs.rmSync(tmp, { recursive: true, force: true });
});

describe('resolvePreBundleEpoch', () => {
	let ids = 0;
	const createId = () => `id${++ids}`;

	it('keeps the stored id while earlier pre-bundles exist and makes a new one for a forced rebuild', () => {
		const cacheDir = path.join(tmp, 'unit', '.vite');
		const first = resolvePreBundleEpoch(cacheDir, false, createId);
		fs.mkdirSync(path.join(cacheDir, 'deps'), { recursive: true });
		fs.writeFileSync(path.join(cacheDir, 'deps', '_metadata.json'), '{}');

		expect(resolvePreBundleEpoch(cacheDir, false, createId)).toBe(first);
		const forced = resolvePreBundleEpoch(cacheDir, true, createId);
		expect(forced).not.toBe(first);
		expect(resolvePreBundleEpoch(cacheDir, false, createId)).toBe(forced);
	});

	it('makes a new id when the pre-bundles are gone', () => {
		const cacheDir = path.join(tmp, 'unit-gone', '.vite');
		fs.mkdirSync(path.join(cacheDir, 'deps'), { recursive: true });
		fs.writeFileSync(path.join(cacheDir, 'deps', '_metadata.json'), '{}');
		const first = resolvePreBundleEpoch(cacheDir, false, createId);
		expect(resolvePreBundleEpoch(cacheDir, false, createId)).toBe(first);

		fs.rmSync(path.join(cacheDir, 'deps'), { recursive: true });
		expect(resolvePreBundleEpoch(cacheDir, false, createId)).not.toBe(first);
	});
});

describe('pre-bundle URLs across dev server starts', () => {
	let root: string;

	beforeAll(() => {
		root = path.join(tmp, 'app');
		fs.mkdirSync(path.join(root, 'src'), { recursive: true });
		fs.mkdirSync(path.join(root, 'node_modules', 'dep'), { recursive: true });
		fs.writeFileSync(path.join(root, 'package.json'), JSON.stringify({ name: 'app', type: 'module' }));
		fs.writeFileSync(path.join(root, 'node_modules', 'dep', 'package.json'), JSON.stringify({ name: 'dep', version: '1.0.0', main: 'index.js' }));
		fs.writeFileSync(path.join(root, 'node_modules', 'dep', 'index.js'), 'export const value = 1;\n');
		fs.writeFileSync(path.join(root, 'src', 'main.js'), "import { value } from 'dep';\nexport default value;\n");
	});

	async function preBundleUrl(force: boolean): Promise<string> {
		const server = await createServer({
			root,
			configFile: false,
			logLevel: 'silent',
			appType: 'custom',
			optimizeDeps: { include: ['dep'], noDiscovery: true, force },
			server: { middlewareMode: true, ws: false, watch: null },
			plugins: [nsPreBundleEpochPlugin()],
		});
		try {
			const result = await server.environments.client.transformRequest('/src/main.js');
			const url = /from "(\/node_modules\/\.vite\/deps\/dep\.js\?v=[^"]+)"/.exec(result?.code ?? '')?.[1];
			expect(url).toBeDefined();
			return url!;
		} finally {
			await server.close();
		}
	}

	it('keeps the URLs on a plain restart and changes them after a forced rebuild', async () => {
		await preBundleUrl(false);
		const warm = await preBundleUrl(false);
		expect(await preBundleUrl(false)).toBe(warm);

		await preBundleUrl(true);
		const afterForce = await preBundleUrl(false);
		expect(afterForce).not.toBe(warm);
		expect(await preBundleUrl(false)).toBe(afterForce);
	});
});

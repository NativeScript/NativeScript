import { afterEach, describe, expect, it, vi } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

let tmp: string | undefined;
const cwd = process.cwd();
afterEach(() => {
	process.chdir(cwd);
	if (tmp) fs.rmSync(tmp, { recursive: true, force: true });
	tmp = undefined;
});

const write = (file: string, content: string) => {
	fs.mkdirSync(path.dirname(file), { recursive: true });
	fs.writeFileSync(file, content);
};

async function createResolver(packages: Record<string, { main: string; files: Record<string, string> }>) {
	tmp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ns-package-platform-aliases-')));
	write(path.join(tmp, 'package.json'), JSON.stringify({ name: 'app' }));
	for (const [name, { main, files }] of Object.entries(packages)) {
		const dir = path.join(tmp, 'node_modules', name);
		write(path.join(dir, 'package.json'), JSON.stringify({ name, main }));
		for (const [file, content] of Object.entries(files)) write(path.join(dir, file), content);
	}
	process.chdir(tmp);
	vi.resetModules();
	const { packagePlatformResolverPlugin } = await import('./package-platform-aliases.js');
	const resolveId = packagePlatformResolverPlugin({ tsConfig: null, platform: 'ios' }).resolveId as (this: unknown, id: string) => string | null;
	const nm = path.join(tmp, 'node_modules');
	return {
		nm,
		dev: (id: string) => resolveId.call({ environment: { depsOptimizer: {} } }, id),
		build: (id: string) => resolveId.call({ environment: {} }, id),
	};
}

describe('packagePlatformResolverPlugin', () => {
	it('leaves a CommonJS platform main to the dev optimizer and resolves it for builds', async () => {
		const { nm, dev, build } = await createResolver({
			'cjs-plugin': { main: 'index', files: { 'index.ios.js': "exports.a = require('./common');\n" } },
			'esm-plugin': { main: 'index', files: { 'index.ios.js': 'export const a = 1;\n' } },
		});
		expect(dev('cjs-plugin')).toBeNull();
		expect(build('cjs-plugin')).toBe(path.join(nm, 'cjs-plugin/index.ios.js'));
		expect(dev('cjs-plugin')).toBeNull();
		expect(dev('esm-plugin')).toBe(path.join(nm, 'esm-plugin/index.ios.js'));
		expect(build('esm-plugin')).toBe(path.join(nm, 'esm-plugin/index.ios.js'));
	});

	it("keeps serving a CommonJS platform file Vite's resolver can't reach from main", async () => {
		const { nm, dev } = await createResolver({
			'cjs-plugin': { main: 'index.js', files: { 'index.ios.js': 'exports.a = 1;\n' } },
		});
		expect(dev('cjs-plugin')).toBe(path.join(nm, 'cjs-plugin/index.ios.js'));
	});
});

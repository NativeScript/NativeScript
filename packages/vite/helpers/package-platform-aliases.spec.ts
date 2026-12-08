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
	const resolveId = packagePlatformResolverPlugin({ tsConfig: null, platform: 'ios' }).resolveId as (this: unknown, id: string, importer?: string, options?: object) => Promise<unknown>;
	const nm = path.join(tmp, 'node_modules');
	return { nm, resolveId, resolve: (id: string) => resolveId.call({ environment: {} }, id) };
}

describe('packagePlatformResolverPlugin', () => {
	it("leaves an extensionless main to Vite's resolver, CommonJS or ESM", async () => {
		const { resolve } = await createResolver({
			'cjs-plugin': { main: 'index', files: { 'index.ios.js': "exports.a = require('./common');\n" } },
			'esm-plugin': { main: './index', files: { 'index.ios.js': 'export const a = 1;\n' } },
		});
		expect(await resolve('cjs-plugin')).toBeNull();
		expect(await resolve('esm-plugin')).toBeNull();
	});

	it("rewrites a main whose file is missing to the platform file Vite's resolver can't reach", async () => {
		const { nm, resolve } = await createResolver({
			'cjs-plugin': { main: 'index.js', files: { 'index.ios.js': 'exports.a = 1;\n' } },
		});
		expect(await resolve('cjs-plugin')).toBe(path.join(nm, 'cjs-plugin/index.ios.js'));
	});

	it("resolves a rewritten main through Vite's resolver under a dep optimizer, so it gets the same `?v=` as the package's relative imports", async () => {
		const { nm, resolveId } = await createResolver({
			'cjs-plugin': { main: 'index.js', files: { 'index.ios.js': 'exports.a = 1;\n' } },
		});
		const resolve = vi.fn(async (id: string) => ({ id: `${id}?v=abc` }));
		const resolved = await resolveId.call({ environment: { depsOptimizer: {} }, resolve }, 'cjs-plugin', '/app/src/main.ts', {});
		expect(resolve).toHaveBeenCalledWith(path.join(nm, 'cjs-plugin/index.ios.js'), '/app/src/main.ts', expect.objectContaining({ skipSelf: true }));
		expect(resolved).toEqual({ id: `${path.join(nm, 'cjs-plugin/index.ios.js')}?v=abc` });
	});
});

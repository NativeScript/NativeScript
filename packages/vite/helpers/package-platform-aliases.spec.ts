import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'fs';
import { tmpdir } from 'os';
import path from 'path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

describe('packagePlatformResolverPlugin', () => {
	let root: string;
	let cwd: ReturnType<typeof vi.spyOn>;
	let entry: string;

	beforeEach(() => {
		root = mkdtempSync(path.join(tmpdir(), 'ns-package-platform-'));
		const pkgDir = path.join(root, 'node_modules', 'platform-plugin');
		mkdirSync(pkgDir, { recursive: true });
		writeFileSync(path.join(pkgDir, 'package.json'), JSON.stringify({ name: 'platform-plugin', main: 'index' }));
		writeFileSync(path.join(pkgDir, 'index.ios.js'), '');
		entry = path.join(pkgDir, 'index.ios.js');
		cwd = vi.spyOn(process, 'cwd').mockReturnValue(root);
		vi.resetModules();
	});

	afterEach(() => {
		cwd.mockRestore();
		rmSync(root, { recursive: true, force: true });
	});

	const load = async () => (await import('./package-platform-aliases.js')).packagePlatformResolverPlugin({ tsConfig: null, platform: 'ios' }) as any;

	it("resolves a platform-main package through Vite's resolver under a dep optimizer, so it gets the same `?v=` as the package's relative imports", async () => {
		const plugin = await load();
		const resolve = vi.fn(async (id: string) => ({ id: `${id}?v=abc` }));
		const resolved = await plugin.resolveId.call({ environment: { depsOptimizer: {} }, resolve }, 'platform-plugin', '/app/src/main.ts', {});
		expect(resolve).toHaveBeenCalledWith(expect.stringMatching(/index\.ios\.js$/), '/app/src/main.ts', expect.objectContaining({ skipSelf: true }));
		expect(resolved).toEqual({ id: `${resolve.mock.calls[0][0]}?v=abc` });
	});

	it('returns the platform file as is without a dep optimizer (builds)', async () => {
		const plugin = await load();
		const resolved = await plugin.resolveId.call({ environment: {} }, 'platform-plugin', '/app/src/main.ts', {});
		expect(resolved).toMatch(/node_modules\/platform-plugin\/index\.ios\.js$/);
		expect(path.resolve(resolved)).toBe(path.resolve(entry));
	});
});

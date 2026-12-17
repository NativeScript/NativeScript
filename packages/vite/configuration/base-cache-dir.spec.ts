import path from 'node:path';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { mergeConfig } from 'vite';

vi.mock('../helpers/cli-flags.js', () => ({
	getCliFlags: vi.fn(() => ({})),
}));

import { getCliFlags } from '../helpers/cli-flags.js';

describe('baseConfig cache directory', () => {
	const projectRoot = path.resolve(import.meta.dirname, '..');
	let baseConfig: typeof import('./base.js').baseConfig;

	beforeAll(async () => {
		vi.spyOn(process, 'cwd').mockReturnValue(projectRoot);
		({ baseConfig } = await import('./base.js'));
	});

	afterAll(() => {
		vi.restoreAllMocks();
	});

	function cacheDirFor(flags: Record<string, unknown>): string | undefined {
		vi.mocked(getCliFlags).mockReturnValue(flags as any);
		return baseConfig({ mode: 'development', flavor: 'typescript' }).cacheDir;
	}

	it('keeps each platform in a cache of its own', () => {
		expect(cacheDirFor({ ios: true })).toBe(path.join(projectRoot, 'node_modules', '.vite', 'ios'));
		expect(cacheDirFor({ android: true })).toBe(path.join(projectRoot, 'node_modules', '.vite', 'android'));
		expect(cacheDirFor({ visionos: true })).toBe(path.join(projectRoot, 'node_modules', '.vite', 'visionos'));
		expect(cacheDirFor({ tvos: true })).toBe(path.join(projectRoot, 'node_modules', '.vite', 'tvos'));
	});

	it("leaves Vite's default without a platform, and yields to the app's own cacheDir", () => {
		expect(cacheDirFor({})).toBeUndefined();
		vi.mocked(getCliFlags).mockReturnValue({ ios: true } as any);
		expect(mergeConfig(baseConfig({ mode: 'development', flavor: 'typescript' }), { cacheDir: '/custom' }).cacheDir).toBe('/custom');
	});
});

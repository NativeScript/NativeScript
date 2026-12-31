import os from 'node:os';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { isOfflineFallbackBuild, nativescriptDevServer, offlineFallbackBuildOutputPlugin, readDevServerOptions, resolveBootFromFiles, resolveOfflineFallback } from './dev-server-options.js';

describe('nativescriptDevServer', () => {
	it('carries its options to the HMR plugins through the resolved config, the last plugin winning', () => {
		const plugins = [{ name: 'other' }, nativescriptDevServer({ offlineFallback: 'off' }), nativescriptDevServer({ offlineFallback: 'build' })];
		expect(readDevServerOptions({ plugins } as any)).toEqual({ offlineFallback: 'build' });
		expect(readDevServerOptions({ plugins: [] } as any)).toEqual({});
	});

	it('keeps an option a later plugin leaves undefined', () => {
		const plugins = [nativescriptDevServer({ offlineFallback: 'off' }), nativescriptDevServer({ offlineFallback: undefined, bootFromFiles: true })];
		expect(readDevServerOptions({ plugins } as any)).toEqual({ offlineFallback: 'off', bootFromFiles: true });
	});
});

describe('resolveOfflineFallback', () => {
	it('takes --env.offlineFallback, then NS_VITE_OFFLINE_FALLBACK, then the option, then the snapshot', () => {
		expect(resolveOfflineFallback('build', { offlineFallback: 'off' }, { NS_VITE_OFFLINE_FALLBACK: 'snapshot' })).toBe('off');
		expect(resolveOfflineFallback('build', {}, { NS_VITE_OFFLINE_FALLBACK: 'off' })).toBe('off');
		expect(resolveOfflineFallback('build', {}, {})).toBe('build');
		expect(resolveOfflineFallback(undefined, {}, {})).toBe('snapshot');
	});

	it('ignores a value it does not know', () => {
		expect(resolveOfflineFallback('build', { offlineFallback: true }, { NS_VITE_OFFLINE_FALLBACK: 'full' })).toBe('build');
		expect(resolveOfflineFallback('bogus' as any, {}, {})).toBe('snapshot');
	});
});

describe('resolveBootFromFiles', () => {
	it('takes --env.bootFromFiles, then NS_VITE_BOOT_FROM_FILES, then the option, then false', () => {
		expect(resolveBootFromFiles(false, { bootFromFiles: true }, { NS_VITE_BOOT_FROM_FILES: '0' })).toBe(true);
		expect(resolveBootFromFiles(true, { bootFromFiles: 'false' }, {})).toBe(false);
		expect(resolveBootFromFiles(false, {}, { NS_VITE_BOOT_FROM_FILES: '1' })).toBe(true);
		expect(resolveBootFromFiles(true, {}, { NS_VITE_BOOT_FROM_FILES: 'sometimes' })).toBe(true);
		expect(resolveBootFromFiles(undefined, {}, {})).toBe(false);
	});
});

describe('isOfflineFallbackBuild', () => {
	it('is set only in the build the dev server runs', () => {
		expect(isOfflineFallbackBuild({ NS_VITE_OFFLINE_FALLBACK_BUILD: '1' })).toBe(true);
		expect(isOfflineFallbackBuild({})).toBe(false);
	});
});

describe('offlineFallbackBuildOutputPlugin', () => {
	it("keeps the fallback build in its directory, unemptied, over the app config's own build options", async () => {
		const { resolveConfig } = await import('vite');
		const outDir = path.join(os.tmpdir(), 'ns-vite-dev-snapshot');
		const config = await resolveConfig({ configFile: false, logLevel: 'silent', build: { outDir: 'dist', emptyOutDir: true }, plugins: [offlineFallbackBuildOutputPlugin(outDir), { name: 'app', config: () => ({ build: { outDir: 'app-dist' } }) }] }, 'build');
		expect(config.build.outDir).toBe(outDir);
		expect(config.build.emptyOutDir).toBe(false);
	});
});

import { describe, expect, it } from 'vitest';
import { devServerOptionPlugins, isOfflineFallbackBuild, nativescriptDevServer, readDevServerOptions, resolveOfflineFallback } from './dev-server-options.js';

describe('nativescriptDevServer', () => {
	it('carries its options to the HMR plugins through the resolved config, the last plugin winning', () => {
		const plugins = [{ name: 'other' }, nativescriptDevServer({ offlineFallback: 'off' }), nativescriptDevServer({ offlineFallback: 'build' })];
		expect(readDevServerOptions({ plugins } as any)).toEqual({ offlineFallback: 'build' });
		expect(readDevServerOptions({ plugins: [] } as any)).toEqual({});
	});

	it('is what a flavor config adds for its own dev server options', () => {
		expect(devServerOptionPlugins({})).toEqual([]);
		expect(readDevServerOptions({ plugins: devServerOptionPlugins({ offlineFallback: 'build' }) } as any)).toEqual({ offlineFallback: 'build' });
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

describe('isOfflineFallbackBuild', () => {
	it('is set only in the build the dev server runs', () => {
		expect(isOfflineFallbackBuild({ NS_VITE_OFFLINE_FALLBACK_BUILD: '1' })).toBe(true);
		expect(isOfflineFallbackBuild({})).toBe(false);
	});
});

import { describe, expect, it } from 'vitest';

import { getGlobalDefines, isHmrProgressOverlayEnabled } from './global-defines.js';

describe('isHmrProgressOverlayEnabled (NS_VITE_PROGRESS_OVERLAY)', () => {
	it('defaults to enabled when the env var is unset', () => {
		expect(isHmrProgressOverlayEnabled({} as any)).toBe(true);
	});

	it('treats an empty string as enabled (default)', () => {
		expect(isHmrProgressOverlayEnabled({ NS_VITE_PROGRESS_OVERLAY: '' } as any)).toBe(true);
	});

	it('treats whitespace as enabled (defensive default — typical user typo)', () => {
		expect(isHmrProgressOverlayEnabled({ NS_VITE_PROGRESS_OVERLAY: '   ' } as any)).toBe(true);
	});

	it("disables when explicitly set to '0', 'false', 'off', or 'no'", () => {
		for (const value of ['0', 'false', 'off', 'no']) {
			expect(isHmrProgressOverlayEnabled({ NS_VITE_PROGRESS_OVERLAY: value } as any)).toBe(false);
		}
	});

	it('disables case-insensitively (NS_VITE_PROGRESS_OVERLAY=FALSE works the same as =false)', () => {
		expect(isHmrProgressOverlayEnabled({ NS_VITE_PROGRESS_OVERLAY: 'FALSE' } as any)).toBe(false);
		expect(isHmrProgressOverlayEnabled({ NS_VITE_PROGRESS_OVERLAY: 'Off' } as any)).toBe(false);
	});

	it("treats truthy spellings ('1', 'true') as enabled", () => {
		// We intentionally don't try to enable from these — the default
		// IS enabled — but we also must not accidentally interpret them
		// as falsy. This pins the policy.
		expect(isHmrProgressOverlayEnabled({ NS_VITE_PROGRESS_OVERLAY: '1' } as any)).toBe(true);
		expect(isHmrProgressOverlayEnabled({ NS_VITE_PROGRESS_OVERLAY: 'true' } as any)).toBe(true);
	});

	it('trims surrounding whitespace before classifying', () => {
		expect(isHmrProgressOverlayEnabled({ NS_VITE_PROGRESS_OVERLAY: '  0  ' } as any)).toBe(false);
	});
});

describe('getGlobalDefines — webpack compatibility', () => {
	it('leaves __non_webpack_require__ to nonWebpackRequirePlugin', () => {
		const defines = getGlobalDefines({ platform: 'android', targetMode: 'development', verbose: false, flavor: 'angular' });
		expect(defines).not.toHaveProperty('__non_webpack_require__');
	});
});

describe('windows platform defines', () => {
	it('mirrors webpack: __WINDOWS__ and global.isWindows in the Vite define map', () => {
		const defines = getGlobalDefines({ platform: 'windows', targetMode: 'development', verbose: false, flavor: 'typescript' }) as Record<string, unknown>;
		expect(defines.__WINDOWS__).toBe('true');
		expect(defines['global.isWindows']).toBe('true');
		expect(defines.__ANDROID__).toBe('false');
		expect(defines.__IOS__).toBe('false');
		expect(defines.__VISIONOS__).toBe('false');
		expect(defines.__APPLE__).toBe('false');
		expect(defines['global.isIOS']).toBe('false');
		expect(defines['global.isAndroid']).toBe('false');
	});

	it('keeps __WINDOWS__ false on the existing platforms', () => {
		for (const platform of ['android', 'ios', 'visionos']) {
			const defines = getGlobalDefines({ platform, targetMode: 'development', verbose: false, flavor: 'typescript' }) as Record<string, unknown>;
			expect(defines.__WINDOWS__).toBe('false');
			expect(defines['global.isWindows']).toBe('false');
		}
	});
});

describe('linux platform defines', () => {
	it('sets __LINUX__ and global.isLinux, and no other platform', () => {
		const defines = getGlobalDefines({ platform: 'linux', targetMode: 'development', verbose: false, flavor: 'typescript' }) as Record<string, unknown>;
		expect(defines.__LINUX__).toBe('true');
		expect(defines['global.isLinux']).toBe('true');
		expect(defines.__WINDOWS__).toBe('false');
		expect(defines.__ANDROID__).toBe('false');
		expect(defines.__APPLE__).toBe('false');
	});

	it('keeps __LINUX__ false on the other platforms', () => {
		for (const platform of ['android', 'ios', 'visionos', 'windows']) {
			const defines = getGlobalDefines({ platform, targetMode: 'development', verbose: false, flavor: 'typescript' }) as Record<string, unknown>;
			expect(defines.__LINUX__).toBe('false');
			expect(defines['global.isLinux']).toBe('false');
		}
	});
});

describe('xbox platform defines', () => {
	it('sets __XBOX__ and counts Xbox as Windows', () => {
		const defines = getGlobalDefines({ platform: 'xbox', targetMode: 'development', verbose: false, flavor: 'typescript' }) as Record<string, unknown>;
		expect(defines.__XBOX__).toBe('true');
		expect(defines.__WINDOWS__).toBe('true');
		expect(defines['global.isWindows']).toBe('true');
		expect(defines.__LINUX__).toBe('false');
		expect(defines.__ANDROID__).toBe('false');
		expect(defines.__APPLE__).toBe('false');
	});

	it('keeps __XBOX__ false on the other platforms', () => {
		for (const platform of ['android', 'ios', 'visionos', 'windows', 'linux']) {
			const defines = getGlobalDefines({ platform, targetMode: 'development', verbose: false, flavor: 'typescript' }) as Record<string, unknown>;
			expect(defines.__XBOX__).toBe('false');
		}
	});
});

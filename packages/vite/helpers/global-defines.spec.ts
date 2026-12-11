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

describe('getGlobalDefines — platform flags', () => {
	const flags = (platform: string) => {
		const defines = getGlobalDefines({ platform, targetMode: 'development', verbose: false, flavor: 'typescript' });
		return {
			__ANDROID__: defines.__ANDROID__,
			__IOS__: defines.__IOS__,
			__VISIONOS__: defines.__VISIONOS__,
			__TVOS__: defines.__TVOS__,
			__APPLE__: defines.__APPLE__,
			'global.isAndroid': defines['global.isAndroid'],
			'global.isIOS': defines['global.isIOS'],
			'global.isTvOS': defines['global.isTvOS'],
		};
	};

	it('marks tvOS as an Apple platform that is not iOS', () => {
		expect(flags('tvos')).toEqual({ __ANDROID__: 'false', __IOS__: 'false', __VISIONOS__: 'false', __TVOS__: 'true', __APPLE__: 'true', 'global.isAndroid': 'false', 'global.isIOS': 'true', 'global.isTvOS': 'true' });
	});

	it('leaves __TVOS__ off on the other platforms', () => {
		expect(flags('ios')).toEqual({ __ANDROID__: 'false', __IOS__: 'true', __VISIONOS__: 'false', __TVOS__: 'false', __APPLE__: 'true', 'global.isAndroid': 'false', 'global.isIOS': 'true', 'global.isTvOS': 'false' });
		expect(flags('visionos')).toEqual({ __ANDROID__: 'false', __IOS__: 'false', __VISIONOS__: 'true', __TVOS__: 'false', __APPLE__: 'true', 'global.isAndroid': 'false', 'global.isIOS': 'true', 'global.isTvOS': 'false' });
		expect(flags('android')).toEqual({ __ANDROID__: 'true', __IOS__: 'false', __VISIONOS__: 'false', __TVOS__: 'false', __APPLE__: 'false', 'global.isAndroid': 'true', 'global.isIOS': 'false', 'global.isTvOS': 'false' });
	});
});

describe('getGlobalDefines — webpack compatibility', () => {
	it('leaves __non_webpack_require__ to nonWebpackRequirePlugin', () => {
		const defines = getGlobalDefines({ platform: 'android', targetMode: 'development', verbose: false, flavor: 'angular' });
		expect(defines).not.toHaveProperty('__non_webpack_require__');
	});
});

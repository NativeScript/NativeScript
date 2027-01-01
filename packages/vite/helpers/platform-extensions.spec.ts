import { describe, expect, it } from 'vitest';
import { getPlatformExtensions, getPlatformSuffixes } from './platform-extensions.js';

describe('getPlatformExtensions', () => {
	it('puts every platform variant ahead of every generic extension', () => {
		expect(getPlatformExtensions('ios')).toEqual(['.ios.tsx', '.ios.jsx', '.ios.ts', '.ios.js', '.tsx', '.jsx', '.ts', '.js', '.mjs', '.json']);
		expect(getPlatformExtensions('android')).toEqual(['.android.tsx', '.android.jsx', '.android.ts', '.android.js', '.tsx', '.jsx', '.ts', '.js', '.mjs', '.json']);
		expect(getPlatformExtensions('windows')).toEqual(['.windows.tsx', '.windows.jsx', '.windows.ts', '.windows.js', '.tsx', '.jsx', '.ts', '.js', '.mjs', '.json']);
		expect(getPlatformExtensions('linux')).toEqual(['.linux.tsx', '.linux.jsx', '.linux.ts', '.linux.js', '.tsx', '.jsx', '.ts', '.js', '.mjs', '.json']);
	});

	it('resolves .visionos files, then .ios files, then generic files on visionOS', () => {
		expect(getPlatformExtensions('visionos')).toEqual(['.visionos.tsx', '.visionos.jsx', '.visionos.ts', '.visionos.js', '.ios.tsx', '.ios.jsx', '.ios.ts', '.ios.js', '.tsx', '.jsx', '.ts', '.js', '.mjs', '.json']);
	});

	it('resolves .tvos files, then .ios files, then generic files on tvOS', () => {
		expect(getPlatformExtensions('tvos')).toEqual(['.tvos.tsx', '.tvos.jsx', '.tvos.ts', '.tvos.js', '.ios.tsx', '.ios.jsx', '.ios.ts', '.ios.js', '.tsx', '.jsx', '.ts', '.js', '.mjs', '.json']);
	});

	it('resolves .xbox files, then .windows files, on Xbox', () => {
		expect(getPlatformExtensions('xbox')).toEqual(['.xbox.tsx', '.xbox.jsx', '.xbox.ts', '.xbox.js', '.windows.tsx', '.windows.jsx', '.windows.ts', '.windows.js', '.tsx', '.jsx', '.ts', '.js', '.mjs', '.json']);
	});

	it('has no platform variants for an unknown platform', () => {
		expect(getPlatformExtensions('web')).toEqual(['.tsx', '.jsx', '.ts', '.js', '.mjs', '.json']);
	});
});

describe('getPlatformSuffixes', () => {
	it('lists the file-variant suffixes of each platform, most specific first', () => {
		expect(getPlatformSuffixes('ios')).toEqual(['ios']);
		expect(getPlatformSuffixes('android')).toEqual(['android']);
		expect(getPlatformSuffixes('visionos')).toEqual(['visionos', 'ios']);
		expect(getPlatformSuffixes('tvos')).toEqual(['tvos', 'ios']);
		expect(getPlatformSuffixes(undefined)).toEqual([]);
	});
});

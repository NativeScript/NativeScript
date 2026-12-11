import { afterEach, describe, expect, it } from 'vitest';
import { resolvePlatform } from './cli-flags.js';

describe('resolvePlatform', () => {
	const original = process.env.NATIVESCRIPT_BUNDLER_ENV;

	afterEach(() => {
		if (original === undefined) delete process.env.NATIVESCRIPT_BUNDLER_ENV;
		else process.env.NATIVESCRIPT_BUNDLER_ENV = original;
	});

	it('resolves each platform flag', () => {
		delete process.env.NATIVESCRIPT_BUNDLER_ENV;
		expect(resolvePlatform({ android: true })).toBe('android');
		expect(resolvePlatform({ ios: true })).toBe('ios');
		expect(resolvePlatform({ visionos: true })).toBe('visionos');
		expect(resolvePlatform({ tvos: true })).toBe('tvos');
		expect(resolvePlatform({})).toBeUndefined();
	});

	it('lets visionOS and tvOS win over an ios flag in the same run', () => {
		delete process.env.NATIVESCRIPT_BUNDLER_ENV;
		expect(resolvePlatform({ ios: true, visionos: true })).toBe('visionos');
		expect(resolvePlatform({ ios: true, tvos: true })).toBe('tvos');
	});

	it('prefers the CLI bundler env over argv flags', () => {
		process.env.NATIVESCRIPT_BUNDLER_ENV = JSON.stringify({ tvos: true });
		expect(resolvePlatform({ ios: true })).toBe('tvos');
	});
});

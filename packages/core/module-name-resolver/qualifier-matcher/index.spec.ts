import { describe, expect, it } from 'vitest';
import { ModuleNameResolver } from '../index';
import type { PlatformContext } from './index';

const iosPhone: PlatformContext = { width: 390, height: 844, os: 'iOS', deviceType: 'Phone' };
const iosPhoneLand: PlatformContext = { width: 844, height: 390, os: 'iOS', deviceType: 'Phone' };
const iosTablet: PlatformContext = { width: 820, height: 1180, os: 'iOS', deviceType: 'Tablet' };
const androidPhone: PlatformContext = { width: 411, height: 891, os: 'Android', deviceType: 'Phone' };
const androidPhoneLand: PlatformContext = { width: 891, height: 411, os: 'Android', deviceType: 'Phone' };
const androidTablet: PlatformContext = { width: 800, height: 1280, os: 'Android', deviceType: 'Tablet' };
const tvos: PlatformContext = { width: 1920, height: 1080, os: 'tvOS', deviceType: 'Tablet' };

function minSide(os: string, side: number): PlatformContext {
	return { width: side, height: side + 400, os, deviceType: 'Tablet' };
}

function resolve(files: string[], context: PlatformContext, path: string, ext = 'xml'): string | null {
	return new ModuleNameResolver(context, () => files).resolveModuleName(path, ext);
}

describe('module name resolution on iOS and Android', () => {
	describe('platform vs unqualified', () => {
		const all = ['main-page.xml', 'main-page.ios.xml', 'main-page.android.xml'];

		it.each([
			['iOS', iosPhone, all, 'main-page.ios.xml'],
			['Android', androidPhone, all, 'main-page.android.xml'],
			['iOS without an .ios file', iosPhone, ['main-page.xml', 'main-page.android.xml'], 'main-page.xml'],
			['Android without an .android file', androidPhone, ['main-page.xml', 'main-page.ios.xml'], 'main-page.xml'],
			['Android with only an .ios file', androidPhone, ['main-page.ios.xml'], null],
			['iOS with only an .android file', iosPhone, ['main-page.android.xml'], null],
			['iOS ignoring a .tvos file', iosPhone, ['main-page.xml', 'main-page.tvos.xml'], 'main-page.xml'],
			['Android ignoring a .tvos file', androidPhone, ['main-page.xml', 'main-page.tvos.xml'], 'main-page.xml'],
		])('%s', (_name, context, files, expected) => {
			expect(resolve(files, context, 'main-page')).toBe(expected);
		});

		it('strips qualifiers from the requested path', () => {
			expect(resolve(all, iosPhone, 'main-page.android')).toBe('main-page.ios.xml');
			expect(resolve(all, androidPhone, 'main-page.ios')).toBe('main-page.android.xml');
		});

		it('resolves names that merely contain a platform word', () => {
			const files = ['views/my.tvoshow.xml', 'views/my.tvoshow.ios.xml'];
			expect(resolve(files, iosPhone, 'views/my.tvoshow')).toBe('views/my.tvoshow.ios.xml');
			expect(resolve(files, androidPhone, 'views/my.tvoshow')).toBe('views/my.tvoshow.xml');
		});
	});

	describe('orientation combined with the platform', () => {
		const files = ['p.xml', 'p.land.xml', 'p.port.xml', 'p.ios.xml', 'p.land.ios.xml', 'p.android.xml', 'p.port.android.xml'];

		it.each([
			['iOS portrait', iosPhone, 'p.port.xml'],
			['iOS landscape', iosPhoneLand, 'p.land.ios.xml'],
			['Android portrait', androidPhone, 'p.port.android.xml'],
			['Android landscape', androidPhoneLand, 'p.land.xml'],
		])('%s', (_name, context, expected) => {
			expect(resolve(files, context, 'p')).toBe(expected);
		});
	});

	describe('minWH combined with the platform', () => {
		const files = ['h.xml', 'h.minWH600.xml', 'h.minWH600.ios.xml', 'h.minW700.xml', 'h.minH900.android.xml', 'h.ios.xml'];

		it.each([
			['iOS phone', iosPhone, 'h.ios.xml'],
			['iOS tablet', iosTablet, 'h.minWH600.ios.xml'],
			['Android phone', androidPhone, 'h.xml'],
			['Android tablet', androidTablet, 'h.minWH600.xml'],
		])('%s', (_name, context, expected) => {
			expect(resolve(files, context, 'h')).toBe(expected);
		});
	});

	describe('minW combined with the platform', () => {
		const files = ['w.xml', 'w.minW500.xml', 'w.minW500.android.xml', 'w.ios.xml'];

		it.each([
			['iOS phone', iosPhone, 'w.ios.xml'],
			['iOS tablet', iosTablet, 'w.minW500.xml'],
			['Android phone', androidPhone, 'w.xml'],
			['Android tablet', androidTablet, 'w.minW500.android.xml'],
		])('%s', (_name, context, expected) => {
			expect(resolve(files, context, 'w')).toBe(expected);
		});
	});

	describe('minH combined with the platform', () => {
		const files = ['t.xml', 't.minH800.ios.xml', 't.minH1000.xml'];

		it.each([
			['iOS phone', iosPhone, 't.minH800.ios.xml'],
			['iOS tablet', iosTablet, 't.minH800.ios.xml'],
			['Android phone', androidPhone, 't.xml'],
			['Android tablet', androidTablet, 't.minH1000.xml'],
		])('%s', (_name, context, expected) => {
			expect(resolve(files, context, 't')).toBe(expected);
		});
	});

	describe('close minWH values around a platform-qualified file', () => {
		const files = ['c.xml', 'c.minWH599.xml', 'c.minWH600.ios.xml', 'c.minWH601.xml'];

		it.each([
			['iOS, min side 599', minSide('iOS', 599), 'c.minWH599.xml'],
			['iOS, min side 600', minSide('iOS', 600), 'c.minWH600.ios.xml'],
			['iOS, min side 601', minSide('iOS', 601), 'c.minWH600.ios.xml'],
			['Android, min side 599', minSide('Android', 599), 'c.minWH599.xml'],
			['Android, min side 600', minSide('Android', 600), 'c.minWH599.xml'],
			['Android, min side 601', minSide('Android', 601), 'c.minWH601.xml'],
		])('%s', (_name, context, expected) => {
			expect(resolve(files, context, 'c')).toBe(expected);
		});

		it.each([
			['min side 600', minSide('iOS', 600), 'd.minWH600.ios.xml'],
			['min side 601', minSide('iOS', 601), 'd.minWH601.ios.xml'],
		])('prefers the closest of two .ios minWH files, %s', (_name, context, expected) => {
			expect(resolve(['d.ios.xml', 'd.minWH600.ios.xml', 'd.minWH601.ios.xml'], context, 'd')).toBe(expected);
		});
	});
});

describe('module name resolution on tvOS', () => {
	it.each([
		['.tvos beats .ios', ['m.xml', 'm.ios.xml', 'm.tvos.xml', 'm.android.xml'], 'm.tvos.xml'],
		['.ios is the fallback', ['m.xml', 'm.ios.xml', 'm.android.xml'], 'm.ios.xml'],
		['.android is rejected', ['m.xml', 'm.android.xml'], 'm.xml'],
		['.android alone resolves nothing', ['m.android.xml'], null],
	])('%s', (_name, files, expected) => {
		expect(resolve(files, tvos, 'm')).toBe(expected);
	});
});

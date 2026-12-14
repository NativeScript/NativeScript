import { isNativeESClassesEnabled } from '../../src/helpers/nativeESClasses';

describe('isNativeESClassesEnabled', () => {
	afterEach(() => {
		delete process.env.NS_NATIVE_ES_CLASSES;
	});

	it('is disabled by default', () => {
		expect(isNativeESClassesEnabled('ios', {})).toBe(false);
	});

	it.each(['ios', 'visionos', 'tvos'])(
		'is enabled on %s by --env.nativeESClasses',
		(platform) => {
			expect(
				isNativeESClassesEnabled(platform, { nativeESClasses: true }),
			).toBe(true);
		},
	);

	it.each(['ios', 'visionos', 'tvos'])(
		'is enabled on %s by NS_NATIVE_ES_CLASSES',
		(platform) => {
			process.env.NS_NATIVE_ES_CLASSES = '1';
			expect(isNativeESClassesEnabled(platform, {})).toBe(true);
		},
	);

	it('never applies to Android', () => {
		process.env.NS_NATIVE_ES_CLASSES = '1';
		expect(isNativeESClassesEnabled('android', { nativeESClasses: true })).toBe(
			false,
		);
	});

	it.each(['0', 'false', 'FALSE'])(
		'is disabled by NS_NATIVE_ES_CLASSES=%s over --env.nativeESClasses',
		(value) => {
			process.env.NS_NATIVE_ES_CLASSES = value;
			expect(isNativeESClassesEnabled('ios', { nativeESClasses: true })).toBe(
				false,
			);
		},
	);
});

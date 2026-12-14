// Load the platform Font first: font-common and font.<platform> import each other.
import './font';
import { getNumericFontWeight } from './font-common';

describe('getNumericFontWeight', () => {
	it.each([
		[undefined, 400],
		[null, 400],
		['normal', 400],
		['bold', 700],
		['600', 600],
		[300, 300],
		['heavy', 400],
		[Number.NaN, 400],
	])('maps %j to %d', (weight, expected) => {
		expect(getNumericFontWeight(weight as any)).toBe(expected);
	});
});

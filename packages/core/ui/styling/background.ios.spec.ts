import { describe, it, expect } from 'vitest';

import { Background } from './background-common';
import { ios } from './background';
import { CoreTypes } from '../../core-types';

function background(cornerShape: CoreTypes.IOSCornerShapeType, radius: number): Background {
	const b = new Background();
	b.cornerShape = cornerShape;
	b.borderTopWidth = b.borderRightWidth = b.borderBottomWidth = b.borderLeftWidth = 2;
	b.borderTopLeftRadius = b.borderTopRightRadius = b.borderBottomRightRadius = b.borderBottomLeftRadius = radius;

	return b;
}

describe('ios.drawsCornersNatively', () => {
	it('masks a rounded squircle', () => {
		expect(ios.drawsCornersNatively(background('squircle', 8))).toBe(false);
	});

	it('draws a squircle without radius natively, since its corners are square', () => {
		expect(ios.drawsCornersNatively(background('squircle', 0))).toBe(true);
	});

	it('draws round and continuous corners natively', () => {
		expect(ios.drawsCornersNatively(background('round', 8))).toBe(true);
		expect(ios.drawsCornersNatively(background('continuous', 8))).toBe(true);
	});

	it('never draws non-uniform borders natively', () => {
		const nonUniform = background('round', 0).withBorderTopWidth(4);

		expect(ios.drawsCornersNatively(nonUniform)).toBe(false);
	});
});

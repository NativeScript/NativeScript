import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

import { Background } from './background-common';
import { ios } from './background';
import { CoreTypes } from '../../core-types';
import { layout } from '../../utils';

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

type PathOp = [string, ...number[]];

function stubCoreGraphics(): void {
	const record =
		(name: string) =>
		(path: { ops: PathOp[] }, _transform: unknown, ...args: number[]) =>
			path.ops.push([name, ...args]);

	vi.stubGlobal('CGPathCreateMutable', () => ({ ops: [] }));
	vi.stubGlobal('CGPathMoveToPoint', record('move'));
	vi.stubGlobal('CGPathAddLineToPoint', record('line'));
	vi.stubGlobal('CGPathAddCurveToPoint', record('curve'));
	vi.stubGlobal('CGPathAddArcToPoint', record('arcTo'));
	vi.stubGlobal('CGPathAddArc', record('arc'));
	vi.stubGlobal('CGPathAddRect', (path: { ops: PathOp[] }) => path.ops.push(['rect']));
	vi.stubGlobal('CGPathCloseSubpath', () => {});
	vi.stubGlobal('CGRectMake', (x: number, y: number, width: number, height: number) => ({ origin: { x, y }, size: { width, height } }));
	vi.stubGlobal('CGAffineTransformMake', () => ({}));
}

function squircleView(radius: number, widths: [number, number, number, number]): any {
	const b = new Background();
	b.cornerShape = 'squircle';
	b.borderTopLeftRadius = b.borderTopRightRadius = b.borderBottomRightRadius = b.borderBottomLeftRadius = layout.toDevicePixels(radius);
	[b.borderTopWidth, b.borderRightWidth, b.borderBottomWidth, b.borderLeftWidth] = widths.map((w) => layout.toDevicePixels(w));

	return { style: { backgroundInternal: b } };
}

const bounds: any = { origin: { x: 0, y: 0 }, size: { width: 100, height: 100 } };

describe('iOS squircle corner paths', () => {
	beforeEach(stubCoreGraphics);
	afterEach(() => vi.unstubAllGlobals());

	it('draws each outer corner as two cubics meeting on the superellipse diagonal', () => {
		const { ops } = ios.generateNonUniformBorderOuterClipRoundedPath(squircleView(20, [0, 0, 0, 0]), bounds);

		expect(ops.filter(([name]) => name === 'arcTo')).toHaveLength(0);
		expect(ops.filter(([name]) => name === 'curve')).toHaveLength(8);

		// Top-right corner: center (80, 20), radius 20; |x|^4 + |y|^4 = r^4 on the diagonal.
		const diagonal = 20 * Math.pow(0.5, 0.25);
		const [, , , , , x, y] = ops.find(([name]) => name === 'curve');
		expect(x).toBeCloseTo(80 + diagonal, 4);
		expect(y).toBeCloseTo(20 - diagonal, 4);
	});

	it('draws an inner corner whose radius clamps to 0 on one axis as a straight edge', () => {
		// The right border is wider than the radius, so the bottom-right inner corner has xRadius 0, yRadius 18.
		const { ops } = ios.generateNonUniformBorderInnerClipRoundedPath(squircleView(20, [2, 24, 2, 2]), bounds);
		const curves = ops.filter(([name]) => name === 'curve');
		const bottomRight = curves.slice(2, 4).flatMap(([, ...points]) => points);

		for (let i = 0; i < bottomRight.length; i += 2) {
			expect(bottomRight[i]).toBeCloseTo(76, 6);
		}
		expect(bottomRight.slice(-2)).toEqual([76, 98]);
	});
});

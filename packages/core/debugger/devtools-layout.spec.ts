import { describe, it, expect, vi, beforeEach } from 'vitest';

const state = vi.hoisted(() => ({ root: undefined as any }));

vi.mock('../utils/layout-helper', () => ({
	layout: { toDeviceIndependentPixels: (px: number) => px / 2 },
}));

vi.mock('./devtools-elements.common', () => ({
	getAppRootView: () => state.root,
	getViewById: () => undefined,
}));

vi.mock('./devtools-screen', () => ({
	getMargins: (view: any) => view.margins,
}));

import { getBoxModel, getHighlightBands, getViewAtLocation, getViewBoxes, toQuad } from './devtools-layout';

interface FakeViewOptions {
	name: string;
	x: number;
	y: number;
	width: number;
	height: number;
	/** Device pixels, as layout stores them. */
	margin?: number[];
	border?: number[];
	padding?: number[];
	children?: any[];
	visibility?: string;
	modals?: any[];
}

function fakeView(o: FakeViewOptions) {
	const [mt, mr, mb, ml] = o.margin ?? [0, 0, 0, 0];
	const [bt, br, bb, bl] = o.border ?? [0, 0, 0, 0];
	const [pt, pr, pb, pl] = o.padding ?? [0, 0, 0, 0];

	return {
		name: o.name,
		isLoaded: true,
		isCollapsed: false,
		visibility: o.visibility ?? 'visible',
		margins: { top: mt, right: mr, bottom: mb, left: ml },
		effectiveBorderTopWidth: bt,
		effectiveBorderRightWidth: br,
		effectiveBorderBottomWidth: bb,
		effectiveBorderLeftWidth: bl,
		effectivePaddingTop: pt,
		effectivePaddingRight: pr,
		effectivePaddingBottom: pb,
		effectivePaddingLeft: pl,
		getLocationInWindow: () => ({ x: o.x, y: o.y }),
		getActualSize: () => ({ width: o.width, height: o.height }),
		eachChild(callback: (child: any) => boolean) {
			for (const child of o.children ?? []) {
				if (!callback(child)) {
					break;
				}
			}
		},
		_getRootModalViews: () => o.modals ?? [],
	};
}

describe('devtools-layout', () => {
	beforeEach(() => {
		state.root = undefined;
	});

	it('converts a rect to a clockwise quad from the top-left corner', () => {
		expect(toQuad({ x: 1, y: 2, width: 10, height: 20 })).toEqual([1, 2, 11, 2, 11, 22, 1, 22]);
	});

	it('derives margin, padding and content boxes from layout values in DIPs', () => {
		const view = fakeView({ name: 'v', x: 60, y: 100, width: 300, height: 50, margin: [20, 40, 60, 80], border: [8, 8, 8, 8], padding: [16, 24, 32, 48] });

		expect(getViewBoxes(<any>view)).toEqual({
			margin: { x: 20, y: 90, width: 360, height: 90 },
			border: { x: 60, y: 100, width: 300, height: 50 },
			padding: { x: 64, y: 104, width: 292, height: 42 },
			content: { x: 88, y: 112, width: 256, height: 18 },
		});
		expect(getBoxModel(<any>view)).toMatchObject({ border: [60, 100, 360, 100, 360, 150, 60, 150], width: 300, height: 50 });
	});

	it('has no boxes for a view outside a window', () => {
		const view = { ...fakeView({ name: 'v', x: 0, y: 0, width: 1, height: 1 }), getLocationInWindow: () => undefined };

		expect(getBoxModel(<any>view)).toBeUndefined();
	});

	it('splits highlight boxes into non-overlapping bands that cover the margin box', () => {
		const view = fakeView({ name: 'v', x: 10, y: 10, width: 100, height: 100, margin: [20, 20, 20, 20], border: [4, 4, 4, 4], padding: [8, 8, 8, 8] });
		const color = { r: 1, g: 2, b: 3, a: 0.5 };
		const bands = getHighlightBands(getViewBoxes(<any>view), { contentColor: color, paddingColor: color, borderColor: color, marginColor: color });

		const area = bands.reduce((sum, band) => sum + band.width * band.height, 0);
		expect(area).toBe(120 * 120);
		expect(bands).toHaveLength(13);
	});

	it('skips boxes whose color is missing or transparent', () => {
		const view = fakeView({ name: 'v', x: 0, y: 0, width: 100, height: 100, padding: [20, 20, 20, 20] });
		const bands = getHighlightBands(getViewBoxes(<any>view), { contentColor: { r: 0, g: 0, b: 0 }, paddingColor: { r: 0, g: 0, b: 0, a: 0 } });

		expect(bands).toEqual([{ x: 10, y: 10, width: 80, height: 80, color: { r: 0, g: 0, b: 0 } }]);
	});

	describe('getViewAtLocation', () => {
		function tree() {
			const left = fakeView({ name: 'left', x: 0, y: 100, width: 50, height: 50 });
			const right = fakeView({ name: 'right', x: 50, y: 100, width: 50, height: 50 });
			const hidden = fakeView({ name: 'hidden', x: 0, y: 100, width: 100, height: 50, visibility: 'hidden' });
			const overlay = fakeView({ name: 'overlay', x: 0, y: 0, width: 20, height: 20 });
			const grid = fakeView({ name: 'grid', x: 0, y: 100, width: 100, height: 50, children: [left, right, hidden] });

			return fakeView({ name: 'root', x: 0, y: 0, width: 100, height: 200, children: [grid, overlay] });
		}

		it('returns the deepest view under the point', () => {
			state.root = tree();

			expect((<any>getViewAtLocation(75, 120)).name).toBe('right');
			expect((<any>getViewAtLocation(10, 120)).name).toBe('left');
			expect((<any>getViewAtLocation(50, 180)).name).toBe('root');
		});

		it('prefers later siblings, which draw on top', () => {
			state.root = tree();

			expect((<any>getViewAtLocation(5, 5)).name).toBe('overlay');
		});

		it('returns nothing outside the root or under a modal', () => {
			state.root = tree();
			expect(getViewAtLocation(150, 10)).toBeUndefined();

			state.root = { ...tree(), _getRootModalViews: () => [fakeView({ name: 'modal', x: 0, y: 0, width: 100, height: 100 })] };
			expect(getViewAtLocation(10, 10)).toBeUndefined();
			expect((<any>getViewAtLocation(10, 140)).name).toBe('left');
		});
	});
});

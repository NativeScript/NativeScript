import { describe, it, expect, vi, beforeEach } from 'vitest';

const state = vi.hoisted(() => ({ root: undefined as any }));

vi.mock('../utils/layout-helper', () => ({
	layout: { toDeviceIndependentPixels: (px: number) => px / 2 },
}));

vi.mock('./devtools-elements.common', () => ({
	getAppRootView: () => state.root,
	getViewById: () => undefined,
}));

vi.mock('./devtools-screen', async () => {
	const { isNativelyShown } = await vi.importActual<typeof import('./devtools-screen.ios')>('./devtools-screen.ios');

	return { getMargins: (view: any) => view.margins, isNativelyShown };
});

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
	native?: FakeUIView;
}

interface FakeUIView {
	superview: FakeUIView | null;
	hidden: boolean;
	alpha: number;
}

function uiView(superview: FakeUIView | null, state: Partial<FakeUIView> = {}): FakeUIView {
	return { superview, hidden: false, alpha: 1, ...state };
}

function fakeView(o: FakeViewOptions) {
	const [mt, mr, mb, ml] = o.margin ?? [0, 0, 0, 0];
	const [bt, br, bb, bl] = o.border ?? [0, 0, 0, 0];
	const [pt, pr, pb, pl] = o.padding ?? [0, 0, 0, 0];

	const view = {
		name: o.name,
		parent: undefined as any,
		nativeViewProtected: o.native,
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
	for (const child of o.children ?? []) {
		child.parent = view;
	}

	return view;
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

		// Side drawer as app root: the drawer content's layout covers the window, inside a native host with no NativeScript view.
		function drawerApp(drawerHost: Partial<FakeUIView>) {
			const rootNative = uiView(uiView(null));
			const mainNative = uiView(rootNative);
			const drawerNative = uiView(uiView(rootNative, drawerHost));
			const button = fakeView({ name: 'button', x: 10, y: 10, width: 50, height: 20, native: uiView(mainNative) });
			const main = fakeView({ name: 'main', x: 0, y: 0, width: 100, height: 200, native: mainNative, children: [button] });
			const menuItem = fakeView({ name: 'menuItem', x: 0, y: 0, width: 100, height: 50, native: uiView(drawerNative) });
			const drawer = fakeView({ name: 'drawer', x: 0, y: 0, width: 100, height: 200, native: drawerNative, children: [menuItem] });

			return fakeView({ name: 'root', x: 0, y: 0, width: 100, height: 200, native: rootNative, children: [main, drawer] });
		}

		it('skips views under a hidden native ancestor and selects the sibling below', () => {
			state.root = drawerApp({ hidden: true });

			expect((<any>getViewAtLocation(20, 15)).name).toBe('button');
			expect((<any>getViewAtLocation(50, 150)).name).toBe('main');
		});

		it('skips views under a fully transparent native ancestor', () => {
			state.root = drawerApp({ alpha: 0 });

			expect((<any>getViewAtLocation(20, 15)).name).toBe('button');
		});

		it('selects views under a shown native ancestor', () => {
			state.root = drawerApp({ alpha: 0.5 });

			expect((<any>getViewAtLocation(20, 15)).name).toBe('menuItem');
			expect((<any>getViewAtLocation(50, 150)).name).toBe('drawer');
		});

		// Like a ProxyViewContainer, such as an Angular component's host: no native view, so no box.
		function boxless(name: string, children: any[]) {
			return { ...fakeView({ name, x: 0, y: 0, width: 0, height: 0, children }), getLocationInWindow: () => undefined };
		}

		it('selects views inside a container that has no box of its own', () => {
			const card = fakeView({ name: 'card', x: 0, y: 100, width: 100, height: 50 });
			const host = boxless('host', [card]);
			card.parent = host;
			state.root = fakeView({ name: 'root', x: 0, y: 0, width: 100, height: 200, children: [host] });

			expect((<any>getViewAtLocation(50, 120)).name).toBe('card');
		});

		it('never selects a container that has no box of its own', () => {
			const card = fakeView({ name: 'card', x: 0, y: 100, width: 100, height: 50 });
			const host = boxless('host', [card]);
			card.parent = host;
			state.root = fakeView({ name: 'root', x: 0, y: 0, width: 100, height: 200, children: [host] });

			expect((<any>getViewAtLocation(50, 20)).name).toBe('root');
		});

		it('skips a view whose own native view is hidden', () => {
			const rootNative = uiView(null);
			const below = fakeView({ name: 'below', x: 0, y: 0, width: 100, height: 100, native: uiView(rootNative) });
			const above = fakeView({ name: 'above', x: 0, y: 0, width: 100, height: 100, native: uiView(rootNative, { hidden: true }) });
			state.root = fakeView({ name: 'root', x: 0, y: 0, width: 100, height: 100, native: rootNative, children: [below, above] });

			expect((<any>getViewAtLocation(50, 50)).name).toBe('below');
		});
	});
});

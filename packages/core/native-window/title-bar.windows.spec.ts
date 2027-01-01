import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('../ui/winui', () => ({
	get Xaml() {
		return Microsoft.UI.Xaml;
	},
}));

import { setDragView, titleBarContents, WindowsTitleBar } from './title-bar.windows';

class Element {
	Visibility = 0;
	IsHitTestVisible = true;
	children: Element[] = [];
	LayoutUpdated: (() => void) | null = null;
	constructor(
		public x = 0,
		public y = 0,
		public ActualWidth = 0,
		public ActualHeight = 0,
	) {}
	TransformToVisual() {
		return { TransformBounds: (r: any) => ({ X: this.x, Y: this.y, Width: r.Width, Height: r.Height }) };
	}
}
class Control extends Element {}
class ScrollViewer extends Control {}

function view(native: Element | null, props: Record<string, unknown> = {}, children: any[] = []) {
	const self: any = { nativeViewProtected: native, isLoaded: true, _gestureObservers: {}, parent: null, getNativeWindow: () => owner, eachChildView: (cb: any) => children.forEach(cb), _getRootModalViews: () => modals, ...props };
	children.forEach((child) => (child.parent = self));
	native?.children.push(...children.map((child) => child.nativeViewProtected).filter(Boolean));
	return self;
}

const tap = { _gestureObservers: { 1: [{}] } };
let owner: any;
let modals: any[];
let regions: { drag: number[]; clicks: number[] } | null;
let titleBar: any;
let sent: ReturnType<typeof vi.fn>;

// 1000x600 logical pixels at 125%; the buttons take the last 144 of a 48 high row.
function open(root: any): WindowsTitleBar {
	owner.rootView = root;
	const window: any = { Content: root.nativeViewProtected, Bounds: { Width: 1000, Height: 600 }, AppWindow: { ClientSize: { Width: 1250, Height: 750 }, TitleBar: titleBar } };
	const bar = new WindowsTitleBar(owner, window);
	expect(bar.hide()).toBe(true);
	return bar;
}

describe('WindowsTitleBar', () => {
	beforeEach(() => {
		vi.useFakeTimers();
		modals = [];
		regions = null;
		titleBar = { LeftInset: 0, RightInset: 180, Height: 60 };
		owner = { rootView: null, _setTitleBarInsets: vi.fn(), _updateTitleBarColors: vi.fn() };
		sent = vi.fn((_window, drag, clicks) => {
			regions = { drag, clicks };
			return true;
		});
		vi.stubGlobal('NSWinRT', { asDelegate: (_type: string, fn: Function) => fn });
		vi.stubGlobal('NativeScriptHost', { WindowChrome: { SetCustomTitleBar: vi.fn(() => true), SetDragRegions: sent } });
		vi.stubGlobal('Microsoft', {
			UI: { Xaml: { Visibility: { Visible: 0, Collapsed: 1 }, Controls: { Grid: Element, Control, ScrollViewer }, Media: { VisualTreeHelper: { GetChildrenCount: (e: Element) => e.children.length, GetChild: (e: Element, i: number) => e.children[i] } } } },
		});
	});

	afterEach(() => {
		titleBarContents.clear();
		vi.useRealTimers();
		vi.unstubAllGlobals();
	});

	it('does nothing on runtimes without WindowChrome', () => {
		vi.stubGlobal('NativeScriptHost', undefined);

		expect(new WindowsTitleBar(owner, {} as any).hide()).toBe(false);
	});

	it('reports the insets in logical pixels', () => {
		const bar = open(view(new Element(0, 0, 1000, 600)));

		expect(bar.insets).toEqual({ left: 0, right: 144, height: 48 });

		titleBar.Height = 0; // full screen
		expect(bar.insets).toEqual({ left: 0, right: 0, height: 0 });
	});

	it('drags by the top row, up to the window buttons', () => {
		open(view(new Element(0, 0, 1000, 600))).sync();

		expect(regions).toEqual({ drag: [0, 0, 856, 48], clicks: [] });
	});

	it('leaves clicks to controls, views with gestures and windowDrag="false"', () => {
		const button = view(new Control(10, 8, 80, 32));
		const label = view(new Element(100, 0, 50, 30), tap);
		const excluded = view(new Element(200, 0, 60, 30), { windowDrag: false });
		const plain = view(new Element(300, 0, 60, 30));
		const below = view(new Control(10, 100, 80, 32));
		// A ScrollViewer is a Control, but only what it holds takes clicks.
		const scroll = view(new ScrollViewer(0, 0, 1000, 600), {}, [button, label, excluded, plain, below]);

		open(view(new Element(0, 0, 1000, 600), {}, [scroll])).sync();

		expect(regions.clicks).toEqual([10, 8, 80, 32, 100, 0, 50, 30, 200, 0, 60, 30]);
	});

	it('extends the area with windowDrag="true"', () => {
		const label = view(new Element(100, 60, 50, 30), tap);
		const header = view(new Element(0, 0, 1000, 90), { windowDrag: true }, [label]);
		setDragView(header, true);
		// A tap on the page doesn't take the header out.
		const root = view(new Element(0, 0, 1000, 600), tap, [header]);

		open(root).sync();
		expect(regions).toEqual({ drag: [0, 0, 856, 48, 0, 48, 1000, 42], clicks: [100, 60, 50, 30] });

		setDragView(header, false);
	});

	describe('with an ActionBar', () => {
		function content(rect: Element, color: any = null, draggable = true) {
			const bar = { isLoaded: true, getNativeWindow: () => owner, _getTitleBarElement: () => ({ element: rect as any, draggable, color }), _setTitleBarInsets: vi.fn() };
			titleBarContents.add(bar);
			return bar;
		}

		it('makes room for the buttons only where it meets them', () => {
			const left = content(new Element(0, 0, 400, 48));
			const right = content(new Element(400, 0, 600, 48));
			const nested = content(new Element(0, 200, 1000, 48));

			open(view(new Element(0, 0, 1000, 600))).sync();

			expect(left._setTitleBarInsets).toHaveBeenCalledWith(0, 0);
			expect(right._setTitleBarInsets).toHaveBeenCalledWith(0, 144);
			expect(nested._setTitleBarInsets).toHaveBeenCalledWith(0, 0);
		});

		it('gives the buttons its color', () => {
			const white = { A: 255, R: 255, G: 255, B: 255 };
			content(new Element(0, 0, 1000, 48), white);
			const bar = open(view(new Element(0, 0, 1000, 600)));

			bar.sync();
			bar.applyColors();

			expect(owner._updateTitleBarColors).toHaveBeenCalledTimes(1);
			expect(titleBar.ButtonForegroundColor).toBe(white);
			expect(titleBar.ButtonBackgroundColor.A).toBe(0);
		});

		it('keeps still with windowDrag="false"', () => {
			content(new Element(0, 0, 1000, 48), null, false);

			open(view(new Element(0, 0, 1000, 600))).sync();

			expect(regions.clicks).toEqual([0, 0, 1000, 48]);
		});
	});

	it('uses the top modal while one is open', () => {
		const hidden = view(new Control(10, 0, 80, 32));
		const root = view(new Element(0, 0, 1000, 600), {}, [hidden]);
		modals = [view(new Element(0, 0, 1000, 600), {}, [view(new Control(500, 0, 80, 32))])];

		open(root).sync();

		expect(regions.clicks).toEqual([500, 0, 80, 32]);
	});

	it('follows layout changes until nothing moves', () => {
		const button = view(new Control(20, 0, 80, 32));
		const bar: any = open(view(new Element(0, 0, 1000, 600), {}, [button]));

		bar._layoutWatch.LayoutUpdated();
		expect(sent).not.toHaveBeenCalled(); // not during layout
		vi.advanceTimersByTime(0);
		expect(regions.clicks).toEqual([20, 0, 80, 32]);

		button.nativeViewProtected.x = 10; // a page transition, without a layout
		vi.advanceTimersByTime(1000);
		expect(regions.clicks).toEqual([10, 0, 80, 32]);
		expect(sent).toHaveBeenCalledTimes(2);
		expect(vi.getTimerCount()).toBe(0);
	});

	it('stops with the window', () => {
		const bar: any = open(view(new Element(0, 0, 1000, 600)));
		bar._layoutWatch.LayoutUpdated();

		bar.dispose();
		vi.advanceTimersByTime(1000);

		expect(sent).not.toHaveBeenCalled();
	});
});

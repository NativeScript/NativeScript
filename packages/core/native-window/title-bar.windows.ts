import { Xaml } from '../ui/winui';
import type { View } from '../ui/core/view';
import type { TitleBarInsets } from './native-window-interfaces';
import type { WindowsNativeWindow } from './native-window.windows';

/** A bar (a Frame's ActionBar) that shares the top row with the window buttons. */
export interface WindowsTitleBarContent {
	readonly isLoaded: boolean;
	getNativeWindow(): unknown;
	_getTitleBarElement(): { element: Xaml.FrameworkElement; draggable: boolean; color: Windows.UI.Color | null } | null;
	_setTitleBarInsets(left: number, right: number): void;
}

interface Rect {
	x: number;
	y: number;
	width: number;
	height: number;
}

export const titleBarContents = new Set<WindowsTitleBarContent>();

const dragViews = new Set<WeakRef<View>>();

/** `windowDrag="true"` views, which can sit outside the title bar's row. */
export function setDragView(view: View, enabled: boolean): void {
	for (const ref of dragViews) {
		const target = ref.deref();
		if (!target || target === view) {
			dragViews.delete(ref);
		}
	}
	if (enabled) {
		dragViews.add(new WeakRef(view));
	}
}

function chromeHelper(): any {
	return (globalThis as any).NativeScriptHost?.WindowChrome;
}

const NO_INSETS: TitleBarInsets = { left: 0, right: 0, height: 0 };
const TALL = 1;
const BUSY_MS = 200;
const BUSY_DELAY_MS = 50;
const SETTLE_MS = 250;

function intersects(a: Rect, b: Rect): boolean {
	return a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;
}

function hasGestures(view: View): boolean {
	return Object.values(view._gestureObservers).some((observers: any) => observers?.length > 0);
}

/** Controls take their own clicks. A ScrollViewer only scrolls, so what's in it decides. */
function isControl(element: unknown): boolean {
	const controls = Xaml.Controls as any;
	return (element instanceof controls.Control && !(element instanceof controls.ScrollViewer)) || (!!controls.WebView2 && element instanceof controls.WebView2);
}

/**
 * A window without the system title bar. The window buttons stay, drawn over the content; its
 * top row moves the window, except where something takes clicks.
 *
 * Windows wants those areas as rectangles, so they are collected again after layout changes.
 */
export class WindowsTitleBar {
	// LayoutUpdated reports changes anywhere, so an element outside the tree can listen.
	private _layoutWatch: Xaml.Controls.Grid | null = null;
	private _layoutHandler: unknown = null;
	private _timer: ReturnType<typeof setTimeout> | null = null;
	private _timerDelay = 0;
	private _lastSync = 0;
	private _regions = '';
	private _color: Windows.UI.Color | null = null;

	constructor(
		private _owner: WindowsNativeWindow,
		private _window: Xaml.Window,
	) {}

	/** @returns false on runtimes and systems without title bar support. */
	hide(): boolean {
		if (!chromeHelper()?.SetCustomTitleBar(this._window, true, TALL)) {
			return false;
		}
		this._layoutHandler = NSWinRT.asDelegate('Windows.Foundation.EventHandler`1<Object>', () => this._schedule());
		this._layoutWatch = new Xaml.Controls.Grid();
		this._layoutWatch.LayoutUpdated = this._layoutHandler as never;
		this.applyColors();
		return true;
	}

	restore(): void {
		this.dispose();
		for (const content of this._contents()) {
			content._setTitleBarInsets(0, 0);
		}
		// Also drops the drag regions.
		chromeHelper()?.SetCustomTitleBar(this._window, false);
	}

	/** Leaves the window alone, which may be closed. */
	dispose(): void {
		if (this._timer) {
			clearTimeout(this._timer);
			this._timer = null;
		}
		if (this._layoutWatch) {
			this._layoutWatch.LayoutUpdated = null;
			this._layoutWatch = null;
		}
		this._layoutHandler = null;
	}

	/** The window buttons show the content behind them and take the ActionBar's `color`. */
	applyColors(): void {
		const bar = (this._window as any).AppWindow.TitleBar;
		const transparent = { A: 0, R: 0, G: 0, B: 0 };
		bar.ButtonBackgroundColor = transparent;
		bar.ButtonInactiveBackgroundColor = transparent;
		if (this._color) {
			bar.ButtonForegroundColor = this._color;
			bar.ButtonInactiveForegroundColor = this._color;
		}
	}

	get insets(): TitleBarInsets {
		const bar = (this._window as any).AppWindow.TitleBar;
		const width = this._window.Bounds.Width;
		const client = (this._window as any).AppWindow.ClientSize.Width;
		const scale = client > 0 && width > 0 ? client / width : 1;
		const dips = (pixels: number) => Math.round((pixels / scale) * 10) / 10;
		return bar.Height > 0 ? { left: dips(bar.LeftInset), right: dips(bar.RightInset), height: dips(bar.Height) } : NO_INSETS;
	}

	private _contents(): WindowsTitleBarContent[] {
		return [...titleBarContents].filter((content) => content.isLoaded && content.getNativeWindow() === this._owner);
	}

	// Never from the handler itself: changing the tree during layout can end the process.
	private _schedule(delay = Date.now() - this._lastSync < BUSY_MS ? BUSY_DELAY_MS : 0): void {
		if (this._timer) {
			if (this._timerDelay <= delay) {
				return;
			}
			clearTimeout(this._timer);
		}
		this._timerDelay = delay;
		this._timer = setTimeout(() => {
			this._timer = null;
			const before = this._regions;
			this.sync();
			// Page transitions move views without a layout, so look again until nothing moves.
			if (this._regions !== before) {
				this._schedule(SETTLE_MS);
			}
		}, delay);
	}

	sync(): void {
		this._lastSync = Date.now();
		const rootView = this._owner.rootView;
		if (!this._layoutWatch || !rootView?.nativeViewProtected) {
			return;
		}

		const insets = this.insets;
		const width = this._window.Bounds.Width;
		const drag: Rect[] = [{ x: 0, y: 0, width, height: insets.height }];
		const clicks: Rect[] = [];
		let color: Windows.UI.Color | null = null;

		for (const content of this._contents()) {
			const bar = content._getTitleBarElement();
			const rect = bar && this._rectOf(bar.element);
			if (!rect || rect.y >= insets.height) {
				content._setTitleBarInsets(0, 0);
				continue;
			}
			const right = Math.max(0, rect.x + rect.width - (width - insets.right));
			content._setTitleBarInsets(Math.max(0, insets.left - rect.x), right);
			(bar.draggable ? drag : clicks).push(rect);
			if (right > 0) {
				color = bar.color;
			}
		}

		// A modal covers the window's own content.
		const modals = (rootView._getRootModalViews() as View[]).filter((modal) => modal.getNativeWindow() === this._owner);
		const top = modals.length ? modals[modals.length - 1] : rootView;
		const views: View[] = [];
		for (const ref of dragViews) {
			const view = ref.deref();
			const rect = view?.isLoaded && view.getNativeWindow() === this._owner && this._rectOf(view.nativeViewProtected);
			if (rect) {
				views.push(view);
				drag.push(rect);
			}
		}
		this._collectControls(top.nativeViewProtected, drag, clicks);
		this._collectClicks(top, drag, views, clicks);
		const buttons = { left: insets.left, right: width - insets.right, height: insets.height };
		this._setRegions(
			drag.flatMap((rect) => withoutButtons(rect, buttons)),
			clicks,
		);

		if (color?.R !== this._color?.R || color?.G !== this._color?.G || color?.B !== this._color?.B || !color !== !this._color) {
			this._color = color;
			this._owner._updateTitleBarColors();
		}
		this._owner._setTitleBarInsets(insets);
	}

	private _collectControls(element: Xaml.DependencyObject, drag: Rect[], clicks: Rect[]): void {
		const rect = this._rectOf(element as Xaml.FrameworkElement);
		if (!rect || !drag.some((area) => intersects(area, rect)) || (element as Xaml.UIElement).IsHitTestVisible === false) {
			return;
		}
		if (isControl(element)) {
			clicks.push(rect);
			return;
		}
		const helper = Xaml.Media.VisualTreeHelper;
		for (let i = 0, count = helper.GetChildrenCount(element); i < count; i++) {
			this._collectControls(helper.GetChild(element, i), drag, clicks);
		}
	}

	/** Views core gives clicks to: ones with gestures, and `windowDrag="false"`. */
	private _collectClicks(view: View, drag: Rect[], dragViews: View[], clicks: Rect[]): void {
		if (!view.isLoaded || view.isUserInteractionEnabled === false) {
			return;
		}
		// An ActionBar has no element of its own here: the Frame draws it.
		if (view.nativeViewProtected) {
			const rect = this._rectOf(view.nativeViewProtected);
			if (!rect || !drag.some((area) => intersects(area, rect))) {
				return;
			}
			const holdsDragView = () => dragViews.some((child) => isInside(child, view));
			if (view.windowDrag === false || (view.windowDrag !== true && hasGestures(view) && !holdsDragView())) {
				clicks.push(rect);
				return;
			}
		}
		view.eachChildView((child) => {
			this._collectClicks(child, drag, dragViews, clicks);
			return true;
		});
	}

	private _rectOf(element: Xaml.FrameworkElement): Rect | null {
		try {
			const width = element.ActualWidth;
			const height = element.ActualHeight;
			if (!(width > 0) || !(height > 0) || element.Visibility !== Xaml.Visibility.Visible) {
				return null;
			}
			const bounds = element.TransformToVisual(this._window.Content).TransformBounds({ X: 0, Y: 0, Width: width, Height: height });
			return { x: bounds.X, y: bounds.Y, width: bounds.Width, height: bounds.Height };
		} catch (_e) {
			// not in the window
			return null;
		}
	}

	private _setRegions(drag: Rect[], clicks: Rect[]): void {
		const flat = (rects: Rect[]) => {
			const values = new Set<string>();
			return rects.flatMap((rect) => {
				const x = Math.max(0, Math.floor(rect.x));
				const y = Math.max(0, Math.floor(rect.y));
				const box = [x, y, Math.ceil(rect.x + rect.width) - x, Math.ceil(rect.y + rect.height) - y];
				if (box[2] <= 0 || box[3] <= 0 || values.has(box.join())) {
					return [];
				}
				values.add(box.join());
				return box;
			});
		};
		const args = [flat(drag), flat(clicks.filter((rect) => drag.some((area) => intersects(area, rect))))];
		const regions = JSON.stringify(args);
		if (regions !== this._regions && chromeHelper()?.SetDragRegions(this._window, args[0], args[1], [])) {
			this._regions = regions;
		}
	}
}

/** The part of `rect` outside the window buttons, which Windows handles only while nothing covers them. */
function withoutButtons(rect: Rect, buttons: { left: number; right: number; height: number }): Rect[] {
	const x = Math.max(rect.x, buttons.left);
	const right = Math.min(rect.x + rect.width, buttons.right);
	const y = Math.max(rect.y, buttons.height);
	return [
		{ x, y: rect.y, width: right - x, height: Math.min(rect.y + rect.height, buttons.height) - rect.y },
		{ x: rect.x, y, width: rect.width, height: rect.y + rect.height - y },
	].filter(({ width, height }) => width > 0 && height > 0);
}

function isInside(view: View, container: View): boolean {
	for (let parent = view.parent; parent; parent = parent.parent) {
		if (parent === container) {
			return true;
		}
	}
	return false;
}

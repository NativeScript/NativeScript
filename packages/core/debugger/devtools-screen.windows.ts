import type { HighlightBand } from './devtools-layout';
import type { View } from '../ui/core/view';
import type { InspectTouchHandler, Margins } from './devtools-screen';
import { getAppRootView } from './devtools-elements.common';
import { getCurrentWindowContent } from '../application/window-helper.windows';
import { layout } from '../utils/layout-helper';

const STRETCH = 3;
const COLLAPSED = 1;

function getXamlRoot(): any {
	return (getAppRootView()?.nativeViewProtected as any)?.XamlRoot ?? (getCurrentWindowContent() as any)?.XamlRoot ?? null;
}

// Popups opened later (modals, flyouts) draw above earlier ones.
function isTopPopup(popup: any, xamlRoot: any): boolean {
	try {
		const open = Microsoft.UI.Xaml.Media.VisualTreeHelper.GetOpenPopupsForXamlRoot(xamlRoot) as any;
		const count = open?.Size ?? open?.length ?? 0;
		return count > 0 && (open.GetAt ? open.GetAt(count - 1) : open[count - 1]) === popup;
	} catch (_e) {
		return true;
	}
}

// XAML resolves margins itself, so they are read back from the native element (DIPs). Views a
// plugin lays out (Mason) keep theirs out of XAML and report them through effectiveMargin*.
export function getMargins(view: View): Margins {
	const margin = (view.nativeViewProtected as any)?.Margin;
	if (!margin?.Left && !margin?.Top && !margin?.Right && !margin?.Bottom) {
		return { left: view.effectiveMarginLeft, top: view.effectiveMarginTop, right: view.effectiveMarginRight, bottom: view.effectiveMarginBottom };
	}

	return {
		left: layout.toDevicePixels(margin.Left ?? 0),
		top: layout.toDevicePixels(margin.Top ?? 0),
		right: layout.toDevicePixels(margin.Right ?? 0),
		bottom: layout.toDevicePixels(margin.Bottom ?? 0),
	};
}

export function isNativelyShown(view: View): boolean {
	const stop = (<View>view.parent)?.nativeViewProtected;
	// Bounded: projected WinRT objects may not compare equal, so the walk can run to the root.
	let v: any = view.nativeViewProtected;
	for (let i = 0; v && v !== stop && i < 256; i++) {
		if (v.Visibility === COLLAPSED || (typeof v.Opacity === 'number' && v.Opacity < 0.01)) {
			return false;
		}
		try {
			v = Microsoft.UI.Xaml.Media.VisualTreeHelper.GetParent(v);
		} catch (_e) {
			v = null;
		}
	}

	return true;
}

let highlightPopup: any;
let highlightCanvas: any;

export function showHighlight(bands: HighlightBand[]): void {
	const xamlRoot = getXamlRoot();
	if (!xamlRoot) {
		return;
	}
	if (!highlightPopup) {
		highlightCanvas = new Microsoft.UI.Xaml.Controls.Canvas();
		highlightCanvas.IsHitTestVisible = false;
		highlightPopup = new Microsoft.UI.Xaml.Controls.Primitives.Popup();
		highlightPopup.IsHitTestVisible = false;
		highlightPopup.Child = highlightCanvas;
	}

	const children = highlightCanvas.Children;
	children.Clear();
	for (const band of bands) {
		const rect = new Microsoft.UI.Xaml.Shapes.Rectangle();
		rect.Width = Math.max(0, band.width);
		rect.Height = Math.max(0, band.height);
		rect.Fill = new Microsoft.UI.Xaml.Media.SolidColorBrush({ A: Math.round((band.color.a ?? 1) * 255), R: band.color.r, G: band.color.g, B: band.color.b } as any);
		Microsoft.UI.Xaml.Controls.Canvas.SetLeft(rect, band.x);
		Microsoft.UI.Xaml.Controls.Canvas.SetTop(rect, band.y);
		children.Append(rect);
	}

	if (highlightPopup.XamlRoot !== xamlRoot) {
		highlightPopup.IsOpen = false;
		highlightPopup.XamlRoot = xamlRoot;
	}
	if (highlightPopup.IsOpen && !isTopPopup(highlightPopup, xamlRoot)) {
		highlightPopup.IsOpen = false;
	}
	highlightPopup.IsOpen = true;
}

export function hideHighlight(): void {
	if (!highlightPopup) {
		return;
	}
	highlightCanvas.Children.Clear();
	highlightPopup.IsOpen = false;
}

let touchPopup: any;

export function startInspectTouches(handler: InspectTouchHandler): void {
	const xamlRoot = getXamlRoot();
	if (!xamlRoot) {
		return;
	}
	stopInspectTouches();

	// A transparent brush, not none: elements without a background aren't hit-test targets.
	const surface = new Microsoft.UI.Xaml.Controls.Grid();
	surface.HorizontalAlignment = STRETCH;
	surface.VerticalAlignment = STRETCH;
	surface.Background = new Microsoft.UI.Xaml.Media.SolidColorBrush(Windows.UI.Colors.Transparent);
	const size = xamlRoot.Size;
	surface.Width = size?.Width ?? 0;
	surface.Height = size?.Height ?? 0;

	const point = (e: any) => e?.GetCurrentPoint?.(null)?.Position;
	const on = (fn: (s: any, e: any) => void) => NSWinRT.asDelegate('Microsoft.UI.Xaml.Input.PointerEventHandler', fn);
	// A mouse reports moves while hovering too, so the view under it highlights before the click.
	surface.PointerPressed = on((_s, e) => {
		surface.CapturePointer(e.Pointer);
		const p = point(e);
		if (p) handler.onMove(p.X, p.Y);
	}) as never;
	surface.PointerMoved = on((_s, e) => {
		const p = point(e);
		if (p) handler.onMove(p.X, p.Y);
	}) as never;
	surface.PointerReleased = on((_s, e) => {
		surface.ReleasePointerCapture(e.Pointer);
		const p = point(e);
		if (p) handler.onTap(p.X, p.Y);
	}) as never;
	surface.PointerCanceled = on(() => handler.onCancel()) as never;

	touchPopup = new Microsoft.UI.Xaml.Controls.Primitives.Popup();
	touchPopup.Child = surface;
	touchPopup.XamlRoot = xamlRoot;
	touchPopup.IsOpen = true;

	if (highlightPopup?.IsOpen) {
		highlightPopup.IsOpen = false;
		highlightPopup.IsOpen = true;
	}
}

export function stopInspectTouches(): void {
	if (touchPopup) {
		touchPopup.IsOpen = false;
		touchPopup.Child = null;
		touchPopup = null;
	}
}

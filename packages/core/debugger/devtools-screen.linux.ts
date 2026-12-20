import type { HighlightBand } from './devtools-layout';
import type { View } from '../ui/core/view';
import type { InspectTouchHandler, Margins } from './devtools-screen';
import { getAppRootView } from './devtools-elements.common';
import { getPrimaryWindow, getWindowOverlay } from '../application/window-helper.linux';
import { addressOf, connect, pointerType } from '../utils/gtk.linux';

function getWindow(): any {
	const root = getAppRootView()?.nativeViewProtected;
	return (root && gtk_widget_get_root(root)) || getPrimaryWindow();
}

// Views report window coordinates, which include a client-side title bar; the overlay starts below it.
function overlayOrigin(overlay: any, window: any): { x: number; y: number } {
	const result = new _graphene_point_t();
	if (!gtk_widget_compute_point(overlay, window, new _graphene_point_t({ x: 0, y: 0 }) as any, result as any)) {
		return { x: 0, y: 0 };
	}
	return { x: result.x, y: result.y };
}

export function getMargins(view: View): Margins {
	return { left: view.effectiveMarginLeft, top: view.effectiveMarginTop, right: view.effectiveMarginRight, bottom: view.effectiveMarginBottom };
}

export function isNativelyShown(view: View): boolean {
	const stop = addressOf((<View>view.parent)?.nativeViewProtected);
	for (let v: any = view.nativeViewProtected; v && addressOf(v) !== stop; v = gtk_widget_get_parent(v)) {
		if (!gtk_widget_get_visible(v) || gtk_widget_get_opacity(v) < 0.01) {
			return false;
		}
	}

	return true;
}

let highlightArea: any;
let highlightOverlay: any;
let highlightBands: HighlightBand[] = [];
let highlightOffset = { x: 0, y: 0 };
let drawHighlight: any;

function highlightDrawFunc() {
	drawHighlight ??= interop.callback(
		(_area: any, cr: any) => {
			for (const band of highlightBands) {
				cairo_set_source_rgba(cr, band.color.r / 255, band.color.g / 255, band.color.b / 255, band.color.a ?? 1);
				cairo_rectangle(cr, band.x - highlightOffset.x, band.y - highlightOffset.y, band.width, band.height);
				cairo_fill(cr);
			}
		},
		{ returns: interop.types.void, args: [pointerType, pointerType, interop.types.int32, interop.types.int32, pointerType] },
	);
	return drawHighlight;
}

export function showHighlight(bands: HighlightBand[]): void {
	const window = getWindow();
	const overlay = getWindowOverlay(window);
	if (!overlay) {
		return;
	}
	if (highlightArea && addressOf(highlightOverlay) !== addressOf(overlay)) {
		hideHighlight();
	}
	if (!highlightArea) {
		highlightArea = gtk_drawing_area_new();
		gtk_widget_set_can_target(highlightArea, 0);
		gtk_drawing_area_set_draw_func(highlightArea, highlightDrawFunc(), null, null);
		gtk_overlay_add_overlay(overlay, highlightArea);
		highlightOverlay = overlay;
	}
	highlightBands = bands;
	highlightOffset = overlayOrigin(overlay, window);
	gtk_widget_queue_draw(highlightArea);
}

export function hideHighlight(): void {
	if (!highlightArea) {
		return;
	}
	gtk_overlay_remove_overlay(highlightOverlay, highlightArea);
	highlightArea = null;
	highlightOverlay = null;
	highlightBands = [];
}

let touchSurface: any;
let touchOverlay: any;
let touchDisconnect: (() => void)[] = [];

export function startInspectTouches(handler: InspectTouchHandler): void {
	const window = getWindow();
	const overlay = getWindowOverlay(window);
	if (!overlay) {
		return;
	}
	stopInspectTouches();

	const offset = overlayOrigin(overlay, window);
	const surface = gtk_box_new(GtkOrientation.VERTICAL, 0);
	const click = gtk_gesture_click_new();
	const motion = gtk_event_controller_motion_new();
	// A mouse reports moves while hovering too, so the view under it highlights before the click.
	touchDisconnect = [connect(click, 'pressed', (_g: any, _n: number, x: number, y: number) => handler.onMove(x + offset.x, y + offset.y), { types: ['int', 'double', 'double'] }), connect(click, 'released', (_g: any, _n: number, x: number, y: number) => handler.onTap(x + offset.x, y + offset.y), { types: ['int', 'double', 'double'] }), connect(click, 'cancel', () => handler.onCancel(), { args: 1 }), connect(motion, 'motion', (_c: any, x: number, y: number) => handler.onMove(x + offset.x, y + offset.y), { types: ['double', 'double'] })];
	gtk_widget_add_controller(surface, click);
	gtk_widget_add_controller(surface, motion);
	gtk_overlay_add_overlay(overlay, surface);
	touchSurface = surface;
	touchOverlay = overlay;

	// Keep the highlight drawn above the touch surface.
	if (highlightArea && addressOf(highlightOverlay) === addressOf(overlay)) {
		const bands = highlightBands;
		hideHighlight();
		showHighlight(bands);
	}
}

export function stopInspectTouches(): void {
	touchDisconnect.forEach((disconnect) => disconnect());
	touchDisconnect = [];
	if (touchSurface) {
		gtk_overlay_remove_overlay(touchOverlay, touchSurface);
		touchSurface = null;
		touchOverlay = null;
	}
}

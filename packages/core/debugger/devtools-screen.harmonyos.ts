import type { HighlightBand } from './devtools-layout';
import type { View } from '../ui/core/view';
import type { InspectTouchHandler, Margins } from './devtools-screen';
import { getAppRootView } from './devtools-elements.common';
import { windowHostOf, type WindowHost } from '../application/window-helper.harmonyos';
import { layout } from '../utils/layout-helper';
import { createNode, createWidget, destroyWidget, onNodeEvent, type Widget } from '../utils/arkui.harmonyos';

export function getMargins(view: View): Margins {
	return { left: view.effectiveMarginLeft, top: view.effectiveMarginTop, right: view.effectiveMarginRight, bottom: view.effectiveMarginBottom };
}

export function isNativelyShown(view: View): boolean {
	return !view._widget || (ns_widget_get_int(view._widget, ArkUI_NodeAttributeType.VISIBILITY, 0) === ArkUI_Visibility.VISIBLE && ns_widget_get_float(view._widget, ArkUI_NodeAttributeType.OPACITY, 0) >= 0.01);
}

const getHost = () => windowHostOf(getAppRootView() as any);

function originOf(host: WindowHost): { x: number; y: number } {
	const offset = new ArkUI_IntOffset();
	OH_ArkUI_NodeUtils_GetLayoutPositionInWindow(host.node, offset as any);
	return offset;
}

function createOverlay(host: WindowHost, hitTest: ArkUI_HitTestMode): Widget {
	const widget = createWidget(createNode(ArkUI_NodeType.STACK), NSLayoutKind.NONE);
	ns_widget_set_float(widget, ArkUI_NodeAttributeType.WIDTH_PERCENT, 1);
	ns_widget_set_float(widget, ArkUI_NodeAttributeType.HEIGHT_PERCENT, 1);
	ns_widget_set_int(widget, ArkUI_NodeAttributeType.HIT_TEST_BEHAVIOR, hitTest);
	host.addOverlay(widget);
	return widget;
}

let highlight: { host: WindowHost; widgets: Widget[] } | null = null;

export function showHighlight(bands: HighlightBand[]): void {
	hideHighlight();
	const host = getHost();
	if (!host) {
		return;
	}
	const overlay = createOverlay(host, ArkUI_HitTestMode.NONE);
	const origin = originOf(host);
	highlight = { host, widgets: [overlay] };
	for (const { x, y, width, height, color } of bands) {
		const band = createWidget(createNode(ArkUI_NodeType.STACK), NSLayoutKind.NONE);
		const alpha = Math.round((color.a ?? 1) * 255);
		ns_widget_set_color(band, ArkUI_NodeAttributeType.BACKGROUND_COLOR, ((alpha << 24) | (color.r << 16) | (color.g << 8) | color.b) >>> 0);
		ns_widget_insert(overlay, band, -1);
		const left = layout.toDevicePixels(x) - origin.x;
		const top = layout.toDevicePixels(y) - origin.y;
		ns_widget_layout_child(band, left, top, left + layout.toDevicePixels(width), top + layout.toDevicePixels(height));
		highlight.widgets.push(band);
	}
}

export function hideHighlight(): void {
	if (highlight) {
		const { host, widgets } = highlight;
		highlight = null;
		host.removeOverlay(widgets[0]);
		widgets.reverse().forEach(destroyWidget);
	}
}

let touches: { host: WindowHost; widget: Widget } | null = null;

export function startInspectTouches(handler: InspectTouchHandler): void {
	stopInspectTouches();
	const host = getHost();
	if (!host) {
		return;
	}
	const widget = createOverlay(host, ArkUI_HitTestMode.BLOCK);
	touches = { host, widget };
	const report = (callback: (x: number, y: number) => void, input: any) => callback.call(handler, layout.toDeviceIndependentPixels(OH_ArkUI_PointerEvent_GetWindowX(input)), layout.toDeviceIndependentPixels(OH_ArkUI_PointerEvent_GetWindowY(input)));
	onNodeEvent(widget, ArkUI_NodeEventType.TOUCH_EVENT, (event) => {
		const input = OH_ArkUI_NodeEvent_GetInputEvent(event);
		switch (OH_ArkUI_UIInputEvent_GetAction(input)) {
			case UI_TOUCH_EVENT_ACTION_UP:
				report(handler.onTap, input);
				break;
			case UI_TOUCH_EVENT_ACTION_CANCEL:
				handler.onCancel();
				break;
			default:
				report(handler.onMove, input);
		}
	});
	// a mouse shows what it's over before the click
	onNodeEvent(widget, ArkUI_NodeEventType.ON_MOUSE, (event) => report(handler.onMove, OH_ArkUI_NodeEvent_GetInputEvent(event)));
}

export function stopInspectTouches(): void {
	if (touches) {
		const { host, widget } = touches;
		touches = null;
		host.removeOverlay(widget);
		destroyWidget(widget);
	}
}

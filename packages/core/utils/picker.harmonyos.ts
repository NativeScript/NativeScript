import type { View } from '../ui/core/view';
import { layout } from './layout-helper';
import { createNode, createWidget, type Widget } from './arkui.harmonyos';

const WIDTH = 300;
const HEIGHT = 200;

/** Pickers go in a column: ArkUI leaves one blank that was measured before it's attached. */
export function addPicker(column: Widget, type: ArkUI_NodeType): Widget {
	const picker = createWidget(createNode(type), NSLayoutKind.NONE);
	ns_widget_set_float(picker, ArkUI_NodeAttributeType.WIDTH_PERCENT, 1);
	ns_widget_set_float(picker, ArkUI_NodeAttributeType.HEIGHT_PERCENT, 1);
	ns_widget_insert(column, picker, -1);
	return picker;
}

export function measurePickers(view: View, widthMeasureSpec: number, heightMeasureSpec: number, count = 1): void {
	const measured = (spec: number, natural: number) => (layout.getMeasureSpecMode(spec) === layout.UNSPECIFIED ? layout.toDevicePixels(natural) : layout.getMeasureSpecMode(spec) === layout.EXACTLY ? layout.getMeasureSpecSize(spec) : Math.min(layout.toDevicePixels(natural), layout.getMeasureSpecSize(spec)));
	view.setMeasuredDimension(measured(widthMeasureSpec, WIDTH), measured(heightMeasureSpec, HEIGHT * count));
}

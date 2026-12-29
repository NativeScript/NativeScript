export * from './segmented-bar-common';

import { SegmentedBarItemBase, SegmentedBarBase, selectedIndexProperty, itemsProperty, selectedBackgroundColorProperty, selectedTextColorProperty } from './segmented-bar-common';
import { colorProperty, fontInternalProperty } from '../styling/style-properties';
import { Color } from '../../color';
import { Font } from '../styling/font';
import type { Font as HarmonyOSFont } from '../styling/font.harmonyos';
import { setFont } from '../text-base/index.harmonyos';
import { layout } from '../../utils';
import { createNode, createWidget, destroyWidget, onNodeEvent, setColor, type Widget } from '../../utils/arkui.harmonyos';

const PADDING_VERTICAL = 8;
const RADIUS = 18;
const SELECTED = new Color('#0A59F7');
const SELECTED_TEXT = new Color('white');
const TRACK = 0x14808080;

export class SegmentedBarItem extends SegmentedBarItemBase {
	public _update() {
		(this.parent as unknown as SegmentedBar)?._updateItem(this);
	}
}

/** A row of equally wide texts. */
export class SegmentedBar extends SegmentedBarBase {
	private _segments: Widget[] = [];

	createNativeView() {
		return createNode(ArkUI_NodeType.ROW);
	}

	initNativeView(): void {
		super.initNativeView();
		ns_widget_set_color(this._widget, ArkUI_NodeAttributeType.BACKGROUND_COLOR, TRACK);
		ns_widget_set_float(this._widget, ArkUI_NodeAttributeType.BORDER_RADIUS, layout.toDevicePixels(RADIUS));
	}

	disposeNativeView(): void {
		super.disposeNativeView();
		this._clear();
	}

	private _clear(): void {
		this._segments.splice(0).forEach(destroyWidget);
	}

	_updateItem(item: SegmentedBarItemBase): void {
		const segment = this._segments[this.items?.indexOf(item) ?? -1];
		if (segment) {
			ns_widget_set_string(segment, ArkUI_NodeAttributeType.TEXT_CONTENT, item.title ?? '');
		}
	}

	[itemsProperty.setNative](value: SegmentedBarItemBase[]) {
		this._clear();
		const owner = new WeakRef(this);
		const padding = layout.toDevicePixels(PADDING_VERTICAL);
		(value || []).forEach((item, index) => {
			const segment = createWidget(createNode(ArkUI_NodeType.TEXT), NSLayoutKind.NONE);
			ns_widget_set_string(segment, ArkUI_NodeAttributeType.TEXT_CONTENT, item.title ?? '');
			ns_widget_set_int(segment, ArkUI_NodeAttributeType.TEXT_ALIGN, ArkUI_TextAlignment.CENTER);
			ns_widget_set_int(segment, ArkUI_NodeAttributeType.TEXT_MAX_LINES, 1);
			ns_widget_set_int(segment, ArkUI_NodeAttributeType.TEXT_OVERFLOW, ArkUI_TextOverflow.ELLIPSIS);
			ns_widget_set_floats(segment, ArkUI_NodeAttributeType.PADDING, padding, 0, padding, 0);
			ns_widget_set_float(segment, ArkUI_NodeAttributeType.LAYOUT_WEIGHT, 1);
			ns_widget_set_float(segment, ArkUI_NodeAttributeType.BORDER_RADIUS, layout.toDevicePixels(RADIUS));
			onNodeEvent(segment, ArkUI_NodeEventType.ON_CLICK, () => {
				const view = owner.deref();
				if (view && view.selectedIndex !== index) {
					selectedIndexProperty.nativeValueChange(view, index);
					view._syncSegments();
				}
			});
			ns_widget_insert(this._widget, segment, index);
			this._segments.push(segment);
		});
		selectedIndexProperty.coerce(this);
		this._syncSegments();
		this.requestLayout();
	}

	_syncSegments(): void {
		const { style, selectedIndex } = this;
		const { selectedBackgroundColor, selectedTextColor } = style;
		this._segments.forEach((segment, index) => {
			const selected = index === selectedIndex;
			ns_widget_set_color(segment, ArkUI_NodeAttributeType.BACKGROUND_COLOR, selected ? (selectedBackgroundColorProperty.isSet(style) ? selectedBackgroundColor : SELECTED).harmonyos : 0);
			const color = selected ? (selectedTextColorProperty.isSet(style) ? selectedTextColor : SELECTED_TEXT) : style.color;
			setColor(segment, ArkUI_NodeAttributeType.FONT_COLOR, color);
			setFont(segment, style.fontInternal as unknown as HarmonyOSFont);
		});
	}

	[selectedIndexProperty.setNative](_value: number) {
		this._syncSegments();
	}

	[selectedBackgroundColorProperty.setNative](_value: Color) {
		this._syncSegments();
	}

	[selectedTextColorProperty.setNative](_value: Color) {
		this._syncSegments();
	}

	[colorProperty.setNative](_value: Color) {
		this._syncSegments();
	}

	[fontInternalProperty.setNative](_value: Font) {
		this._syncSegments();
	}
}

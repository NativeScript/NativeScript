export * from './slider-common';

import { SliderBase, valueProperty, minValueProperty, maxValueProperty } from './slider-common';
import { colorProperty, backgroundColorProperty, backgroundInternalProperty } from '../styling/style-properties';
import { Color } from '../../color';
import { createNode, onNodeEvent, setColor } from '../../utils/arkui.harmonyos';

const STEPS = 1000;
const MIN_STEP = 0.01;
const MAX_STEP = 100;

export class Slider extends SliderBase {
	createNativeView() {
		return createNode(ArkUI_NodeType.SLIDER);
	}

	initNativeView(): void {
		super.initNativeView();
		const owner = new WeakRef(this);
		onNodeEvent(this._widget, ArkUI_NodeEventType.SLIDER_EVENT_ON_CHANGE, (event) => {
			const view = owner.deref();
			if (view) {
				valueProperty.nativeValueChange(view, ns_event_float(event, 0));
			}
		});
	}

	private _syncRange(): void {
		const { minValue, maxValue } = this;
		ns_widget_set_float(this._widget, ArkUI_NodeAttributeType.SLIDER_MIN_VALUE, minValue);
		ns_widget_set_float(this._widget, ArkUI_NodeAttributeType.SLIDER_MAX_VALUE, Math.max(minValue, maxValue));
		ns_widget_set_float(this._widget, ArkUI_NodeAttributeType.SLIDER_STEP, Math.min(MAX_STEP, Math.max(MIN_STEP, (maxValue - minValue) / STEPS)));
		ns_widget_set_float(this._widget, ArkUI_NodeAttributeType.SLIDER_VALUE, this.value);
	}

	[valueProperty.setNative](value: number) {
		ns_widget_set_float(this._widget, ArkUI_NodeAttributeType.SLIDER_VALUE, value);
	}

	[minValueProperty.setNative](_value: number) {
		this._syncRange();
	}

	[maxValueProperty.setNative](_value: number) {
		this._syncRange();
	}

	[colorProperty.setNative](value: Color) {
		setColor(this._widget, ArkUI_NodeAttributeType.SLIDER_BLOCK_COLOR, value);
		setColor(this._widget, ArkUI_NodeAttributeType.SLIDER_SELECTED_COLOR, value);
	}

	[backgroundColorProperty.setNative](value: Color) {
		setColor(this._widget, ArkUI_NodeAttributeType.SLIDER_TRACK_COLOR, value);
	}

	[backgroundInternalProperty.setNative](_value: any) {
		//
	}
}

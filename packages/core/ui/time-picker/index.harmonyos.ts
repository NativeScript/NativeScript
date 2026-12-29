export * from './time-picker-common';

import { TimePickerBase, getValidTime, timeProperty, minuteIntervalProperty, minuteProperty, minMinuteProperty, maxMinuteProperty, hourProperty, minHourProperty, maxHourProperty } from './time-picker-common';
import { colorProperty } from '../styling/style-properties';
import { Color } from '../../color';
import { createNode, destroyWidget, onNodeEvent, setPickerColor, type Widget } from '../../utils/arkui.harmonyos';
import { addPicker, measurePickers } from '../../utils/picker.harmonyos';

export class TimePicker extends TimePickerBase {
	private _picker: Widget = null;

	createNativeView() {
		return createNode(ArkUI_NodeType.COLUMN);
	}

	initNativeView(): void {
		super.initNativeView();
		this._picker = addPicker(this._widget, ArkUI_NodeType.TIME_PICKER);
		const owner = new WeakRef(this);
		ns_widget_set_int(this._picker, ArkUI_NodeAttributeType.TIME_PICKER_USE_MILITARY_TIME, 1);
		onNodeEvent(this._picker, ArkUI_NodeEventType.TIME_PICKER_EVENT_ON_CHANGE, (event) => owner.deref()?._changed(ns_event_int(event, 0), ns_event_int(event, 1)));
	}

	disposeNativeView(): void {
		super.disposeNativeView();
		destroyWidget(this._picker);
		this._picker = null;
	}

	public onMeasure(widthMeasureSpec: number, heightMeasureSpec: number): void {
		measurePickers(this, widthMeasureSpec, heightMeasureSpec);
	}

	_changed(hour: number, minute: number): void {
		const time = getValidTime(this as any, hour, minute);
		timeProperty.nativeValueChange(this, new Date(0, 0, 0, time.hour, time.minute));
		if (time.hour !== hour || time.minute !== minute) {
			this._show(time.hour, time.minute);
		}
	}

	private _show(hour: number, minute: number): void {
		ns_widget_set_string(this._picker, ArkUI_NodeAttributeType.TIME_PICKER_SELECTED, `${hour}:${minute}`);
	}

	private _update(): void {
		if (this.hour !== null && this.minute !== null) {
			this._show(this.hour, this.minute);
		}
	}

	[timeProperty.setNative](value: Date) {
		if (value) {
			this._show(value.getHours(), value.getMinutes());
		}
	}

	[hourProperty.setNative](_value: number) {
		this._update();
	}

	[minuteProperty.setNative](_value: number) {
		this._update();
	}

	[minHourProperty.setNative](_value: number) {
		this._update();
	}

	[maxHourProperty.setNative](_value: number) {
		this._update();
	}

	[minMinuteProperty.setNative](_value: number) {
		this._update();
	}

	[maxMinuteProperty.setNative](_value: number) {
		this._update();
	}

	[minuteIntervalProperty.setNative](_value: number) {
		this._update();
	}

	[colorProperty.setNative](value: Color) {
		setPickerColor(this._picker, ArkUI_NodeAttributeType.TIME_PICKER_SELECTED_TEXT_STYLE, value);
	}
}

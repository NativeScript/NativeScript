export * from './date-picker-common';

import { DatePickerBase, yearProperty, monthProperty, dayProperty, hourProperty, minuteProperty, secondProperty, dateProperty, maxDateProperty, minDateProperty, showTimeProperty } from './date-picker-common';
import { colorProperty } from '../styling/style-properties';
import { Color } from '../../color';
import { createNode, destroyWidget, onNodeEvent, setPickerColor, type Widget } from '../../utils/arkui.harmonyos';
import { addPicker, measurePickers } from '../../utils/picker.harmonyos';

const dateString = (date: Date) => `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;

/** A date picker and, with `showTime`, a time picker below it, sharing a set height. */
export class DatePicker extends DatePickerBase {
	private _datePicker: Widget;
	private _timePicker: Widget;

	createNativeView() {
		return createNode(ArkUI_NodeType.COLUMN);
	}

	initNativeView(): void {
		super.initNativeView();
		const owner = new WeakRef(this);
		this._datePicker = addPicker(this._widget, ArkUI_NodeType.DATE_PICKER);
		this._timePicker = addPicker(this._widget, ArkUI_NodeType.TIME_PICKER);
		ns_widget_set_int(this._timePicker, ArkUI_NodeAttributeType.TIME_PICKER_USE_MILITARY_TIME, 1);
		ns_widget_set_int(this._timePicker, ArkUI_NodeAttributeType.VISIBILITY, ArkUI_Visibility.NONE);
		onNodeEvent(this._datePicker, ArkUI_NodeEventType.DATE_PICKER_EVENT_ON_DATE_CHANGE, (event) => {
			const view = owner.deref();
			view?._changed(new Date(ns_event_int(event, 0), ns_event_int(event, 1), ns_event_int(event, 2), view.hour, view.minute, view.second));
		});
		onNodeEvent(this._timePicker, ArkUI_NodeEventType.TIME_PICKER_EVENT_ON_CHANGE, (event) => {
			const view = owner.deref();
			view?._changed(new Date(view.year, view.month - 1, view.day, ns_event_int(event, 0), ns_event_int(event, 1), 0));
		});
	}

	disposeNativeView(): void {
		super.disposeNativeView();
		destroyWidget(this._datePicker);
		destroyWidget(this._timePicker);
		this._datePicker = this._timePicker = null;
	}

	public onMeasure(widthMeasureSpec: number, heightMeasureSpec: number): void {
		measurePickers(this, widthMeasureSpec, heightMeasureSpec, this.showTime ? 2 : 1);
	}

	_changed(date: Date): void {
		dateProperty.nativeValueChange(this, date);
	}

	private _showDate(date: Date): void {
		if (date && !isNaN(date.getTime())) {
			ns_widget_set_string(this._datePicker, ArkUI_NodeAttributeType.DATE_PICKER_SELECTED, dateString(date));
			ns_widget_set_string(this._timePicker, ArkUI_NodeAttributeType.TIME_PICKER_SELECTED, `${date.getHours()}:${date.getMinutes()}`);
		}
	}

	private _showLimit(attribute: ArkUI_NodeAttributeType, date: Date): void {
		if (date) {
			ns_widget_set_string(this._datePicker, attribute, dateString(date));
		} else {
			ns_widget_reset(this._datePicker, attribute);
		}
	}

	private _update(): void {
		this._showDate(new Date(this.year, this.month - 1, this.day, this.hour || 0, this.minute || 0, this.second || 0));
	}

	[yearProperty.setNative](_value: number) {
		this._update();
	}

	[monthProperty.setNative](_value: number) {
		this._update();
	}

	[dayProperty.setNative](_value: number) {
		this._update();
	}

	[hourProperty.setNative](_value: number) {
		this._update();
	}

	[minuteProperty.setNative](_value: number) {
		this._update();
	}

	[secondProperty.setNative](_value: number) {
		this._update();
	}

	[dateProperty.setNative](value: Date) {
		this._showDate(value);
	}

	[maxDateProperty.setNative](value: Date) {
		this._showLimit(ArkUI_NodeAttributeType.DATE_PICKER_END, value);
	}

	[minDateProperty.setNative](value: Date) {
		this._showLimit(ArkUI_NodeAttributeType.DATE_PICKER_START, value);
	}

	[showTimeProperty.setNative](value: boolean) {
		ns_widget_set_int(this._timePicker, ArkUI_NodeAttributeType.VISIBILITY, value ? ArkUI_Visibility.VISIBLE : ArkUI_Visibility.NONE);
		for (const picker of [this._datePicker, this._timePicker]) {
			ns_widget_set_float(picker, ArkUI_NodeAttributeType.HEIGHT_PERCENT, value ? 0.5 : 1);
		}
		this.requestLayout();
	}

	[colorProperty.setNative](value: Color) {
		setPickerColor(this._datePicker, ArkUI_NodeAttributeType.DATE_PICKER_SELECTED_TEXT_STYLE, value);
		setPickerColor(this._timePicker, ArkUI_NodeAttributeType.TIME_PICKER_SELECTED_TEXT_STYLE, value);
	}
}

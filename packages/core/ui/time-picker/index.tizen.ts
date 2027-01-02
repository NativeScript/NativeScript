export * from './time-picker-common';

import { TimePickerBase, getValidTime, hourProperty, minuteProperty, timeProperty } from './time-picker-common';
import { PickerFields } from '../date-picker/picker-fields.tizen';
import { colorProperty, fontInternalProperty } from '../styling/style-properties';
import { CONTROL_BACKGROUND, TEXT } from '../styling/theme.tizen';
import { Color } from '../../color';
import { layout } from '../../utils';
import { argb, Op } from '../../utils/nui.tizen';

const DAY = 24 * 60;

export class TimePicker extends TimePickerBase {
	private _fields: PickerFields | null = null;
	private _hour = 0;
	private _minute = 0;

	createNativeView() {
		const owner = new WeakRef(this);
		this._fields = new PickerFields([
			{ digits: 2, step: (direction) => owner.deref()?._step(direction * 60) },
			{
				digits: 2,
				separator: ':',
				step: (direction) => {
					const view = owner.deref();
					view?._step(direction * (view.minuteInterval || 1));
				},
			},
		]);
		return this._fields.container;
	}

	_defaultBackground() {
		return CONTROL_BACKGROUND;
	}

	initNativeView(): void {
		super.initNativeView();
		(this as any)._setFocusable();
		const now = this.time ?? new Date();
		this._show(now.getHours(), now.getMinutes());
	}

	disposeNativeView(): void {
		this._fields = null;
		super.disposeNativeView();
	}

	private _show(hour: number, minute: number): void {
		this._hour = hour;
		this._minute = minute;
		this._fields.setValues([hour, minute]);
	}

	_step(minutes: number): void {
		const at = (this._hour * 60 + this._minute + minutes + DAY) % DAY;
		const { hour, minute } = getValidTime(this, Math.floor(at / 60), at % 60);
		this._show(hour, minute);
		timeProperty.nativeValueChange(this, new Date(0, 0, 0, hour, minute));
	}

	_onRemoteKey(key: string, pressed: boolean): boolean {
		return this._fields.onKey(key, pressed);
	}

	dismissSoftInput(): void {
		this._fields?.end();
	}

	public onMeasure(widthMeasureSpec: number, heightMeasureSpec: number): void {
		const { width, height } = this._fields.measure();
		(this as any)._setNaturalSize(widthMeasureSpec, heightMeasureSpec, width, height);
	}

	public onLayout(left: number, top: number, right: number, bottom: number): void {
		this._fields.layout(bottom - top);
	}

	[timeProperty.setNative](value: Date) {
		if (value) {
			this._show(value.getHours(), value.getMinutes());
		}
	}

	[hourProperty.setNative](value: number) {
		this._show(value || 0, this._minute);
	}

	[minuteProperty.setNative](value: number) {
		this._show(this._hour, value || 0);
	}

	[colorProperty.setNative](value: Color) {
		this._fields.setColor(value instanceof Color ? argb(value) : TEXT);
	}

	[fontInternalProperty.setNative](value: any) {
		this._fields.setFont(value);
		this.requestLayout();
	}
}

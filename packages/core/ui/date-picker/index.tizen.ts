export * from './date-picker-common';

import { DatePickerBase, dateProperty, dayProperty, hourProperty, minuteProperty, monthProperty, showTimeProperty, yearProperty } from './date-picker-common';
import { PickerFields } from './picker-fields.tizen';
import { colorProperty, fontInternalProperty } from '../styling/style-properties';
import { CONTROL_BACKGROUND, TEXT } from '../styling/theme.tizen';
import { Color } from '../../color';
import { layout } from '../../utils';
import { argb, Op } from '../../utils/nui.tizen';

const TIME_FIELD = 3;

/** Year, month and day, and the time with `showTime`. */
export class DatePicker extends DatePickerBase {
	private _fields: PickerFields | null = null;
	private _shown = new Date();

	createNativeView() {
		const owner = new WeakRef(this);
		const step = (change: (date: Date, direction: number) => void) => (direction: number) => owner.deref()?._step(change, direction);
		this._fields = new PickerFields([
			{ digits: 4, step: step((date, n) => date.setFullYear(date.getFullYear() + n)) },
			{ digits: 2, separator: '-', step: step((date, n) => date.setMonth(date.getMonth() + n)) },
			{ digits: 2, separator: '-', step: step((date, n) => date.setDate(date.getDate() + n)) },
			{ digits: 2, separator: ' ', step: step((date, n) => date.setHours(date.getHours() + n)) },
			{ digits: 2, separator: ':', step: step((date, n) => date.setMinutes(date.getMinutes() + n)) },
		]);
		return this._fields.container;
	}

	_defaultBackground() {
		return CONTROL_BACKGROUND;
	}

	initNativeView(): void {
		super.initNativeView();
		(this as any)._setFocusable();
		this._syncTime();
		this._show(this.date ?? new Date());
	}

	disposeNativeView(): void {
		this._fields = null;
		super.disposeNativeView();
	}

	private get _count(): number {
		return this.showTime ? 5 : TIME_FIELD;
	}

	private _show(date: Date): void {
		if (date && !isNaN(date.getTime())) {
			this._shown = new Date(date);
			this._fields.setValues([date.getFullYear(), date.getMonth() + 1, date.getDate(), date.getHours(), date.getMinutes()]);
		}
	}

	_step(change: (date: Date, direction: number) => void, direction: number): void {
		let date = new Date(this._shown);
		const day = date.getDate();
		change(date, direction);
		const months = date.getFullYear() * 12 + date.getMonth() - (this._shown.getFullYear() * 12 + this._shown.getMonth());
		// the 31st of a shorter month went into the next one
		if (months && date.getDate() !== day && date.getDate() < 4 && day > 28) {
			date.setDate(0);
		}
		if (this.minDate && date < this.minDate) {
			date = new Date(this.minDate);
		} else if (this.maxDate && date > this.maxDate) {
			date = new Date(this.maxDate);
		}
		this._show(date);
		yearProperty.nativeValueChange(this, date.getFullYear());
		monthProperty.nativeValueChange(this, date.getMonth() + 1);
		dayProperty.nativeValueChange(this, date.getDate());
		hourProperty.nativeValueChange(this, date.getHours());
		minuteProperty.nativeValueChange(this, date.getMinutes());
		dateProperty.nativeValueChange(this, date);
	}

	_onRemoteKey(key: string, pressed: boolean): boolean {
		return this._fields.onKey(key, pressed, this._count);
	}

	dismissSoftInput(): void {
		this._fields?.end();
	}

	public onMeasure(widthMeasureSpec: number, heightMeasureSpec: number): void {
		const { width, height } = this._fields.measure(this._count);
		(this as any)._setNaturalSize(widthMeasureSpec, heightMeasureSpec, width, height);
	}

	public onLayout(left: number, top: number, right: number, bottom: number): void {
		this._fields.layout(bottom - top);
	}

	private _syncTime(): void {
		for (let i = TIME_FIELD; i < 5; i++) {
			this._fields.setFieldVisible(i, this.showTime);
		}
	}

	private _showParts(): void {
		this._show(new Date(this.year, this.month - 1, this.day, this.hour || 0, this.minute || 0));
	}

	[yearProperty.setNative](_value: number) {
		this._showParts();
	}

	[monthProperty.setNative](_value: number) {
		this._showParts();
	}

	[dayProperty.setNative](_value: number) {
		this._showParts();
	}

	[hourProperty.setNative](_value: number) {
		this._showParts();
	}

	[minuteProperty.setNative](_value: number) {
		this._showParts();
	}

	[dateProperty.setNative](value: Date) {
		this._show(value);
	}

	[showTimeProperty.setNative](_value: boolean) {
		this._syncTime();
		this.requestLayout();
	}

	[colorProperty.setNative](value: Color) {
		this._fields.setColor(value instanceof Color ? argb(value) : TEXT);
	}

	[fontInternalProperty.setNative](value: any) {
		this._fields.setFont(value);
		this.requestLayout();
	}
}

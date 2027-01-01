export * from './slider-common';

import { SliderBase, maxValueProperty, minValueProperty, valueProperty } from './slider-common';
import { colorProperty } from '../styling/style-properties';
import { ACCENT, CONTROL, TEXT } from '../styling/theme.tizen';
import { Color } from '../../color';
import { layout } from '../../utils';
import { argb, createView, NUINode, Op } from '../../utils/nui.tizen';

const WIDTH = 200;
const HEIGHT = 32;
const TRACK = 4;
const THUMB = 18;
const INSET = 8;
const STEPS = 20;

/** Left and Right on the remote change the value, by `accessibilityStep` or a twentieth of the range. */
export class Slider extends SliderBase {
	private _track: NUINode | null = null;
	private _fill: NUINode | null = null;
	private _thumb: NUINode | null = null;

	createNativeView() {
		const view = createView();
		this._track = view.part(createView());
		this._fill = view.part(createView());
		this._thumb = view.part(createView());
		this._track.call(Op.Background, CONTROL);
		this._fill.call(Op.Background, ACCENT);
		this._thumb.call(Op.Background, TEXT);
		const px = layout.toDevicePixels;
		this._track.call(Op.Radius, ...Array(4).fill(px(TRACK) / 2));
		this._fill.call(Op.Radius, ...Array(4).fill(px(TRACK) / 2));
		this._thumb.call(Op.Radius, ...Array(4).fill(px(THUMB) / 2));
		return view;
	}

	initNativeView(): void {
		super.initNativeView();
		(this as any)._setFocusable();
	}

	disposeNativeView(): void {
		this._track = this._fill = this._thumb = null;
		super.disposeNativeView();
	}

	_onRemoteKey(key: string, pressed: boolean): boolean {
		const direction = key === 'Right' ? 1 : key === 'Left' ? -1 : 0;
		if (direction && pressed) {
			const range = this.maxValue - this.minValue;
			const step = this.accessibilityStep || (Number.isInteger(range) ? Math.max(1, Math.round(range / STEPS)) : range / STEPS);
			valueProperty.nativeValueChange(this, Math.min(this.maxValue, Math.max(this.minValue, this.value + direction * step)));
			this._syncValue();
		}
		return !!direction;
	}

	public onMeasure(widthMeasureSpec: number, heightMeasureSpec: number): void {
		(this as any)._setNaturalSize(widthMeasureSpec, heightMeasureSpec, layout.toDevicePixels(WIDTH), layout.toDevicePixels(HEIGHT));
	}

	public onLayout(left: number, top: number, right: number, bottom: number): void {
		this._syncValue();
	}

	private _syncValue(): void {
		const [, , width, height] = (this as any)._frame ?? [0, 0, 0, 0];
		const [track, thumb, inset] = [TRACK, THUMB, INSET].map((size) => layout.toDevicePixels(size));
		const length = Math.max(0, width - 2 * inset);
		const range = this.maxValue - this.minValue;
		const at = range > 0 ? (this.value - this.minValue) / range : 0;
		this._track.call(Op.Frame, inset, (height - track) / 2, length, track);
		this._fill.call(Op.Frame, inset, (height - track) / 2, length * at, track);
		this._thumb.call(Op.Frame, inset + (length - thumb) * at, (height - thumb) / 2, thumb, thumb);
	}

	[valueProperty.setNative](_value: number) {
		this._syncValue();
	}

	[minValueProperty.setNative](_value: number) {
		this._syncValue();
	}

	[maxValueProperty.setNative](_value: number) {
		this._syncValue();
	}

	[colorProperty.setNative](value: Color) {
		this._fill.call(Op.Background, value instanceof Color ? argb(value) : ACCENT);
	}
}

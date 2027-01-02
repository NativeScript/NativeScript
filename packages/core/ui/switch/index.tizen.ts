export * from './switch-common';

import { SwitchBase, checkedProperty, offBackgroundColorProperty } from './switch-common';
import { backgroundInternalProperty, colorProperty } from '../styling/style-properties';
import { ACCENT, CONTROL, TEXT } from '../styling/theme.tizen';
import { Color } from '../../color';
import { layout } from '../../utils';
import { argb, createView, NUINode, Op, Property } from '../../utils/nui.tizen';

const WIDTH = 52;
const HEIGHT = 28;
const GAP = 4;
const DURATION = 120;

/** `color` is the thumb, `background-color` the track when it's on. */
export class Switch extends SwitchBase {
	private _track: NUINode | null = null;
	private _thumb: NUINode | null = null;

	createNativeView() {
		const view = createView();
		this._track = view.part(createView());
		this._thumb = view.part(createView());
		this._thumb.call(Op.Background, TEXT);
		const px = layout.toDevicePixels;
		const size = px(HEIGHT - 2 * GAP);
		this._track.call(Op.Frame, 0, 0, px(WIDTH), px(HEIGHT));
		this._track.call(Op.Radius, ...Array(4).fill(px(HEIGHT) / 2));
		this._thumb.call(Op.Frame, px(GAP), px(GAP), size, size);
		this._thumb.call(Op.Radius, ...Array(4).fill(size / 2));
		return view;
	}

	initNativeView(): void {
		super.initNativeView();
		(this as any)._setFocusable();
		this._syncTrack();
		// the focus ring follows the track
		this.nativeViewProtected.call(Op.Radius, ...Array(4).fill(layout.toDevicePixels(HEIGHT) / 2));
	}

	disposeNativeView(): void {
		this._track = this._thumb = null;
		super.disposeNativeView();
	}

	_onOkKey(down: boolean): void {
		if (!down) {
			checkedProperty.nativeValueChange(this, !this.checked);
			this._showChecked(DURATION);
		}
	}

	public onMeasure(widthMeasureSpec: number, heightMeasureSpec: number): void {
		// the track doesn't stretch
		this.setMeasuredDimension(layout.toDevicePixels(WIDTH), layout.toDevicePixels(HEIGHT));
	}

	private _showChecked(duration: number): void {
		this._thumb.call(Op.Animate, Property.PositionX, layout.toDevicePixels(this.checked ? WIDTH - HEIGHT + GAP : GAP), duration, false);
		this._syncTrack();
	}

	private _syncTrack(): void {
		const on = this.style.backgroundColor;
		this._track.call(Op.Background, this.checked ? (on instanceof Color ? argb(on) : ACCENT) : this.offBackgroundColor ? argb(this.offBackgroundColor) : CONTROL);
	}

	[checkedProperty.setNative](_value: any) {
		this._showChecked(0);
	}

	[backgroundInternalProperty.setNative](_value: any) {
		this._syncTrack();
	}

	_redrawNativeBackground(_value: any): void {
		this.nativeViewProtected.call(Op.Border, 0, 0);
		this._syncTrack();
	}

	[offBackgroundColorProperty.setNative](_value: any) {
		this._syncTrack();
	}

	[colorProperty.setNative](value: any) {
		this._thumb.call(Op.Background, value instanceof Color ? argb(value) : TEXT);
	}
}

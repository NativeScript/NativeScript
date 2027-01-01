export * from './progress-common';

import { ProgressBase, maxValueProperty, valueProperty } from './progress-common';
import { colorProperty } from '../styling/style-properties';
import { ACCENT, CONTROL } from '../styling/theme.tizen';
import { Color } from '../../color';
import { layout } from '../../utils';
import { argb, createView, NUINode, Op } from '../../utils/nui.tizen';

const WIDTH = 160;
const HEIGHT = 6;

export class Progress extends ProgressBase {
	private _fill: NUINode | null = null;

	createNativeView() {
		const track = createView();
		this._fill = track.part(createView());
		this._fill.call(Op.Background, ACCENT);
		return track;
	}

	_defaultBackground() {
		return { color: CONTROL, radius: HEIGHT / 2 };
	}

	disposeNativeView(): void {
		this._fill = null;
		super.disposeNativeView();
	}

	public onMeasure(widthMeasureSpec: number, heightMeasureSpec: number): void {
		(this as any)._setNaturalSize(widthMeasureSpec, heightMeasureSpec, layout.toDevicePixels(WIDTH), layout.toDevicePixels(HEIGHT));
	}

	public onLayout(left: number, top: number, right: number, bottom: number): void {
		this._syncFill();
	}

	private _syncFill(): void {
		const [, , width, height] = (this as any)._frame ?? [0, 0, 0, 0];
		const radius = height / 2;
		this._fill.call(Op.Frame, 0, 0, this.maxValue > 0 ? (width * this.value) / this.maxValue : 0, height);
		this._fill.call(Op.Radius, radius, radius, radius, radius);
	}

	[valueProperty.setNative](_value: number) {
		this._syncFill();
	}

	[maxValueProperty.setNative](_value: number) {
		this._syncFill();
	}

	[colorProperty.setNative](value: Color) {
		this._fill.call(Op.Background, value instanceof Color ? argb(value) : ACCENT);
	}
}

export * from './activity-indicator-common';

import { ActivityIndicatorBase, busyProperty } from './activity-indicator-common';
import { colorProperty } from '../styling/style-properties';
import { TEXT } from '../styling/theme.tizen';
import { Color } from '../../color';
import { layout } from '../../utils';
import { argb, createView, NUINode, Op, Property } from '../../utils/nui.tizen';

const SIZE = 32;
const DOTS = 8;
const TURN = 900;

/** A ring of fading dots that turns while busy. */
export class ActivityIndicator extends ActivityIndicatorBase {
	private _ring: NUINode | null = null;
	private _dots: NUINode[] = [];

	createNativeView() {
		const view = createView();
		this._ring = view.part(createView());
		this._dots = Array.from({ length: DOTS }, (_, i) => {
			const dot = this._ring.part(createView());
			dot.call(Op.Background, TEXT);
			dot.call(Op.Opacity, (i + 1) / DOTS);
			return dot;
		});
		this._ring.call(Op.Visible, false);
		return view;
	}

	disposeNativeView(): void {
		this._ring = null;
		this._dots = [];
		super.disposeNativeView();
	}

	public onMeasure(widthMeasureSpec: number, heightMeasureSpec: number): void {
		const size = layout.toDevicePixels(SIZE);
		(this as any)._setNaturalSize(widthMeasureSpec, heightMeasureSpec, size, size);
	}

	public onLayout(left: number, top: number, right: number, bottom: number): void {
		const width = right - left;
		const height = bottom - top;
		const size = Math.min(width, height);
		const dot = size / 6;
		const radius = dot / 2;
		this._ring.call(Op.Frame, (width - size) / 2, (height - size) / 2, size, size);
		this._dots.forEach((node, i) => {
			const angle = (i / DOTS) * 2 * Math.PI;
			const distance = (size - dot) / 2;
			node.call(Op.Frame, distance + Math.cos(angle) * distance, distance + Math.sin(angle) * distance, dot, dot);
			node.call(Op.Radius, radius, radius, radius, radius);
		});
	}

	[busyProperty.setNative](value: boolean) {
		this._ring.call(Op.Visible, value);
		// around its center
		this._ring.call(Op.Transform, 1, 1, 0, 0, 0, 0.5, 0.5);
		this._ring.call(Op.Animate, Property.Orientation, 360, value ? TURN : 0, true);
	}

	[colorProperty.setNative](value: Color) {
		this._dots.forEach((dot) => dot.call(Op.Background, value instanceof Color ? argb(value) : TEXT));
	}
}

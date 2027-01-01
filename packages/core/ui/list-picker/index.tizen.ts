export * from './list-picker-common';

import { ListPickerBase, itemsProperty, selectedIndexProperty } from './list-picker-common';
import { colorProperty, fontInternalProperty } from '../styling/style-properties';
import { getNumericFontWeight } from '../styling/font-common';
import { CONTROL_BACKGROUND, FONT_SIZE, TEXT } from '../styling/theme.tizen';
import { Color } from '../../color';
import { layout } from '../../utils';
import { Align, argb, createLabel, createView, NUINode, Op, unpack } from '../../utils/nui.tizen';

const WIDTH = 240;
const PADDING = 10;
const ARROW = 32;
const DIM = 0.3;

/** One item between two arrows; Left and Right on the remote change it. */
export class ListPicker extends ListPickerBase {
	private _label: NUINode | null = null;
	private _arrows: NUINode[] = [];

	createNativeView() {
		const view = createView();
		const size = layout.toDevicePixels(FONT_SIZE);
		this._label = view.part(createLabel('', size, TEXT, Align.Center));
		this._arrows = ['‹', '›'].map((arrow) => view.part(createLabel(arrow, size * 1.4, TEXT, Align.Center)));
		return view;
	}

	_defaultBackground() {
		return CONTROL_BACKGROUND;
	}

	initNativeView(): void {
		super.initNativeView();
		(this as any)._setFocusable();
	}

	disposeNativeView(): void {
		this._label = null;
		this._arrows = [];
		super.disposeNativeView();
	}

	private get _last(): number {
		return (this.items?.length ?? 0) - 1;
	}

	_onRemoteKey(key: string, pressed: boolean): boolean {
		const direction = key === 'Right' ? 1 : key === 'Left' ? -1 : 0;
		const index = this.selectedIndex + direction;
		if (direction && pressed && index >= 0 && index <= this._last) {
			selectedIndexProperty.nativeValueChange(this, index);
			this.updateSelectedValue(index);
			this._showItem();
		}
		return !!direction;
	}

	private _showItem(): void {
		const index = this.selectedIndex;
		this._label.call(Op.Text, false, index >= 0 ? `${this._getItemAsString(index)}` : '');
		this._arrows[0].call(Op.Opacity, index > 0 ? 1 : DIM);
		this._arrows[1].call(Op.Opacity, index < this._last ? 1 : DIM);
	}

	public onMeasure(widthMeasureSpec: number, heightMeasureSpec: number): void {
		const px = layout.toDevicePixels;
		(this as any)._setNaturalSize(widthMeasureSpec, heightMeasureSpec, px(WIDTH), unpack(this._label.call(Op.Measure, 0)).height + 2 * px(PADDING));
	}

	public onLayout(left: number, top: number, right: number, bottom: number): void {
		const arrow = layout.toDevicePixels(ARROW);
		const width = right - left;
		const height = bottom - top;
		this._label.call(Op.Frame, arrow, 0, Math.max(0, width - 2 * arrow), height);
		this._arrows[0].call(Op.Frame, 0, 0, arrow, height);
		this._arrows[1].call(Op.Frame, width - arrow, 0, arrow, height);
	}

	[itemsProperty.setNative](_value: any) {
		selectedIndexProperty.coerce(this);
		this._showItem();
	}

	[selectedIndexProperty.setNative](_value: number) {
		this._showItem();
	}

	[colorProperty.setNative](value: Color) {
		[this._label, ...this._arrows].forEach((label) => label.call(Op.TextColor, value instanceof Color ? argb(value) : TEXT));
	}

	[fontInternalProperty.setNative](value: any) {
		this._label.call(Op.Font, layout.toDevicePixels(value?.fontSize || FONT_SIZE), value ? getNumericFontWeight(value.fontWeight) : 400, !!value?.isItalic, value?.tizenFamily ?? '');
		this.requestLayout();
	}
}

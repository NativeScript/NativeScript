export * from './segmented-bar-common';

import { SegmentedBarBase, SegmentedBarItemBase, itemsProperty, selectedBackgroundColorProperty, selectedIndexProperty, selectedTextColorProperty } from './segmented-bar-common';
import { Segments } from './segments.tizen';
import { colorProperty, fontInternalProperty } from '../styling/style-properties';
import { ACCENT, CONTROL_BACKGROUND, TEXT } from '../styling/theme.tizen';
import { Color } from '../../color';
import { argb, createView } from '../../utils/nui.tizen';

export class SegmentedBarItem extends SegmentedBarItemBase {
	public _update(): void {
		(this.parent as SegmentedBar)?._syncTitles();
	}
}

export class SegmentedBar extends SegmentedBarBase {
	private _segments: Segments | null = null;

	createNativeView() {
		const view = createView();
		this._segments = new Segments(view, { text: TEXT, selectedText: TEXT, background: 0, selectedBackground: ACCENT }, CONTROL_BACKGROUND.radius);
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
		this._segments = null;
		super.disposeNativeView();
	}

	_syncTitles(): void {
		this._segments?.setTitles((this.items ?? []).map((item) => item.title || ''));
		this.requestLayout();
	}

	_onRemoteKey(key: string, pressed: boolean): boolean {
		const index = this._segments.moveTo(key);
		if (index === null) {
			return false;
		}
		if (pressed) {
			this._segments.select(index);
			selectedIndexProperty.nativeValueChange(this, index);
		}
		return true;
	}

	public onMeasure(widthMeasureSpec: number, heightMeasureSpec: number): void {
		const { width, height } = this._segments.measure();
		(this as any)._setNaturalSize(widthMeasureSpec, heightMeasureSpec, width, height);
	}

	public onLayout(left: number, top: number, right: number, bottom: number): void {
		this._segments.layout(right - left, bottom - top, true);
	}

	[itemsProperty.setNative](_value: SegmentedBarItemBase[]) {
		this._syncTitles();
		selectedIndexProperty.coerce(this);
		this._segments.select(this.selectedIndex);
	}

	[selectedIndexProperty.setNative](value: number) {
		this._segments.select(value);
	}

	[selectedBackgroundColorProperty.setNative](value: Color) {
		this._segments.setColors({ selectedBackground: value instanceof Color ? argb(value) : ACCENT });
	}

	[selectedTextColorProperty.setNative](value: Color) {
		this._segments.setColors({ selectedText: value instanceof Color ? argb(value) : TEXT });
	}

	[colorProperty.setNative](value: Color) {
		this._segments.setColors({ text: value instanceof Color ? argb(value) : TEXT });
	}

	[fontInternalProperty.setNative](value: any) {
		this._segments.setFont(value);
		this.requestLayout();
	}
}

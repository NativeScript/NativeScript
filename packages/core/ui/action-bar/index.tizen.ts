export * from './action-bar-common';

import { ActionBarBase, ActionItemBase } from './action-bar-common';
import { View } from '../core/view';
import { colorProperty, fontInternalProperty } from '../styling/style-properties';
import { Color } from '../../color';
import { Font } from '../styling/font';
import { layout } from '../../utils';
import { nuiColor, propertyMap } from '../../utils/nui.tizen';

const HEIGHT = 56;
const MARGIN = 32;
const TITLE_SIZE = 24;
const TITLE_COLOR = new Color('white');

export class ActionItem extends ActionItemBase {}

export class NavigationButton extends ActionItem {}

/** The title, or the titleView, at the top of the page. Back is a key on the remote. TODO: action items */
export class ActionBar extends ActionBarBase {
	private _title: any;

	createNativeView() {
		const bar = new Tizen.NUI.BaseComponents.View();
		this._title = new Tizen.NUI.BaseComponents.TextLabel('');
		this._title.PixelSize = layout.toDevicePixels(TITLE_SIZE);
		this._title.TextColor = nuiColor(TITLE_COLOR);
		this._title.VerticalAlignment = Tizen.NUI.VerticalAlignment.Center;
		bar.Add(this._title);
		return bar;
	}

	disposeNativeView(): void {
		this._title = null;
		super.disposeNativeView();
	}

	public _addChildFromBuilder(name: string, value: any): void {
		if (value instanceof NavigationButton) {
			this.navigationButton = value;
		} else if (value instanceof ActionItemBase) {
			this.actionItems?.addItem(value);
		} else if (value instanceof View) {
			this.titleView = value;
		}
	}

	public _addViewToNativeVisualTree(child: View): boolean {
		if (child === this.titleView && child.nativeViewProtected && this.nativeViewProtected) {
			this.nativeViewProtected.Add(child.nativeViewProtected);
			this._title.Hide();
			return true;
		}
		return false;
	}

	public _removeViewFromNativeVisualTree(child: View): void {
		if (child === this.titleView && child.nativeViewProtected && this.nativeViewProtected) {
			this.nativeViewProtected.Remove(child.nativeViewProtected);
			this._title.Show();
		}
		super._removeViewFromNativeVisualTree(child);
	}

	public onMeasure(widthMeasureSpec: number, heightMeasureSpec: number): void {
		const width = layout.getMeasureSpecSize(widthMeasureSpec);
		const height = layout.toDevicePixels(HEIGHT);
		if (this.titleView) {
			const margins = 2 * layout.toDevicePixels(MARGIN);
			View.measureChild(this, this.titleView, layout.makeMeasureSpec(width - margins, layout.AT_MOST), layout.makeMeasureSpec(height, layout.AT_MOST));
		}
		this.setMeasuredDimension(width, height);
	}

	public onLayout(left: number, top: number, right: number, bottom: number): void {
		const margin = layout.toDevicePixels(MARGIN);
		if (this.titleView) {
			View.layoutChild(this, this.titleView, margin, 0, right - left - margin, bottom - top);
		} else {
			this._title.Position = new Tizen.NUI.Position(margin, 0);
			this._title.Size = new Tizen.NUI.Size(Math.max(0, right - left - 2 * margin), bottom - top);
		}
	}

	public update(): void {
		this._onTitlePropertyChanged();
		this.requestLayout();
	}

	public _onTitlePropertyChanged(): void {
		if (this._title) {
			this._title.Text = this.title || '';
		}
	}

	[colorProperty.setNative](value: Color) {
		this._title.TextColor = nuiColor(value instanceof Color ? value : TITLE_COLOR);
	}

	[fontInternalProperty.setNative](value: Font) {
		this._title.PixelSize = layout.toDevicePixels(value?.fontSize || TITLE_SIZE);
		this._title.FontStyle = propertyMap({ weight: value?.isBold ? 'bold' : 'normal', slant: value?.isItalic ? 'italic' : 'normal' });
	}
}

export * from './action-bar-common';

import { ActionBarBase, ActionItemBase } from './action-bar-common';
import { View } from '../core/view';
import type { ViewBase } from '../core/view-base';
import { Button } from '../button';
import { Image } from '../image';
import { colorProperty, fontInternalProperty } from '../styling/style-properties';
import { getNumericFontWeight } from '../styling/font-common';
import { TEXT } from '../styling/theme.tizen';
import { Color } from '../../color';
import { Font } from '../styling/font';
import { layout } from '../../utils';
import { argb, createLabel, createView, NUINode, Op } from '../../utils/nui.tizen';

const HEIGHT = 56;
const MARGIN = 32;
const GAP = 8;
const ICON_SIZE = 32;
const TITLE_SIZE = 24;
/** Apps often name an icon of Android or iOS only. */
const BACK = '←';

export class ActionItem extends ActionItemBase {}

export class NavigationButton extends ActionItem {}

interface Entry {
	item: ActionItemBase;
	view: View;
}

/** The title or the titleView, and the action items, at the top of the page. Back is a key on the remote. */
export class ActionBar extends ActionBarBase {
	private _title: NUINode | null = null;
	private _entries: Entry[] = [];

	createNativeView() {
		const bar = createView();
		this._title = bar.part(createLabel('', layout.toDevicePixels(TITLE_SIZE), TEXT));
		return bar;
	}

	initNativeView(): void {
		super.initNativeView();
		this.update();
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

	public eachChild(callback: (child: ViewBase) => boolean): void {
		super.eachChild(callback);
		this._entries.forEach(({ item, view }) => view !== item.actionView && callback(view));
	}

	public eachChildView(callback: (child: View) => boolean): void {
		super.eachChildView(callback);
		this._entries.forEach(({ view }) => callback(view));
	}

	public _addViewToNativeVisualTree(child: View): boolean {
		if (!child.nativeViewProtected || !this.nativeViewProtected || !(child instanceof View)) {
			return false;
		}
		this.nativeViewProtected.add(child.nativeViewProtected);
		if (child === this.titleView) {
			this._title.call(Op.Visible, false);
		}
		return true;
	}

	public _removeViewFromNativeVisualTree(child: View): void {
		if (child.nativeViewProtected && this.nativeViewProtected) {
			this.nativeViewProtected.remove(child.nativeViewProtected);
			if (child === this.titleView) {
				this._title.call(Op.Visible, true);
			}
		}
		super._removeViewFromNativeVisualTree(child);
	}

	/** An item has no view of its own, so the bar shows a button for it. */
	private _syncItems(): void {
		const navigation = this.navigationButton;
		const items: ActionItemBase[] = [...((this.actionItems?.getVisibleItems() ?? []) as ActionItemBase[])];
		// without a listener it only goes back, as the remote does
		if (navigation?.hasListeners(ActionItemBase.tapEvent) && navigation.visibility !== 'collapse') {
			items.unshift(navigation as ActionItemBase);
		}
		const old = this._entries;
		this._entries = items.map((item) => old.find((entry) => entry.item === item && (!item.actionView || entry.view === item.actionView)) ?? { item, view: item.actionView ?? this._createItemView(item) });
		for (const { item, view } of old) {
			if (view !== item.actionView && !this._entries.some((entry) => entry.view === view)) {
				this._removeView(view);
			}
		}
		for (const { item, view } of this._entries) {
			if (view instanceof Button) {
				view.text = item.text || '';
				if (item === navigation && !item.text) {
					view.text = BACK;
					view.fontSize = TITLE_SIZE;
				}
			} else if (view instanceof Image && view !== item.actionView) {
				view.src = item.icon;
			}
			if (view !== item.actionView && !view.parent) {
				this._addView(view);
			}
		}
	}

	private _createItemView(item: ActionItemBase): View {
		const view = item.icon && !item.text ? new Image() : new Button();
		if (view instanceof Image) {
			view.width = view.height = ICON_SIZE;
		}
		view.className = 'action-item';
		const ref = new WeakRef(item);
		view.on('tap', () => ref.deref()?._raiseTap());
		return view;
	}

	public onMeasure(widthMeasureSpec: number, heightMeasureSpec: number): void {
		const width = layout.getMeasureSpecSize(widthMeasureSpec);
		const height = layout.toDevicePixels(HEIGHT);
		const atMost = layout.makeMeasureSpec(height, layout.AT_MOST);
		let left = width - 2 * layout.toDevicePixels(MARGIN);
		for (const { item, view } of this._entries) {
			// its parent is the item, which has no native view
			if (view === item.actionView && view.nativeViewProtected) {
				this.nativeViewProtected.add(view.nativeViewProtected);
			}
			left -= View.measureChild(this, view, layout.makeMeasureSpec(Math.max(0, left), layout.AT_MOST), atMost).measuredWidth + layout.toDevicePixels(GAP);
		}
		if (this.titleView) {
			View.measureChild(this, this.titleView, layout.makeMeasureSpec(Math.max(0, left), layout.AT_MOST), atMost);
		}
		this.setMeasuredDimension(width, height);
	}

	public onLayout(left: number, top: number, right: number, bottom: number): void {
		const margin = layout.toDevicePixels(MARGIN);
		const gap = layout.toDevicePixels(GAP);
		const height = bottom - top;
		let start = margin;
		let end = right - left - margin;
		const place = (view: View, x: number, width: number) => {
			const y = Math.round((height - view.getMeasuredHeight()) / 2);
			View.layoutChild(this, view, x, y, x + width, y + view.getMeasuredHeight());
		};
		for (const { item, view } of [...this._entries].reverse()) {
			const width = view.getMeasuredWidth();
			if (item === this.navigationButton) {
				place(view, start, width);
				start += width + gap;
			} else {
				end -= width;
				place(view, end, width);
				end -= gap;
			}
		}
		if (this.titleView) {
			View.layoutChild(this, this.titleView, start, 0, end, height);
		} else {
			this._title.call(Op.Frame, start, 0, Math.max(0, end - start), height);
		}
	}

	public update(): void {
		if (this.nativeViewProtected) {
			this._syncItems();
		}
		this._onTitlePropertyChanged();
		this.requestLayout();
	}

	public _onTitlePropertyChanged(): void {
		this._title?.call(Op.Text, false, this.title || '');
	}

	[colorProperty.setNative](value: Color) {
		this._title.call(Op.TextColor, value instanceof Color ? argb(value) : TEXT);
	}

	[fontInternalProperty.setNative](value: Font) {
		this._title.call(Op.Font, layout.toDevicePixels(value?.fontSize || TITLE_SIZE), value ? getNumericFontWeight(value.fontWeight) : 400, !!value?.isItalic, (value as any)?.tizenFamily ?? '');
	}
}

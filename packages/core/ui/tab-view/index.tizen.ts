export * from './tab-view-common';

import { TabViewBase, TabViewItemBase, itemsProperty, selectedIndexProperty, selectedTabTextColorProperty, tabBackgroundColorProperty, tabTextColorProperty, tabTextFontSizeProperty } from './tab-view-common';
import { TabViewItem as TabViewItemDefinition } from '.';
import { View } from '../core/view';
import type { ViewBase } from '../core/view-base';
import { Frame } from '../frame';
import { Segments } from '../segmented-bar/segments.tizen';
import { fontInternalProperty } from '../styling/style-properties';
import { ACCENT, CONTROL, HINT, PANEL, TEXT } from '../styling/theme.tizen';
import { focusedView, focusFirst } from '../../application/window-helper.tizen';
import { Color } from '../../color';
import { layout } from '../../utils';
import { argb, createView, Op } from '../../utils/nui.tizen';

const TAB_RADIUS = 6;
// a TV can cut off the edges of the picture
const MARGIN = 24;
const GAP = 6;

export class TabViewItem extends TabViewItemBase {
	public _update(): void {
		(this.parent as TabView)?._syncTitles();
	}

	private _isSettingUp = false;

	/** The NUI views of a tab are made when it's first shown. */
	public _setupUI(context: any, atIndex?: number, parentIsLoaded?: boolean): void {
		this._isSettingUp = !this.canBeLoaded;
		super._setupUI(context, atIndex, parentIsLoaded);
		this._isSettingUp = false;
	}

	public eachChild(callback: (child: ViewBase) => boolean): void {
		if (!this._isSettingUp) {
			super.eachChild(callback);
		}
	}

	_show(): void {
		this.canBeLoaded = true;
		if (this._context) {
			this.view._setupUI(this._context);
		}
		if (this.isLoaded) {
			this.loadView(this.view);
		}
	}

	// an item has no native view
	public _addViewToNativeVisualTree(child: ViewBase): boolean {
		return !!(this.parent as TabView)?._addViewToNativeVisualTree(child as View);
	}
}

/** The row of tabs: a view of its own, as the remote goes from it to what is in the tab. */
class TabStrip extends View {
	segments: Segments;

	createNativeView() {
		const view = createView();
		this.segments = new Segments(view, { text: HINT, selectedText: TEXT, background: 0, selectedBackground: CONTROL }, TAB_RADIUS);
		return view;
	}

	initNativeView(): void {
		super.initNativeView();
		(this as any)._setFocusable();
	}

	_defaultBackground() {
		const color = (this.parent as TabView)?.tabBackgroundColor;
		return { color: color instanceof Color ? argb(color) : PANEL, radius: 0 };
	}

	_drawFocus(focused: boolean): void {
		this.segments.setColors({ selectedBackground: focused ? ACCENT : CONTROL });
	}

	_onRemoteKey(key: string, pressed: boolean): boolean {
		const index = this.segments.moveTo(key);
		if (index !== null && pressed) {
			(this.parent as TabView)._selectByKey(index);
		}
		return index !== null;
	}

	public onMeasure(widthMeasureSpec: number, heightMeasureSpec: number): void {
		const { width, height } = this.segments.measure();
		(this as any)._setNaturalSize(widthMeasureSpec, heightMeasureSpec, width + 2 * layout.toDevicePixels(MARGIN), height + 2 * layout.toDevicePixels(GAP));
	}

	public onLayout(left: number, top: number, right: number, bottom: number): void {
		this.segments.layout(right - left, bottom - top, false, layout.toDevicePixels(MARGIN), layout.toDevicePixels(GAP));
	}
}

function hasFocus(view: View): boolean {
	let focused = focusedView() as any;
	while (focused && focused !== view) {
		focused = focused.parent;
	}
	return !!focused;
}

/** A tab's view is loaded when the tab is first shown. */
export class TabView extends TabViewBase {
	private _strip: TabStrip;

	constructor() {
		super();
		this._strip = new TabStrip();
		this._addView(this._strip);
	}

	public eachChild(callback: (child: ViewBase) => boolean): void {
		if (this._strip) {
			callback(this._strip);
		}
		super.eachChild(callback);
	}

	public eachChildView(callback: (child: View) => boolean): void {
		callback(this._strip);
		const item = this.items?.[this.selectedIndex];
		if (item?.view) {
			callback(item.view);
		}
	}

	onLoaded(): void {
		super.onLoaded();
		this._syncTitles();
		this._showSelected();
	}

	_syncTitles(): void {
		const segments = this._strip.segments;
		if (segments) {
			segments.setTitles((this.items ?? []).map((item) => item.title || ''));
			segments.select(this.selectedIndex);
			this._strip.requestLayout();
		}
	}

	_selectByKey(index: number): void {
		selectedIndexProperty.nativeValueChange(this, index);
		this._showSelected();
	}

	private _showSelected(): void {
		if (!this.isLoaded || !this.nativeViewProtected) {
			return;
		}
		const selected = this.items?.[this.selectedIndex];
		if (selected) {
			(selected as TabViewItem)._show();
			if (selected.view instanceof Frame) {
				selected.view._pushInFrameStackRecursive();
			}
		}
		for (const item of this.items ?? []) {
			item.view?.nativeViewProtected?.call(Op.Visible, item === selected);
			if (item !== selected && item.view && hasFocus(item.view)) {
				// wait for the next layout: NUI can't focus a view before its first one
				setTimeout(() => setTimeout(() => focusFirst(selected?.view) || this._strip.focus(), 0), 0);
			}
		}
		this._strip.segments?.select(this.selectedIndex);
		selected?.view?.requestLayout();
		this.requestLayout();
	}

	public _addViewToNativeVisualTree(child: View): boolean {
		if (!child.nativeViewProtected || !this.nativeViewProtected) {
			return false;
		}
		this.nativeViewProtected.add(child.nativeViewProtected);
		return true;
	}

	public onMeasure(widthMeasureSpec: number, heightMeasureSpec: number): void {
		const width = layout.getMeasureSpecSize(widthMeasureSpec);
		const height = layout.getMeasureSpecSize(heightMeasureSpec);
		const heightMode = layout.getMeasureSpecMode(heightMeasureSpec);
		const strip = View.measureChild(this, this._strip, widthMeasureSpec, layout.makeMeasureSpec(height, heightMode === layout.UNSPECIFIED ? heightMode : layout.AT_MOST));
		const view = this.items?.[this.selectedIndex]?.view;
		const content = view?.nativeViewProtected ? View.measureChild(this, view, widthMeasureSpec, layout.makeMeasureSpec(Math.max(0, height - strip.measuredHeight), heightMode)) : { measuredWidth: 0, measuredHeight: 0 };
		(this as any)._setNaturalSize(widthMeasureSpec, heightMeasureSpec, Math.max(width, strip.measuredWidth, content.measuredWidth), strip.measuredHeight + content.measuredHeight);
	}

	public onLayout(left: number, top: number, right: number, bottom: number): void {
		const width = right - left;
		const height = bottom - top;
		const strip = this._strip.getMeasuredHeight();
		const below = this.androidTabsPosition === 'bottom';
		View.layoutChild(this, this._strip, 0, below ? height - strip : 0, width, below ? height : strip);
		const view = this.items?.[this.selectedIndex]?.view;
		if (view?.nativeViewProtected) {
			View.layoutChild(this, view, 0, below ? 0 : strip, width, below ? height - strip : height);
		}
	}

	[itemsProperty.setNative](_value: TabViewItemDefinition[]) {
		selectedIndexProperty.coerce(this);
		this._syncTitles();
		this._showSelected();
	}

	[selectedIndexProperty.setNative](_value: number) {
		this._showSelected();
	}

	[tabTextColorProperty.setNative](value: Color) {
		this._strip.segments?.setColors({ text: value instanceof Color ? argb(value) : HINT });
	}

	[selectedTabTextColorProperty.setNative](value: Color) {
		this._strip.segments?.setColors({ selectedText: value instanceof Color ? argb(value) : TEXT });
	}

	[tabBackgroundColorProperty.setNative](_value: Color) {
		if (this._strip.nativeViewProtected) {
			this._strip._redrawNativeBackground(this._strip.style.backgroundInternal as any);
		}
	}

	[tabTextFontSizeProperty.setNative](_value: number) {
		this._syncFont();
	}

	[fontInternalProperty.setNative](_value: any) {
		this._syncFont();
	}

	private _syncFont(): void {
		this._strip.segments?.setFont(this.style.fontInternal as any, this.tabTextFontSize);
		this._strip.requestLayout();
	}
}

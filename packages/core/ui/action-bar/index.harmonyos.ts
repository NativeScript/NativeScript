export * from './action-bar-common';

import type { ActionItem as ActionItemDefinition } from '.';
import { ActionBarBase, ActionItemBase } from './action-bar-common';
import { View } from '../core/view';
import { colorProperty, fontInternalProperty } from '../styling/style-properties';
import { Color } from '../../color';
import type { Background } from '../styling/background';
import { syncSystemBars } from '../styling/system-bars.harmonyos';
import { Font } from '../styling/font';
import type { Font as HarmonyOSFont } from '../styling/font.harmonyos';
import { setFont } from '../text-base/index.harmonyos';
import { isSystemURI, layout } from '../../utils';
import { appearanceObservers, isScreenRound, textColor } from '../../application/window-helper.harmonyos';
import { toBase64 } from '../../utils/base64.harmonyos';
import { createIcon } from '../../utils/icon.harmonyos';
import { createNode, createWidget, destroyWidget, onNodeEvent, setColor, type Widget } from '../../utils/arkui.harmonyos';

const HEIGHT = 56;
const MARGIN = 12;
const BUTTON_SIZE = 40;
const ICON_SIZE = 24;
const TITLE_SIZE = 20;
const TEXT_SIZE = 16;

const BACK_ICON = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="#000" d="M20 11H7.8l5.6-5.6L12 4l-8 8 8 8 1.4-1.4L7.8 13H20z"/></svg>';
let backIcon: string;

export class ActionItem extends ActionItemBase {}

export class NavigationButton extends ActionItem {}

interface Button {
	widget: Widget;
	isIcon: boolean;
	dispose(): void;
}

/** A back button, the title or titleView, and the action items. */
export class ActionBar extends ActionBarBase {
	private _title: Widget = null;
	private _back: Button | null = null;
	private _buttons: (Button | View)[] = [];

	initNativeView(): void {
		super.initNativeView();
		this._title = createWidget(createNode(ArkUI_NodeType.TEXT), NSLayoutKind.NONE);
		ns_widget_set_float(this._title, ArkUI_NodeAttributeType.FONT_SIZE, layout.toDevicePixels(TITLE_SIZE));
		ns_widget_set_int(this._title, ArkUI_NodeAttributeType.FONT_WEIGHT, ArkUI_FontWeight.BOLD);
		ns_widget_set_int(this._title, ArkUI_NodeAttributeType.TEXT_MAX_LINES, 1);
		ns_widget_set_int(this._title, ArkUI_NodeAttributeType.TEXT_OVERFLOW, ArkUI_TextOverflow.ELLIPSIS);
		ns_widget_insert(this._widget, this._title, 0);
		this.update();
	}

	_redrawNativeBackground(value: Background): void {
		super._redrawNativeBackground(value);
		syncSystemBars();
	}

	disposeNativeView(): void {
		this._clearButtons();
		destroyWidget(this._title);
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
		super._addViewToNativeVisualTree(child);
		if (this._widget && child._widget) {
			ns_widget_insert(this._widget, child._widget, -1);
			return true;
		}
		return false;
	}

	public _removeViewFromNativeVisualTree(child: View): void {
		if (this._widget && child._widget) {
			ns_widget_remove(this._widget, child._widget);
		}
		super._removeViewFromNativeVisualTree(child);
	}

	private get _iconColor(): Color {
		return this.style.color ?? textColor();
	}

	public onLoaded(): void {
		super.onLoaded();
		appearanceObservers.add(this);
	}

	public onUnloaded(): void {
		appearanceObservers.delete(this);
		super.onUnloaded();
	}

	_onAppearanceChanged(): void {
		this.update();
	}

	private _clearButtons(): void {
		this._back?.dispose();
		this._back = null;
		for (const button of this._buttons.splice(0)) {
			if (!(button instanceof View)) {
				button.dispose();
			}
		}
	}

	private _createButton(text: string, source: string, tap: () => void): Button {
		const icon = source ? createIcon() : null;
		const widget = icon?.widget ?? createWidget(createNode(ArkUI_NodeType.TEXT), NSLayoutKind.NONE);
		if (icon) {
			const padding = layout.toDevicePixels((BUTTON_SIZE - ICON_SIZE) / 2);
			ns_widget_set_floats(widget, ArkUI_NodeAttributeType.PADDING, padding, padding, padding, padding);
			icon.setSource(source, this.style.fontInternal, this._iconColor);
		} else {
			ns_widget_set_string(widget, ArkUI_NodeAttributeType.TEXT_CONTENT, text);
			ns_widget_set_float(widget, ArkUI_NodeAttributeType.FONT_SIZE, layout.toDevicePixels(TEXT_SIZE));
			ns_widget_set_int(widget, ArkUI_NodeAttributeType.TEXT_MAX_LINES, 1);
		}
		ns_widget_set_int(widget, ArkUI_NodeAttributeType.ACCESSIBILITY_ROLE, ArkUI_NodeType.BUTTON);
		if (text) {
			ns_widget_set_string(widget, ArkUI_NodeAttributeType.ACCESSIBILITY_TEXT, text);
		}
		onNodeEvent(widget, ArkUI_NodeEventType.ON_CLICK, tap);
		ns_widget_insert(this._widget, widget, -1);
		return { widget, isIcon: !!icon, dispose: () => (icon ? icon.dispose() : destroyWidget(widget)) };
	}

	public update(): void {
		if (!this._widget) {
			return;
		}
		this._clearButtons();
		ns_widget_set_string(this._title, ArkUI_NodeAttributeType.TEXT_CONTENT, this.title || '');
		ns_widget_set_int(this._title, ArkUI_NodeAttributeType.VISIBILITY, this.titleView ? ArkUI_Visibility.NONE : ArkUI_Visibility.VISIBLE);

		const owner = new WeakRef(this);
		const frame = (this.parent as any)?.frame;
		const navigation = this.navigationButton;
		if (navigation ? navigation.visibility !== 'collapse' : frame?._showsBack()) {
			backIcon ??= `data:image/svg+xml;base64,${toBase64(new TextEncoder().encode(BACK_ICON))}`;
			const icon = navigation?.icon || (navigation?.text ? '' : backIcon);
			this._back = this._createButton(navigation?.text || '', icon, () => owner.deref()?._goBack());
			if (icon === backIcon) {
				setColor(this._back.widget, ArkUI_NodeAttributeType.IMAGE_FILL_COLOR, this._iconColor);
			}
		}
		for (const item of (this.actionItems?.getVisibleItems() ?? []) as ActionItemDefinition[]) {
			if (item.actionView) {
				this._buttons.push(item.actionView);
			} else {
				const ref = new WeakRef(item);
				this._buttons.push(this._createButton(item.text, isSystemURI(item.icon || '') ? '' : item.icon, () => ref.deref()?._raiseTap()));
			}
		}
		this._syncColor();
		this.requestLayout();
	}

	_goBack(): void {
		const navigation = this.navigationButton as any;
		if (navigation?.hasListeners(ActionItemBase.tapEvent)) {
			navigation._raiseTap();
		} else {
			(this.parent as any)?.frame?.goBack();
		}
	}

	private _titleWidget(): Widget {
		return this.titleView ? (this.titleView as View)._widget : this._title;
	}

	private _items(): Widget[] {
		return this._buttons.map((button) => (button instanceof View ? button._widget : button.widget)).filter((widget) => widget);
	}

	private _margin(width: number, height: number): number {
		const margin = layout.toDevicePixels(MARGIN);
		if (!isScreenRound()) {
			return margin;
		}
		const radius = width / 2;
		return Math.max(margin, radius - Math.sqrt(Math.max(0, radius * radius - (radius - height / 2) ** 2)));
	}

	public onMeasure(widthMeasureSpec: number, heightMeasureSpec: number): void {
		const width = layout.getMeasureSpecSize(widthMeasureSpec);
		const exact = layout.getMeasureSpecMode(heightMeasureSpec) === layout.EXACTLY;
		const height = exact ? layout.getMeasureSpecSize(heightMeasureSpec) : Math.max(layout.toDevicePixels(HEIGHT), this.effectiveMinHeight);
		const iconSpec = layout.makeMeasureSpec(layout.toDevicePixels(BUTTON_SIZE), layout.EXACTLY);
		const heightSpec = layout.makeMeasureSpec(height, layout.AT_MOST);
		let remaining = width - 2 * this._margin(width, height);
		const measure = (widget: Widget, isIcon: boolean) => {
			ns_widget_measure_child(this._widget, widget, isIcon ? iconSpec : layout.makeMeasureSpec(Math.max(0, remaining), layout.AT_MOST), isIcon ? iconSpec : heightSpec);
			remaining -= ns_widget_measured_width(widget);
		};
		for (const button of [this._back, ...this._buttons]) {
			const widget = button instanceof View ? button._widget : button?.widget;
			if (widget) {
				measure(widget, !(button instanceof View) && button.isIcon);
			}
		}
		const title = this._titleWidget();
		if (title) {
			measure(title, false);
		}
		this.setMeasuredDimension(width, height);
	}

	public onLayout(left: number, top: number, right: number, bottom: number): void {
		const back = this._back?.widget;
		const title = this._titleWidget();
		const width = right - left;
		const height = bottom - top;
		const margin = this._margin(width, height);
		const placeAt = (widget: Widget, x: number) => {
			const w = ns_widget_measured_width(widget);
			const y = (height - ns_widget_measured_height(widget)) / 2;
			ns_widget_layout_child(widget, x, y, x + w, height - y);
			return w;
		};
		let start = margin;
		let end = width - margin;
		if (back) {
			start += placeAt(back, start);
		}
		for (const widget of this._items().reverse()) {
			end -= ns_widget_measured_width(widget);
			placeAt(widget, end);
		}
		if (this.titleView && title) {
			ns_widget_layout_child(title, start, 0, end, height);
		} else if (title) {
			const gap = layout.toDevicePixels(MARGIN / 2);
			placeAt(title, isScreenRound() ? (start + end - ns_widget_measured_width(title)) / 2 : back ? start + gap : start);
		}
	}

	public _onTitlePropertyChanged(): void {
		if (this._title) {
			ns_widget_set_string(this._title, ArkUI_NodeAttributeType.TEXT_CONTENT, this.title || '');
			this.requestLayout();
		}
	}

	private _syncColor(): void {
		const color = this.style.color;
		setColor(this._title, ArkUI_NodeAttributeType.FONT_COLOR, color);
		for (const button of [this._back, ...this._buttons]) {
			if (button && !(button instanceof View) && !button.isIcon) {
				setColor(button.widget, ArkUI_NodeAttributeType.FONT_COLOR, color);
			}
		}
	}

	[colorProperty.setNative](_value: Color) {
		this.update();
	}

	[fontInternalProperty.setNative](value: Font) {
		setFont(this._title, value as unknown as HarmonyOSFont);
		if (!value?.fontSize) {
			ns_widget_set_float(this._title, ArkUI_NodeAttributeType.FONT_SIZE, layout.toDevicePixels(TITLE_SIZE));
		}
	}
}

ActionBar.prototype._layoutKind = NSLayoutKind.CONTENT;

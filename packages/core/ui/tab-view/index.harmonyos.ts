export * from './tab-view-common';

import { TabViewBase, TabViewItemBase, selectedIndexProperty, itemsProperty, tabTextColorProperty, tabBackgroundColorProperty, selectedTabTextColorProperty, tabTextFontSizeProperty } from './tab-view-common';
import type { TabViewItem as TabViewItemDefinition } from '.';
import type { View } from '../core/view';
import { Color } from '../../color';
import { syncSystemBars } from '../styling/system-bars.harmonyos';
import { fontInternalProperty } from '../styling/style-properties';
import { Font } from '../styling/font';
import type { Font as HarmonyOSFont } from '../styling/font.harmonyos';
import { getTransformedText, setFont } from '../text-base/index.harmonyos';
import { createIcon, type Icon } from '../../utils/icon.harmonyos';
import { isSystemURI, layout } from '../../utils';
import { createNode, createWidget, destroyWidget, Int, onNodeEvent, setColor, setValues, type Widget } from '../../utils/arkui.harmonyos';

const BAR_HEIGHT = 56;
const ICON_SIZE = 24;
const TEXT_SIZE = 10;
const TEXT_ONLY_SIZE = 16;
const TEXT_COLOR = new Color('#99808080');
const SELECTED_COLOR = new Color('#0A59F7');

export class TabViewItem extends TabViewItemBase {
	public _update(): void {
		(this.parent as TabView)?._updateBar();
	}
}

interface Tab {
	widget: Widget;
	label: Widget;
	icon: Icon | null;
}

/** The selected item's view over a bottom bar. */
export class TabView extends TabViewBase {
	private _bar: Widget = null;
	private _content: Widget = null;
	private _tabs: Tab[] = [];

	initNativeView(): void {
		super.initNativeView();
		this._bar = createWidget(createNode(ArkUI_NodeType.ROW), NSLayoutKind.NONE);
		ns_widget_set_float(this._bar, ArkUI_NodeAttributeType.WIDTH_PERCENT, 1);
		ns_widget_set_float(this._bar, ArkUI_NodeAttributeType.HEIGHT, layout.toDevicePixels(BAR_HEIGHT));
		ns_widget_set_param(this._bar, NSParam.DOCK, NSDock.BOTTOM);
		ns_widget_insert(this._widget, this._bar, 0);
		this._content = createWidget(createNode(ArkUI_NodeType.STACK), NSLayoutKind.CONTENT);
		ns_widget_insert(this._widget, this._content, 1);
		this._updateBar();
	}

	disposeNativeView(): void {
		this._clearTabs();
		destroyWidget(this._bar);
		destroyWidget(this._content);
		this._bar = this._content = null;
		super.disposeNativeView();
	}

	onLoaded(): void {
		super.onLoaded();
		this._showSelected();
	}

	private _clearTabs(): void {
		for (const { widget, label, icon } of this._tabs.splice(0)) {
			icon?.dispose();
			destroyWidget(label);
			destroyWidget(widget);
		}
	}

	_updateBar(): void {
		if (!this._bar) {
			return;
		}
		this._clearTabs();
		const owner = new WeakRef(this);
		(this.items ?? []).forEach((item, index) => {
			const widget = createWidget(createNode(ArkUI_NodeType.COLUMN), NSLayoutKind.NONE);
			setValues(widget, ArkUI_NodeAttributeType.LAYOUT_WEIGHT, [new Int(1)]);
			ns_widget_set_float(widget, ArkUI_NodeAttributeType.HEIGHT_PERCENT, 1);
			ns_widget_set_int(widget, ArkUI_NodeAttributeType.COLUMN_JUSTIFY_CONTENT, ArkUI_FlexAlignment.CENTER);
			let icon: Icon | null = null;
			if (item.iconSource && !isSystemURI(item.iconSource)) {
				icon = createIcon();
				ns_widget_set_float(icon.widget, ArkUI_NodeAttributeType.WIDTH, layout.toDevicePixels(ICON_SIZE));
				ns_widget_set_float(icon.widget, ArkUI_NodeAttributeType.HEIGHT, layout.toDevicePixels(ICON_SIZE));
				ns_widget_insert(widget, icon.widget, -1);
			}
			const label = createWidget(createNode(ArkUI_NodeType.TEXT), NSLayoutKind.NONE);
			ns_widget_set_string(label, ArkUI_NodeAttributeType.TEXT_CONTENT, getTransformedText(item.title || '', item.textTransform));
			ns_widget_set_int(label, ArkUI_NodeAttributeType.TEXT_MAX_LINES, 1);
			ns_widget_set_int(label, ArkUI_NodeAttributeType.TEXT_OVERFLOW, ArkUI_TextOverflow.ELLIPSIS);
			ns_widget_insert(widget, label, -1);
			ns_widget_set_int(widget, ArkUI_NodeAttributeType.ACCESSIBILITY_GROUP, 1);
			onNodeEvent(widget, ArkUI_NodeEventType.ON_CLICK, () => selectedIndexProperty.nativeValueChange(owner.deref(), index));
			ns_widget_insert(this._bar, widget, -1);
			this._tabs.push({ widget, label, icon });
		});
		this._styleTabs();
	}

	private _styleTabs(): void {
		this._tabs.forEach(({ widget, label, icon }, index) => {
			const item = this.items[index] as TabViewItemBase;
			const selected = index === this.selectedIndex;
			const style = this.style;
			const color = (selected ? style.selectedTabTextColor : style.tabTextColor) ?? (selected ? SELECTED_COLOR : TEXT_COLOR);
			setFont(label, style.fontInternal as unknown as HarmonyOSFont);
			ns_widget_set_float(label, ArkUI_NodeAttributeType.FONT_SIZE, layout.toDevicePixels(style.tabTextFontSize || (icon ? TEXT_SIZE : TEXT_ONLY_SIZE)));
			setColor(label, ArkUI_NodeAttributeType.FONT_COLOR, color);
			if (icon) {
				const font = item.iconFontFamily ? (style.fontInternal ?? Font.default).withFontFamily(item.iconFontFamily) : style.fontInternal;
				icon.setSource(item.iconSource, font, color);
			}
			ns_widget_set_int(widget, ArkUI_NodeAttributeType.ACCESSIBILITY_ACTIONS, ArkUI_AccessibilityActionType.CLICK);
		});
	}

	/** An item loads when it's first shown, and stays loaded. */
	private _showSelected(): void {
		if (!this._content) {
			return;
		}
		(this.items ?? []).forEach((item, index) => {
			const view = item.view as View;
			const selected = index === this.selectedIndex;
			if (selected && this.isLoaded && !view?.isLoaded) {
				(item as TabViewItemBase).canBeLoaded = true;
				if ((item as TabViewItemBase).isLoaded) {
					(item as TabViewItemBase).loadView(view);
				} else {
					this.loadView(item);
				}
			}
			if (selected && view?._widget && !view._isInTabContent) {
				view._isInTabContent = true;
				ns_widget_insert(this._content, view._widget, -1);
			}
			if (view?._widget && view._isInTabContent) {
				ns_widget_set_int(view._widget, ArkUI_NodeAttributeType.VISIBILITY, selected ? ArkUI_Visibility.VISIBLE : ArkUI_Visibility.NONE);
				ns_widget_set_param(view._widget, NSParam.COLLAPSED, selected ? 0 : 1);
			}
		});
	}

	public onSelectedIndexChanged(oldIndex: number, newIndex: number): void {
		this._showSelected();
		this._styleTabs();
		super.onSelectedIndexChanged(oldIndex, newIndex);
	}

	[itemsProperty.setNative](_value: TabViewItemDefinition[]) {
		this._updateBar();
		selectedIndexProperty.coerce(this);
		this._showSelected();
		syncSystemBars();
	}

	[tabTextColorProperty.setNative](_value: Color) {
		this._styleTabs();
	}

	[selectedTabTextColorProperty.setNative](_value: Color) {
		this._styleTabs();
	}

	[tabTextFontSizeProperty.setNative](_value: number) {
		this._styleTabs();
	}

	[fontInternalProperty.setNative](_value: Font) {
		this._styleTabs();
	}

	[tabBackgroundColorProperty.setNative](value: Color) {
		setColor(this._bar, ArkUI_NodeAttributeType.BACKGROUND_COLOR, value);
		syncSystemBars();
	}
}

TabView.prototype._layoutKind = NSLayoutKind.DOCK;

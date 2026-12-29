export * from './page-common';

import { PageBase, actionBarHiddenProperty } from './page-common';
import { View } from '../core/view';
import type { Background } from '../styling/background';
import { syncSystemBars } from '../styling/system-bars.harmonyos';

export class Page extends PageBase {
	public _addViewToNativeVisualTree(child: View, atIndex?: number): boolean {
		const isActionBar = this.hasActionBar && child === (this.actionBar as unknown as View);
		const added = super._addViewToNativeVisualTree(child, isActionBar ? 0 : atIndex);
		if (isActionBar) {
			ns_widget_set_param(child._widget, NSParam.DOCK, NSDock.TOP);
			this._syncActionBar();
		}
		return added;
	}

	_redrawNativeBackground(value: Background): void {
		super._redrawNativeBackground(value);
		syncSystemBars();
	}

	_syncActionBar(): void {
		const bar = this.hasActionBar && (this.actionBar as unknown as View);
		if (bar?._widget) {
			const visible = !!this.frame?._getNavBarVisible(this);
			ns_widget_set_param(bar._widget, NSParam.COLLAPSED, visible ? 0 : 1);
			ns_widget_set_int(bar._widget, ArkUI_NodeAttributeType.VISIBILITY, visible ? ArkUI_Visibility.VISIBLE : ArkUI_Visibility.NONE);
			syncSystemBars();
		}
	}

	[actionBarHiddenProperty.setNative](_value: boolean) {
		this._syncActionBar();
	}
}

Page.prototype._layoutKind = NSLayoutKind.DOCK;

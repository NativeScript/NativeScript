import { DockLayoutBase, dockProperty, stretchLastChildProperty } from './dock-layout-common';
import { View } from '../../core/view';

export * from './dock-layout-common';

const docks: Record<string, NSDock> = { left: NSDock.LEFT, top: NSDock.TOP, right: NSDock.RIGHT, bottom: NSDock.BOTTOM };

View.prototype[dockProperty.setNative] = function (this: View, value: 'left' | 'top' | 'right' | 'bottom') {
	ns_widget_set_param(this._widget, NSParam.DOCK, docks[value]);
};

export class DockLayout extends DockLayoutBase {
	[stretchLastChildProperty.setNative](value: boolean) {
		ns_widget_set_param(this._widget, NSParam.STRETCH_LAST_CHILD, value ? 1 : 0);
	}
}

DockLayout.prototype._layoutKind = NSLayoutKind.DOCK;

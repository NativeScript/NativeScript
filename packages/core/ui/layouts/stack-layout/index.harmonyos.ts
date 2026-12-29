import { StackLayoutBase, orientationProperty } from './stack-layout-common';

export * from './stack-layout-common';

export class StackLayout extends StackLayoutBase {
	[orientationProperty.setNative](value: 'horizontal' | 'vertical') {
		ns_widget_set_param(this._widget, NSParam.ORIENTATION, value === 'vertical' ? 1 : 0);
	}
}

StackLayout.prototype._layoutKind = NSLayoutKind.STACK;

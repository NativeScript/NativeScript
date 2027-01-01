import { AbsoluteLayoutBase, leftProperty, topProperty } from './absolute-layout-common';
import { View } from '../../core/view';
import { CoreTypes } from '../../../core-types';
import { Length } from '../../styling/length-shared';

export * from './absolute-layout-common';

View.prototype[topProperty.setNative] = function (this: View, value: CoreTypes.LengthType) {
	ns_widget_set_param(this._widget, NSParam.TOP, Length.toDevicePixels(value, 0));
};
View.prototype[leftProperty.setNative] = function (this: View, value: CoreTypes.LengthType) {
	ns_widget_set_param(this._widget, NSParam.LEFT, Length.toDevicePixels(value, 0));
};

export class AbsoluteLayout extends AbsoluteLayoutBase {}

AbsoluteLayout.prototype._layoutKind = NSLayoutKind.ABSOLUTE;

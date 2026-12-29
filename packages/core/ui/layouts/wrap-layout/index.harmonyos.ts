import { WrapLayoutBase, orientationProperty, itemWidthProperty, itemHeightProperty } from './wrap-layout-common';
import { CoreTypes } from '../../../core-types';
import { Length } from '../../styling/length-shared';

export * from './wrap-layout-common';

export class WrapLayout extends WrapLayoutBase {
	[orientationProperty.setNative](value: 'horizontal' | 'vertical') {
		ns_widget_set_param(this._widget, NSParam.ORIENTATION, value === 'vertical' ? 1 : 0);
	}

	[itemWidthProperty.setNative](value: CoreTypes.LengthType) {
		ns_widget_set_param(this._widget, NSParam.ITEM_WIDTH, Length.toDevicePixels(value, -1));
	}

	[itemHeightProperty.setNative](value: CoreTypes.LengthType) {
		ns_widget_set_param(this._widget, NSParam.ITEM_HEIGHT, Length.toDevicePixels(value, -1));
	}
}

WrapLayout.prototype._layoutKind = NSLayoutKind.WRAP;

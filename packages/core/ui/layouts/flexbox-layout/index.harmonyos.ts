import { FlexDirection, FlexWrap, JustifyContent, AlignItems, AlignContent, FlexboxLayoutBase, orderProperty, Order, flexGrowProperty, FlexGrow, flexShrinkProperty, FlexShrink, flexWrapBeforeProperty, FlexWrapBefore, alignSelfProperty, AlignSelf, flexDirectionProperty, flexWrapProperty, justifyContentProperty, alignItemsProperty, alignContentProperty } from './flexbox-layout-common';
import { CoreTypes } from '../../../core-types';
import { View } from '../../core/view';
import { Length } from '../../styling/length-shared';
import { columnGapProperty, rowGapProperty } from '../../styling/style-properties';

export * from './flexbox-layout-common';

View.prototype[orderProperty.setNative] = function (this: View, value: Order) {
	ns_widget_set_param(this._widget, NSParam.ORDER, value);
};
View.prototype[flexGrowProperty.setNative] = function (this: View, value: FlexGrow) {
	ns_widget_set_param(this._widget, NSParam.FLEX_GROW, value);
};
View.prototype[flexShrinkProperty.setNative] = function (this: View, value: FlexShrink) {
	ns_widget_set_param(this._widget, NSParam.FLEX_SHRINK, value);
};
View.prototype[flexWrapBeforeProperty.setNative] = function (this: View, value: FlexWrapBefore) {
	ns_widget_set_param(this._widget, NSParam.FLEX_WRAP_BEFORE, value ? 1 : 0);
};
View.prototype[alignSelfProperty.setNative] = function (this: View, value: AlignSelf) {
	ns_widget_set_param(this._widget, NSParam.ALIGN_SELF, alignments[value] ?? NSFlexAlign.AUTO);
};

const directions: Record<FlexDirection, NSFlexDirection> = {
	row: NSFlexDirection.ROW,
	'row-reverse': NSFlexDirection.ROW_REVERSE,
	column: NSFlexDirection.COLUMN,
	'column-reverse': NSFlexDirection.COLUMN_REVERSE,
};

const wraps: Record<FlexWrap, NSFlexWrap> = {
	nowrap: NSFlexWrap.NOWRAP,
	wrap: NSFlexWrap.WRAP,
	'wrap-reverse': NSFlexWrap.WRAP_REVERSE,
};

const alignments: Record<string, NSFlexAlign> = {
	auto: NSFlexAlign.AUTO,
	'flex-start': NSFlexAlign.START,
	'flex-end': NSFlexAlign.END,
	center: NSFlexAlign.CENTER,
	baseline: NSFlexAlign.BASELINE,
	stretch: NSFlexAlign.STRETCH,
	'space-between': NSFlexAlign.SPACE_BETWEEN,
	'space-around': NSFlexAlign.SPACE_AROUND,
};

export class FlexboxLayout extends FlexboxLayoutBase {
	[flexDirectionProperty.setNative](value: FlexDirection) {
		ns_widget_set_param(this._widget, NSParam.FLEX_DIRECTION, directions[value]);
	}

	[flexWrapProperty.setNative](value: FlexWrap) {
		ns_widget_set_param(this._widget, NSParam.FLEX_WRAP, wraps[value]);
	}

	[justifyContentProperty.setNative](value: JustifyContent) {
		ns_widget_set_param(this._widget, NSParam.JUSTIFY_CONTENT, alignments[value]);
	}

	[alignItemsProperty.setNative](value: AlignItems) {
		ns_widget_set_param(this._widget, NSParam.ALIGN_ITEMS, alignments[value]);
	}

	[alignContentProperty.setNative](value: AlignContent) {
		ns_widget_set_param(this._widget, NSParam.ALIGN_CONTENT, alignments[value]);
	}

	[rowGapProperty.setNative](value: CoreTypes.LengthType) {
		ns_widget_set_param(this._widget, NSParam.ROW_GAP, Math.max(0, Length.toDevicePixels(value, 0)));
	}

	[columnGapProperty.setNative](value: CoreTypes.LengthType) {
		ns_widget_set_param(this._widget, NSParam.COLUMN_GAP, Math.max(0, Length.toDevicePixels(value, 0)));
	}
}

FlexboxLayout.prototype._layoutKind = NSLayoutKind.FLEXBOX;

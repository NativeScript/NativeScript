export * from './progress-common';

import { ProgressBase, valueProperty, maxValueProperty } from './progress-common';
import { colorProperty, backgroundColorProperty, backgroundInternalProperty } from '../styling/style-properties';
import { Color } from '../../color';
import { createNode, setColor } from '../../utils/arkui.harmonyos';

export class Progress extends ProgressBase {
	createNativeView() {
		return createNode(ArkUI_NodeType.PROGRESS);
	}

	[valueProperty.setNative](value: number) {
		ns_widget_set_float(this._widget, ArkUI_NodeAttributeType.PROGRESS_VALUE, value);
	}

	[maxValueProperty.setNative](value: number) {
		ns_widget_set_float(this._widget, ArkUI_NodeAttributeType.PROGRESS_TOTAL, value);
		// the total clamps the value it had
		ns_widget_set_float(this._widget, ArkUI_NodeAttributeType.PROGRESS_VALUE, this.value || 0);
	}

	[colorProperty.setNative](value: Color) {
		setColor(this._widget, ArkUI_NodeAttributeType.PROGRESS_COLOR, value);
	}

	[backgroundColorProperty.setNative](value: Color) {
		setColor(this._widget, ArkUI_NodeAttributeType.BACKGROUND_COLOR, value);
	}

	[backgroundInternalProperty.setNative](_value: any) {
		//
	}
}

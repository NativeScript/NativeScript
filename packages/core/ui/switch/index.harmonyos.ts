export * from './switch-common';

import { SwitchBase, checkedProperty, offBackgroundColorProperty } from './switch-common';
import { colorProperty, backgroundColorProperty, backgroundInternalProperty } from '../styling/style-properties';
import { Color } from '../../color';
import { createNode, onNodeEvent, setColor } from '../../utils/arkui.harmonyos';

/** `color` is the thumb, `backgroundColor` the track when on. */
export class Switch extends SwitchBase {
	createNativeView() {
		return createNode(ArkUI_NodeType.TOGGLE);
	}

	initNativeView(): void {
		super.initNativeView();
		ns_widget_set_param(this._widget, NSParam.FIXED_SIZE, 1);
		const owner = new WeakRef(this);
		onNodeEvent(this._widget, ArkUI_NodeEventType.TOGGLE_ON_CHANGE, (event) => {
			const view = owner.deref();
			if (view) {
				checkedProperty.nativeValueChange(view, ns_event_int(event, 0) !== 0);
			}
		});
	}

	[checkedProperty.setNative](value: boolean) {
		ns_widget_set_int(this._widget, ArkUI_NodeAttributeType.TOGGLE_VALUE, value ? 1 : 0);
	}

	[colorProperty.setNative](value: Color) {
		setColor(this._widget, ArkUI_NodeAttributeType.TOGGLE_SWITCH_POINT_COLOR, value);
	}

	[backgroundColorProperty.setNative](value: Color) {
		setColor(this._widget, ArkUI_NodeAttributeType.TOGGLE_SELECTED_COLOR, value);
	}

	[offBackgroundColorProperty.setNative](value: Color) {
		setColor(this._widget, ArkUI_NodeAttributeType.TOGGLE_UNSELECTED_COLOR, value);
	}

	[backgroundInternalProperty.setNative](_value: any) {
		//
	}
}

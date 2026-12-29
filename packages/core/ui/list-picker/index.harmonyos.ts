export * from './list-picker-common';

import { ListPickerBase, selectedIndexProperty, itemsProperty } from './list-picker-common';
import { colorProperty } from '../styling/style-properties';
import { Color } from '../../color';
import { createNode, destroyWidget, Int, onNodeEvent, setPickerColor, setValues, type Widget } from '../../utils/arkui.harmonyos';
import { addPicker, measurePickers } from '../../utils/picker.harmonyos';

export class ListPicker extends ListPickerBase {
	private _picker: Widget = null;

	createNativeView() {
		return createNode(ArkUI_NodeType.COLUMN);
	}

	initNativeView(): void {
		super.initNativeView();
		this._picker = addPicker(this._widget, ArkUI_NodeType.TEXT_PICKER);
		const owner = new WeakRef(this);
		ns_widget_set_int(this._picker, ArkUI_NodeAttributeType.TEXT_PICKER_CAN_LOOP, 0);
		onNodeEvent(this._picker, ArkUI_NodeEventType.TEXT_PICKER_EVENT_ON_CHANGE, (event) => {
			const view = owner.deref();
			if (view?.items?.length) {
				selectedIndexProperty.nativeValueChange(view, ns_event_int(event, 0));
			}
		});
	}

	disposeNativeView(): void {
		super.disposeNativeView();
		destroyWidget(this._picker);
		this._picker = null;
	}

	public onMeasure(widthMeasureSpec: number, heightMeasureSpec: number): void {
		measurePickers(this, widthMeasureSpec, heightMeasureSpec);
	}

	[itemsProperty.setNative](value: any) {
		const count = value?.length ?? 0;
		// items are separated by semicolons
		const texts = Array.from({ length: count }, (_, i) => `${this._getItemAsString(i)}`.replace(/;/g, '\uFF1B'));
		setValues(this._picker, ArkUI_NodeAttributeType.TEXT_PICKER_OPTION_RANGE, [new Int(ArkUI_TextPickerRangeType.SINGLE)], texts.join(';'));
		selectedIndexProperty.coerce(this);
		this._select(this.selectedIndex);
		this.requestLayout();
	}

	private _select(index: number): void {
		if (index >= 0) {
			ns_widget_set_int(this._picker, ArkUI_NodeAttributeType.TEXT_PICKER_OPTION_SELECTED, index);
		}
	}

	[selectedIndexProperty.setNative](value: number) {
		this._select(value);
	}

	[colorProperty.setNative](value: Color) {
		setPickerColor(this._picker, ArkUI_NodeAttributeType.TEXT_PICKER_SELECTED_TEXT_STYLE, value);
	}
}

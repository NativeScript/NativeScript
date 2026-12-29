export * from './text-field-common';

import { TextFieldBase, secureProperty } from './text-field-common';
import type { EditableAttributes } from '../editable-text-base/index.harmonyos';
import { createNode, onNodeEvent } from '../../utils/arkui.harmonyos';

const attributes: EditableAttributes = {
	text: ArkUI_NodeAttributeType.TEXT_INPUT_TEXT,
	placeholder: ArkUI_NodeAttributeType.TEXT_INPUT_PLACEHOLDER,
	placeholderColor: ArkUI_NodeAttributeType.TEXT_INPUT_PLACEHOLDER_COLOR,
	placeholderFont: ArkUI_NodeAttributeType.TEXT_INPUT_PLACEHOLDER_FONT,
	maxLength: ArkUI_NodeAttributeType.TEXT_INPUT_MAX_LENGTH,
	editing: ArkUI_NodeAttributeType.TEXT_INPUT_EDITING,
	selection: ArkUI_NodeAttributeType.TEXT_INPUT_TEXT_SELECTION,
	enterKey: ArkUI_NodeAttributeType.TEXT_INPUT_ENTER_KEY_TYPE,
	onChange: ArkUI_NodeEventType.TEXT_INPUT_ON_CHANGE,
};

const types: Record<string, ArkUI_TextInputType> = {
	number: ArkUI_TextInputType.NUMBER_DECIMAL,
	decimal: ArkUI_TextInputType.NUMBER_DECIMAL,
	integer: ArkUI_TextInputType.NUMBER,
	phone: ArkUI_TextInputType.PHONE_NUMBER,
	email: ArkUI_TextInputType.EMAIL,
};

export class TextField extends TextFieldBase {
	createNativeView() {
		return createNode(ArkUI_NodeType.TEXT_INPUT);
	}

	get _attributes(): EditableAttributes {
		return attributes;
	}

	public initNativeView(): void {
		super.initNativeView();
		const owner = new WeakRef(this);
		ns_widget_set_int((this as any)._widget, ArkUI_NodeAttributeType.TEXT_INPUT_BLUR_ON_SUBMIT, 0);
		onNodeEvent((this as any)._widget, ArkUI_NodeEventType.TEXT_INPUT_ON_SUBMIT, () => {
			const view = owner.deref();
			if (view) {
				if (view.closeOnReturn) {
					view.dismissSoftInput();
				}
				view.notify({ eventName: TextField.returnPressEvent, object: view });
			}
		});
	}

	_syncInputType(): void {
		const number = this.keyboardType === 'number' || this.keyboardType === 'integer';
		const type = this.secure ? (number ? ArkUI_TextInputType.NUMBER_PASSWORD : ArkUI_TextInputType.PASSWORD) : (types[this.keyboardType] ?? ArkUI_TextInputType.NORMAL);
		ns_widget_set_int((this as any)._widget, ArkUI_NodeAttributeType.TEXT_INPUT_TYPE, type);
	}

	[secureProperty.setNative](_value: boolean) {
		this._syncInputType();
	}
}

export * from './text-view-common';

import { TextViewBase } from './text-view-common';
import type { EditableAttributes } from '../editable-text-base/index.harmonyos';
import { createNode } from '../../utils/arkui.harmonyos';

const attributes: EditableAttributes = {
	text: ArkUI_NodeAttributeType.TEXT_AREA_TEXT,
	placeholder: ArkUI_NodeAttributeType.TEXT_AREA_PLACEHOLDER,
	placeholderColor: ArkUI_NodeAttributeType.TEXT_AREA_PLACEHOLDER_COLOR,
	placeholderFont: ArkUI_NodeAttributeType.TEXT_AREA_PLACEHOLDER_FONT,
	maxLength: ArkUI_NodeAttributeType.TEXT_AREA_MAX_LENGTH,
	editing: ArkUI_NodeAttributeType.TEXT_AREA_EDITING,
	selection: ArkUI_NodeAttributeType.TEXT_AREA_TEXT_SELECTION,
	enterKey: ArkUI_NodeAttributeType.TEXT_AREA_ENTER_KEY_TYPE,
	onChange: ArkUI_NodeEventType.TEXT_AREA_ON_CHANGE,
};

const types: Record<string, ArkUI_TextAreaType> = {
	number: ArkUI_TextAreaType.NUMBER,
	decimal: ArkUI_TextAreaType.NUMBER,
	integer: ArkUI_TextAreaType.NUMBER,
	phone: ArkUI_TextAreaType.PHONE_NUMBER,
	email: ArkUI_TextAreaType.EMAIL,
};

export class TextView extends TextViewBase {
	createNativeView() {
		return createNode(ArkUI_NodeType.TEXT_AREA);
	}

	get _attributes(): EditableAttributes {
		return attributes;
	}

	_onLineEntered(): void {
		this.notify({ eventName: TextViewBase.returnPressEvent, object: this });
	}

	_syncInputType(): void {
		ns_widget_set_int((this as any)._widget, ArkUI_NodeAttributeType.TEXT_AREA_TYPE, types[this.keyboardType] ?? ArkUI_TextAreaType.NORMAL);
	}
}

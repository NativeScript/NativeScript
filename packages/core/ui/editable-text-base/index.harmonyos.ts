export * from './editable-text-base-common';

import { EditableTextBase as EditableTextBaseCommon, keyboardTypeProperty, returnKeyTypeProperty, editableProperty, hintProperty, maxLengthProperty, placeholderColorProperty } from './editable-text-base-common';
import { textProperty } from '../text-base';
import { fontInternalProperty } from '../styling/style-properties';
import type { Font } from '../styling/font.harmonyos';
import { getNumericFontWeight } from '../styling/font-common';
import { Color } from '../../color';
import { CoreTypes } from '../../core-types';
import { layout } from '../../utils';
import { Int, onNodeEvent, setColor, setValues, type Widget } from '../../utils/arkui.harmonyos';

/** What a TextField and a TextView call the same thing. */
export interface EditableAttributes {
	text: ArkUI_NodeAttributeType;
	placeholder: ArkUI_NodeAttributeType;
	placeholderColor: ArkUI_NodeAttributeType;
	placeholderFont: ArkUI_NodeAttributeType;
	maxLength: ArkUI_NodeAttributeType;
	editing: ArkUI_NodeAttributeType;
	selection: ArkUI_NodeAttributeType;
	enterKey: ArkUI_NodeAttributeType;
	onChange: ArkUI_NodeEventType;
}

const enterKeys: Record<string, ArkUI_EnterKeyType> = {
	done: ArkUI_EnterKeyType.DONE,
	next: ArkUI_EnterKeyType.NEXT,
	go: ArkUI_EnterKeyType.GO,
	search: ArkUI_EnterKeyType.SEARCH,
	send: ArkUI_EnterKeyType.SEND,
};

export abstract class EditableTextBase extends EditableTextBaseCommon {
	private _shownText = '';

	abstract get _attributes(): EditableAttributes;
	abstract _syncInputType(): void;

	get _editable(): Widget {
		return (this as any)._widget;
	}

	public initNativeView(): void {
		super.initNativeView();
		this._shownText = '';
		const owner = new WeakRef(this);
		onNodeEvent(this._editable, this._attributes.onChange, (event) => owner.deref()?._onNativeTextChanged(ns_event_string(event) as any));
		onNodeEvent(this._editable, ArkUI_NodeEventType.ON_FOCUS, () => owner.deref()?._onFocus());
		onNodeEvent(this._editable, ArkUI_NodeEventType.ON_BLUR, () => owner.deref()?._onBlur());
		this._syncInputType();
	}

	_showText(text: string): void {
		if (text !== this._shownText) {
			this._shownText = text;
			ns_widget_set_string(this._editable, this._attributes.text, text);
		}
	}

	_showSpans(formattedString: any): void {
		this._showText(formattedString.toString());
	}

	_applyWrapping(): void {
		//
	}

	/** Also called for changes from code, which already are `_shownText`. */
	_onNativeTextChanged(value: string): void {
		let text = value ?? '';
		if (text === this._shownText) {
			return;
		}
		const entered = text.length === this._shownText.length + 1 && text.split('\n').length > this._shownText.split('\n').length;
		this._shownText = text;
		if (this.updateTextTrigger === 'textChanged') {
			if (this.valueFormatter) {
				text = this.valueFormatter(text);
				this._showText(text);
			}
			textProperty.nativeValueChange(this, text);
		}
		this.requestLayout();
		if (entered) {
			this._onLineEntered();
		}
	}

	_onLineEntered(): void {
		//
	}

	_onFocus(): void {
		this.notify({ eventName: EditableTextBase.focusEvent, object: this });
	}

	_onBlur(): void {
		if (this.updateTextTrigger === 'focusLost') {
			textProperty.nativeValueChange(this, this._shownText);
		}
		this.notify({ eventName: EditableTextBase.blurEvent, object: this });
	}

	private _setEditing(editing: boolean): boolean {
		return !!this._editable && ns_widget_set_int(this._editable, this._attributes.editing, editing ? 1 : 0) === 0;
	}

	public focus(): boolean {
		return this.editable !== false && this._setEditing(true);
	}

	public dismissSoftInput() {
		this._setEditing(false);
	}

	public _setInputType(_inputType: number): void {
		this._syncInputType();
	}

	public setSelection(start: number, stop?: number) {
		ns_widget_set_int2(this._editable, this._attributes.selection, start, stop ?? start);
	}

	[keyboardTypeProperty.setNative](_value: CoreTypes.KeyboardInputType) {
		this._syncInputType();
	}

	[returnKeyTypeProperty.setNative](value: CoreTypes.ReturnKeyButtonType) {
		const key = enterKeys[value];
		if (key === undefined) {
			ns_widget_reset(this._editable, this._attributes.enterKey);
		} else {
			ns_widget_set_int(this._editable, this._attributes.enterKey, key);
		}
	}

	[editableProperty.setNative](value: boolean) {
		// ArkUI has no read-only input: one that can't get focus isn't editable
		ns_widget_set_int(this._editable, ArkUI_NodeAttributeType.FOCUSABLE, value ? 1 : 0);
	}

	[hintProperty.setNative](value: string) {
		ns_widget_set_string(this._editable, this._attributes.placeholder, value ? `${value}` : '');
	}

	[placeholderColorProperty.setNative](value: Color) {
		setColor(this._editable, this._attributes.placeholderColor, value);
	}

	[maxLengthProperty.setNative](value: number) {
		if (value > 0 && Number.isFinite(value)) {
			ns_widget_set_int(this._editable, this._attributes.maxLength, value);
		} else {
			ns_widget_reset(this._editable, this._attributes.maxLength);
		}
	}

	[fontInternalProperty.setNative](value: any) {
		super[fontInternalProperty.setNative](value);
		const font = value as Font;
		if (font) {
			setValues(this._editable, this._attributes.placeholderFont, [font.harmonyosSize || layout.toDevicePixels(16), new Int(font.isItalic ? 1 : 0), new Int(Math.round(getNumericFontWeight(font.fontWeight) / 100) - 1)], font.harmonyosFamily || null);
		} else {
			ns_widget_reset(this._editable, this._attributes.placeholderFont);
		}
	}
}

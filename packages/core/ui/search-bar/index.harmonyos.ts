export * from './search-bar-common';

import { SearchBarBase, textProperty, hintProperty, textFieldBackgroundColorProperty, textFieldHintColorProperty } from './search-bar-common';
import { colorProperty, fontInternalProperty } from '../styling/style-properties';
import { Color } from '../../color';
import { Font } from '../styling/font';
import type { Font as HarmonyOSFont } from '../styling/font.harmonyos';
import { setFont } from '../text-base/index.harmonyos';
import { createNode, onNodeEvent, setColor } from '../../utils/arkui.harmonyos';

export class SearchBar extends SearchBarBase {
	private _shownText = '';

	createNativeView() {
		return createNode(ArkUI_NodeType.TEXT_INPUT);
	}

	initNativeView(): void {
		super.initNativeView();
		this._shownText = '';
		const owner = new WeakRef(this);
		ns_widget_set_int(this._widget, ArkUI_NodeAttributeType.TEXT_INPUT_ENTER_KEY_TYPE, ArkUI_EnterKeyType.SEARCH);
		onNodeEvent(this._widget, ArkUI_NodeEventType.TEXT_INPUT_ON_CHANGE, (event) => owner.deref()?._changed((ns_event_string(event) as any) ?? ''));
		onNodeEvent(this._widget, ArkUI_NodeEventType.TEXT_INPUT_ON_SUBMIT, () => owner.deref()?._emit(SearchBarBase.submitEvent));
	}

	_changed(text: string): void {
		if (text === this._shownText) {
			return;
		}
		this._shownText = text;
		textProperty.nativeValueChange(this, text);
		if (!text) {
			this._emit(SearchBarBase.clearEvent);
		}
	}

	public focus(): boolean {
		return ns_widget_set_int(this._widget, ArkUI_NodeAttributeType.TEXT_INPUT_EDITING, 1) === 0;
	}

	public dismissSoftInput() {
		if (this._widget) {
			ns_widget_set_int(this._widget, ArkUI_NodeAttributeType.TEXT_INPUT_EDITING, 0);
		}
	}

	[textProperty.setNative](value: string) {
		const text = value == null ? '' : `${value}`;
		if (text !== this._shownText) {
			this._shownText = text;
			ns_widget_set_string(this._widget, ArkUI_NodeAttributeType.TEXT_INPUT_TEXT, text);
		}
	}

	[hintProperty.setNative](value: string) {
		ns_widget_set_string(this._widget, ArkUI_NodeAttributeType.TEXT_INPUT_PLACEHOLDER, value ? `${value}` : '');
	}

	[textFieldHintColorProperty.setNative](value: Color) {
		setColor(this._widget, ArkUI_NodeAttributeType.TEXT_INPUT_PLACEHOLDER_COLOR, value);
	}

	[colorProperty.setNative](value: Color) {
		setColor(this._widget, ArkUI_NodeAttributeType.FONT_COLOR, value);
	}

	[textFieldBackgroundColorProperty.setNative](value: Color) {
		setColor(this._widget, ArkUI_NodeAttributeType.BACKGROUND_COLOR, value);
	}

	[fontInternalProperty.setNative](value: Font) {
		setFont(this._widget, value as unknown as HarmonyOSFont);
	}
}

export * from './search-bar-common';

import { SearchBarBase, hintProperty, textFieldBackgroundColorProperty, textFieldHintColorProperty, textProperty } from './search-bar-common';
import { colorProperty, fontInternalProperty } from '../styling/style-properties';
import { CONTROL_BACKGROUND, TEXT } from '../styling/theme.tizen';
import { TextInput } from '../editable-text-base/text-input.tizen';
import { Color } from '../../color';
import { argb, Op } from '../../utils/nui.tizen';

export class SearchBar extends SearchBarBase {
	private _input: TextInput | null = null;

	createNativeView() {
		const owner = new WeakRef(this);
		const view = () => owner.deref();
		this._input = new TextInput(false, {
			changed: (text) => view()?._nativeTextChanged(text),
			done: () => view()?._emit(SearchBarBase.submitEvent),
			editing: () => {},
			left: () => (view() as any)?._focusChanged(false),
		});
		return this._input.container;
	}

	_defaultBackground() {
		return this.textFieldBackgroundColor ? { ...CONTROL_BACKGROUND, color: argb(this.textFieldBackgroundColor) } : CONTROL_BACKGROUND;
	}

	initNativeView(): void {
		super.initNativeView();
		(this as any)._setFocusable();
	}

	disposeNativeView(): void {
		this._input.end();
		this._input = null;
		super.disposeNativeView();
	}

	_nativeTextChanged(text: string): void {
		textProperty.nativeValueChange(this, text);
		if (!text) {
			this._emit(SearchBarBase.clearEvent);
		}
	}

	_onOkKey(down: boolean): void {
		if (!down) {
			this._input.begin();
		}
	}

	_onRemoteKey(key: string, pressed: boolean): boolean {
		return this._input.onKey(key, pressed);
	}

	_takesText(): boolean {
		return !!this._input?.isEditing;
	}

	public dismissSoftInput(): void {
		this._input?.end();
	}

	public onMeasure(widthMeasureSpec: number, heightMeasureSpec: number): void {
		this._input.measure(this, widthMeasureSpec, heightMeasureSpec);
	}

	public onLayout(left: number, top: number, right: number, bottom: number): void {
		this._input.layout(this, right - left, bottom - top);
	}

	private _syncHint(): void {
		this._input.setHint(this.hint ? `${this.hint}` : '', this.textFieldHintColor ? argb(this.textFieldHintColor) : null);
	}

	[textProperty.setNative](value: string) {
		this._input.setText(value === null || value === undefined ? '' : `${value}`);
	}

	[hintProperty.setNative](_value: string) {
		this._syncHint();
	}

	[textFieldHintColorProperty.setNative](_value: Color) {
		this._syncHint();
	}

	[textFieldBackgroundColorProperty.setNative](_value: Color) {
		this._redrawNativeBackground(this.style.backgroundInternal as any);
	}

	[colorProperty.setNative](value: Color) {
		this._input.field.call(Op.TextColor, value instanceof Color ? argb(value) : TEXT);
	}

	[fontInternalProperty.setNative](value: any) {
		this._input.setFont(value);
		this.requestLayout();
	}
}

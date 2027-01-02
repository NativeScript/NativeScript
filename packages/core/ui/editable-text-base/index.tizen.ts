export * from './editable-text-base-common';

import { EditableTextBase as EditableTextBaseCommon, autocapitalizationTypeProperty, editableProperty, hintProperty, keyboardTypeProperty, maxLengthProperty, placeholderColorProperty } from './editable-text-base-common';
import { textProperty } from '../text-base';
import { fontInternalProperty } from '../styling/style-properties';
import { Color } from '../../color';
import { CoreTypes } from '../../core-types';
import { CONTROL_BACKGROUND } from '../styling/theme.tizen';
import { argb, NUINode, Op } from '../../utils/nui.tizen';
import { Keyboard, TextInput } from './text-input.tizen';

const KEYBOARDS: Record<string, Keyboard> = { number: Keyboard.Number, decimal: Keyboard.Number, integer: Keyboard.Number, datetime: Keyboard.Number, phone: Keyboard.PhoneNumber, url: Keyboard.URL, email: Keyboard.Email };
const NO_LIMIT = 100000;

/** Shared by TextField and TextView. */
export abstract class EditableTextBase extends EditableTextBaseCommon {
	protected _input: TextInput | null = null;

	protected abstract get _isMultiline(): boolean;

	protected _done(): void {}

	public createNativeView() {
		const view = () => owner.deref();
		const owner = new WeakRef(this);
		this._input = new TextInput(this._isMultiline, {
			changed: (text) => view()?._nativeTextChanged(text),
			done: () => view()?._done(),
			editing: (editing) => view()?._editingChanged(editing),
			left: () => (view() as any)?._focusChanged(false),
		});
		return this._input.container;
	}

	_defaultBackground() {
		return CONTROL_BACKGROUND;
	}

	public initNativeView(): void {
		super.initNativeView();
		(this as any)._setFocusable();
	}

	public disposeNativeView(): void {
		this._input.end();
		this._input = null;
		super.disposeNativeView();
	}

	// @ts-ignore
	get nativeTextViewProtected(): NUINode {
		return this._input?.field;
	}

	private _nativeTextChanged(text: string): void {
		if (this.updateTextTrigger !== 'textChanged') {
			return;
		}
		const formatted = this.valueFormatter ? this.valueFormatter(text) : text;
		if (formatted !== text) {
			this._input.setText(formatted);
		}
		textProperty.nativeValueChange(this, formatted);
		if (this._isMultiline) {
			this.requestLayout();
		}
	}

	private _editingChanged(editing: boolean): void {
		if (!editing && this.updateTextTrigger === 'focusLost') {
			textProperty.nativeValueChange(this, this._input.text);
		}
	}

	_onOkKey(down: boolean): void {
		if (!down && this.editable) {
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

	public setSelection(start: number, stop?: number): void {
		this._input?.field.call(Op.Select, start, stop ?? start);
	}

	_setInputType(_inputType: number): void {}

	_setNativeText(reset = false): void {
		this._input?.setText(reset || this.text === null || this.text === undefined ? '' : `${this.text}`);
	}

	_applyWrapping(): void {}

	_alignText(value: CoreTypes.TextAlignmentType): void {
		this._input.alignText(value);
	}

	_syncPadding(): void {
		this.requestLayout();
	}

	public onMeasure(widthMeasureSpec: number, heightMeasureSpec: number): void {
		this._input.measure(this, widthMeasureSpec, heightMeasureSpec);
	}

	public onLayout(left: number, top: number, right: number, bottom: number): void {
		this._input.layout(this, right - left, bottom - top);
	}

	private _syncHint(): void {
		this._input.setHint(this.hint ? `${this.hint}` : '', this.placeholderColor instanceof Color ? argb(this.placeholderColor) : null);
	}

	[fontInternalProperty.setNative](value: any) {
		this._input.setFont(value);
		this.requestLayout();
	}

	[hintProperty.setNative](_value: string) {
		this._syncHint();
	}

	[placeholderColorProperty.setNative](_value: Color) {
		this._syncHint();
	}

	[editableProperty.setNative](value: boolean) {
		this._input.field.call(Op.Editable, value);
	}

	[maxLengthProperty.setNative](value: number) {
		this._input.field.call(Op.MaxLength, Number.isFinite(value) && value >= 0 ? value : NO_LIMIT);
	}

	[keyboardTypeProperty.setNative](value: CoreTypes.KeyboardInputType) {
		this._input.field.call(Op.InputType, KEYBOARDS[value as string] ?? Keyboard.Normal);
	}

	[autocapitalizationTypeProperty.setNative](_value: CoreTypes.AutocapitalizationInputType) {}
}

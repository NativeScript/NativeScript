import type { Font } from '../styling/font.tizen';
import { TextBaseCommon, textProperty, formattedTextProperty, textAlignmentProperty, textDecorationProperty, textTransformProperty, textShadowProperty, letterSpacingProperty, lineHeightProperty, maxLinesProperty, whiteSpaceProperty, textOverflowProperty, resetSymbol } from './text-base-common';
import { Color } from '../../color';
import { FormattedString } from './formatted-string';
import { Span } from './span';
import { colorProperty, fontInternalProperty, paddingTopProperty, paddingRightProperty, paddingBottomProperty, paddingLeftProperty } from '../styling/style-properties';
import { getNumericFontWeight } from '../styling/font-common';
import { ShadowCSSValues } from '../styling/css-shadow';
import { Length } from '../styling/length-shared';
import { isString, isNullOrUndefined } from '../../utils/types';
import { layout } from '../../utils';
import { CoreTypes } from '../../core-types';
import { FONT_SIZE, TEXT } from '../styling/theme.tizen';
import { Align, argb, callWindow, Kind, NUINode, Op } from '../../utils/nui.tizen';

export * from './text-base-common';

let pointsPerPixel = 0;

function escapeMarkup(text: string): string {
	return text.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
}

function hex(color: Color): string {
	return `#${[color.a, color.r, color.g, color.b].map((n) => Math.round(n).toString(16).padStart(2, '0')).join('')}`;
}

export class TextBase extends TextBaseCommon {
	// @ts-ignore
	nativeViewProtected: any;

	public createNativeView(): any {
		return new NUINode(Kind.Label);
	}

	public initNativeView(): void {
		super.initNativeView();
		const label = this.nativeTextViewProtected;
		// otherwise it's set from there
		if (!fontInternalProperty.isSet(this.style)) {
			label.call(Op.Font, layout.toDevicePixels(FONT_SIZE), 400, false, '');
		}
		label.call(Op.TextColor, TEXT);
		this._alignText('initial');
		this._applyWrapping();
	}

	/** The label showing the text: the native view, or one inside it. */
	get nativeTextViewProtected(): NUINode {
		return this.nativeViewProtected;
	}

	/** What the native view adds around the label's own size. */
	_textInsets(): { horizontal: number; vertical: number } {
		return { horizontal: 0, vertical: 0 };
	}

	public onMeasure(widthMeasureSpec: number, heightMeasureSpec: number): void {
		const width = layout.getMeasureSpecSize(widthMeasureSpec);
		const widthMode = layout.getMeasureSpecMode(widthMeasureSpec);
		const height = layout.getMeasureSpecSize(heightMeasureSpec);
		const heightMode = layout.getMeasureSpecMode(heightMeasureSpec);
		const { horizontal, vertical } = this._textInsets();
		const size = layout.measureNativeView(this.nativeTextViewProtected, Math.max(0, width - horizontal), widthMode, Math.max(0, height - vertical), heightMode);
		(this as any)._setNaturalSize(widthMeasureSpec, heightMeasureSpec, size.width + horizontal, size.height + vertical);
	}

	[textProperty.getDefault](): number | symbol {
		return resetSymbol;
	}

	[textProperty.setNative](value: string | number | symbol) {
		const reset = value === resetSymbol;
		if (!reset && this.formattedText) {
			return;
		}
		this._setNativeText(reset);
		this._requestLayoutOnTextChanged();
	}

	[formattedTextProperty.setNative](_value: FormattedString) {
		this._setNativeText();
		this._requestLayoutOnTextChanged();
	}

	_setNativeText(reset = false): void {
		const label = this.nativeTextViewProtected;
		if (!label) {
			return;
		}
		const formatted = !reset && this.formattedText;
		label.call(Op.Text, !!formatted, reset ? '' : formatted ? this._markup(formatted) : getTransformedText(isNullOrUndefined(this.text) ? '' : `${this.text}`, this.textTransform));
	}

	private _markup(formattedString: FormattedString): string {
		let markup = '';
		for (let i = 0; i < formattedString.spans.length; i++) {
			markup += this._spanMarkup(formattedString.spans.getItem(i));
		}
		return markup;
	}

	private _spanMarkup(span: Span): string {
		const style = span.style;
		let markup = escapeMarkup(getTransformedText(isNullOrUndefined(span.text) ? '' : `${span.text}`, this.textTransform));
		const wrap = (tag: string, attributes = '') => (markup = `<${tag}${attributes}>${markup}</${tag}>`);
		const font = [];
		if (style.fontFamily) font.push(` family='${style.fontFamily}'`);
		// markup takes points only
		if (style.fontSize) font.push(` size='${(layout.toDevicePixels(style.fontSize) * (pointsPerPixel ||= 72 / callWindow(Op.Dpi))).toFixed(1)}'`);
		if (font.length) wrap('font', font.join(''));
		if (style.color) wrap('color', ` value='${hex(style.color)}'`);
		if (style.backgroundColor) wrap('background', ` color='${hex(style.backgroundColor as Color)}'`);
		if (getNumericFontWeight(style.fontWeight) >= 600) wrap('b');
		if (style.fontStyle === 'italic') wrap('i');
		if (style.textDecoration?.includes('underline')) wrap('u');
		if (style.textDecoration?.includes('line-through')) wrap('s');
		return markup;
	}

	[colorProperty.setNative](value: Color) {
		this.nativeTextViewProtected.call(Op.TextColor, value instanceof Color ? argb(value) : TEXT);
	}

	[fontInternalProperty.setNative](value: Font) {
		const size = (value?.fontSize || FONT_SIZE) * (value?.fontScale ?? 1);
		this.nativeTextViewProtected.call(Op.Font, layout.toDevicePixels(size), value ? getNumericFontWeight(value.fontWeight) : 400, !!value?.isItalic, value?.tizenFamily ?? '');
	}

	[textAlignmentProperty.setNative](value: CoreTypes.TextAlignmentType) {
		this._alignText(value);
	}

	_alignText(value: CoreTypes.TextAlignmentType): void {
		this.nativeTextViewProtected.call(Op.Align, value === 'center' ? Align.Center : value === 'right' ? Align.End : Align.Begin, Align.Center);
	}

	[textDecorationProperty.setNative](value: CoreTypes.TextDecorationType) {
		this.nativeTextViewProtected.call(Op.Decoration, !!value?.includes('underline'), !!value?.includes('line-through'));
	}

	[textTransformProperty.setNative](_value: CoreTypes.TextTransformType) {
		this._setNativeText();
		this._requestLayoutOnTextChanged();
	}

	[letterSpacingProperty.setNative](value: number) {
		this.nativeTextViewProtected.call(Op.LetterSpacing, layout.toDevicePixels((value || 0) * (this.style.fontSize || FONT_SIZE)));
	}

	[lineHeightProperty.setNative](value: number) {
		this.nativeTextViewProtected.call(Op.LineHeight, value > 0 ? layout.toDevicePixels(value) : 0);
	}

	[textShadowProperty.setNative](value: ShadowCSSValues) {
		const px = (length: CoreTypes.LengthType) => Length.toDevicePixels(length, 0);
		this.nativeTextViewProtected.call(Op.TextShadow, px(value?.offsetX), px(value?.offsetY), px(value?.blurRadius), value ? argb(value.color ?? new Color('black')) : 0);
	}

	[maxLinesProperty.setNative](_value: CoreTypes.MaxLinesType) {
		this._applyWrapping();
	}

	[whiteSpaceProperty.setNative](_value: CoreTypes.WhiteSpaceType) {
		this._applyWrapping();
	}

	[textOverflowProperty.setNative](_value: CoreTypes.TextOverflowType) {
		this._applyWrapping();
	}

	_applyWrapping(): void {
		const label = this.nativeTextViewProtected;
		if (!label) {
			return;
		}
		const { whiteSpace } = this;
		label.call(Op.Lines, whiteSpace !== 'nowrap' && !(whiteSpace === 'initial' && this._isSingleLine), this.textOverflow !== 'clip');
		this.requestLayout();
	}

	_syncPadding(): void {
		this.nativeTextViewProtected.call(Op.Padding, ...[this.effectivePaddingLeft, this.effectivePaddingTop, this.effectivePaddingRight, this.effectivePaddingBottom].map((side) => Math.round(side || 0)));
		this.requestLayout();
	}

	// @ts-ignore
	[paddingTopProperty.setNative](_value: CoreTypes.LengthType) {
		this._syncPadding();
	}

	// @ts-ignore
	[paddingRightProperty.setNative](_value: CoreTypes.LengthType) {
		this._syncPadding();
	}

	// @ts-ignore
	[paddingBottomProperty.setNative](_value: CoreTypes.LengthType) {
		this._syncPadding();
	}

	// @ts-ignore
	[paddingLeftProperty.setNative](_value: CoreTypes.LengthType) {
		this._syncPadding();
	}
}

export function getTransformedText(text: string, textTransform: CoreTypes.TextTransformType): string {
	if (!text || !isString(text)) {
		return '';
	}
	switch (textTransform) {
		case 'uppercase':
			return text.toLocaleUpperCase();
		case 'lowercase':
			return text.toLocaleLowerCase();
		case 'capitalize':
			return text.replace(/(^|\s)(\S)/g, (_, space, c) => space + c.toLocaleUpperCase());
		default:
			return text;
	}
}

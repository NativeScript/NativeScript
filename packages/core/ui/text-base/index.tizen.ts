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
import { nuiColor, propertyMap } from '../../utils/nui.tizen';

export * from './text-base-common';

const NUI = Tizen.NUI;
const DEFAULT_FONT_SIZE = 16;
const DEFAULT_COLOR = new Color('white');
const WEIGHTS = ['thin', 'extraLight', 'light', 'normal', 'medium', 'semiBold', 'bold', 'extraBold', 'black'];

function weightName(font: Font): string {
	return WEIGHTS[Math.min(8, Math.max(0, Math.round(getNumericFontWeight(font.fontWeight) / 100) - 1))];
}

function escapeMarkup(text: string): string {
	return text.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
}

function hex(color: Color): string {
	return `#${[color.a, color.r, color.g, color.b].map((n) => Math.round(n).toString(16).padStart(2, '0')).join('')}`;
}

export class TextBase extends TextBaseCommon {
	// @ts-ignore
	nativeViewProtected: any;

	private _pointsPerPixel = 0;

	public createNativeView(): any {
		return new NUI.BaseComponents.TextLabel('');
	}

	public initNativeView(): void {
		super.initNativeView();
		const label = this.nativeTextViewProtected;
		label.PixelSize = layout.toDevicePixels(DEFAULT_FONT_SIZE);
		label.TextColor = nuiColor(DEFAULT_COLOR);
		label.VerticalAlignment = NUI.VerticalAlignment.Center;
		this._applyWrapping();
	}

	/** The `TextLabel` showing the text: the native view, or one inside it. */
	get nativeTextViewProtected(): any {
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
		const measureWidth = Math.min(Math.max(size.width + horizontal, this.effectiveMinWidth), this.effectiveMaxWidth);
		const measureHeight = Math.min(Math.max(size.height + vertical, this.effectiveMinHeight), this.effectiveMaxHeight);
		const resolve = (this.constructor as any).resolveSizeAndState;
		this.setMeasuredDimension(resolve(measureWidth, width, widthMode, 0), resolve(measureHeight, height, heightMode, 0));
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
		if (formatted) {
			label.EnableMarkup = true;
		}
		label.Text = reset ? '' : formatted ? this._markup(formatted) : getTransformedText(isNullOrUndefined(this.text) ? '' : `${this.text}`, this.textTransform);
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
		if (style.fontSize) font.push(` size='${(layout.toDevicePixels(style.fontSize) * (this._pointsPerPixel ||= 72 / NUI.Window.Instance.Dpi.X)).toFixed(1)}'`);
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
		this.nativeTextViewProtected.TextColor = nuiColor(value instanceof Color ? value : DEFAULT_COLOR);
	}

	[fontInternalProperty.setNative](value: Font) {
		const label = this.nativeTextViewProtected;
		label.PixelSize = layout.toDevicePixels((value?.fontSize || DEFAULT_FONT_SIZE) * (value?.fontScale ?? 1));
		label.FontFamily = value?.tizenFamily ?? '';
		label.FontStyle = propertyMap({ weight: value ? weightName(value) : 'normal', slant: value?.isItalic ? 'italic' : 'normal' });
	}

	[textAlignmentProperty.setNative](value: CoreTypes.TextAlignmentType) {
		const { Begin, Center, End } = NUI.HorizontalAlignment;
		this.nativeTextViewProtected.HorizontalAlignment = value === 'center' ? Center : value === 'right' ? End : Begin;
	}

	[textDecorationProperty.setNative](value: CoreTypes.TextDecorationType) {
		const label = this.nativeTextViewProtected;
		label.Underline = propertyMap({ enable: !!value?.includes('underline') });
	}

	[textTransformProperty.setNative](_value: CoreTypes.TextTransformType) {
		this._setNativeText();
		this._requestLayoutOnTextChanged();
	}

	[letterSpacingProperty.setNative](value: number) {
		this.nativeTextViewProtected.CharacterSpacing = layout.toDevicePixels((value || 0) * (this.style.fontSize || DEFAULT_FONT_SIZE));
	}

	[lineHeightProperty.setNative](value: number) {
		this.nativeTextViewProtected.MinLineSize = value > 0 ? layout.toDevicePixels(value) : 0;
	}

	[textShadowProperty.setNative](value: ShadowCSSValues) {
		const px = (length: CoreTypes.LengthType) => Length.toDevicePixels(length, 0);
		this.nativeTextViewProtected.Shadow = value ? propertyMap({ offset: new NUI.Vector2(px(value.offsetX), px(value.offsetY)), color: nuiColor(value.color ?? new Color('black')), blurRadius: px(value.blurRadius) }) : propertyMap({ offset: new NUI.Vector2(0, 0), color: nuiColor(null) });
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
		label.MultiLine = whiteSpace !== 'nowrap' && !(whiteSpace === 'initial' && this._isSingleLine);
		label.Ellipsis = this.textOverflow !== 'clip';
		this.requestLayout();
	}

	_syncPadding(): void {
		const sides = [this.effectivePaddingLeft, this.effectivePaddingRight, this.effectivePaddingTop, this.effectivePaddingBottom].map((v) => Math.round(v || 0));
		this.nativeTextViewProtected.Padding = new NUI.Extents(sides[0], sides[1], sides[2], sides[3]);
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

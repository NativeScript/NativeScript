import type { Font } from '../styling/font.harmonyos';
import { TextBaseCommon, textProperty, formattedTextProperty, textAlignmentProperty, textDecorationProperty, textTransformProperty, textShadowProperty, letterSpacingProperty, lineHeightProperty, maxLinesProperty, whiteSpaceProperty, textOverflowProperty, resetSymbol } from './text-base-common';
import { Color } from '../../color';
import { FormattedString } from './formatted-string';
import { Span } from './span';
import { colorProperty, fontInternalProperty } from '../styling/style-properties';
import { getNumericFontWeight } from '../styling/font-common';
import { ShadowCSSValues } from '../styling/css-shadow';
import { Length } from '../styling/length-shared';
import { isString, isNullOrUndefined } from '../../utils/types';
import { layout } from '../../utils';
import { CoreTypes } from '../../core-types';
import { createNode, createWidget, destroyWidget, Int, onNodeEvent, setColor, setValues, type Widget } from '../../utils/arkui.harmonyos';

export * from './text-base-common';

const DEFAULT_FONT_SIZE = 16;

const alignments: Record<string, ArkUI_TextAlignment> = {
	center: ArkUI_TextAlignment.CENTER,
	right: ArkUI_TextAlignment.END,
	justify: ArkUI_TextAlignment.JUSTIFY,
};

function setOrReset(widget: Widget, attribute: ArkUI_NodeAttributeType, value: string): void {
	if (value) {
		ns_widget_set_string(widget, attribute, value);
	} else {
		ns_widget_reset(widget, attribute);
	}
}

export function setFont(widget: Widget, font: Font | null): void {
	setOrReset(widget, ArkUI_NodeAttributeType.FONT_FAMILY, font?.harmonyosFamily);
	if (font?.harmonyosSize) {
		ns_widget_set_float(widget, ArkUI_NodeAttributeType.FONT_SIZE, font.harmonyosSize);
	} else {
		ns_widget_reset(widget, ArkUI_NodeAttributeType.FONT_SIZE);
	}
	if (font) {
		// ArkUI_FontWeight.W100 is 0
		ns_widget_set_int(widget, ArkUI_NodeAttributeType.FONT_WEIGHT, Math.min(8, Math.max(0, Math.round(getNumericFontWeight(font.fontWeight) / 100) - 1)));
		ns_widget_set_int(widget, ArkUI_NodeAttributeType.FONT_STYLE, font.isItalic ? ArkUI_FontStyle.ITALIC : ArkUI_FontStyle.NORMAL);
	} else {
		ns_widget_reset(widget, ArkUI_NodeAttributeType.FONT_WEIGHT);
		ns_widget_reset(widget, ArkUI_NodeAttributeType.FONT_STYLE);
	}
}

function setDecoration(widget: Widget, decoration: string, color: Color | null): void {
	const type = decoration?.includes('underline') ? ArkUI_TextDecorationType.UNDERLINE : decoration?.includes('line-through') ? ArkUI_TextDecorationType.LINE_THROUGH : ArkUI_TextDecorationType.NONE;
	// ArkUI's default colour is black
	setValues(widget, ArkUI_NodeAttributeType.TEXT_DECORATION, color ? [new Int(type), new Int(color.harmonyos)] : [new Int(type)]);
}

export class TextBase extends TextBaseCommon {
	// @ts-ignore
	nativeViewProtected: any;

	_defaultTextColor: Color | null = null;
	private _spans: Widget[] = [];

	/** The widget of the text: the view's, or one inside it. */
	get _textWidget(): Widget {
		return this._widget;
	}

	public disposeNativeView(): void {
		this._clearSpans();
		super.disposeNativeView();
	}

	_showText(text: string): void {
		if (this._textWidget) {
			ns_widget_set_string(this._textWidget, ArkUI_NodeAttributeType.TEXT_CONTENT, text);
		}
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
		this._clearSpans();
		if (reset) {
			this._showText('');
		} else if (this.formattedText) {
			this._showSpans(this.formattedText);
		} else {
			this._showText(getTransformedText(isNullOrUndefined(this.text) ? '' : `${this.text}`, this.textTransform));
		}
	}

	private _clearSpans(): void {
		for (const span of this._spans.splice(0)) {
			destroyWidget(span);
		}
	}

	_showSpans(formattedString: FormattedString): void {
		this._showText('');
		for (let i = 0; i < formattedString.spans.length; i++) {
			const span = formattedString.spans.getItem(i);
			const widget = createWidget(createNode(ArkUI_NodeType.SPAN), NSLayoutKind.NONE);
			this._styleSpan(widget, span);
			ns_widget_set_string(widget, ArkUI_NodeAttributeType.SPAN_CONTENT, getTransformedText(isNullOrUndefined(span.text) ? '' : `${span.text}`, this.textTransform));
			ns_widget_insert(this._textWidget, widget, i);
			this._spans.push(widget);
		}
	}

	private _styleSpan(widget: Widget, span: Span): void {
		const style = span.style;
		const color = style.color ?? this.style.color ?? this._defaultTextColor;
		setColor(widget, ArkUI_NodeAttributeType.FONT_COLOR, color);
		setFont(widget, (style.fontInternal ?? this.style.fontInternal) as unknown as Font);
		setDecoration(widget, style.textDecoration && style.textDecoration !== 'none' ? style.textDecoration : this.style.textDecoration, color);
		if (this.style.letterSpacing) {
			ns_widget_set_float(widget, ArkUI_NodeAttributeType.TEXT_LETTER_SPACING, this._letterSpacing(this.style.letterSpacing));
		}
		if (style.backgroundColor) {
			setValues(widget, ArkUI_NodeAttributeType.SPAN_TEXT_BACKGROUND_STYLE, [new Int((style.backgroundColor as Color).harmonyos), 0]);
		}
		if (span.tappable) {
			onNodeEvent(widget, ArkUI_NodeEventType.ON_CLICK, () => span.notify({ eventName: Span.linkTapEvent }));
		}
	}

	private _restyle(): void {
		if (this._spans.length) {
			this._setNativeText();
		}
	}

	[colorProperty.setNative](value: Color) {
		const color = value instanceof Color ? value : this._defaultTextColor;
		setColor(this._textWidget, ArkUI_NodeAttributeType.FONT_COLOR, color);
		if (this.textDecoration && this.textDecoration !== 'none') {
			setDecoration(this._textWidget, this.textDecoration, color);
		}
		this._restyle();
	}

	[fontInternalProperty.setNative](value: Font) {
		setFont(this._textWidget, value ?? null);
		if (this.letterSpacing) {
			this._syncLetterSpacing();
		}
		this._restyle();
	}

	[textAlignmentProperty.setNative](value: CoreTypes.TextAlignmentType) {
		ns_widget_set_int(this._textWidget, ArkUI_NodeAttributeType.TEXT_ALIGN, alignments[value] ?? ArkUI_TextAlignment.START);
	}

	[textDecorationProperty.setNative](value: CoreTypes.TextDecorationType) {
		setDecoration(this._textWidget, value, this.style.color);
		this._restyle();
	}

	[textTransformProperty.setNative](_value: CoreTypes.TextTransformType) {
		this._setNativeText();
		this._requestLayoutOnTextChanged();
	}

	private _letterSpacing(em: number): number {
		return layout.toDevicePixels(em * (this.style.fontSize || DEFAULT_FONT_SIZE));
	}

	_syncLetterSpacing(): void {
		ns_widget_set_float(this._textWidget, ArkUI_NodeAttributeType.TEXT_LETTER_SPACING, this._letterSpacing(this.letterSpacing || 0));
	}

	[letterSpacingProperty.setNative](_value: number) {
		this._syncLetterSpacing();
		this._restyle();
	}

	[lineHeightProperty.setNative](value: number) {
		if (value > 0) {
			ns_widget_set_float(this._textWidget, ArkUI_NodeAttributeType.TEXT_LINE_HEIGHT, layout.toDevicePixels(value));
		} else {
			ns_widget_reset(this._textWidget, ArkUI_NodeAttributeType.TEXT_LINE_HEIGHT);
		}
	}

	[textShadowProperty.setNative](value: ShadowCSSValues) {
		if (!value) {
			ns_widget_reset(this._textWidget, ArkUI_NodeAttributeType.TEXT_TEXT_SHADOW);
			return;
		}
		const px = (length: CoreTypes.LengthType) => Length.toDevicePixels(length, 0);
		setValues(this._textWidget, ArkUI_NodeAttributeType.TEXT_TEXT_SHADOW, [px(value.blurRadius), new Int(ArkUI_ShadowType.COLOR), new Int((value.color ?? new Color('black')).harmonyos), px(value.offsetX), px(value.offsetY)]);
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
		const widget = this._textWidget;
		const { whiteSpace, textOverflow, maxLines } = this;
		const singleLine = whiteSpace === 'nowrap' || (whiteSpace === 'initial' && this._isSingleLine);
		const lines = singleLine ? 1 : Number(maxLines) > 0 ? Number(maxLines) : 0;
		if (lines) {
			ns_widget_set_int(widget, ArkUI_NodeAttributeType.TEXT_MAX_LINES, lines);
		} else {
			ns_widget_reset(widget, ArkUI_NodeAttributeType.TEXT_MAX_LINES);
		}
		ns_widget_set_int(widget, ArkUI_NodeAttributeType.TEXT_OVERFLOW, lines && textOverflow !== 'clip' ? ArkUI_TextOverflow.ELLIPSIS : ArkUI_TextOverflow.CLIP);
		this.requestLayout();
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

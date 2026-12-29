export * from './html-view-common';

import { HtmlViewBase, htmlProperty, selectableProperty, linkColorProperty } from './html-view-common';
import { htmlToRuns, type Run } from './html-runs.harmonyos';
import { colorProperty, fontInternalProperty } from '../styling/style-properties';
import { Color } from '../../color';
import { Font } from '../styling/font';
import type { Font as HarmonyOSFont } from '../styling/font.harmonyos';
import { setFont } from '../text-base/index.harmonyos';
import { layout, openUrl } from '../../utils';
import { createNode, createWidget, destroyWidget, Int, onNodeEvent, setColor, setValues, type Widget } from '../../utils/arkui.harmonyos';

const DEFAULT_FONT_SIZE = 16;
const LINK_COLOR = new Color('#0A59F7');

// the HTML may be untrusted: no file:// or custom schemes
const LINK_SCHEMES = /^(https?|mailto):/i;

export class HtmlView extends HtmlViewBase {
	private _spans: Widget[] = [];

	createNativeView() {
		return createNode(ArkUI_NodeType.TEXT);
	}

	disposeNativeView(): void {
		this._clear();
		super.disposeNativeView();
	}

	private _clear(): void {
		this._spans.splice(0).forEach(destroyWidget);
	}

	private _render(): void {
		if (!this._widget) {
			return;
		}
		this._clear();
		for (const run of htmlToRuns(this.html)) {
			const span = this._createSpan(run);
			ns_widget_insert(this._widget, span, -1);
			this._spans.push(span);
		}
		this.requestLayout();
	}

	private _createSpan(run: Run): Widget {
		const widget = createWidget(createNode(ArkUI_NodeType.SPAN), NSLayoutKind.NONE);
		let font = this.style.fontInternal ?? Font.default;
		if (run.bold) {
			font = font.withFontWeight('bold');
		}
		if (run.italic) {
			font = font.withFontStyle('italic');
		}
		if (run.monospace) {
			font = font.withFontFamily('monospace');
		}
		setFont(widget, font as unknown as HarmonyOSFont);
		ns_widget_set_float(widget, ArkUI_NodeAttributeType.FONT_SIZE, layout.toDevicePixels((this.style.fontSize || DEFAULT_FONT_SIZE) * (run.scale ?? 1)));
		const color = run.href ? (this.linkColor ?? LINK_COLOR) : this.style.color;
		setColor(widget, ArkUI_NodeAttributeType.FONT_COLOR, color);
		const decoration = run.strike ? ArkUI_TextDecorationType.LINE_THROUGH : run.underline ? ArkUI_TextDecorationType.UNDERLINE : ArkUI_TextDecorationType.NONE;
		setValues(widget, ArkUI_NodeAttributeType.TEXT_DECORATION, color ? [new Int(decoration), new Int(color.harmonyos)] : [new Int(decoration)]);
		ns_widget_set_string(widget, ArkUI_NodeAttributeType.SPAN_CONTENT, run.text);
		if (run.href && LINK_SCHEMES.test(run.href.trim())) {
			onNodeEvent(widget, ArkUI_NodeEventType.ON_CLICK, () => openUrl(run.href.trim()));
		}
		return widget;
	}

	[htmlProperty.setNative](_value: string) {
		this._render();
	}

	[selectableProperty.setNative](value: boolean) {
		ns_widget_set_int(this._widget, ArkUI_NodeAttributeType.TEXT_COPY_OPTION, value ? ArkUI_CopyOptions.LOCAL_DEVICE : ArkUI_CopyOptions.NONE);
	}

	[colorProperty.setNative](_value: Color) {
		this._render();
	}

	[linkColorProperty.setNative](_value: Color) {
		this._render();
	}

	[fontInternalProperty.setNative](_value: Font) {
		this._render();
	}
}

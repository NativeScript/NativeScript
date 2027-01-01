export * from './html-view-common';

import { HtmlViewBase, htmlProperty, linkColorProperty } from './html-view-common';
import { colorProperty, fontInternalProperty } from '../styling/style-properties';
import { getNumericFontWeight } from '../styling/font-common';
import { FONT_SIZE, TEXT } from '../styling/theme.tizen';
import { Color } from '../../color';
import { layout } from '../../utils';
import { Align, argb, Kind, NUINode, Op } from '../../utils/nui.tizen';

const TAGS: Record<string, string> = { b: 'b', strong: 'b', h1: 'b', h2: 'b', h3: 'b', h4: 'b', h5: 'b', h6: 'b', i: 'i', em: 'i', u: 'u', ins: 'u', s: 's', strike: 's', del: 's' };
const LINK_COLOR = '#8fa2ff';

/** Inline formatting, links, paragraphs and lists, in the markup of NUI's labels. */
export function htmlToMarkup(html: string, linkColor = LINK_COLOR): string {
	// tags still open, so the markup stays balanced whatever the HTML
	const open: string[] = [];
	const close = () => (open[open.length - 1] === 'a' ? '</color></u>' : `</${TAGS[open[open.length - 1]]}>`);
	let out = '';
	const tags = /<!--[\s\S]*?-->|<(script|style)\b[\s\S]*?<\/\1\s*>|<\s*(\/?)\s*([a-zA-Z0-9]+)[^>]*>|([^<]+|<)/g;
	for (let match: RegExpExecArray; (match = tags.exec(html || '')); ) {
		if (match[4] !== undefined) {
			out += match[4]
				.replace(/\s+/g, ' ')
				.replace(/&nbsp;/g, ' ')
				.replace(/&(?!(amp|lt|gt|quot|apos|#\d+|#x[\da-f]+);)/gi, '&amp;')
				.replace(/</g, '&lt;');
			continue;
		}
		if (!match[3]) {
			continue;
		}
		const closing = !!match[2];
		const tag = match[3].toLowerCase();
		if (tag === 'a' || TAGS[tag]) {
			if (!closing) {
				open.push(tag);
				out += tag === 'a' ? `<u><color value='${linkColor}'>` : `<${TAGS[tag]}>`;
			} else if (open.includes(tag)) {
				while (open.length) {
					out += close();
					if (open.pop() === tag) {
						break;
					}
				}
			}
		}
		if (tag === 'br' || (closing && tag === 'li')) {
			out += '\n';
		} else if (closing && /^(p|div|h\d)$/.test(tag)) {
			out += '\n\n';
		} else if (tag === 'li') {
			out += '• ';
		}
	}
	while (open.length) {
		out += close();
		open.pop();
	}
	return out.trim();
}

export class HtmlView extends HtmlViewBase {
	createNativeView() {
		return new NUINode(Kind.Label);
	}

	initNativeView(): void {
		super.initNativeView();
		const label = this.nativeViewProtected;
		label.call(Op.Font, layout.toDevicePixels(FONT_SIZE), 400, false, '');
		label.call(Op.TextColor, TEXT);
		label.call(Op.Align, Align.Begin, Align.Begin);
		label.call(Op.Lines, true, false);
	}

	private _showHtml(): void {
		const color = this.linkColor instanceof Color ? `#${(argb(this.linkColor) & 0xffffff).toString(16).padStart(6, '0')}` : undefined;
		this.nativeViewProtected.call(Op.Text, true, htmlToMarkup(this.html, color));
	}

	[htmlProperty.setNative](_value: string) {
		this._showHtml();
		this.requestLayout();
	}

	[linkColorProperty.setNative](_value: Color) {
		this._showHtml();
	}

	[colorProperty.setNative](value: Color) {
		this.nativeViewProtected.call(Op.TextColor, value instanceof Color ? argb(value) : TEXT);
	}

	[fontInternalProperty.setNative](value: any) {
		this.nativeViewProtected.call(Op.Font, layout.toDevicePixels(value?.fontSize || FONT_SIZE), value ? getNumericFontWeight(value.fontWeight) : 400, !!value?.isItalic, value?.tizenFamily ?? '');
		this.requestLayout();
	}
}

import type { Font } from '../styling/font.tizen';
import { getNumericFontWeight } from '../styling/font-common';
import { FONT_SIZE } from '../styling/theme.tizen';
import { layout } from '../../utils';
import { Align, createLabel, NUINode, Op, unpack } from '../../utils/nui.tizen';

const PADDING_HORIZONTAL = 20;
const PADDING_VERTICAL = 8;

export interface SegmentColors {
	text: number;
	selectedText: number;
	background: number;
	selectedBackground: number;
}

/** Labels in a row, one of them selected; Left and Right on the remote select the next one. */
export class Segments {
	selected = -1;
	private _labels: NUINode[] = [];
	private _widths: number[] = [];
	private _font: [number, number, boolean, string] = [layout.toDevicePixels(FONT_SIZE), 400, false, ''];

	constructor(
		private _container: NUINode,
		private _colors: SegmentColors,
		private _radius: number,
	) {}

	setTitles(titles: string[]): void {
		this._labels.splice(titles.length).forEach((label) => this._container.removePart(label));
		titles.forEach((title, i) => {
			let label = this._labels[i];
			if (!label) {
				label = this._labels[i] = this._container.part(createLabel('', this._font[0], this._colors.text, Align.Center));
				label.call(Op.Font, ...this._font);
				label.call(Op.Radius, ...Array(4).fill(layout.toDevicePixels(this._radius)));
			}
			label.call(Op.Text, false, title);
		});
		this._draw();
	}

	setColors(colors: Partial<SegmentColors>): void {
		Object.assign(this._colors, colors);
		this._draw();
	}

	setFont(font: Font | undefined, size = font?.fontSize): void {
		this._font = [layout.toDevicePixels(size || FONT_SIZE), font ? getNumericFontWeight(font.fontWeight) : 400, !!font?.isItalic, font?.tizenFamily ?? ''];
		this._labels.forEach((label) => label.call(Op.Font, ...this._font));
	}

	select(index: number): void {
		this.selected = index;
		this._draw();
	}

	private _draw(): void {
		const { text, selectedText, background, selectedBackground } = this._colors;
		this._labels.forEach((label, i) => {
			label.call(Op.TextColor, i === this.selected ? selectedText : text);
			label.call(Op.Background, i === this.selected ? selectedBackground : background);
		});
	}

	/** The index a key moves to, or null when the key isn't for these. */
	moveTo(key: string): number | null {
		const index = this.selected + (key === 'Right' ? 1 : key === 'Left' ? -1 : 0);
		return index !== this.selected && index >= 0 && index < this._labels.length ? index : null;
	}

	measure(): { width: number; height: number } {
		const sizes = this._labels.map((label) => unpack(label.call(Op.Measure, 0)));
		this._widths = sizes.map(({ width }) => width + 2 * layout.toDevicePixels(PADDING_HORIZONTAL));
		return {
			width: this._widths.reduce((sum, width) => sum + width, 0),
			height: Math.max(this._font[0] * 1.35, ...sizes.map(({ height }) => height)) + 2 * layout.toDevicePixels(PADDING_VERTICAL),
		};
	}

	layout(width: number, height: number, equal: boolean, left = 0, top = 0): void {
		let x = left;
		this._labels.forEach((label, i) => {
			const own = equal ? width / this._labels.length : this._widths[i];
			label.call(Op.Frame, x, top, own, height - 2 * top);
			x += own;
		});
	}
}

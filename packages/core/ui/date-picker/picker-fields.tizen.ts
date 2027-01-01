import type { Font } from '../styling/font.tizen';
import { getNumericFontWeight } from '../styling/font-common';
import { ACCENT, FONT_SIZE, TEXT } from '../styling/theme.tizen';
import { OK_KEY } from '../../application/window-helper.tizen';
import { layout } from '../../utils';
import { Align, createLabel, createView, NUINode, Op } from '../../utils/nui.tizen';

const PADDING = 12;
const RADIUS = 4;
const BACK_KEY = /^(XF86Back|Back|Escape|BackSpace)$/;

export interface PickerField {
	/** The number of digits to show. */
	digits: number;
	/** The text before the number. */
	separator?: string;
	step(direction: 1 | -1): void;
}

/**
 * Numbers in a row for the remote, as in a date. OK starts and ends the change: until then the
 * arrow keys go on to other views, and after it Left and Right pick a number, Up and Down change it.
 */
export class PickerFields {
	readonly container = createView();
	private _labels: NUINode[] = [];
	private _separators: (NUINode | null)[] = [];
	private _active = 0;
	private _editing = false;
	private _size = layout.toDevicePixels(FONT_SIZE);

	constructor(private _fields: PickerField[]) {
		for (const { separator } of _fields) {
			this._separators.push(separator ? this.container.part(createLabel(separator, this._size, TEXT, Align.Center)) : null);
			const label = this.container.part(createLabel('', this._size, TEXT, Align.Center));
			label.call(Op.Radius, ...Array(4).fill(layout.toDevicePixels(RADIUS)));
			this._labels.push(label);
		}
	}

	setValues(values: number[]): void {
		this._labels.forEach((label, i) => label.call(Op.Text, false, `${values[i]}`.padStart(this._fields[i].digits, '0')));
	}

	setFieldVisible(index: number, visible: boolean): void {
		this._labels[index].call(Op.Visible, visible);
		this._separators[index]?.call(Op.Visible, visible);
	}

	setColor(color: number): void {
		[...this._labels, ...this._separators].forEach((label) => label?.call(Op.TextColor, color));
	}

	setFont(font: Font | undefined): void {
		this._size = layout.toDevicePixels(font?.fontSize || FONT_SIZE);
		[...this._labels, ...this._separators].forEach((label) => label?.call(Op.Font, this._size, font ? getNumericFontWeight(font.fontWeight) : 400, !!font?.isItalic, font?.tizenFamily ?? ''));
	}

	private _edit(editing: boolean): void {
		this._editing = editing;
		this._labels.forEach((label, i) => label.call(Op.Background, editing && i === this._active ? ACCENT : 0));
	}

	end(): void {
		if (this._editing) {
			this._edit(false);
		}
	}

	onKey(key: string, pressed: boolean, count = this._fields.length): boolean {
		if (!this._editing) {
			if (OK_KEY.test(key) && !pressed) {
				this._active = Math.min(this._active, count - 1);
				this._edit(true);
				return true;
			}
			return false;
		}
		const ends = OK_KEY.test(key) || BACK_KEY.test(key);
		if (ends && !pressed) {
			this._edit(false);
		} else if (pressed && (key === 'Up' || key === 'Down')) {
			this._fields[this._active].step(key === 'Up' ? 1 : -1);
		} else if (pressed && (key === 'Left' || key === 'Right')) {
			this._active = Math.min(count - 1, Math.max(0, this._active + (key === 'Right' ? 1 : -1)));
			this._edit(true);
		}
		return ends || /^(Up|Down|Left|Right)$/.test(key);
	}

	private _widths(index: number): { separator: number; field: number } {
		const { separator, digits } = this._fields[index];
		return { separator: separator ? this._size : 0, field: (digits * 0.62 + 0.8) * this._size };
	}

	measure(count = this._fields.length): { width: number; height: number } {
		let width = 2 * layout.toDevicePixels(PADDING);
		for (let i = 0; i < count; i++) {
			const { separator, field } = this._widths(i);
			width += separator + field;
		}
		return { width: Math.ceil(width), height: Math.ceil(this._size * 1.6 + layout.toDevicePixels(PADDING)) };
	}

	layout(height: number): void {
		const line = this._size * 1.6;
		const y = (height - line) / 2;
		let x = layout.toDevicePixels(PADDING);
		this._fields.forEach((_, i) => {
			const { separator, field } = this._widths(i);
			this._separators[i]?.call(Op.Frame, x, y, separator, line);
			x += separator;
			this._labels[i].call(Op.Frame, x, y, field, line);
			x += field;
		});
	}
}

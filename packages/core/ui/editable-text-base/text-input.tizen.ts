import type { View } from '../core/view';
import type { Font } from '../styling/font.tizen';
import { getNumericFontWeight } from '../styling/font-common';
import { FONT_SIZE, HINT, TEXT } from '../styling/theme.tizen';
import { OK_KEY } from '../../application/window-helper.tizen';
import { layout } from '../../utils';
import { Align, createView, EventKind, Kind, NUINode, Op } from '../../utils/nui.tizen';

const PADDING_HORIZONTAL = 12;
const PADDING_VERTICAL = 8;
const WIDTH = 240;
const CANCEL_KEY = /^(XF86Back|Back|Escape|Cancel)$/;

const enum Edit {
	End,
	Begin,
	Left,
}

/** InputMethod.PanelLayoutType */
export const enum Keyboard {
	Normal,
	Number,
	Email,
	URL,
	PhoneNumber,
}

export interface TextInputEvents {
	changed(text: string): void;
	/** Done on the on-screen keyboard. */
	done(): void;
	editing(editing: boolean): void;
	/** The focus went to another view during the edit. */
	left(): void;
}

/**
 * A text field for the remote: the arrow keys pass over it, and OK opens the on-screen keyboard.
 * The container takes the focus, the field inside it only the text.
 */
export class TextInput {
	readonly container: NUINode;
	readonly field: NUINode;
	text = '';
	isEditing = false;
	private _font: [number, number, boolean, string] = [layout.toDevicePixels(FONT_SIZE), 400, false, ''];

	constructor(
		private _multiline: boolean,
		private _events: TextInputEvents,
	) {
		this.container = createView();
		this.field = this.container.part(new NUINode(_multiline ? Kind.Editor : Kind.Field));
		this.field.call(Op.Sensitive, false);
		this.field.call(Op.TextColor, TEXT);
		this.field.call(Op.Font, ...this._font);
		this.field.on(EventKind.Text, (_a, _b, _c, text) => {
			if (text !== this.text) {
				this.text = text;
				this._events.changed(text);
			}
		});
		this.field.on(EventKind.Keyboard, (shown) => {
			if (!shown) {
				this.end();
			}
		});
		// NUI's focus events are about who gets the keys, so the container lost its focus to the field
		this.field.on(EventKind.Focus, () => {});
		this.field.on(EventKind.Blur, () => {
			if (this.isEditing) {
				this._finish(Edit.Left);
				this._events.left();
			}
		});
	}

	setText(text: string): void {
		if (text !== this.text) {
			this.text = text;
			this.field.call(Op.InputText, text);
		}
	}

	setHint(hint: string, color: number | null): void {
		this.field.call(Op.Hint, color ?? HINT, hint);
	}

	setFont(font: Font | undefined): void {
		this._font = [layout.toDevicePixels((font?.fontSize || FONT_SIZE) * (font?.fontScale ?? 1)), font ? getNumericFontWeight(font.fontWeight) : 400, !!font?.isItalic, font?.tizenFamily ?? ''];
		this.field.call(Op.Font, ...this._font);
	}

	alignText(alignment: string): void {
		this.field.call(Op.Align, alignment === 'center' ? Align.Center : alignment === 'right' ? Align.End : Align.Begin, Align.Center);
	}

	begin(): void {
		if (!this.isEditing) {
			this.isEditing = true;
			this.field.call(Op.Edit, Edit.Begin);
			this._events.editing(true);
		}
	}

	end(): void {
		if (this.isEditing) {
			this._finish(Edit.End);
		}
	}

	private _finish(how: Edit): void {
		this.isEditing = false;
		this.field.call(Op.Edit, how);
		this._events.editing(false);
	}

	/** Handles a key during editing. Returns true to keep the key from the field. */
	onKey(key: string, pressed: boolean): boolean {
		if (!this.isEditing) {
			return false;
		}
		const done = OK_KEY.test(key) && !(this._multiline && key === 'Return');
		if (!done && !CANCEL_KEY.test(key)) {
			return false;
		}
		if (!pressed) {
			this.end();
			if (done) {
				this._events.done();
			}
		}
		return true;
	}

	private _insets(view: View): [number, number, number, number] {
		const or = (value: number, fallback: number) => value || layout.toDevicePixels(fallback);
		return [or(view.effectivePaddingLeft, PADDING_HORIZONTAL), or(view.effectivePaddingTop, PADDING_VERTICAL), or(view.effectivePaddingRight, PADDING_HORIZONTAL), or(view.effectivePaddingBottom, PADDING_VERTICAL)];
	}

	measure(view: View, widthMeasureSpec: number, heightMeasureSpec: number): void {
		const [left, top, right, bottom] = this._insets(view);
		const line = this._font[0] * 1.35;
		let height = line;
		if (this._multiline) {
			const unlimited = layout.getMeasureSpecMode(widthMeasureSpec) === layout.UNSPECIFIED;
			const width = unlimited ? layout.toDevicePixels(WIDTH) : layout.getMeasureSpecSize(widthMeasureSpec) - left - right;
			height = Math.max(line, layout.measureNativeView(this.field, width, layout.AT_MOST, 0, layout.UNSPECIFIED).height);
		}
		(view as any)._setNaturalSize(widthMeasureSpec, heightMeasureSpec, layout.toDevicePixels(WIDTH), height + top + bottom);
	}

	layout(view: View, width: number, height: number): void {
		const [left, top, right, bottom] = this._insets(view);
		this.field.call(Op.Frame, left, top, Math.max(0, width - left - right), Math.max(0, height - top - bottom));
	}
}

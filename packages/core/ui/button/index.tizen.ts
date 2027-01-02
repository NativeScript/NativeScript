export * from './button-common';

import { ButtonBase } from './button-common';
import { PseudoClassHandler } from '../core/view';
import { CONTROL_BACKGROUND } from '../styling/theme.tizen';
import { CoreTypes } from '../../core-types';
import { layout } from '../../utils';
import { Align, createView, Kind, NUINode, Op } from '../../utils/nui.tizen';

const PADDING_HORIZONTAL = 16;
const PADDING_VERTICAL = 8;

export class Button extends ButtonBase {
	private _label: NUINode | null = null;
	private _reportsPress = false;

	public createNativeView() {
		const button = createView();
		this._label = button.part(new NUINode(Kind.Label));
		return button;
	}

	// @ts-ignore
	get nativeTextViewProtected(): NUINode {
		return this._label;
	}

	_defaultBackground() {
		return CONTROL_BACKGROUND;
	}

	public initNativeView(): void {
		super.initNativeView();
		(this as any)._setFocusable();
	}

	public disposeNativeView(): void {
		this._label = null;
		super.disposeNativeView();
	}

	_onOkKey(down: boolean): void {
		if (down) {
			if (this._reportsPress) {
				this._addVisualState('highlighted');
			}
			return;
		}
		this._removeVisualState('highlighted');
		this._emit(ButtonBase.tapEvent);
	}

	private get _insets(): [number, number, number, number] {
		const or = (value: number, fallback: number) => value || layout.toDevicePixels(fallback);
		return [or(this.effectivePaddingLeft, PADDING_HORIZONTAL), or(this.effectivePaddingTop, PADDING_VERTICAL), or(this.effectivePaddingRight, PADDING_HORIZONTAL), or(this.effectivePaddingBottom, PADDING_VERTICAL)];
	}

	_textInsets(): { horizontal: number; vertical: number } {
		const [left, top, right, bottom] = this._insets;
		return { horizontal: left + right, vertical: top + bottom };
	}

	public onLayout(left: number, top: number, right: number, bottom: number): void {
		super.onLayout(left, top, right, bottom);
		const insets = this._insets;
		// let the centered text extend into the padding: NUI replaces text that is too tall with an ellipsis
		const spare = Math.min(insets[1], insets[3]);
		this._label.call(Op.Frame, insets[0], insets[1] - spare, Math.max(0, right - left - insets[0] - insets[2]), Math.max(0, bottom - top - insets[1] - insets[3] + 2 * spare));
	}

	_syncPadding(): void {
		this.requestLayout();
	}

	_alignText(value: CoreTypes.TextAlignmentType): void {
		this._label.call(Op.Align, value === 'left' ? Align.Begin : value === 'right' ? Align.End : Align.Center, Align.Center);
	}

	@PseudoClassHandler('normal', 'highlighted', 'pressed', 'active')
	_updateButtonStateChangeHandler(subscribe: boolean) {
		this._reportsPress = subscribe;
		if (!subscribe) {
			this._removeVisualState('highlighted');
		}
	}
}

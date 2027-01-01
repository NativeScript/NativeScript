export * from './button-common';

import { ButtonBase } from './button-common';
import { PseudoClassHandler } from '../core/view';
import { Background } from '../styling/background';
import { Color } from '../../color';
import { layout } from '../../utils';
import { weakly } from '../../utils/nui.tizen';

const PADDING_HORIZONTAL = 16;
const PADDING_VERTICAL = 8;
const DEFAULT_RADIUS = 6;
const DEFAULT_BACKGROUND = new Color('#3A4256');

export class Button extends ButtonBase {
	private _label: any = null;
	private _reportsPress = false;

	public createNativeView() {
		const button = new Tizen.NUI.Components.Button();
		this._label = button.TextLabel;
		return button;
	}

	// @ts-ignore
	get nativeTextViewProtected(): any {
		return this._label;
	}

	public initNativeView(): void {
		super.initNativeView();
		(this as any)._setFocusable();
		this.nativeViewProtected.Clicked = weakly(this as Button, (button) => button._emit(ButtonBase.tapEvent));
		this.nativeViewProtected.add_StateChangedEvent?.(weakly(this as Button, (button, args) => button._stateChanged(args)));
		this._label.HorizontalAlignment = Tizen.NUI.HorizontalAlignment.Center;
		this._redrawNativeBackground(this.style.backgroundInternal);
	}

	public disposeNativeView(): void {
		this._label = null;
		super.disposeNativeView();
	}

	/** Around the label, which NUI centers in the button. */
	_textInsets(): { horizontal: number; vertical: number } {
		const or = (value: number, fallback: number) => value || layout.toDevicePixels(fallback);
		return {
			horizontal: or(this.effectivePaddingLeft, PADDING_HORIZONTAL) + or(this.effectivePaddingRight, PADDING_HORIZONTAL),
			vertical: or(this.effectivePaddingTop, PADDING_VERTICAL) + or(this.effectivePaddingBottom, PADDING_VERTICAL),
		};
	}

	_syncPadding(): void {
		this.requestLayout();
	}

	public _redrawNativeBackground(value: Background): void {
		super._redrawNativeBackground(value as any);
		if (!(value instanceof Background) || (!value.color && !value.image)) {
			this.nativeViewProtected.BackgroundColor = (DEFAULT_BACKGROUND as any).tizen;
			this.nativeViewProtected.CornerRadius = new Tizen.NUI.Vector4(...(Array(4).fill(layout.toDevicePixels(DEFAULT_RADIUS)) as [number, number, number, number]));
		}
	}

	private _stateChanged(args: any): void {
		if (!this._reportsPress) {
			return;
		}
		if (args.ControlState?.Contains?.(Tizen.NUI.BaseComponents.ControlState.Pressed)) {
			this._addVisualState('highlighted');
		} else {
			this._removeVisualState('highlighted');
		}
	}

	@PseudoClassHandler('normal', 'highlighted', 'pressed', 'active')
	_updateButtonStateChangeHandler(subscribe: boolean) {
		this._reportsPress = subscribe;
		if (!subscribe) {
			this._removeVisualState('highlighted');
		}
	}
}

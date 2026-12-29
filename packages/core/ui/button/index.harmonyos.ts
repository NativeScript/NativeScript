export * from './button-common';

import { ButtonBase } from './button-common';
import { PseudoClassHandler } from '../core/view';
import { Color } from '../../color';
import { Background } from '../styling/background';
import { textAlignmentProperty, textDecorationProperty } from '../text-base';
import { CoreTypes } from '../../core-types';
import { layout } from '../../utils';
import { createNode, createWidget, destroyWidget, offNodeEvent, onNodeEvent, type Widget } from '../../utils/arkui.harmonyos';

const PADDING_HORIZONTAL = 16;
const PADDING_VERTICAL = 10;
const FONT_WEIGHT_MEDIUM = 4;
const FRAME = 16;

/** An ArkUI button with a text node of its own: its built-in label has no wrapping, spans or decoration. */
export class Button extends ButtonBase {
	private _label: Widget = null;
	private _keepsRadius = true;
	private _onTouch: ((event: any) => void) | null = null;

	public createNativeView() {
		return createNode(ArkUI_NodeType.BUTTON);
	}

	// @ts-ignore
	get nativeTextViewProtected(): any {
		return this._label && ns_widget_node(this._label);
	}

	get _textWidget(): Widget {
		return this._label;
	}

	public initNativeView(): void {
		super.initNativeView();
		const label = (this._label = createWidget(createNode(ArkUI_NodeType.TEXT), NSLayoutKind.NONE));
		const button = (this as any)._widget;
		(this as any)._defaultTextColor = new Color('white');
		ns_widget_set_color(label, ArkUI_NodeAttributeType.FONT_COLOR, 0xffffffff);
		ns_widget_set_int(label, ArkUI_NodeAttributeType.FONT_WEIGHT, FONT_WEIGHT_MEDIUM);
		ns_widget_set_int(label, ArkUI_NodeAttributeType.TEXT_ALIGN, ArkUI_TextAlignment.CENTER);
		ns_widget_insert(button, label, 0);
		for (const [param, value] of [
			[NSParam.PADDING_LEFT, PADDING_HORIZONTAL],
			[NSParam.PADDING_TOP, PADDING_VERTICAL],
			[NSParam.PADDING_RIGHT, PADDING_HORIZONTAL],
			[NSParam.PADDING_BOTTOM, PADDING_VERTICAL],
		]) {
			ns_widget_set_param(button, param, layout.toDevicePixels(value));
		}
		const owner = new WeakRef(this);
		onNodeEvent(button, ArkUI_NodeEventType.ON_CLICK, () => owner.deref()?._emit(ButtonBase.tapEvent));
		(this as any)._applyWrapping();
	}

	public disposeNativeView(): void {
		super.disposeNativeView();
		destroyWidget(this._label);
		this._label = null;
	}

	public _redrawNativeBackground(value: Background): void {
		const button = (this as any)._widget;
		// a capsule ignores border radii
		ns_widget_set_int(button, ArkUI_NodeAttributeType.BUTTON_TYPE, value?.hasBorderRadius?.() || value?.hasBorderWidth?.() ? ArkUI_ButtonType.TYPE_NORMAL : ArkUI_ButtonType.TYPE_CAPSULE);
		super._redrawNativeBackground(value as any);
		this._keepsRadius = ns_widget_keep_radius(button, value?.borderTopLeftRadius || 0, value?.borderTopRightRadius || 0, value?.borderBottomLeftRadius || 0, value?.borderBottomRightRadius || 0);
	}

	[textAlignmentProperty.setNative](value: CoreTypes.TextAlignmentType) {
		const centered = value === 'initial' || value === 'center';
		super[textAlignmentProperty.setNative](centered ? 'center' : value);
		ns_widget_set_int((this as any)._widget, ArkUI_NodeAttributeType.ALIGNMENT, centered ? ArkUI_Alignment.CENTER : value === 'right' ? ArkUI_Alignment.END : ArkUI_Alignment.START);
		this._restoreRadius();
	}

	[textDecorationProperty.setNative](value: CoreTypes.TextDecorationType) {
		super[textDecorationProperty.setNative](value);
		this._restoreRadius();
	}

	public requestLayout(): void {
		super.requestLayout();
		this._restoreRadius();
	}

	/** Before API 15 nothing tells that ArkUI dropped it. */
	private _restoreRadius(): void {
		if (!this._keepsRadius) {
			setTimeout(() => (this as any)._widget && this._redrawNativeBackground(this.style.backgroundInternal), FRAME);
		}
	}

	@PseudoClassHandler('normal', 'highlighted', 'pressed', 'active')
	_updateButtonStateChangeHandler(subscribe: boolean) {
		const button = (this as any)._widget;
		if (!button) {
			return;
		}
		if (subscribe) {
			const owner = new WeakRef(this);
			this._onTouch = (event) => {
				switch (OH_ArkUI_UIInputEvent_GetAction(OH_ArkUI_NodeEvent_GetInputEvent(event))) {
					case UI_TOUCH_EVENT_ACTION_DOWN:
						owner.deref()?._addVisualState('highlighted');
						break;
					case UI_TOUCH_EVENT_ACTION_UP:
					case UI_TOUCH_EVENT_ACTION_CANCEL:
						owner.deref()?._removeVisualState('highlighted');
						break;
				}
			};
			onNodeEvent(button, ArkUI_NodeEventType.TOUCH_EVENT, this._onTouch);
		} else {
			offNodeEvent(button, ArkUI_NodeEventType.TOUCH_EVENT, this._onTouch);
			this._removeVisualState('highlighted');
		}
	}
}

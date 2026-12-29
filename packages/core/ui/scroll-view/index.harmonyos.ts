export * from './scroll-view-common';

import { ScrollEventData } from '.';
import { ScrollViewBase, scrollBarIndicatorVisibleProperty, isScrollEnabledProperty } from './scroll-view-common';
import { layout } from '../../utils';
import { createNode, Int, offNodeEvent, onNodeEvent, setValues } from '../../utils/arkui.harmonyos';

const SCROLL_DURATION = 300;

export class ScrollView extends ScrollViewBase {
	private _scrolled = () => {
		this.notify<ScrollEventData>({ object: this, eventName: ScrollViewBase.scrollEvent, scrollX: this.horizontalOffset, scrollY: this.verticalOffset });
	};

	createNativeView() {
		return createNode(ArkUI_NodeType.SCROLL);
	}

	initNativeView(): void {
		super.initNativeView();
		ns_widget_set_int(this._widget, ArkUI_NodeAttributeType.SCROLL_EDGE_EFFECT, ArkUI_EdgeEffect.SPRING);
		this._syncScrollBar();
		this._syncOrientation();
	}

	protected attachNative() {
		onNodeEvent(this._widget, ArkUI_NodeEventType.SCROLL_EVENT_ON_SCROLL, this._scrolled);
	}

	protected detachNative() {
		offNodeEvent(this._widget, ArkUI_NodeEventType.SCROLL_EVENT_ON_SCROLL, this._scrolled);
	}

	// set in px but read in vp
	private _offset(index: 0 | 1): number {
		return this._widget ? ns_widget_get_float(this._widget, ArkUI_NodeAttributeType.SCROLL_OFFSET, index) : 0;
	}

	get horizontalOffset(): number {
		return this._offset(0);
	}

	get verticalOffset(): number {
		return this._offset(1);
	}

	get scrollableWidth(): number {
		const content = this.orientation === 'horizontal' && this.layoutView;
		return content ? layout.toDeviceIndependentPixels(Math.max(0, content.getMeasuredWidth() - this.getMeasuredWidth())) : 0;
	}

	get scrollableHeight(): number {
		const content = this.orientation === 'vertical' && this.layoutView;
		return content ? layout.toDeviceIndependentPixels(Math.max(0, content.getMeasuredHeight() - this.getMeasuredHeight())) : 0;
	}

	[isScrollEnabledProperty.setNative](value: boolean) {
		ns_widget_set_int(this._widget, ArkUI_NodeAttributeType.SCROLL_ENABLE_SCROLL_INTERACTION, value ? 1 : 0);
	}

	private _syncScrollBar(): void {
		ns_widget_set_int(this._widget, ArkUI_NodeAttributeType.SCROLL_BAR_DISPLAY_MODE, this.scrollBarIndicatorVisible === false ? ArkUI_ScrollBarDisplayMode.OFF : ArkUI_ScrollBarDisplayMode.AUTO);
	}

	[scrollBarIndicatorVisibleProperty.setNative](_value: boolean) {
		this._syncScrollBar();
	}

	private _scrollTo(x: number, y: number, animated: boolean): void {
		if (this._widget) {
			const duration = animated ? SCROLL_DURATION : 0;
			setValues(this._widget, ArkUI_NodeAttributeType.SCROLL_OFFSET, [layout.toDevicePixels(x), layout.toDevicePixels(y), new Int(duration), new Int(ArkUI_AnimationCurve.EASE)]);
		}
	}

	public scrollToVerticalOffset(value: number, animated: boolean) {
		this._scrollTo(this.horizontalOffset, value, animated);
	}

	public scrollToHorizontalOffset(value: number, animated: boolean) {
		this._scrollTo(value, this.verticalOffset, animated);
	}

	private _syncOrientation(): void {
		const vertical = this.orientation !== 'horizontal';
		ns_widget_set_int(this._widget, ArkUI_NodeAttributeType.SCROLL_SCROLL_DIRECTION, vertical ? ArkUI_ScrollDirection.VERTICAL : ArkUI_ScrollDirection.HORIZONTAL);
		ns_widget_set_param(this._widget, NSParam.ORIENTATION, vertical ? 1 : 0);
	}

	public _onOrientationChanged() {
		if (this._widget) {
			this._syncOrientation();
			this.requestLayout();
		}
	}
}

ScrollView.prototype._layoutKind = NSLayoutKind.SCROLL;

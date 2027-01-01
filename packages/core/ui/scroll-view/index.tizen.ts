export * from './scroll-view-common';

import { ScrollEventData } from '.';
import { ScrollViewBase, isScrollEnabledProperty } from './scroll-view-common';
import { View } from '../core/view';
import { layout } from '../../utils';

const NUI = Tizen.NUI;
const DURATION = 200;
// what stays visible past the focused view, so the next one shows
const FOCUS_MARGIN = 48;

/** Clips its content and moves it to where the remote's focus is. */
export class ScrollView extends ScrollViewBase {
	private _offset = 0;
	private _contentLength = 0;
	private _length = 0;
	private _animation: any = null;

	createNativeView() {
		const view = new NUI.BaseComponents.View();
		view.ClippingMode = NUI.ClippingModeType.ClipToBoundingBox;
		return view;
	}

	disposeNativeView(): void {
		this._animation?.Stop();
		this._animation = null;
		super.disposeNativeView();
	}

	private get _vertical(): boolean {
		return this.orientation !== 'horizontal';
	}

	get horizontalOffset(): number {
		return this._vertical ? 0 : layout.toDeviceIndependentPixels(this._offset);
	}

	get verticalOffset(): number {
		return this._vertical ? layout.toDeviceIndependentPixels(this._offset) : 0;
	}

	private get _scrollable(): number {
		return Math.max(0, this._contentLength - this._length);
	}

	get scrollableWidth(): number {
		return this._vertical ? 0 : layout.toDeviceIndependentPixels(this._scrollable);
	}

	get scrollableHeight(): number {
		return this._vertical ? layout.toDeviceIndependentPixels(this._scrollable) : 0;
	}

	public scrollToVerticalOffset(value: number, animated: boolean) {
		if (this._vertical) {
			this._scrollTo(layout.toDevicePixels(value), animated);
		}
	}

	public scrollToHorizontalOffset(value: number, animated: boolean) {
		if (!this._vertical) {
			this._scrollTo(layout.toDevicePixels(value), animated);
		}
	}

	private _scrollTo(offset: number, animated: boolean): void {
		const content = this.layoutView?.nativeViewProtected;
		offset = Math.min(this._scrollable, Math.max(0, offset));
		if (!content || offset === this._offset || !this.isScrollEnabled) {
			return;
		}
		this._offset = offset;
		this._animation?.Stop();
		const property = this._vertical ? 'PositionY' : 'PositionX';
		if (animated) {
			this._animation = new NUI.Animation(DURATION);
			this._animation.AnimateTo(content, property, -offset);
			this._animation.Play();
		} else {
			this._animation = null;
			content[property] = -offset;
		}
		this.notify({ object: this, eventName: ScrollViewBase.scrollEvent, scrollX: this.horizontalOffset, scrollY: this.verticalOffset } as ScrollEventData);
	}

	/** A view inside took the focus. */
	_revealDescendant(view: View): void {
		let start = 0;
		for (let v = view as any; v && v !== this; v = v.parent) {
			const bounds = v === this.layoutView ? null : v._frame;
			start += bounds ? bounds[this._vertical ? 1 : 0] : 0;
		}
		const end = start + (this._vertical ? view.getMeasuredHeight() : view.getMeasuredWidth());
		const margin = layout.toDevicePixels(FOCUS_MARGIN);
		if (start - margin < this._offset) {
			this._scrollTo(start - margin, true);
		} else if (end + margin > this._offset + this._length) {
			this._scrollTo(end + margin - this._length, true);
		}
	}

	public onMeasure(widthMeasureSpec: number, heightMeasureSpec: number): void {
		const unspecified = layout.makeMeasureSpec(0, layout.UNSPECIFIED);
		const child = View.measureChild(this, this.layoutView, this._vertical ? widthMeasureSpec : unspecified, this._vertical ? unspecified : heightMeasureSpec);
		const width = layout.getMeasureSpecSize(widthMeasureSpec);
		const height = layout.getMeasureSpecSize(heightMeasureSpec);
		this._contentLength = this._vertical ? child.measuredHeight : child.measuredWidth;
		this.setMeasuredDimension(View.resolveSizeAndState(Math.max(child.measuredWidth, this.effectiveMinWidth), width, layout.getMeasureSpecMode(widthMeasureSpec), 0), View.resolveSizeAndState(Math.max(child.measuredHeight, this.effectiveMinHeight), height, layout.getMeasureSpecMode(heightMeasureSpec), 0));
	}

	public onLayout(left: number, top: number, right: number, bottom: number): void {
		this._length = this._vertical ? bottom - top : right - left;
		this._offset = Math.min(this._offset, this._scrollable);
		const width = this._vertical ? right - left : Math.max(this._contentLength, right - left);
		const height = this._vertical ? Math.max(this._contentLength, bottom - top) : bottom - top;
		const x = this._vertical ? 0 : -this._offset;
		const y = this._vertical ? -this._offset : 0;
		View.layoutChild(this, this.layoutView, x, y, x + width, y + height);
	}

	public _onOrientationChanged() {
		this._offset = 0;
		this.requestLayout();
	}

	[isScrollEnabledProperty.setNative](_value: boolean) {}
}

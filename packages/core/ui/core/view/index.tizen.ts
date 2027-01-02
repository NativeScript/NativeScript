import type { Point, Position } from './view-interfaces';
import { ViewCommon, isEnabledProperty, originXProperty, originYProperty, isUserInteractionEnabledProperty, testIDProperty } from './view-common';
import { ShowModalOptions, hiddenProperty } from '../view-base';
import { Trace } from '../../../trace';
import { layout } from '../../../utils';
import { Background } from '../../styling/background';
import { gradientLine } from '../../styling/gradient.tizen';
import { Length } from '../../styling/length-shared';
import { LinearGradient } from '../../styling/linear-gradient';
import { Color } from '../../../color';
import { ACCENT } from '../../styling/theme.tizen';
import { visibilityProperty, opacityProperty, rotateProperty, rotateXProperty, rotateYProperty, scaleXProperty, scaleYProperty, translateXProperty, translateYProperty, zIndexProperty, backgroundInternalProperty, directionProperty } from '../../styling/style-properties';
import { CoreTypes } from '../../../core-types';
import { argb, createView, EventKind, NUINode, Op } from '../../../utils/nui.tizen';
import { addRoot, focusedView, focusFirst, focusNear, getWindowSize, removeRoot, setFocusedView } from '../../../application/window-helper.tizen';

export * from './view-common';
export * from './view-helper';
export * from '../properties';

const PFLAG_FORCE_LAYOUT = 1;
const PFLAG_MEASURED_DIMENSION_SET = 1 << 1;
const PFLAG_LAYOUT_REQUIRED = 1 << 2;

const DEFAULT_BORDER_COLOR = new Color('black');
const FOCUS_RING = 3;

const enum PointState {
	Down,
	Up,
	Motion,
	Leave,
	Stationary,
	Interrupted,
}

export class View extends ViewCommon {
	// @ts-ignore
	nativeViewProtected: NUINode;

	_frame: [number, number, number, number] | null = null;
	private _privateFlags: number = PFLAG_LAYOUT_REQUIRED | PFLAG_FORCE_LAYOUT;
	private _isLaidOut = false;
	private _takesFocus = false;
	private _layoutPass: ((width: number, height: number) => void) | null = null;
	private _passScheduled = false;

	/** The `Tizen.NUI.BaseComponents.View`. */
	get nativeView(): any {
		return this.nativeViewProtected?.view;
	}

	set nativeView(value: any) {
		this.setNativeView(value);
	}

	get tizen(): any {
		return this.nativeView;
	}

	public createNativeView(): any {
		return createView();
	}

	/** Lets the remote reach this view: it gets the `focus` visual state and OK key presses. */
	_setFocusable(): void {
		if (!this._takesFocus) {
			this._takesFocus = true;
			this._syncFocusable();
		}
	}

	_isFocusable(): boolean {
		return this._takesFocus && !!this.nativeViewProtected;
	}

	private _syncFocusable(): void {
		const nativeView = this.nativeViewProtected;
		if (!this._takesFocus || !nativeView) {
			return;
		}
		nativeView.call(Op.Focusable, this.isEnabled);
		nativeView.on(EventKind.Focus, () => this._focusChanged(true));
		nativeView.on(EventKind.Blur, () => this._focusChanged(false));
		// a mouse, or a remote with a pointer
		nativeView.on(EventKind.Touch, (state) => this._onPointer(state));
	}

	private _pressed = false;

	private _onPointer(state: PointState): boolean {
		if (state === PointState.Down) {
			this._pressed = true;
			this.focus();
			this._onOkKey(true);
		} else if (state === PointState.Up && this._pressed) {
			this._pressed = false;
			this._onOkKey(false);
		} else if (state === PointState.Leave || state === PointState.Interrupted) {
			this._pressed = false;
			this._removeVisualState('highlighted');
		}
		return true;
	}

	private _hasFocusRing = false;

	/** Shows where the remote is when the app has no `:focus` style for this view. */
	_drawFocus(focused: boolean): void {
		const styled = (this as any)._cssState?._appliedChangeMap?.get(this)?.pseudoClasses?.has('focus');
		if (focused && !styled) {
			this._hasFocusRing = true;
			this.nativeViewProtected.call(Op.Border, layout.toDevicePixels(FOCUS_RING), ACCENT);
		} else if (this._hasFocusRing) {
			this._hasFocusRing = false;
			this._hasBorder = true;
			this._redrawNativeBackground(this.style.backgroundInternal);
		}
	}

	private _focused = false;

	_focusChanged(gained: boolean): void {
		// while a text field is edited, NUI moves the key focus to it and back
		if (!this.nativeViewProtected || this._takesText() || gained === this._focused) {
			return;
		}
		this._focused = gained;
		if (gained) {
			setFocusedView(this);
			this._addVisualState('focus');
			for (let parent = this.parent as any; parent; parent = parent.parent) {
				parent._revealDescendant?.(this);
			}
		} else {
			if (focusedView() === this) {
				setFocusedView(null);
			}
			(this as any).dismissSoftInput?.();
			this._removeVisualState('focus');
		}
		this._drawFocus(gained);
		this.notify({ eventName: gained ? 'focus' : 'blur', object: this });
	}

	/** Called for the remote's OK key while this view is focused. */
	_onOkKey(_down: boolean): void {}

	/** Called for every key while this view or a descendant is focused. Returns whether the key was handled. */
	_onRemoteKey(_key: string, _pressed: boolean): boolean {
		return false;
	}

	/** Whether a text field in this view is being edited and receives the keys. */
	_takesText(): boolean {
		return false;
	}

	get isLayoutRequired(): boolean {
		return (this._privateFlags & PFLAG_LAYOUT_REQUIRED) === PFLAG_LAYOUT_REQUIRED;
	}

	get isLayoutRequested(): boolean {
		return (this._privateFlags & PFLAG_FORCE_LAYOUT) === PFLAG_FORCE_LAYOUT;
	}

	get isLayoutValid(): boolean {
		return !!this.nativeViewProtected && !this.isLayoutRequested;
	}

	public setNativeView(value: any): void {
		// a plugin's own NUI view
		super.setNativeView(value && !(value instanceof NUINode) ? new NUINode(null, value) : value);
		this._syncFocusable();
	}

	disposeNativeView() {
		const nativeView = this.nativeViewProtected;
		if (focusedView() === this) {
			setFocusedView(null);
		}
		super.disposeNativeView();
		nativeView?.dispose();
		this._frame = null;
		this._focused = false;
		this._isLaidOut = false;
	}

	_setLayoutPass(pass: ((width: number, height: number) => void) | null): void {
		this._layoutPass = pass;
		if (pass) {
			this._scheduleLayoutPass();
		}
	}

	private _scheduleLayoutPass(): void {
		if (this._passScheduled) {
			return;
		}
		this._passScheduled = true;
		setTimeout(() => {
			this._passScheduled = false;
			const { width, height } = getWindowSize();
			this._layoutPass?.(width, height);
		}, 0);
	}

	/** Lays out immediately, for callers that need positions right away. */
	_layoutRoot(width: number, height: number): void {
		View.measureChild(null, this, layout.makeMeasureSpec(width, layout.EXACTLY), layout.makeMeasureSpec(height, layout.EXACTLY));
		View.layoutChild(null, this, 0, 0, width, height);
	}

	public requestLayout(): void {
		this._privateFlags |= PFLAG_FORCE_LAYOUT;
		super.requestLayout();
		if (this._layoutPass) {
			this._scheduleLayoutPass();
		}
	}

	public measure(widthMeasureSpec: number, heightMeasureSpec: number): void {
		const measureSpecsChanged = this._setCurrentMeasureSpecs(widthMeasureSpec, heightMeasureSpec);
		if (this.nativeViewProtected && (this.isLayoutRequested || measureSpecsChanged)) {
			this._privateFlags &= ~PFLAG_MEASURED_DIMENSION_SET;
			this.onMeasure(widthMeasureSpec, heightMeasureSpec);
			this._privateFlags |= PFLAG_LAYOUT_REQUIRED;
			if ((this._privateFlags & PFLAG_MEASURED_DIMENSION_SET) !== PFLAG_MEASURED_DIMENSION_SET && Trace.isEnabled()) {
				Trace.write('onMeasure() did not set the measured dimension by calling setMeasuredDimension() ' + this, Trace.categories.Layout, Trace.messageType.error);
			}
		}
	}

	public layout(left: number, top: number, right: number, bottom: number, setFrame = true): void {
		const { boundsChanged } = this._setCurrentLayoutBounds(left, top, right, bottom);
		if (setFrame) {
			this.layoutNativeView(left, top, right, bottom);
		}
		if (boundsChanged || this.isLayoutRequired) {
			this.onLayout(left, top, right, bottom);
			this._privateFlags &= ~PFLAG_LAYOUT_REQUIRED;
		}
		this._privateFlags &= ~PFLAG_FORCE_LAYOUT;
	}

	public setMeasuredDimension(measuredWidth: number, measuredHeight: number): void {
		super.setMeasuredDimension(measuredWidth, measuredHeight);
		this._privateFlags |= PFLAG_MEASURED_DIMENSION_SET;
	}

	public onMeasure(widthMeasureSpec: number, heightMeasureSpec: number): void {
		const width = layout.getMeasureSpecSize(widthMeasureSpec);
		const widthMode = layout.getMeasureSpecMode(widthMeasureSpec);
		const height = layout.getMeasureSpecSize(heightMeasureSpec);
		const heightMode = layout.getMeasureSpecMode(heightMeasureSpec);

		const nativeSize = this.nativeViewProtected ? layout.measureNativeView(this.nativeViewProtected, width, widthMode, height, heightMode) : { width: 0, height: 0 };
		this._setNaturalSize(widthMeasureSpec, heightMeasureSpec, nativeSize.width, nativeSize.height);
	}

	/** Sets the measured size from a natural size in pixels, limited by the parent and the min and max sizes. */
	_setNaturalSize(widthMeasureSpec: number, heightMeasureSpec: number, naturalWidth: number, naturalHeight: number): void {
		const width = layout.getMeasureSpecSize(widthMeasureSpec);
		const widthMode = layout.getMeasureSpecMode(widthMeasureSpec);
		const height = layout.getMeasureSpecSize(heightMeasureSpec);
		const heightMode = layout.getMeasureSpecMode(heightMeasureSpec);
		const measureWidth = Math.min(Math.max(naturalWidth, this.effectiveMinWidth), this.effectiveMaxWidth);
		const measureHeight = Math.min(Math.max(naturalHeight, this.effectiveMinHeight), this.effectiveMaxHeight);
		this.setMeasuredDimension(View.resolveSizeAndState(measureWidth, width, widthMode, 0), View.resolveSizeAndState(measureHeight, height, heightMode, 0));
	}

	public onLayout(left: number, top: number, right: number, bottom: number): void {
		//
	}

	public layoutNativeView(left: number, top: number, right: number, bottom: number): void {
		if (!this.nativeViewProtected) {
			return;
		}
		const frame: [number, number, number, number] = [left, top, right - left, bottom - top];
		const old = this._frame;
		const moved = !old || old[0] !== frame[0] || old[1] !== frame[1];
		const resized = !old || old[2] !== frame[2] || old[3] !== frame[3];
		this._frame = frame;
		const x = left + layout.toDevicePixels(this.translateX || 0);
		const y = top + layout.toDevicePixels(this.translateY || 0);
		if (resized) {
			this.nativeViewProtected.call(Op.Frame, x, y, frame[2], frame[3]);
		} else if (moved) {
			this.nativeViewProtected.call(Op.Position, x, y);
		}
		if (moved || resized || !this._isLaidOut) {
			this._isLaidOut = true;
			this._raiseLayoutChangedEvent();
		}
	}

	_syncPosition(): void {
		if (this._frame) {
			this.nativeViewProtected?.call(Op.Position, this._frame[0] + layout.toDevicePixels(this.translateX || 0), this._frame[1] + layout.toDevicePixels(this.translateY || 0));
		}
	}

	private _syncTransform(): void {
		this.nativeViewProtected.call(Op.Transform, this.scaleX ?? 1, this.scaleY ?? 1, this.rotate || 0, this.rotateX || 0, this.rotateY || 0, this.originX, this.originY);
	}

	public updateNativeTransform() {
		if (this.nativeViewProtected) {
			this._syncPosition();
			this._syncTransform();
		}
	}

	public _getCurrentLayoutBounds(): Position {
		const [left, top, width, height] = this._frame ?? [0, 0, 0, 0];
		return { left, top, right: left + width, bottom: top + height };
	}

	public getLocationInWindow(): Point {
		if (!this._frame) {
			return undefined;
		}
		let x = 0;
		let y = 0;
		for (let view = this as any; view; view = view.parent) {
			const offset = view._contentOffset?.();
			x += (view._frame?.[0] ?? 0) - (view === this || !offset ? 0 : offset.x);
			y += (view._frame?.[1] ?? 0) - (view === this || !offset ? 0 : offset.y);
		}
		return { x: layout.toDeviceIndependentPixels(x), y: layout.toDeviceIndependentPixels(y) };
	}

	public getLocationOnScreen(): Point {
		return this.getLocationInWindow();
	}

	public getLocationRelativeTo(otherView: View): Point {
		const own = this.getLocationInWindow();
		const other = otherView?.getLocationInWindow();
		return own && other ? { x: own.x - other.x, y: own.y - other.y } : undefined;
	}

	public focus(): boolean {
		return this._isFocusable() && !!this.nativeViewProtected.call(Op.Focus);
	}

	public onUnloaded(): void {
		if (focusedView() === this) {
			focusNear(this);
		}
		super.onUnloaded();
	}

	private _focusBeforeModal: ReturnType<typeof focusedView>;

	protected _showNativeModalView(parent: View, options: ShowModalOptions) {
		super._showNativeModalView(parent, options);
		this._focusBeforeModal = focusedView();
		this._setupAsRootView({});
		addRoot(this);
		this.callLoaded();
		focusFirst(this);
		this._raiseShownModallyEvent();
	}

	protected _hideNativeModalView(_parent: View, whenClosedCallback: () => void) {
		removeRoot(this);
		this.callUnloaded();
		this._tearDownUI(true);
		this._focusBeforeModal?.focus();
		this._focusBeforeModal = undefined;
		whenClosedCallback();
	}

	[isEnabledProperty.setNative](value: boolean) {
		this.nativeViewProtected.call(Op.Sensitive, value);
		if (this._takesFocus) {
			this.nativeViewProtected.call(Op.Focusable, value);
		}
	}

	[originXProperty.setNative](_value: number) {
		this._syncTransform();
	}

	[originYProperty.setNative](_value: number) {
		this._syncTransform();
	}

	[testIDProperty.setNative](value: string) {
		this.nativeViewProtected.call(Op.Name, value || '');
	}

	[isUserInteractionEnabledProperty.setNative](value: boolean) {
		this.nativeViewProtected.call(Op.Sensitive, value);
	}

	private _syncVisibility(): void {
		const visible = !this.hidden && this.visibility === CoreTypes.Visibility.visible;
		this.nativeViewProtected.call(Op.Visible, visible);
		for (let view = visible ? null : (focusedView() as any); view; view = view.parent) {
			if (view === this) {
				focusNear(this);
				break;
			}
		}
	}

	[hiddenProperty.setNative](_value: boolean) {
		this._syncVisibility();
	}

	[visibilityProperty.setNative](_value: CoreTypes.VisibilityType) {
		this._syncVisibility();
		this.requestLayout();
	}

	[opacityProperty.setNative](value: number) {
		this.nativeViewProtected.call(Op.Opacity, value);
	}

	[rotateProperty.setNative](_value: number) {
		this._syncTransform();
	}

	[rotateXProperty.setNative](_value: number) {
		this._syncTransform();
	}

	[rotateYProperty.setNative](_value: number) {
		this._syncTransform();
	}

	[scaleXProperty.setNative](_value: number) {
		this._syncTransform();
	}

	[scaleYProperty.setNative](_value: number) {
		this._syncTransform();
	}

	[translateXProperty.setNative](_value: CoreTypes.dip) {
		this._syncPosition();
	}

	[translateYProperty.setNative](_value: CoreTypes.dip) {
		this._syncPosition();
	}

	[zIndexProperty.setNative](_value: number) {
		(this.parent as any)?._syncChildOrder?.();
	}

	[backgroundInternalProperty.setNative](value: Background) {
		this._redrawNativeBackground(value);
	}

	/** The background to draw when the app sets none. */
	_defaultBackground(): { color: number; radius: number } | null {
		return null;
	}

	public initNativeView(): void {
		super.initNativeView();
		if (this._defaultBackground()) {
			this._redrawNativeBackground(this.style.backgroundInternal);
		}
	}

	private _hasBorder = false;
	private _hasRadius = false;

	private _hasShadow = false;

	_redrawNativeBackground(value: Background): void {
		const nativeView = this.nativeViewProtected;
		const background = value instanceof Background ? value : null;
		const fallback = this._defaultBackground();
		const gradient = background?.image instanceof LinearGradient ? background.image : null;
		if (gradient) {
			nativeView.call(Op.Gradient, ...gradientLine(gradient));
		} else {
			nativeView.call(Op.Background, background?.color ? argb(background.color) : (fallback?.color ?? 0));
		}
		let radii = background ? [background.borderTopLeftRadius, background.borderTopRightRadius, background.borderBottomRightRadius, background.borderBottomLeftRadius].map((r) => r || 0) : [0, 0, 0, 0];
		if (fallback && !background?.color && !radii.some((r) => r > 0)) {
			radii = Array(4).fill(layout.toDevicePixels(fallback.radius));
		}
		const hasRadius = radii.some((r) => r > 0);
		if (hasRadius || this._hasRadius) {
			nativeView.call(Op.Radius, ...radii);
			this._hasRadius = hasRadius;
		}
		// NUI draws the same border on every side
		const width = background ? Math.max(background.borderTopWidth || 0, background.borderRightWidth || 0, background.borderBottomWidth || 0, background.borderLeftWidth || 0) : 0;
		if (width > 0 || this._hasBorder) {
			nativeView.call(Op.Border, width, argb(background?.borderTopColor ?? DEFAULT_BORDER_COLOR));
			this._hasBorder = width > 0;
		}
		const shadow = background?.hasBoxShadows?.() ? background.getBoxShadows()[0] : null;
		if (shadow) {
			const px = (length: CoreTypes.LengthType) => Length.toDevicePixels(length, 0);
			nativeView.call(Op.Shadow, px(shadow.offsetX), px(shadow.offsetY), px(shadow.blurRadius), argb(shadow.color));
		} else if (this._hasShadow) {
			nativeView.call(Op.Shadow);
		}
		this._hasShadow = !!shadow;
	}

	[directionProperty.setNative](value: CoreTypes.LayoutDirectionType) {
		this.nativeViewProtected.call(Op.Rtl, value === CoreTypes.LayoutDirection.rtl);
	}
}

export class ContainerView extends View {}

export class CustomLayoutView extends ContainerView {
	public onMeasure(widthMeasureSpec: number, heightMeasureSpec: number): void {
		// subclasses measure their children
	}

	public _addViewToNativeVisualTree(child: View, atIndex: number = Number.MAX_SAFE_INTEGER): boolean {
		super._addViewToNativeVisualTree(child);
		const parent = this.nativeViewProtected;
		const nativeChild = child.nativeViewProtected;
		if (!parent || !nativeChild) {
			return false;
		}
		parent.add(nativeChild);
		this._nativeChildren++;
		if (atIndex < this._nativeChildren - 1 || (child as any).zIndex) {
			this._syncChildOrder();
		}
		return true;
	}

	public _removeViewFromNativeVisualTree(child: View): void {
		if (child.nativeViewProtected) {
			this.nativeViewProtected?.remove(child.nativeViewProtected);
			this._nativeChildren--;
		}
		super._removeViewFromNativeVisualTree(child);
	}

	private _nativeChildren = 0;

	/** NUI draws siblings in the order they have: children by z-index, then document order. */
	_syncChildOrder(): void {
		const children: any[] = [];
		this.eachChildView((child) => {
			if (child.nativeViewProtected) {
				children.push(child);
			}
			return true;
		});
		children.sort((a, b) => (a.zIndex || 0) - (b.zIndex || 0)).forEach((child) => child.nativeViewProtected.call(Op.Raise));
	}
}

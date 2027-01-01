import type { Point, Position } from './view-interfaces';
import { ViewCommon, isEnabledProperty, originXProperty, originYProperty, isUserInteractionEnabledProperty, testIDProperty } from './view-common';
import { ShowModalOptions, hiddenProperty } from '../view-base';
import { Trace } from '../../../trace';
import { layout } from '../../../utils';
import { Background } from '../../styling/background';
import { LinearGradient } from '../../styling/linear-gradient';
import { Color } from '../../../color';
import { visibilityProperty, opacityProperty, rotateProperty, scaleXProperty, scaleYProperty, translateXProperty, translateYProperty, zIndexProperty, backgroundInternalProperty, directionProperty } from '../../styling/style-properties';
import { CoreTypes } from '../../../core-types';
import { createView, nuiColor, weakly } from '../../../utils/nui.tizen';
import { addRoot, focusedView, getWindowSize, removeRoot, setFocusedView } from '../../../application/window-helper.tizen';

const NUI = Tizen.NUI;

export * from './view-common';
export * from './view-helper';
export * from '../properties';

const PFLAG_FORCE_LAYOUT = 1;
const PFLAG_MEASURED_DIMENSION_SET = 1 << 1;
const PFLAG_LAYOUT_REQUIRED = 1 << 2;

const DEFAULT_BORDER_COLOR = new Color('black');

export class View extends ViewCommon {
	// @ts-ignore
	nativeViewProtected: any;

	_frame: [number, number, number, number] | null = null;
	private _privateFlags: number = PFLAG_LAYOUT_REQUIRED | PFLAG_FORCE_LAYOUT;
	private _isLaidOut = false;
	private _takesFocus = false;
	private _layoutPass: ((width: number, height: number) => void) | null = null;
	private _passScheduled = false;

	get tizen(): any {
		return this.nativeViewProtected;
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
		nativeView.Focusable = true;
		nativeView.add_FocusGained(weakly(this as View, (view) => view._focusChanged(true)));
		nativeView.add_FocusLost(weakly(this as View, (view) => view._focusChanged(false)));
	}

	private _focusChanged(gained: boolean): void {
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
			this._removeVisualState('focus');
		}
		this.notify({ eventName: gained ? 'focus' : 'blur', object: this });
	}

	/** OK on the remote, while focused. */
	_onOkKey(_down: boolean): void {}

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
		super.setNativeView(value);
		this._syncFocusable();
	}

	disposeNativeView() {
		const nativeView = this.nativeViewProtected;
		if (focusedView() === this) {
			setFocusedView(null);
		}
		super.disposeNativeView();
		nativeView?.Dispose();
		this._frame = null;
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

	/** Lays out now, for what needs positions before the next turn. */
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
		const measureWidth = Math.min(Math.max(nativeSize.width, this.effectiveMinWidth), this.effectiveMaxWidth);
		const measureHeight = Math.min(Math.max(nativeSize.height, this.effectiveMinHeight), this.effectiveMaxHeight);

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
		if (resized) {
			this.nativeViewProtected.Size = new NUI.Size(frame[2], frame[3]);
			this._syncOrigin();
		}
		if (moved) {
			this._syncPosition();
		}
		if (moved || resized || !this._isLaidOut) {
			this._isLaidOut = true;
			this._raiseLayoutChangedEvent();
		}
	}

	_syncPosition(): void {
		if (this._frame && this.nativeViewProtected) {
			this.nativeViewProtected.Position = new NUI.Position(this._frame[0] + layout.toDevicePixels(this.translateX || 0), this._frame[1] + layout.toDevicePixels(this.translateY || 0));
		}
	}

	private _syncOrigin(): void {
		if (this.originX !== 0.5 || this.originY !== 0.5) {
			this.nativeViewProtected.PivotPoint = new NUI.Position(this.originX, this.originY, 0.5);
		}
	}

	private _syncScale(): void {
		this.nativeViewProtected.Scale = new NUI.Vector3(this.scaleX ?? 1, this.scaleY ?? 1, 1);
	}

	private _syncRotation(): void {
		this.nativeViewProtected.Orientation = new NUI.Rotation(new NUI.Radian(((this.rotate || 0) * Math.PI) / 180), new NUI.Vector3(0, 0, 1));
	}

	public updateNativeTransform() {
		if (this.nativeViewProtected) {
			this._syncPosition();
			this._syncScale();
			this._syncRotation();
		}
	}

	public _getCurrentLayoutBounds(): Position {
		const [left, top, width, height] = this._frame ?? [0, 0, 0, 0];
		return { left, top, right: left + width, bottom: top + height };
	}

	public getLocationInWindow(): Point {
		const position = this.nativeViewProtected?.ScreenPosition;
		return position && { x: layout.toDeviceIndependentPixels(position.X), y: layout.toDeviceIndependentPixels(position.Y) };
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
		return this._isFocusable() && !!NUI.FocusManager.Instance.SetCurrentFocusView(this.nativeViewProtected);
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
		this.nativeViewProtected.Sensitive = value;
		if (this._takesFocus) {
			this.nativeViewProtected.Focusable = value;
		}
	}

	[originXProperty.setNative](_value: number) {
		this.nativeViewProtected.PivotPoint = new NUI.Position(this.originX, this.originY, 0.5);
	}

	[originYProperty.setNative](_value: number) {
		this.nativeViewProtected.PivotPoint = new NUI.Position(this.originX, this.originY, 0.5);
	}

	[testIDProperty.setNative](value: string) {
		this.nativeViewProtected.Name = value || '';
	}

	[isUserInteractionEnabledProperty.setNative](value: boolean) {
		this.nativeViewProtected.Sensitive = value;
	}

	private _syncVisibility(): void {
		if (!this.hidden && this.visibility === CoreTypes.Visibility.visible) {
			this.nativeViewProtected.Show();
		} else {
			this.nativeViewProtected.Hide();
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
		this.nativeViewProtected.Opacity = value;
	}

	[rotateProperty.setNative](_value: number) {
		this._syncRotation();
	}

	[scaleXProperty.setNative](_value: number) {
		this._syncScale();
	}

	[scaleYProperty.setNative](_value: number) {
		this._syncScale();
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

	private _hasBorder = false;
	private _hasRadius = false;

	_redrawNativeBackground(value: Background): void {
		const nativeView = this.nativeViewProtected;
		const background = value instanceof Background ? value : null;
		// NUI has no gradient that CSS angles map to: the first stop stands in for it
		const color = background?.image instanceof LinearGradient ? background.image.colorStops[0]?.color : background?.color;
		nativeView.BackgroundColor = nuiColor(color);
		const radii = background ? [background.borderTopLeftRadius, background.borderTopRightRadius, background.borderBottomRightRadius, background.borderBottomLeftRadius].map((r) => r || 0) : [0, 0, 0, 0];
		const hasRadius = radii.some((r) => r > 0);
		if (hasRadius || this._hasRadius) {
			nativeView.CornerRadius = new NUI.Vector4(radii[0], radii[1], radii[2], radii[3]);
			this._hasRadius = hasRadius;
		}
		// NUI draws the same border on every side
		const width = background ? Math.max(background.borderTopWidth || 0, background.borderRightWidth || 0, background.borderBottomWidth || 0, background.borderLeftWidth || 0) : 0;
		if (width > 0 || this._hasBorder) {
			nativeView.BorderlineWidth = width;
			nativeView.BorderlineOffset = -1;
			nativeView.BorderlineColor = nuiColor(background?.borderTopColor ?? DEFAULT_BORDER_COLOR);
			this._hasBorder = width > 0;
		}
	}

	[directionProperty.setNative](value: CoreTypes.LayoutDirectionType) {
		const direction = NUI.ViewLayoutDirectionType;
		this.nativeViewProtected.LayoutDirection = value === CoreTypes.LayoutDirection.rtl ? direction.RTL : direction.LTR;
	}
}

/** Focuses the first view that takes focus, in document order. */
export function focusFirst(root: any): boolean {
	if (root._isFocusable() && root.isEnabled && root.focus()) {
		return true;
	}
	let found = false;
	const visit = (child: any) => !(found = child.visibility !== 'collapse' && focusFirst(child));
	const page = root.currentPage;
	if (page) {
		visit(page);
	} else {
		root.eachChildView(visit);
	}
	return found;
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
		parent.Add(nativeChild);
		this._nativeChildren++;
		if (atIndex < this._nativeChildren - 1 || (child as any).zIndex) {
			this._syncChildOrder();
		}
		return true;
	}

	public _removeViewFromNativeVisualTree(child: View): void {
		if (child.nativeViewProtected) {
			this.nativeViewProtected?.Remove(child.nativeViewProtected);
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
		children.sort((a, b) => (a.zIndex || 0) - (b.zIndex || 0)).forEach((child) => child.nativeViewProtected.RaiseToTop());
	}
}

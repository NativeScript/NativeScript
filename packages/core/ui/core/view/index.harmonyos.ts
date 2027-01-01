import type { Point, Position } from './view-interfaces';
import { ViewCommon, isEnabledProperty, originXProperty, originYProperty, isUserInteractionEnabledProperty, testIDProperty, statusBarStyleProperty } from './view-common';
import { ShowModalOptions, hiddenProperty } from '../view-base';
import { Trace } from '../../../trace';
import { layout } from '../../../utils';
import { Background, harmonyos as backgrounds } from '../../styling/background.harmonyos';
import { Length } from '../../styling/length-shared';
import {
	visibilityProperty,
	opacityProperty,
	rotateProperty,
	rotateXProperty,
	rotateYProperty,
	perspectiveProperty,
	scaleXProperty,
	scaleYProperty,
	translateXProperty,
	translateYProperty,
	zIndexProperty,
	backgroundInternalProperty,
	directionProperty,
	widthProperty,
	heightProperty,
	maxWidthProperty,
	maxHeightProperty,
	minWidthProperty,
	minHeightProperty,
	marginLeftProperty,
	marginTopProperty,
	marginRightProperty,
	marginBottomProperty,
	paddingLeftProperty,
	paddingTopProperty,
	paddingRightProperty,
	paddingBottomProperty,
	horizontalAlignmentProperty,
	verticalAlignmentProperty,
} from '../../styling/style-properties';
import { CoreTypes } from '../../../core-types';
import { createWidget, destroyWidget, offNodeEvent, onNodeEvent, setTranslation, setValues, takeNode, type ArkUINode, type Widget, type WidgetHost } from '../../../utils/arkui.harmonyos';
import { rotationOf } from './rotation.harmonyos';
import { windowHostOf, type WindowHost } from '../../../application/window-helper.harmonyos';
import { syncSystemBars } from '../../styling/system-bars.harmonyos';
import { accessibilityEnabledProperty, accessibilityHiddenProperty, accessibilityHintProperty, accessibilityIdentifierProperty, accessibilityLabelProperty, accessibilityRoleProperty } from '../../../accessibility/accessibility-properties';
import { AccessibilityRole } from '../../../accessibility/accessibility-common';

export * from './view-common';
export * from './view-helper';
export * from '../properties';

const INT_MAX = 0x7fffffff;

const horizontalAlignments: Record<string, NSAlign> = {
	stretch: NSAlign.STRETCH,
	left: NSAlign.LEFT,
	center: NSAlign.CENTER,
	right: NSAlign.RIGHT,
	start: NSAlign.START,
	end: NSAlign.END,
};

const verticalAlignments: Record<string, NSAlign> = {
	stretch: NSAlign.STRETCH,
	top: NSAlign.TOP,
	middle: NSAlign.CENTER,
	bottom: NSAlign.BOTTOM,
};

const accessibilityRoles: { [role in AccessibilityRole]?: ArkUI_NodeType } = {
	[AccessibilityRole.Button]: ArkUI_NodeType.BUTTON,
	[AccessibilityRole.ImageButton]: ArkUI_NodeType.BUTTON,
	[AccessibilityRole.Image]: ArkUI_NodeType.IMAGE,
	[AccessibilityRole.Checkbox]: ArkUI_NodeType.CHECKBOX,
	[AccessibilityRole.RadioButton]: ArkUI_NodeType.RADIO,
	[AccessibilityRole.Switch]: ArkUI_NodeType.TOGGLE,
	[AccessibilityRole.Search]: ArkUI_NodeType.TEXT_INPUT,
	[AccessibilityRole.ProgressBar]: ArkUI_NodeType.PROGRESS,
	[AccessibilityRole.Adjustable]: ArkUI_NodeType.SLIDER,
	[AccessibilityRole.StaticText]: ArkUI_NodeType.TEXT,
	[AccessibilityRole.Header]: ArkUI_NodeType.TEXT,
};

function setLength(widget: Widget, param: NSLengthParam, value: CoreTypes.PercentLengthType | CoreTypes.LengthType | null | undefined): void {
	if (value === null || value === undefined || value === 'auto') {
		ns_widget_set_length(widget, param, 0, NSLengthUnit.AUTO);
	} else if (typeof value === 'object' && value.unit === '%') {
		ns_widget_set_length(widget, param, value.value, NSLengthUnit.PERCENT);
	} else {
		ns_widget_set_length(widget, param, Length.toDevicePixels(value as CoreTypes.LengthType, 0), NSLengthUnit.PX);
	}
}

// anything else is an override that JavaScript runs
const nativeMeasure = new Set<Function>();
const nativeLayout = new Set<Function>();

export function useNativeLayout(viewClass: { prototype: View }): void {
	nativeMeasure.add(viewClass.prototype.onMeasure);
	nativeLayout.add(viewClass.prototype.onLayout);
}

export class View extends ViewCommon implements WidgetHost {
	static _useNativeLayout(): void {
		useNativeLayout(this);
	}

	// @ts-ignore
	nativeViewProtected: ArkUINode;

	_widget: Widget = null;
	_layoutKind: NSLayoutKind;
	/** Whether the native node is disposed with the view; false for one that a plugin keeps. */
	_ownsNode: boolean;
	_layoutPass: (() => void) | null = null;
	private _backgroundApplied = 0;
	private _backgroundDependsOnSize = false;

	get nativeView(): ArkUINode {
		if (this._widget) {
			ns_widget_expose(this._widget);
		}
		return this.nativeViewProtected;
	}

	set nativeView(value: ArkUINode) {
		this.setNativeView(value);
	}

	get harmonyos(): ArkUINode {
		return this.nativeView;
	}

	get isLayoutRequired(): boolean {
		return this.isLayoutRequested;
	}

	get isLayoutRequested(): boolean {
		return !this._widget || ns_widget_layout_requested(this._widget);
	}

	get isLayoutValid(): boolean {
		return !!this._widget && !ns_widget_layout_requested(this._widget);
	}

	public createNativeView(): any {
		return takeNode(ArkUI_NodeType.STACK);
	}

	public setNativeView(value: any): void {
		if (value !== this.nativeViewProtected) {
			this._releaseWidget();
			if (value) {
				const widget = (this._widget = createWidget(value, this._layoutKind, this, this._ownsNode));
				const measures = !nativeMeasure.has(this.onMeasure);
				const layouts = !nativeLayout.has(this.onLayout);
				if (measures || layouts) {
					ns_widget_set_custom(widget, measures, layouts);
				}
				this._syncLayoutChanged();
				this._syncPointerEvents();
			}
		}
		super.setNativeView(value);
	}

	disposeNativeView() {
		super.disposeNativeView();
		this._releaseWidget();
	}

	private _releaseWidget(): void {
		const widget = this._widget;
		if (widget) {
			this._widget = null;
			this._pointerEvents = false;
			this._backgroundApplied = 0;
			destroyWidget(widget);
		}
	}

	public addEventListener(eventNames: string, callback: (data: any) => void, thisArg?: any, once?: boolean): void {
		super.addEventListener(eventNames, callback, thisArg, once);
		this._listenersChanged(eventNames);
	}

	public removeEventListener(eventNames: string, callback?: (data: any) => void, thisArg?: any): void {
		super.removeEventListener(eventNames, callback, thisArg);
		this._listenersChanged(eventNames);
	}

	private _listenersChanged(eventNames: string): void {
		if (this._widget && typeof eventNames === 'string') {
			if (eventNames.includes(View.layoutChangedEvent)) {
				this._syncLayoutChanged();
			}
			if (eventNames.includes('mouse')) {
				this._syncPointerEvents();
			}
		}
	}

	protected _observesLayout(): boolean {
		return this._backgroundDependsOnSize;
	}

	private _reportsLayout = false;

	protected _syncLayoutChanged(): void {
		const reports = this._observesLayout() || this.hasListeners(View.layoutChangedEvent);
		if (reports || this._reportsLayout) {
			ns_widget_notify_layout(this._widget, reports);
		}
		this._reportsLayout = reports;
	}

	_onWidgetLayoutChanged(): void {
		if (this._backgroundDependsOnSize) {
			this._redrawNativeBackground(this.style.backgroundInternal);
		}
		this._raiseLayoutChangedEvent();
	}

	private _pointerEvents = false;

	private _syncPointerEvents(): void {
		const wanted = ['mouseEnter', 'mouseLeave', 'mouseMove'].some((name) => this.hasListeners(name));
		if (wanted === this._pointerEvents) {
			return;
		}
		this._pointerEvents = wanted;
		if (!wanted) {
			offNodeEvent(this._widget, ArkUI_NodeEventType.ON_HOVER);
			offNodeEvent(this._widget, ArkUI_NodeEventType.ON_MOUSE);
			this._removeVisualState('hover');
			return;
		}
		onNodeEvent(this._widget, ArkUI_NodeEventType.ON_HOVER, (event) => {
			const entered = ns_event_int(event, 0) !== 0;
			if (entered) {
				this._addVisualState('hover');
			} else {
				this._removeVisualState('hover');
			}
			this.notify({ eventName: entered ? 'mouseEnter' : 'mouseLeave', object: this });
		});
		onNodeEvent(this._widget, ArkUI_NodeEventType.ON_MOUSE, (event) => {
			const input = OH_ArkUI_NodeEvent_GetInputEvent(event);
			const x = layout.toDeviceIndependentPixels(OH_ArkUI_PointerEvent_GetX(input));
			const y = layout.toDeviceIndependentPixels(OH_ArkUI_PointerEvent_GetY(input));
			this.notify({ eventName: 'mouseMove', object: this, getX: () => x, getY: () => y } as any);
		});
	}

	public requestLayout(): void {
		if (this._widget) {
			ns_widget_request_layout(this._widget);
		} else {
			super.requestLayout();
		}
	}

	_onLayoutRequested(): void {
		this._layoutPass?.();
	}

	_setLayoutPass(pass: (() => void) | null): void {
		this._layoutPass = pass;
		if (this._widget) {
			ns_widget_set_root(this._widget, !!pass);
			if (pass) {
				ns_widget_request_layout(this._widget);
			}
		}
	}

	public measure(widthMeasureSpec: number, heightMeasureSpec: number): void {
		this._setCurrentMeasureSpecs(widthMeasureSpec, heightMeasureSpec);
		if (this._widget) {
			ns_widget_measure(this._widget, widthMeasureSpec, heightMeasureSpec);
		}
	}

	public layout(left: number, top: number, right: number, bottom: number, setFrame = true): void {
		if (this._widget) {
			ns_widget_layout(this._widget, left, top, right, bottom);
		}
	}

	_measureWidget(widthMeasureSpec: number, heightMeasureSpec: number): void {
		this._setCurrentMeasureSpecs(widthMeasureSpec, heightMeasureSpec);
		this.onMeasure(widthMeasureSpec, heightMeasureSpec);
	}

	_layoutWidget(left: number, top: number, right: number, bottom: number): void {
		this.onLayout(left, top, right, bottom);
	}

	public onMeasure(widthMeasureSpec: number, heightMeasureSpec: number): void {
		if (this._widget) {
			ns_widget_on_measure(this._widget, widthMeasureSpec, heightMeasureSpec);
		}
	}

	public onLayout(left: number, top: number, right: number, bottom: number): void {
		if (this._widget) {
			ns_widget_on_layout(this._widget, left, top, right, bottom);
		}
	}

	public layoutNativeView(_left: number, _top: number, _right: number, _bottom: number): void {
		//
	}

	public setMeasuredDimension(measuredWidth: number, measuredHeight: number): void {
		super.setMeasuredDimension(measuredWidth, measuredHeight);
		if (this._widget) {
			ns_widget_set_measured(this._widget, measuredWidth, measuredHeight);
		}
	}

	public getMeasuredWidth(): number {
		return this._widget ? ns_widget_measured_width(this._widget) & layout.MEASURED_SIZE_MASK : 0;
	}

	public getMeasuredHeight(): number {
		return this._widget ? ns_widget_measured_height(this._widget) & layout.MEASURED_SIZE_MASK : 0;
	}

	public getMeasuredState(): number {
		if (!this._widget) {
			return 0;
		}
		const stateMask = layout.MEASURED_STATE_MASK;
		return (ns_widget_measured_width(this._widget) & stateMask) | ((ns_widget_measured_height(this._widget) >> layout.MEASURED_HEIGHT_STATE_SHIFT) & (stateMask >> layout.MEASURED_HEIGHT_STATE_SHIFT));
	}

	public _getCurrentLayoutBounds(): Position {
		const widget = this._widget;
		return widget ? { left: ns_widget_left(widget), top: ns_widget_top(widget), right: ns_widget_right(widget), bottom: ns_widget_bottom(widget) } : { left: 0, top: 0, right: 0, bottom: 0 };
	}

	private _position(read: (node: any, offset: any) => number): Point | undefined {
		if (!this.nativeViewProtected) {
			return undefined;
		}
		const offset = new ArkUI_IntOffset();
		if (read(this.nativeViewProtected, offset) !== 0) {
			return undefined;
		}
		return { x: layout.toDeviceIndependentPixels(offset.x), y: layout.toDeviceIndependentPixels(offset.y) };
	}

	public getLocationInWindow(): Point {
		return this._position(OH_ArkUI_NodeUtils_GetPositionWithTranslateInWindow);
	}

	public getLocationOnScreen(): Point {
		return this._position(OH_ArkUI_NodeUtils_GetPositionWithTranslateInScreen);
	}

	public getLocationRelativeTo(otherView: View): Point {
		const own = this.getLocationInWindow();
		const other = otherView?.getLocationInWindow();
		return own && other ? { x: own.x - other.x, y: own.y - other.y } : undefined;
	}

	public focus(): boolean {
		return !!this._widget && ns_widget_set_int(this._widget, ArkUI_NodeAttributeType.FOCUS_STATUS, 1) === 0;
	}

	_windowHost: WindowHost | null = null;
	private _modalPresentation: ReturnType<WindowHost['showModal']> | null = null;
	private _modalAnimated = true;

	protected _showNativeModalView(parent: View, options: ShowModalOptions) {
		super._showNativeModalView(parent, options);
		this._setupAsRootView({});
		this._modalAnimated = options.animated !== false;
		this._modalPresentation = windowHostOf(parent).showModal(this, options);
		this.callLoaded();
		this._raiseShownModallyEvent();
	}

	protected _hideNativeModalView(_parent: View, whenClosedCallback: () => void) {
		const presentation = this._modalPresentation;
		this._modalPresentation = null;
		const closed = () => {
			this.callUnloaded();
			this._tearDownUI(true);
			whenClosedCallback();
		};
		if (presentation) {
			presentation.close(this._modalAnimated, closed);
		} else {
			closed();
		}
	}

	_syncEnabled(): void {
		// a container's children stop reacting with it
		const interactive = this.isUserInteractionEnabled !== false;
		ns_widget_set_int(this._widget, ArkUI_NodeAttributeType.ENABLED, this.isEnabled && (interactive || !this._layoutKind) ? 1 : 0);
		if (!this._layoutKind) {
			ns_widget_set_int(this._widget, ArkUI_NodeAttributeType.HIT_TEST_BEHAVIOR, interactive ? ArkUI_HitTestMode.DEFAULT : ArkUI_HitTestMode.NONE);
		}
	}

	[isEnabledProperty.setNative](_value: boolean) {
		this._syncEnabled();
	}

	[isUserInteractionEnabledProperty.setNative](_value: boolean) {
		this._syncEnabled();
	}

	[testIDProperty.setNative](value: string) {
		ns_widget_set_string(this._widget, ArkUI_NodeAttributeType.ID, value ?? '');
	}

	private _syncVisibility(): void {
		const { visibility } = this.style;
		const value = visibility === CoreTypes.Visibility.collapse || visibility === CoreTypes.Visibility.collapsed ? ArkUI_Visibility.NONE : visibility === CoreTypes.Visibility.hidden || this.hidden ? ArkUI_Visibility.HIDDEN : ArkUI_Visibility.VISIBLE;
		ns_widget_set_int(this._widget, ArkUI_NodeAttributeType.VISIBILITY, value);
		ns_widget_set_param(this._widget, NSParam.COLLAPSED, value === ArkUI_Visibility.NONE ? 1 : 0);
	}

	[hiddenProperty.setNative](_value: boolean) {
		this._syncVisibility();
	}

	[visibilityProperty.setNative](_value: CoreTypes.VisibilityType) {
		this._syncVisibility();
	}

	[opacityProperty.setNative](value: number) {
		ns_widget_set_float(this._widget, ArkUI_NodeAttributeType.OPACITY, value);
	}

	[originXProperty.setNative](_value: number) {
		this._syncOrigin();
	}

	[originYProperty.setNative](_value: number) {
		this._syncOrigin();
	}

	private _syncOrigin(): void {
		setValues(this._widget, ArkUI_NodeAttributeType.TRANSFORM_CENTER, [0, 0, 0, this.originX, this.originY]);
	}

	_syncRotation(): void {
		const { x, y, z, angle } = rotationOf(this.rotateX || 0, this.rotateY || 0, this.rotate || 0);
		setValues(this._widget, ArkUI_NodeAttributeType.ROTATE, [x, y, z, angle, this.rotateX || this.rotateY ? layout.toDeviceIndependentPixels(this.perspective || 0) : 0]);
	}

	[rotateProperty.setNative](_value: number) {
		this._syncRotation();
	}

	[rotateXProperty.setNative](_value: number) {
		this._syncRotation();
	}

	[rotateYProperty.setNative](_value: number) {
		this._syncRotation();
	}

	[perspectiveProperty.setNative](_value: number) {
		this._syncRotation();
	}

	_syncScale(): void {
		ns_widget_set_floats2(this._widget, ArkUI_NodeAttributeType.SCALE, this.scaleX, this.scaleY);
	}

	[scaleXProperty.setNative](_value: number) {
		this._syncScale();
	}

	[scaleYProperty.setNative](_value: number) {
		this._syncScale();
	}

	_syncTranslation(): void {
		setTranslation(this._widget, layout.toDevicePixels(this.translateX), layout.toDevicePixels(this.translateY));
	}

	[translateXProperty.setNative](_value: CoreTypes.dip) {
		this._syncTranslation();
	}

	[translateYProperty.setNative](_value: CoreTypes.dip) {
		this._syncTranslation();
	}

	public updateNativeTransform() {
		this._syncTranslation();
		this._syncScale();
		this._syncRotation();
	}

	[zIndexProperty.setNative](value: number) {
		ns_widget_set_int(this._widget, ArkUI_NodeAttributeType.Z_INDEX, value || 0);
	}

	updateStatusBarStyle(_value: 'dark' | 'light'): void {
		syncSystemBars();
	}

	[statusBarStyleProperty.setNative](_value: 'dark' | 'light') {
		syncSystemBars();
	}

	[backgroundInternalProperty.setNative](value: Background) {
		this._redrawNativeBackground(value);
	}

	_redrawNativeBackground(value: Background): void {
		const background = value instanceof Background ? value : null;
		this._backgroundApplied = backgrounds.apply(this, this._widget, background, this._backgroundApplied);
		const dependsOnSize = backgrounds.dependsOnSize(background);
		if (dependsOnSize !== this._backgroundDependsOnSize) {
			this._backgroundDependsOnSize = dependsOnSize;
			this._syncLayoutChanged();
		}
	}

	[directionProperty.setNative](value: CoreTypes.LayoutDirectionType) {
		const rtl = value === CoreTypes.LayoutDirection.rtl;
		ns_widget_set_int(this._widget, ArkUI_NodeAttributeType.DIRECTION, rtl ? ArkUI_Direction.RTL : ArkUI_Direction.LTR);
		ns_widget_set_param(this._widget, NSParam.RTL, rtl ? 1 : 0);
	}

	[widthProperty.setNative](value: CoreTypes.PercentLengthType) {
		setLength(this._widget, NSLengthParam.WIDTH, value);
	}

	[heightProperty.setNative](value: CoreTypes.PercentLengthType) {
		setLength(this._widget, NSLengthParam.HEIGHT, value);
	}

	[maxWidthProperty.setNative](value: CoreTypes.PercentLengthType) {
		setLength(this._widget, NSLengthParam.MAX_WIDTH, value);
	}

	[maxHeightProperty.setNative](value: CoreTypes.PercentLengthType) {
		setLength(this._widget, NSLengthParam.MAX_HEIGHT, value);
	}

	[minWidthProperty.setNative](value: CoreTypes.LengthType) {
		ns_widget_set_param(this._widget, NSParam.MIN_WIDTH, Length.toDevicePixels(value, 0));
	}

	[minHeightProperty.setNative](value: CoreTypes.LengthType) {
		ns_widget_set_param(this._widget, NSParam.MIN_HEIGHT, Length.toDevicePixels(value, 0));
	}

	[marginLeftProperty.setNative](value: CoreTypes.PercentLengthType) {
		setLength(this._widget, NSLengthParam.MARGIN_LEFT, value);
	}

	[marginTopProperty.setNative](value: CoreTypes.PercentLengthType) {
		setLength(this._widget, NSLengthParam.MARGIN_TOP, value);
	}

	[marginRightProperty.setNative](value: CoreTypes.PercentLengthType) {
		setLength(this._widget, NSLengthParam.MARGIN_RIGHT, value);
	}

	[marginBottomProperty.setNative](value: CoreTypes.PercentLengthType) {
		setLength(this._widget, NSLengthParam.MARGIN_BOTTOM, value);
	}

	/** A padding the style doesn't set is ArkUI's own. */
	private _setPadding(param: NSParam, effective: number | null | undefined): void {
		ns_widget_set_param(this._widget, param, effective ?? NaN);
	}

	[paddingLeftProperty.setNative](_value: CoreTypes.LengthType) {
		this._setPadding(NSParam.PADDING_LEFT, this.effectivePaddingLeft);
	}

	[paddingTopProperty.setNative](_value: CoreTypes.LengthType) {
		this._setPadding(NSParam.PADDING_TOP, this.effectivePaddingTop);
	}

	[paddingRightProperty.setNative](_value: CoreTypes.LengthType) {
		this._setPadding(NSParam.PADDING_RIGHT, this.effectivePaddingRight);
	}

	[paddingBottomProperty.setNative](_value: CoreTypes.LengthType) {
		this._setPadding(NSParam.PADDING_BOTTOM, this.effectivePaddingBottom);
	}

	[horizontalAlignmentProperty.setNative](value: CoreTypes.HorizontalAlignmentType) {
		ns_widget_set_param(this._widget, NSParam.HORIZONTAL_ALIGNMENT, horizontalAlignments[value] ?? NSAlign.STRETCH);
	}

	[verticalAlignmentProperty.setNative](value: CoreTypes.VerticalAlignmentType) {
		ns_widget_set_param(this._widget, NSParam.VERTICAL_ALIGNMENT, verticalAlignments[value] ?? NSAlign.STRETCH);
	}

	private _setAccessibilityText(attribute: ArkUI_NodeAttributeType, value: string): void {
		if (value) {
			ns_widget_set_string(this._widget, attribute, value);
		} else {
			ns_widget_reset(this._widget, attribute);
		}
	}

	private _syncAccessibilityMode(): void {
		const mode = this.accessibilityHidden ? ArkUI_AccessibilityMode.DISABLED_FOR_DESCENDANTS : this.accessible ? ArkUI_AccessibilityMode.ENABLED : ArkUI_AccessibilityMode.AUTO;
		ns_widget_set_int(this._widget, ArkUI_NodeAttributeType.ACCESSIBILITY_MODE, mode);
		if (this._layoutKind) {
			ns_widget_set_int(this._widget, ArkUI_NodeAttributeType.ACCESSIBILITY_GROUP, this.accessible ? 1 : 0);
		}
	}

	[accessibilityEnabledProperty.setNative](_value: boolean) {
		this._syncAccessibilityMode();
	}

	[accessibilityHiddenProperty.setNative](_value: boolean) {
		this._syncAccessibilityMode();
	}

	[accessibilityIdentifierProperty.setNative](value: string) {
		ns_widget_set_string(this._widget, ArkUI_NodeAttributeType.ID, value ?? '');
	}

	[accessibilityLabelProperty.setNative](value: string) {
		this._setAccessibilityText(ArkUI_NodeAttributeType.ACCESSIBILITY_TEXT, value);
	}

	[accessibilityHintProperty.setNative](value: string) {
		this._setAccessibilityText(ArkUI_NodeAttributeType.ACCESSIBILITY_DESCRIPTION, value);
	}

	[accessibilityRoleProperty.setNative](value: AccessibilityRole) {
		const role = accessibilityRoles[value];
		if (role === undefined) {
			ns_widget_reset(this._widget, ArkUI_NodeAttributeType.ACCESSIBILITY_ROLE);
		} else {
			ns_widget_set_int(this._widget, ArkUI_NodeAttributeType.ACCESSIBILITY_ROLE, role);
		}
	}
}

View.prototype._layoutKind = NSLayoutKind.NONE;
View.prototype._ownsNode = true;
useNativeLayout(View);

export class ContainerView extends View {}

export class CustomLayoutView extends ContainerView {
	public _addViewToNativeVisualTree(child: View, atIndex: number = INT_MAX): boolean {
		super._addViewToNativeVisualTree(child);
		if (!this._widget || !child._widget) {
			return false;
		}
		ns_widget_insert(this._widget, child._widget, Math.min(atIndex, INT_MAX));
		return true;
	}

	public _removeViewFromNativeVisualTree(child: View): void {
		if (this._widget && child._widget) {
			ns_widget_remove(this._widget, child._widget);
		}
		super._removeViewFromNativeVisualTree(child);
	}
}

CustomLayoutView.prototype._layoutKind = NSLayoutKind.CONTENT;

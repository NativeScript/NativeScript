export * from './gestures-common';
export * from './gestures-types';
export * from './touch-manager';

import { GesturesObserverBase, GestureTypes, GestureStateTypes, SwipeDirection, TouchAction, toString } from './gestures-common';
import type { GestureEventData, Pointer } from './gestures-types';
import type { View } from '../core/view';
import type { EventData } from '../../data/observable';
import { layout } from '../../utils/layout-helper';
import { nativeApi, offNodeEvent, onNodeEvent } from '../../utils/arkui.harmonyos';

export function observe(target: View, type: GestureTypes, callback: (args: GestureEventData) => void, context?: any): GesturesObserver {
	const observer = new GesturesObserver(target, callback, context);
	observer.observe(type);
	return observer;
}

export function isHovered(view: View): boolean {
	return !!view?.cssPseudoClasses?.has('hover');
}

const TAP_SLOP = 10;
const PAN_DISTANCE = 5;
const PINCH_DISTANCE = 5;
const ROTATION_ANGLE = 1;
const SWIPE_SPEED = 100;
const LONG_PRESS_MS = 500;

const states = {
	[ArkUI_GestureEventActionType.ACCEPT]: GestureStateTypes.began,
	[ArkUI_GestureEventActionType.UPDATE]: GestureStateTypes.changed,
	[ArkUI_GestureEventActionType.END]: GestureStateTypes.ended,
	[ArkUI_GestureEventActionType.CANCEL]: GestureStateTypes.cancelled,
};

const dip = layout.toDeviceIndependentPixels;

type Recognizer = any;
type Handler = (event: any, state: GestureStateTypes) => void;

const api = () => (gestures ??= nativeApi(ArkUI_NativeAPIVariantKind.NATIVE_GESTURE, 'ArkUI_NativeGestureAPI_1', ArkUI_NativeGestureAPI_1));
let gestures: ArkUI_NativeGestureAPI_1;

const handlers = new Map<number, Handler>();
let nextHandler = 1;

const onGesture = (event: any, data: interop.Pointer) => {
	handlers.get(data.toNumber())?.(event, states[OH_ArkUI_GestureEvent_GetActionType(event)]);
};

function listen(recognizer: Recognizer, actions: number, handler: Handler): () => void {
	const id = nextHandler++;
	handlers.set(id, handler);
	api().setGestureEventTarget(recognizer, actions, new interop.Pointer(id) as any, onGesture as any);
	return () => handlers.delete(id);
}

function pointers(input: any): Pointer[] {
	return Array.from({ length: OH_ArkUI_PointerEvent_GetPointerCount(input) }, (_, i) => {
		const x = OH_ArkUI_PointerEvent_GetXByIndex(input, i);
		const y = OH_ArkUI_PointerEvent_GetYByIndex(input, i);
		return { android: undefined, ios: undefined, getX: () => dip(x), getY: () => dip(y), getXPixels: () => x, getXDIP: () => dip(x), getYPixels: () => y, getYDIP: () => dip(y) };
	});
}

const location = (all: Pointer[]) => ({ getPointerCount: () => all.length, getX: () => all[0]?.getX() ?? 0, getY: () => all[0]?.getY() ?? 0 });
const locationOf = (event: any) => location(pointers(OH_ArkUI_GestureEvent_GetRawInputEvent(event)));

const lastLongPress = new WeakMap<View, number>();

/** Taps of a view share a recognizer: with a double tap to wait for, a tap is a single one. */
class Taps {
	private static _all = new WeakMap<View, Taps>();

	static of(view: View): Taps {
		if (!this._all.has(view)) {
			this._all.set(view, new Taps(view));
		}
		return this._all.get(view);
	}

	private _observers: Record<number, Set<GesturesObserver>> = { [GestureTypes.tap]: new Set(), [GestureTypes.doubleTap]: new Set() };
	private _dispose: (() => void) | null = null;

	constructor(private _view: View) {}

	add(observer: GesturesObserver): void {
		this._observers[observer.type].add(observer);
		this._update();
	}

	remove(observer: GesturesObserver): void {
		if (this._observers[observer.type].delete(observer)) {
			this._update();
		}
	}

	private _update(): void {
		this._dispose?.();
		this._dispose = null;
		const types = [GestureTypes.doubleTap, GestureTypes.tap].filter((type) => this._observers[type].size);
		const node = this._view.nativeView;
		if (!types.length || !node) {
			return;
		}
		const group = types.length > 1 ? api().createGroupGesture(ArkUI_GroupGestureMode.EXCLUSIVE_GROUP) : null;
		const disposers = types.map((type) => {
			const recognizer = api().createTapGestureWithDistanceThreshold(type === GestureTypes.tap ? 1 : 2, 1, TAP_SLOP);
			const stop = listen(recognizer, ArkUI_GestureEventActionType.ACCEPT, (event) => {
				if (type === GestureTypes.tap && lastLongPress.get(this._view) > Date.now() - LONG_PRESS_MS) {
					return;
				}
				const data = locationOf(event);
				[...this._observers[type]].forEach((observer) => observer._emit(data));
			});
			if (group) {
				api().addChildGesture(group, recognizer);
			}
			return { recognizer, stop };
		});
		const root = group ?? disposers[0].recognizer;
		api().addGestureToNode(node, root, 0 as ArkUI_GesturePriority, ArkUI_GestureMask.NORMAL_GESTURE_MASK);
		this._dispose = () => {
			disposers.forEach(({ stop }) => stop());
			api().removeGestureFromNode(node, root);
			if (group) {
				disposers.forEach(({ recognizer }) => {
					api().removeChildGesture(group, recognizer);
					api().dispose(recognizer);
				});
			}
			api().dispose(root);
		};
	}
}

export class GesturesObserver extends GesturesObserverBase {
	private _stop: (() => void) | null = null;
	private _onTargetLoaded: (data: EventData) => void;
	private _onTargetUnloaded: (data: EventData) => void;

	public androidOnTouchEvent(_motionEvent: any): void {}

	public observe(type: GestureTypes) {
		this.type = type;
		if (!this.target) {
			return;
		}
		this._onTargetLoaded = () => this._attach(type);
		this._onTargetUnloaded = () => this._detach();
		this.target.on('loaded', this._onTargetLoaded);
		this.target.on('unloaded', this._onTargetUnloaded);
		if (this.target.isLoaded) {
			this._attach(type);
		}
	}

	public disconnect() {
		this._detach();
		if (this.target) {
			this.target.off('loaded', this._onTargetLoaded);
			this.target.off('unloaded', this._onTargetUnloaded);
		}
		super.disconnect();
	}

	_emit(data: Record<string, any>) {
		const target = this.target;
		if (!target || !this.callback) {
			return;
		}
		const args = { type: this.type, view: target, object: target, eventName: toString(this.type), ios: undefined, android: undefined, ...data } as GestureEventData;
		this.callback.call(this.context, args);
	}

	private _attach(type: GestureTypes) {
		this._detach();
		const target = this.target;
		const node = target?.nativeView;
		if (!node) {
			return;
		}
		if (type === GestureTypes.tap || type === GestureTypes.doubleTap) {
			const taps = Taps.of(target);
			taps.add(this);
			this._stop = () => taps.remove(this);
			return;
		}
		if (type === GestureTypes.touch) {
			this._observeTouch((target as any)._widget);
			return;
		}

		const press = ArkUI_GestureEventActionType.ACCEPT | ArkUI_GestureEventActionType.END | ArkUI_GestureEventActionType.CANCEL;
		const continuous = press | ArkUI_GestureEventActionType.UPDATE;
		const direction = ArkUI_GestureDirection.ALL;
		let recognizer: Recognizer;
		let stop: () => void;
		switch (type) {
			case GestureTypes.longPress:
				recognizer = api().createLongPressGesture(1, false, LONG_PRESS_MS);
				stop = listen(recognizer, press, (event, state) => {
					lastLongPress.set(target, Date.now());
					this._emit({ state, ...locationOf(event) });
				});
				break;
			case GestureTypes.pan: {
				recognizer = api().createPanGesture(1, direction, PAN_DISTANCE);
				let start = { x: 0, y: 0 };
				stop = listen(recognizer, continuous, (event, state) => {
					const deltaX = dip(OH_ArkUI_PanGesture_GetOffsetX(event));
					const deltaY = dip(OH_ArkUI_PanGesture_GetOffsetY(event));
					if (state === GestureStateTypes.began) {
						const at = locationOf(event);
						start = { x: at.getX() - deltaX, y: at.getY() - deltaY };
					}
					this._emit({ state, startX: start.x, startY: start.y, deltaX, deltaY });
				});
				break;
			}
			case GestureTypes.swipe:
				recognizer = api().createSwipeGesture(1, direction, SWIPE_SPEED);
				stop = listen(recognizer, ArkUI_GestureEventActionType.ACCEPT, (event) => {
					const angle = OH_ArkUI_SwipeGesture_GetAngle(event);
					const swiped = Math.abs(angle) <= 45 ? SwipeDirection.right : Math.abs(angle) >= 135 ? SwipeDirection.left : angle > 0 ? SwipeDirection.down : SwipeDirection.up;
					this._emit({ direction: swiped });
				});
				break;
			case GestureTypes.pinch:
				recognizer = api().createPinchGesture(2, layout.toDevicePixels(PINCH_DISTANCE));
				stop = listen(recognizer, continuous, (event, state) => {
					const x = dip(OH_ArkUI_PinchGesture_GetCenterX(event));
					const y = dip(OH_ArkUI_PinchGesture_GetCenterY(event));
					this._emit({ state, scale: OH_ArkUI_PinchGesture_GetScale(event), getFocusX: () => x, getFocusY: () => y });
				});
				break;
			case GestureTypes.rotation:
				recognizer = api().createRotationGesture(2, ROTATION_ANGLE);
				stop = listen(recognizer, continuous, (event, state) => this._emit({ state, rotation: OH_ArkUI_RotationGesture_GetAngle(event) }));
				break;
			default:
				return;
		}
		api().addGestureToNode(node, recognizer, ArkUI_GesturePriority.PARALLEL, ArkUI_GestureMask.NORMAL_GESTURE_MASK);
		this._stop = () => {
			stop();
			api().removeGestureFromNode(node, recognizer);
			api().dispose(recognizer);
		};
	}

	private _observeTouch(widget: any): void {
		const actions: Record<number, TouchAction> = {
			[UI_TOUCH_EVENT_ACTION_DOWN]: TouchAction.down,
			[UI_TOUCH_EVENT_ACTION_MOVE]: TouchAction.move,
			[UI_TOUCH_EVENT_ACTION_UP]: TouchAction.up,
			[UI_TOUCH_EVENT_ACTION_CANCEL]: TouchAction.cancel,
		};
		const onTouch = (event: any) => {
			const input = OH_ArkUI_NodeEvent_GetInputEvent(event);
			const all = pointers(input);
			this._emit({ action: actions[OH_ArkUI_UIInputEvent_GetAction(input)], ...location(all), getActivePointers: () => all.slice(0, 1), getAllPointers: () => all });
		};
		onNodeEvent(widget, ArkUI_NodeEventType.TOUCH_EVENT, onTouch);
		this._stop = () => offNodeEvent(widget, ArkUI_NodeEventType.TOUCH_EVENT, onTouch);
	}

	private _detach() {
		this._stop?.();
		this._stop = null;
	}
}

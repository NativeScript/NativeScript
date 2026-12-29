import type { Color } from '../color';
import { CubicBezierAnimationCurve } from '../core-types/animation-types';
import { CORE_ANIMATION_DEFAULTS } from './animation-helpers';

export type ArkUINode = any;
export type Widget = any;

type NodeEventHandler = (event: any) => void;

export interface WidgetHost {
	_measureWidget?(widthMeasureSpec: number, heightMeasureSpec: number): void;
	_layoutWidget?(left: number, top: number, right: number, bottom: number): void;
	_onWidgetLayoutChanged?(): void;
	_onLayoutRequested?(): void;
}

interface Entry {
	host: WeakRef<WidgetHost> | null;
	events: Map<number, Set<NodeEventHandler>>;
}

const entries = new Map<number, Entry>();
let nextId = 1;
let initialized = false;
let callbacks: Record<string, Function>;

const hostOf = (id: number) => entries.get(id)?.host?.deref();

export function ensureWidgets(): void {
	if (initialized) {
		return;
	}
	initialized = true;
	callbacks = {
		measure: (id: number, width: number, height: number) => hostOf(id)?._measureWidget?.(width, height),
		layout: (id: number, left: number, top: number, right: number, bottom: number) => hostOf(id)?._layoutWidget?.(left, top, right, bottom),
		layoutChanged: (id: number) => hostOf(id)?._onWidgetLayoutChanged?.(),
		layoutRequested: (id: number) => hostOf(id)?._onLayoutRequested?.(),
		event: (id: number, type: number, event: any) =>
			entries
				.get(id)
				?.events.get(type)
				?.forEach((handler) => handler(event)),
	};
	ns_widgets_init(new NSWidgetCallbacks(callbacks as any) as any);
}

export function createNode(type: ArkUI_NodeType): ArkUINode {
	ensureWidgets();
	return ns_node_create(type);
}

/** Possibly one of a destroyed view; for a view that only changes it through its widget. */
export function takeNode(type: ArkUI_NodeType): ArkUINode {
	ensureWidgets();
	return ns_node_take(type) as ArkUINode;
}

const ids = new WeakMap<object, number>();

/** `owned`: the node is disposed with the widget. */
export function createWidget(node: ArkUINode, layoutKind: NSLayoutKind, host?: WidgetHost, owned = true): Widget {
	ensureWidgets();
	const id = nextId++;
	const widget = ns_widget_create(node, layoutKind, id, owned) as any;
	ids.set(widget, id);
	entries.set(id, { host: host ? new WeakRef(host) : null, events: new Map() });
	return widget;
}

const DISPOSE_DELAY = 100;
const FRAME = 16;
const DISPOSE_BUDGET = 4;
let disposing = false;

function disposeNodes(): void {
	disposing = ns_nodes_dispose(DISPOSE_BUDGET);
	if (disposing) {
		setTimeout(disposeNodes, FRAME);
	}
}

export function destroyWidget(widget: Widget): void {
	if (widget && entries.delete(ids.get(widget))) {
		ns_widget_destroy(widget);
		if (!disposing) {
			disposing = true;
			setTimeout(disposeNodes, DISPOSE_DELAY);
		}
	}
}

export function onNodeEvent(widget: Widget, type: ArkUI_NodeEventType, handler: NodeEventHandler): void {
	const events = entries.get(ids.get(widget))?.events;
	if (events) {
		if (!events.has(type)) {
			events.set(type, new Set());
			ns_widget_on(widget, type);
		}
		events.get(type).add(handler);
	}
}

/** Without a handler, all of them. */
export function offNodeEvent(widget: Widget, type: ArkUI_NodeEventType, handler?: NodeEventHandler): void {
	const events = entries.get(ids.get(widget))?.events;
	const handlers = events?.get(type);
	if (!handlers) {
		return;
	}
	if (handler) {
		handlers.delete(handler);
	}
	if (!handler || !handlers.size) {
		events.delete(type);
		ns_widget_off(widget, type);
	}
}

const floats = new Float32Array(32);
const ints = new Int32Array(floats.buffer);
const uints = new Uint32Array(floats.buffer);

export class Int {
	constructor(public value: number) {}
}

/** Numbers are floats, `Int`s integers. */
export function setValues(widget: Widget, attribute: ArkUI_NodeAttributeType, values: (number | Int)[], string: string | null = null, object: any = null): void {
	values.forEach((value, i) => {
		if (typeof value === 'number') {
			floats[i] = value;
		} else if (value.value < 0) {
			ints[i] = value.value;
		} else {
			uints[i] = value.value;
		}
	});
	ns_widget_set_values(widget, attribute, floats as any, values.length, string, object);
}

/** In px. */
export function setTranslation(widget: Widget, x: number, y: number): void {
	setValues(widget, ArkUI_NodeAttributeType.TRANSLATE, [x, y, 0]);
}

export function setColor(widget: Widget, attribute: ArkUI_NodeAttributeType, color: Color | null | undefined): void {
	if (color) {
		ns_widget_set_color(widget, attribute, color.harmonyos);
	} else {
		ns_widget_reset(widget, attribute);
	}
}

/** Pickers take a text style as "#argb;size;weight;families;style". */
export function setPickerColor(widget: Widget, attribute: ArkUI_NodeAttributeType, color: Color | null | undefined): void {
	if (color) {
		ns_widget_set_string(widget, attribute, `#${color.harmonyos.toString(16).padStart(8, '0')};20;medium;HarmonyOS Sans;normal`);
	} else {
		ns_widget_reset(widget, attribute);
	}
}

export function nativeApi<T>(kind: ArkUI_NativeAPIVariantKind, name: string, struct: interop.StructType<T>): T {
	return new interop.Reference(struct as any, OH_ArkUI_QueryModuleInterfaceByName(kind, name) as any).value as T;
}

export interface AnimateOptions {
	/** ms */
	duration: number;
	delay?: number;
	curve?: ArkUI_AnimationCurve;
	bezier?: [number, number, number, number];
	/** Sets its own duration. */
	spring?: { tension?: number; friction?: number; mass?: number; velocity?: number; delay?: number };
	/** -1 repeats forever. */
	iterations?: number;
	alternate?: boolean;
}

let animateApi: ArkUI_NativeAnimateAPI_1;
let animateUpdate: ArkUI_ContextCallback;
let animateDone: ArkUI_AnimateCompleteCallback;
let currentUpdate: (() => void) | null = null;
const animations = new Map<number, () => void>();
let nextAnimation = 1;

const FINISH_TOLERANCE = 50;
const MAX_SPRING = 3000;

function finishAnimation(id: number): void {
	const done = animations.get(id);
	animations.delete(id);
	done?.();
}

function ensureAnimations(): void {
	if (animateApi) {
		return;
	}
	animateApi = nativeApi(ArkUI_NativeAPIVariantKind.NATIVE_ANIMATE, 'ArkUI_NativeAnimateAPI_1', ArkUI_NativeAnimateAPI_1);
	animateUpdate = new ArkUI_ContextCallback({ userData: null, callback: (() => currentUpdate?.()) as any });
	animateDone = new ArkUI_AnimateCompleteCallback({
		type: ArkUI_FinishCallbackType.REMOVED,
		userData: null,
		callback: ((data: interop.Pointer) => finishAnimation(data.toNumber())) as any,
	});
}

/** Animates what `update` sets, on the render thread. */
export function animateTo(node: ArkUINode, options: AnimateOptions, update: () => void, done?: () => void): void {
	const context = node && OH_ArkUI_GetContextByNode(node);
	if (!context) {
		update();
		done?.();
		return;
	}
	ensureAnimations();
	const { tension, friction, mass, velocity, delay = options.delay ?? 0 } = options.spring ? { ...CORE_ANIMATION_DEFAULTS.spring, ...options.spring } : ({} as AnimateOptions['spring']);
	// until 1% of the way is left
	const duration = options.spring ? Math.min(MAX_SPRING, (Math.log(100) * 2000 * mass) / friction) : options.duration;
	const option = OH_ArkUI_AnimateOption_Create();
	OH_ArkUI_AnimateOption_SetDuration(option, Math.max(0, Math.round(duration)));
	OH_ArkUI_AnimateOption_SetDelay(option, Math.round(delay));
	OH_ArkUI_AnimateOption_SetIterations(option, options.iterations ?? 1);
	const curve = options.spring ? OH_ArkUI_Curve_CreateInterpolatingSpring(velocity, mass, tension, friction) : options.bezier ? OH_ArkUI_Curve_CreateCubicBezierCurve(...options.bezier) : null;
	if (curve) {
		OH_ArkUI_AnimateOption_SetICurve(option, curve);
	} else {
		OH_ArkUI_AnimateOption_SetCurve(option, options.curve ?? ArkUI_AnimationCurve.EASE_IN_OUT);
	}
	if (options.alternate) {
		OH_ArkUI_AnimateOption_SetPlayMode(option, ArkUI_AnimationPlayMode.ALTERNATE);
	}
	const id = nextAnimation++;
	if (done) {
		animations.set(id, done);
		// ArkUI reports the end of opacity animations up to a second late
		if (options.iterations !== -1) {
			setTimeout(() => finishAnimation(id), delay + duration * (options.iterations ?? 1) + FINISH_TOLERANCE);
		}
	}
	ns_nodes_animating(true);
	animateDone.userData = new interop.Pointer(id) as any;
	currentUpdate = update;
	try {
		animateApi.animateTo(context, option, animateUpdate as any, animateDone as any);
	} finally {
		ns_nodes_animating(false);
		currentUpdate = null;
		OH_ArkUI_AnimateOption_Dispose(option);
		if (curve) {
			OH_ArkUI_Curve_DisposeCurve(curve);
		}
	}
}

const curves: Record<string, ArkUI_AnimationCurve> = {
	linear: ArkUI_AnimationCurve.LINEAR,
	ease: ArkUI_AnimationCurve.EASE,
	easeIn: ArkUI_AnimationCurve.EASE_IN,
	easeOut: ArkUI_AnimationCurve.EASE_OUT,
	easeInOut: ArkUI_AnimationCurve.EASE_IN_OUT,
};

/** From a CoreTypes.AnimationCurve. */
export function curveOptions(curve: any): Pick<AnimateOptions, 'curve' | 'bezier'> {
	if (curve instanceof CubicBezierAnimationCurve) {
		return { bezier: [curve.x1, curve.y1, curve.x2, curve.y2] };
	}
	return curve === 'spring' ? { bezier: [0.5, 1.6, 0.4, 0.8] } : { curve: curves[curve] ?? ArkUI_AnimationCurve.EASE_IN_OUT };
}

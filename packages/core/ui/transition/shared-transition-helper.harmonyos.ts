import type { TransitionInteractiveState, TransitionNavigationType } from '.';
import type { WindowHost } from '../../application/window-helper.harmonyos';
import { Color } from '../../color';
import { layout } from '../../utils';
import { animateTo, createNode, createWidget, curveOptions, destroyWidget, setTranslation, type Widget } from '../../utils/arkui.harmonyos';
import type { View } from '../core/view/index.harmonyos';
import { ImageBase } from '../image/image-common';
import { Background } from '../styling/background';
import { harmonyos as backgrounds } from '../styling/background.harmonyos';
import { SharedProperties, SharedTransition, SharedTransitionAnimationType, SharedTransitionState, SharedTransitionTagProperties } from './shared-transition';

export interface SharedTransitionContext {
	host: WindowHost;
	/** The page or modal shown by the navigation, or removed when dismissing. */
	presented: View;
	presenting: View;
	dismiss: boolean;
	/** Changes to animate along. */
	alongside?(shown: boolean): void;
	done(): void;
}

interface Rect {
	left: number;
	top: number;
	right: number;
	bottom: number;
}

interface Look {
	rect: Rect;
	x?: number;
	y?: number;
	scaleX?: number;
	scaleY?: number;
	opacity: number;
	background?: Background;
}

interface Element {
	view: View;
	start: Look;
	end: Look;
	zIndex: number;
	frame?: Frame;
}

interface Frame {
	widget: Widget;
	applied: number;
}

const DURATION = 350;
// for a new page's lists and images to get their content
const SETTLE = 48;

const px = (value: number | undefined) => layout.toDevicePixels(value || 0);
const widthOf = (rect: Rect) => rect.right - rect.left;
const heightOf = (rect: Rect) => rect.bottom - rect.top;

function rectOf(view: View): Rect | null {
	const location = view?._widget && view.getLocationInWindow();
	const width = view?.getMeasuredWidth(),
		height = view?.getMeasuredHeight();
	if (!location || !width || !height) {
		return null;
	}
	const left = Math.round(px(location.x)),
		top = Math.round(px(location.y));
	return { left, top, right: left + width, bottom: top + height };
}

// ArkUI doesn't animate from or to an unset value
const UNSET_RADIUS = 0.01;

function animatable(background: Background, scale = 1): Background {
	const radius = (value: number) => (value || UNSET_RADIUS) / scale;
	return background
		.withColor(background.color ?? new Color(0, 0, 0, 0))
		.withBorderTopLeftRadius(radius(background.borderTopLeftRadius))
		.withBorderTopRightRadius(radius(background.borderTopRightRadius))
		.withBorderBottomLeftRadius(radius(background.borderBottomLeftRadius))
		.withBorderBottomRightRadius(radius(background.borderBottomRightRadius));
}

/** Without content of its own to stretch, only an image or a background. */
function resizes(view: View): boolean {
	let empty = !('text' in view);
	view.eachChildView(() => (empty = false));
	return empty;
}

/** `view` where and how `other` looks. */
function lookLike(view: View, rect: Rect, other: View, otherRect: Rect): Look {
	const background = other.style.backgroundInternal;
	const opacity = other.opacity;
	if (resizes(view)) {
		return { rect: otherRect, opacity, background: animatable(background) };
	}
	const scaleX = widthOf(otherRect) / widthOf(rect),
		scaleY = heightOf(otherRect) / heightOf(rect);
	return {
		rect,
		x: (otherRect.left + otherRect.right - rect.left - rect.right) / 2,
		y: (otherRect.top + otherRect.bottom - rect.top - rect.bottom) / 2,
		scaleX,
		scaleY,
		opacity,
		background: animatable(background, Math.min(scaleX, scaleY)),
	};
}

function ownLook(view: View, rect: Rect): Look {
	return { rect, opacity: view.opacity, background: animatable(view.style.backgroundInternal) };
}

function shifted(view: View, rect: Rect, props: SharedProperties | undefined, opacity: number): Look {
	return { rect, x: px(props?.x), y: px(props?.y), scaleX: props?.scale?.x ?? 1, scaleY: props?.scale?.y ?? 1, opacity: props?.opacity ?? opacity };
}

// ArkUI doesn't animate an image's own radius
function createFrame(view: View, layer: Widget): Frame {
	const widget = createWidget(createNode(ArkUI_NodeType.STACK), NSLayoutKind.NONE);
	ns_widget_set_int(widget, ArkUI_NodeAttributeType.CLIP, 1);
	ns_widget_insert(layer, widget, 0x7fffffff);
	ns_widget_set_float(view._widget, ArkUI_NodeAttributeType.OPACITY, 1);
	view._redrawNativeBackground(null);
	return { widget, applied: 0 };
}

function show(element: Element, look: Look, layer: Widget): void {
	const { view, frame } = element;
	const { left, top, right, bottom } = look.rect;
	const widget = frame?.widget ?? view._widget;
	ns_widget_float(widget, layer, left, top, right, bottom);
	setTranslation(widget, look.x || 0, look.y || 0);
	ns_widget_set_floats2(widget, ArkUI_NodeAttributeType.SCALE, look.scaleX ?? 1, look.scaleY ?? 1);
	ns_widget_set_float(widget, ArkUI_NodeAttributeType.OPACITY, look.opacity);
	if (frame) {
		ns_widget_float(view._widget, widget, 0, 0, right - left, bottom - top);
		frame.applied = backgrounds.apply(view, widget, look.background, frame.applied);
	} else if (look.background) {
		view._redrawNativeBackground(look.background);
	}
}

function elementsOf(state: SharedTransitionState, { presented, presenting, dismiss }: SharedTransitionContext): { elements: Element[]; hidden: View[] } {
	const tagged = SharedTransition.getSharedElements(presenting, presented) as unknown as Record<'sharedElements' | 'presented' | 'presenting', View[]>;
	const startTags = state.pageStart?.sharedTransitionTags ?? {},
		endTags = state.pageEnd?.sharedTransitionTags ?? {};
	const elements: Element[] = [];
	const hidden: View[] = [];
	const add = (view: View, away: Look, home: Look, leaving: boolean, props: SharedTransitionTagProperties | undefined) => elements.push({ view, start: leaving ? home : away, end: leaving ? away : home, zIndex: props?.zIndex ?? 0 });

	for (const from of tagged.sharedElements) {
		const tag = from.sharedTransitionTag;
		const to = tagged.presented.find((view) => view.sharedTransitionTag === tag);
		const fromRect = rectOf(from),
			toRect = rectOf(to);
		if (!fromRect || !toRect) {
			continue;
		}
		const [incoming, rect, other, otherRect] = dismiss ? [from, fromRect, to, toRect] : [to, toRect, from, fromRect];
		add(incoming, lookLike(incoming, rect, other, otherRect), ownLook(incoming, rect), false, endTags[tag]);
		hidden.push(other);
	}
	const alone = (views: View[], isPresented: boolean) => {
		for (const view of views) {
			const tag = view.sharedTransitionTag;
			const props = isPresented ? startTags[tag] : endTags[tag];
			const rect = !tagged.sharedElements.some((shared) => shared.sharedTransitionTag === tag) && props && rectOf(view);
			if (rect) {
				add(view, shifted(view, rect, props, 0), ownLook(view, rect), isPresented === dismiss, props);
			}
		}
	};
	alone(tagged.presented, true);
	alone(tagged.presenting, false);
	return { elements: elements.sort((a, b) => a.zIndex - b.zIndex), hidden };
}

function placePage(page: View, props: SharedProperties | undefined, opacity: number): void {
	const widget = page._widget;
	if (widget) {
		setTranslation(widget, px(props?.x), px(props?.y));
		ns_widget_set_floats2(widget, ArkUI_NodeAttributeType.SCALE, props?.scale?.x ?? 1, props?.scale?.y ?? 1);
		ns_widget_set_float(widget, ArkUI_NodeAttributeType.OPACITY, (props?.opacity ?? opacity) * page.opacity);
	}
}

function restore(view: View): void {
	if (view._widget) {
		ns_widget_land(view._widget);
		view.updateNativeTransform();
		ns_widget_set_float(view._widget, ArkUI_NodeAttributeType.OPACITY, view.opacity);
		view._redrawNativeBackground(view.style.backgroundInternal);
	}
}

function run(state: SharedTransitionState, context: SharedTransitionContext, type: TransitionNavigationType): void {
	const { host, presented, presenting, dismiss, alongside } = context;
	const { pageStart, pageEnd, pageOut, pageReturn } = state;
	const id = state.instance.id;
	const { elements, hidden } = elementsOf(state, context);
	const away = dismiss ? { ...pageStart, ...pageReturn } : pageStart;

	placePage(presented, dismiss ? pageEnd : pageStart, dismiss ? 1 : 0);
	placePage(presenting, dismiss ? pageOut : undefined, 1);
	elements.forEach((element) => {
		if (element.view instanceof ImageBase && element.start.background) {
			element.frame = createFrame(element.view, host.layer);
		}
		show(element, element.start, host.layer);
	});
	hidden.forEach((view) => ns_widget_set_float(view._widget, ArkUI_NodeAttributeType.OPACITY, 0));

	const page = dismiss ? pageReturn : pageEnd;
	const duration = page?.duration ?? state.instance.getDuration?.() ?? DURATION;
	const spring = typeof page?.duration === 'number' ? undefined : page?.spring;
	animateTo(
		host.node,
		{ duration, spring, ...curveOptions(state.instance.getCurve?.() ?? 'easeInOut') },
		() => {
			placePage(presented, dismiss ? away : pageEnd, dismiss ? 0 : 1);
			placePage(presenting, dismiss ? undefined : pageOut, 1);
			elements.forEach((element) => show(element, element.end, host.layer));
			alongside?.(!dismiss);
		},
		() => {
			elements.forEach(({ view, frame }) => {
				restore(view);
				destroyWidget(frame?.widget);
			});
			hidden.forEach(restore);
			if (dismiss) {
				SharedTransition.finishState(id);
			} else {
				SharedTransition.updateState(id, { activeType: SharedTransitionAnimationType.dismiss });
			}
			context.done();
			SharedTransition.notifyEvent(SharedTransition.finishedEvent, { id, type, action: dismiss ? 'dismiss' : 'present' });
		},
	);
}

export class SharedTransitionHelper {
	static animate(state: SharedTransitionState, context: SharedTransitionContext, type: TransitionNavigationType): void {
		const { presented, dismiss, alongside } = context;
		if (!dismiss) {
			ns_widget_set_float(presented._widget, ArkUI_NodeAttributeType.OPACITY, 0);
		}
		alongside?.(dismiss);
		SharedTransition.notifyEvent(SharedTransition.startedEvent, { id: state.instance.id, type, action: dismiss ? 'dismiss' : 'present' });
		setTimeout(() => {
			if (presented._widget) {
				run(state, context, type);
			} else {
				context.done();
			}
		}, SETTLE);
	}

	static interactiveStart(_state: SharedTransitionState, _interactiveState: TransitionInteractiveState, _type: TransitionNavigationType): void {}
	static interactiveUpdate(_state: SharedTransitionState, _interactiveState: TransitionInteractiveState, _type: TransitionNavigationType, _percent: number): void {}
	static interactiveCancel(_state: SharedTransitionState, _interactiveState: TransitionInteractiveState, _type: TransitionNavigationType): void {}
	static interactiveFinish(_state: SharedTransitionState, _interactiveState: TransitionInteractiveState, _type: TransitionNavigationType): void {}
}

export function applyInteractiveDismissShadow(_presentedView: any, _shadow: any): void {}
export function syncInteractiveDismissShadow(_presentedView: any): void {}
export function removeInteractiveDismissShadow(_presentedView: any): void {}

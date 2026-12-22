import type { View } from '../ui/core/view';
import type { ViewBase } from '../ui/core/view-base';
import { layout } from '../utils/layout-helper';
import { getAppRootView, getViewById } from './devtools-elements.common';
import { getMargins, isNativelyShown } from './devtools-screen';

export interface Rect {
	x: number;
	y: number;
	width: number;
	height: number;
}

export interface RGBA {
	r: number;
	g: number;
	b: number;
	a?: number;
}

export interface HighlightConfig {
	contentColor?: RGBA;
	paddingColor?: RGBA;
	borderColor?: RGBA;
	marginColor?: RGBA;
}

export interface HighlightBand extends Rect {
	color: RGBA;
}

/**
 * The CSS box of a view in window coordinates, in DIPs.
 */
export interface ViewBoxes {
	margin: Rect;
	border: Rect;
	padding: Rect;
	content: Rect;
}

export type Quad = [number, number, number, number, number, number, number, number];

function dip(px: number): number {
	return px ? layout.toDeviceIndependentPixels(px) : 0;
}

function inset(rect: Rect, left: number, top: number, right: number, bottom: number): Rect {
	return {
		x: rect.x + left,
		y: rect.y + top,
		width: Math.max(0, rect.width - left - right),
		height: Math.max(0, rect.height - top - bottom),
	};
}

export function toQuad(rect: Rect): Quad {
	const right = rect.x + rect.width;
	const bottom = rect.y + rect.height;

	return [rect.x, rect.y, right, rect.y, right, bottom, rect.x, bottom];
}

/**
 * Returns the view's margin, border, padding and content boxes, or undefined when it is not laid out in a window.
 */
export function getViewBoxes(view: ViewBase): ViewBoxes | undefined {
	const v = <View>view;
	if (typeof v.getLocationInWindow !== 'function' || !v.isLoaded) {
		return undefined;
	}
	const location = v.getLocationInWindow();
	const size = v.getActualSize();
	if (!location || !size) {
		return undefined;
	}

	const border: Rect = { x: location.x, y: location.y, width: size.width, height: size.height };
	const margins = getMargins(v);
	const margin = inset(border, -dip(margins.left), -dip(margins.top), -dip(margins.right), -dip(margins.bottom));
	const padding = inset(border, dip(v.effectiveBorderLeftWidth), dip(v.effectiveBorderTopWidth), dip(v.effectiveBorderRightWidth), dip(v.effectiveBorderBottomWidth));
	const content = inset(padding, dip(v.effectivePaddingLeft), dip(v.effectivePaddingTop), dip(v.effectivePaddingRight), dip(v.effectivePaddingBottom));

	return { margin, border, padding, content };
}

/**
 * Builds a CDP `DOM.BoxModel` for the view.
 */
export function getBoxModel(view: ViewBase) {
	const boxes = getViewBoxes(view);
	if (!boxes) {
		return undefined;
	}

	return {
		content: toQuad(boxes.content),
		padding: toQuad(boxes.padding),
		border: toQuad(boxes.border),
		margin: toQuad(boxes.margin),
		width: Math.round(boxes.border.width),
		height: Math.round(boxes.border.height),
	};
}

/**
 * Appends up to four rectangles covering `outer` minus `inner`.
 */
export function ringBands(outer: Rect, inner: Rect, color: RGBA, bands: HighlightBand[]) {
	const outerRight = outer.x + outer.width;
	const outerBottom = outer.y + outer.height;
	const innerRight = inner.x + inner.width;
	const innerBottom = inner.y + inner.height;
	const push = (x: number, y: number, right: number, bottom: number) => {
		if (right > x && bottom > y) {
			bands.push({ x, y, width: right - x, height: bottom - y, color });
		}
	};

	push(outer.x, outer.y, outerRight, inner.y);
	push(outer.x, innerBottom, outerRight, outerBottom);
	push(outer.x, inner.y, inner.x, innerBottom);
	push(innerRight, inner.y, outerRight, innerBottom);
}

function isVisibleColor(color: RGBA | undefined): boolean {
	return !!color && (color.a === undefined || color.a > 0);
}

/**
 * Splits the boxes into non-overlapping rectangles, one set per colored box in the config.
 */
export function getHighlightBands(boxes: ViewBoxes, config: HighlightConfig): HighlightBand[] {
	const bands: HighlightBand[] = [];
	if (isVisibleColor(config.marginColor)) {
		ringBands(boxes.margin, boxes.border, config.marginColor, bands);
	}
	if (isVisibleColor(config.borderColor)) {
		ringBands(boxes.border, boxes.padding, config.borderColor, bands);
	}
	if (isVisibleColor(config.paddingColor)) {
		ringBands(boxes.padding, boxes.content, config.paddingColor, bands);
	}
	if (isVisibleColor(config.contentColor) && boxes.content.width > 0 && boxes.content.height > 0) {
		bands.push({ ...boxes.content, color: config.contentColor });
	}

	return bands;
}

function contains(rect: Rect, x: number, y: number): boolean {
	return x >= rect.x && y >= rect.y && x < rect.x + rect.width && y < rect.y + rect.height;
}

function isHittable(view: ViewBase): boolean {
	const v = <View>view;

	return v.isLoaded && !v.isCollapsed && v.visibility !== 'hidden' && v.visibility !== 'collapse';
}

function deepestViewAt(view: ViewBase, x: number, y: number): ViewBase | undefined {
	if (!isHittable(view)) {
		return undefined;
	}
	const boxes = getViewBoxes(view);
	// A view with no box of its own, such as a ProxyViewContainer (no native view), can still have children under the point.
	// Native wrappers with no NativeScript view can hide a laid-out subtree.
	if (boxes && (!contains(boxes.border, x, y) || !isNativelyShown(<View>view))) {
		return undefined;
	}

	const children: ViewBase[] = [];
	view.eachChild((child) => {
		children.push(child);

		return true;
	});
	// Later children draw on top of earlier ones.
	for (let i = children.length - 1; i >= 0; i--) {
		const hit = deepestViewAt(children[i], x, y);
		if (hit) {
			return hit;
		}
	}

	return boxes ? view : undefined;
}

/**
 * Returns the deepest visible view whose border box contains the window point (in DIPs).
 */
export function getViewAtLocation(x: number, y: number): ViewBase | undefined {
	const root = getAppRootView();
	if (!root) {
		return undefined;
	}

	// Modals are outside the inspected document, so their hits resolve to nothing.
	const modals = (<View>root)._getRootModalViews?.() ?? [];
	for (let i = modals.length - 1; i >= 0; i--) {
		if (deepestViewAt(modals[i], x, y)) {
			return undefined;
		}
	}

	return deepestViewAt(root, x, y);
}

/**
 * Resolves a view from a CDP node reference; `nodeId` and `backendNodeId` are both the view's `_domId`.
 */
export function getViewForNodeParams(params: { nodeId?: number; backendNodeId?: number } | undefined): ViewBase | undefined {
	const id = params?.nodeId ?? params?.backendNodeId;

	return id !== undefined ? getViewById(id) : undefined;
}

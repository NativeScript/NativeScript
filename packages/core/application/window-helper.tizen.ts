import type { View } from '../ui/core/view';
import { callWindow, Op, unpack } from '../utils/nui.tizen';

export interface Size {
	width: number;
	height: number;
}

export const OK_KEY = /^(Return|Select|KP_Enter)$/;

let size: Size | null = null;

export function getWindow(): any {
	return Tizen.NUI.Window.Instance;
}

/** In pixels. */
export function getWindowSize(): Size {
	if (!size) {
		size = unpack(callWindow(Op.WindowSize));
	}
	return size;
}

export function resetWindowSize(): void {
	size = null;
}

export function getWindowOrientation(): 'portrait' | 'landscape' {
	const { width, height } = getWindowSize();
	return width >= height ? 'landscape' : 'portrait';
}

let focused: WeakRef<View> | null = null;

/** The view that the remote's keys go to. */
export function focusedView(): View | undefined {
	return focused?.deref();
}

export function setFocusedView(view: View | null): void {
	focused = view && new WeakRef(view);
}

const isVisible = (view: any) => view.visibility === undefined || (view.visibility === 'visible' && !view.hidden);

function isShown(view: any): boolean {
	return !!view?.isLoaded && isVisible(view) && (!view.parent || isShown(view.parent));
}

/** Focuses the first view that takes focus, in document order. */
export function focusFirst(root: any): boolean {
	if (!root) {
		return false;
	}
	if (root._isFocusable?.() && root.isEnabled && root.focus()) {
		return true;
	}
	let found = false;
	// some eachChildView implementations ignore the returned false
	const visit = (child: any) => !(found ||= isVisible(child) && focusFirst(child));
	const page = root.currentPage;
	if (page) {
		visit(page);
	} else {
		root.eachChildView(visit);
	}
	return found;
}

/** Moves the focus to a view near `view`, which is focused and being removed or hidden. */
export function focusNear(view: View): void {
	const parents: any[] = [];
	for (let parent = view.parent as any; parent; parent = parent.parent) {
		parents.push(parent);
	}
	// wait for the next layout: NUI can't focus a view before its first one
	setTimeout(() => {
		setTimeout(() => {
			if (!isShown(focusedView())) {
				parents.some((parent) => isShown(parent) && parent.eachChildView && focusFirst(parent));
			}
		}, 0);
	}, 0);
}

let navigateBack: () => boolean = () => false;

/** Set by Frame, which this module can't import. */
export function setNavigateBack(callback: () => boolean): void {
	navigateBack = callback;
}

export function goBack(): boolean {
	return navigateBack();
}

const roots = new Set<View>();

/** Shows a root view, the last one on top. */
export function addRoot(root: View): void {
	// keeps the arrow keys from moving the focus to the roots below
	topRoot()?.nativeViewProtected?.call(Op.FocusChildren, false);
	roots.add(root);
	root.nativeViewProtected.call(Op.AddRoot);
	(root as any)._setLayoutPass((width: number, height: number) => (root as any)._layoutRoot(width, height));
}

export function removeRoot(root: View): void {
	if (roots.delete(root)) {
		(root as any)._setLayoutPass(null);
		root.nativeViewProtected?.call(Op.RemoveRoot);
		topRoot()?.nativeViewProtected?.call(Op.FocusChildren, true);
	}
}

/** The root that remote keys act on. */
export function topRoot(): View | undefined {
	return [...roots].pop();
}

export function relayoutRoots(): void {
	roots.forEach((root) => root.requestLayout());
}

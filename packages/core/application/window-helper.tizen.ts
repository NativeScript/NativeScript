import type { View } from '../ui/core/view';

const NUI = Tizen.NUI;

export interface Size {
	width: number;
	height: number;
}

let size: Size | null = null;

export function getWindow(): any {
	return NUI.Window.Instance;
}

/** In pixels. */
export function getWindowSize(): Size {
	if (!size) {
		const { Width, Height } = getWindow().WindowSize;
		size = { width: Width, height: Height };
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
	roots.add(root);
	getWindow().Add(root.nativeViewProtected);
	(root as any)._setLayoutPass((width: number, height: number) => (root as any)._layoutRoot(width, height));
}

export function removeRoot(root: View): void {
	if (roots.delete(root)) {
		(root as any)._setLayoutPass(null);
		if (root.nativeViewProtected) {
			getWindow().Remove(root.nativeViewProtected);
		}
	}
}

/** The root that remote keys act on. */
export function topRoot(): View | undefined {
	return [...roots].pop();
}

export function relayoutRoots(): void {
	roots.forEach((root) => root.requestLayout());
}

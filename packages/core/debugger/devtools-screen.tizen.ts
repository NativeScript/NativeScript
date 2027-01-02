import type { HighlightBand } from './devtools-layout';
import type { View } from '../ui/core/view';
import type { InspectTouchHandler, Margins } from './devtools-screen';

export function getMargins(view: View): Margins {
	return { left: view.effectiveMarginLeft, top: view.effectiveMarginTop, right: view.effectiveMarginRight, bottom: view.effectiveMarginBottom };
}

export function isNativelyShown(view: View): boolean {
	return !view.nativeViewProtected || (view.visibility === 'visible' && view.opacity >= 0.01);
}

// TODO: draw the inspector's highlight; a TV has no pointer to pick a view with
export function showHighlight(_bands: HighlightBand[]): void {}

export function hideHighlight(): void {}

export function startInspectTouches(_handler: InspectTouchHandler): void {}

export function stopInspectTouches(): void {}

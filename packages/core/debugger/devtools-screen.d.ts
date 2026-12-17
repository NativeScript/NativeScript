import type { View } from '../ui/core/view';
import type { HighlightBand } from './devtools-layout';

export interface InspectTouchHandler {
	/** Finger down or moving, in window DIPs. */
	onMove(x: number, y: number): void;
	/** Finger lifted, in window DIPs. */
	onTap(x: number, y: number): void;
	onCancel(): void;
}

/** In device pixels. */
export interface Margins {
	left: number;
	top: number;
	right: number;
	bottom: number;
}

export function getMargins(view: View): Margins;

/**
 * Whether the view's native view, and every native view between it and its parent's, is visible and not fully transparent.
 * @param view A view without a native view counts as shown.
 */
export function isNativelyShown(view: View): boolean;

/**
 * Draws the rectangles (window DIPs) above all app content without intercepting touches.
 */
export function showHighlight(bands: HighlightBand[]): void;

export function hideHighlight(): void;

/**
 * Covers the window with a view that swallows all touches and reports them to the handler.
 */
export function startInspectTouches(handler: InspectTouchHandler): void;

export function stopInspectTouches(): void;

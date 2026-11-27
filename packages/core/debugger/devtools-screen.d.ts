import type { HighlightBand } from './devtools-layout';

export interface InspectTouchHandler {
	/** Finger down or moving, in window DIPs. */
	onMove(x: number, y: number): void;
	/** Finger lifted, in window DIPs. */
	onTap(x: number, y: number): void;
	onCancel(): void;
}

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

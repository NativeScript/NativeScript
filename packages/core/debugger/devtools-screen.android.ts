import type { HighlightBand } from './devtools-layout';
import type { InspectTouchHandler } from './devtools-screen';
import { androidGetCurrentActivity } from '../application/helpers';
import { layout } from '../utils/layout-helper';

function getWindow(): android.view.Window {
	return androidGetCurrentActivity()?.getWindow();
}

function getDecorView(): android.view.ViewGroup {
	return <android.view.ViewGroup>getWindow()?.getDecorView();
}

let highlightHost: android.view.View;
let highlightDrawables: android.graphics.drawable.ColorDrawable[] = [];

function clearHighlightDrawables() {
	if (highlightHost) {
		const overlay = highlightHost.getOverlay();
		highlightDrawables.forEach((drawable) => overlay.remove(drawable));
		highlightHost.invalidate();
	}
	highlightDrawables = [];
	highlightHost = null;
}

export function showHighlight(bands: HighlightBand[]): void {
	const decorView = getDecorView();
	clearHighlightDrawables();
	if (!decorView) {
		return;
	}

	const overlay = decorView.getOverlay();
	const px = (dip: number) => Math.round(layout.toDevicePixels(dip));
	highlightDrawables = bands.map((band) => {
		const alpha = Math.round((band.color.a ?? 1) * 255);
		const drawable = new android.graphics.drawable.ColorDrawable(android.graphics.Color.argb(alpha, band.color.r, band.color.g, band.color.b));
		drawable.setBounds(px(band.x), px(band.y), px(band.x + band.width), px(band.y + band.height));
		overlay.add(drawable);

		return drawable;
	});
	highlightHost = decorView;
	decorView.invalidate();
}

export function hideHighlight(): void {
	clearHighlightDrawables();
}

interface InspectTouchListener {
	new (handler: InspectTouchHandler): android.view.View.OnTouchListener;
}
let InspectTouchListener: InspectTouchListener;

function initializeInspectTouchListener() {
	if (InspectTouchListener) {
		return;
	}

	@NativeClass
	@Interfaces([android.view.View.OnTouchListener])
	class InspectTouchListenerImpl extends java.lang.Object implements android.view.View.OnTouchListener {
		constructor(private handler: InspectTouchHandler) {
			super();
		}

		onTouch(view: android.view.View, event: android.view.MotionEvent): boolean {
			const x = layout.toDeviceIndependentPixels(event.getX());
			const y = layout.toDeviceIndependentPixels(event.getY());
			switch (event.getActionMasked()) {
				case android.view.MotionEvent.ACTION_DOWN:
				case android.view.MotionEvent.ACTION_MOVE:
					this.handler.onMove(x, y);
					break;
				case android.view.MotionEvent.ACTION_UP:
					this.handler.onTap(x, y);
					break;
				case android.view.MotionEvent.ACTION_CANCEL:
					this.handler.onCancel();
					break;
			}

			return true;
		}
	}
	InspectTouchListener = InspectTouchListenerImpl;
}

let touchView: android.view.View;

export function startInspectTouches(handler: InspectTouchHandler): void {
	const decorView = getDecorView();
	if (!decorView) {
		return;
	}
	stopInspectTouches();
	initializeInspectTouchListener();

	touchView = new android.view.View(decorView.getContext());
	touchView.setOnTouchListener(new InspectTouchListener(handler));
	// Touch dispatch prefers higher Z, so stay above elevated content.
	touchView.setTranslationZ(1e6);
	decorView.addView(touchView, new android.view.ViewGroup.LayoutParams(android.view.ViewGroup.LayoutParams.MATCH_PARENT, android.view.ViewGroup.LayoutParams.MATCH_PARENT));
}

export function stopInspectTouches(): void {
	if (!touchView) {
		return;
	}
	touchView.setOnTouchListener(null);
	const parent = <android.view.ViewGroup>touchView.getParent();
	parent?.removeView(touchView);
	touchView = null;
}

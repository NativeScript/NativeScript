import type { HighlightBand } from './devtools-layout';
import type { View } from '../ui/core/view';
import type { InspectTouchHandler, Margins } from './devtools-screen';
import { getAppRootView } from './devtools-elements.common';
import { getWindow as getKeyWindow } from '../utils/native-helper';

function getWindow(): UIWindow {
	const root = getAppRootView();
	const nativeView: UIView = root?.nativeViewProtected;

	return nativeView?.window ?? getKeyWindow();
}

export function getMargins(view: View): Margins {
	return { left: view.effectiveMarginLeft, top: view.effectiveMarginTop, right: view.effectiveMarginRight, bottom: view.effectiveMarginBottom };
}

export function isNativelyShown(view: View): boolean {
	const stop: UIView = (<View>view.parent)?.nativeViewProtected;
	for (let v: UIView = view.nativeViewProtected; v && v !== stop; v = v.superview) {
		// The alpha below which UIKit hit testing ignores a view.
		if (v.hidden || v.alpha < 0.01) {
			return false;
		}
	}

	return true;
}

let highlightView: UIView;
let highlightLayers: CALayer[] = [];

export function showHighlight(bands: HighlightBand[]): void {
	const window = getWindow();
	if (!window) {
		return;
	}
	if (!highlightView) {
		highlightView = UIView.new();
		highlightView.userInteractionEnabled = false;
	}

	CATransaction.begin();
	CATransaction.setDisableActions(true);
	highlightLayers.forEach((layer) => layer.removeFromSuperlayer());
	highlightLayers = bands.map((band) => {
		const layer = CALayer.layer();
		layer.frame = CGRectMake(band.x, band.y, band.width, band.height);
		layer.backgroundColor = UIColor.colorWithRedGreenBlueAlpha(band.color.r / 255, band.color.g / 255, band.color.b / 255, band.color.a ?? 1).CGColor;
		highlightView.layer.addSublayer(layer);

		return layer;
	});
	highlightView.frame = window.bounds;
	if (highlightView.superview !== window) {
		highlightView.removeFromSuperview();
		window.addSubview(highlightView);
	} else {
		// Presented controllers add views above it.
		window.bringSubviewToFront(highlightView);
	}
	CATransaction.commit();
}

export function hideHighlight(): void {
	if (!highlightView) {
		return;
	}
	highlightLayers.forEach((layer) => layer.removeFromSuperlayer());
	highlightLayers = [];
	highlightView.removeFromSuperview();
}

interface InspectTouchTarget extends NSObject {
	handler: InspectTouchHandler;
}

let createInspectTouchTarget: () => InspectTouchTarget;

function initializeInspectTouchTarget() {
	if (createInspectTouchTarget) {
		return;
	}

	@NativeClass
	class InspectTouchTargetImpl extends NSObject {
		public static ObjCExposedMethods = {
			handleTouch: { returns: interop.types.void, params: [UIGestureRecognizer] },
		};

		public handler: InspectTouchHandler;

		public handleTouch(recognizer: UIGestureRecognizer): void {
			const handler = this.handler;
			if (!handler) {
				return;
			}
			const point = recognizer.locationInView(null);
			switch (recognizer.state) {
				case UIGestureRecognizerState.Began:
				case UIGestureRecognizerState.Changed:
					handler.onMove(point.x, point.y);
					break;
				case UIGestureRecognizerState.Ended:
					handler.onTap(point.x, point.y);
					break;
				case UIGestureRecognizerState.Cancelled:
				case UIGestureRecognizerState.Failed:
					handler.onCancel();
					break;
			}
		}
	}
	createInspectTouchTarget = () => <InspectTouchTargetImpl>InspectTouchTargetImpl.new();
}

let touchView: UIView;
let touchTarget: InspectTouchTarget;

export function startInspectTouches(handler: InspectTouchHandler): void {
	const window = getWindow();
	if (!window) {
		return;
	}
	stopInspectTouches();

	initializeInspectTouchTarget();
	touchTarget = createInspectTouchTarget();
	touchTarget.handler = handler;

	const recognizer = UILongPressGestureRecognizer.alloc().initWithTargetAction(touchTarget, 'handleTouch');
	recognizer.minimumPressDuration = 0;
	recognizer.cancelsTouchesInView = true;

	touchView = UIView.alloc().initWithFrame(window.bounds);
	touchView.autoresizingMask = UIViewAutoresizing.FlexibleWidth | UIViewAutoresizing.FlexibleHeight;
	touchView.addGestureRecognizer(recognizer);
	window.addSubview(touchView);
	if (highlightView?.superview === window) {
		window.bringSubviewToFront(highlightView);
	}
}

export function stopInspectTouches(): void {
	if (touchView) {
		touchView.removeFromSuperview();
		touchView = null;
	}
	if (touchTarget) {
		touchTarget.handler = null;
		touchTarget = null;
	}
}

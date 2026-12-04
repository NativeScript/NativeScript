import { View, Page, Button, GridLayout, Color, Utils, Frame } from '@nativescript/core';
import * as helper from '../../ui-helper';
import * as TKUnit from '../../tk-unit';
import { _createBackgroundColorView, _createLabelWithBorder } from './view-tests-common';

export * from './view-tests-common';

export function test_requestLayout_doesNotLoadFrameControllerView() {
	const frame = new Frame();
	const controller = frame.ios.controller;
	TKUnit.assert(!controller.viewIfLoaded, 'A new Frame should keep its controller view unloaded.');
	frame.requestLayout();
	TKUnit.assert(!controller.viewIfLoaded, 'Layout invalidation must preserve lazy controller loading.');
	TKUnit.assert((<any>frame).isLayoutRequested, 'The deferred layout must remain requested.');
}

export function test_inheritedDirection_doesNotLoadFrameControllerView() {
	const root = new GridLayout();
	const frame = new Frame();
	root.style.direction = 'ltr';
	root.addChild(frame);
	TKUnit.assertEqual(frame.style.direction, 'ltr', 'The Frame must inherit direction.');
	TKUnit.assert(!frame.ios.controller.viewIfLoaded, 'Inherited direction must preserve lazy controller loading.');
	TKUnit.assert((<any>frame).isLayoutRequested, 'Inherited direction must still request layout.');
	root.removeChild(frame);
}

class MyGrid extends GridLayout {
	public backgroundDrawCount: number = 0;

	_redrawNativeBackground(background: any) {
		this.backgroundDrawCount++;
		super._redrawNativeBackground(background);
	}
}

export function getUniformNativeBorderWidth(v: View): number {
	return Utils.layout.toDevicePixels((<UIView>v.ios).layer.borderWidth);
}

export function checkUniformNativeBorderColor(v: View): boolean {
	if (v.borderColor instanceof Color) {
		return (<UIView>v.ios).layer.borderColor === (<Color>v.borderColor).ios.CGColor;
	}

	return undefined;
}

export function getUniformNativeCornerRadius(v: View): number {
	return Utils.layout.toDevicePixels((<UIView>v.ios).layer.cornerRadius);
}

export function testBackgroundColor() {
	helper.buildUIAndRunTest(_createLabelWithBorder(), function (views: Array<View>) {
		const lbl = views[0];
		helper.waitUntilLayoutReady(lbl);
		TKUnit.assertEqual(checkNativeBackgroundColor(lbl), true, 'BackgroundColor not applied correctly!');
	});
}

export function testBackgroundBorderColor() {
	helper.buildUIAndRunTest(_createLabelWithBorder(), function (views: Array<View>) {
		const lbl = views[0];
		helper.waitUntilLayoutReady(lbl);
		TKUnit.assertEqual(checkNativeBackgroundColor(lbl), true, 'BackgroundColor not applied correctly!');
	});
}
export function testSetAndRemoveBackgroundColor() {
	helper.buildUIAndRunTest(_createBackgroundColorView(), function (views: Array<View>) {
		const lbl = views[0];
		helper.waitUntilLayoutReady(lbl);
		TKUnit.assertEqual(checkNativeBackgroundColor(lbl), true, 'BackgroundColor not applied correctly!');
		lbl.backgroundColor = null;
		TKUnit.assertEqual(checkNativeBackgroundColor(lbl), true, 'BackgroundColor not applied correctly!');
	});
}

export function testBackgroundImage() {
	const lbl = _createLabelWithBorder();
	lbl.className = 'myClass';
	helper.buildUIAndRunTest(lbl, function (views: Array<View>) {
		const page = <Page>views[1];
		page.css = ".myClass { background-image: url('~/assets/logo.png') }";
		TKUnit.assertEqual(checkNativeBackgroundImage(lbl), true, 'Style background-image not loaded correctly.');
	});
}

export function checkNativeBackgroundColor(v: View): boolean {
	if (v.ios instanceof UILabel) {
		const cgColor1 = (<UILabel>v.ios).layer.backgroundColor;
		const cgColor2 = (<UIColor>(<Color>v.backgroundColor)?.ios)?.CGColor;

		if (v.backgroundColor) {
			return v.backgroundColor && !!CGColorEqualToColor(cgColor1, cgColor2);
		} else {
			return !cgColor1 && !cgColor2;
		}
	}
	if (v.backgroundColor) {
		return (<UIView>v.ios)?.backgroundColor.isEqual((<Color>v.backgroundColor)?.ios);
	} else {
		return !(<UIView>v.ios).backgroundColor && !v.backgroundColor;
	}
}

export function checkNativeBackgroundImage(v: View): boolean {
	return (<UIView>v.ios).backgroundColor !== undefined;
}

export function testBackgroundInternalChangedOnceOnResize() {
	const root = helper.getCurrentPage();
	const layout = new MyGrid();
	layout.className = 'myClass';
	layout.backgroundColor = new Color(255, 255, 0, 0);

	root.css = ".myClass { background-image: url('~/assets/logo.png') }";
	root.content = layout;

	function trackCount() {
		const result = layout.backgroundDrawCount;
		layout.backgroundDrawCount = 0;

		return result;
	}

	trackCount();
	layout.requestLayout();
	layout.layout(0, 0, 200, 200);

	TKUnit.assertEqual(trackCount(), 1, 'Expected background to be re-applied at most once when the view is laid-out on 0 0 200 200.');

	layout.requestLayout();
	layout.layout(50, 50, 250, 250);

	TKUnit.assertEqual(trackCount(), 0, 'Expected background to NOT change when view is laid-out from 0 0 200 200 to 50 50 250 250.');

	layout.requestLayout();
	layout.layout(0, 0, 250, 250);

	TKUnit.assertEqual(trackCount(), 1, 'Expected background to be re-applied at most once when the view is laid-out from 50 50 250 250 to 0 0 250 250.');
}

export function test_automation_text_set_to_native() {
	const newButton = new Button();
	newButton.automationText = 'Button1';
	newButton.accessibilityLabel = 'Button1';
	helper.getCurrentPage().content = newButton;
	TKUnit.assertEqual((<UIView>newButton.ios).accessibilityIdentifier, 'Button1', 'accessibilityIdentifier not set to native view.');
	TKUnit.assertEqual((<UIView>newButton.ios).accessibilityLabel, 'Button1', 'accessibilityLabel not set to native view.');
}

export function test_swapping_touch_listener_keeps_native_recognizer() {
	const layout = new GridLayout();
	helper.buildUIAndRunTest(layout, function () {
		const nativeView = <UIView>layout.ios;
		const count = () => nativeView.gestureRecognizers?.count ?? 0;
		const initial = count();
		const first = () => {};
		const second = () => {};

		layout.on('touch', first);
		const recognizer = nativeView.gestureRecognizers.lastObject;

		layout.off('touch', first);
		layout.on('touch', second);
		TKUnit.waitUntilReady(() => false, 0.1, false);

		TKUnit.assertEqual(count(), initial + 1, 'Swapping the listener should not add a recognizer.');
		TKUnit.assertEqual(nativeView.gestureRecognizers.lastObject, recognizer, 'Swapping the listener should keep the recognizer that is tracking the touch.');

		layout.off('touch', second);
		TKUnit.waitUntilReady(() => count() === initial);
	});
}

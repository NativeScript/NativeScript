import * as TKUnit from '../tk-unit';
import * as helper from '../ui-helper';
import { AccessibilityRole, Button, isAndroid, isIOS, Label, StackLayout } from '@nativescript/core';
import { getAndroidAccessibilityManager, isAccessibilityServiceEnabled } from '@nativescript/core/application';

export function test_iosAccessibilityAdjustsFontSize_property() {
	if (isIOS) {
		const deviceFontScaleMock = 4.0;

		const page = helper.getCurrentPage();
		const testView = new Label();
		const layout = new StackLayout();
		layout.addChild(testView);

		page.content = layout;

		layout.style.iosAccessibilityAdjustsFontSize = false;
		layout.style.fontScaleInternal = deviceFontScaleMock;

		const nativeFontSize = (testView.nativeTextViewProtected as unknown as TNSLabel).font.pointSize;
		layout.style.iosAccessibilityAdjustsFontSize = true;
		const nativeFontSizeWithAdjust = (testView.nativeTextViewProtected as unknown as TNSLabel).font.pointSize;

		TKUnit.assertEqual(nativeFontSize, testView.style.fontInternal.fontSize, 'View font size was scaled even though iosAccessibilityAdjustsFontSize is disabled');
		TKUnit.assertEqual(nativeFontSizeWithAdjust, testView.style.fontInternal.fontSize * deviceFontScaleMock, 'View font size was not scaled even though iosAccessibilityAdjustsFontSize is enabled');
	}
}

export function test_iosAccessibilityMinFontScale_property() {
	if (isIOS) {
		const deviceFontScaleMock = 1.0;

		const page = helper.getCurrentPage();
		const testView = new Label();
		const layout = new StackLayout();
		layout.addChild(testView);

		page.content = layout;

		layout.style.iosAccessibilityAdjustsFontSize = true;
		layout.style.fontScaleInternal = deviceFontScaleMock;

		testView.style.iosAccessibilityMinFontScale = 2.0;

		const nativeFontSize = (testView.nativeTextViewProtected as unknown as TNSLabel).font.pointSize;
		const expectedNativeFontSize = testView.style.fontInternal.fontSize * testView.style.iosAccessibilityMinFontScale;
		TKUnit.assertEqual(nativeFontSize, expectedNativeFontSize, 'View font size scaling does not respect iosAccessibilityMinFontScale');
	}
}

export function test_iosAccessibilityMaxFontScale_property() {
	if (isIOS) {
		const deviceFontScaleMock = 4.0;

		const page = helper.getCurrentPage();
		const testView = new Label();
		const layout = new StackLayout();
		layout.addChild(testView);

		page.content = layout;

		layout.style.iosAccessibilityAdjustsFontSize = true;
		layout.style.fontScaleInternal = deviceFontScaleMock;

		testView.style.iosAccessibilityMaxFontScale = 2.0;

		const nativeFontSize = (testView.nativeTextViewProtected as unknown as TNSLabel).font.pointSize;
		const expectedNativeFontSize = testView.style.fontInternal.fontSize * testView.style.iosAccessibilityMaxFontScale;
		TKUnit.assertEqual(nativeFontSize, expectedNativeFontSize, 'View font size scaling does not respect iosAccessibilityMaxFontScale');
	}
}

export function test_android_accessibility_setup_matches_service_level(done: (err?: Error) => void) {
	if (!isAndroid) {
		done();
		return;
	}

	const page = helper.getCurrentPage();
	const root = new StackLayout();
	const plainLayout = new StackLayout();
	const plainLabel = new Label();
	plainLabel.text = 'Plain Label';

	const roleButton = new Button();
	roleButton.text = 'Action';
	roleButton.testID = 'a11y-role-btn';
	roleButton.accessibilityRole = AccessibilityRole.Button;

	const labeledButton = new Button();
	labeledButton.accessibilityLabel = 'Explicit Label';

	root.addChild(plainLayout);
	root.addChild(plainLabel);
	root.addChild(roleButton);
	root.addChild(labeledButton);
	page.content = root;

	TKUnit.waitUntilReady(() => roleButton.isLoaded && labeledButton.isLoaded);

	// Yield so updateAccessibilityProperties' microtask batch flushes.
	Promise.resolve()
		.then(() => Promise.resolve())
		.then(() => {
			const manager = getAndroidAccessibilityManager();
			const enabled = !!manager?.isEnabled();
			const touchExploration = enabled && !!manager?.isTouchExplorationEnabled();

			TKUnit.assertEqual(isAccessibilityServiceEnabled(), touchExploration, 'isAccessibilityServiceEnabled should return a boolean matching touch exploration');
			TKUnit.assertEqual((plainLayout.android as android.view.View).getContentDescription(), null, 'Plain layout should not get a contentDescription');
			TKUnit.assertEqual((plainLabel.android as android.view.View).getContentDescription(), null, 'Plain Label should rely on native TextView text');
			TKUnit.assertEqual((labeledButton.android as android.view.View).getContentDescription(), 'Explicit Label', 'Explicit accessibilityLabel must set contentDescription immediately');

			labeledButton.accessibilityLabel = '';
			TKUnit.assertEqual((labeledButton.android as android.view.View).getContentDescription(), null, 'Clearing accessibilityLabel must clear contentDescription');

			const plainDelegate = (plainLayout.android as android.view.View).getAccessibilityDelegate();
			const labelDelegate = (plainLabel.android as android.view.View).getAccessibilityDelegate();
			const roleDelegate = (roleButton.android as android.view.View).getAccessibilityDelegate();

			if (!enabled) {
				TKUnit.assertEqual(plainDelegate, null, 'Plain layout should not attach delegate when no accessibility service is enabled');
				TKUnit.assertEqual(labelDelegate, null, 'Plain label should not attach delegate when no accessibility service is enabled');
				TKUnit.assertEqual(roleDelegate, null, 'Role button should defer delegate when no accessibility service is enabled');
			} else if (!touchExploration) {
				TKUnit.assertEqual(plainDelegate, null, 'Plain layout should not attach delegate without touch exploration');
				TKUnit.assertEqual(labelDelegate, null, 'Plain label should not attach delegate without touch exploration');
				TKUnit.assertNotNull(roleDelegate, 'Role/testID button must attach delegate when accessibility service is enabled');

				const info = android.view.accessibility.AccessibilityNodeInfo.obtain();
				(roleButton.android as android.view.View).onInitializeAccessibilityNodeInfo(info);
				TKUnit.assertEqual(info.getViewIdResourceName(), 'a11y-role-btn', 'Delegate must populate viewIdResourceName from testID');
				TKUnit.assertEqual(info.getClassName(), 'android.widget.Button', 'Delegate must populate className from accessibilityRole');
				info.recycle();
			} else {
				TKUnit.assertNotNull(plainDelegate, 'Plain layout must attach delegate when touch exploration is active');
				TKUnit.assertNotNull(labelDelegate, 'Plain label must attach delegate when touch exploration is active');
				TKUnit.assertNotNull(roleDelegate, 'Role button must attach delegate when touch exploration is active');
			}
			done();
		})
		.catch((err) => done(err));
}

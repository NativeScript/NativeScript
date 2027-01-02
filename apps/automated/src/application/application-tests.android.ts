/* tslint:disable:no-unused-variable */
import { Application, Utils } from '@nativescript/core';
import * as TKUnit from '../tk-unit';

export * from './application-tests-common';

// >> application-app-android
const androidApp = Application.android;
// << application-app-android

// >> application-app-android-context
const context = Application.android.context;
//// get the Files (Documents) folder (directory)
const dir = context.getFilesDir();
// << application-app-android-context

// >> application-app-android-current
if (androidApp.foregroundActivity === androidApp.startActivity) {
	////console.log("We are currently in the main (start) activity of the application");
}
// << application-app-android-current

// >> application-app-android-broadcast
//// Register the broadcast receiver
if (androidApp) {
	Application.android.registerBroadcastReceiver(android.content.Intent.ACTION_BATTERY_CHANGED, function onReceiveCallback(context: android.content.Context, intent: android.content.Intent) {
		const level = intent.getIntExtra(android.os.BatteryManager.EXTRA_LEVEL, -1);
		const scale = intent.getIntExtra(android.os.BatteryManager.EXTRA_SCALE, -1);
		const percent = (level / scale) * 100.0;
		////console.log("Battery: " + percent + "%");
	});
}
//// When no longer needed, unregister the broadcast receiver
if (androidApp) {
	Application.android.unregisterBroadcastReceiver(android.content.Intent.ACTION_BATTERY_CHANGED);
}
// << application-app-android-broadcast

export function testAndroidApplicationInitialized() {
	TKUnit.assert(Application.android, 'Android application not initialized.');
	TKUnit.assert(Application.android.context, 'Android context not initialized.');
	TKUnit.assert(Application.android.foregroundActivity, 'Android foregroundActivity not initialized.');
	TKUnit.assert(
		// @ts-expect-error
		Application.android.foregroundActivity.isNativeScriptActivity,
		'Android foregroundActivity.isNativeScriptActivity is false.',
	);
	TKUnit.assert(Application.android.startActivity, 'Android startActivity not initialized.');
	TKUnit.assert(Application.android.nativeApp, 'Android nativeApp not initialized.');
	TKUnit.assert(Application.android.orientation(), 'Android orientation not initialized.');
	TKUnit.assert(Utils.android.getPackageName(), 'Android packageName not initialized.');
	TKUnit.assert(Application.android.systemAppearance(), 'Android system appearance not initialized.');
	TKUnit.assert(Application.android.layoutDirection(), 'Android layout direction not initialized.');
}

export function testSystemAppearance() {
	TKUnit.assert(Application.android.systemAppearance(), 'System appearance not initialized.');
}

export function testUnregisterBroadcastReceiverReleasesAllCallbacks() {
	const app = Application.android;
	const action = Utils.android.getPackageName() + '.TEST_RECEIVER_CLEANUP';
	const unrelatedAction = action + '.UNRELATED';
	const disposeFirst = app.registerBroadcastReceiver(action, () => {});
	const disposeSecond = app.registerBroadcastReceiver(action, () => {});
	const disposeUnrelated = app.registerBroadcastReceiver(unrelatedAction, () => {});

	// Inspect the secondary index so this regression does not depend on GC timing.
	const byId = (app as any)._registeredReceiversById;
	const countFor = (intent: string) => Object.values(byId).filter((info: any) => info.intent === intent).length;

	try {
		TKUnit.assertEqual(countFor(action), 2, 'Both callbacks should be registered.');
		TKUnit.assertEqual(countFor(unrelatedAction), 1, 'The unrelated callback should be registered.');

		app.unregisterBroadcastReceiver(action);

		TKUnit.assertEqual(app.getRegisteredBroadcastReceivers(action).length, 0, 'The intent index should be empty.');
		TKUnit.assertEqual(countFor(action), 0, 'The ID index must not retain unregistered callbacks.');
		TKUnit.assertEqual(countFor(unrelatedAction), 1, 'Other registrations must be preserved.');

		// Disposers returned before bulk unregistration must not unregister native receivers twice.
		disposeFirst();
		disposeSecond();

		const disposeReplacement = app.registerBroadcastReceiver(action, () => {});
		try {
			TKUnit.assertEqual(countFor(action), 1, 'Registering the same intent again must not recover stale callbacks.');
		} finally {
			disposeReplacement();
		}
		TKUnit.assertEqual(countFor(action), 0, 'The replacement registration should be fully disposed.');
	} finally {
		app.unregisterBroadcastReceiver(action);
		disposeUnrelated();
	}
}

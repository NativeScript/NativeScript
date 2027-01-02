// @ts-nocheck
import { beforeAll, afterAll, vi } from 'vitest';

// mock to allow tests to pass while globals attempt to polyfill crypto
vi.stubGlobal('crypto', {
	randomUUID: vi.fn(() => 'mock-uuid'),
	// Add other necessary crypto methods as mocks
});
// Mock out global variables and platform APIs touched while unit testing
global.__UNIT_TEST__ = true;
global.__DEV__ = true;
global.__ANDROID__ = false;
global.__IOS__ = true;
global.__VISIONOS__ = false;
global.__TVOS__ = false;
global.__APPLE__ = true;
global.__WINDOWS__ = false;
global.__LINUX__ = false;
global.__HARMONYOS__ = false;
global.__TIZEN__ = false;
global.__COMMONJS__ = false;
// Injected by the bundler in a real app; the css-tree parser is the default.
global.__CSS_PARSER__ = 'css-tree';
global.WeakRef.prototype.get = global.WeakRef.prototype.deref;
global.NativeClass = function () {};
global.android = {
	content: {
		Context: {
			ACCESSIBILITY_SERVICE: 'accessibility',
		},
		Intent: class {
			static FLAG_ACTIVITY_NEW_TASK = 0x10000000;
			static FLAG_ACTIVITY_MULTIPLE_TASK = 0x08000000;
			static FLAG_ACTIVITY_NEW_DOCUMENT = 0x00080000;
			static FLAG_ACTIVITY_LAUNCH_ADJACENT = 0x00001000;
			component: any;
			flags = 0;
			extras = new Map<string, any>();
			setClass(context: any, activityClass: any) {
				this.component = activityClass;
			}
			setClassName(context: any, name: string) {
				this.component = name;
			}
			setComponent(component: any) {
				this.component = component;
			}
			setFlags(flags: number) {
				this.flags = flags;
			}
			putExtra(key: string, value: any) {
				this.extras.set(key, value);
			}
		},
	},
	view: {
		View: {
			AccessibilityDelegate: class {
				onInitializeAccessibilityNodeInfo(_host: any, _info: any) {}
				sendAccessibilityEvent(_host: any, _eventType: number) {}
			},
		},
		accessibility: {
			AccessibilityManager: {
				AccessibilityStateChangeListener: class {
					onAccessibilityStateChanged: (enabled: boolean) => void;
					constructor(impl: { onAccessibilityStateChanged: (enabled: boolean) => void }) {
						this.onAccessibilityStateChanged = impl.onAccessibilityStateChanged;
					}
				},
				TouchExplorationStateChangeListener: class {
					onTouchExplorationStateChanged: (enabled: boolean) => void;
					constructor(impl: { onTouchExplorationStateChanged: (enabled: boolean) => void }) {
						this.onTouchExplorationStateChanged = impl.onTouchExplorationStateChanged;
					}
				},
			},
			AccessibilityEvent: {
				INVALID_POSITION: -1,
				MAX_TEXT_LENGTH: 500,
				TYPE_VIEW_CLICKED: 1,
				TYPE_VIEW_LONG_CLICKED: 2,
				TYPE_VIEW_SELECTED: 4,
				TYPE_VIEW_FOCUSED: 8,
				TYPE_VIEW_TEXT_CHANGED: 16,
				TYPE_WINDOW_STATE_CHANGED: 32,
				TYPE_NOTIFICATION_STATE_CHANGED: 64,
				TYPE_VIEW_HOVER_ENTER: 128,
				TYPE_VIEW_HOVER_EXIT: 256,
				TYPE_TOUCH_EXPLORATION_GESTURE_START: 512,
				TYPE_TOUCH_EXPLORATION_GESTURE_END: 1024,
				TYPE_WINDOW_CONTENT_CHANGED: 2048,
				TYPE_VIEW_SCROLLED: 4096,
				TYPE_VIEW_TEXT_SELECTION_CHANGED: 8192,
				TYPE_ANNOUNCEMENT: 16384,
				TYPE_VIEW_ACCESSIBILITY_FOCUSED: 32768,
				TYPE_VIEW_ACCESSIBILITY_FOCUS_CLEARED: 65536,
				TYPE_VIEW_TEXT_TRAVERSED_AT_MOVEMENT_GRANULARITY: 131072,
				TYPE_GESTURE_DETECTION_START: 262144,
				TYPE_GESTURE_DETECTION_END: 524288,
				TYPE_TOUCH_INTERACTION_START: 1048576,
				TYPE_TOUCH_INTERACTION_END: 2097152,
				TYPES_ALL_MASK: -1,
			},
		},
	},
	widget: {
		TextView: class TextView {
			static class = { getName: () => 'android.widget.TextView' };
		},
		Button: class Button {
			static class = { getName: () => 'android.widget.Button' };
		},
		EditText: class EditText {
			static class = { getName: () => 'android.widget.EditText' };
		},
		ImageView: class ImageView {
			static class = { getName: () => 'android.widget.ImageView' };
		},
		ImageButton: class ImageButton {
			static class = { getName: () => 'android.widget.ImageButton' };
		},
		SeekBar: class SeekBar {
			static class = { getName: () => 'android.widget.SeekBar' };
		},
		CheckBox: class CheckBox {
			static class = { getName: () => 'android.widget.CheckBox' };
		},
		RadioButton: class RadioButton {
			static class = { getName: () => 'android.widget.RadioButton' };
		},
		Spinner: class Spinner {
			static class = { getName: () => 'android.widget.Spinner' };
		},
		Switch: class Switch {
			static class = { getName: () => 'android.widget.Switch' };
			getTextOn() {
				return 'ON';
			}
			getTextOff() {
				return 'OFF';
			}
		},
		ProgressBar: class ProgressBar {
			static class = { getName: () => 'android.widget.ProgressBar' };
		},
	},
	inputmethodservice: {
		Keyboard: {
			Key: class Key {
				static class = { getName: () => 'android.inputmethodservice.Keyboard$Key' };
			},
		},
	},
};
global.androidx = {
	appcompat: {
		widget: {
			Toolbar: class Toolbar {},
			AppCompatTextView: class AppCompatTextView {},
		},
	},
};
global.NSBundle = {
	mainBundle: {
		bundleIdentifier: 'test',
		objectForInfoDictionaryKey(key: string) {
			return true;
		},
	},
};
global.NSTimer = class NSTimer {};
global.NSObject = class NSObject {
	static new() {
		return new this();
	}
};
global.NSNumber = {};
// The NSData factories record which selector was used and with what arguments: ownership of the
// bytes differs per selector, so that choice is the thing specs need to pin.
function nsDataStub(selector: string, args: any[]) {
	return { selector, args };
}
global.NSData = {
	dataWithData(data: any) {
		return nsDataStub('dataWithData', [data]);
	},
	dataWithBytesLength(bytes: any, length: number) {
		return nsDataStub('dataWithBytesLength', [bytes, length]);
	},
	dataWithBytesNoCopyLength(bytes: any, length: number) {
		return nsDataStub('dataWithBytesNoCopyLength', [bytes, length]);
	},
	dataWithBytesNoCopyLengthFreeWhenDone(bytes: any, length: number, freeWhenDone: boolean) {
		return nsDataStub('dataWithBytesNoCopyLengthFreeWhenDone', [bytes, length, freeWhenDone]);
	},
};
global.NSMutableData = { ...global.NSData };
// Security's CSPRNG entry point, which the crypto shim feeds a typed array directly. The stub
// fills it so specs can prove the bytes reach the caller's own view, and records the call.
global.errSecSuccess = 0;
global.kSecRandomDefault = { native: 'kSecRandomDefault' };
global.SecRandomCopyBytes = (rnd: any, count: number, bytes: Uint8Array) => {
	bytes.fill(0xab);
	return 0;
};
global.NSCCrypto = {
	randomUUID() {
		return 'native-uuid';
	},
	getRandomValues(data: any) {},
};
// The Android crypto shim, so the platform branches of `wgc/crypto` can be exercised from the
// same specs by flipping `__ANDROID__`.
global.org = {
	nativescript: {
		winter_tc: {
			Crypto: {
				randomUUID() {
					return 'native-uuid';
				},
				getRandomValues(bytes: any) {},
			},
		},
	},
};
global.NSString = {
	stringWithString() {
		return {
			intValue: 13,
		};
	},
	pathWithComponents(components: string[] | NSArray<string>) {
		return {
			stringByStandardizingPath: '',
		};
	},
};
// global.NSObject = class NSObject {};
global.NSFileManager = {
	defaultManager: {
		fileExistsAtPathIsDirectory(path: string, isDirectory?: boolean) {
			return true;
		},
	},
};
global.NSNotificationCenter = {
	defaultCenter: {
		addObserverSelectorNameObject(observer: any, selector: any, name: any, object: any) {},
	},
};
global.interop = {
	Reference: class Reference {
		constructor(type: any, ref?: boolean) {}
	},
	types: {
		bool: {},
	},
};
global.UIApplication = {
	sharedApplication: {
		statusBarOrientation: 1, // Portrait by default
	},
};
global.UIDevice = {
	currentDevice: {
		systemVersion: '13.0',
	},
};
global.UIScreen = {
	mainScreen: {
		scale: 1,
		bounds: {
			origin: {
				x: 0,
				y: 0,
			},
			size: {
				height: 1000,
				width: 1000,
			},
		},
	},
};
global.UIInterfaceOrientation = {
	Unknown: 0,
	Portrait: 1,
	PortraitUpsideDown: 2,
	LandscapeLeft: 4,
	LandscapeRight: 3,
};
global.UIWindowSceneDelegate = function () {};
const cgColors = { CGColor: 1 };
global.UIColor = {
	alloc() {
		return {
			initWithRedGreenBlueAlpha(r, g, b, a) {
				return {};
			},
		};
	},
	clearColor: cgColors,
};
global.UITextField = function () {};
global.UITextFieldDelegate = function () {};
global.NSSearchPathDirectory = {
	LibraryDirectory: '',
	DeveloperDirectory: '',
	DesktopDirectory: '',
	DownloadsDirectory: '',
};
global.NativeScriptUtils = {
	createUIFont(descriptor: any) {
		return {};
	},
};
global.NSURLSessionConfiguration = {
	defaultSessionConfiguration: function () {
		return {};
	},
	ephemeralSessionConfiguration: function () {
		return {};
	},
};
global.NSURLSessionTaskDelegate = function () {};
global.NSOperationQueue = {
	mainQueue: {
		addOperationWithBlock(fn: Function) {
			if (fn) {
				fn();
			}
		},
	},
};
global.NSThread = {
	isMainThread: true,
};
global.CFRunLoopGetMain = function () {
	return {};
};
global.kCFRunLoopDefaultMode = 1;
global.CFRunLoopPerformBlock = function (runloop, kCFRunLoopDefaultMode, func) {};
global.CFRunLoopWakeUp = function (runloop) {};

global.NativeScriptGlobals = {
	events: {
		on: (args) => {},
		once: (args) => {},
		off: (args) => {},
		notify: (args) => {},
		hasListeners: (args) => {},
	},
	setLaunched: () => {},
};

global.CADisplayLink = function () {};
global.NSNotification = function () {};
global.UIApplicationDelegate = function () {};
global.UIApplicationDidFinishLaunchingNotification = 'UIApplicationDidFinishLaunchingNotification';
global.UIApplicationDidBecomeActiveNotification = 'UIApplicationDidBecomeActiveNotification';
global.UIApplicationDidEnterBackgroundNotification = 'UIApplicationDidEnterBackgroundNotification';
global.UIApplicationWillTerminateNotification = 'UIApplicationWillTerminateNotification';
global.UIApplicationDidReceiveMemoryWarningNotification = 'UIApplicationDidReceiveMemoryWarningNotification';
global.UIApplicationDidChangeStatusBarOrientationNotification = 'UIApplicationDidChangeStatusBarOrientationNotification';
global.UIResponder = function () {};
global.UIResponder.extend = function () {};
global.UIViewController = class UIViewController {
	_view = null;
	get view() {
		return (this._view ??= { setNeedsLayout() {} });
	}
	get viewIfLoaded() {
		return this._view;
	}
};
global.UIViewControllerTransitioningDelegate = function () {};
global.UINavigationControllerDelegate = function () {};
global.UINavigationController = function () {};
global.UINavigationControllerOperation = { Push: 1, Pop: 2 };
global.UIBarButtonItemStyle = { Plain: 0 };
global.UIBarButtonItem = { alloc: () => ({ initWithTitleStyleTargetAction: () => ({}) }) };
global.UIUserInterfaceIdiom = {
	Phone: 0,
	Pad: 1,
	TV: 2,
	CarPlay: 3,
	Mac: 4,
};
global.UIGestureRecognizer = function () {};
global.UIPanGestureRecognizer = function () {};
global.UIGestureRecognizerDelegate = function () {};
global.UIAdaptivePresentationControllerDelegate = function () {};
global.UIPopoverPresentationControllerDelegate = function () {};
global.UIAccessibilityIsVoiceOverRunning = () => false;
global.UIAccessibilityElementFocusedNotification = 'UIAccessibilityElementFocusedNotification';
global.UIAccessibilityFocusedElementKey = 'UIAccessibilityFocusedElementKey';
global.UIAccessibilityTraitNone = 0;
global.UIAccessibilityTraitButton = 1 << 0;
global.UIAccessibilityTraitLink = 1 << 1;
global.UIAccessibilityTraitImage = 1 << 2;
global.UIAccessibilityTraitSelected = 1 << 3;
global.UIAccessibilityTraitPlaysSound = 1 << 4;
global.UIAccessibilityTraitKeyboardKey = 1 << 5;
global.UIAccessibilityTraitStaticText = 1 << 6;
global.UIAccessibilityTraitSummaryElement = 1 << 7;
global.UIAccessibilityTraitNotEnabled = 1 << 8;
global.UIAccessibilityTraitUpdatesFrequently = 1 << 9;
global.UIAccessibilityTraitSearchField = 1 << 10;
global.UIAccessibilityTraitStartsMediaSession = 1 << 11;
global.UIAccessibilityTraitAdjustable = 1 << 12;
global.UIAccessibilityTraitAllowsDirectInteraction = 1 << 13;
global.UIAccessibilityTraitCausesPageTurn = 1 << 14;
global.UIAccessibilityTraitHeader = 1 << 15;
global.UIContentSizeCategoryDidChangeNotification = 'UIContentSizeCategoryDidChangeNotification';
global.UIContentSizeCategoryNewValueKey = 'UIContentSizeCategoryNewValueKey';
global.UIContentSizeCategoryExtraSmall = 0.5;
global.UIContentSizeCategorySmall = 0.7;
global.UIContentSizeCategoryMedium = 0.85;
global.UIContentSizeCategoryLarge = 1;
global.UIContentSizeCategoryExtraLarge = 1.15;
global.UIContentSizeCategoryExtraExtraLarge = 1.3;
global.UIContentSizeCategoryExtraExtraExtraLarge = 1.5;
global.UIContentSizeCategoryAccessibilityMedium = 2;
global.UIContentSizeCategoryAccessibilityLarge = 2.5;
global.UIContentSizeCategoryAccessibilityExtraLarge = 3;
global.UIContentSizeCategoryAccessibilityExtraExtraLarge = 3.5;
global.UIContentSizeCategoryAccessibilityExtraExtraExtraLarge = 4;
global.UIViewControllerAnimatedTransitioning = function () {};
// global.UIDocumentInteractionController = {
// 	interactionControllerWithURL(url: any) {
// 		return null;
// 	},
// };
// global.NSURL = {
// 	fileURLWithPath(path: string) {
// 		return null;
// 	},
// };
// declare class UIDocumentInteractionController extends NSObject implements UIActionSheetDelegate {

// 	static alloc(): UIDocumentInteractionController; // inherited from NSObject

// 	static interactionControllerWithURL(url: NSURL): UIDocumentInteractionController;

// 	static new(): UIDocumentInteractionController; // inherited from NSObject

// 	URL: NSURL;

// 	UTI: string;

// 	annotation: any;

// 	delegate: UIDocumentInteractionControllerDelegate;

// 	readonly gestureRecognizers: NSArray<UIGestureRecognizer>;

// 	readonly icons: NSArray<UIImage>;

// 	name: string;

// 	readonly debugDescription: string; // inherited from NSObjectProtocol

// 	readonly description: string; // inherited from NSObjectProtocol

// 	readonly hash: number; // inherited from NSObjectProtocol

// 	readonly isProxy: boolean; // inherited from NSObjectProtocol

// 	readonly superclass: typeof NSObject; // inherited from NSObjectProtocol

// 	readonly  // inherited from NSObjectProtocol

// 	actionSheetCancel(actionSheet: UIActionSheet): void;

// 	actionSheetClickedButtonAtIndex(actionSheet: UIActionSheet, buttonIndex: number): void;

// 	actionSheetDidDismissWithButtonIndex(actionSheet: UIActionSheet, buttonIndex: number): void;

// 	actionSheetWillDismissWithButtonIndex(actionSheet: UIActionSheet, buttonIndex: number): void;

// 	class(): typeof NSObject;

// 	conformsToProtocol(aProtocol: any /* Protocol */): boolean;

// 	didPresentActionSheet(actionSheet: UIActionSheet): void;

// 	dismissMenuAnimated(animated: boolean): void;

// 	dismissPreviewAnimated(animated: boolean): void;

// 	isEqual(object: any): boolean;

// 	isKindOfClass(aClass: typeof NSObject): boolean;

// 	isMemberOfClass(aClass: typeof NSObject): boolean;

// 	performSelector(aSelector: string): any;

// 	performSelectorWithObject(aSelector: string, object: any): any;

// 	performSelectorWithObjectWithObject(aSelector: string, object1: any, object2: any): any;

// 	presentOpenInMenuFromBarButtonItemAnimated(item: UIBarButtonItem, animated: boolean): boolean;

// 	presentOpenInMenuFromRectInViewAnimated(rect: CGRect, view: UIView, animated: boolean): boolean;

// 	presentOptionsMenuFromBarButtonItemAnimated(item: UIBarButtonItem, animated: boolean): boolean;

// 	presentOptionsMenuFromRectInViewAnimated(rect: CGRect, view: UIView, animated: boolean): boolean;

// 	presentPreviewAnimated(animated: boolean): boolean;

// 	respondsToSelector(aSelector: string): boolean;

// 	retainCount(): number;

// 	self(): this;

// 	willPresentActionSheet(actionSheet: UIActionSheet): void;
// }

// Example of a lifecycle hook
beforeAll(() => {
	console.log('Setting up tests...');
});

afterAll(() => {
	console.log('Cleaning up after tests...');
});

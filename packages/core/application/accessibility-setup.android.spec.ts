import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

vi.hoisted(() => {
	const listeners = new Map<string, Array<{ callback: Function; thisArg?: any }>>();
	(globalThis as any).NativeScriptGlobals.addEventWiring = () => {};
	(globalThis as any).NativeScriptGlobals.events = {
		on(eventName: string, callback: Function, thisArg?: any) {
			const list = listeners.get(eventName) ?? [];
			list.push({ callback, thisArg });
			listeners.set(eventName, list);
		},
		once(eventName: string, callback: Function, thisArg?: any) {
			const wrapper = (args: any) => {
				(globalThis as any).NativeScriptGlobals.events.off(eventName, wrapper, thisArg);
				callback.call(thisArg, args);
			};
			(globalThis as any).NativeScriptGlobals.events.on(eventName, wrapper, thisArg);
		},
		off(eventName: string, callback?: Function, thisArg?: any) {
			if (!callback) {
				listeners.delete(eventName);
				return;
			}
			const list = listeners.get(eventName);
			if (!list) return;
			listeners.set(
				eventName,
				list.filter((entry) => entry.callback !== callback || (thisArg !== undefined && entry.thisArg !== thisArg)),
			);
		},
		notify(args: { eventName: string }) {
			for (const entry of [...(listeners.get(args.eventName) ?? [])]) {
				entry.callback.call(entry.thisArg, args);
			}
		},
		hasListeners(eventName: string) {
			return (listeners.get(eventName)?.length ?? 0) > 0;
		},
	};
});

vi.mock('../utils/constants', () => ({
	SDK_VERSION: 33,
	supportsGlass: () => false,
}));

vi.mock('../utils', async (importOriginal) => {
	const actual = await importOriginal<typeof import('../utils')>();
	return {
		...actual,
		android: {
			resources: {
				getId: () => 123,
			},
		},
	};
});

vi.mock('./helpers', async () => import('./helpers.android'));

import { AccessibilityRole, AccessibilityState } from '../accessibility/accessibility-common';
import { Application, getAndroidAccessibilityManager, isAccessibilityServiceEnabled, updateAccessibilityProperties } from './application.android';
import { applyContentDescription, updateContentDescription } from './helpers.android';
import { setNativeApp } from './helpers-common';

function createFakeAndroidView() {
	let contentDescription: string | null = null;
	let delegate: any = null;
	const tags = new Map<any, any>();

	return {
		getContentDescription: vi.fn(() => contentDescription),
		setContentDescription: vi.fn((value: string | null) => {
			contentDescription = value;
		}),
		getAccessibilityDelegate: vi.fn(() => delegate),
		setAccessibilityDelegate: vi.fn((next: any) => {
			delegate = next;
		}),
		getTag: vi.fn((key: any) => tags.get(key) ?? null),
		setTag: vi.fn((key: any, value?: any) => {
			if (arguments.length === 2) {
				tags.set(key, value);
			}
		}),
		isAccessibilityHeading: vi.fn(() => false),
		clearFocus: vi.fn(),
	};
}

function createMockView(overrides: Record<string, any> = {}, children: any[] = []) {
	const nativeViewProtected = overrides.nativeViewProtected ?? createFakeAndroidView();
	const modals: any[] = overrides._modals ?? [];
	return {
		nativeViewProtected,
		eachChild(callback: (child: any) => boolean) {
			for (const child of children) {
				if (callback(child) === false) {
					break;
				}
			}
		},
		_getRootModalViews: () => modals,
		...overrides,
	};
}

function createFakeAccessibilityManager(initial: { enabled: boolean; touchExploration: boolean }) {
	const state = { ...initial };
	const stateListeners = new Set<any>();
	const touchListeners = new Set<any>();

	const manager = {
		isEnabled: vi.fn(() => state.enabled),
		isTouchExplorationEnabled: vi.fn(() => state.touchExploration),
		addAccessibilityStateChangeListener: vi.fn((listener: any) => stateListeners.add(listener)),
		removeAccessibilityStateChangeListener: vi.fn((listener: any) => stateListeners.delete(listener)),
		addTouchExplorationStateChangeListener: vi.fn((listener: any) => touchListeners.add(listener)),
		removeTouchExplorationStateChangeListener: vi.fn((listener: any) => touchListeners.delete(listener)),
		setState(enabled: boolean, touchExploration: boolean) {
			const enabledChanged = state.enabled !== enabled;
			const touchChanged = state.touchExploration !== touchExploration;
			state.enabled = enabled;
			state.touchExploration = touchExploration;
			if (enabledChanged) {
				for (const listener of [...stateListeners]) {
					listener.onAccessibilityStateChanged(enabled);
				}
			}
			if (touchChanged) {
				for (const listener of [...touchListeners]) {
					listener.onTouchExplorationStateChanged(touchExploration);
				}
			}
		},
		listenerCounts() {
			return { state: stateListeners.size, touch: touchListeners.size };
		},
	};

	return manager;
}

async function flushMicrotasks() {
	await Promise.resolve();
	await Promise.resolve();
}

describe('Android accessibility setup', () => {
	let manager: ReturnType<typeof createFakeAccessibilityManager>;
	let getSystemService: ReturnType<typeof vi.fn>;
	let rootView: any;
	let windows: Array<{ rootView?: any }>;

	function installManager(enabled: boolean, touchExploration: boolean) {
		manager = createFakeAccessibilityManager({ enabled, touchExploration });
		getSystemService = vi.fn(() => manager);
		setNativeApp({
			getApplicationContext: () => ({
				getSystemService,
			}),
		} as any);
	}

	beforeEach(() => {
		rootView = undefined;
		windows = [];
		vi.spyOn(Application, 'getRootView').mockImplementation(() => rootView);
		vi.spyOn(Application, '_getWindows').mockImplementation(() => windows as any);
		installManager(false, false);
	});

	afterEach(() => {
		Application.notify({
			eventName: Application.exitEvent,
			object: Application,
			android: { isFinishing: () => true },
		});
		vi.restoreAllMocks();
	});

	it('makes zero native calls on mount when no accessibility service is enabled', async () => {
		const plain = createMockView();
		const labeled = createMockView({ accessible: true, accessibilityRole: AccessibilityRole.Button, testID: 'submit' });

		updateAccessibilityProperties(plain as any);
		updateAccessibilityProperties(labeled as any);
		await flushMicrotasks();

		expect(plain.nativeViewProtected.setAccessibilityDelegate).not.toHaveBeenCalled();
		expect(plain.nativeViewProtected.getAccessibilityDelegate).not.toHaveBeenCalled();
		expect(plain.nativeViewProtected.setContentDescription).not.toHaveBeenCalled();
		expect(labeled.nativeViewProtected.setAccessibilityDelegate).not.toHaveBeenCalled();
		expect(labeled.nativeViewProtected.setContentDescription).not.toHaveBeenCalled();
	});

	it('caches the AccessibilityManager lookup and registers one listener pair', () => {
		expect(isAccessibilityServiceEnabled()).toBe(false);
		expect(getAndroidAccessibilityManager()).toBe(manager);
		expect(getAndroidAccessibilityManager()).toBe(manager);

		expect(getSystemService).toHaveBeenCalledTimes(1);
		expect(manager.listenerCounts()).toEqual({ state: 1, touch: 1 });
	});

	it('still updates contentDescription immediately on explicit property updates and avoids clearing unset views', () => {
		const plain = createMockView();
		expect(applyContentDescription(plain)).toBeNull();
		expect(plain.nativeViewProtected.setContentDescription).not.toHaveBeenCalled();

		const button = createMockView({ accessibilityLabel: 'Button1', _androidContentDescriptionUpdated: true });
		expect(updateContentDescription(button)).toBe('Button1');
		expect(button.nativeViewProtected.setContentDescription).toHaveBeenCalledTimes(1);
		expect(button.nativeViewProtected.setContentDescription).toHaveBeenLastCalledWith('Button1');

		button.accessibilityLabel = '';
		button._androidContentDescriptionUpdated = true;
		updateContentDescription(button);
		expect(button.nativeViewProtected.setContentDescription).toHaveBeenCalledTimes(2);
		expect(button.nativeViewProtected.setContentDescription).toHaveBeenLastCalledWith(null);

		button._androidContentDescriptionUpdated = true;
		updateContentDescription(button);
		expect(button.nativeViewProtected.setContentDescription).toHaveBeenCalledTimes(2);
	});

	it('skips contentDescription for TextBase views with default native content description', () => {
		const textView = createMockView({ text: 'Hello', _hasDefaultAccessibilityContentDescription: true });

		expect(applyContentDescription(textView)).toBeNull();
		expect(textView.nativeViewProtected.setContentDescription).not.toHaveBeenCalled();

		textView.accessibilityLabel = 'Custom';
		textView._androidContentDescriptionUpdated = true;
		expect(applyContentDescription(textView)).toBe('Custom. Hello');
		expect(textView.nativeViewProtected.setContentDescription).toHaveBeenCalledWith('Custom. Hello');
	});

	it('attaches delegate only to views that need it when a service is enabled without touch exploration', async () => {
		installManager(true, false);

		const plain = createMockView();
		const withTestId = createMockView({ testID: 'login-btn' });
		const withRole = createMockView({ accessibilityRole: AccessibilityRole.Button });

		updateAccessibilityProperties(plain as any);
		updateAccessibilityProperties(withTestId as any);
		updateAccessibilityProperties(withRole as any);
		await flushMicrotasks();

		expect(isAccessibilityServiceEnabled()).toBe(false);
		expect(plain.nativeViewProtected.setAccessibilityDelegate).not.toHaveBeenCalled();
		expect(plain.nativeViewProtected.setContentDescription).not.toHaveBeenCalled();

		expect(withTestId.nativeViewProtected.setAccessibilityDelegate).toHaveBeenCalledTimes(1);
		expect(withTestId.nativeViewProtected.getAccessibilityDelegate).not.toHaveBeenCalled();
		expect(withRole.nativeViewProtected.setAccessibilityDelegate).toHaveBeenCalledTimes(1);

		updateAccessibilityProperties(withTestId as any);
		await flushMicrotasks();
		expect(withTestId.nativeViewProtected.setAccessibilityDelegate).toHaveBeenCalledTimes(1);
		expect(withTestId.nativeViewProtected.getAccessibilityDelegate).toHaveBeenCalledTimes(1);

		// If external code replaces the delegate (e.g. ViewCompat.setAccessibilityDelegate), core restores it.
		const externalDelegate = {};
		withTestId.nativeViewProtected.setAccessibilityDelegate(externalDelegate);
		updateAccessibilityProperties(withTestId as any);
		await flushMicrotasks();
		expect(withTestId.nativeViewProtected.getAccessibilityDelegate()).not.toBe(externalDelegate);
		expect(withTestId.nativeViewProtected.setAccessibilityDelegate).toHaveBeenCalledTimes(3);
	});

	it('attaches delegate to all views when touch exploration is active without calling getAccessibilityDelegate or clearing contentDescription', async () => {
		installManager(true, true);

		const plain = createMockView();
		updateAccessibilityProperties(plain as any);
		await flushMicrotasks();

		expect(isAccessibilityServiceEnabled()).toBe(true);
		expect(plain.nativeViewProtected.setAccessibilityDelegate).toHaveBeenCalledTimes(1);
		expect(plain.nativeViewProtected.getAccessibilityDelegate).not.toHaveBeenCalled();
		expect(plain.nativeViewProtected.setContentDescription).not.toHaveBeenCalled();
	});

	it('backfills loaded views across windows and modals as accessibility level escalates from None -> Enabled -> TouchExploration', async () => {
		const primaryPlain = createMockView();
		const primaryTestId = createMockView({ testID: 'primary-cta' });
		const primaryCustomText = createMockView({ text: 'Mason text' });
		const secondWindowRole = createMockView({ accessibilityRole: AccessibilityRole.Switch, accessibilityState: AccessibilityState.Checked });
		const modalPlain = createMockView();
		const modalRole = createMockView({ accessible: true });
		const modalRoot = createMockView({}, [modalPlain, modalRole]);

		rootView = createMockView({ _modals: [modalRoot] }, [primaryPlain, primaryTestId, primaryCustomText]);
		windows = [{ rootView }, { rootView: createMockView({}, [secondWindowRole]) }];

		updateAccessibilityProperties(primaryPlain as any);
		updateAccessibilityProperties(primaryTestId as any);
		await flushMicrotasks();

		expect(primaryTestId.nativeViewProtected.setAccessibilityDelegate).not.toHaveBeenCalled();
		expect(primaryCustomText.nativeViewProtected.setContentDescription).not.toHaveBeenCalled();

		// Escalate None -> Enabled (e.g. UiAutomator / Switch Access / password manager)
		manager.setState(true, false);

		expect(primaryPlain.nativeViewProtected.setAccessibilityDelegate).not.toHaveBeenCalled();
		expect(modalPlain.nativeViewProtected.setAccessibilityDelegate).not.toHaveBeenCalled();

		expect(primaryTestId.nativeViewProtected.setAccessibilityDelegate).toHaveBeenCalledTimes(1);
		expect(secondWindowRole.nativeViewProtected.setAccessibilityDelegate).toHaveBeenCalledTimes(1);
		expect(modalRole.nativeViewProtected.setAccessibilityDelegate).toHaveBeenCalledTimes(1);
		expect(primaryCustomText.nativeViewProtected.setContentDescription).toHaveBeenCalledWith('Mason text');

		// Escalate Enabled -> TouchExploration (TalkBack)
		manager.setState(true, true);

		expect(primaryPlain.nativeViewProtected.setAccessibilityDelegate).toHaveBeenCalledTimes(1);
		expect(modalPlain.nativeViewProtected.setAccessibilityDelegate).toHaveBeenCalledTimes(1);
		// Previously attached views are not re-attached
		expect(primaryTestId.nativeViewProtected.setAccessibilityDelegate).toHaveBeenCalledTimes(1);
		expect(secondWindowRole.nativeViewProtected.setAccessibilityDelegate).toHaveBeenCalledTimes(1);
		expect(modalRole.nativeViewProtected.setAccessibilityDelegate).toHaveBeenCalledTimes(1);
	});

	it('resolves Android role class names lazily instead of eagerly on delegate creation', async () => {
		const buttonGetName = vi.spyOn((android.widget.Button as any).class, 'getName');
		const seekBarGetName = vi.spyOn((android.widget.SeekBar as any).class, 'getName');

		installManager(true, true);
		const view = createMockView({ accessibilityRole: AccessibilityRole.Button });
		updateAccessibilityProperties(view as any);
		await flushMicrotasks();

		expect(buttonGetName).not.toHaveBeenCalled();
		expect(seekBarGetName).not.toHaveBeenCalled();

		const delegate = view.nativeViewProtected.setAccessibilityDelegate.mock.calls[0][0];
		const info = {
			setViewIdResourceName: vi.fn(),
			getClassName: vi.fn(() => 'android.view.View'),
			setClassName: vi.fn(),
			setClickable: vi.fn(),
			setHeading: vi.fn(),
			setEnabled: vi.fn(),
			setSelected: vi.fn(),
			setFocusable: vi.fn(),
		};
		delegate.onInitializeAccessibilityNodeInfo(view.nativeViewProtected, info);

		expect(buttonGetName).toHaveBeenCalledTimes(1);
		expect(seekBarGetName).not.toHaveBeenCalled();
		expect(info.setClassName).toHaveBeenCalledWith('android.widget.Button');

		// Cached on subsequent calls
		delegate.onInitializeAccessibilityNodeInfo(view.nativeViewProtected, info);
		expect(buttonGetName).toHaveBeenCalledTimes(1);
	});

	it('cleans up accessibility listeners on finishing exitEvent and drops in-flight microtasks', async () => {
		installManager(true, true);
		const view = createMockView({ accessible: true });
		updateAccessibilityProperties(view as any);
		expect(manager.listenerCounts()).toEqual({ state: 1, touch: 1 });

		Application.notify({
			eventName: Application.exitEvent,
			object: Application,
			android: { isFinishing: () => true },
		});

		await flushMicrotasks();

		expect(manager.listenerCounts()).toEqual({ state: 0, touch: 0 });
		expect(getSystemService).toHaveBeenCalledTimes(1);
		expect(view.nativeViewProtected.setAccessibilityDelegate).not.toHaveBeenCalled();
	});
});

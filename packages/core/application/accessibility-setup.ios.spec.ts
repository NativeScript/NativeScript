import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

vi.hoisted(() => {
	const listeners = new Map<string, Array<{ callback: Function; thisArg?: any }>>();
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

import { Observable } from '../data/observable';
import { accessibilityBlurEvent, accessibilityFocusChangedEvent, accessibilityFocusEvent, AccessibilityRole } from '../accessibility/accessibility-common';
import { Application, isAccessibilityServiceEnabled, updateAccessibilityProperties } from './application.ios';
import { setupAccessibleView, teardownAccessibleView } from './helpers.ios';

function createMockIOSView(overrides: Record<string, any> = {}, children: any[] = []) {
	const tagSetter = vi.fn();
	const uiView: any = {
		accessibilityTraits: 0,
	};
	Object.defineProperty(uiView, 'tag', {
		get: () => 0,
		set: tagSetter,
		configurable: true,
	});

	const observable = new Observable();
	const modals: any[] = overrides._modals ?? [];

	return Object.assign(observable, {
		_domId: overrides._domId ?? 1,
		isLoaded: true,
		nativeViewProtected: uiView,
		tagSetter,
		eachChild(callback: (child: any) => boolean) {
			for (const child of children) {
				if (callback(child) === false) {
					break;
				}
			}
		},
		_getRootModalViews: () => modals,
		...overrides,
	});
}

describe('iOS accessibility setup', () => {
	let focusCallback: ((notification: any) => void) | undefined;
	let voiceOverStatusCallback: ((notification?: any) => void) | undefined;
	let voiceOverRunning: boolean;
	let rootView: any;
	let windows: Array<{ rootView?: any }>;
	let addObserverSpy: ReturnType<typeof vi.spyOn>;
	let removeObserverSpy: ReturnType<typeof vi.spyOn>;

	function postFocus(uiView: any) {
		focusCallback!({
			userInfo: {
				objectForKey: (key: string) => (key === UIAccessibilityFocusedElementKey ? uiView : null),
			},
		});
	}

	beforeEach(() => {
		focusCallback = undefined;
		voiceOverStatusCallback = undefined;
		voiceOverRunning = false;
		rootView = undefined;
		windows = [];

		(globalThis as any).UIAccessibilityIsVoiceOverRunning = () => voiceOverRunning;
		(globalThis as any).UIAccessibilityVoiceOverStatusDidChangeNotification = 'UIAccessibilityVoiceOverStatusDidChangeNotification';

		vi.spyOn(Application, 'getRootView').mockImplementation(() => rootView);
		vi.spyOn(Application, '_getWindows').mockImplementation(() => windows as any);
		addObserverSpy = vi.spyOn(Application.ios, 'addNotificationObserver').mockImplementation((name: string, cb: (notification: any) => void) => {
			if (name === UIAccessibilityElementFocusedNotification) {
				focusCallback = cb;
			} else if (name === UIAccessibilityVoiceOverStatusDidChangeNotification) {
				voiceOverStatusCallback = cb;
			}
			return { name } as any;
		});
		removeObserverSpy = vi.spyOn(Application.ios, 'removeNotificationObserver').mockImplementation(() => {});
	});

	afterEach(() => {
		Application.notify({ eventName: Application.exitEvent, object: Application });
		vi.restoreAllMocks();
	});

	it('does not write uiView.tag or attach focus observer for plain views when VoiceOver is off', () => {
		const view = createMockIOSView({ _domId: 42 });

		setupAccessibleView(view);

		expect(isAccessibilityServiceEnabled()).toBe(false);
		expect(view.tagSetter).not.toHaveBeenCalled();
		expect(focusCallback).toBeUndefined();
	});

	it('registers views on load while VoiceOver is active, resolves focus in O(1) without tree walks, and unregisters on unload', () => {
		voiceOverRunning = true;

		const primaryButton = createMockIOSView({ _domId: 10 });
		const secondWindowButton = createMockIOSView({ _domId: 20 });
		const modalButton = createMockIOSView({ _domId: 30 });
		const modalRoot = createMockIOSView({ _domId: 29 }, [modalButton]);

		rootView = createMockIOSView({ _domId: 1, _modals: [modalRoot] }, [primaryButton]);
		const secondWindowRoot = createMockIOSView({ _domId: 2 }, [secondWindowButton]);
		windows = [{ rootView }, { rootView: secondWindowRoot }];

		const rootWalkSpy = vi.spyOn(rootView, 'eachChild');

		setupAccessibleView(primaryButton);
		setupAccessibleView(secondWindowButton);
		setupAccessibleView(modalButton);
		expect(focusCallback).toBeTypeOf('function');

		const events: string[] = [];
		primaryButton.on(accessibilityFocusEvent, () => events.push('primary:focus'));
		primaryButton.on(accessibilityBlurEvent, () => events.push('primary:blur'));
		secondWindowButton.on(accessibilityFocusEvent, () => events.push('win2:focus'));
		secondWindowButton.on(accessibilityBlurEvent, () => events.push('win2:blur'));
		modalButton.on(accessibilityFocusChangedEvent, (args: any) => events.push(`modal:changed:${args.value}`));

		postFocus(primaryButton.nativeViewProtected);
		postFocus(secondWindowButton.nativeViewProtected);
		postFocus(modalButton.nativeViewProtected);
		postFocus(primaryButton.nativeViewProtected);

		// Non-NativeScript UIKit elements return in O(1) with zero tree walks.
		const systemElement = { accessibilityTraits: 0 };
		postFocus(systemElement);
		postFocus(systemElement);

		expect(rootWalkSpy).not.toHaveBeenCalled();
		expect(events).toEqual(['primary:focus', 'primary:blur', 'win2:focus', 'win2:blur', 'modal:changed:true', 'modal:changed:false', 'primary:focus']);
		expect(primaryButton.tagSetter).not.toHaveBeenCalled();
		expect(secondWindowButton.tagSetter).not.toHaveBeenCalled();
		expect(modalButton.tagSetter).not.toHaveBeenCalled();

		// Unloading removes the view from focus dispatch; reloading restores it.
		teardownAccessibleView(modalButton);
		postFocus(modalButton.nativeViewProtected);
		expect(events).toEqual(['primary:focus', 'primary:blur', 'win2:focus', 'win2:blur', 'modal:changed:true', 'modal:changed:false', 'primary:focus']);

		setupAccessibleView(modalButton);
		postFocus(modalButton.nativeViewProtected);
		expect(events).toEqual(['primary:focus', 'primary:blur', 'win2:focus', 'win2:blur', 'modal:changed:true', 'modal:changed:false', 'primary:focus', 'primary:blur', 'modal:changed:true']);
	});

	it('does not blacklist views focused while briefly unloaded and safely handles disposed/reused UIViews', () => {
		const sharedUIView: any = { accessibilityTraits: 0 };
		const disposedView = createMockIOSView({ _domId: 10, nativeViewProtected: sharedUIView, isLoaded: true, accessible: true });
		const liveReplacement = createMockIOSView({ _domId: 11, nativeViewProtected: sharedUIView, isLoaded: true, accessible: true });
		const transitioningView = createMockIOSView({ _domId: 12, isLoaded: true, accessible: true, accessibilityRole: AccessibilityRole.Button });

		updateAccessibilityProperties(disposedView as any);
		updateAccessibilityProperties(transitioningView as any);

		const events: string[] = [];
		disposedView.on(accessibilityFocusEvent, () => events.push('disposed:focus'));
		liveReplacement.on(accessibilityFocusEvent, () => events.push('live:focus'));
		transitioningView.on(accessibilityFocusEvent, () => events.push('transitioning:focus'));

		// Focus arriving while briefly unloaded (mid-navigation) is ignored without permanent negative caching.
		transitioningView.isLoaded = false;
		postFocus(transitioningView.nativeViewProtected);
		expect(events).toEqual([]);

		transitioningView.isLoaded = true;
		postFocus(transitioningView.nativeViewProtected);
		expect(events).toEqual(['transitioning:focus']);

		// Reusing the native UIView replaces the registration; tearing down the old view does not clobber the live one.
		disposedView.nativeViewProtected = null;
		updateAccessibilityProperties(liveReplacement as any);
		teardownAccessibleView(disposedView);
		postFocus(sharedUIView);
		expect(events).toEqual(['transitioning:focus', 'live:focus']);

		// Stale WeakMap entry whose owner lost nativeViewProtected is ignored and evicted.
		liveReplacement.nativeViewProtected = null;
		postFocus(sharedUIView);
		expect(events).toEqual(['transitioning:focus', 'live:focus']);
	});

	it('backfills already-loaded views once when VoiceOver turns on mid-session and cleans up observers on exit', () => {
		const plainButton = createMockIOSView({ _domId: 10 });
		const modalLabel = createMockIOSView({ _domId: 20 });
		const modalRoot = createMockIOSView({ _domId: 19 }, [modalLabel]);
		rootView = createMockIOSView({ _domId: 1, _modals: [modalRoot] }, [plainButton]);
		windows = [{ rootView }];

		// Loaded while VoiceOver is off: no focus observer yet.
		setupAccessibleView(plainButton);
		setupAccessibleView(modalLabel);
		expect(focusCallback).toBeUndefined();
		expect(voiceOverStatusCallback).toBeTypeOf('function');

		const rootWalkSpy = vi.spyOn(rootView, 'eachChild');

		// User enables VoiceOver mid-session.
		voiceOverRunning = true;
		voiceOverStatusCallback!();

		expect(isAccessibilityServiceEnabled()).toBe(true);
		expect(focusCallback).toBeTypeOf('function');
		expect(rootWalkSpy).toHaveBeenCalledTimes(1);

		const events: string[] = [];
		plainButton.on(accessibilityFocusEvent, () => events.push('plain:focus'));
		modalLabel.on(accessibilityFocusEvent, () => events.push('modal:focus'));

		// Subsequent focuses are O(1) with no additional tree walks.
		postFocus(plainButton.nativeViewProtected);
		postFocus(modalLabel.nativeViewProtected);
		expect(rootWalkSpy).toHaveBeenCalledTimes(1);
		expect(events).toEqual(['plain:focus', 'modal:focus']);

		// Exit cleans up both notification observers.
		Application.notify({ eventName: Application.exitEvent, object: Application });
		expect(removeObserverSpy).toHaveBeenCalledTimes(addObserverSpy.mock.calls.length);
	});
});

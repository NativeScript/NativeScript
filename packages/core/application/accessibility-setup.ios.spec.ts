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
import { Application, updateAccessibilityProperties } from './application.ios';
import { setupAccessibleView } from './helpers.ios';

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
	let rootView: any;
	let windows: Array<{ rootView?: any }>;

	beforeEach(() => {
		focusCallback = undefined;
		rootView = undefined;
		windows = [];
		vi.spyOn(Application, 'getRootView').mockImplementation(() => rootView);
		vi.spyOn(Application, '_getWindows').mockImplementation(() => windows as any);
		vi.spyOn(Application.ios, 'addNotificationObserver').mockImplementation((name: string, cb: (notification: any) => void) => {
			if (name === UIAccessibilityElementFocusedNotification) {
				focusCallback = cb;
			}
			return {} as any;
		});
		vi.spyOn(Application.ios, 'removeNotificationObserver').mockImplementation(() => {});
	});

	afterEach(() => {
		Application.notify({ eventName: Application.exitEvent, object: Application });
		vi.restoreAllMocks();
	});

	it('does not write uiView.tag on setupAccessibleView', () => {
		const view = createMockIOSView({ _domId: 42 });

		setupAccessibleView(view);

		expect(view.tagSetter).not.toHaveBeenCalled();
	});

	it('resolves accessible views in O(1) via WeakMap and falls back with caching for plain views across windows and modals', () => {
		const primaryButton = createMockIOSView({ _domId: 10, accessible: true, accessibilityRole: AccessibilityRole.Button });
		const secondWindowButton = createMockIOSView({ _domId: 20, accessible: true, accessibilityRole: AccessibilityRole.Button });
		const modalButton = createMockIOSView({ _domId: 30, accessible: true, accessibilityRole: AccessibilityRole.Button });
		const modalRoot = createMockIOSView({ _domId: 29 }, [modalButton]);

		rootView = createMockIOSView({ _domId: 1, _modals: [modalRoot] }, [primaryButton]);
		const secondWindowRoot = createMockIOSView({ _domId: 2 }, [secondWindowButton]);
		windows = [{ rootView }, { rootView: secondWindowRoot }];

		const rootWalkSpy = vi.spyOn(rootView, 'eachChild');

		updateAccessibilityProperties(primaryButton as any);
		expect(focusCallback).toBeTypeOf('function');

		const events: string[] = [];
		primaryButton.on(accessibilityFocusEvent, () => events.push('primary:focus'));
		primaryButton.on(accessibilityBlurEvent, () => events.push('primary:blur'));
		secondWindowButton.on(accessibilityFocusEvent, () => events.push('win2:focus'));
		secondWindowButton.on(accessibilityBlurEvent, () => events.push('win2:blur'));
		modalButton.on(accessibilityFocusChangedEvent, (args: any) => events.push(`modal:changed:${args.value}`));

		const postFocus = (uiView: any) => {
			focusCallback!({
				userInfo: {
					objectForKey: (key: string) => (key === UIAccessibilityFocusedElementKey ? uiView : null),
				},
			});
		};

		// primaryButton called updateAccessibilityProperties -> O(1) hit, zero tree walk.
		postFocus(primaryButton.nativeViewProtected);
		expect(rootWalkSpy).not.toHaveBeenCalled();

		// Plain views that never called updateAccessibilityProperties fall back once and are cached.
		postFocus(secondWindowButton.nativeViewProtected);
		postFocus(modalButton.nativeViewProtected);
		const walksAfterFirstPlainFocus = rootWalkSpy.mock.calls.length;
		expect(walksAfterFirstPlainFocus).toBeGreaterThan(0);

		// Repeat focus on cached plain view hits WeakMap with zero additional tree walk.
		postFocus(primaryButton.nativeViewProtected);
		postFocus(modalButton.nativeViewProtected);
		expect(rootWalkSpy.mock.calls.length).toBe(walksAfterFirstPlainFocus);

		expect(events).toEqual(['primary:focus', 'primary:blur', 'win2:focus', 'win2:blur', 'modal:changed:true', 'modal:changed:false', 'primary:focus', 'primary:blur', 'modal:changed:true']);
		expect(primaryButton.tagSetter).not.toHaveBeenCalled();
		expect(secondWindowButton.tagSetter).not.toHaveBeenCalled();
		expect(modalButton.tagSetter).not.toHaveBeenCalled();
	});
});

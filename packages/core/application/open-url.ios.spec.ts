import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { Observable } from '../data/observable';
import { iOSApplication } from './application.ios';
import type { OpenURLEventData } from './application-interfaces';

/**
 * `vitest.setup.ts` installs a `NativeScriptGlobals` whose event bus methods are no-ops, and
 * `ApplicationCommon` binds them per instance. Swapping in a real Observable before each
 * Application is constructed is what makes its events observable at all.
 */
function installApplicationEventBus(): Observable {
	const events = new Observable();
	const bus = (global.NativeScriptGlobals as any).events;

	bus.on = events.on.bind(events);
	bus.once = events.once.bind(events);
	bus.off = events.off.bind(events);
	bus.notify = events.notify.bind(events);
	bus.hasListeners = events.hasListeners.bind(events);

	return events;
}

/** A notification center that delivers posts to the observers the application registers. */
function installNotificationCenter() {
	const observers = new Map<string, Array<{ observer: any; selector: string }>>();
	const posted: string[] = [];
	vi.stubGlobal('NSNotificationCenter', {
		defaultCenter: {
			addObserverSelectorNameObject(observer: any, selector: string, name: string) {
				const list = observers.get(name) ?? [];
				list.push({ observer, selector });
				observers.set(name, list);
			},
			postNotificationNameObject(name: string) {
				posted.push(name);
			},
		},
	});

	const deliver = (name: string, userInfo: Record<string, any> | null) => {
		const notification = { name, userInfo: userInfo && { objectForKey: (key: string) => userInfo[key] } };
		for (const { observer, selector } of observers.get(name) ?? []) {
			observer[selector](notification);
		}
	};

	return { posted, deliver };
}

describe('openURL event', () => {
	let app: iOSApplication;
	let center: ReturnType<typeof installNotificationCenter>;
	let events: OpenURLEventData[];

	beforeEach(() => {
		installApplicationEventBus();
		center = installNotificationCenter();
		vi.stubGlobal('NSURL', { URLWithString: (absoluteString: string) => ({ absoluteString }) });
		app = new iOSApplication();
		events = [];
		app.on('openURL', (args: OpenURLEventData) => events.push(args));
	});

	afterEach(() => {
		vi.restoreAllMocks();
		vi.unstubAllGlobals();
		installApplicationEventBus();
	});

	it('is raised for each URL SwiftUI hands to the runtime', () => {
		center.deliver('NativeScriptOpenURL', { url: 'myapp://pair?code=1' });
		center.deliver('NativeScriptOpenURL', { url: 'https://example.com/a' });

		expect(events.map((e) => e.urlString)).toEqual(['myapp://pair?code=1', 'https://example.com/a']);
		expect(events[0].eventName).toBe(app.openURLEvent);
		expect(events[0].object).toBe(app);
		expect(events[0].url.absoluteString).toBe('myapp://pair?code=1');
	});

	it('ignores a notification without a URL', () => {
		center.deliver('NativeScriptOpenURL', null);
		center.deliver('NativeScriptOpenURL', {});

		expect(events).toHaveLength(0);
	});

	it('tells SwiftUI to deliver held URLs once the app runs inside a running app', () => {
		// No root view: the embedded start stops before touching windows.
		vi.spyOn(app as any, 'createRootView').mockReturnValue(null);
		// The embedded start also schedules the `displayed` display link.
		vi.spyOn(app, 'setMaxRefreshRate').mockImplementation(() => {});

		expect(center.posted).not.toContain('NativeScriptOpenURLReady');

		(app as any).runAsEmbeddedApp();

		expect(center.posted).toEqual(['NativeScriptOpenURLReady']);
	});
});

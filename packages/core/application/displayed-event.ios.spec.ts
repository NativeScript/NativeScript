import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { Observable } from '../data/observable';
import { iOSApplication } from './application.ios';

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

interface FakeDisplayLink {
	target: any;
	selector: string;
	invalidated: boolean;
	invalidate(): void;
	addToRunLoopForMode(): void;
}

/** Records every CADisplayLink created so a spec can drive their frame callbacks. */
function installFakeDisplayLinks(): FakeDisplayLink[] {
	const links: FakeDisplayLink[] = [];
	vi.stubGlobal('CADisplayLink', {
		displayLinkWithTargetSelector(target: any, selector: string) {
			const link: FakeDisplayLink = {
				target,
				selector,
				invalidated: false,
				invalidate() {
					this.invalidated = true;
				},
				addToRunLoopForMode() {},
			};
			links.push(link);
			return link;
		},
	});
	vi.stubGlobal('NSRunLoop', { mainRunLoop: {} });
	vi.stubGlobal('NSDefaultRunLoopMode', 'NSDefaultRunLoopMode');
	vi.stubGlobal('UITrackingRunLoopMode', 'UITrackingRunLoopMode');
	vi.stubGlobal('CAFrameRateRangeMake', (minimum: number, maximum: number, preferred: number) => ({ minimum, maximum, preferred }));
	vi.stubGlobal('SDK_VERSION', 17);
	return links;
}

function tick(link: FakeDisplayLink) {
	link.target[link.selector](link);
}

describe('displayed event', () => {
	let app: iOSApplication;
	let links: FakeDisplayLink[];
	let displayed: number;

	beforeEach(() => {
		installApplicationEventBus();
		links = installFakeDisplayLinks();
		app = new iOSApplication();
		displayed = 0;
		app.on('displayed', () => displayed++);
	});

	afterEach(() => {
		vi.restoreAllMocks();
		vi.unstubAllGlobals();
		installApplicationEventBus();
	});

	it('is raised on the first frame when the runtime starts inside a running app', () => {
		// No root view: the embedded start stops before touching windows.
		vi.spyOn(app as any, 'createRootView').mockReturnValue(null);
		// The embedded start also posts the openURL ready notification.
		vi.stubGlobal('NSNotificationCenter', {
			defaultCenter: { addObserverSelectorNameObject() {}, postNotificationNameObject() {} },
		});

		(app as any).runAsEmbeddedApp();

		expect(links).toHaveLength(1);
		expect(displayed).toBe(0);

		tick(links[0]);

		expect(displayed).toBe(1);
		expect(app.displayedOnce).toBe(true);
	});

	it('is raised once when the refresh rate is set again before the first frame', () => {
		app.setMaxRefreshRate();
		app.setMaxRefreshRate({ max: 60 });

		expect(links).toHaveLength(1);

		tick(links[0]);

		expect(displayed).toBe(1);
	});

	it('is raised once even if a display link fires again', () => {
		app.setMaxRefreshRate();
		const [link] = links;

		tick(link);
		tick(link);

		expect(displayed).toBe(1);
		expect(link.invalidated).toBe(true);
	});

	it('is not scheduled again once the first frame has been displayed', () => {
		app.setMaxRefreshRate();
		tick(links[0]);

		app.setMaxRefreshRate();

		expect(links).toHaveLength(1);
		expect(displayed).toBe(1);
	});
});

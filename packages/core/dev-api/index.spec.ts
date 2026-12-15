import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { CoreTypes } from '../core-types';
import { Observable } from '../data/observable';
import type { View } from '../ui/core/view';
import type { ViewBase } from '../ui/core/view-base';
import { NativeWindow } from '../native-window/native-window-common';
import { WindowBase } from '../native-window/window-base';
import { ApplicationCommon } from '../application/application-common';
import { setActiveWindow } from '../application/helpers-common';
import { createDevApi, installDevApi } from '.';

// `vitest.setup.ts` gives Application no-op event methods; a real Observable makes them work.
function installApplicationEventBus(): void {
	const events = new Observable();
	const bus = (global.NativeScriptGlobals as any).events;
	bus.on = events.on.bind(events);
	bus.once = events.once.bind(events);
	bus.off = events.off.bind(events);
	bus.notify = events.notify.bind(events);
	bus.hasListeners = events.hasListeners.bind(events);
}

class TestApplication extends ApplicationCommon {
	rootView: View;

	getRootView(): View {
		return this.rootView;
	}

	getOrientation(): 'portrait' | 'landscape' | 'unknown' {
		return 'portrait';
	}

	getSystemAppearance(): 'dark' | 'light' | null {
		return 'light';
	}

	getLayoutDirection(): CoreTypes.LayoutDirectionType | null {
		return CoreTypes.LayoutDirection.ltr;
	}
}

class TestWindow extends NativeWindow {
	protected _setNativeContent(view: View): void {}

	protected _getOrientation(): 'portrait' | 'landscape' | 'unknown' {
		return 'portrait';
	}

	protected _getSystemAppearance(): 'light' | 'dark' | null {
		return 'light';
	}

	protected _getLayoutDirection(): CoreTypes.LayoutDirectionType | null {
		return CoreTypes.LayoutDirection.ltr;
	}

	close(): void {}
}

class TemplateWindow extends WindowBase {
	constructor(id: string) {
		super(id, false, 'carplay');
	}

	close(): void {}
}

const openModals: View[] = [];

function fakeView(name: string, extra: Record<string, unknown> = {}): View {
	return {
		name,
		isLoaded: false,
		cssClasses: new Set<string>(),
		callUnloaded() {},
		_tearDownUI() {},
		_onRootViewReset() {},
		_getRootModalViews: () => openModals,
		...extra,
	} as unknown as View;
}

function fakeModal(name: string, window: NativeWindow | undefined): View {
	return fakeView(name, { getNativeWindow: () => window });
}

describe('nscore dev API', () => {
	let app: TestApplication;

	beforeEach(() => {
		installApplicationEventBus();
		app = new TestApplication();
		setActiveWindow(undefined);
		openModals.length = 0;
	});

	afterEach(() => {
		installApplicationEventBus();
		setActiveWindow(undefined);
	});

	describe('getWindows', () => {
		it('lists the windows that carry a view tree, primary first', () => {
			const secondary = new TestWindow('b', false);
			const primary = new TestWindow('a', true);
			const embedded = new TestWindow('c', false, 'embedded');
			app._registerWindow(secondary);
			app._registerWindow(primary);
			app._registerWindow(embedded);
			app._registerWindow(new TemplateWindow('carplay') as unknown as NativeWindow);
			const primaryRoot = fakeView('primary-root');
			primary._adoptRootView(primaryRoot);

			const windows = createDevApi(app).getWindows();

			expect(windows.map((info) => info.window)).toEqual([primary, secondary, embedded]);
			expect(windows[0].rootView).toBe(primaryRoot);
			expect(windows[1].rootView).toBeNull();
		});

		it("reports each window's own modals", () => {
			const first = new TestWindow('a', true);
			const second = new TestWindow('b');
			app._registerWindow(first);
			app._registerWindow(second);
			first._adoptRootView(fakeView('first-root'));
			second._adoptRootView(fakeView('second-root'));
			const firstModal = fakeModal('first-modal', first);
			const secondModal = fakeModal('second-modal', second);
			const nestedModal = fakeModal('nested-modal', first);
			openModals.push(firstModal, secondModal, nestedModal);

			const [firstInfo, secondInfo] = createDevApi(app).getWindows();

			expect(firstInfo.modals).toEqual([firstModal, nestedModal]);
			expect(secondInfo.modals).toEqual([secondModal]);
		});

		it('falls back to the application root view while no window is registered', () => {
			app.rootView = fakeView('root');
			const modal = fakeModal('modal', undefined);
			openModals.push(modal);

			expect(createDevApi(app).getWindows()).toEqual([{ window: null, rootView: app.rootView, modals: [modal] }]);
		});

		it('is empty with neither a window nor a root view', () => {
			expect(createDevApi(app).getWindows()).toEqual([]);
		});
	});

	it("returns the view's binding context", () => {
		const context = { greeting: 'hi' };

		expect(createDevApi(app).getBindingContext({ bindingContext: context } as unknown as ViewBase)).toBe(context);
	});

	describe('events', () => {
		it('raises windowOpen and windowClose for windows that carry a view tree', () => {
			const api = createDevApi(app);
			const seen: string[] = [];
			api.on('windowOpen', ({ window }) => seen.push(`open ${window.id}`));
			api.on('windowClose', ({ window }) => seen.push(`close ${window.id}`));
			const window = new TestWindow('a', true);
			const carPlay = new TemplateWindow('carplay') as unknown as NativeWindow;

			app._registerWindow(window);
			app._registerWindow(carPlay);
			window._surfaceGone = true;
			app._unregisterWindow(window);

			expect(seen).toEqual(['open a', 'close a']);
		});

		it('raises contentLoaded for windows open before and after the first listener', () => {
			const early = new TestWindow('early', true);
			app._registerWindow(early);
			const api = createDevApi(app);
			const seen: Array<[string, View]> = [];
			api.on('contentLoaded', ({ window, rootView }) => seen.push([window.id, rootView]));
			const late = new TestWindow('late');
			app._registerWindow(late);
			const earlyRoot = fakeView('early-root');
			const lateRoot = fakeView('late-root');

			early._adoptRootView(earlyRoot);
			late._adoptRootView(lateRoot);

			expect(seen).toEqual([
				['early', earlyRoot],
				['late', lateRoot],
			]);
		});

		it('stops calling a listener once it is removed', () => {
			const api = createDevApi(app);
			const seen: string[] = [];
			const off = api.on('windowOpen', ({ window }) => seen.push(window.id));

			app._registerWindow(new TestWindow('a', true));
			off();
			app._registerWindow(new TestWindow('b'));

			expect(seen).toEqual(['a']);
		});

		it('keeps calling the other listeners when one throws', () => {
			const api = createDevApi(app);
			const seen: string[] = [];
			const originalError = console.error;
			console.error = () => {};
			try {
				api.on('windowOpen', () => {
					throw new Error('tool bug');
				});
				api.on('windowOpen', ({ window }) => seen.push(window.id));

				app._registerWindow(new TestWindow('a', true));
			} finally {
				console.error = originalError;
			}

			expect(seen).toEqual(['a']);
		});
	});

	it('publishes the API once as globalThis.nscore', () => {
		const previous = global.nscore;
		try {
			global.nscore = undefined;
			installDevApi(app);
			const published = global.nscore;
			installDevApi(new TestApplication());

			expect(published?.apiVersion).toBe(1);
			expect(global.nscore).toBe(published);
		} finally {
			global.nscore = previous;
		}
	});
});

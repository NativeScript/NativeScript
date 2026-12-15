import type { ApplicationCommon } from '../application/application-common';
import type { NativeWindow } from '../native-window';
import type { NativeWindowEventData, WindowCloseEventData, WindowOpenEventData } from '../native-window/native-window-interfaces';
import type { View } from '../ui/core/view';
import type { ViewBase } from '../ui/core/view-base';

/** A window that carries a view tree, as reported by `nscore`. */
export interface NsCoreWindowInfo {
	/** `null` when no window is registered yet and the root view came from `Application.getRootView()`. */
	readonly window: NativeWindow | null;
	readonly rootView: View | null;
	/** The modal views shown over this window, in the order they were opened. */
	readonly modals: View[];
}

export interface NsCoreEvents {
	windowOpen: { window: NativeWindow };
	windowClose: { window: NativeWindow };
	/** Raised when a window's root view was set or replaced. */
	contentLoaded: { window: NativeWindow; rootView: View | null };
}

/**
 * Development-mode API of `@nativescript/core`, published as `globalThis.nscore`.
 *
 * Meant for tools that run inside the app without importing core - debuggers, inspectors,
 * framework devtools - and for poking at a running app from a console. It is only published
 * in development builds (`__DEV__`).
 */
export interface NativeScriptCoreDevApi {
	/** Bumped on breaking changes to this interface. */
	readonly apiVersion: 1;

	/** The open windows that carry a view tree, the primary window first. */
	getWindows(): NsCoreWindowInfo[];

	/** The binding context in effect for `view`. Tools should read it here, not from the view. */
	getBindingContext(view: ViewBase): any;

	/** Returns a function that removes the listener. */
	on<K extends keyof NsCoreEvents>(event: K, callback: (data: NsCoreEvents[K]) => void): () => void;
}

const VIEW_WINDOW_ROLES = ['application', 'embedded'];

type Listener = (data: unknown) => void;

function modalsOf(rootView: View | null, window: NativeWindow | null): View[] {
	const modals = (rootView?._getRootModalViews?.() ?? []) as View[];
	return window ? modals.filter((modal) => modal.getNativeWindow?.() === window) : [...modals];
}

export function createDevApi(app: ApplicationCommon): NativeScriptCoreDevApi {
	const listeners = new Map<string, Set<Listener>>();
	let watching = false;

	const emit = <K extends keyof NsCoreEvents>(event: K, data: NsCoreEvents[K]) => {
		for (const callback of [...(listeners.get(event) ?? [])]) {
			try {
				callback(data);
			} catch (error) {
				console.error(`nscore: a "${event}" listener threw`, error);
			}
		}
	};

	const onContentLoaded = (args: NativeWindowEventData) => {
		emit('contentLoaded', { window: args.window, rootView: args.window.rootView ?? null });
	};

	const watchWindow = (window: NativeWindow) => {
		if (VIEW_WINDOW_ROLES.indexOf(window.role) !== -1) {
			window.on('contentLoaded', onContentLoaded);
		}
	};

	// Application and window events are only subscribed once a tool listens, so an app no
	// tool inspects pays nothing beyond the global itself.
	const startWatching = () => {
		if (watching) {
			return;
		}
		watching = true;
		app.getWindows().forEach(watchWindow);
		app.on(app.windowOpenEvent, (args: WindowOpenEventData) => {
			watchWindow(args.window);
			if (VIEW_WINDOW_ROLES.indexOf(args.window.role) !== -1) {
				emit('windowOpen', { window: args.window });
			}
		});
		app.on(app.windowCloseEvent, (args: WindowCloseEventData) => {
			if (VIEW_WINDOW_ROLES.indexOf(args.window.role) !== -1) {
				emit('windowClose', { window: args.window });
			}
		});
	};

	return {
		apiVersion: 1,

		getWindows() {
			const windows = app.getWindows();
			if (!windows.length) {
				const rootView = app.getRootView() ?? null;
				return rootView ? [{ window: null, rootView, modals: modalsOf(rootView, null) }] : [];
			}

			return [...windows]
				.sort((a, b) => Number(b.isPrimary) - Number(a.isPrimary))
				.map((window) => {
					const rootView = window.rootView ?? null;
					return { window, rootView, modals: modalsOf(rootView, window) };
				});
		},

		getBindingContext(view) {
			return view?.bindingContext;
		},

		on(event, callback) {
			startWatching();
			const set = listeners.get(event) ?? new Set<Listener>();
			set.add(callback as Listener);
			listeners.set(event, set);
			return () => {
				set.delete(callback as Listener);
			};
		},
	};
}

/**
 * Publishes `globalThis.nscore` for `app`. Development builds only.
 */
export function installDevApi(app: ApplicationCommon): void {
	if (!global.nscore) {
		global.nscore = createDevApi(app);
	}
}

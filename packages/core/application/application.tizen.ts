import { ApplicationCommon } from './application-common';
import type { NavigationEntry } from '../ui/frame/frame-interfaces';
import type { View } from '../ui/core/view';
import { getAppMainEntry, setAppMainEntry, setApplicationPropertiesCallback, setRootView, setToggleApplicationEventListenersCallback } from './helpers-common';
import { CoreTypes } from '../core-types';
import { focusedView, focusFirst, OK_KEY, getWindowOrientation, goBack, relayoutRoots, resetWindowSize, topRoot } from './window-helper.tizen';
import { callWindow, EventKind, Op, setWindowEventHandler } from '../utils/nui.tizen';
import type { NativeWindow, NativeWindowEventData } from '../native-window';
import { NativeWindowEvents } from '../native-window/native-window-interfaces';
import { TizenNativeWindow } from '../native-window/native-window.tizen';

const BLACK = 0xff000000;
const ARROW = /^(Up|Down|Left|Right)$/;
/** LowMemoryStatus.SoftWarning, which HardWarning is above */
const LOW_MEMORY = 2;
const BACK = /^(XF86Back|Back|Escape|BackSpace)$/;

export class TizenApplication extends ApplicationCommon {
	/** Back on the remote. Set `cancel` to handle it. */
	readonly backPressedEvent = 'backPressed';
	/** Every key of the remote: `key` is Tizen's name of it, `pressed` is false when it's released. */
	readonly remoteKeyEvent = 'remoteKey';

	private _rootView: View;

	getRootView(): View {
		return this._rootView;
	}

	get tizen() {
		return this;
	}

	getNativeApplication(): any {
		return Tizen.Applications.Application.Current;
	}

	run(entry?: string | NavigationEntry): void {
		if (this.started) {
			throw new Error('Application is already started.');
		}
		this.started = true;
		setAppMainEntry(typeof entry === 'string' ? { moduleName: entry } : entry);

		callWindow(Op.WindowStart);
		callWindow(Op.WindowColor, BLACK);
		this.notifyReady();

		const primaryWindow = new TizenNativeWindow();
		setWindowEventHandler((kind, value, text) => {
			if (kind === EventKind.Key) {
				return this._onKey(text, !!value);
			} else if (kind === EventKind.Resized) {
				this._resized(primaryWindow);
			} else if (kind === EventKind.Visibility) {
				this._setForeground(!!value);
			}
		});
		this.getNativeApplication().add_LowMemory((_sender: any, event: any) => {
			if (event.LowMemoryStatus >= LOW_MEMORY) {
				this.notify({ eventName: this.lowMemoryEvent, object: this, tizen: this } as any);
			}
		});
		this._registerWindow(primaryWindow);
		primaryWindow._notifyEvent(NativeWindowEvents.attached);
		primaryWindow.on(NativeWindowEvents.contentLoaded, (data: NativeWindowEventData) => this._adoptRootView(data.window.rootView, primaryWindow));
		this._resolveWindowContent(primaryWindow, { window: primaryWindow, isPrimary: true });
	}

	private _adoptRootView(rootView: View, window: NativeWindow): void {
		if (rootView) {
			this._rootView = rootView;
			setRootView(rootView);
			this.initRootView(rootView, window);
		}
	}

	resetRootView(entry?: NavigationEntry | string): void {
		super.resetRootView(entry);
		this.primaryWindow?.setContent(this.createRootView());
	}

	/** Returns whether NUI shouldn't see the key. */
	private _onKey(key: string, pressed: boolean): boolean {
		this.notify({ eventName: this.remoteKeyEvent, object: this, tizen: this, key, pressed } as any);
		const focused = focusedView() as any;
		for (let view = focused; view; view = view.parent) {
			if (view._onRemoteKey?.(key, pressed)) {
				return true;
			}
		}
		if (focused?._takesText()) {
			return false;
		}
		// for OK on release: if the press moved the focus, the release would tap the new view
		if (!focused && (pressed ? ARROW : OK_KEY).test(key) && topRoot() && focusFirst(topRoot())) {
			return true;
		}
		if (OK_KEY.test(key)) {
			if (focused?.isEnabled) {
				focused._onOkKey(pressed);
			}
			return !!focused;
		}
		if (BACK.test(key)) {
			if (pressed) {
				this._back();
			}
			return true;
		}
		return false;
	}

	private _back(): void {
		const args = { eventName: this.backPressedEvent, object: this, tizen: this, cancel: false };
		this.notify(args as any);
		if (args.cancel) {
			return;
		}
		const top = topRoot() as any;
		if (top && top !== this._rootView) {
			top.closeModal();
			return;
		}
		if (!goBack()) {
			this.notifyExit();
			callWindow(Op.Exit);
		}
	}

	private _resized(window: TizenNativeWindow): void {
		resetWindowSize();
		window._updateOrientation();
		this.setOrientation(window.orientation());
		relayoutRoots();
	}

	private _setForeground(foreground: boolean): void {
		if (foreground === !this.suspended && foreground === !this.inBackground) {
			return;
		}
		this.primaryWindow?._notifyEvent(foreground ? NativeWindowEvents.foreground : NativeWindowEvents.background);
		if (foreground) {
			this.setSuspended(false);
			this.setInBackground(false);
		} else {
			this.setInBackground(true);
			this.setSuspended(true);
		}
	}

	protected getOrientation(): 'portrait' | 'landscape' | 'unknown' {
		return getWindowOrientation();
	}

	protected getSystemAppearance(): 'dark' | 'light' | null {
		return 'dark';
	}

	protected getLayoutDirection(): CoreTypes.LayoutDirectionType | null {
		return CoreTypes.LayoutDirection.ltr;
	}
}

export const Application: TizenApplication = new TizenApplication();

export function getCurrentFontScale(): number {
	return 1;
}

global.__onLiveSyncCore = function (context?: ModuleContext) {
	const entry = getAppMainEntry();
	const rootChanged = !!(context?.path && entry?.moduleName && context.path.includes(entry.moduleName) && context.type !== 'style');
	const rootView = Application.getRootView();
	if (rootChanged || (rootView && !rootView._onLivesync(context))) {
		Application.resetRootView(entry);
	}
};

const applicationEvents: string[] = [Application.orientationChangedEvent, Application.systemAppearanceChangedEvent];
setToggleApplicationEventListenersCallback((toAdd: boolean, callback: (args: any) => void) => {
	for (const eventName of applicationEvents) {
		if (toAdd) {
			Application.on(eventName, callback);
		} else {
			Application.off(eventName, callback);
		}
	}
});

setApplicationPropertiesCallback(() => ({
	orientation: Application.orientation(),
	systemAppearance: Application.systemAppearance(),
}));

export * from './application-common';
export * from './application-interfaces';

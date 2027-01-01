import { ApplicationCommon } from './application-common';
import type { NavigationEntry } from '../ui/frame/frame-interfaces';
import type { View } from '../ui/core/view';
import { getAppMainEntry, setAppMainEntry, setApplicationPropertiesCallback, setRootView, setToggleApplicationEventListenersCallback } from './helpers-common';
import { CoreTypes } from '../core-types';
import { focusedView, getWindow, getWindowOrientation, goBack, relayoutRoots, resetWindowSize, topRoot } from './window-helper.tizen';
import type { NativeWindow, NativeWindowEventData } from '../native-window';
import { NativeWindowEvents } from '../native-window/native-window-interfaces';
import { TizenNativeWindow } from '../native-window/native-window.tizen';

const BACK = /^(XF86Back|Back|Escape|BackSpace)$/;
const OK = /^(Return|Select|KP_Enter)$/;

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

		const window = getWindow();
		window.BackgroundColor = Tizen.NUI.Color.Black;
		const focusManager = Tizen.NUI.FocusManager.Instance;
		// arrow keys go to the nearest focusable view in that direction
		focusManager.EnableDefaultAlgorithm(true);
		focusManager.FocusIndicator = newFocusIndicator();
		window.add_KeyEvent((_sender: any, args: any) => this._onKey(args.Key));
		window.add_VisibilityChanged?.((_sender: any, args: any) => this._setForeground(!!args.Visibility));
		this.notifyReady();

		const primaryWindow = new TizenNativeWindow(window);
		window.add_Resized((_sender: any, _args: any) => this._resized(primaryWindow));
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

	private _onKey(nativeKey: any): void {
		const key: string = nativeKey.KeyPressedName;
		const pressed = nativeKey.State === Tizen.NUI.Key.StateType.Down;
		this.notify({ eventName: this.remoteKeyEvent, object: this, tizen: nativeKey, key, pressed } as any);
		if (OK.test(key)) {
			focusedView()?._onOkKey(pressed);
		} else if (pressed && BACK.test(key)) {
			this._back();
		}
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
			this.getNativeApplication().Exit();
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

/** Nothing: views show focus themselves, with the `focus` state or the default of `View`. */
function newFocusIndicator(): any {
	return new Tizen.NUI.BaseComponents.View();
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

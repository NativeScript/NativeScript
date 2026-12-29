import { host, nodeContent, on } from 'ns:arkts';
import { ApplicationCommon } from './application-common';
import type { NavigationEntry } from '../ui/frame/frame-interfaces';
import type { View } from '../ui/core/view';
import { getAppMainEntry, setAppMainEntry, setApplicationPropertiesCallback, setRootView, setToggleApplicationEventListenersCallback } from './helpers-common';
import { CoreTypes } from '../core-types';
import { getClosestValidFontScale, getFontScale, setFontScale, setInitFontScale } from '../accessibility/accessibility-common';
import { appearanceObservers, getConfiguration, getFontSizeScale, getLayoutDirection, getPrimaryHost, getSystemAppearance, getWindowOrientation, goBackIn, setAppearance, setConfiguration, setPrimaryHost, WindowHost } from './window-helper.harmonyos';
import { syncSystemBars } from '../ui/styling/system-bars.harmonyos';
import { layout } from '../utils/layout-helper/index.harmonyos';
import type { NativeWindow, NativeWindowEventData } from '../native-window';
import { NativeWindowEvents } from '../native-window/native-window-interfaces';
import { HarmonyOSNativeWindow } from '../native-window/native-window.harmonyos';

// uiContext.setKeyboardAvoidMode
const KEYBOARD_AVOID_RESIZE = 1;

export class HarmonyOSApplication extends ApplicationCommon {
	readonly backPressedEvent = 'backPressed';
	readonly openURLEvent = 'openURL';

	private _rootView: View;

	constructor() {
		super();
		// links can arrive before the app runs
		on('launch', (want) => this._openUrl(want));
		on('newWant', (want) => this._openUrl(want));
	}

	getRootView(): View {
		return this._rootView;
	}

	get harmonyos() {
		return this;
	}

	getNativeApplication(): any {
		return host.ability;
	}

	run(entry?: string | NavigationEntry): void {
		if (this.started) {
			const g = globalThis as any;
			// Vite's dev boot shows a placeholder until the app runs
			if (g.__NS_DEV_PLACEHOLDER_ROOT_VIEW__ || g.__NS_DEV_PLACEHOLDER_ROOT_EARLY__) {
				if (entry) {
					setTimeout(() => {
						const app = typeof g.Application?.resetRootView === 'function' ? g.Application : this;
						app.resetRootView(typeof entry === 'string' ? { moduleName: entry } : entry);
						delete g.__NS_DEV_PLACEHOLDER_ROOT_VIEW__;
						delete g.__NS_DEV_PLACEHOLDER_ROOT_EARLY__;
					}, 0);
				}
				return;
			}
			throw new Error('Application is already started.');
		}
		this.started = true;
		setAppMainEntry(typeof entry === 'string' ? { moduleName: entry } : entry);
		this.notifyReady();

		on('foreground', () => this._setForeground(true));
		on('background', () => this._setForeground(false));
		on('configuration', (config) => this._configurationChanged(config));
		on('back', () => this._back());
		on('exit', () => this.notifyExit());
		on('content', () => this._openWindow());
	}

	private _openWindow(): void {
		host.uiContext.setKeyboardAvoidMode(KEYBOARD_AVOID_RESIZE);
		const windowHost = new WindowHost(nodeContent());
		setPrimaryHost(windowHost);
		const primaryWindow = new HarmonyOSNativeWindow(windowHost, host.windowStage, undefined, true);
		windowHost.onResize = () => this._resized(primaryWindow);
		this._registerWindow(primaryWindow);
		primaryWindow._notifyEvent(NativeWindowEvents.attached);
		primaryWindow.on(NativeWindowEvents.contentLoaded, (data: NativeWindowEventData) => this._adoptRootView(data.window.rootView, primaryWindow));
		on('windowStageDestroy', () => this._closeWindow(primaryWindow));
		this._resolveWindowContent(primaryWindow, { window: primaryWindow, isPrimary: true });
	}

	private _closeWindow(window: HarmonyOSNativeWindow): void {
		window._notifyEvent(NativeWindowEvents.close);
		this._unregisterWindow(window);
		this._rootView = null;
		setRootView(undefined);
		setPrimaryHost(null);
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

	private _resized(window: HarmonyOSNativeWindow): void {
		window._updateOrientation();
		this.setOrientation(window.orientation());
	}

	private _configurationChanged(config: any): void {
		setConfiguration({ ...getConfiguration(), ...config });
		layout._resetDisplayDensity();
		for (const window of this._getWindows()) {
			window.systemAppearance();
			window.layoutDirection();
		}
		updateFontScale();
		getPrimaryHost()?.syncBackground();
		appearanceObservers.forEach((observer) => observer._onAppearanceChanged());
		syncSystemBars();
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

	private _back(): boolean {
		if (getPrimaryHost()?.back()) {
			return true;
		}
		const args = { eventName: this.backPressedEvent, object: this, harmonyos: this, cancel: false };
		this.notify(args as any);
		return args.cancel || goBackIn(this._rootView as any);
	}

	private _openUrl(want: any): void {
		if (want?.uri) {
			this.notify({ eventName: this.openURLEvent, object: this, url: want.uri } as any);
		}
	}

	protected getOrientation(): 'portrait' | 'landscape' | 'unknown' {
		return getWindowOrientation();
	}

	protected getSystemAppearance(): 'dark' | 'light' | null {
		return getSystemAppearance();
	}

	setAppearance(mode: 'system' | 'light' | 'dark'): void {
		setAppearance(mode);
	}

	protected getLayoutDirection(): CoreTypes.LayoutDirectionType | null {
		return getLayoutDirection();
	}
}

export const Application: HarmonyOSApplication = new HarmonyOSApplication();

function updateFontScale(): void {
	const oldValue = getFontScale();
	setFontScale(getClosestValidFontScale(getFontSizeScale()));
	const newValue = getFontScale();
	if (oldValue !== newValue) {
		Application.notify({ eventName: Application.fontScaleChangedEvent, object: Application, newValue } as any);
	}
}
setInitFontScale(updateFontScale);

export function getCurrentFontScale(): number {
	updateFontScale();
	return getFontScale();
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

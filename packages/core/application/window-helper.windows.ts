import { Xaml, XAML_NS } from '../ui/winui';
import type { CoreTypes } from '../core-types';
import type { NativeScriptConfig } from '../config/config.interface';
import type { WindowSizeLimit } from '../native-window/native-window-interfaces';
import { getActiveWindow } from './helpers-common';
// @ts-ignore apps resolve this at runtime with path alias in project bundlers
import appConfig from '~/package.json';

type WindowLike = {
	Content?: Xaml.UIElement | null;
	Bounds?: { Width?: number; Height?: number } | null;
	Activate?: () => void;
	Title?: string;
};

type FrameworkElementLike = Xaml.FrameworkElement & {
	XamlRoot?: {
		Size?: { Width?: number; Height?: number } | null;
		RasterizationScale?: number | null;
	} | null;
};

function getPositiveNumber(value: unknown): number | null {
	return typeof value === 'number' && Number.isFinite(value) && value > 0 ? value : null;
}

function getBoundsFromSize(size: { Width?: number; Height?: number } | null | undefined): { Width: number; Height: number } | null {
	const width = getPositiveNumber(size?.Width);
	const height = getPositiveNumber(size?.Height);
	if (width == null || height == null) {
		return null;
	}

	return { Width: width, Height: height };
}

let _ownedWindow: WindowLike | null = (globalThis as any).__nsOwnedWindow ?? null;

// Follows the primary role when another window takes it over.
let _primaryWindow: WindowLike | null = null;

// Never adopt the host's Window: closing it ends the runtime.
function resolveCurrentWindow(): WindowLike | null {
	return _primaryWindow || _ownedWindow;
}

/**
 * The primary window, without creating one.
 */
export function findCurrentWindow(): Xaml.Window | null {
	return resolveCurrentWindow() as unknown as Xaml.Window;
}

export function getCurrentWindow(): WindowLike | null {
	const found = resolveCurrentWindow();
	if (found) {
		return found;
	}

	try {
		_ownedWindow = new Xaml.Window() as unknown as WindowLike;
		(globalThis as any).__nsOwnedWindow = _ownedWindow;
	} catch (_e) {
		_ownedWindow = null;
	}
	return _ownedWindow;
}

/**
 * Points screen metrics and density at the primary window.
 */
export function setPrimaryWindow(window: Xaml.Window | null): void {
	const target = window as unknown as WindowLike;
	if (_primaryWindow === target) {
		return;
	}
	_primaryWindow = target;
	resetScaleWatch();
}

/**
 * Forgets a closed window so lookups never return it.
 */
export function releaseWindow(window: Xaml.Window): void {
	const target = window as unknown as WindowLike;
	if (_primaryWindow === target) {
		_primaryWindow = null;
		resetScaleWatch();
	}
	if (_ownedWindow === target) {
		_ownedWindow = null;
		(globalThis as any).__nsOwnedWindow = null;
	}
}

export function getCurrentWindowContent<T = Xaml.UIElement>(): T | null {
	return (resolveCurrentWindow()?.Content as T) ?? null;
}

// The active window, falling back to the primary.
function resolveActiveWindow(): WindowLike | null {
	return (getActiveWindow()?.windows?.window as unknown as WindowLike) ?? resolveCurrentWindow();
}

export function getActiveWindowContent<T = Xaml.UIElement>(): T | null {
	return (resolveActiveWindow()?.Content as T) ?? null;
}

export function getActiveWindowBounds(): { Width: number; Height: number } | null {
	return getWindowBounds(resolveActiveWindow() as unknown as Xaml.Window);
}

/** The app's `nativescript.config` (copied into the bundle's package.json by the CLI). */
export function getAppConfig(): { windows?: NativeScriptConfig['windows'] } {
	return appConfig ?? {};
}

/**
 * Captions a window with the package display name, which WinUI doesn't inherit.
 * Unpackaged apps have no package, so they fall back to `windows.window.title`.
 */
export function applyDefaultWindowTitle(window: Xaml.Window): void {
	let title = '';
	try {
		title = Windows.ApplicationModel.Package.Current.DisplayName || '';
	} catch (_e) {}
	title ||= getAppConfig().windows?.window?.title || '';
	if (title) {
		try {
			window.Title = title;
		} catch (_e) {
			// Xbox (UWP) windows have no Title; the shell shows the package name.
		}
	}
}

// Pixels per logical pixel. A new window has no XamlRoot to ask until it gets content.
function getWindowScale(window: Xaml.Window): number {
	const client = getPositiveNumber((window as any).AppWindow.ClientSize?.Width);
	const bounds = getPositiveNumber(window.Bounds?.Width);
	return client && bounds ? client / bounds : 1;
}

/**
 * Resizes a window, frame included, keeping it inside the screen's work area.
 */
export function resizeWindow(window: Xaml.Window, size: WindowSizeLimit): void {
	const appWindow = (window as any)?.AppWindow;
	if (!appWindow) {
		return;
	}
	const scale = getWindowScale(window);
	const { Position: position, Size: current } = appWindow;
	const { WorkArea: area } = Microsoft.UI.Windowing.DisplayArea.GetFromWindowId(appWindow.Id, Microsoft.UI.Windowing.DisplayAreaFallback.Nearest);
	const width = Math.min(size.width ? Math.round(size.width * scale) : current.Width, area.Width);
	const height = Math.min(size.height ? Math.round(size.height * scale) : current.Height, area.Height);
	appWindow.MoveAndResize({
		X: Math.max(area.X, Math.min(position.X, area.X + area.Width - width)),
		Y: Math.max(area.Y, Math.min(position.Y, area.Y + area.Height - height)),
		Width: width,
		Height: height,
	});
}

export function setWindowResizable(window: Xaml.Window, resizable: boolean): void {
	const presenter = (window as any)?.AppWindow?.Presenter;
	if (presenter) {
		presenter.IsResizable = resizable;
		presenter.IsMaximizable = resizable;
	}
}

/**
 * Limits how far the user can resize a window. The Windows App SDK has no API for this before
 * 1.7, so it goes through the runtime's host; older runtimes don't have it and set no limit.
 */
export function setWindowSizeLimits(window: Xaml.Window, min: WindowSizeLimit | null, max: WindowSizeLimit | null): void {
	const chrome = (globalThis as any).NativeScriptHost?.WindowChrome;
	if (!chrome) {
		return;
	}
	const minWidth = Math.round(min?.width || 0);
	const minHeight = Math.round(min?.height || 0);
	// The minimum wins over a smaller maximum, as in CSS.
	const maxWidth = max?.width ? Math.max(minWidth, Math.round(max.width)) : 0;
	const maxHeight = max?.height ? Math.max(minHeight, Math.round(max.height)) : 0;
	chrome.SetMinMaxSize(window, minWidth, minHeight, maxWidth, maxHeight);
}

const TITLE_BAR_COLORS = {
	light: {
		background: { A: 255, R: 243, G: 243, B: 243 },
		foreground: { A: 255, R: 0, G: 0, B: 0 },
		inactiveForeground: { A: 255, R: 145, G: 145, B: 145 },
		hoverBackground: { A: 255, R: 234, G: 234, B: 234 },
		pressedBackground: { A: 255, R: 237, G: 237, B: 237 },
	},
	dark: {
		background: { A: 255, R: 32, G: 32, B: 32 },
		foreground: { A: 255, R: 255, G: 255, B: 255 },
		inactiveForeground: { A: 255, R: 150, G: 150, B: 150 },
		hoverBackground: { A: 255, R: 45, G: 45, B: 45 },
		pressedBackground: { A: 255, R: 41, G: 41, B: 41 },
	},
};

/**
 * The system title bar stays light whatever the app's appearance. Windows App SDK 1.7+ themes it
 * with PreferredTheme; earlier versions take the system's light or dark caption colors.
 */
export function setWindowTitleBarAppearance(window: Xaml.Window, appearance: 'dark' | 'light'): boolean {
	const bar = (window as any)?.AppWindow?.TitleBar;
	if (!bar) {
		return false;
	}
	try {
		const TitleBarTheme = (Microsoft.UI.Windowing as any).TitleBarTheme;
		if (TitleBarTheme?.Dark !== undefined) {
			bar.PreferredTheme = appearance === 'dark' ? TitleBarTheme.Dark : TitleBarTheme.Light;
			return true;
		}
	} catch (_e) {}
	try {
		const colors = TITLE_BAR_COLORS[appearance];
		bar.BackgroundColor = colors.background;
		bar.ForegroundColor = colors.foreground;
		bar.InactiveBackgroundColor = colors.background;
		bar.InactiveForegroundColor = colors.inactiveForeground;
		bar.ButtonBackgroundColor = colors.background;
		bar.ButtonForegroundColor = colors.foreground;
		bar.ButtonInactiveBackgroundColor = colors.background;
		bar.ButtonInactiveForegroundColor = colors.inactiveForeground;
		bar.ButtonHoverBackgroundColor = colors.hoverBackground;
		bar.ButtonHoverForegroundColor = colors.foreground;
		bar.ButtonPressedBackgroundColor = colors.pressedBackground;
		bar.ButtonPressedForegroundColor = colors.foreground;
		return true;
	} catch (_e) {
		return false;
	}
}

/**
 * The window content's theme, falling back to app and system settings.
 */
export function getWindowSystemAppearance(window: Xaml.Window | null): 'dark' | 'light' | null {
	try {
		const content: any = (window as unknown as WindowLike)?.Content;

		const actualTheme = content?.ActualTheme;
		const ElementTheme = Xaml.ElementTheme;
		if (typeof actualTheme === 'number' && ElementTheme) {
			if (actualTheme === ElementTheme.Dark) return 'dark';
			if (actualTheme === ElementTheme.Light) return 'light';
		}

		const appTheme = Xaml.Application.Current.RequestedTheme;
		const ApplicationTheme = Xaml.ApplicationTheme;
		if (appTheme === ApplicationTheme.Dark) return 'dark';
		if (appTheme === ApplicationTheme.Light) return 'light';

		const UISettings = Windows.UI.ViewManagement.UISettings;
		const ui = new UISettings();
		const foreground = ui.GetColorValue(Windows.UI.ViewManagement.UIColorType.Foreground);
		if (!foreground) {
			return null;
		}

		// In dark mode Windows uses a light (near-white) foreground color
		return foreground.R > 128 ? 'dark' : 'light';
	} catch (e) {}

	return null;
}

export function getWindowLayoutDirection(window: Xaml.Window | null): CoreTypes.LayoutDirectionType | null {
	const content = (window as unknown as WindowLike)?.Content as Xaml.FrameworkElement;
	if (!content) {
		return null;
	}

	return content.FlowDirection === Xaml.FlowDirection.RightToLeft ? 'rtl' : 'ltr';
}

export function getWindowOrientation(window: Xaml.Window | null): 'portrait' | 'landscape' | 'unknown' {
	const bounds = getWindowBounds(window);
	if (!bounds || bounds.Width === bounds.Height) {
		return 'unknown';
	}

	return bounds.Width >= bounds.Height ? 'landscape' : 'portrait';
}

let _cachedScale: number | null = null;
let _scaleWatchWired = false;
// Stops a previous window's XamlRoot.Changed from writing the cache.
let _scaleWatchGeneration = 0;

function resetScaleWatch(): void {
	_cachedScale = null;
	_scaleWatchWired = false;
	_scaleWatchGeneration++;
}

export function invalidateWindowScaleCache(): void {
	_cachedScale = null;
}

function _ensureScaleWatch(xamlRoot: any): boolean {
	if (_scaleWatchWired) {
		return true;
	}
	const generation = _scaleWatchGeneration;
	try {
		const del = NSWinRT.asDelegate(`Windows.Foundation.TypedEventHandler\`2<${XAML_NS}.XamlRoot,${XAML_NS}.XamlRootChangedEventArgs>`, (sender: { RasterizationScale?: number | null }) => {
			if (generation !== _scaleWatchGeneration) {
				return;
			}
			const s = sender?.RasterizationScale;
			_cachedScale = typeof s === 'number' && Number.isFinite(s) && s > 0 ? s : null;
		});
		(xamlRoot as { Changed?: unknown }).Changed = del;
		_scaleWatchWired = true;
		return true;
	} catch (_e) {
		return false;
	}
}

/**
 * @internal - re-reads the scale after the primary content changes.
 */
export function onPrimaryWindowContentChanged(): void {
	resetScaleWatch();
}

export function getCurrentWindowScale(preferredElement?: FrameworkElementLike | null): number {
	if (_cachedScale !== null) {
		return _cachedScale;
	}
	const window = resolveCurrentWindow();
	const content = ((window?.Content as FrameworkElementLike | null | undefined) ?? preferredElement) as FrameworkElementLike | null;
	const xamlRoot = content?.XamlRoot;
	const scale = xamlRoot?.RasterizationScale;
	if (typeof scale === 'number' && Number.isFinite(scale) && scale > 0) {
		if (xamlRoot && _ensureScaleWatch(xamlRoot)) {
			_cachedScale = scale;
		}
		return scale;
	}
	// Xbox (UWP) knows its scale before any content has a XamlRoot: 2 at 1080p (960x540 DIPs).
	if (XAML_NS === 'Windows.UI.Xaml') {
		try {
			const raw = Windows.Graphics.Display.DisplayInformation.GetForCurrentView().RawPixelsPerViewPixel;
			if (Number.isFinite(raw) && raw > 0) {
				return raw;
			}
		} catch {
			// no view yet
		}
	}
	return 1;
}

const _appWindows = new WeakMap<object, any>();

function getAppWindow(xamlRoot: any): any {
	const cached = _appWindows.get(xamlRoot);
	if (cached) {
		return cached;
	}
	let appWindow = null;
	try {
		const id = xamlRoot.ContentIslandEnvironment?.AppWindowId;
		appWindow = id ? Microsoft.UI.Windowing.AppWindow.GetFromWindowId(id) : null;
	} catch (_e) {}
	appWindow ??= (getCurrentWindow() as any)?.AppWindow ?? null;
	if (appWindow) {
		_appWindows.set(xamlRoot, appWindow);
	}
	return appWindow;
}

export function getClientOriginOnScreen(xamlRoot: any): { x: number; y: number } | null {
	if (!xamlRoot) {
		return null;
	}
	const appWindow = getAppWindow(xamlRoot);
	if (!appWindow) {
		return null;
	}
	try {
		const position = appWindow.Position;
		const size = appWindow.Size;
		const client = appWindow.ClientSize;
		const border = Math.max(0, (size.Width - client.Width) / 2);
		const top = Math.max(0, size.Height - client.Height - border);
		const scale = getCurrentWindowScale();
		return { x: (position.X + border) / scale, y: (position.Y + top) / scale };
	} catch (_e) {
		return null;
	}
}

export function getCurrentWindowBounds(preferredElement?: FrameworkElementLike | null): { Width: number; Height: number } | null {
	return getWindowBounds(resolveCurrentWindow() as unknown as Xaml.Window, preferredElement);
}

export function getWindowBounds(xamlWindow: Xaml.Window | null, preferredElement?: FrameworkElementLike | null): { Width: number; Height: number } | null {
	const window = xamlWindow as unknown as WindowLike;
	const windowBounds = getBoundsFromSize(window?.Bounds);
	if (windowBounds) {
		return windowBounds;
	}

	const content = ((window?.Content as FrameworkElementLike | null | undefined) ?? preferredElement) as FrameworkElementLike | null;
	const contentXamlRootBounds = getBoundsFromSize(content?.XamlRoot?.Size);
	if (contentXamlRootBounds) {
		return contentXamlRootBounds;
	}

	const xamlRootBounds = getBoundsFromSize(preferredElement?.XamlRoot?.Size);
	if (xamlRootBounds) {
		return xamlRootBounds;
	}

	const measured = (content ?? window?.Content) as any;
	const width = getPositiveNumber(measured?.ActualWidth ?? measured?.Width);
	const height = getPositiveNumber(measured?.ActualHeight ?? measured?.Height);
	if (width == null || height == null) {
		return null;
	}

	return { Width: width, Height: height };
}

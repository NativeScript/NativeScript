import { outPointer } from '../utils/gtk.linux';
import type { NativeScriptConfig } from '../config/config.interface';
import { CoreTypes } from '../core-types';
// A default import, as in style-scope: `require()` of this JSON returns the ES module namespace under Vite.
// @ts-ignore apps resolve this at runtime with path alias in project bundlers
import appConfig from '~/package.json';

let primaryWindow: any = null;

export function setPrimaryWindow(window: any): void {
	primaryWindow = window;
}

export function getPrimaryWindow(): any {
	return primaryWindow;
}

/**
 * A window for app content. Its child is always a GtkOverlay holding the root view, so core
 * can draw above the app (the inspector's highlight) without moving the app's widgets.
 */
export function newAppWindow(): any {
	const window: any = gtk_window_new();
	gtk_window_set_child(window, gtk_overlay_new());
	return window;
}

export function getWindowOverlay(window: any): any {
	return window ? gtk_window_get_child(window) : null;
}

export function setWindowContent(window: any, widget: any): void {
	const overlay = getWindowOverlay(window);
	if (overlay) {
		gtk_overlay_set_child(overlay, widget);
	}
}

let initialized = false;

/** The app's `nativescript.config` (copied into the bundle's package.json by the CLI). */
export function getAppConfig(): { id?: string; name?: string; linux?: NativeScriptConfig['linux'] } {
	return appConfig ?? {};
}

/** Folder holding the executable, icons and App_Resources (parent of the app folder). */
function bundleRoot(): string {
	const entry: string = (globalThis as any).process?.argv?.[1] ?? '';
	const app = g_file_test(entry, GFileTest.IS_DIR) ? entry : entry.substring(0, entry.lastIndexOf('/'));
	return app.substring(0, app.lastIndexOf('/'));
}

/**
 * gtk_init once, before the first widget. The program name is the app id, so
 * the desktop shell matches windows to <app-id>.desktop (and its icon).
 */
export function ensureGtk(): void {
	if (initialized) {
		return;
	}
	initialized = true;
	const { id, name } = getAppConfig();
	if (id) {
		g_set_prgname(id);
	}
	if (name) {
		g_set_application_name(name);
	}
	gtk_init();
	applyAppearance();
	if (id) {
		// icons/<app-id>.png|svg staged by the CLI
		const theme = gtk_icon_theme_get_for_display(gdk_display_get_default());
		gtk_icon_theme_add_search_path(theme, `${bundleRoot()}/icons`);
		gtk_window_set_default_icon_name(id);
	}
}

export interface Size {
	width: number;
	height: number;
}

export function getWindowSize(window: any): Size | null {
	if (!window) {
		return null;
	}
	const width = gtk_widget_get_width(window);
	const height = gtk_widget_get_height(window);
	if (width > 0 && height > 0) {
		return { width, height };
	}
	const w = new interop.Reference(interop.types.int32, 0);
	const h = new interop.Reference(interop.types.int32, 0);
	gtk_window_get_default_size(window, w, h);
	return w.value > 0 && h.value > 0 ? { width: w.value, height: h.value } : null;
}

/** Geometry of the first monitor, for metrics before any window is mapped. */
export function getMonitorSize(): Size {
	ensureGtk();
	const display = gdk_display_get_default();
	const monitors = display && gdk_display_get_monitors(display);
	const monitor: any = monitors && g_list_model_get_item(monitors, 0);
	if (!monitor) {
		return { width: 1920, height: 1080 };
	}
	const rect = new cairo_rectangle_int_t();
	gdk_monitor_get_geometry(monitor, rect as any);
	g_object_unref(monitor);
	return { width: rect.width, height: rect.height };
}

/** Device pixels per DIP on the window's monitor, fractional scales too (GTK 4.12+). */
export function getWindowScale(window: any): number {
	if (!window) {
		return 1;
	}
	const surface = gtk_native_get_surface(window);
	const fractional = surface ? ((globalThis as any).gdk_surface_get_scale?.(surface) ?? 0) : 0;
	return fractional > 0 ? fractional : gtk_widget_get_scale_factor(window);
}

export function getWindowOrientation(window: any): 'portrait' | 'landscape' | 'unknown' {
	const size = getWindowSize(window) ?? getMonitorSize();
	if (size.width === size.height) {
		return 'unknown';
	}
	return size.width > size.height ? 'landscape' : 'portrait';
}

function stringSetting(name: string): string | null {
	const settings = gtk_settings_get_default();
	if (!settings) {
		return null;
	}
	const value = outPointer();
	g_object_get(settings, name, value, null);
	if (!value.value) {
		return null;
	}
	const text = interop.stringFromCString(value.value);
	g_free(value.value);
	return text;
}

// GtkInterfaceColorScheme (GTK 4.20+)
const COLOR_SCHEME_DARK = 2;
const COLOR_SCHEME_LIGHT = 3;

let colorSchemeSupported: boolean | undefined;

export function hasInterfaceColorScheme(): boolean {
	if (colorSchemeSupported === undefined) {
		const klass = g_type_class_peek(gtk_settings_get_type());
		if (!klass) {
			return false;
		}
		colorSchemeSupported = !!g_object_class_find_property(klass, 'gtk-interface-color-scheme');
	}
	return colorSchemeSupported;
}

let appearanceOverride: 'dark' | 'light' | null | undefined;
let schemePinned = false;
let themeRenamed = false;

function pinnedAppearance(): 'dark' | 'light' | null {
	const mode = appearanceOverride !== undefined ? appearanceOverride : getAppConfig().linux?.appearance;
	return mode === 'light' || mode === 'dark' ? mode : null;
}

export function setAppearance(mode: 'system' | 'light' | 'dark'): void {
	appearanceOverride = mode === 'light' || mode === 'dark' ? mode : null;
	if (initialized) {
		applyAppearance();
	}
}

// Settings an app sets win over the desktop's (XSETTINGS), so the pin holds when those change.
function applyAppearance(): void {
	const settings = gtk_settings_get_default();
	if (!settings) {
		return;
	}
	const mode = pinnedAppearance();
	const schemeSetting = hasInterfaceColorScheme() ? 'gtk-interface-color-scheme' : 'gtk-application-prefer-dark-theme';
	if (themeRenamed && mode !== 'light') {
		gtk_settings_reset_property(settings, 'gtk-theme-name');
		themeRenamed = false;
	}
	if (!mode) {
		if (schemePinned) {
			gtk_settings_reset_property(settings, schemeSetting);
			schemePinned = false;
		}
		return;
	}
	if (schemeSetting === 'gtk-interface-color-scheme') {
		g_object_set(settings, schemeSetting, mode === 'dark' ? COLOR_SCHEME_DARK : COLOR_SCHEME_LIGHT, null);
	} else {
		g_object_set(settings, schemeSetting, mode === 'dark' ? 1 : 0, null);
	}
	schemePinned = true;
	// themes such as Pop-dark or Adwaita-dark are dark by name: light uses the base theme
	const theme = stringSetting('gtk-theme-name') ?? '';
	if (mode === 'light' && /[-_]dark$/i.test(theme)) {
		g_object_set(settings, 'gtk-theme-name', theme.replace(/[-_]dark$/i, ''), null);
		themeRenamed = true;
	}
}

export function getWindowSystemAppearance(_window: any): 'dark' | 'light' {
	const pinned = pinnedAppearance();
	if (pinned) {
		return pinned;
	}
	const settings = gtk_settings_get_default();
	if (settings) {
		const value = new interop.Reference(interop.types.int32, 0);
		if (hasInterfaceColorScheme()) {
			g_object_get(settings, 'gtk-interface-color-scheme', value, null);
			if (value.value === COLOR_SCHEME_DARK) {
				return 'dark';
			}
			if (value.value === COLOR_SCHEME_LIGHT) {
				return 'light';
			}
		}
		g_object_get(settings, 'gtk-application-prefer-dark-theme', value, null);
		if (value.value) {
			return 'dark';
		}
	}
	return /dark/i.test(stringSetting('gtk-theme-name') ?? '') ? 'dark' : 'light';
}

export function getWindowLayoutDirection(_window: any): CoreTypes.LayoutDirectionType {
	return gtk_widget_get_default_direction() === GtkTextDirection.RTL ? CoreTypes.LayoutDirection.rtl : CoreTypes.LayoutDirection.ltr;
}

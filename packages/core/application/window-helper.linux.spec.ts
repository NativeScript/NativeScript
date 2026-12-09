import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('../utils/gtk.linux', () => ({ outPointer: () => ({ value: null }) }));
vi.mock('~/package.json', () => ({
	default: { id: 'org.example.app', name: 'Example', linux: { appearance: 'dark', window: { width: 640 } } },
}));

import { getAppConfig } from './window-helper.linux';

describe('getAppConfig', () => {
	it('returns the config object, not the module namespace', () => {
		const config = getAppConfig();

		expect(config.id).toBe('org.example.app');
		expect(config.name).toBe('Example');
		expect(config.linux?.appearance).toBe('dark');
		expect(config.linux?.window).toEqual({ width: 640 });
	});
});

function fakeGtk({ colorScheme }: { colorScheme: boolean }) {
	const settings = {};
	const desktop: Record<string, any> = {
		'gtk-application-prefer-dark-theme': 0,
		'gtk-theme-name': 'Adwaita-dark',
		...(colorScheme ? { 'gtk-interface-color-scheme': 1 /* DEFAULT */ } : {}),
	};
	const app: Record<string, any> = {};
	const value = (name: string) => (name in app ? app[name] : desktop[name]);
	const globals = {
		gtk_settings_get_default: () => settings,
		gtk_settings_get_type: () => 42,
		g_type_class_peek: () => ({}),
		g_object_class_find_property: (_klass: any, name: string) => (name in desktop ? {} : null),
		g_object_set: vi.fn((_obj: any, name: string, v: any) => {
			app[name] = v;
		}),
		g_object_get: (_obj: any, name: string, out: { value: any }) => {
			out.value = value(name);
		},
		gtk_settings_reset_property: vi.fn((_obj: any, name: string) => {
			delete app[name];
		}),
		g_free: () => {},
		g_set_prgname: () => {},
		g_set_application_name: () => {},
		gtk_init: () => {},
		gdk_display_get_default: () => ({}),
		gtk_icon_theme_get_for_display: () => ({}),
		gtk_icon_theme_add_search_path: () => {},
		gtk_window_set_default_icon_name: () => {},
		g_file_test: () => false,
		GFileTest: { IS_DIR: 4 },
		interop: {
			types: { int32: 'int32' },
			Reference: class {
				constructor(
					_type: any,
					public value: any,
				) {}
			},
			stringFromCString: (s: string) => s,
		},
	};
	for (const [name, v] of Object.entries(globals)) {
		vi.stubGlobal(name, v);
	}
	return { app, desktop, set: globals.g_object_set, reset: globals.gtk_settings_reset_property };
}

async function loadHelper() {
	vi.resetModules();
	return import('./window-helper.linux');
}

describe('appearance', () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	describe('GTK 4.20+', () => {
		let gtk: ReturnType<typeof fakeGtk>;
		beforeEach(() => {
			gtk = fakeGtk({ colorScheme: true });
		});

		it('pins linux.appearance through gtk-interface-color-scheme', async () => {
			const helper = await loadHelper();
			helper.ensureGtk();

			expect(gtk.app['gtk-interface-color-scheme']).toBe(2);
			expect('gtk-application-prefer-dark-theme' in gtk.app).toBe(false);
			expect(helper.getWindowSystemAppearance(null)).toBe('dark');
		});

		it('switches at runtime, and light drops a -dark theme name', async () => {
			const helper = await loadHelper();
			helper.ensureGtk();
			helper.setAppearance('light');

			expect(gtk.app['gtk-interface-color-scheme']).toBe(3);
			expect(gtk.app['gtk-theme-name']).toBe('Adwaita');
			expect(helper.getWindowSystemAppearance(null)).toBe('light');

			helper.setAppearance('dark');
			expect(gtk.app['gtk-interface-color-scheme']).toBe(2);
			expect('gtk-theme-name' in gtk.app).toBe(false);
		});

		it("'system' hands both settings back to the desktop and reads its color scheme", async () => {
			const helper = await loadHelper();
			helper.ensureGtk();
			helper.setAppearance('light');
			helper.setAppearance('system');

			expect(gtk.app).toEqual({});
			gtk.desktop['gtk-theme-name'] = 'Adwaita';
			gtk.desktop['gtk-interface-color-scheme'] = 2;
			expect(helper.getWindowSystemAppearance(null)).toBe('dark');
			gtk.desktop['gtk-interface-color-scheme'] = 3;
			expect(helper.getWindowSystemAppearance(null)).toBe('light');
		});

		it('applies a pin set before gtk_init when GTK starts', async () => {
			const helper = await loadHelper();
			helper.setAppearance('light');
			expect(gtk.set).not.toHaveBeenCalled();

			helper.ensureGtk();
			expect(gtk.app['gtk-interface-color-scheme']).toBe(3);
		});
	});

	describe('GTK before 4.20', () => {
		it('falls back to gtk-application-prefer-dark-theme', async () => {
			const gtk = fakeGtk({ colorScheme: false });
			const helper = await loadHelper();
			helper.ensureGtk();

			expect(gtk.app['gtk-application-prefer-dark-theme']).toBe(1);
			helper.setAppearance('light');
			expect(gtk.app['gtk-application-prefer-dark-theme']).toBe(0);
			helper.setAppearance('system');
			expect(gtk.reset).toHaveBeenCalledWith(expect.anything(), 'gtk-application-prefer-dark-theme');
			expect(gtk.set.mock.calls.some(([, name]) => name === 'gtk-interface-color-scheme')).toBe(false);
		});
	});
});

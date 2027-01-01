import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const css = vi.hoisted(() => ({ set: vi.fn(), release: vi.fn() }));
vi.mock('../application/window-helper.linux', () => ({ getWindowOverlay: (window: any) => window.overlay }));
vi.mock('../ui/core/view/gtk-layout.linux', () => ({ viewForWidget: (widget: any) => widget.view }));
vi.mock('../ui/styling/gtk-style.linux', () => ({ setWidgetScopedCss: css.set, releaseWidgetCss: css.release }));
vi.mock('../utils/gtk.linux', () => ({
	addressOf: (widget: any) => widget?.id ?? 0,
	connect: (target: any, signal: string, handler: Function) => {
		(target.signals ??= {})[signal] = handler;
		return () => delete target.signals[signal];
	},
}));

import { LinuxTitleBar, titleBarContents } from './title-bar.linux';

let nextId = 1;
const widget = (props: Record<string, any> = {}): any => ({ id: nextId++, visible: 1, margins: {}, ...props });

let window: any;
let overlay: any;
let owner: any;
let picked: any;
let startEmpty: number;

function actionBar(x: number, y: number, width: number, height: number, props: Record<string, unknown> = {}) {
	const bar: any = { isLoaded: true, style: {}, _gestureObservers: {}, _setTitleBarInsets: vi.fn(), ...props };
	bar.nativeViewProtected = widget({ root: window, parent: overlay, view: bar, bounds: { origin: { x, y }, size: { width, height } } });
	titleBarContents.add(bar);
	return bar;
}

function hide(): LinuxTitleBar {
	const bar = new LinuxTitleBar(owner, window);
	bar.hide();
	return bar;
}

describe('LinuxTitleBar', () => {
	beforeEach(() => {
		vi.useFakeTimers();
		css.set.mockClear();
		startEmpty = 1;
		overlay = widget({ overlays: [], controllers: [], width: 1000 });
		window = widget({ overlay, realized: 0, mapped: 0, titlebar: undefined });
		owner = { _setTitleBarInsets: vi.fn() };
		picked = null;
		const globals: Record<string, any> = {
			interop: {
				types: { int32: 'int32', double: 'double' },
				Reference: class {
					constructor(
						_type: any,
						public value: any,
					) {}
				},
			},
			_graphene_rect_t: class {},
			_graphene_point_t: class {
				constructor(init: any = {}) {
					Object.assign(this, init);
				}
			},
			GtkOrientation: { HORIZONTAL: 0 },
			GtkPackType: { START: 0, END: 1 },
			GtkAlign: { START: 1, END: 2 },
			GtkTextDirection: { LTR: 1, RTL: 2 },
			GtkPickFlags: { DEFAULT: 0 },
			GtkEventSequenceState: { CLAIMED: 1 },
			gtk_box_new: () => widget(),
			gtk_window_controls_new: (side: number) => widget({ side }),
			gtk_window_controls_get_empty: (w: any) => (w.side === 0 ? startEmpty : 0),
			gtk_widget_measure: (_w: any, _o: any, _f: any, _m: any, natural: any) => (natural.value = 130),
			gtk_widget_set_visible: (w: any, visible: number) => (w.visible = visible),
			gtk_widget_unrealize: (w: any) => (w.realized = 0),
			gtk_window_set_titlebar: (w: any, bar: any) => {
				expect(w.realized).toBe(0);
				w.titlebar = bar;
			},
			gtk_window_present: vi.fn(),
			gtk_window_is_fullscreen: () => 0,
			gtk_window_is_maximized: () => 0,
			gtk_window_get_resizable: () => 1,
			gtk_window_maximize: vi.fn(),
			gtk_widget_get_mapped: (w: any) => w.mapped ?? 1,
			gtk_widget_get_realized: (w: any) => w.realized,
			gtk_widget_get_root: (w: any) => w.root,
			gtk_widget_get_parent: (w: any) => w.parent,
			gtk_widget_get_width: (w: any) => w.width,
			gtk_widget_get_direction: () => 1,
			gtk_widget_compute_bounds: (w: any, _t: any, out: any) => (Object.assign(out, w.bounds), 1),
			gtk_widget_compute_point: (_w: any, _t: any, from: any, out: any) => (Object.assign(out, { x: from.x + 4, y: from.y + 4 }), 1),
			gtk_widget_pick: () => picked,
			gtk_overlay_add_overlay: (o: any, w: any) => o.overlays.push(w),
			gtk_overlay_remove_overlay: (o: any, w: any) => o.overlays.splice(o.overlays.indexOf(w), 1),
			gtk_widget_add_controller: (w: any, c: any) => w.controllers.push(c),
			gtk_widget_remove_controller: (w: any, c: any) => w.controllers.splice(w.controllers.indexOf(c), 1),
			gtk_gesture_drag_new: () => ({ kind: 'drag' }),
			gtk_gesture_click_new: () => ({ kind: 'click' }),
			gtk_gesture_set_state: vi.fn(),
			gtk_gesture_get_device: () => 'mouse',
			gtk_gesture_single_get_current_button: () => 1,
			gtk_event_controller_get_current_event_time: () => 7,
			gtk_event_controller_reset: vi.fn(),
			gtk_drag_check_threshold: (_w: any, _x: number, _y: number, dx: number, dy: number) => (Math.hypot(dx, dy) > 8 ? 1 : 0),
			gtk_native_get_surface: () => 'surface',
			gtk_native_get_surface_transform: (_w: any, x: any, y: any) => ((x.value = 20), (y.value = 20)),
			gdk_toplevel_begin_move: vi.fn(),
			gtk_widget_set_halign: () => {},
			gtk_widget_set_valign: () => {},
			gtk_widget_set_margin_start: () => {},
			gtk_widget_set_margin_end: () => {},
			gtk_widget_set_size_request: (w: any, _width: number, height: number) => (w.height = height),
		};
		for (const name of Object.keys(globals)) {
			vi.stubGlobal(name, globals[name]);
		}
	});

	afterEach(() => {
		titleBarContents.clear();
		vi.useRealTimers();
		vi.unstubAllGlobals();
	});

	it('gives the window an invisible title bar and draws the buttons itself', () => {
		hide();

		expect(window.titlebar.visible).toBe(0);
		expect(overlay.overlays.map((w: any) => w.side)).toEqual([0, 1]);
	});

	it('takes a shown window off screen for the change', () => {
		window.mapped = window.realized = 1;

		hide();

		expect(gtk_window_present).toHaveBeenCalledWith(window);
	});

	it('puts everything back', () => {
		const bar = hide();

		bar.restore();

		expect(window.titlebar).toBeNull();
		expect(overlay.overlays).toEqual([]);
		expect(overlay.controllers).toEqual([]);
	});

	it('reports insets for the sides that have buttons', () => {
		expect(hide().insets).toEqual({ left: 0, right: 130, height: 46 });

		startEmpty = 0;
		expect(hide().insets).toEqual({ left: 130, right: 130, height: 46 });
	});

	it('makes room in the ActionBar at the top, and matches its height and color', () => {
		const top = actionBar(0, 0, 1000, 60, { style: { color: { linux: 'white' } } });
		const nested = actionBar(0, 200, 1000, 60);

		hide();

		expect(top._setTitleBarInsets).toHaveBeenCalledWith(0, 130);
		expect(nested._setTitleBarInsets).toHaveBeenCalledWith(0, 0);
		expect(overlay.overlays.map((w: any) => w.height)).toEqual([60, 60]);
		expect(css.set).toHaveBeenLastCalledWith(overlay.overlays[1], 'color', '& button { color:white; }');
		expect(owner._setTitleBarInsets).toHaveBeenLastCalledWith({ left: 0, right: 130, height: 60 });
	});

	describe('dragging', () => {
		const drag = (x: number, y: number, dx = 20) => {
			const { signals } = overlay.controllers.find((c: any) => c.kind === 'drag');
			signals['drag-begin'](null, x, y);
			signals['drag-update'](null, dx, 0);
			const moved = vi.mocked(gdk_toplevel_begin_move).mock.calls.length > 0;
			vi.mocked(gdk_toplevel_begin_move).mockClear();
			return moved;
		};
		const viewAt = (props: Record<string, unknown>, parent = overlay) => widget({ parent, view: { _gestureObservers: {}, ...props } });

		it('starts from the pointer on the window surface', () => {
			hide();
			const { signals } = overlay.controllers[0];
			signals['drag-begin'](null, 100, 10);
			signals['drag-update'](null, 3, 0);
			expect(gdk_toplevel_begin_move).not.toHaveBeenCalled();

			signals['drag-update'](null, 12, 0);

			// + 4 for the overlay in the window, + 20 for the shadow
			expect(gdk_toplevel_begin_move).toHaveBeenCalledWith('surface', 'mouse', 1, 124, 34, 7);
		});

		it('works in the top row, except on views with gestures', () => {
			hide();

			expect(drag(100, 10)).toBe(true);
			expect(drag(100, 100)).toBe(false);
			picked = viewAt({ _gestureObservers: { 1: [{}] } });
			expect(drag(100, 10)).toBe(false);
		});

		it('follows windowDrag on the closest view', () => {
			hide();
			const header = viewAt({ windowDrag: true });

			picked = viewAt({}, header);
			expect(drag(100, 100)).toBe(true);
			picked = viewAt({ windowDrag: false }, header);
			expect(drag(100, 10)).toBe(false);
		});

		it('works in all of an ActionBar', () => {
			const bar = actionBar(0, 0, 1000, 90);
			hide();

			picked = bar.nativeViewProtected;
			expect(drag(100, 80)).toBe(true);
			bar.windowDrag = false;
			expect(drag(100, 10)).toBe(false);
		});

		it('maximizes on a double click', () => {
			hide();
			const { signals } = overlay.controllers.find((c: any) => c.kind === 'click');

			signals.pressed(null, 1, 100, 10);
			signals.pressed(null, 2, 100, 100);
			expect(gtk_window_maximize).not.toHaveBeenCalled();

			signals.pressed(null, 2, 100, 10);
			expect(gtk_window_maximize).toHaveBeenCalledWith(window);
		});
	});
});

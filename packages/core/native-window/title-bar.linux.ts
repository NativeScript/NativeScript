import type { View } from '../ui/core/view';
import type { TitleBarInsets } from './native-window-interfaces';
import type { LinuxNativeWindow } from './native-window.linux';
import { getWindowOverlay } from '../application/window-helper.linux';
import { viewForWidget } from '../ui/core/view/gtk-layout.linux';
import { releaseWidgetCss, setWidgetScopedCss } from '../ui/styling/gtk-style.linux';
import { addressOf, connect } from '../utils/gtk.linux';

/** An ActionBar, which shares the top row with the window buttons. */
export interface LinuxTitleBarContent extends View {
	_setTitleBarInsets(left: number, right: number): void;
}

export const titleBarContents = new Set<LinuxTitleBarContent>();

// A GtkHeaderBar's height, for windows without an ActionBar.
const DEFAULT_HEIGHT = 46;
const BUTTON_MARGIN = 6;

function hasGestures(view: View): boolean {
	return Object.values(view._gestureObservers).some((observers: any) => observers?.length > 0);
}

/**
 * A window without the system title bar. The window buttons are drawn over the content, on the
 * sides the desktop puts them; its top row moves the window, except where something takes clicks.
 */
export class LinuxTitleBar {
	private _controls: { widget: any; start: boolean }[] = [];
	private _controllers: any[] = [];
	private _disconnect: (() => void)[] = [];
	private _timer: ReturnType<typeof setTimeout> | null = null;
	private _height = DEFAULT_HEIGHT;
	private _bars = new Set<View>();

	constructor(
		private _owner: LinuxNativeWindow,
		private _window: any,
	) {}

	hide(): void {
		const overlay = getWindowOverlay(this._window);
		// GTK leaves the title bar out when the window has an invisible one of its own.
		const empty = gtk_box_new(GtkOrientation.HORIZONTAL, 0);
		gtk_widget_set_visible(empty, 0);
		this._setTitleBarWidget(empty);

		for (const start of [true, false]) {
			const widget = gtk_window_controls_new(start ? GtkPackType.START : GtkPackType.END);
			gtk_widget_set_halign(widget, start ? GtkAlign.START : GtkAlign.END);
			gtk_widget_set_valign(widget, GtkAlign.START);
			gtk_widget_set_margin_start(widget, BUTTON_MARGIN);
			gtk_widget_set_margin_end(widget, BUTTON_MARGIN);
			gtk_widget_set_size_request(widget, -1, this._height);
			gtk_overlay_add_overlay(overlay, widget);
			this._controls.push({ widget, start });
			this._disconnect.push(connect(widget, 'notify::empty', () => this.schedule(), { args: 1 }));
		}
		this._addDrag(overlay);
		this.sync();
	}

	restore(): void {
		const overlay = getWindowOverlay(this._window);
		this.dispose();
		for (const controller of this._controllers.splice(0)) {
			gtk_widget_remove_controller(overlay, controller);
		}
		for (const { widget } of this._controls.splice(0)) {
			releaseWidgetCss(widget);
			gtk_overlay_remove_overlay(overlay, widget);
		}
		for (const bar of this._contents()) {
			bar._setTitleBarInsets(0, 0);
		}
		this._setTitleBarWidget(null);
	}

	dispose(): void {
		if (this._timer) {
			clearTimeout(this._timer);
			this._timer = null;
		}
		for (const disconnect of this._disconnect.splice(0)) {
			disconnect();
		}
	}

	// GTK only takes a title bar for a window that has no surface yet.
	private _setTitleBarWidget(widget: any): void {
		const shown = gtk_widget_get_mapped(this._window);
		if (gtk_widget_get_realized(this._window)) {
			gtk_widget_set_visible(this._window, 0);
			gtk_widget_unrealize(this._window);
		}
		gtk_window_set_titlebar(this._window, widget);
		if (shown) {
			gtk_window_present(this._window);
		}
	}

	get insets(): TitleBarInsets {
		const insets = { left: 0, right: 0, height: this._height };
		// GTK shows no window buttons in full screen.
		if (gtk_window_is_fullscreen(this._window)) {
			return { left: 0, right: 0, height: 0 };
		}
		const natural = new interop.Reference(interop.types.int32, 0);
		const rtl = gtk_widget_get_direction(this._window) === GtkTextDirection.RTL;
		for (const { widget, start } of this._controls) {
			if (!gtk_window_controls_get_empty(widget)) {
				gtk_widget_measure(widget, GtkOrientation.HORIZONTAL, -1, null, natural, null, null);
				insets[start !== rtl ? 'left' : 'right'] = natural.value;
			}
		}
		return insets;
	}

	private _contents(): LinuxTitleBarContent[] {
		const window = addressOf(this._window);
		return [...titleBarContents].filter((bar) => bar.isLoaded && bar.nativeViewProtected && addressOf(gtk_widget_get_root(bar.nativeViewProtected)) === window);
	}

	/** Not during layout: moving the ActionBar's items asks for another one. */
	schedule(): void {
		this._timer ??= setTimeout(() => {
			this._timer = null;
			this.sync();
		});
	}

	sync(): void {
		const overlay = getWindowOverlay(this._window);
		const width = gtk_widget_get_width(overlay);
		const top = this._contents()
			.map((bar) => ({ bar, rect: rectIn(bar.nativeViewProtected, overlay) }))
			.filter(({ bar, rect }) => {
				if (rect && rect.y < 1) {
					return true;
				}
				bar._setTitleBarInsets(0, 0);
				return false;
			});

		this._bars = new Set(top.map(({ bar }) => bar));
		const height = Math.max(0, ...top.map(({ rect }) => rect.height)) || DEFAULT_HEIGHT;
		if (height !== this._height) {
			this._height = height;
			for (const { widget } of this._controls) {
				gtk_widget_set_size_request(widget, -1, height);
			}
		}

		const insets = this.insets;
		let left = '';
		let right = '';
		for (const { bar, rect } of top) {
			const overlapLeft = Math.max(0, insets.left - rect.x);
			const overlapRight = Math.max(0, rect.x + rect.width - (width - insets.right));
			bar._setTitleBarInsets(overlapLeft, overlapRight);
			const color = bar.style.color ? `color:${bar.style.color.linux};` : '';
			left = overlapLeft > 0 ? color : left;
			right = overlapRight > 0 ? color : right;
		}
		const rtl = gtk_widget_get_direction(this._window) === GtkTextDirection.RTL;
		for (const { widget, start } of this._controls) {
			const color = start !== rtl ? left : right;
			// Themes color the buttons themselves.
			setWidgetScopedCss(widget, 'color', color && `& button { ${color} }`);
		}
		this._owner._setTitleBarInsets(insets);
	}

	// GtkWindowHandle does this for its own child; here any view can be part of the handle.
	private _addDrag(overlay: any): void {
		const drag = gtk_gesture_drag_new();
		let start: [number, number] | null = null;
		this._disconnect.push(
			connect(drag, 'drag-begin', (_g: any, x: number, y: number) => (start = this._canDrag(overlay, x, y) ? [x, y] : null), { types: ['double', 'double'] }),
			connect(
				drag,
				'drag-update',
				(_g: any, dx: number, dy: number) => {
					if (start && gtk_drag_check_threshold(overlay, 0, 0, Math.round(dx), Math.round(dy))) {
						const [x, y] = start;
						start = null;
						gtk_gesture_set_state(drag, GtkEventSequenceState.CLAIMED);
						this._beginMove(overlay, drag, x, y);
					}
				},
				{ types: ['double', 'double'] },
			),
		);

		const click = gtk_gesture_click_new();
		this._disconnect.push(
			connect(
				click,
				'pressed',
				(_g: any, presses: number, x: number, y: number) => {
					if (presses === 2 && gtk_window_get_resizable(this._window) && this._canDrag(overlay, x, y)) {
						gtk_window_is_maximized(this._window) ? gtk_window_unmaximize(this._window) : gtk_window_maximize(this._window);
					}
				},
				{ types: ['int', 'double', 'double'] },
			),
		);

		for (const controller of [drag, click]) {
			gtk_widget_add_controller(overlay, controller);
			this._controllers.push(controller);
		}
	}

	private _beginMove(overlay: any, drag: any, x: number, y: number): void {
		const point = pointIn(overlay, this._window, x, y);
		const surface = gtk_native_get_surface(this._window);
		if (!point || !surface) {
			return;
		}
		// The surface also holds the window's shadow.
		const offsetX = new interop.Reference(interop.types.double, 0);
		const offsetY = new interop.Reference(interop.types.double, 0);
		gtk_native_get_surface_transform(this._window, offsetX, offsetY);
		gdk_toplevel_begin_move(surface, gtk_gesture_get_device(drag), gtk_gesture_single_get_current_button(drag), point.x + offsetX.value, point.y + offsetY.value, gtk_event_controller_get_current_event_time(drag));
		// The desktop has the pointer now, so the release never arrives.
		gtk_event_controller_reset(drag);
	}

	// GTK controls claim their own presses, so only core's gestures need a check.
	private _canDrag(overlay: any, x: number, y: number): boolean {
		const end = addressOf(overlay);
		for (let widget: any = gtk_widget_pick(overlay, x, y, GtkPickFlags.DEFAULT); widget && addressOf(widget) !== end; widget = gtk_widget_get_parent(widget)) {
			const view: View = viewForWidget(widget) as any;
			if (!view) {
				continue;
			}
			if (typeof view.windowDrag === 'boolean') {
				return view.windowDrag;
			}
			if (hasGestures(view)) {
				return false;
			}
			if (this._bars.has(view)) {
				return true;
			}
		}
		return y < this._height;
	}
}

function pointIn(widget: any, target: any, x: number, y: number): { x: number; y: number } | null {
	const point = new _graphene_point_t({ x, y }) as any;
	const result = new _graphene_point_t();
	return gtk_widget_compute_point(widget, target, point, result as any) ? { x: result.x, y: result.y } : null;
}

function rectIn(widget: any, target: any): { x: number; y: number; width: number; height: number } | null {
	// Bounds with the padding; gtk_widget_get_width leaves it out.
	const bounds: any = new _graphene_rect_t();
	if (!gtk_widget_get_mapped(widget) || !gtk_widget_compute_bounds(widget, target, bounds)) {
		return null;
	}
	const { origin, size } = bounds;
	return size.width > 0 && size.height > 0 ? { x: origin.x, y: origin.y, width: size.width, height: size.height } : null;
}

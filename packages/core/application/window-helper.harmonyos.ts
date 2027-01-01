import { host } from 'ns:arkts';
import type { ShowModalOptions } from '../ui/core/view-base';
import type { View } from '../ui/core/view/index.harmonyos';
import { Color } from '../color';
import { CoreTypes } from '../core-types';
import { layout } from '../utils/layout-helper';
import { SharedTransition } from '../ui/transition/shared-transition';
import { SharedTransitionHelper } from '../ui/transition/shared-transition-helper';
import { syncSystemBars } from '../ui/styling/system-bars.harmonyos';
import { systemModule } from '../utils/arkts.harmonyos';
import { animateTo, createNode, createWidget, destroyWidget, onNodeEvent, type ArkUINode, type Widget, setTranslation } from '../utils/arkui.harmonyos';

export interface Size {
	width: number;
	height: number;
}

let navigateBack: ((root: View) => boolean) | null = null;

/** Frames set how to go back in a view's frames, as they can't be imported here. */
export function setNavigateBack(value: (root: View) => boolean): void {
	navigateBack = value;
}

export function goBackIn(root: View): boolean {
	return !!root && (root.onBackPressed() || !!navigateBack?.(root));
}

/** For layouts: ArkUI's Slider finds no theme, and has no size, when measured outside of an event. */
export function inWindowScope(callback: () => void): void {
	host.uiContext.runScopedTask(callback);
}

const MODAL_DURATION = 250;
const SCRIM_COLOR = 0x66000000;

type LayerLayout = (widget: Widget, width: number, height: number) => void;

const fill: LayerLayout = (widget, width, height) => ns_widget_layout_root(widget, width, height);

const centered: LayerLayout = (widget, width, height) => {
	const margin = layout.toDevicePixels(24);
	ns_widget_measure_child(null, widget, layout.makeMeasureSpec(width - 2 * margin, layout.AT_MOST), layout.makeMeasureSpec(height - 2 * margin, layout.AT_MOST));
	const left = (width - ns_widget_measured_width(widget)) / 2;
	const top = (height - ns_widget_measured_height(widget)) / 2;
	ns_widget_layout_child(widget, left, top, width - left, height - top);
};

interface Layer {
	view: View;
	layout: LayerLayout;
	pending: boolean;
}

interface Modal {
	view: View;
	fullscreen: boolean;
	cancelable: boolean;
}

export class WindowHost {
	readonly node: ArkUINode;
	private readonly _widget: Widget;
	private readonly _layers: Layer[] = [];
	private readonly _modals: Modal[] = [];
	private _width = 0;
	private _height = 0;
	onResize: (() => void) | null = null;

	constructor(private readonly _content: any) {
		this.node = createNode(ArkUI_NodeType.STACK);
		this._widget = createWidget(this.node, NSLayoutKind.NONE);
		ns_widget_set_float(this._widget, ArkUI_NodeAttributeType.WIDTH_PERCENT, 1);
		ns_widget_set_float(this._widget, ArkUI_NodeAttributeType.HEIGHT_PERCENT, 1);
		this.syncBackground();
		onNodeEvent(this._widget, ArkUI_NodeEventType.EVENT_ON_AREA_CHANGE, () => this._resized());
		OH_ArkUI_NodeContent_AddNode(_content, this.node);
	}

	/** Above everything, in window coordinates (px). */
	get layer(): Widget {
		return this._widget;
	}

	get size(): Size | null {
		return this._width > 0 && this._height > 0 ? { width: this._width, height: this._height } : null;
	}

	/** The window's own color shows below the content, where it follows the page. */
	syncBackground(): void {
		ns_widget_set_color(this._widget, ArkUI_NodeAttributeType.BACKGROUND_COLOR, windowBackground());
	}

	/** What fills the window. */
	get topView(): View | undefined {
		return (this._modals.filter((modal) => modal.fullscreen).pop() ?? this._layers[0])?.view;
	}

	private _resized(): void {
		const size = new ArkUI_IntSize();
		OH_ArkUI_NodeUtils_GetLayoutSize(this.node, size as any);
		if (size.width === this._width && size.height === this._height) {
			return;
		}
		this._width = size.width;
		this._height = size.height;
		for (const layer of this._layers) {
			this._layout(layer);
		}
		this.onResize?.();
	}

	private _layout(layer: Layer): void {
		layer.pending = false;
		if (this.size && layer.view._widget) {
			inWindowScope(() => layer.layout(layer.view._widget, this._width, this._height));
		}
	}

	add(view: View, layerLayout: LayerLayout = fill): void {
		const layer: Layer = { view, layout: layerLayout, pending: false };
		this._layers.push(layer);
		view._windowHost = this;
		syncSystemBars();
		ns_widget_insert(this._widget, view._widget, 0x7fffffff);
		view._setLayoutPass(() => {
			if (!layer.pending) {
				layer.pending = true;
				queueMicrotask(() => layer.pending && this._layout(layer));
			}
		});
	}

	/** Lays out what is waiting to be, e.g. inside an animation. */
	flush(): void {
		this._layers.filter((layer) => layer.pending).forEach((layer) => this._layout(layer));
	}

	remove(view: View): void {
		const index = this._layers.findIndex((layer) => layer.view === view);
		if (index === -1) {
			return;
		}
		this._layers[index].pending = false;
		this._layers.splice(index, 1);
		view._setLayoutPass(null);
		view._windowHost = null;
		if (view._widget) {
			ns_widget_remove(this._widget, view._widget);
		}
	}

	/** Above everything, in window coordinates (px). */
	addOverlay(widget: Widget): void {
		ns_widget_insert(this._widget, widget, 0x7fffffff);
	}

	removeOverlay(widget: Widget): void {
		ns_widget_remove(this._widget, widget);
	}

	back(): boolean {
		const modal = this._modals[this._modals.length - 1];
		if (!modal) {
			return false;
		}
		if (!goBackIn(modal.view) && modal.cancelable) {
			modal.view.closeModal();
		}
		return true;
	}

	showModal(view: View, options: ShowModalOptions): { close(animated: boolean, done: () => void): void } {
		const { fullscreen, stretched, animated = true, cancelable = options.android?.cancelable ?? true } = options;
		const modal: Modal = { view, fullscreen: !!fullscreen, cancelable };
		const presenting = this._modals[this._modals.length - 1]?.view ?? this._layers[0]?.view;
		this._modals.push(modal);

		const backdrop = createNode(ArkUI_NodeType.STACK);
		const backdropWidget = createWidget(backdrop, NSLayoutKind.NONE);
		ns_widget_set_float(backdropWidget, ArkUI_NodeAttributeType.WIDTH_PERCENT, 1);
		ns_widget_set_float(backdropWidget, ArkUI_NodeAttributeType.HEIGHT_PERCENT, 1);
		ns_widget_set_color(backdropWidget, ArkUI_NodeAttributeType.BACKGROUND_COLOR, fullscreen ? windowBackground() : SCRIM_COLOR);
		if (!fullscreen) {
			onNodeEvent(backdropWidget, ArkUI_NodeEventType.ON_CLICK, () => cancelable && view.closeModal());
		}
		ns_widget_insert(this._widget, backdropWidget, 0x7fffffff);
		this.add(view, fullscreen || stretched ? fill : centered);

		// a fullscreen modal slides in from the bottom, others fade in
		const widgets = [backdropWidget, view._widget];
		const place = (shown: boolean) => {
			for (const widget of widgets) {
				if (!fullscreen) {
					ns_widget_set_float(widget, ArkUI_NodeAttributeType.OPACITY, shown ? (widget === view._widget ? view.opacity : 1) : 0);
				} else if (shown && widget === view._widget) {
					view._syncTranslation();
				} else {
					setTranslation(widget, 0, shown ? 0 : this._height);
				}
			}
		};
		const instance = (options as any).transition?.instance;
		const state = () => instance && SharedTransition.getState(instance.id);
		const morph = (dismiss: boolean, done: () => void) => {
			const alongside = (shown: boolean) => ns_widget_set_float(backdropWidget, ArkUI_NodeAttributeType.OPACITY, shown ? 1 : 0);
			SharedTransitionHelper.animate(state(), { host: this, presented: view, presenting: (state().page as View) ?? presenting, dismiss, alongside, done }, 'modal');
		};
		if (animated && state()) {
			this.flush();
			morph(false, () => {});
		} else if (animated) {
			place(false);
			animateTo(this.node, { duration: MODAL_DURATION, curve: ArkUI_AnimationCurve.FRICTION }, () => place(true));
		}
		return {
			close: (animated, done) => {
				const index = this._modals.indexOf(modal);
				if (index !== -1) {
					this._modals.splice(index, 1);
				}
				syncSystemBars();
				const finish = () => {
					this.remove(view);
					ns_widget_remove(this._widget, backdropWidget);
					destroyWidget(backdropWidget);
					done();
				};
				if (animated && state()) {
					morph(true, finish);
				} else if (animated) {
					place(true);
					animateTo(this.node, { duration: MODAL_DURATION, curve: ArkUI_AnimationCurve.FRICTION }, () => place(false), finish);
				} else {
					finish();
				}
			},
		};
	}

	destroy(): void {
		for (const { view } of this._layers.slice()) {
			this.remove(view);
		}
		OH_ArkUI_NodeContent_RemoveNode(this._content, this.node);
		destroyWidget(this._widget);
	}
}

let primaryHost: WindowHost | null = null;

export function setPrimaryHost(host: WindowHost | null): void {
	primaryHost = host;
}

export function getPrimaryHost(): WindowHost | null {
	return primaryHost;
}

export function windowHostOf(view: View): WindowHost | null {
	let root = view;
	while (root?.parent) {
		root = root.parent as View;
	}
	return root?._windowHost ?? primaryHost;
}

let configuration: any = null;

export function setConfiguration(value: any): void {
	configuration = value;
}

export function getConfiguration(): any {
	return (configuration ??= host.context?.config ?? {});
}

// ConfigurationConstant.ColorMode
const COLOR_MODE_DARK = 0;
const COLOR_MODE_LIGHT = 1;
const COLOR_MODE_NOT_SET = -1;

export function setAppearance(mode: 'system' | 'light' | 'dark'): void {
	host.context.getApplicationContext().setColorMode(mode === 'dark' ? COLOR_MODE_DARK : mode === 'light' ? COLOR_MODE_LIGHT : COLOR_MODE_NOT_SET);
}

export function getSystemAppearance(): 'dark' | 'light' {
	return getConfiguration().colorMode === COLOR_MODE_DARK ? 'dark' : 'light';
}

/** Called when it changes, until the view unloads. */
export const appearanceObservers = new Set<{ _onAppearanceChanged(): void }>();

/** The system's text color, for icons. */
export function textColor(): Color {
	return new Color(getSystemAppearance() === 'dark' ? '#DBFFFFFF' : '#182431');
}

export function windowBackground(): number {
	return getSystemAppearance() === 'dark' ? 0xff000000 : 0xffffffff;
}

export function getLayoutDirection(): CoreTypes.LayoutDirectionType {
	return /^(ar|fa|he|iw|ug|ur)\b/.test(getConfiguration().language ?? '') ? CoreTypes.LayoutDirection.rtl : CoreTypes.LayoutDirection.ltr;
}

export function getFontSizeScale(): number {
	return getConfiguration().fontSizeScale ?? 1;
}

function readDisplay(read: (value: interop.Reference<number>) => number): number {
	const value = new interop.Reference(interop.types.int32, 0);
	return read(value) === 0 ? value.value : 0;
}

export function getDisplaySize(): Size {
	return { width: readDisplay(OH_NativeDisplayManager_GetDefaultDisplayWidth as any), height: readDisplay(OH_NativeDisplayManager_GetDefaultDisplayHeight as any) };
}

let screenRound: boolean;

export function isScreenRound(): boolean {
	if (screenRound === undefined) {
		// not in API levels below 18
		const shape = systemModule('@ohos.display').getDefaultDisplaySync().screenShape;
		screenRound = shape === undefined ? systemModule('@ohos.deviceInfo').deviceType === 'wearable' : shape === 1;
	}
	return screenRound;
}

export function getWindowSize(windowHost: WindowHost | null = primaryHost): Size {
	return windowHost?.size ?? getDisplaySize();
}

export function getWindowOrientation(windowHost?: WindowHost | null): 'portrait' | 'landscape' | 'unknown' {
	const { width, height } = getWindowSize(windowHost);
	return width === height ? 'unknown' : width > height ? 'landscape' : 'portrait';
}

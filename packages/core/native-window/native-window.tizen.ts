import type { View } from '../ui/core/view';
import type { NavigationEntry } from '../ui/frame/frame-interfaces';
import { CoreTypes } from '../core-types';
import type { MediaQueryContext } from '../media-query-list';
import { addRoot, getWindow, getWindowOrientation, getWindowSize, removeRoot } from '../application/window-helper.tizen';
import { layout } from '../utils/layout-helper';
import { callWindow, Op } from '../utils/nui.tizen';
import { NativeWindow } from './native-window-common';

/** The window of a Tizen app, which has only one. */
export class TizenNativeWindow extends NativeWindow {
	private _contentView: View;

	constructor() {
		super(undefined, true);
	}

	get tizen() {
		return { window: getWindow() };
	}

	/** @internal */
	_updateOrientation(): void {
		this._setOrientation(this._getOrientation());
	}

	/** @internal */
	_getMediaQueryContext(): MediaQueryContext | undefined {
		const { width, height } = getWindowSize();
		return {
			width: layout.toDeviceIndependentPixels(width),
			height: layout.toDeviceIndependentPixels(height),
			orientation: this._getOrientation(),
			systemAppearance: this._getSystemAppearance(),
		};
	}

	setContent(content: View | NavigationEntry | string): void {
		super.setContent(content);
		if (this._rootView && !this._rootView.isLoaded) {
			this._rootView.callLoaded();
		}
	}

	protected _setNativeContent(view: View): void {
		const previous = this._contentView;
		if (previous && previous !== view) {
			if (previous.isLoaded) {
				previous.callUnloaded();
			}
			removeRoot(previous as any);
			previous._tearDownUI(true);
		}
		this._contentView = view;
		addRoot(view as any);
	}

	protected _onReleaseRootView(rootView: View): void {
		if (this._contentView === rootView) {
			this._contentView = null;
			removeRoot(rootView as any);
		}
	}

	close(): void {
		callWindow(Op.Exit);
	}

	protected _getOrientation(): 'portrait' | 'landscape' | 'unknown' {
		return getWindowOrientation();
	}

	// a TV's own screens are always dark
	protected _getSystemAppearance(): 'light' | 'dark' | null {
		return 'dark';
	}

	protected _getLayoutDirection(): CoreTypes.LayoutDirectionType | null {
		return CoreTypes.LayoutDirection.ltr;
	}

	protected _onDestroy(): void {
		super._onDestroy();
		this._contentView = null;
	}
}

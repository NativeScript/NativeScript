import type { View } from '../ui/core/view';
import type { NavigationEntry } from '../ui/frame/frame-interfaces';
import type { CoreTypes } from '../core-types';
import type { MediaQueryContext } from '../media-query-list';
import { getLayoutDirection, getSystemAppearance, getWindowOrientation, getWindowSize, WindowHost } from '../application/window-helper.harmonyos';
import { layout } from '../utils/layout-helper';
import { NativeWindow } from './native-window-common';
import type { WindowRole } from './window-base';

export class HarmonyOSNativeWindow extends NativeWindow {
	private _contentView: View;

	constructor(
		private _host: WindowHost,
		private _stage: any,
		id?: string,
		isPrimary = false,
		role: WindowRole = 'application',
	) {
		super(id, isPrimary, role);
	}

	get harmonyos() {
		return this._stage && !this._surfaceGone ? { window: this._stage.getMainWindowSync() } : undefined;
	}

	/** @internal */
	get _windowHost(): WindowHost {
		return this._host;
	}

	/** @internal */
	_updateOrientation(): void {
		this._setOrientation(this._getOrientation());
	}

	/** @internal */
	_getMediaQueryContext(): MediaQueryContext | undefined {
		const { width, height } = getWindowSize(this._host);
		return {
			width: layout.toDeviceIndependentPixels(width),
			height: layout.toDeviceIndependentPixels(height),
			orientation: this._getOrientation(),
			systemAppearance: this._systemAppearance ?? this._getSystemAppearance(),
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
			this._host.remove(previous as any);
		}
		this._contentView = view;
		this._host.add(view as any);
	}

	protected _onReleaseRootView(rootView: View): void {
		if (this._contentView === rootView) {
			this._contentView = null;
			this._host.remove(rootView as any);
		}
	}

	close(): void {
		this._stage?.getMainWindowSync().destroyWindow();
	}

	protected _getOrientation(): 'portrait' | 'landscape' | 'unknown' {
		return getWindowOrientation(this._host);
	}

	protected _getSystemAppearance(): 'light' | 'dark' | null {
		return getSystemAppearance();
	}

	protected _getLayoutDirection(): CoreTypes.LayoutDirectionType | null {
		return getLayoutDirection();
	}

	protected _onDestroy(): void {
		super._onDestroy();
		this._contentView = null;
		this._host.destroy();
	}
}

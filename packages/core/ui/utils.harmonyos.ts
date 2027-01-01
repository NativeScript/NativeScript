import { layout } from '../utils/layout-helper';

export namespace ios {
	export function getActualHeight(_view: any): number {
		return 0;
	}
	export function getStatusBarHeight(_viewController?: any): number {
		return 0;
	}
	export function _layoutRootView(_rootView: any, _parentBounds: any) {}
}

export namespace harmonyos {
	export function getActualHeight(node: any): number {
		const size = new ArkUI_IntSize();
		return node && OH_ArkUI_NodeUtils_GetLayoutSize(node, size as any) === 0 ? layout.toDeviceIndependentPixels(size.height) : 0;
	}
}

export type NativeScriptUIView = any;

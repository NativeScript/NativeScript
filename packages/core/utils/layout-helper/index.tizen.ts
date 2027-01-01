import * as layoutCommon from './layout-helper-common';
import { getWindowSize } from '../../application/window-helper.tizen';

// A TV is 960x540 DIPs, as on Android TV, so sizes meant for a phone are readable from a sofa.
const WIDTH_DIPS = 960;
let density = 0;

export namespace layout {
	export const MODE_SHIFT = 30;
	export const MODE_MASK = 0x3 << MODE_SHIFT;

	export const UNSPECIFIED = 0 << MODE_SHIFT;
	export const EXACTLY = 1 << MODE_SHIFT;
	export const AT_MOST = 2 << MODE_SHIFT;

	export const MEASURED_HEIGHT_STATE_SHIFT = 0x00000010;
	export const MEASURED_STATE_TOO_SMALL = 0x01000000;
	export const MEASURED_STATE_MASK = 0xff000000;
	export const MEASURED_SIZE_MASK = 0x00ffffff;

	export function getMode(mode: number) {
		return layoutCommon.getMode(mode);
	}

	export function getMeasureSpecMode(spec: number): number {
		return layoutCommon.getMeasureSpecMode(spec);
	}

	export function getMeasureSpecSize(spec: number) {
		return layoutCommon.getMeasureSpecSize(spec);
	}

	export function makeMeasureSpec(size: number, mode: number): number {
		return (Math.round(Math.max(0, size)) & ~MODE_MASK) | (mode & MODE_MASK);
	}

	export function hasRtlSupport(): boolean {
		return true;
	}

	export function getDisplayDensity(): number {
		return (density ||= getWindowSize().width / WIDTH_DIPS);
	}

	export function toDevicePixels(value: number): number {
		return value * getDisplayDensity();
	}

	export function toDeviceIndependentPixels(value: number): number {
		return value / getDisplayDensity();
	}

	export function round(value: number) {
		return layoutCommon.round(value);
	}

	/** Natural size of a NUI view within the measure constraints. */
	export function measureNativeView(nativeView: any, width: number, widthMode: number, height: number, heightMode: number): { width: number; height: number } {
		if (!nativeView || (widthMode === EXACTLY && heightMode === EXACTLY)) {
			return { width: nativeView ? width : 0, height: nativeView ? height : 0 };
		}
		const natural = nativeView.NaturalSize;
		const measuredWidth = widthMode === EXACTLY ? width : widthMode === AT_MOST ? Math.min(Math.ceil(natural.Width), width) : Math.ceil(natural.Width);
		if (heightMode === EXACTLY) {
			return { width: measuredWidth, height };
		}
		const naturalHeight = Math.ceil(measuredWidth < natural.Width ? nativeView.GetHeightForWidth(measuredWidth) : natural.Height);
		return { width: measuredWidth, height: heightMode === AT_MOST ? Math.min(naturalHeight, height) : naturalHeight };
	}

	export function measureSpecToString(measureSpec: number) {
		return layoutCommon.measureSpecToString(measureSpec);
	}
}

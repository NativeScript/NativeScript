import { ColorBase } from './color-common';
import type { IColor } from './color-types';

export class Color extends ColorBase implements IColor {
	/** 0xAARRGGBB */
	get harmonyos(): number {
		return this.argb >>> 0;
	}
}

import { ColorBase } from './color-common';
import type { IColor } from './color-types';

export class Color extends ColorBase implements IColor {
	/** The `Tizen.NUI.Color`. */
	get tizen(): any {
		return new Tizen.NUI.Color(this.r / 255, this.g / 255, this.b / 255, this.a / 255);
	}
}

import { ColorBase } from './color-common';
import type { IColor } from './color-types';
import { nuiColor } from '../utils/nui.tizen';

export class Color extends ColorBase implements IColor {
	/** The `Tizen.NUI.Color`. */
	get tizen(): any {
		return nuiColor(this as any);
	}
}

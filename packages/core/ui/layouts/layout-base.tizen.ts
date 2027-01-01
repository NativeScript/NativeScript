import { LayoutBaseCommon, clipToBoundsProperty, isPassThroughParentEnabledProperty } from './layout-base-common';
import { View } from '../core/view';
import { Op } from '../../utils/nui.tizen';

export * from './layout-base-common';

export class LayoutBase extends LayoutBaseCommon {
	nativeViewProtected: any;

	public addChild(child: View): void {
		super.addChild(child);
		this.requestLayout();
	}

	public insertChild(child: View, atIndex: number): boolean {
		if (super.insertChild(child, atIndex)) {
			this.requestLayout();
			return true;
		}
		return false;
	}

	public removeChild(child: View): void {
		super.removeChild(child);
		this.requestLayout();
	}

	_setNativeClipToBounds() {
		this.nativeViewProtected?.call(Op.Clip, this.clipToBounds);
	}

	[clipToBoundsProperty.getDefault](): boolean {
		return false;
	}

	[clipToBoundsProperty.setNative](_value: boolean) {
		this._setNativeClipToBounds();
	}

	[isPassThroughParentEnabledProperty.setNative](value: boolean) {
		this.nativeViewProtected.call(Op.Sensitive, !value);
	}
}

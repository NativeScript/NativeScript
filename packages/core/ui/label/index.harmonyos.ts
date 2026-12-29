import { TextBase } from '../text-base';
import { CSSType } from '../core/view';
import { booleanConverter } from '../core/view-base';
import { takeNode } from '../../utils/arkui.harmonyos';

export * from '../text-base';

@CSSType('Label')
export class Label extends TextBase {
	public createNativeView() {
		return takeNode(ArkUI_NodeType.TEXT);
	}

	public initNativeView(): void {
		super.initNativeView();
		(this as any)._applyWrapping();
	}

	get textWrap(): boolean {
		return this.style.whiteSpace === 'normal';
	}

	set textWrap(value: boolean) {
		if (typeof value === 'string') {
			value = booleanConverter(value as any);
		}
		this.style.whiteSpace = value ? 'normal' : 'nowrap';
	}
}

Label.prototype._isSingleLine = true;

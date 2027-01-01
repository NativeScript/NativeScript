export * from './text-field-common';

import { TextFieldBase, secureProperty } from './text-field-common';
import { Op } from '../../utils/nui.tizen';

export class TextField extends TextFieldBase {
	protected get _isMultiline(): boolean {
		return false;
	}

	protected _done(): void {
		this.notify({ eventName: TextField.returnPressEvent, object: this });
	}

	[secureProperty.setNative](value: boolean) {
		(this as any)._input.field.call(Op.Secure, value);
	}
}

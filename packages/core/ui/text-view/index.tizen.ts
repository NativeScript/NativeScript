export * from './text-view-common';

import { TextViewBase } from './text-view-common';

export class TextView extends TextViewBase {
	protected get _isMultiline(): boolean {
		return true;
	}
}

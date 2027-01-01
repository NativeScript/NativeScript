export * from './editable-text-base-common';

import { EditableTextBase as EditableTextBaseCommon } from './editable-text-base-common';

// TODO: input with Tizen's on-screen keyboard
export abstract class EditableTextBase extends EditableTextBaseCommon {
	public dismissSoftInput(): void {}

	public setSelection(_start: number, _stop?: number): void {}

	_setInputType(_inputType: number): void {}
}

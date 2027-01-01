export * from './dialogs-common';

import { host } from 'ns:arkts';
import { type PromptResult, type LoginResult, type ActionOptions, type PromptOptions, type LoginOptions, DialogStrings, isDialogOptions, parseLoginOptions, inputType } from './dialogs-common';
import { isString } from '../../utils/types';
import { layout } from '../../utils/layout-helper';
import { createNode, createWidget, destroyWidget, Int, nativeApi, onNodeEvent, setValues, type Widget } from '../../utils/arkui.harmonyos';

export const isLetter = (ch: string) => /\p{L}/u.test(ch);
export const isDigit = (ch: string) => /\p{Nd}/u.test(ch);
export const isWhiteSpace = (ch: string) => /\s/.test(ch);

// ArkTS enums
const DISMISS_PRESS_BACK = 0;
const DISMISS_TOUCH_OUTSIDE = 1;
const BUTTON_STYLE_HIGHLIGHT = 1;

const DESTRUCTIVE_COLOR = '#FFE84026';

interface DialogButton<T> {
	text: string;
	value: T;
	primary?: boolean;
}

type ButtonTexts = { okButtonText?: string; cancelButtonText?: string; neutralButtonText?: string };

function buttonsOf<T>(options: ButtonTexts, ok: T, cancel: T, neutral: T): DialogButton<T>[] {
	const buttons: DialogButton<T>[] = [];
	if (options.neutralButtonText) {
		buttons.push({ text: options.neutralButtonText, value: neutral });
	}
	if (options.cancelButtonText) {
		buttons.push({ text: options.cancelButtonText, value: cancel });
	}
	buttons.push({ text: options.okButtonText || DialogStrings.OK, value: ok, primary: true });
	return buttons;
}

function dismissal(cancelable: boolean | undefined, cancel: () => void) {
	return {
		autoCancel: cancelable !== false,
		cancel,
		onWillDismiss: (action: any) => {
			if (cancelable !== false || (action.reason !== DISMISS_PRESS_BACK && action.reason !== DISMISS_TOUCH_OUTSIDE)) {
				action.dismiss();
				if (action.reason === DISMISS_PRESS_BACK) {
					cancel();
				}
			}
		},
	};
}

function showAlert<T>(options: { title?: string; message?: string; cancelable?: boolean }, buttons: DialogButton<T>[], cancelValue: T): Promise<T> {
	return new Promise((resolve) => {
		host.uiContext.showAlertDialog({
			title: options.title ?? '',
			message: options.message ?? '',
			buttons: buttons.map(({ text, value, primary }) => ({ value: text, action: () => resolve(value), ...(primary ? { primary, style: BUTTON_STYLE_HIGHLIGHT } : {}) })),
			...dismissal(options.cancelable, () => resolve(cancelValue)),
		});
	});
}

export function alert(arg: any): Promise<void> {
	const options = isDialogOptions(arg) ? arg : { title: DialogStrings.ALERT, okButtonText: DialogStrings.OK, message: `${arg}` };
	return showAlert<void>(options, [{ text: options.okButtonText || DialogStrings.OK, value: undefined }], undefined);
}

export function confirm(arg: any): Promise<boolean> {
	const options = isDialogOptions(arg) ? arg : { title: DialogStrings.CONFIRM, okButtonText: DialogStrings.OK, cancelButtonText: DialogStrings.CANCEL, message: `${arg}` };
	return showAlert<boolean>(options, buttonsOf(options, true, false, undefined), false);
}

export function action(...args: any[]): Promise<string> {
	let options: ActionOptions = { title: null, cancelButtonText: DialogStrings.CANCEL };
	if (args.length === 1 && !isString(args[0])) {
		options = args[0];
	} else {
		options = { ...options, message: args[0], cancelButtonText: isString(args[1]) ? args[1] : options.cancelButtonText, actions: args[2] ?? [] };
	}
	const destructive = new Set(options.destructiveActionsIndexes ?? []);
	const cancelText = options.cancelButtonText;
	return new Promise((resolve) => {
		const cancel = () => resolve(cancelText ?? DialogStrings.CANCEL);
		host.uiContext.showAlertDialog({
			title: options.title ?? '',
			message: options.message ?? '',
			buttonDirection: 2,
			buttons: [...(options.actions ?? []).map((text, i) => ({ value: text, action: () => resolve(text), ...(destructive.has(i) ? { fontColor: DESTRUCTIVE_COLOR } : {}) })), ...(cancelText ? [{ value: cancelText, action: cancel }] : [])],
			...dismissal(options.cancelable, cancel),
		});
	});
}

const SPACING = 16;
const inputTypes: Record<string, ArkUI_TextInputType> = {
	[inputType.password]: ArkUI_TextInputType.PASSWORD,
	[inputType.email]: ArkUI_TextInputType.EMAIL,
	[inputType.number]: ArkUI_TextInputType.NUMBER,
	[inputType.decimal]: ArkUI_TextInputType.NUMBER_DECIMAL,
	[inputType.phone]: ArkUI_TextInputType.PHONE_NUMBER,
};

interface Field {
	text?: string;
	hint?: string;
	type?: string;
}

/** ArkUI has no dialog with text fields. */
function showFields<T>(options: { title?: string; message?: string; cancelable?: boolean }, fields: Field[], buttons: DialogButton<T>[], cancelValue: T): Promise<{ pressed: T; values: string[] }> {
	return new Promise((resolve) => {
		const api = nativeApi(ArkUI_NativeAPIVariantKind.NATIVE_DIALOG, 'ArkUI_NativeDialogAPI_1', ArkUI_NativeDialogAPI_1);
		const dialog = api.create();
		const widgets: Widget[] = [];
		const add = (parent: Widget, type: ArkUI_NodeType) => {
			const widget = createWidget(createNode(type), NSLayoutKind.NONE);
			widgets.push(widget);
			if (parent) {
				ns_widget_insert(parent, widget, -1);
			}
			return widget;
		};
		const px = (value: number) => layout.toDevicePixels(value);
		const content = add(null, ArkUI_NodeType.COLUMN);
		ns_widget_set_floats(content, ArkUI_NodeAttributeType.PADDING, px(24), px(24), px(16), px(24));
		const text = (value: string, size: number, weight: ArkUI_FontWeight) => {
			const label = add(content, ArkUI_NodeType.TEXT);
			ns_widget_set_string(label, ArkUI_NodeAttributeType.TEXT_CONTENT, value);
			ns_widget_set_float(label, ArkUI_NodeAttributeType.FONT_SIZE, px(size));
			ns_widget_set_int(label, ArkUI_NodeAttributeType.FONT_WEIGHT, weight);
			ns_widget_set_floats(label, ArkUI_NodeAttributeType.MARGIN, 0, 0, px(SPACING), 0);
		};
		if (options.title) {
			text(options.title, 20, ArkUI_FontWeight.BOLD);
		}
		if (options.message) {
			text(options.message, 16, ArkUI_FontWeight.NORMAL);
		}
		const inputs = fields.map((field) => {
			const input = add(content, ArkUI_NodeType.TEXT_INPUT);
			ns_widget_set_string(input, ArkUI_NodeAttributeType.TEXT_INPUT_TEXT, field.text ?? '');
			ns_widget_set_string(input, ArkUI_NodeAttributeType.TEXT_INPUT_PLACEHOLDER, field.hint ?? '');
			ns_widget_set_int(input, ArkUI_NodeAttributeType.TEXT_INPUT_TYPE, inputTypes[field.type] ?? ArkUI_TextInputType.NORMAL);
			ns_widget_set_floats(input, ArkUI_NodeAttributeType.MARGIN, 0, 0, px(SPACING), 0);
			return input;
		});

		let done = false;
		const finish = (pressed: T, close: boolean) => {
			if (done) {
				return;
			}
			done = true;
			const values = inputs.map((input) => `${ns_widget_get_string(input, ArkUI_NodeAttributeType.TEXT_INPUT_TEXT) ?? ''}`);
			if (close) {
				api.close(dialog);
			}
			// not while one of its nodes or the dialog handles an event
			setTimeout(() => {
				api.removeContent(dialog);
				api.dispose(dialog);
				widgets.reverse().forEach(destroyWidget);
			}, 500);
			resolve({ pressed, values });
		};

		const row = add(content, ArkUI_NodeType.ROW);
		ns_widget_set_float(row, ArkUI_NodeAttributeType.WIDTH_PERCENT, 1);
		for (const { text, value, primary } of buttons) {
			const button = add(row, ArkUI_NodeType.BUTTON);
			setValues(button, ArkUI_NodeAttributeType.LAYOUT_WEIGHT, [new Int(1)]);
			ns_widget_set_string(button, ArkUI_NodeAttributeType.BUTTON_LABEL, text);
			ns_widget_set_floats(button, ArkUI_NodeAttributeType.MARGIN, 0, px(4), 0, px(4));
			if (!primary) {
				ns_widget_set_color(button, ArkUI_NodeAttributeType.BACKGROUND_COLOR, 0);
				ns_widget_set_color(button, ArkUI_NodeAttributeType.FONT_COLOR, 0xff0a59f7);
			}
			onNodeEvent(button, ArkUI_NodeEventType.ON_CLICK, () => finish(value, true));
		}
		const cancelable = options.cancelable !== false;
		const onWillDismiss = (_reason: number) => {
			if (cancelable) {
				finish(cancelValue, false);
			}
			// true keeps it open
			return !cancelable;
		};
		api.setContent(dialog, ns_widget_node(content));
		api.setContentAlignment(dialog, ArkUI_Alignment.CENTER, 0, 0);
		api.setModalMode(dialog, true);
		api.setAutoCancel(dialog, cancelable);
		api.registerOnWillDismiss(dialog, onWillDismiss as any);
		api.show(dialog, false);
	});
}

const resultOf = (pressed: string) => (pressed === 'ok' ? true : pressed === 'cancel' ? false : undefined);

export function prompt(...args: any[]): Promise<PromptResult> {
	let options: PromptOptions = { title: DialogStrings.PROMPT, okButtonText: DialogStrings.OK, cancelButtonText: DialogStrings.CANCEL, inputType: inputType.text };
	if (args.length === 1 && !isString(args[0])) {
		options = args[0];
	} else {
		options = { ...options, message: args[0], defaultText: isString(args[1]) ? args[1] : '' };
	}
	return showFields(options, [{ text: options.defaultText, type: options.inputType }], buttonsOf(options, 'ok', 'cancel', 'neutral'), 'cancel').then(({ pressed, values }) => ({ result: resultOf(pressed), text: values[0] }));
}

export function login(...args: any[]): Promise<LoginResult> {
	const options: LoginOptions = parseLoginOptions(args);
	const fields = [
		{ text: options.userName, hint: options.userNameHint },
		{ text: options.password, hint: options.passwordHint, type: inputType.password },
	];
	return showFields(options, fields, buttonsOf(options, 'ok', 'cancel', 'neutral'), 'cancel').then(({ pressed, values }) => ({ result: resultOf(pressed), userName: values[0], password: values[1] }));
}

export const Dialogs = { alert, confirm, prompt, login, action };

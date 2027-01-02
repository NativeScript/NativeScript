export * from './dialogs-common';

import { type ActionOptions, type LoginOptions, type LoginResult, type PromptOptions, type PromptResult, DialogStrings, inputType, isDialogOptions } from './dialogs-common';
import { isString } from '../../utils/types';
import { Color } from '../../color';
import { Button } from '../button';
import { Label } from '../label';
import { StackLayout } from '../layouts/stack-layout';
import { GridLayout } from '../layouts/grid-layout';
import { ScrollView } from '../scroll-view';
import { TextField } from '../text-field';
import type { View } from '../core/view';
import { PANEL } from '../styling/theme.tizen';
import { addRoot, focusedView, focusFirst, removeRoot } from '../../application/window-helper.tizen';

const WIDTH = 420;
const MAX_HEIGHT = 480;

const letterReg = /\p{L}/u;
const digitReg = /\p{Nd}/u;
const whiteSpaceReg = /\s/;

export const isLetter = (ch: string) => letterReg.test(ch);
export const isDigit = (ch: string) => digitReg.test(ch);
export const isWhiteSpace = (ch: string) => whiteSpaceReg.test(ch);

interface DialogButton<T> {
	text: string;
	value: () => T;
}

interface DialogContent<T> {
	title?: string;
	message?: string;
	fields?: TextField[];
	buttons: DialogButton<T>[];
	/** Returns the dialog's result when it is closed with Back. */
	canceled: () => T;
}

/** A panel over the window, made of NativeScript's own views; the remote stays in it until it closes. */
function show<T>(content: DialogContent<T>): Promise<T> {
	return new Promise<T>((resolve) => {
		const previous = focusedView();
		const shade = new GridLayout();
		shade.backgroundColor = new Color(160, 0, 0, 0);
		const scroll = new ScrollView();
		scroll.width = WIDTH;
		scroll.maxHeight = MAX_HEIGHT;
		scroll.verticalAlignment = 'middle';
		scroll.horizontalAlignment = 'center';
		scroll.backgroundColor = new Color(PANEL);
		scroll.borderRadius = 12;
		const panel = new StackLayout();
		panel.padding = 24;
		scroll.content = panel;
		shade.addChild(scroll);

		const close = (value: T) => {
			removeRoot(shade);
			shade.callUnloaded();
			previous?.focus();
			// the key or event that closed it is still being handled
			setTimeout(() => (shade as any)._tearDownUI(true), 0);
			resolve(value);
		};
		// called for Back
		(shade as any).closeModal = () => close(content.canceled());

		const add = (view: View, marginTop: number) => {
			view.marginTop = panel.getChildrenCount() ? marginTop : 0;
			panel.addChild(view);
		};
		for (const [text, size] of [
			[content.title, 22],
			[content.message, 16],
		] as [string, number][]) {
			if (text) {
				const label = new Label();
				label.text = `${text}`;
				label.textWrap = true;
				label.fontSize = size;
				label.color = new Color('white');
				add(label, 8);
			}
		}
		content.fields?.forEach((field) => add(field, 12));
		content.buttons.forEach(({ text, value }, i) => {
			const button = new Button();
			button.text = text;
			button.on('tap', () => close(value()));
			add(button, i ? 8 : 20);
		});

		(shade as any)._setupAsRootView({});
		addRoot(shade);
		shade.callLoaded();
		// NUI can't focus a view before its first layout
		setTimeout(() => focusFirst(shade), 0);
	});
}

function choices<T>(options: { okButtonText?: string; cancelButtonText?: string; neutralButtonText?: string }, answer: (result: boolean) => T): DialogButton<T>[] {
	return [{ text: options.okButtonText || DialogStrings.OK, value: () => answer(true) }, ...(options.neutralButtonText ? [{ text: options.neutralButtonText, value: () => answer(undefined) }] : []), ...(options.cancelButtonText ? [{ text: options.cancelButtonText, value: () => answer(false) }] : [])];
}

function createField(text: string | undefined, hint: string | undefined, type?: string): TextField {
	const field = new TextField();
	field.text = text ?? '';
	field.hint = hint ?? '';
	field.secure = type === inputType.password;
	if (type === inputType.email || type === inputType.number || type === inputType.decimal || type === inputType.phone) {
		field.keyboardType = type === inputType.decimal ? 'number' : type;
	}
	return field;
}

export function alert(arg: any): Promise<void> {
	const options = isDialogOptions(arg) ? arg : { title: DialogStrings.ALERT, okButtonText: DialogStrings.OK, message: `${arg}` };
	return show<void>({ title: options.title, message: options.message, buttons: [{ text: options.okButtonText || DialogStrings.OK, value: () => undefined }], canceled: () => undefined });
}

export function confirm(arg: any): Promise<boolean> {
	const options = isDialogOptions(arg) ? arg : { title: DialogStrings.CONFIRM, okButtonText: DialogStrings.OK, cancelButtonText: DialogStrings.CANCEL, message: `${arg}` };
	return show<boolean>({ title: options.title, message: options.message, buttons: choices(options, (result) => result), canceled: () => false });
}

export function prompt(...args: any[]): Promise<PromptResult> {
	const defaults = { title: DialogStrings.PROMPT, okButtonText: DialogStrings.OK, cancelButtonText: DialogStrings.CANCEL };
	const options: PromptOptions = args.length === 1 && isDialogOptions(args[0]) ? args[0] : { ...defaults, message: `${args[0] ?? ''}`, defaultText: args[1] };
	const field = createField(options.defaultText, undefined, options.inputType);
	const answer = (result: boolean): PromptResult => ({ result, text: field.text });
	return show<PromptResult>({ title: options.title, message: options.message, fields: [field], buttons: choices(options, answer), canceled: () => answer(false) });
}

export function login(...args: any[]): Promise<LoginResult> {
	const defaults = { title: DialogStrings.LOGIN, okButtonText: DialogStrings.LOGIN, cancelButtonText: DialogStrings.CANCEL };
	let options: LoginOptions;
	if (args.length === 1 && isDialogOptions(args[0])) {
		options = { ...defaults, ...args[0] };
	} else if (args.length > 3) {
		options = { ...defaults, message: args[0], userNameHint: args[1], passwordHint: args[2], userName: args[3], password: args[4] };
	} else {
		options = { ...defaults, message: args[0], userName: args[1], password: args[2] };
	}
	const userName = createField(options.userName, options.userNameHint);
	const password = createField(options.password, options.passwordHint, inputType.password);
	const answer = (result: boolean): LoginResult => ({ result, userName: userName.text, password: password.text });
	return show<LoginResult>({ title: options.title, message: options.message, fields: [userName, password], buttons: choices(options, answer), canceled: () => answer(false) });
}

export function action(...args: any[]): Promise<string> {
	const options: ActionOptions = args.length === 1 && !isString(args[0]) ? args[0] : { message: args[0], cancelButtonText: isString(args[1]) ? args[1] : DialogStrings.CANCEL, actions: args[2] ?? [] };
	const answers = [...(options.actions ?? []), ...(options.cancelButtonText ? [options.cancelButtonText] : [])];
	return show<string>({ title: options.title, message: options.message, buttons: answers.map((text) => ({ text, value: () => text })), canceled: () => options.cancelButtonText });
}

export const Dialogs = { alert, confirm, prompt, login, action };

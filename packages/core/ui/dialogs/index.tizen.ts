export * from './dialogs-common';

import { type ActionOptions, type LoginResult, type PromptResult, DialogStrings, isDialogOptions } from './dialogs-common';
import { isString } from '../../utils/types';
import { layout } from '../../utils';
import { Color } from '../../color';
import { nuiColor } from '../../utils/nui.tizen';
import { getWindow, getWindowSize } from '../../application/window-helper.tizen';

const NUI = Tizen.NUI;
const WIDTH = 420;
const PADDING = 24;
const GAP = 12;
const BUTTON_HEIGHT = 44;
const SHADE = new Color(160, 0, 0, 0);
const PANEL = new Color('#1E2433');
const BUTTON = new Color('#3A4256');
const FOCUSED = new Color('#3B5BFD');
const TEXT = new Color('white');

const letterReg = /\p{L}/u;
const digitReg = /\p{Nd}/u;
const whiteSpaceReg = /\s/;

export const isLetter = (ch: string) => letterReg.test(ch);
export const isDigit = (ch: string) => digitReg.test(ch);
export const isWhiteSpace = (ch: string) => whiteSpaceReg.test(ch);

interface DialogButton {
	text: string;
	value: any;
}

/** A panel over the window with a column of buttons, the first one focused. */
function show<T>(options: { title?: string; message?: string; buttons: DialogButton[] }): Promise<T> {
	return new Promise<T>((resolve) => {
		const px = (dips: number) => layout.toDevicePixels(dips);
		const window = getWindow();
		const { width, height } = getWindowSize();
		const focus = NUI.FocusManager.Instance;
		const previous = focus.GetCurrentFocusView();
		const shade = new NUI.BaseComponents.View();
		shade.Size = new NUI.Size(width, height);
		shade.BackgroundColor = nuiColor(SHADE);
		const panel = new NUI.BaseComponents.View();
		panel.BackgroundColor = nuiColor(PANEL);
		panel.CornerRadius = new NUI.Vector4(px(12), px(12), px(12), px(12));
		shade.Add(panel);

		const inner = px(WIDTH - 2 * PADDING);
		let y = px(PADDING);
		const place = (view: any, viewHeight: number) => {
			view.Position = new NUI.Position(px(PADDING), y);
			view.Size = new NUI.Size(inner, viewHeight);
			panel.Add(view);
			y += viewHeight + px(GAP);
		};
		for (const [text, size] of [
			[options.title, 22],
			[options.message, 16],
		] as [string, number][]) {
			if (text) {
				const label = new NUI.BaseComponents.TextLabel(text);
				label.MultiLine = true;
				label.PixelSize = px(size);
				label.TextColor = nuiColor(TEXT);
				place(label, Math.ceil(label.GetHeightForWidth(inner)));
			}
		}
		const buttons = options.buttons.map(({ text, value }) => {
			const button = new NUI.Components.Button();
			button.Text = text;
			button.TextLabel.PixelSize = px(16);
			button.TextColor = nuiColor(TEXT);
			button.BackgroundColor = nuiColor(BUTTON);
			button.CornerRadius = new NUI.Vector4(px(6), px(6), px(6), px(6));
			button.Focusable = true;
			button.add_FocusGained(() => (button.BackgroundColor = nuiColor(FOCUSED)));
			button.add_FocusLost(() => (button.BackgroundColor = nuiColor(BUTTON)));
			button.Clicked = () => {
				window.Remove(shade);
				if (previous) {
					focus.SetCurrentFocusView(previous);
				}
				// NUI is still raising the button's event
				setTimeout(() => shade.Dispose(), 0);
				resolve(value);
			};
			place(button, px(BUTTON_HEIGHT));
			return button;
		});
		const panelHeight = y - px(GAP) + px(PADDING);
		panel.Size = new NUI.Size(px(WIDTH), panelHeight);
		panel.Position = new NUI.Position((width - px(WIDTH)) / 2, (height - panelHeight) / 2);
		// the arrow keys stay in the dialog
		buttons.forEach((button, i) => {
			button.UpFocusableView = buttons[Math.max(0, i - 1)];
			button.DownFocusableView = buttons[Math.min(buttons.length - 1, i + 1)];
			button.LeftFocusableView = button.RightFocusableView = button;
		});
		window.Add(shade);
		setTimeout(() => focus.SetCurrentFocusView(buttons[0]), 0);
	});
}

export function alert(arg: any): Promise<void> {
	const options = isDialogOptions(arg) ? arg : { title: DialogStrings.ALERT, okButtonText: DialogStrings.OK, message: `${arg}` };
	return show<void>({ title: options.title, message: options.message, buttons: [{ text: options.okButtonText || DialogStrings.OK, value: undefined }] });
}

export function confirm(arg: any): Promise<boolean> {
	const options = isDialogOptions(arg) ? arg : { title: DialogStrings.CONFIRM, okButtonText: DialogStrings.OK, cancelButtonText: DialogStrings.CANCEL, message: `${arg}` };
	const buttons: DialogButton[] = [{ text: options.okButtonText || DialogStrings.OK, value: true }];
	if (options.neutralButtonText) buttons.push({ text: options.neutralButtonText, value: undefined });
	if (options.cancelButtonText) buttons.push({ text: options.cancelButtonText, value: false });
	return show<boolean>({ title: options.title, message: options.message, buttons });
}

// TODO: these need text fields with Tizen's on-screen keyboard
export function prompt(..._args: any[]): Promise<PromptResult> {
	return Promise.reject(new Error('Dialogs.prompt is not available on Tizen yet.'));
}

export function login(..._args: any[]): Promise<LoginResult> {
	return Promise.reject(new Error('Dialogs.login is not available on Tizen yet.'));
}

export function action(...args: any[]): Promise<string> {
	const options: ActionOptions = args.length === 1 && !isString(args[0]) ? args[0] : { message: args[0], cancelButtonText: isString(args[1]) ? args[1] : DialogStrings.CANCEL, actions: args[2] ?? [] };
	const buttons: DialogButton[] = (options.actions ?? []).map((text) => ({ text, value: text }));
	if (options.cancelButtonText) {
		buttons.push({ text: options.cancelButtonText, value: options.cancelButtonText });
	}
	return show<string>({ title: options.title, message: options.message, buttons });
}

export const Dialogs = { alert, confirm, prompt, login, action };

import { describe, it, expect } from 'vitest';
import { View } from './index.android';

const activityWindow = { name: 'activity window' };
const context = { getWindow: () => activityWindow };

function modalRoot(dialogWindow: object | null, extra: Record<string, any> = {}): any {
	const dialog = dialogWindow ? { getWindow: () => dialogWindow } : null;

	return { _context: context, _dialogFragment: { getDialog: () => dialog }, ...extra };
}

function child(parent: any): any {
	return { _context: context, parent };
}

function getClosestWindow(view: any): unknown {
	return View.prototype.getClosestWindow.call(view);
}

describe('View.getClosestWindow (Android)', () => {
	it('returns the dialog window for the modal root', () => {
		const dialogWindow = {};
		expect(getClosestWindow(modalRoot(dialogWindow))).toBe(dialogWindow);
	});

	it('returns the dialog window for a page inside a frame inside the modal root', () => {
		const dialogWindow = {};
		const page = child(child(modalRoot(dialogWindow)));
		expect(getClosestWindow(page)).toBe(dialogWindow);
		expect(getClosestWindow(child(page))).toBe(dialogWindow);
	});

	it('returns the activity window outside any modal', () => {
		expect(getClosestWindow(child(child({ _context: context })))).toBe(activityWindow);
	});

	it('returns the activity window while the modal has no dialog, even when its presenter has one', () => {
		const presenter = modalRoot({});
		expect(getClosestWindow(child(modalRoot(null, { _modalParent: presenter })))).toBe(activityWindow);
	});
});

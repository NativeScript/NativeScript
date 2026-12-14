import { describe, it, expect, afterEach, beforeEach, vi } from 'vitest';
import { getClosestDialogFragment, getTopmostModalDialog, isRealDevice } from './native-helper-for-android';
import { topmost } from '../ui/frame/frame-stack';
import { getRootView } from '../application/helpers-common';

vi.mock('../ui/frame/frame-stack', async (importOriginal) => ({
	...(await importOriginal<typeof import('../ui/frame/frame-stack')>()),
	topmost: vi.fn(),
}));

vi.mock('../application/helpers-common', async (importOriginal) => ({
	...(await importOriginal<typeof import('../application/helpers-common')>()),
	getRootView: vi.fn(),
}));

function setBuild(build: { FINGERPRINT?: string; HARDWARE?: string }) {
	(globalThis as any).android = { ...(globalThis as any).android, os: { Build: build } };
}

describe('isRealDevice (Android)', () => {
	const previousAndroid = (globalThis as any).android;

	afterEach(() => {
		(globalThis as any).android = previousAndroid;
	});

	it('is true on a physical device', () => {
		setBuild({ FINGERPRINT: 'google/husky/husky:14/AP1A.240305.019/11445699:user/release-keys', HARDWARE: 'husky' });
		expect(isRealDevice()).toBe(true);
	});

	it('is false on the Android Emulator', () => {
		setBuild({ FINGERPRINT: 'google/sdk_gphone64_arm64/emu64a:14/UE1A.230829.036/10857395:userdebug/dev-keys', HARDWARE: 'ranchu' });
		expect(isRealDevice()).toBe(false);

		setBuild({ FINGERPRINT: 'generic/sdk_phone_x86/generic_x86:9/PSR1.180720.012/4923214:userdebug/test-keys', HARDWARE: 'goldfish' });
		expect(isRealDevice()).toBe(false);
	});

	it('is false on Genymotion', () => {
		setBuild({ FINGERPRINT: 'Android/vbox86p/vbox86p:10/QQ1D.200205.002/1:userdebug/test-keys', HARDWARE: 'vbox86' });
		expect(isRealDevice()).toBe(false);
	});

	it('is true when the build fields are missing', () => {
		setBuild({});
		expect(isRealDevice()).toBe(true);
	});
});

function dialogFragment(dialog: object | null) {
	return { getDialog: () => dialog };
}

function chain(...views: Array<Record<string, any>>): any {
	for (let i = 1; i < views.length; i++) {
		views[i].parent = views[i - 1];
	}

	return views[views.length - 1];
}

describe('getClosestDialogFragment', () => {
	it('returns the fragment of a modal root itself', () => {
		const fragment = dialogFragment({});
		expect(getClosestDialogFragment(chain({ _dialogFragment: fragment }))).toBe(fragment);
	});

	it('finds the modal root from a direct child', () => {
		const fragment = dialogFragment({});
		expect(getClosestDialogFragment(chain({ _dialogFragment: fragment }, {}))).toBe(fragment);
	});

	it('finds the modal root from a view nested several levels deep', () => {
		const fragment = dialogFragment({});
		const page = chain({ _dialogFragment: fragment }, { name: 'frame' }, { name: 'page' }, { name: 'label' });
		expect(getClosestDialogFragment(page)).toBe(fragment);
	});

	it('returns the innermost modal when a modal root sits inside another modal', () => {
		const outer = dialogFragment({});
		const inner = dialogFragment({});
		expect(getClosestDialogFragment(chain({ _dialogFragment: outer }, {}, { _dialogFragment: inner }, {}))).toBe(inner);
	});

	it('does not cross from a modal root into the view that presented it', () => {
		const presenter = chain({ _dialogFragment: dialogFragment({}) }, {});
		const modalRoot = chain({ _modalParent: presenter }, {});
		expect(getClosestDialogFragment(modalRoot)).toBeUndefined();
	});

	it('returns undefined outside any modal', () => {
		expect(getClosestDialogFragment(chain({}, {}, {}))).toBeUndefined();
		expect(getClosestDialogFragment(undefined)).toBeUndefined();
	});
});

describe('getTopmostModalDialog', () => {
	let registry: any[];

	function view(props: Record<string, any> = {}): any {
		return {
			...props,
			_getRootModalViews: () => registry,
			_getRootModalHost() {
				let v = this;
				while (v.parent ?? v._modalParent) {
					v = v.parent ?? v._modalParent;
				}
				return v;
			},
		};
	}

	function showModal(presenter: any, dialog: object | null): any {
		const modalRoot = view({ _modalParent: presenter, _dialogFragment: dialogFragment(dialog) });
		presenter.modal = modalRoot;
		registry.push(modalRoot);
		return modalRoot;
	}

	beforeEach(() => {
		registry = [];
	});

	afterEach(() => {
		vi.mocked(topmost).mockReset();
		vi.mocked(getRootView).mockReset();
	});

	it('is null when there is no frame and no root view', () => {
		vi.mocked(topmost).mockReturnValue(undefined);
		expect(getTopmostModalDialog()).toBeNull();
	});

	it('is null for a frame outside any modal', () => {
		vi.mocked(topmost).mockReturnValue(chain(view(), view()));
		expect(getTopmostModalDialog()).toBeNull();
	});

	it('returns the dialog of a frame that is the modal root', () => {
		const dialog = {};
		const frame = showModal(chain(view(), view()), dialog);
		vi.mocked(topmost).mockReturnValue(frame);
		expect(getTopmostModalDialog()).toBe(dialog);
	});

	it('returns the dialog of a modal the frame is nested in', () => {
		const dialog = {};
		const modalRoot = showModal(chain(view(), view()), dialog);
		vi.mocked(topmost).mockReturnValue(chain(modalRoot, view(), view()));
		expect(getTopmostModalDialog()).toBe(dialog);
	});

	it('returns the dialog of a frameless modal shown over the topmost frame', () => {
		const dialog = {};
		const frame = view();
		const page = chain(frame, view());
		showModal(page, dialog);
		vi.mocked(topmost).mockReturnValue(frame);
		expect(getTopmostModalDialog()).toBe(dialog);
	});

	it('returns the dialog of a frameless modal shown over a frameless root view', () => {
		const dialog = {};
		const root = view();
		showModal(chain(root, view()), dialog);
		vi.mocked(topmost).mockReturnValue(undefined);
		vi.mocked(getRootView).mockReturnValue(root);
		expect(getTopmostModalDialog()).toBe(dialog);
	});

	it('prefers a modal the frame presented over the modal it is in', () => {
		const presented = {};
		const enclosing = showModal(chain(view(), view()), {});
		const frame = chain(enclosing, view());
		showModal(frame, presented);
		vi.mocked(topmost).mockReturnValue(frame);
		expect(getTopmostModalDialog()).toBe(presented);
	});

	it('falls back to the enclosing modal when the presented one has no dialog', () => {
		const enclosing = {};
		const frame = chain(showModal(chain(view(), view()), enclosing), view());
		showModal(frame, null);
		vi.mocked(topmost).mockReturnValue(frame);
		expect(getTopmostModalDialog()).toBe(enclosing);
	});

	it('ignores modals shown over another window', () => {
		const dialog = {};
		const frame = view();
		showModal(chain(frame, view()), dialog);
		showModal(chain(view(), view()), {});
		vi.mocked(topmost).mockReturnValue(frame);
		expect(getTopmostModalDialog()).toBe(dialog);
	});
});

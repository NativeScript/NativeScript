import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('../application/window-helper.linux', () => ({}));
vi.mock('../utils/gtk.linux', () => ({ connect: () => () => {} }));
vi.mock('./title-bar.linux', () => ({ LinuxTitleBar: class {} }));

import { LinuxNativeWindow } from './native-window.linux';

describe('LinuxNativeWindow.setMinSize', () => {
	const setSizeRequest = vi.fn();
	const gtkWindow = {};

	beforeEach(() => {
		setSizeRequest.mockReset();
		vi.stubGlobal('gtk_widget_set_size_request', setSizeRequest);
	});

	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it('sets the smallest size of the GtkWindow', () => {
		new LinuxNativeWindow(gtkWindow).setMinSize({ width: 500, height: 400 });

		expect(setSizeRequest).toHaveBeenCalledWith(gtkWindow, 500, 400);
	});

	it('leaves a missing side, or a cleared size, without a limit', () => {
		const window = new LinuxNativeWindow(gtkWindow);

		window.setMinSize({ width: 500 });
		window.setMinSize(null);

		expect(setSizeRequest.mock.calls).toEqual([
			[gtkWindow, 500, -1],
			[gtkWindow, -1, -1],
		]);
	});

	it('ignores a closed window', () => {
		const window = new LinuxNativeWindow(gtkWindow);
		window._surfaceGone = true;

		window.setMinSize({ width: 500 });

		expect(setSizeRequest).not.toHaveBeenCalled();
	});
});

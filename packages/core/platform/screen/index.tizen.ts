import { getWindowSize } from '../../application/window-helper.tizen';
import { layout } from '../../utils/layout-helper';

class MainScreen {
	get widthPixels(): number {
		return getWindowSize().width;
	}

	get heightPixels(): number {
		return getWindowSize().height;
	}

	get scale(): number {
		return layout.getDisplayDensity();
	}

	get widthDIPs(): number {
		return layout.toDeviceIndependentPixels(this.widthPixels);
	}

	get heightDIPs(): number {
		return layout.toDeviceIndependentPixels(this.heightPixels);
	}

	public _updateMetrics(): void {}
}

export class Screen {
	static mainScreen = new MainScreen();
}

export const screen = Screen;

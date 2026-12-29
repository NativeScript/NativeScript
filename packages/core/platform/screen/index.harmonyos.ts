import { getDisplaySize } from '../../application/window-helper.harmonyos';
import { layout } from '../../utils/layout-helper';

class MainScreen {
	get widthPixels(): number {
		return getDisplaySize().width;
	}

	get heightPixels(): number {
		return getDisplaySize().height;
	}

	get scale(): number {
		return layout.getDisplayDensity();
	}

	get widthDIPs(): number {
		return this.widthPixels / this.scale;
	}

	get heightDIPs(): number {
		return this.heightPixels / this.scale;
	}

	public _updateMetrics(): void {}
}

export class Screen {
	static mainScreen = new MainScreen();
}

export const screen = Screen;

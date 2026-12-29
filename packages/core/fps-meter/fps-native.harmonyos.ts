import { host } from 'ns:arkts';
import { getTimeInFrameBase } from '../animation-frame/animation-native';

export class FPSCallback {
	public running = false;
	private _requested = false;
	private readonly _frameCallback = { onFrame: () => this._frame() };

	constructor(private onFrame: (currentTimeMillis: number) => void) {}

	private _request(): void {
		if (!this._requested) {
			this._requested = true;
			if (host.uiContext) {
				host.uiContext.postFrameCallback(this._frameCallback);
			} else {
				setTimeout(this._frameCallback.onFrame, 1000 / 60);
			}
		}
	}

	private _frame(): void {
		this._requested = false;
		if (this.running) {
			this._request();
			this.onFrame(getTimeInFrameBase());
		}
	}

	public start() {
		this.running = true;
		this._request();
	}

	public stop() {
		this.running = false;
	}
}

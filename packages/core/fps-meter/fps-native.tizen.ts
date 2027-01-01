const FRAME_MS = 1000 / 60;

export class FPSCallback {
	public running = false;
	private _timer: ReturnType<typeof setInterval> | null = null;

	constructor(private onFrame: (currentTimeMillis: number) => void) {}

	public start() {
		if (!this.running) {
			this.running = true;
			this._timer = setInterval(() => this.onFrame(Number(g_get_monotonic_time()) / 1000), FRAME_MS);
		}
	}

	public stop() {
		if (this.running) {
			this.running = false;
			clearInterval(this._timer);
			this._timer = null;
		}
	}
}

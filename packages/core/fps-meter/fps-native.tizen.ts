import { setFrameHandler } from '../utils/nui.tizen';

const running = new Set<FPSCallback>();

function tick(time: number) {
	for (const callback of [...running]) {
		callback.onFrame(time);
	}
}

/** Frames of the display, which NUI draws in step with. */
export class FPSCallback {
	constructor(public onFrame: (currentTimeMillis: number) => void) {}

	get running(): boolean {
		return running.has(this);
	}

	start() {
		if (running.size === 0) {
			setFrameHandler(tick);
		}
		running.add(this);
	}

	stop() {
		if (running.delete(this) && running.size === 0) {
			setFrameHandler(null);
		}
	}
}

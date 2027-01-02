// only a worker's global scope has it
const mainThread = typeof (globalThis as any).postMessage !== 'function';

export function isMainThread(): boolean {
	return mainThread;
}

export function dispatchToMainThread(func: () => void): void {
	if (!mainThread) {
		throw new Error("A worker's function can't run on the main thread: use postMessage.");
	}
	setTimeout(func, 0);
}

export function dispatchToUIThread(func: () => void): void {
	dispatchToMainThread(func);
}

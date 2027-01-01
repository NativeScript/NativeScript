declare function getpid(): number;
declare function pthread_self(): any;
declare function pthread_gettid_np(thread: any): number;

let mainThread: boolean;

// JavaScript stays on the thread it started on
export function isMainThread(): boolean {
	return (mainThread ??= pthread_gettid_np(pthread_self()) === getpid());
}

export function dispatchToMainThread(func: () => void): void {
	if (!isMainThread()) {
		throw new Error("A worker's function can't run on the main thread: use postMessage.");
	}
	setTimeout(func, 0);
}

export function dispatchToUIThread(func: () => void): void {
	dispatchToMainThread(func);
}

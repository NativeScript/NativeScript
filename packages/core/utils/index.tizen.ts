import { Trace } from '../trace';
import { callWindow, Op } from './nui.tizen';
import { debounce, throttle } from './shared';

export { clearInterval, clearTimeout, setInterval, setTimeout } from '../timer';
export * from './animation-helpers';
export * from './common';
export * from './constants';
export * from './debug';
export * from './layout-helper';
export * from './macrotask-scheduler';
export * from './mainthread-helper';
export * from './native-helper';
export * from './shared';
export * from './types';

export function GC() {
	if (typeof gc === 'function') {
		(gc as any)();
	}
}

const throttledGC = new Map<number, () => void>();
const debouncedGC = new Map<number, () => void>();

export function queueGC(delay = 900, useThrottle?: boolean) {
	const queue = useThrottle ? throttledGC : debouncedGC;
	if (!queue.has(delay)) {
		queue.set(delay, useThrottle ? throttle(() => GC(), delay) : debounce(() => GC(), delay));
	}
	queue.get(delay)();
}

export function releaseNativeObject(_object: any): void {}

export function openUrl(location: string): boolean {
	try {
		const control = new Tizen.Applications.AppControl();
		control.Operation = 'http://tizen.org/appcontrol/operation/view';
		control.Uri = location.trim();
		Tizen.Applications.AppControl.SendLaunchRequest(control);
		return true;
	} catch (e) {
		Trace.write(`Failed to open ${location}: ${e}`, Trace.categories.Error, Trace.messageType.error);
		return false;
	}
}

export function openUrlAsync(location: string): Promise<boolean> {
	return Promise.resolve(openUrl(location));
}

export function openFile(filePath: string, _title?: string): boolean {
	return openUrl(`file://${filePath}`);
}

export function dismissSoftInput(_nativeView?: any): void {
	callWindow(Op.Focus);
}

export function dismissKeyboard(): void {
	dismissSoftInput();
}

export function copyToClipboard(_value: string): void {
	Trace.write('The clipboard is not available on Tizen.', Trace.categories.Error, Trace.messageType.warn);
}

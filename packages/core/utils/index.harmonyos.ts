import { host } from 'ns:arkts';
import { systemModule } from './arkts.harmonyos';
import { Trace } from '../trace';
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

let throttledGC: Map<number, () => void>;
let debouncedGC: Map<number, () => void>;

export function queueGC(delay = 900, useThrottle?: boolean) {
	if (useThrottle) {
		if (!throttledGC) {
			throttledGC = new Map();
		}
		if (!throttledGC.get(delay)) {
			throttledGC.set(
				delay,
				throttle(() => GC(), delay),
			);
		}
		throttledGC.get(delay)();
	} else {
		if (!debouncedGC) {
			debouncedGC = new Map();
		}
		if (!debouncedGC.get(delay)) {
			debouncedGC.set(
				delay,
				debounce(() => GC(), delay),
			);
		}
		debouncedGC.get(delay)();
	}
}

export function releaseNativeObject(_object: any): void {}

function viewData(want: Record<string, unknown>): Promise<boolean> {
	return host.context.startAbility({ action: 'ohos.want.action.viewData', ...want }).then(
		() => true,
		(error: any) => {
			Trace.write(`Failed to open ${want.uri}: ${error?.message ?? error}`, Trace.categories.Error, Trace.messageType.error);
			return false;
		},
	);
}

export function openUrlAsync(location: string): Promise<boolean> {
	return viewData({ entities: ['entity.system.browsable'], uri: location.trim() });
}

export function openUrl(location: string): boolean {
	openUrlAsync(location);
	return true;
}

const FLAG_READ_URI = 1;

export function openFile(filePath: string, _title: string = 'Open File...'): boolean {
	const extension = filePath.slice(filePath.lastIndexOf('.'));
	const type = systemModule('@ohos.data.uniformTypeDescriptor').getUniformDataTypeByFilenameExtension(extension);
	viewData({ uri: systemModule('@ohos.file.fileuri').getUriFromPath(filePath), type, flags: FLAG_READ_URI });
	return true;
}

export function dismissSoftInput(_nativeView?: any): void {
	host.uiContext?.getFocusController().clearFocus();
}

export function dismissKeyboard(): void {
	dismissSoftInput();
}

export function copyToClipboard(value: string): void {
	const pasteboard = systemModule('@ohos.pasteboard');
	pasteboard.getSystemPasteboard().setDataSync(pasteboard.createData('text/plain', value));
}

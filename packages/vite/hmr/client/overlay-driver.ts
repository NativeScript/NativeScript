/**
 * Client-side access to the HMR dev overlay. The overlay runtime and its state
 * are installed at boot (`shared/runtime/dev-overlay.ts`) and reached through
 * the dev globals' `overlay`. Every call soft-fails when the overlay is absent
 * or opted out.
 */
import { nsDev } from '../shared/runtime/dev-globals.js';
import type { HmrConnectionStage, HmrOverlayStageInfo, HmrUpdateStage } from '../shared/runtime/dev-overlay-snapshots.js';

export interface HmrOverlayDriver {
	setUpdateStage(stage: HmrUpdateStage, info?: HmrOverlayStageInfo): void;
	setConnectionStage(stage: HmrConnectionStage, info?: HmrOverlayStageInfo): void;
	hide(reason?: string): void;
}

function getOverlayApi(): any {
	try {
		return nsDev().overlay || null;
	} catch {}
	return null;
}

function call(method: string, ...args: unknown[]): void {
	try {
		const api = getOverlayApi();
		if (api && typeof api[method] === 'function') {
			api[method](...args);
		}
	} catch {}
}

export const overlayDriver: HmrOverlayDriver = {
	setUpdateStage: (stage, info) => call('setUpdateStage', stage, info),
	setConnectionStage: (stage, info) => call('setConnectionStage', stage, info),
	hide: (reason) => call('hide', reason),
};

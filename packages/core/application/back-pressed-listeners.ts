import type { Observable } from '../data/observable';

const BACK_PRESSED_EVENT = 'activityBackPressed';

let changedHandler: () => void;

/**
 * @internal
 */
export function _setBackPressedListenersChangedHandler(handler: () => void): void {
	changedHandler = handler;
}

/**
 * @internal
 */
export function _onEventListenersChanged(eventNames: string): void {
	if (changedHandler && typeof eventNames === 'string' && eventNames.indexOf(BACK_PRESSED_EVENT) !== -1) {
		changedHandler();
	}
}

/**
 * Reports back-pressed listener changes of an observable that has no subclass to override.
 * @internal
 */
export function _observeBackPressedListeners(observable: Pick<Observable, 'addEventListener' | 'removeEventListener'>): void {
	const addEventListener = observable.addEventListener;
	const removeEventListener = observable.removeEventListener;
	observable.addEventListener = function (eventNames: string, ...args: any[]) {
		addEventListener.call(this, eventNames, ...args);
		_onEventListenersChanged(eventNames);
	};
	observable.removeEventListener = function (eventNames: string, ...args: any[]) {
		removeEventListener.call(this, eventNames, ...args);
		_onEventListenersChanged(eventNames);
	};
}

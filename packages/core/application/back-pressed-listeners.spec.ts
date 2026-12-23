import { describe, it, expect, vi, afterEach } from 'vitest';
import { Observable } from '../data/observable';
import { _observeBackPressedListeners, _setBackPressedListenersChangedHandler } from './back-pressed-listeners';

describe('back pressed listener changes', () => {
	afterEach(() => {
		_setBackPressedListenersChangedHandler(undefined);
	});

	it('reports adding and removing back pressed listeners only', () => {
		const handler = vi.fn();
		_setBackPressedListenersChangedHandler(handler);
		const observable = new Observable();
		_observeBackPressedListeners(observable);
		const listener = () => {};

		observable.on('tap', listener);
		expect(handler).not.toHaveBeenCalled();

		observable.on('activityBackPressed', listener);
		expect(handler).toHaveBeenCalledTimes(1);
		expect(observable.hasListeners('activityBackPressed')).toBe(true);

		observable.off('activityBackPressed', listener);
		expect(handler).toHaveBeenCalledTimes(2);
		expect(observable.hasListeners('activityBackPressed')).toBe(false);
	});
});

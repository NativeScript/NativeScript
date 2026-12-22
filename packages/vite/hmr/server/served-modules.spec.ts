import { describe, expect, it, vi } from 'vitest';
import { ServedModules } from './served-modules.js';

describe('ServedModules.onRecord', () => {
	it('calls each listener with the recorded URL until it is removed', () => {
		const served = new ServedModules();
		const listener = vi.fn();
		const remove = served.onRecord(listener);
		served.record('/src/main.ts', 0);
		remove();
		served.record('/src/app.ts', 0);
		expect(listener.mock.calls).toEqual([['/src/main.ts']]);
	});
});

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const views = new Map<number, unknown>();
const rootView = { typeName: 'Frame' };

vi.mock('./devtools-elements.common', () => ({
	getAppRootView: () => rootView,
	getViewById: (nodeId: number) => views.get(nodeId),
}));

import { exposeViewReferences, setInspectedNode } from './devtools-references';

describe('devtools-references', () => {
	const originalInspector = global.__inspector;

	beforeEach(() => {
		views.clear();
		global.__inspector = undefined;
		exposeViewReferences();
	});

	afterEach(() => {
		setInspectedNode(undefined);
		delete (global as any).$0;
		global.__inspector = originalInspector;
	});

	it('looks up the root view and views by node id', () => {
		const label = { typeName: 'Label' };
		views.set(7, label);

		expect(global.__inspector.getRootView()).toBe(rootView);
		expect(global.__inspector.getViewById(7)).toBe(label);
		expect(global.__inspector.getViewById(8)).toBeUndefined();
	});

	it('keeps what is already on __inspector', () => {
		const inspector = { isConnected: true } as any;
		global.__inspector = inspector;
		exposeViewReferences();

		expect(global.__inspector).toBe(inspector);
		expect(inspector.isConnected).toBe(true);
		expect(inspector.getRootView()).toBe(rootView);
	});

	it('resolves $0 to the inspected node for as long as its view lives', () => {
		const button = { typeName: 'Button' };
		views.set(3, button);
		expect((global as any).$0).toBeUndefined();

		setInspectedNode(3);
		expect((global as any).$0).toBe(button);

		views.delete(3);
		expect((global as any).$0).toBeUndefined();
	});
});

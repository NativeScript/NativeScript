import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { InspectorError } from '../inspector';
import type { InspectorClient } from '../inspector';

const views = new Map<number, unknown>();

vi.mock('./devtools-elements.common', () => ({
	getViewById: (nodeId: number) => views.get(nodeId),
}));

import { exposeInspectedNodeGlobal, exposeViewReferences, setInspectedNode, viewForObject } from './devtools-references';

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

	it('looks up views by node id', () => {
		const label = { typeName: 'Label' };
		views.set(7, label);

		expect(global.__inspector.getViewById(7)).toBe(label);
		expect(global.__inspector.getViewById(8)).toBeUndefined();
	});

	it('keeps what is already on __inspector', () => {
		const inspector = { isConnected: true } as any;
		global.__inspector = inspector;
		exposeViewReferences();

		expect(global.__inspector).toBe(inspector);
		expect(inspector.isConnected).toBe(true);
		expect(inspector.getViewById).toBeTypeOf('function');
	});

	it('leaves $0 to V8 unless asked for the global', () => {
		expect(Object.getOwnPropertyDescriptor(global, '$0')).toBeUndefined();
	});

	it('resolves the global $0 to the inspected node for as long as its view lives', () => {
		exposeInspectedNodeGlobal();
		const button = { typeName: 'Button' };
		views.set(3, button);
		expect((global as any).$0).toBeUndefined();

		setInspectedNode(3);
		expect((global as any).$0).toBe(button);

		views.delete(3);
		expect((global as any).$0).toBeUndefined();
	});

	describe('viewForObject', () => {
		const clientWith = (value: unknown): InspectorClient => ({
			closed: false,
			emit: vi.fn(),
			objects: { wrap: vi.fn(), unwrap: () => value, releaseGroup: vi.fn(), setInspected: vi.fn() },
		});

		it('gives the view behind an object id', () => {
			const view = { _domId: 5 };
			views.set(5, view);

			expect(viewForObject(clientWith(view), 'obj')).toBe(view);
		});

		it('refuses objects that are not nodes in the document', () => {
			const detached = { _domId: 9 };

			expect(() => viewForObject(clientWith(detached), 'obj')).toThrow(InspectorError);
			expect(() => viewForObject(clientWith({ id: 'plain' }), 'obj')).toThrow(InspectorError);
		});

		it('refuses object ids without remote-object support', () => {
			expect(() => viewForObject({ closed: false, emit: vi.fn(), objects: null }, 'obj')).toThrow(/ns:inspector/);
		});
	});
});

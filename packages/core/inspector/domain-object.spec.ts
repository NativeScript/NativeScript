import { describe, expect, it, vi } from 'vitest';

type Listener = (client: object) => void;
const handlers = new Map<string, Function>();
const listeners: Record<string, Listener[]> = { enable: [], disable: [], close: [] };

vi.mock('./index', () => ({
	provide: () => ({ dispose: vi.fn() }),
	handle: (method: string, fn: Function) => {
		handlers.set(method, fn);

		return { dispose: vi.fn() };
	},
	on: (event: string, domainOrFn: unknown, fn?: Listener) => {
		listeners[event].push((event === 'close' ? domainOrFn : fn) as Listener);

		return { dispose: vi.fn() };
	},
}));

import { serveDomainObject } from './domain-object';

class Base {
	inherited() {
		return 'inherited';
	}
}

class TestDomain extends Base {
	enable = vi.fn();
	disable = vi.fn();
	echo(params: { value: number }, client: object, next: () => unknown) {
		return params.value === 0 ? next() : { value: params.value, client };
	}
}

const fire = (event: string, client: object) => listeners[event].forEach((listener) => listener(client));

describe('serveDomainObject', () => {
	it('serves methods, inherited ones included, with the client and next', () => {
		const domain = new TestDomain();
		serveDomainObject('Test', domain);
		const client = {};

		expect(handlers.get('Test.echo')({ value: 2 }, client, () => 'next')).toEqual({ value: 2, client });
		expect(handlers.get('Test.echo')({ value: 0 }, client, () => 'next')).toBe('next');
		expect(handlers.get('Test.inherited')({}, client, () => undefined)).toBe('inherited');
		expect(handlers.has('Test.enable')).toBe(false);
		expect(handlers.has('Test.constructor')).toBe(false);
	});

	it('enables for the first client and disables after the last one leaves', () => {
		const domain = new TestDomain();
		listeners.enable = [];
		listeners.disable = [];
		listeners.close = [];
		serveDomainObject('Test', domain);
		const [a, b] = [{}, {}];

		fire('enable', a);
		fire('enable', b);
		expect(domain.enable).toHaveBeenCalledTimes(1);
		fire('disable', a);
		expect(domain.disable).not.toHaveBeenCalled();
		fire('close', b);
		expect(domain.disable).toHaveBeenCalledTimes(1);
		fire('close', a);
		expect(domain.disable).toHaveBeenCalledTimes(1);
	});

	it('tolerates old domain objects that refuse a second enable', () => {
		const domain = new TestDomain();
		domain.enable.mockImplementation(() => {
			throw new Error('One TestDomainDebugger may be enabled at a time.');
		});
		listeners.enable = [];
		const error = vi.spyOn(console, 'error').mockImplementation(() => {});
		serveDomainObject('Test', domain);

		fire('enable', {});
		expect(error).not.toHaveBeenCalled();
		error.mockRestore();
	});
});

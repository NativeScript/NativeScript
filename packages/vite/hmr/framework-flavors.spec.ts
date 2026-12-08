import { describe, expect, it } from 'vitest';
import { getFrameworkFlavor, getFrameworkServerStrategy, isBuiltInFlavor, registerFrameworkFlavor } from './framework-flavors.js';

const server = { flavor: 'fw', importMapSpecifiers: () => ['fw-runtime'] };

describe('registerFrameworkFlavor', () => {
	it('rejects a built-in name and a mismatched server flavor', () => {
		expect(() => registerFrameworkFlavor({ flavor: 'vue', server: { ...server, flavor: 'vue' } })).toThrow(/built-in/);
		expect(() => registerFrameworkFlavor({ flavor: 'fw', server: { flavor: 'typescript' } })).toThrow(/declares flavor "typescript"/);
	});

	it('registers and looks up a flavor', () => {
		registerFrameworkFlavor({ flavor: 'fw', server });
		expect(getFrameworkFlavor('fw')?.server).toBe(server);
		expect(getFrameworkFlavor('nope')).toBeUndefined();
	});

	it('registers angular, which is not built in', () => {
		registerFrameworkFlavor({ flavor: 'angular' });
		expect(isBuiltInFlavor('angular')).toBe(false);
		expect(getFrameworkFlavor('angular')?.flavor).toBe('angular');
	});

	it('accepts a flavor without a server strategy', () => {
		registerFrameworkFlavor({ flavor: 'bare' });
		expect(getFrameworkServerStrategy('bare')).toBeUndefined();
	});
});

describe('getFrameworkServerStrategy', () => {
	it('returns built-in strategies before registered ones', () => {
		expect(getFrameworkServerStrategy('vue')?.flavor).toBe('vue');
		registerFrameworkFlavor({ flavor: 'fw', server });
		expect(getFrameworkServerStrategy('fw')).toBe(server);
		expect(getFrameworkServerStrategy('unknown')).toBeUndefined();
	});
});

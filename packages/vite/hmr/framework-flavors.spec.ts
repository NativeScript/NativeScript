import { describe, expect, it } from 'vitest';
import { getFrameworkFlavor, getFrameworkServerStrategy, isBuiltInFlavor, registerFrameworkFlavor } from './framework-flavors.js';

const server = { flavor: 'fw', importMapSpecifiers: () => ['fw-runtime'] };

describe('registerFrameworkFlavor', () => {
	it('rejects a built-in name and a mismatched server flavor', () => {
		expect(() => registerFrameworkFlavor({ flavor: 'typescript', server: { ...server, flavor: 'typescript' } })).toThrow(/built-in/);
		expect(() => registerFrameworkFlavor({ flavor: 'fw', server: { flavor: 'typescript' } })).toThrow(/declares flavor "typescript"/);
	});

	it('registers and looks up a flavor', () => {
		registerFrameworkFlavor({ flavor: 'fw', server });
		expect(getFrameworkFlavor('fw')?.server).toBe(server);
		expect(getFrameworkFlavor('nope')).toBeUndefined();
	});

	it.each(['angular', 'react', 'solid', 'svelte', 'vue'])('registers %s, which is not built in', (flavor) => {
		registerFrameworkFlavor({ flavor });
		expect(isBuiltInFlavor(flavor)).toBe(false);
		expect(getFrameworkFlavor(flavor)?.flavor).toBe(flavor);
	});

	it('accepts a flavor without a server strategy', () => {
		registerFrameworkFlavor({ flavor: 'bare' });
		expect(getFrameworkServerStrategy('bare')).toBeUndefined();
	});
});

describe('getFrameworkServerStrategy', () => {
	it('returns built-in strategies before registered ones', () => {
		expect(getFrameworkServerStrategy('typescript')?.flavor).toBe('typescript');
		registerFrameworkFlavor({ flavor: 'fw', server });
		expect(getFrameworkServerStrategy('fw')).toBe(server);
		expect(getFrameworkServerStrategy('unknown')).toBeUndefined();
	});
});

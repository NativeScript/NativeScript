import { afterEach, describe, expect, it, vi } from 'vitest';

const g = globalThis as any;
const hadRequire = Object.prototype.hasOwnProperty.call(g, 'require');
const previousRequire = g.require;

async function install(runtimeRequire: unknown) {
	vi.resetModules();
	if (runtimeRequire === undefined) delete g.require;
	else g.require = runtimeRequire;
	await import('./strict-global-require.js');
	return g.require as (...args: unknown[]) => unknown;
}

describe('strict global require', () => {
	afterEach(() => {
		if (hadRequire) g.require = previousRequire;
		else delete g.require;
	});

	it('stays a function', async () => {
		expect(typeof (await install(vi.fn()))).toBe('function');
		expect(typeof (await install(undefined))).toBe('function');
	});

	it.each(['lodash', '@nativescript/core', './local.js', '/data/app/worker.js', 'file:///data/app/worker.js', 'inspector_modules', 'http://192.168.1.2:5173/src/a.ts', 'ns:module', 'node:url'])('throws for %s, naming it, without calling the runtime require', async (specifier) => {
		const runtimeRequire = vi.fn();
		const shadow = await install(runtimeRequire);
		expect(() => shadow(specifier)).toThrow(`require(${JSON.stringify(specifier)}): the global require is not available in dev`);
		expect(runtimeRequire).not.toHaveBeenCalled();
	});
});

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

	it.each(['ns:runtime', 'ns:module', 'node:module', 'node:url'])('hands %s to the runtime require and returns what it returns', async (specifier) => {
		const exports = { specifier };
		const runtimeRequire = vi.fn(() => exports);
		const shadow = await install(runtimeRequire);
		expect(shadow).not.toBe(runtimeRequire);
		expect(shadow(specifier)).toBe(exports);
		expect(runtimeRequire).toHaveBeenCalledExactlyOnceWith(specifier);
	});

	it('warns once per builtin, naming it', async () => {
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
		try {
			const shadow = await install(vi.fn());
			shadow('ns:runtime');
			shadow('ns:runtime');
			shadow('node:module');
			expect(warn).toHaveBeenCalledTimes(2);
			expect(warn.mock.calls[0][0]).toMatch(/^require\("ns:runtime"\) reached the global require/);
			expect(warn.mock.calls[1][0]).toMatch(/^require\("node:module"\) reached the global require/);
		} finally {
			warn.mockRestore();
		}
	});

	it('does not warn for what it throws on', async () => {
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
		try {
			const shadow = await install(vi.fn());
			expect(() => shadow('lodash')).toThrow();
			expect(warn).not.toHaveBeenCalled();
		} finally {
			warn.mockRestore();
		}
	});

	it('passes on what the runtime require throws for a builtin', async () => {
		const shadow = await install(() => {
			throw new Error('No such built-in module: node:fs');
		});
		expect(() => shadow('node:fs')).toThrow('No such built-in module: node:fs');
	});

	it('throws for a builtin when the runtime had no require', async () => {
		const shadow = await install(undefined);
		expect(() => shadow('ns:runtime')).toThrow('require("ns:runtime"): the global require is not available in dev');
	});

	it.each(['lodash', '@nativescript/core', './local.js', '/data/app/worker.js', 'file:///data/app/worker.js', 'app:///worker.js', 'inspector_modules', 'http://192.168.1.2:5173/src/a.ts', 'node-fetch', 'ns', 'NS:runtime', ' ns:runtime', 'internal/events'])('throws for %s, naming it, without calling the runtime require', async (specifier) => {
		const runtimeRequire = vi.fn();
		const shadow = await install(runtimeRequire);
		expect(() => shadow(specifier)).toThrow(`require(${JSON.stringify(specifier)}): the global require is not available in dev`);
		expect(runtimeRequire).not.toHaveBeenCalled();
	});

	it('says how to turn the check off', async () => {
		const shadow = await install(vi.fn());
		expect(() => shadow('lodash')).toThrow(/Unset NS_VITE_STRICT_REQUIRE to turn this check off\.$/);
	});

	it('throws for a non-string specifier without calling the runtime require', async () => {
		const runtimeRequire = vi.fn();
		const shadow = await install(runtimeRequire);
		expect(() => shadow({ toString: () => 'ns:runtime' })).toThrow('the global require is not available in dev');
		expect(() => shadow()).toThrow('require(undefined)');
		expect(runtimeRequire).not.toHaveBeenCalled();
	});
});

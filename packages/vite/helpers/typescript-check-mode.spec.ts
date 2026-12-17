import { afterEach, describe, expect, it, vi } from 'vitest';
import { resolveTypeCheckMode, type TypeCheckSetting } from './typescript-check.js';

const cliFlags = vi.hoisted(() => ({ current: {} as Record<string, string | boolean> }));
vi.mock('./cli-flags.js', () => ({ getCliFlags: () => cliFlags.current, resolvePlatform: () => 'ios' }));

function resolveWith(sources: { flags?: Record<string, string | boolean>; env?: string; option?: TypeCheckSetting }) {
	cliFlags.current = sources.flags ?? {};
	if (sources.env === undefined) {
		delete process.env.NS_VITE_TYPECHECK;
	} else {
		process.env.NS_VITE_TYPECHECK = sources.env;
	}
	return resolveTypeCheckMode(sources.option);
}

describe('resolveTypeCheckMode', () => {
	const savedEnv = process.env.NS_VITE_TYPECHECK;

	afterEach(() => {
		cliFlags.current = {};
		if (savedEnv === undefined) {
			delete process.env.NS_VITE_TYPECHECK;
		} else {
			process.env.NS_VITE_TYPECHECK = savedEnv;
		}
	});

	it("defaults to 'error' when no flag, env or option is set", () => {
		expect(resolveWith({})).toBe('error');
	});

	describe('precedence', () => {
		it('lets the CLI flag beat NS_VITE_TYPECHECK and the option', () => {
			expect(resolveWith({ flags: { typecheck: 'off' }, env: 'warn', option: 'error' })).toBe('off');
			expect(resolveWith({ flags: { typecheck: 'warn' }, env: 'off', option: false })).toBe('warn');
			expect(resolveWith({ flags: { typecheck: 'error' }, env: 'off', option: false })).toBe('error');
		});

		it('lets NS_VITE_TYPECHECK beat the option', () => {
			expect(resolveWith({ env: 'off', option: true })).toBe('off');
			expect(resolveWith({ env: 'warn', option: 'error' })).toBe('warn');
			expect(resolveWith({ env: 'true', option: { enabled: false } })).toBe('error');
		});

		it('uses the option when neither the flag nor the env is set', () => {
			expect(resolveWith({ option: false })).toBe('off');
			expect(resolveWith({ option: 'warn' })).toBe('warn');
			expect(resolveWith({ option: true })).toBe('error');
		});

		it('reads the flag as typecheck, then type-check, then typeCheck', () => {
			expect(resolveWith({ flags: { 'type-check': 'off' } })).toBe('off');
			expect(resolveWith({ flags: { typeCheck: 'warn' } })).toBe('warn');
			expect(resolveWith({ flags: { typecheck: 'warn', 'type-check': 'off', typeCheck: 'off' } })).toBe('warn');
			expect(resolveWith({ flags: { 'type-check': 'off', typeCheck: 'warn' } })).toBe('off');
		});

		it('ignores an unrecognized flag or env value and falls through to the next source', () => {
			expect(resolveWith({ flags: { typecheck: 'maybe' }, env: 'off' })).toBe('off');
			expect(resolveWith({ env: 'maybe', option: 'warn' })).toBe('warn');
			expect(resolveWith({ flags: { typecheck: 'maybe' }, env: 'maybe' })).toBe('error');
		});

		it('ignores a bare --env.typecheck, which arrives as boolean true', () => {
			expect(resolveWith({ flags: { typecheck: true }, env: 'off' })).toBe('off');
			expect(resolveWith({ flags: { typecheck: true } })).toBe('error');
		});
	});

	describe('vocabulary', () => {
		it.each([
			['off', 'off'],
			['false', 'off'],
			['disabled', 'off'],
			['warn', 'warn'],
			['warning', 'warn'],
			['log', 'warn'],
			['error', 'error'],
			['strict', 'error'],
			['true', 'error'],
			['  WARN ', 'warn'],
			['Off', 'off'],
		] as const)('maps %j to %j from the flag and from the env', (value, expected) => {
			expect(resolveWith({ flags: { typecheck: value }, option: expected === 'off' ? 'error' : 'off' })).toBe(expected);
			expect(resolveWith({ env: value, option: expected === 'off' ? 'error' : 'off' })).toBe(expected);
		});

		it.each(['on', 'yes', '1', '0', 'no', ''])('does not recognize %j, so the next source decides', (value) => {
			expect(resolveWith({ flags: { typecheck: value }, option: 'warn' })).toBe('warn');
			expect(resolveWith({ env: value, option: 'warn' })).toBe('warn');
		});

		it('treats an unrecognized option string as unset', () => {
			expect(resolveWith({ option: 'loud' as TypeCheckSetting })).toBe('error');
		});

		it('reads the object form of the option', () => {
			expect(resolveWith({ option: {} })).toBe('error');
			expect(resolveWith({ option: { enabled: false } })).toBe('off');
			expect(resolveWith({ option: { failOnError: false } })).toBe('warn');
			expect(resolveWith({ option: { mode: 'warn' } })).toBe('warn');
			expect(resolveWith({ option: { mode: 'off' } })).toBe('off');
			expect(resolveWith({ option: { mode: 'warn', failOnError: true } })).toBe('error');
			expect(resolveWith({ option: { enabled: false, failOnError: true } })).toBe('off');
			expect(resolveWith({ option: { logDiagnostics: false } })).toBe('error');
		});
	});
});

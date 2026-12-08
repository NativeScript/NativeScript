import { describe, expect, it, vi } from 'vitest';
import { restyleRootAndModals } from './restyle-roots';

function view(overrides: Record<string, unknown> = {}) {
	return { _onCssStateChange: vi.fn(), ...overrides };
}

describe('restyleRootAndModals', () => {
	it('restyles the root view', () => {
		const root = view();
		restyleRootAndModals(root);
		expect(root._onCssStateChange).toHaveBeenCalledTimes(1);
	});

	it('restyles every presented modal, which the root walk cannot reach', () => {
		const first = view();
		const second = view();
		const root = view({ _getRootModalViews: () => [first, second] });
		restyleRootAndModals(root);
		expect(first._onCssStateChange).toHaveBeenCalledTimes(1);
		expect(second._onCssStateChange).toHaveBeenCalledTimes(1);
	});

	it('keeps going when one view throws', () => {
		const broken = view({
			_onCssStateChange: () => {
				throw new Error('boom');
			},
		});
		const healthy = view();
		const root = view({ _getRootModalViews: () => [broken, healthy] });
		expect(() => restyleRootAndModals(root)).not.toThrow();
		expect(healthy._onCssStateChange).toHaveBeenCalledTimes(1);
	});

	it('survives a core build with no modal accessor', () => {
		const root = view({ _getRootModalViews: undefined });
		expect(() => restyleRootAndModals(root)).not.toThrow();
		expect(root._onCssStateChange).toHaveBeenCalledTimes(1);
	});

	it('survives _getRootModalViews throwing', () => {
		const root = view({
			_getRootModalViews: () => {
				throw new Error('no window');
			},
		});
		expect(() => restyleRootAndModals(root)).not.toThrow();
		expect(root._onCssStateChange).toHaveBeenCalledTimes(1);
	});

	it('ignores a missing root', () => {
		expect(() => restyleRootAndModals(null)).not.toThrow();
		expect(() => restyleRootAndModals(undefined)).not.toThrow();
	});
});

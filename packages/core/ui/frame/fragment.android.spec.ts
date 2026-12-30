import { afterEach, expect, it, vi } from 'vitest';

vi.mock('../embedding', () => ({ isEmbedded: () => false }));
vi.mock('./frame-helper-for-android', () => ({ setFragmentCallbacks: vi.fn() }));

afterEach(() => {
	vi.unstubAllGlobals();
});

it('calls native toString on the fragment after onDestroy clears its callbacks', async () => {
	const nativeToString = vi.fn(() => 'FragmentClass{123}');
	const FragmentBase = {
		prototype: { toString: nativeToString },
		extend: (_name: string, methods: object) => methods,
	};
	vi.stubGlobal('org', { nativescript: { widgets: { FragmentBase } } });

	const { fragmentClass } = await import('./fragment.android');
	const fragment = Object.create(fragmentClass);
	fragment._callbacks = { onDestroy: vi.fn(), toStringOverride: () => 'page' };
	expect(fragment.toString()).toBe('page');

	fragment.onDestroy();
	expect(fragment.toString()).toBe('FragmentClass{123}');
	expect(nativeToString.mock.contexts[0]).toBe(fragment);
});

import { describe, it, expect, vi, beforeAll, afterAll } from 'vitest';

vi.mock('../application/helpers', () => ({ androidGetCurrentActivity: () => undefined }));

import { getMargins, isNativelyShown } from './devtools-screen.android';

class FakeAndroidView {
	constructor(
		private parent: unknown,
		private alpha = 1,
		private shown = true,
	) {}

	getParent() {
		return this.parent;
	}
	getAlpha() {
		return this.alpha;
	}
	isShown() {
		return this.shown;
	}
}

describe('devtools-screen.android isNativelyShown', () => {
	const viewNamespace = (<any>global).android.view;
	const originalView = viewNamespace.View;

	beforeAll(() => {
		viewNamespace.View = FakeAndroidView;
	});

	afterAll(() => {
		viewNamespace.View = originalView;
	});

	function nsView(native: FakeAndroidView | undefined, parentNative?: FakeAndroidView) {
		return <any>{ nativeViewProtected: native, parent: parentNative ? { nativeViewProtected: parentNative } : undefined };
	}

	it('treats a view without a native view as shown', () => {
		expect(isNativelyShown(nsView(undefined))).toBe(true);
	});

	it('rejects a view that Android does not report as shown', () => {
		expect(isNativelyShown(nsView(new FakeAndroidView(null, 1, false)))).toBe(false);
	});

	it('rejects a view under a fully transparent native ancestor', () => {
		const parentNative = new FakeAndroidView(null);
		const wrapper = new FakeAndroidView(parentNative, 0);

		expect(isNativelyShown(nsView(new FakeAndroidView(wrapper), parentNative))).toBe(false);
	});

	it('does not read alpha above the parent view', () => {
		const transparentAncestor = new FakeAndroidView(null, 0);
		const parentNative = new FakeAndroidView(transparentAncestor);

		expect(isNativelyShown(nsView(new FakeAndroidView(parentNative), parentNative))).toBe(true);
	});

	it('stops at a parent that is not a view', () => {
		const viewRoot = { getParent: () => null };

		expect(isNativelyShown(nsView(new FakeAndroidView(new FakeAndroidView(viewRoot))))).toBe(true);
	});
});

describe('devtools-screen.android getMargins', () => {
	const viewNamespace = (<any>global).android.view;
	const originalViewGroup = viewNamespace.ViewGroup;
	class FakeMarginLayoutParams {
		constructor(
			public leftMargin = 0,
			public topMargin = 0,
			public rightMargin = 0,
			public bottomMargin = 0,
		) {}
	}

	beforeAll(() => {
		viewNamespace.ViewGroup = { MarginLayoutParams: FakeMarginLayoutParams };
	});

	afterAll(() => {
		viewNamespace.ViewGroup = originalViewGroup;
	});

	const effective = { effectiveMarginLeft: 5, effectiveMarginTop: 6, effectiveMarginRight: 7, effectiveMarginBottom: 8 };
	const nsView = (params: unknown) => <any>{ nativeViewProtected: { getLayoutParams: () => params }, ...effective };

	it('reads the margins the native layout params hold', () => {
		expect(getMargins(nsView(new FakeMarginLayoutParams(1, 2, 3, 4)))).toEqual({ left: 1, top: 2, right: 3, bottom: 4 });
	});

	it('falls back to the effective margins when the layout params hold none', () => {
		const expected = { left: 5, top: 6, right: 7, bottom: 8 };
		expect(getMargins(nsView(new FakeMarginLayoutParams()))).toEqual(expected);
		expect(getMargins(nsView({}))).toEqual(expected);
	});
});

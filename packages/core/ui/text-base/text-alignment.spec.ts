import { describe, it, expect, vi } from 'vitest';

vi.hoisted(() => {
	(globalThis as any).NSTextAlignment ??= { Left: 0, Center: 1, Right: 2, Justified: 3, Natural: 4 };
	(globalThis as any).UIControlContentHorizontalAlignment ??= { Center: 0, Left: 1, Right: 2 };
	(globalThis as any).UISemanticContentAttribute ??= { Unspecified: 0, ForceLeftToRight: 3, ForceRightToLeft: 4 };
});

import { Label } from '../label';
import { Button } from '../button';
import { getPhysicalTextAlignment, textAlignmentProperty } from '.';
import { directionProperty } from '../styling/style-properties';

describe('getPhysicalTextAlignment', () => {
	it.each([
		['start', 'ltr', 'left'],
		['start', 'rtl', 'right'],
		['end', 'ltr', 'right'],
		['end', 'rtl', 'left'],
	] as const)('resolves %s in %s to %s', (value, direction, expected) => {
		expect(getPhysicalTextAlignment(value, direction)).toBe(expected);
	});

	it.each(['left', 'center', 'right', 'justify', 'initial'] as const)('keeps %s in both directions', (value) => {
		expect(getPhysicalTextAlignment(value, 'ltr')).toBe(value);
		expect(getPhysicalTextAlignment(value, 'rtl')).toBe(value);
	});
});

describe('text-align start and end', () => {
	it('accepts start and end from CSS', () => {
		const label = new Label();

		label.setInlineStyle('text-align: start');
		expect(label.style.textAlignment).toBe('start');

		label.setInlineStyle('text-align: end');
		expect(label.style.textAlignment).toBe('end');
	});

	it('still rejects unknown keywords', () => {
		const label = new Label();

		expect(() => (label.style.textAlignment = 'middle' as any)).toThrow();
	});

	it('aligns label text to the start edge of the direction', () => {
		const label: any = new Label();
		const native: any = {};
		label.nativeViewProtected = native;

		label.style.direction = 'ltr';
		label[textAlignmentProperty.setNative]('start');
		expect(native.textAlignment).toBe(NSTextAlignment.Left);

		label.style.direction = 'rtl';
		label[textAlignmentProperty.setNative]('start');
		expect(native.textAlignment).toBe(NSTextAlignment.Right);
	});

	it('aligns label text to the end edge of the direction', () => {
		const label: any = new Label();
		const native: any = {};
		label.nativeViewProtected = native;

		label.style.direction = 'ltr';
		label[textAlignmentProperty.setNative]('end');
		expect(native.textAlignment).toBe(NSTextAlignment.Right);

		label.style.direction = 'rtl';
		label[textAlignmentProperty.setNative]('end');
		expect(native.textAlignment).toBe(NSTextAlignment.Left);
	});

	it('flips logical alignment when the direction changes at runtime', () => {
		const label: any = new Label();
		const native: any = {};
		label.nativeViewProtected = native;
		label.style.textAlignment = 'start';
		label.style.direction = 'ltr';
		label[textAlignmentProperty.setNative]('start');
		expect(native.textAlignment).toBe(NSTextAlignment.Left);

		label.style.direction = 'rtl';
		label[directionProperty.setNative]('rtl');

		expect(native.textAlignment).toBe(NSTextAlignment.Right);
	});

	it('leaves physical alignment alone when the direction changes', () => {
		const label: any = new Label();
		const native: any = {};
		label.nativeViewProtected = native;
		label.style.textAlignment = 'left';
		label.style.direction = 'ltr';
		label[textAlignmentProperty.setNative]('left');

		label.style.direction = 'rtl';
		label[directionProperty.setNative]('rtl');

		expect(native.textAlignment).toBe(NSTextAlignment.Left);
	});

	it('resolves logical alignment against the window direction when direction is unset', () => {
		const label: any = new Label();
		const native: any = {};
		label.nativeViewProtected = native;

		label.getNativeWindow = () => ({ layoutDirection: () => 'rtl' });
		label[textAlignmentProperty.setNative]('start');
		expect(native.textAlignment).toBe(NSTextAlignment.Right);

		label.getNativeWindow = () => undefined;
		label[textAlignmentProperty.setNative]('start');
		expect(native.textAlignment).toBe(NSTextAlignment.Left);
	});

	it('prefers the view direction over the window direction', () => {
		const label: any = new Label();
		const native: any = {};
		label.nativeViewProtected = native;
		label.getNativeWindow = () => ({ layoutDirection: () => 'rtl' });

		label.style.direction = 'ltr';
		label[textAlignmentProperty.setNative]('start');

		expect(native.textAlignment).toBe(NSTextAlignment.Left);
	});

	it('aligns button content to the start edge of the direction', () => {
		const button: any = new Button();
		const native: any = { titleLabel: {} };
		button.nativeViewProtected = native;

		button.style.direction = 'rtl';
		button[textAlignmentProperty.setNative]('start');

		expect(native.titleLabel.textAlignment).toBe(NSTextAlignment.Right);
		expect(native.contentHorizontalAlignment).toBe(UIControlContentHorizontalAlignment.Right);
	});
});

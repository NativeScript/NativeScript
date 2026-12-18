import { describe, it, expect, beforeEach, afterEach } from 'vitest';

import { Label } from '../label';
import { Color } from '../../color';
import { StackLayout } from '../layouts/stack-layout';
import { StyleScope } from './style-scope';

function onAndroid(): void {
	let previousApple: boolean;
	let previousIOS: boolean;
	let previousAndroid: boolean;

	beforeEach(() => {
		previousApple = (globalThis as any).__APPLE__;
		previousIOS = (globalThis as any).__IOS__;
		previousAndroid = (globalThis as any).__ANDROID__;
		(globalThis as any).__APPLE__ = false;
		(globalThis as any).__IOS__ = false;
		(globalThis as any).__ANDROID__ = true;
	});

	afterEach(() => {
		(globalThis as any).__APPLE__ = previousApple;
		(globalThis as any).__IOS__ = previousIOS;
		(globalThis as any).__ANDROID__ = previousAndroid;
	});
}

describe('border-color shorthand', () => {
	it('applies a function color with nested arguments to all sides', () => {
		const label = new Label();
		label.style.borderColor = 'color-mix(in srgb, red 50%, blue)' as any;

		const expected = new Color('color-mix(in srgb, red 50%, blue)');
		expect(label.style.borderTopColor).toEqual(expected);
		expect(label.style.borderRightColor).toEqual(expected);
		expect(label.style.borderBottomColor).toEqual(expected);
		expect(label.style.borderLeftColor).toEqual(expected);
	});

	it('splits per-side colors around function values', () => {
		const label = new Label();
		label.style.borderColor = 'red rgb(1, 2, 3) blue color-mix(in srgb, red 35%, blue)' as any;

		expect(label.style.borderTopColor).toEqual(new Color('red'));
		expect(label.style.borderRightColor).toEqual(new Color('rgb(1, 2, 3)'));
		expect(label.style.borderBottomColor).toEqual(new Color('blue'));
		expect(label.style.borderLeftColor).toEqual(new Color('color-mix(in srgb, red 35%, blue)'));
	});

	it.each(['', '   '])('resets the colors on %j', (value) => {
		const label = new Label();
		label.style.borderColor = 'red' as any;

		expect(() => {
			label.style.borderColor = value as any;
		}).not.toThrow();
		expect(label.style.borderTopColor).toBeUndefined();
		expect(label.style.borderRightColor).toBeUndefined();
		expect(label.style.borderBottomColor).toBeUndefined();
		expect(label.style.borderLeftColor).toBeUndefined();
	});

	it('still accepts comma-separated colors', () => {
		const label = new Label();
		label.style.borderColor = 'red,blue' as any;

		expect(label.style.borderTopColor).toEqual(new Color('red'));
		expect(label.style.borderBottomColor).toEqual(new Color('red'));
		expect(label.style.borderRightColor).toEqual(new Color('blue'));
		expect(label.style.borderLeftColor).toEqual(new Color('blue'));
	});
});

describe('corner-shape', () => {
	it('defaults to round', () => {
		const label = new Label();

		expect(label.style.cornerShape).toBe('round');
		expect(label.style.backgroundInternal.cornerShape).toBe('round');
	});

	it('accepts squircle and reaches the background', () => {
		const label = new Label();
		label.style.cornerShape = 'squircle';

		expect(label.style.backgroundInternal.cornerShape).toBe('squircle');

		label.style.cornerShape = 'round';

		expect(label.style.backgroundInternal.cornerShape).toBe('round');
	});

	it('rejects unknown keywords', () => {
		const label = new Label();

		expect(() => (label.style.cornerShape = 'bevel' as any)).toThrow();
	});

	it('accepts continuous on Apple platforms', () => {
		const label = new Label();
		label.style.cornerShape = 'continuous';

		expect(label.style.backgroundInternal.cornerShape).toBe('continuous');
	});
});

describe('-ios-corner-shape', () => {
	it('sets corner-shape and reads it back', () => {
		const label = new Label();
		label.style.iosCornerShape = 'continuous';

		expect(label.style.cornerShape).toBe('continuous');
		expect(label.style.iosCornerShape).toBe('continuous');
		expect(label.style.backgroundInternal.cornerShape).toBe('continuous');
	});

	it('rejects unknown keywords', () => {
		const label = new Label();

		expect(() => (label.style.iosCornerShape = 'bevel' as any)).toThrow();
	});
});

describe('background shorthand', () => {
	it('none makes the background transparent and removes the image', () => {
		const label = new Label();
		label.style.backgroundColor = new Color('red');
		label.style.backgroundImage = 'res://logo';

		label.style.background = 'none' as any;

		expect(label.style.backgroundColor).toEqual(new Color('transparent'));
		expect(label.style.backgroundImage).toBeUndefined();
	});

	it('none applies from CSS', () => {
		const scope = new StyleScope();
		scope.css = 'Label { background-color: red; } .reset { background: none; }';
		const root: any = new StackLayout();
		root._styleScope = scope;
		const label: any = new Label();
		label.className = 'reset';
		root.addChild(label);
		label._styleScope = scope;
		label._cssState.onLoaded();

		expect(label.style.backgroundColor).toEqual(new Color('transparent'));
	});

	it('none keeps a color given with it', () => {
		const label = new Label();
		label.style.background = 'none #00ff00' as any;

		expect(label.style.backgroundColor).toEqual(new Color('#00ff00'));
		expect(label.style.backgroundImage).toBeUndefined();
	});

	it('an image without a color still leaves the color unset', () => {
		const label = new Label();
		label.style.background = 'url(res://logo) no-repeat' as any;

		expect(label.style.backgroundColor).toBeUndefined();
		expect(label.style.backgroundImage).toBe('res://logo');
	});
});

describe('corner-shape on Android', () => {
	onAndroid();

	it('keeps the spec grammar', () => {
		const label = new Label();

		expect(() => (label.style.cornerShape = 'continuous')).toThrow();
		label.style.cornerShape = 'squircle';
		expect(label.style.backgroundInternal.cornerShape).toBe('squircle');
	});

	it('ignores -ios-corner-shape', () => {
		const label = new Label();
		label.style.iosCornerShape = 'continuous';

		expect(label.style.cornerShape).toBe('round');
		expect(label.style.iosCornerShape).toBe('round');
		expect(label.style.backgroundInternal.cornerShape).toBe('round');
	});
});

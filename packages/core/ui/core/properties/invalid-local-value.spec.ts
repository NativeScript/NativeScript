import { describe, it, expect } from 'vitest';

import { StackLayout } from '../../layouts/stack-layout';
import { Label } from '../../label';
import { StyleScope } from '../../styling/style-scope';
import { backgroundColorProperty, colorProperty, marginLeftProperty, marginTopProperty } from '../../styling/style-properties';

function loadedTree(css: string): { root: any; view: any } {
	const scope = new StyleScope();
	scope.css = css;

	const root: any = new StackLayout();
	root._styleScope = scope;
	root.className = 'a';

	const view: any = new Label();
	root.addChild(view);
	view._styleScope = scope;

	root.callLoaded();
	expect(view.isLoaded).toBe(true);

	return { root, view };
}

function keptExpressions(style: any): [string, unknown][] {
	return Array.from(style._localCssExpressions ?? [], ([name, { specified }]) => [name, specified]);
}

describe('a local write that fails conversion', () => {
	it('leaves a CssProperty as it was', () => {
		const { root, view } = loadedTree('.a label { margin-top: 8; } .b label { margin-top: 12; }');
		const source = view.style[marginTopProperty.sourceKey];
		const localValueVersion = view.style._localValueVersion;

		expect(() => (view.style.marginTop = 'oops')).toThrow();

		expect(view.style.marginTop).toBe(8);
		expect(view.style[marginTopProperty.sourceKey]).toBe(source);
		expect(view.style._localValueVersion).toBe(localValueVersion);

		root.className = 'b';
		expect(view.style.marginTop).toBe(12);
	});

	it('leaves a CssProperty with a kept expression as it was', () => {
		const { root, view } = loadedTree('.a { --t: 5; } .b { --t: 9; }');
		view.style.marginTop = 'var(--t)';
		const expressions = keptExpressions(view.style);

		expect(() => (view.marginTop = 'oops')).toThrow();

		expect(view.style.marginTop).toBe(5);
		expect(keptExpressions(view.style)).toEqual(expressions);

		root.className = 'b';
		expect(view.style.marginTop).toBe(9);
	});

	it('leaves an InheritedCssProperty as it was', () => {
		const { root, view } = loadedTree('.a { color: red; } .b { color: blue; }');
		const source = view.style[colorProperty.sourceKey];
		const localValueVersion = view.style._localValueVersion;

		expect(() => (view.style.color = 'not-a-color')).toThrow();

		expect(view.style.color.toString()).toBe('#FF0000');
		expect(view.style[colorProperty.sourceKey]).toBe(source);
		expect(view.style._localValueVersion).toBe(localValueVersion);

		root.className = 'b';
		expect(view.style.color.toString()).toBe('#0000FF');
	});

	it('leaves a CssAnimationProperty as it was', () => {
		const { root, view } = loadedTree('.a label { background-color: red; } .b label { background-color: blue; }');

		expect(() => (view.style.backgroundColor = 'not-a-color')).toThrow();

		expect(view.style.backgroundColor.toString()).toBe('#FF0000');

		root.className = 'b';
		expect(view.style.backgroundColor.toString()).toBe('#0000FF');
	});

	it('leaves a CssAnimationProperty without a value unset', () => {
		const { view } = loadedTree('');

		expect(() => (view.style.backgroundColor = 'not-a-color')).toThrow();

		expect(backgroundColorProperty.isSet(view.style)).toBe(false);
	});

	it('leaves the longhands of a ShorthandProperty as they were', () => {
		const { root, view } = loadedTree('.a { --m: 4; } .b { --m: 6; } .a label { margin-left: 8; } .b label { margin-left: 12; }');
		view.style.marginTop = 'var(--m)';
		const topSource = view.style[marginTopProperty.sourceKey];
		const leftSource = view.style[marginLeftProperty.sourceKey];
		const expressions = keptExpressions(view.style);

		expect(() => (view.style.margin = '1 oops')).toThrow();

		expect(view.style.marginTop).toBe(4);
		expect(view.style.marginLeft).toBe(8);
		expect(view.style[marginTopProperty.sourceKey]).toBe(topSource);
		expect(view.style[marginLeftProperty.sourceKey]).toBe(leftSource);
		expect(keptExpressions(view.style)).toEqual(expressions);

		root.className = 'b';
		expect(view.style.marginTop).toBe(6);
		expect(view.style.marginLeft).toBe(12);
	});
});

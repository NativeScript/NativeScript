import { describe, it, expect, beforeAll, beforeEach, afterEach } from 'vitest';

import { StyleScope, _populateRules, applyInlineStyle, addTaggedAdditionalCSS, removeTaggedAdditionalCSS } from './style-scope';
import { parse } from '../../css/reworkcss.js';
import type { RuleSet } from './css-selector';
import { StackLayout } from '../layouts/stack-layout';
import { Label } from '../label';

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

/**
 * Counts how many times css applies a value to a style property, by wrapping the
 * `css:<name>` accessor the css state writes through.
 */
function countCssWrites(view: any, cssProperty: string): { count: number; values: unknown[] } {
	const style = view.style;
	const descriptor = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(style), `css:${cssProperty}`);
	const result = { count: 0, values: [] as unknown[] };

	Object.defineProperty(style, `css:${cssProperty}`, {
		configurable: true,
		get: descriptor.get,
		set(value: unknown) {
			result.count++;
			result.values.push(value);
			descriptor.set.call(this, value);
		},
	});

	return result;
}

function styled(css: string, className?: string): { view: any; scope: StyleScope } {
	const scope = new StyleScope();
	scope.css = css;

	const root = new StackLayout();
	root._styleScope = scope;

	const view = new Label();
	root.addChild(view);
	view._styleScope = scope;
	if (className) {
		view.className = className;
	}

	return { view, scope };
}

function styledWithParent(css: string, parentClassName: string): { view: any; parent: any; scope: StyleScope } {
	const { view, scope } = styled(css);
	const parent = view.parent;
	parent.className = parentClassName;

	return { view, parent, scope };
}

describe('-ios-corner-shape alias', () => {
	it('cascades in place of corner-shape, so the later declaration wins', () => {
		const { view } = styled('label { corner-shape: squircle; -ios-corner-shape: continuous; }');
		view._cssState.onLoaded();

		expect(view.style.cornerShape).toBe('continuous');
	});

	it('loses to a later corner-shape declaration', () => {
		const { view } = styled('label { -ios-corner-shape: continuous; corner-shape: squircle; }');
		view._cssState.onLoaded();

		expect(view.style.cornerShape).toBe('squircle');
	});

	it('follows specificity like any other declaration', () => {
		const { view } = styled('label.card { corner-shape: squircle; } label { -ios-corner-shape: continuous; }');
		view.className = 'card';
		view._cssState.onLoaded();

		expect(view.style.cornerShape).toBe('squircle');
	});

	it('is unset when its rule stops matching', () => {
		const { view } = styled('label:highlighted { -ios-corner-shape: continuous; }');
		view._cssState.onLoaded();

		view.addPseudoClass('highlighted');
		expect(view.style.cornerShape).toBe('continuous');

		view.deletePseudoClass('highlighted');
		expect(view.style.cornerShape).toBe('round');
	});

	it('applies from an inline style', () => {
		const view = new Label();
		applyInlineStyle(view, '-ios-corner-shape: continuous');

		expect(view.style.cornerShape).toBe('continuous');
	});
});

describe('-ios-corner-shape alias on Android', () => {
	onAndroid();

	it('is dropped from the cascade', () => {
		const { view } = styled('label { corner-shape: squircle; -ios-corner-shape: continuous; }');
		view._cssState.onLoaded();

		expect(view.style.cornerShape).toBe('squircle');
	});

	it('leaves corner-shape at its default when declared alone', () => {
		const { view } = styled('label { -ios-corner-shape: continuous; }');
		view._cssState.onLoaded();

		expect(view.style.cornerShape).toBe('round');
	});

	it('is ignored in an inline style', () => {
		const view = new Label();
		applyInlineStyle(view, '-ios-corner-shape: continuous');

		expect(view.style.cornerShape).toBe('round');
	});
});

describe('CssState.setPropertyValues', () => {
	it('applies matched declarations', () => {
		const { view } = styled('label { color: red; }');
		view._cssState.onLoaded();

		expect(view.style.color.toString()).toBe('#FF0000');
	});

	it('does not re-apply values that did not change', () => {
		const { view } = styled('label { color: red; }');
		view._cssState.onLoaded();

		const writes = countCssWrites(view, 'color');
		for (let i = 0; i < 5; i++) {
			view._cssState.updateDynamicState();
		}

		expect(writes.count).toBe(0);
	});

	it('applies values that did change', () => {
		const { view } = styled('label { color: red; } label:highlighted { color: blue; }');
		view._cssState.onLoaded();

		const writes = countCssWrites(view, 'color');
		view.addPseudoClass('highlighted');

		expect(writes.count).toBe(1);
		expect(view.style.color.toString()).toBe('#0000FF');

		view.deletePseudoClass('highlighted');
		expect(view.style.color.toString()).toBe('#FF0000');
	});

	it('unsets declarations that stopped matching', () => {
		const { view } = styled('label:highlighted { background-color: blue; }');
		view._cssState.onLoaded();

		view.addPseudoClass('highlighted');
		expect(view.style.backgroundColor.toString()).toBe('#0000FF');

		view.deletePseudoClass('highlighted');
		expect(view.style.backgroundColor).toBeUndefined();
	});

	it('keeps scoped css variables registered across updates', () => {
		const { view } = styled('label { --brand: red; color: var(--brand); }');
		view._cssState.onLoaded();

		expect(view.style.color.toString()).toBe('#FF0000');

		// A second pass resets the scoped variables before re-applying, so the
		// variable has to be registered again even though its value is unchanged.
		view._cssState.updateDynamicState();
		expect(view.style.color.toString()).toBe('#FF0000');
	});

	it('re-evaluates css expressions when the variable they depend on changes', () => {
		const { view } = styled('label { --brand: red; color: var(--brand); } label:highlighted { --brand: blue; }');
		view._cssState.onLoaded();
		expect(view.style.color.toString()).toBe('#FF0000');

		view.addPseudoClass('highlighted');
		expect(view.style.color.toString()).toBe('#0000FF');

		view.deletePseudoClass('highlighted');
		expect(view.style.color.toString()).toBe('#FF0000');
	});

	it('resolves custom properties that refer to ones declared after them', () => {
		const { view } = styled('label { --a: var(--b, blue); --b: var(--c); --c: red; color: var(--a); }');
		view._cssState.onLoaded();

		expect(view.style.color.toString()).toBe('#FF0000');
	});

	it('resolves a chain of custom properties that each refer to a later one', () => {
		const { view } = styled('label { --a: var(--b); --b: var(--c); --c: var(--d); --d: red; color: var(--a); }');
		view._cssState.onLoaded();

		expect(view.style.color.toString()).toBe('#FF0000');
		expect(view.style.getCssVariable('--a')).toBe('red');
	});

	it('treats custom properties in a cycle as undefined, so var() falls back', () => {
		const { view } = styled('label { --a: var(--b); --b: var(--a); color: var(--a, blue); }');
		view._cssState.onLoaded();

		expect(view.style.color.toString()).toBe('#0000FF');
		expect(view.style.getCssVariable('--a')).toBeNull();
	});

	it('does not inherit a custom property this view declared with an unresolvable value', () => {
		const { view, parent } = styledWithParent('.p { --a: green; } label { --a: var(--missing); color: var(--a, blue); }', 'p');
		parent._cssState.onLoaded();
		view._cssState.onLoaded();

		expect(view.style.color.toString()).toBe('#0000FF');
	});

	it('evaluates properties after the custom properties they use, whatever the order', () => {
		const { view } = styled('.a { color: var(--brand); } .b { --brand: var(--base); --base: red; }', 'a b');
		view._cssState.onLoaded();

		expect(view.style.color.toString()).toBe('#FF0000');
	});

	it('prefers a later-defined variable over the fallback that referenced it', () => {
		const css = `
			.l { --via-stops: initial; }
			.from { --from: red; --stops: var(--via-stops, var(--from)); }
			.via { --via: lime; --via-stops: var(--from), var(--via); --stops: var(--via-stops); }
			.to { --stops: var(--via-stops, var(--from)); color: var(--stops); }
		`;
		const { view } = styled(css, 'l from via to');
		view._cssState.onLoaded();

		expect(view.style.getCssVariable('--stops')).toBe('red, lime');
	});

	it('unsets a property whose new value is invalid instead of keeping the previous one', () => {
		const css = `
			.valid { --fallback: lime; color: var(--missing, var(--fallback)); }
			.invalid { --fallback: lime; color: var(--missing, var(--fallback), yellow); }
		`;
		const { view } = styled(css, 'valid');
		view._cssState.onLoaded();
		expect(view.style.color.toString()).toBe('#00FF00');

		view.className = 'invalid';
		view._cssState.onLoaded();
		expect(view.style.color).toBeUndefined();
	});

	it('does not re-apply an unchanged css expression', () => {
		const { view } = styled('label { --brand: red; color: var(--brand); }');
		view._cssState.onLoaded();

		const writes = countCssWrites(view, 'color');
		view._cssState.updateDynamicState();

		expect(writes.count).toBe(0);
	});

	it('lets a longhand override part of a shorthand holding a variable, and back', () => {
		// The shorthand's longhands each hold a pending-substitution value, so
		// `margin-top` overrides one of them and reverts to the resolved shorthand.
		const { view } = styled('label { --m: 4; margin: var(--m); } label:highlighted { margin-top: 8; }');
		view._cssState.onLoaded();
		expect(view.style.marginTop).toBe(4);
		expect(view.style.marginLeft).toBe(4);

		view.addPseudoClass('highlighted');
		expect(view.style.marginTop).toBe(8);
		expect(view.style.marginLeft).toBe(4);

		view.deletePseudoClass('highlighted');
		expect(view.style.marginTop).toBe(4);
	});

	it('re-resolves a shorthand when the variable it holds changes', () => {
		const { view } = styled('label { --m: 4; margin: var(--m); } label:highlighted { --m: 9; }');
		view._cssState.onLoaded();
		expect(view.style.marginTop).toBe(4);

		view.addPseudoClass('highlighted');
		expect(view.style.marginTop).toBe(9);

		view.deletePseudoClass('highlighted');
		expect(view.style.marginTop).toBe(4);
	});

	it('does not re-apply a shorthand whose variable did not change', () => {
		const { view } = styled('label { --m: 4; margin: var(--m); }');
		view._cssState.onLoaded();

		const writes = countCssWrites(view, 'margin-top');
		view._cssState.updateDynamicState();

		expect(writes.count).toBe(0);
	});

	it('unsets the longhands when a shorthand variable cannot be resolved', () => {
		const { view } = styled('label { margin: 4; } label:highlighted { margin: var(--missing); }');
		view._cssState.onLoaded();
		expect(view.style.marginTop).toBe(4);

		view.addPseudoClass('highlighted');
		// Unresolvable leaves the longhands unset, i.e. back to the property default.
		expect(view.style.marginTop).toEqual(styled('').view.style.marginTop);
	});

	it('unsets a color whose nested variable cannot be resolved', () => {
		const { view } = styled('label { color: red; } label:highlighted { color: color-mix(in srgb, var(--missing) 35%, transparent); }');
		view._cssState.onLoaded();
		expect(view.style.color.toString()).toBe('#FF0000');

		view.addPseudoClass('highlighted');
		expect(view.style.color).toBeUndefined();
	});

	it('applies an inline shorthand holding a variable', () => {
		const { view } = styled('label { --m: 6; }');
		view._cssState.onLoaded();

		applyInlineStyle(view, 'margin: var(--m)');

		expect(view.style.marginTop).toBe(6);
		expect(view.style.marginLeft).toBe(6);
	});

	it('applies a literal inline shorthand', () => {
		const { view } = styled('');
		view._cssState.onLoaded();

		applyInlineStyle(view, 'margin: 3');

		expect(view.style.marginTop).toBe(3);
	});

	it('expands shorthands so a later, more specific rule wins', () => {
		const { view } = styled('label { margin: 1; } .a { margin-top: 8; } #x { margin: 4; }', 'a');
		view.id = 'x';
		view._cssState.onLoaded();

		// #x is the most specific rule, so its shorthand overrides .a's longhand.
		expect(view.style.marginTop).toBe(4);
		expect(view.style.marginLeft).toBe(4);
	});

	it('lets a longhand override a shorthand from a less specific rule', () => {
		const { view } = styled('#x { margin: 4; } label { margin-top: 1; } .a { margin-top: 8; }', 'a');
		view.id = 'x';
		view._cssState.onLoaded();

		expect(view.style.marginTop).toBe(4);
		expect(view.style.marginLeft).toBe(4);
	});

	it('does not re-apply an unchanged shorthand', () => {
		const { view } = styled('label { margin: 4; }');
		view._cssState.onLoaded();

		// The expanded longhands are freshly parsed values, so the diff has to compare
		// them with the property's own comparer rather than by identity.
		const writes = countCssWrites(view, 'margin-top');
		view._cssState.updateDynamicState();

		expect(writes.count).toBe(0);
	});

	it('resolves a css variable inside a shorthand', () => {
		// The value is only resolvable per view, so this shorthand cannot be expanded
		// while parsing and has to survive as a shorthand declaration.
		const { view } = styled('label { --m: 8; margin: var(--m); }');
		view._cssState.onLoaded();

		expect(view.style.marginTop).toBe(8);
		expect(view.style.marginLeft).toBe(8);
	});

	it('resolves a css calc expression inside a shorthand', () => {
		const { view } = styled('label { padding: calc(2 + 3); }');
		view._cssState.onLoaded();

		expect(view.style.paddingTop).toBe(5);
	});

	it('ignores the unsupported !important flag', () => {
		const { view } = styled('label { color: red !important; }');
		view._cssState.onLoaded();

		expect(view.style.color.toString()).toBe('#FF0000');
	});
});

describe('application and local selector scopes', () => {
	function withApplicationCss(entries: Array<[string, string]>, run: () => void): void {
		for (const [tag, css] of entries) {
			addTaggedAdditionalCSS(css, tag);
		}

		try {
			run();
		} finally {
			for (const [tag] of entries) {
				removeTaggedAdditionalCSS(tag);
			}
		}
	}

	function loaded(css: string) {
		const { view } = styled(css);
		view._cssState.onLoaded();

		return view;
	}

	function restyle(view: any): void {
		view._cssState.onChange();
		view._cssState.onLoaded();
	}

	it('applies application css to a scope with no css of its own', () => {
		withApplicationCss([['scope-a', 'label { color: red; }']], () => {
			expect(loaded('').style.color.toString()).toBe('#FF0000');
		});
	});

	it('lets local css win over application css at equal specificity', () => {
		withApplicationCss([['scope-b', 'label { color: red; }']], () => {
			expect(loaded('label { color: blue; }').style.color.toString()).toBe('#0000FF');
		});
	});

	it('keeps application css beaten by a more specific local rule and vice versa', () => {
		withApplicationCss([['scope-c', '#x { color: red; }']], () => {
			const { view } = styled('label { color: blue; }');
			view.id = 'x';
			view._cssState.onLoaded();

			expect(view.style.color.toString()).toBe('#FF0000');
		});
	});

	it('keeps registration order across separately registered application stylesheets', () => {
		withApplicationCss(
			[
				['scope-d1', 'label { color: red; }'],
				['scope-d2', 'label { color: blue; }'],
			],
			() => {
				expect(loaded('').style.color.toString()).toBe('#0000FF');
			},
		);
	});

	it('picks up application css registered after the scope was built', () => {
		const view = loaded('');
		expect(view.style.color).toBeUndefined();

		withApplicationCss([['scope-e', 'label { color: red; }']], () => {
			restyle(view);
			expect(view.style.color.toString()).toBe('#FF0000');
		});

		restyle(view);
		expect(view.style.color).toBeUndefined();
	});

	it('serves several scopes from the same application index', () => {
		withApplicationCss([['scope-f', 'label { color: red; } label.accent { color: blue; }']], () => {
			const first = loaded('');
			const { view: second } = styled('', 'accent');
			second._cssState.onLoaded();

			expect(first.style.color.toString()).toBe('#FF0000');
			expect(second.style.color.toString()).toBe('#0000FF');
		});
	});
});

describe('CssState.onChange subscriptions', () => {
	function trackListeners(view: any) {
		const calls = { added: [] as string[], removed: [] as string[] };
		const add = view.addEventListener.bind(view);
		const remove = view.removeEventListener.bind(view);

		view.addEventListener = (eventName: string, handler: any, thisArg?: any) => {
			calls.added.push(eventName);

			return add(eventName, handler, thisArg);
		};
		view.removeEventListener = (eventName: string, handler: any, thisArg?: any) => {
			calls.removed.push(eventName);

			return remove(eventName, handler, thisArg);
		};

		return calls;
	}

	function loadedView(css: string) {
		const { view } = styled(css);
		Object.defineProperty(view, 'isLoaded', { value: true, configurable: true });
		view._cssState.onLoaded();

		return view;
	}

	it('does not resubscribe when the matched dependencies are unchanged', () => {
		const view = loadedView('label:highlighted { color: red; }');
		const calls = trackListeners(view);

		view._cssState.onChange();

		expect(calls.added).toEqual([]);
		expect(calls.removed).toEqual([]);
	});

	it('resubscribes when the matched dependencies change', () => {
		const view = loadedView('label:highlighted { color: red; }');
		const calls = trackListeners(view);

		// A rule that depends on a different pseudo class changes what has to be watched.
		view._styleScope.addCss('label:disabled { color: blue; }');
		view._cssState.onChange();

		expect(calls.added).toContain(':disabled');
		expect(calls.removed).toContain(':highlighted');
	});

	it('still applies changed values when the subscriptions are left alone', () => {
		const view = loadedView('label { color: red; } label:highlighted { color: blue; }');
		view.addPseudoClass('highlighted');
		expect(view.style.color.toString()).toBe('#0000FF');

		const calls = trackListeners(view);
		view._cssState.onChange();

		expect(calls.added).toEqual([]);
		expect(view.style.color.toString()).toBe('#0000FF');
	});
});

describe('_populateRules media scopes', () => {
	function rulesetsOf(css: string): RuleSet[] {
		const rulesets: RuleSet[] = [];
		_populateRules(parse(css, { source: 'style-scope.spec.ts' }).stylesheet.rules, rulesets, []);

		return rulesets;
	}

	it('drops media blocks the runtime cannot evaluate and keeps the rest', () => {
		const rulesets = rulesetsOf(`
			label { color: red; }
			@media (color-gamut: p3) { label { color: blue; } }
			@media (orientation: landscape) { label { color: green; } }
		`);

		expect(rulesets.map((ruleset) => ruleset.mediaQueryString)).toEqual([undefined, '(orientation: landscape)']);
	});

	it('drops an unevaluable block nested inside an evaluable one', () => {
		const rulesets = rulesetsOf(`
			@media (orientation: landscape) {
				label { color: red; }
				@media (hover: hover) { label { color: blue; } }
			}
		`);

		expect(rulesets).toHaveLength(1);
		expect(rulesets[0].mediaQueryString).toBe('(orientation: landscape)');
	});
});

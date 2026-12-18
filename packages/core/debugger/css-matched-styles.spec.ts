import { describe, it, expect } from 'vitest';

import { getMatchedCSSRules } from './css-matched-styles';
import { StyleScope } from '../ui/styling/style-scope';
import { StackLayout } from '../ui/layouts/stack-layout';
import { Label } from '../ui/label';

function loaded(css: string, setup?: (view: Label) => void): Label {
	const scope = new StyleScope();
	scope.css = css;

	const root: any = new StackLayout();
	root._styleScope = scope;

	const view = new Label();
	setup?.(view);
	root.addChild(view);
	(view as any)._styleScope = scope;

	root.callLoaded();

	return view;
}

function selectorTexts(view: Label): string[] {
	return getMatchedCSSRules(view).map((match) => match.rule.selectorList.text);
}

function properties(view: Label, selectorText: string): Array<[string, string]> {
	const match = getMatchedCSSRules(view).find((m) => m.rule.selectorList.text === selectorText);

	return match.rule.style.cssProperties.map((p) => [p.name, p.value]);
}

describe('getMatchedCSSRules', () => {
	it('lists type, class and id rules lowest priority first', () => {
		const view = loaded('#title { color: green; } .big { font-size: 20; } label { color: red; } .big { font-weight: bold; }', (v) => {
			v.id = 'title';
			v.className = 'big';
		});

		expect(selectorTexts(view)).toEqual(['label', '.big', '.big', '#title']);
		expect(properties(view, '#title')).toEqual([['color', 'green']]);
	});

	it('maps each rule to a read-only regular rule', () => {
		const view = loaded('label { color: red; }');
		const [match] = getMatchedCSSRules(view);

		expect(match).toEqual({
			rule: {
				selectorList: { selectors: [{ text: 'label' }], text: 'label' },
				origin: 'regular',
				style: { cssProperties: [{ name: 'color', value: 'red' }], shorthandEntries: [] },
			},
			matchingSelectors: [0],
		});
		expect(match.rule.styleSheetId).toBeUndefined();
	});

	it('reports a rule with several selectors once, with the selectors that match', () => {
		const view = loaded('.a, .b, #other { color: red; }', (v) => (v.className = 'a b'));

		const matches = getMatchedCSSRules(view);

		expect(matches.length).toBe(1);
		expect(matches[0].rule.selectorList.text).toBe('.a, .b, #other');
		expect(matches[0].rule.selectorList.selectors.map((s) => s.text)).toEqual(['.a', '.b', '#other']);
		expect(matches[0].matchingSelectors).toEqual([0, 1]);
	});

	it('places a rule with several selectors at its most specific matching selector', () => {
		const view = loaded('.a, #x { color: red; } .c { color: blue; }', (v) => {
			v.id = 'x';
			v.className = 'a c';
		});

		expect(selectorTexts(view)).toEqual(['.c', '.a, #x']);
		expect(getMatchedCSSRules(view)[1].matchingSelectors).toEqual([0, 1]);
		expect(view.style.color.toString()).toBe('#FF0000');
	});

	it('writes combinators the way they are written in css', () => {
		const view = loaded('stacklayout > label { color: red; } stacklayout label { color: blue; }');

		expect(selectorTexts(view)).toEqual(['stacklayout > label', 'stacklayout label']);
	});

	it('returns nothing for a view no rule matches', () => {
		const view = loaded('.other { color: red; }');

		expect(getMatchedCSSRules(view)).toEqual([]);
	});

	it('returns nothing for a view that was never styled', () => {
		expect(getMatchedCSSRules(new Label())).toEqual([]);
	});

	it('leaves out pseudo-class rules while the state is inactive', () => {
		const view = loaded('.btn:pressed { color: red; } .btn, .btn:highlighted { color: blue; }', (v) => (v.className = 'btn'));

		const matches = getMatchedCSSRules(view);

		expect(matches.map((m) => m.rule.selectorList.text)).toEqual(['.btn, .btn:highlighted']);
		expect(matches[0].matchingSelectors).toEqual([0]);
	});

	it('includes pseudo-class rules while the state is active', () => {
		const view = loaded('.btn:pressed { color: red; } .btn { color: blue; }', (v) => (v.className = 'btn'));

		view._addVisualState('pressed');

		expect(selectorTexts(view)).toEqual(['.btn', '.btn:pressed']);
		expect(view.style.color.toString()).toBe('#FF0000');
	});

	it('includes attribute rules only while the attribute matches', () => {
		const view = loaded('label[text="hi"] { color: red; }');

		expect(getMatchedCSSRules(view)).toEqual([]);

		view.text = 'hi';

		expect(getMatchedCSSRules(view).length).toBe(1);
	});

	it('lists the media queries of a rule innermost first', () => {
		const view = loaded('@media (min-width: 1) { @media (max-width: 100000) { label { color: red; } } }');
		const [match] = getMatchedCSSRules(view);
		const rule = match.rule as (typeof match)['rule'] & { ruleTypes?: string[] };

		expect(rule.media).toEqual([
			{ text: '(max-width: 100000)', source: 'mediaRule' },
			{ text: '(min-width: 1)', source: 'mediaRule' },
		]);
		expect(rule.ruleTypes).toEqual(['MediaRule', 'MediaRule']);
	});

	it('lists the longhands a shorthand expands into', () => {
		const view = loaded('label { margin: 4 8; border-color: red; background: linear-gradient(to right, red, blue 50%); }');

		expect(properties(view, 'label')).toEqual([
			['margin-top', '4'],
			['margin-right', '8'],
			['margin-bottom', '4'],
			['margin-left', '8'],
			['border-top-color', '#FF0000'],
			['border-right-color', '#FF0000'],
			['border-bottom-color', '#FF0000'],
			['border-left-color', '#FF0000'],
			['background-color', 'initial'],
			['background-image', 'linear-gradient(90deg, #FF0000, #0000FF 50%)'],
			['background-repeat', 'initial'],
			['background-position', 'initial'],
		]);
	});

	it('keeps a shorthand that holds a variable as written', () => {
		const view = loaded('label { --gap: 4; margin: var(--gap); }');

		expect(properties(view, 'label')).toEqual([
			['--gap', '4'],
			['margin', 'var(--gap)'],
		]);
	});
});

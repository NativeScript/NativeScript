import type * as inspectorCommands from './InspectorBackendCommands';
import type { ViewBase } from '../ui/core/view-base';
import type { CoreTypes } from '../core-types';
import type { Declaration, RuleSet } from '../ui/styling/css-selector';
import { _isCssPendingSubstitution } from '../ui/core/properties';
import { unsetValue } from '../ui/core/properties/property-shared';
import { PercentLength } from '../ui/styling/length-shared';
import { LinearGradient } from '../ui/styling/linear-gradient';

type CSSRule = inspectorCommands.CSSDomain.CSSRule;
type CSSStyle = inspectorCommands.CSSDomain.CSSStyle;
type CSSProperty = inspectorCommands.CSSDomain.CSSProperty;
type RuleMatch = inspectorCommands.CSSDomain.RuleMatch;

interface MatchedCSSRule extends CSSRule {
	ruleTypes?: string[];
}

// The protocol sends the origin as a string; the declared enum is numeric.
const regularOrigin = 'regular' as unknown as inspectorCommands.CSSDomain.StyleSheetOrigin;

/**
 * The style rules currently applied to a view, lowest priority first.
 * @param view The view.
 * @returns One match per rule, with the indices of the selectors that match.
 */
export function getMatchedCSSRules(view: ViewBase): RuleMatch[] {
	// The last match the view's css state applied; rematching would replay keyframes.
	const selectors = view._cssState?._match?.selectors;
	if (!selectors?.length) {
		return [];
	}

	const matchingSelectors = new Map<RuleSet, number[]>();
	const rulesets: RuleSet[] = [];
	// A rule with several matching selectors cascades at its last one.
	for (let i = selectors.length - 1; i >= 0; i--) {
		const selector = selectors[i];
		const ruleset = selector.ruleset;
		if (!ruleset || (selector.dynamic && !selector.match(view))) {
			continue;
		}

		let indices = matchingSelectors.get(ruleset);
		if (!indices) {
			indices = [];
			matchingSelectors.set(ruleset, indices);
			rulesets.push(ruleset);
		}
		indices.push(ruleset.selectors.indexOf(selector));
	}

	return rulesets.reverse().map((ruleset) => ({
		rule: toCSSRule(ruleset),
		matchingSelectors: matchingSelectors.get(ruleset).sort((a, b) => a - b),
	}));
}

function toCSSRule(ruleset: RuleSet): MatchedCSSRule {
	const selectors = ruleset.selectors.map((selector) => ({ text: selector.toString().replace(/\s+/g, ' ').trim() }));
	const rule: MatchedCSSRule = {
		selectorList: { selectors, text: selectors.map((selector) => selector.text).join(', ') },
		origin: regularOrigin,
		style: toCSSStyle(ruleset.declarations),
	};

	const mediaQuery = ruleset.mediaQueryString;
	if (mediaQuery) {
		// Nested queries are stored outermost first; the protocol lists innermost first.
		const queries = (Array.isArray(mediaQuery) ? [...mediaQuery] : [mediaQuery]).reverse();
		rule.media = queries.map((text) => ({ text, source: 'mediaRule' }));
		rule.ruleTypes = queries.map(() => 'MediaRule');
	}

	return rule;
}

function toCSSStyle(declarations: readonly Declaration[]): CSSStyle {
	const cssProperties: CSSProperty[] = [];
	const pendingShorthands = new Set<unknown>();
	for (const { property, value } of declarations) {
		if (_isCssPendingSubstitution(value)) {
			// Every longhand of a var()/calc() shorthand shares one placeholder.
			if (!pendingShorthands.has(value)) {
				pendingShorthands.add(value);
				cssProperties.push({ name: value.shorthand, value: value.value });
			}
			continue;
		}

		cssProperties.push({ name: property, value: valueToString(value) });
	}

	return { cssProperties, shorthandEntries: [] };
}

function valueToString(value: unknown): string {
	if (value === null || value === undefined) {
		return '';
	}

	// A shorthand resets the longhands it does not set.
	if (value === unsetValue) {
		return 'initial';
	}

	if (value instanceof LinearGradient) {
		return linearGradientToString(value);
	}

	if (typeof value === 'object' && 'unit' in value) {
		return PercentLength.convertToString(value as CoreTypes.PercentLengthType);
	}

	return String(value);
}

function linearGradientToString(gradient: LinearGradient): string {
	const degrees = Math.round(((gradient.angle * 180) / Math.PI) * 100) / 100;
	const stops = gradient.colorStops.map((stop) => (stop.offset ? `${stop.color} ${PercentLength.convertToString(stop.offset)}` : `${stop.color}`));

	return `linear-gradient(${[`${degrees}deg`, ...stops].join(', ')})`;
}

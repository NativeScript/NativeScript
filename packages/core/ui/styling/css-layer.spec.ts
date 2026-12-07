import { vi } from 'vitest';
import { parseCssAst } from '../../../vite/helpers/css-ast';
import { rankLayers, type LayerDeclaration } from '../../css/cascade-layer';
import { cssTreeParse } from '../../css/css-tree-parser';
import { parse as reworkCssParse } from '../../css/reworkcss.js';
import { RuleSet, StyleSheetSelectorScope, matchSelectorCandidates } from './css-selector';
import { _populateRules, StyleScope, addTaggedAdditionalCSS, removeTaggedAdditionalCSS, replaceTaggedAdditionalCSS } from './style-scope';

// Imported sheets resolve through global.loadModule, keyed by module name.
vi.mock('../../module-name-resolver', () => ({ resolveModuleName: (name: string) => name }));

describe('cascade layers', () => {
	function createWith(parse: (css: string, source: string) => any, css: string) {
		const parsed = parse(css, 'css-layer.ts@test');
		const rulesets: RuleSet[] = [];
		const keyframes = [];

		const layers: LayerDeclaration[] = [];
		_populateRules(parsed.stylesheet.rules, rulesets, keyframes, undefined, undefined, layers);

		return { rulesets, keyframes, layers, selectorScope: new StyleSheetSelectorScope(rulesets) };
	}

	function create(css: string) {
		return createWith(cssTreeParse, css);
	}

	const view = { cssType: 'label', id: 'main', cssClasses: new Set(['login']) } as any;
	const taggedCss = 'layer-tests';
	const otherTag = 'layer-tests-other';
	const pairedRules = '@layer a { #main { color: blue; } } @layer b { .login { color: green; } }';

	afterEach(() => {
		removeTaggedAdditionalCSS(taggedCss);
		removeTaggedAdditionalCSS(otherTag);
	});

	function color(selectors) {
		return selectors.at(-1)?.ruleset.declarations.find((d) => d.property === 'color')?.value;
	}

	function winningValue(css: string, node: any) {
		const scope = new StyleScope();
		scope.css = css;
		return color(scope.query(node));
	}

	it('populates rules inside @layer blocks', () => {
		const { rulesets } = create(`@layer base { label { color: red; } }`);
		expect(rulesets.length).toBe(1);
		expect(rulesets[0].layerPath).toEqual(['base']);
	});

	it('orders layers by the statement form regardless of specificity and position', () => {
		// #main outranks .login on both specificity and source order, but it sits in
		// `low` — declared before `high` — so the layered .login rule still wins.
		const winner = winningValue(
			`
			@layer low, high;
			@layer high { .login { color: green; } }
			@layer low { #main { color: blue; } }
			`,
			{ cssType: 'label', id: 'main', cssClasses: new Set(['login']) },
		);
		expect(winner).toBe('green');
	});

	it('orders layers by first block declaration when no statement exists', () => {
		const winner = winningValue(
			`
			@layer first { #main { color: blue; } }
			@layer second { .login { color: green; } }
			`,
			{ cssType: 'label', id: 'main', cssClasses: new Set(['login']) },
		);
		expect(winner).toBe('green');
	});

	it('lets unlayered rules beat every layered rule', () => {
		const winner = winningValue(
			`
			@layer base { label { color: red; } }
			* { color: blue; }
			`,
			{ cssType: 'label' },
		);
		expect(winner).toBe('blue');
	});

	it('lets unlayered rules win even when declared before the layer', () => {
		const winner = winningValue(
			`
			* { color: blue; }
			@layer base { label { color: red; } }
			`,
			{ cssType: 'label' },
		);
		expect(winner).toBe('blue');
	});

	it('matches nested layer blocks to dotted names', () => {
		const winner = winningValue(
			`
			@layer outer { @layer inner { .login { color: red; } } }
			@layer outer.inner { .login { color: green; } }
			`,
			{ cssType: 'label', cssClasses: new Set(['login']) },
		);
		// Both write to layer `outer.inner`; appended rules cascade by source order.
		expect(winner).toBe('green');
	});

	it('orders nested layers beneath their parents', () => {
		const winner = winningValue(
			`
			@layer a { .login { color: red; } }
			@layer b.inner { .login { color: green; } }
			`,
			{ cssType: 'label', cssClasses: new Set(['login']) },
		);
		// a (ordinal 0) vs b.inner (ordinal [1, …]) — top level decides, b wins.
		expect(winner).toBe('green');
	});

	it('gives each anonymous layer its own rank in source order', () => {
		const winner = winningValue(
			`
			@layer { .login { color: red; } }
			@layer { .login { color: green; } }
			`,
			{ cssType: 'label', cssClasses: new Set(['login']) },
		);
		expect(winner).toBe('green');
	});

	it('keeps unlayered rules stronger than anonymous layers', () => {
		const winner = winningValue(
			`
			@layer { .login { color: red; } }
			.login { color: blue; }
			`,
			{ cssType: 'label', cssClasses: new Set(['login']) },
		);
		expect(winner).toBe('blue');
	});

	it('preserves media queries on rules inside layers', () => {
		const { rulesets } = create(`
			@layer base {
				@media only screen and (min-width: 1) {
					.login { color: red; }
				}
			}
		`);
		expect(rulesets.length).toBe(1);
		expect(rulesets[0].mediaQueryString).toBe('only screen and (min-width: 1)');
		expect(rulesets[0].layerPath?.length).toBe(1);
	});

	it('collects keyframes declared inside layers', () => {
		const { keyframes } = create(`
			@layer base {
				@keyframes fade { from { opacity: 0; } to { opacity: 1; } }
			}
		`);
		expect(keyframes.length).toBe(1);
		expect(keyframes[0].name).toBe('fade');
	});

	it('leaves ruleset layerPath unset for unlayered rules', () => {
		const { rulesets } = create(`.login { color: red; }`);
		expect(rulesets[0].layerPath).toBeUndefined();
	});

	it('applies rework layers in declared order with comments in the prelude', () => {
		const { selectorScope, layers } = createWith((css, source) => reworkCssParse(css, { source }), '@layer /* ;{ */ a, b;' + pairedRules);
		expect(color(matchSelectorCandidates(view, selectorScope.collectCandidates(view), undefined, rankLayers(layers)).selectors)).toBe('green');
	});

	it('uses the same layer precedence for the Vite startup AST and live text', () => {
		const css = '@layer a, b;' + pairedRules;
		const ast = JSON.parse(JSON.stringify(parseCssAst(css), (key, value) => (key === 'position' ? undefined : value)));
		const scope = new StyleScope();
		addTaggedAdditionalCSS(ast, taggedCss);
		expect(color(scope.query(view))).toBe('green');
		addTaggedAdditionalCSS('@layer b, a;', otherTag);
		expect(color(scope.query(view))).toBe('green');
		replaceTaggedAdditionalCSS(css, taggedCss);
		expect(color(scope.query(view))).toBe('green');
		replaceTaggedAdditionalCSS('@layer b, a;' + pairedRules, taggedCss);
		expect(color(scope.query(view))).toBe('blue');
	});

	it('isolates local layer orders in independent style scopes', () => {
		const first = new StyleScope();
		const second = new StyleScope();
		first.css = '@layer b, a;' + pairedRules;
		second.css = '@layer a, b;' + pairedRules;
		expect(color(first.query(view))).toBe('blue');
		expect(color(second.query(view))).toBe('green');
		expect(color(first.query(view))).toBe('blue');
	});

	it('rebuilds app and local layer ranks after replacing an order-only sheet', () => {
		const scope = new StyleScope();
		scope.css = pairedRules;
		expect(addTaggedAdditionalCSS('@layer b, a;', taggedCss)).toBe(true);
		expect(color(scope.query(view))).toBe('blue');
		expect(removeTaggedAdditionalCSS(taggedCss)).toBe(true);
		expect(color(scope.query(view))).toBe('green');
		addTaggedAdditionalCSS('@layer a, b;', taggedCss);
		expect(color(scope.query(view))).toBe('green');
	});

	it('ignores invalid layer blocks and layer declarations in false media queries', () => {
		const css = '@layer a, b { #main { color: red; } } @media not all { @layer b; }' + pairedRules;
		const scope = new StyleScope();
		scope.css = css;
		const selectors = scope.query(view);
		expect(selectors).toHaveLength(2);
		expect(color(selectors)).toBe('green');
	});

	it('resolves keyframe collisions by layer before source order', () => {
		const scope = new StyleScope();
		const fade = (opacity: number) => `@keyframes fade { from { opacity: ${opacity}; } }`;
		const opacity = () => scope.getKeyframeAnimationWithName('fade').keyframes[0].declarations[0].value;
		const layered = `@layer a, b; @layer b { ${fade(0.2)} } @layer a { ${fade(0.4)} }`;
		scope.css = layered;
		expect(opacity()).toBe(0.2);
		scope.css = fade(0.1) + layered;
		expect(opacity()).toBe(0.1);
	});

	describe('@import layer()', () => {
		const node = { cssType: 'label', id: 'main', cssClasses: new Set(['login']) } as any;
		let previousLoadModule: any;

		beforeEach(() => {
			previousLoadModule = (global as any).loadModule;
		});

		afterEach(() => {
			(global as any).loadModule = previousLoadModule;
		});

		function winningImportedValue(modules: Record<string, string>, css: string) {
			(global as any).loadModule = (name: string) => modules[name];
			const scope = new StyleScope();
			scope.addCss(css);
			scope.ensureSelectors();
			const selectors = scope.query(node);

			return selectors[selectors.length - 1]?.ruleset.declarations.find((d) => d.property === 'color')?.value;
		}

		it('registers a layer order statement before a layered import', () => {
			const winner = winningImportedValue({ vendor: '.login { color: green; }' }, '@layer base, vendor; @import url(vendor.css) LAYER(vendor); @layer base { #main { color: blue; } }');
			expect(winner).toBe('green');
		});

		it('keeps a plain import unlayered when its URL contains layer', () => {
			const winner = winningImportedValue({ 'my-layer': '#main { color: green; }' }, '@import url("my-layer.css"); .login { color: red; }');
			expect(winner).toBe('green');
		});

		it('ranks the import layer before layers the importer declares later', () => {
			// imp-shared inside the import is imp-vendor.imp-shared, a different layer
			// from the importer's own imp-shared, which comes after imp-vendor.
			const winner = winningImportedValue(
				{ vendor: '@layer imp-shared { #main { color: red; } }' },
				`@import url("vendor.css") layer(imp-vendor);
@layer imp-shared { .login { color: green; } }`,
			);
			expect(winner).toBe('green');
		});

		it("nests the imported sheet's layers so they cannot reorder the importer's layers", () => {
			// The imported sheet declares imp-base before imp-theme; the importer's own
			// statement puts imp-theme first, so its imp-base rule must still win.
			const winner = winningImportedValue(
				{ library: '@layer imp-base { .q { color: red; } } @layer imp-theme { .q { color: red; } }' },
				`@import url("library.css") layer(imp-library);
				@layer imp-theme, imp-base;
				@layer imp-theme { #main { color: blue; } }
				@layer imp-base { .login { color: green; } }`,
			);
			expect(winner).toBe('green');
		});

		it('keeps a plain import nested inside a layered import in that layer', () => {
			const winner = winningImportedValue(
				{ outer: '@import url("inner.css");', inner: '#main { color: red; }' },
				`@import url("outer.css") layer(imp-outer);
@layer imp-later { .login { color: green; } }`,
			);
			expect(winner).toBe('green');
		});
	});
});

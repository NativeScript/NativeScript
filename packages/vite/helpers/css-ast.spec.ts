import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

import { coreSupportsCssLayers, joinEscapedSelectorCommas, normalizeCssAtRules, parseCssAst } from './css-ast.js';

describe('parseCssAst', () => {
	it('keeps an escaped comma inside a class name', () => {
		const ast = parseCssAst('.grid-cols-\\[repeat\\(auto-fill\\,minmax\\(260\\,1fr\\)\\)\\] { grid-template-columns: repeat(auto-fill,minmax(260,1fr)); }');
		expect(ast.stylesheet.rules[0].selectors).toEqual(['.grid-cols-\\[repeat\\(auto-fill\\,minmax\\(260\\,1fr\\)\\)\\]']);
	});

	it('still splits a real selector list', () => {
		const ast = parseCssAst('.a\\,b, .c { color: red; }');
		expect(ast.stylesheet.rules[0].selectors).toEqual(['.a\\,b', '.c']);
	});

	it('repairs rules nested in at-rules', () => {
		const ast = parseCssAst('@media (min-width: 1px) { .x-\\[a\\,b\\] { color: red; } }');
		expect(ast.stylesheet.rules[0].rules[0].selectors).toEqual(['.x-\\[a\\,b\\]']);
	});
});

describe('parseCssAst with at-rules css cannot read', () => {
	const selectors = (code: string) => {
		const ast = parseCssAst(code, { silent: true });
		expect(ast.stylesheet.parsingErrors).toEqual([]);
		return ast.stylesheet.rules.map((rule: any) => (rule.type === 'rule' ? rule.selectors.join(',') : `@${rule.type} ${rule.media ?? ''}`.trim()));
	};

	it.each([
		['@container', '@container card (min-width: 400px) { .a { color: red; } } .b { color: blue; }', ['.b']],
		['@starting-style', '@starting-style { .a { opacity: 0; } } .b { color: blue; }', ['.b']],
		['@property', '@property --x { syntax: "<length>"; inherits: false; initial-value: 0px; } .b { color: blue; }', ['.b']],
		['@scope', '@scope (.card) { .title { color: red; } } .b { color: blue; }', ['.b']],
	])('keeps the rules after %s', (_name, code, expected) => {
		expect(selectors(code)).toEqual(expected);
	});

	it('preserves layer statements, imports and blocks in source order', () => {
		const code = '@layer reboot, utilities; @import "u.css" layer(utilities); .app { color: green; } @layer { .anon { color: red; } }';
		const ast = parseCssAst(code, { silent: true });
		expect(ast.stylesheet.parsingErrors).toEqual([]);
		expect(ast.stylesheet.rules.map(({ type }) => type)).toEqual(['layer', 'import', 'rule', 'layer']);
		expect(ast.stylesheet.rules[0].layer).toBe('reboot, utilities');
		expect(ast.stylesheet.rules[0].rules).toBeUndefined();
		expect(ast.stylesheet.rules[1].import).toBe('"u.css" layer(utilities)');
		expect(ast.stylesheet.rules[3]).toMatchObject({ layer: '', rules: [{ selectors: ['.anon'] }] });
	});

	it('flattens layers in declaration order for older versions of core', () => {
		const code = '@layer base, utilities; @import "theme.css"; @layer utilities { .utility { color: green; } } @layer base { .base { color: blue; } } .app { color: red; }';
		const ast = parseCssAst(code, { silent: true, preserveLayers: false });
		expect(ast.stylesheet.parsingErrors).toEqual([]);
		expect(ast.stylesheet.rules.map((rule) => rule.import ?? rule.selectors[0])).toEqual(['"theme.css"', '.base', '.utility', '.app']);
	});

	it('preserves nested layers and drops unsupported blocks at any depth', () => {
		const code = '@media (min-width: 1px) { @layer x { @layer y { .a\\,b { color: red; } } } @container (width > 1px) { .c { color: red; } } } .b { color: blue; @starting-style { opacity: 0; } }';
		const ast = parseCssAst(code, { silent: true });
		expect(ast.stylesheet.parsingErrors).toEqual([]);
		expect(ast.stylesheet.rules[0].rules).toMatchObject([{ type: 'layer', layer: 'x', rules: [{ type: 'layer', layer: 'y', rules: [{ selectors: ['.a\\,b'] }] }] }]);
		expect(ast.stylesheet.rules[1].declarations.map((decl: any) => `${decl.property}: ${decl.value}`)).toEqual(['color: blue']);
	});

	it('keeps layered @media and @keyframes for core', () => {
		const code = '@layer components { @media (min-width: 576px) { .c { width: 1px; } } @keyframes spin { to { opacity: 1; } } }';
		const [layer] = parseCssAst(code, { silent: true }).stylesheet.rules;
		expect(layer).toMatchObject({ type: 'layer', layer: 'components', rules: [{ type: 'media' }, { type: 'keyframes' }] });
	});
});

describe('normalizeCssAtRules', () => {
	it('returns a stylesheet without such at-rules unchanged', () => {
		const code = '@import "a.css";\n@media (min-width: 1px) { .a { background: url(a@2x.png); } }\n.b::after { content: "@layer {"; }\n@-webkit-keyframes k { to { opacity: 1 } }';
		expect(normalizeCssAtRules(code)).toBe(code);
	});

	it('leaves text outside the rewritten at-rules as written', () => {
		const code = '.a { background: url(data:image/png;base64,AA==); /* } */ }\n@property --x { inherits: false; }\n.b { content: "}"; }';
		expect(normalizeCssAtRules(code)).toBe('.a { background: url(data:image/png;base64,AA==); /* } */ }\n.b { content: "}"; }');
	});
});

describe('joinEscapedSelectorCommas', () => {
	it('does not join after an escaped backslash', () => {
		// `.a\\` ends in an escaped backslash, so the comma after it is a real separator.
		expect(joinEscapedSelectorCommas(['.a\\\\', '.b'])).toEqual(['.a\\\\', '.b']);
	});
});

describe('coreSupportsCssLayers', () => {
	it('detects a core that ranks cascade layers', () => {
		expect(coreSupportsCssLayers(fileURLToPath(new URL('../../core', import.meta.url)))).toBe(true);
		expect(coreSupportsCssLayers(fileURLToPath(new URL('..', import.meta.url)))).toBe(false);
	});
});

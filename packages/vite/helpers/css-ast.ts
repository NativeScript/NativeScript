import { existsSync } from 'node:fs';
import path from 'node:path';
import { parse } from 'css';

/**
 * Rejoins selectors that `css` split at an escaped comma.
 *
 * `css` splits a rule's selector list on every comma outside parentheses, and
 * treats an escaped `\(` as a parenthesis for that purpose, so an escaped
 * `\,` inside a class name splits the class: Tailwind's
 * `.grid-cols-\[repeat\(auto-fill\,minmax\(260\,1fr\)\)\]` became
 * `.grid-cols-\[repeat\(auto-fill\` and `minmax\(260\,1fr\)\)\]`, neither of
 * which matches anything. A piece that ends in an odd number of backslashes
 * ended on an escaped comma, so it is glued back to the next one.
 */
export function joinEscapedSelectorCommas(selectors: string[]): string[] {
	const joined: string[] = [];
	for (const selector of selectors) {
		const previous = joined[joined.length - 1];
		if (previous !== undefined && /(?:^|[^\\])(?:\\\\)*\\$/.test(previous)) {
			joined[joined.length - 1] = `${previous},${selector}`;
		} else {
			joined.push(selector);
		}
	}
	return joined;
}

function repairRules(rules: any[] | undefined, layers: Map<string, { name: string; block: boolean }>): void {
	if (!Array.isArray(rules)) return;
	for (const rule of rules) {
		if (Array.isArray(rule?.selectors)) {
			rule.selectors = joinEscapedSelectorCommas(rule.selectors);
		}
		const layer = rule?.type === 'media' && layers.get(rule.media);
		if (layer) {
			rule.type = 'layer';
			rule.layer = layer.name;
			delete rule.media;
			if (!layer.block) {
				delete rule.rules;
			}
		}
		repairRules(rule?.rules, layers);
	}
}

const PARSEABLE_AT_RULE = /^(?:(?:-[\w]+-)?(?:keyframes|document)|media|custom-media|supports|import|charset|namespace|page|host|font-face)$/i;

interface CssItem {
	start: number;
	end: number;
	open?: number;
	close?: number;
	children?: CssItem[];
}

function splitCssItems(css: string, from: number, nested: boolean): { items: CssItem[]; end: number } {
	const items: CssItem[] = [];
	let start = from;
	let parens = 0;
	let i = from;
	while (i < css.length) {
		const ch = css[i];
		if (ch === '/' && css[i + 1] === '*') {
			const close = css.indexOf('*/', i + 2);
			i = close === -1 ? css.length : close + 2;
			continue;
		}
		if (ch === '"' || ch === "'") {
			i++;
			while (i < css.length && css[i] !== ch && css[i] !== '\n') {
				i += css[i] === '\\' ? 2 : 1;
			}
			i++;
			continue;
		}
		if (ch === '\\') {
			i += 2;
			continue;
		}
		if (ch === '(') {
			parens++;
		} else if (ch === ')') {
			parens = Math.max(0, parens - 1);
		} else if (ch === ';' && parens === 0) {
			items.push({ start, end: i + 1 });
			start = i + 1;
		} else if (ch === '{') {
			const inner = splitCssItems(css, i + 1, true);
			const end = Math.min(inner.end + 1, css.length);
			items.push({ start, end, open: i, close: inner.end, children: inner.items });
			start = i = end;
			parens = 0;
			continue;
		} else if (ch === '}' && nested) {
			break;
		}
		i++;
	}
	i = Math.min(i, css.length);
	if (start < i) {
		items.push({ start, end: i });
	}
	return { items, end: i };
}

function cssItemAtRule(css: string, item: CssItem): { name: string; prelude: string } | null {
	const prelude = css
		.slice(item.start, item.open ?? item.end)
		.replace(/\/\*[\s\S]*?(?:\*\/|$)/g, ' ')
		.trim();
	const match = /^@([-\w]+)/.exec(prelude);
	return match ? { name: match[1].toLowerCase(), prelude: prelude.slice(match[0].length).replace(/;$/, '').trim() } : null;
}

export function normalizeCssAtRules(css: string, encodeLayer?: (name: string, block: boolean) => string): string {
	let foreign = false;
	for (const match of css.matchAll(/@([-\w]+)/g)) {
		if (!PARSEABLE_AT_RULE.test(match[1])) {
			foreign = true;
			break;
		}
	}
	if (!foreign) return css;

	const { items } = splitCssItems(css, 0, false);
	const blocks = new Map<CssItem, string | symbol>();
	const legacyLayers = new Map<string | symbol, string[]>();
	if (!encodeLayer) {
		// Older core versions need flattened rules in layer order.
		for (const item of items) {
			const atRule = cssItemAtRule(css, item);
			if (atRule?.name !== 'layer') continue;
			const names = atRule.prelude
				.split(',')
				.map((name) => name.trim())
				.filter(Boolean);
			if (item.children) {
				const key = names[0] ?? Symbol();
				blocks.set(item, key);
				if (!legacyLayers.has(key)) legacyLayers.set(key, []);
			} else {
				for (const name of names) {
					if (!legacyLayers.has(name)) legacyLayers.set(name, []);
				}
			}
		}
	}

	const write = (items: CssItem[], topLevel = false): string => {
		let out = '';
		for (const item of items) {
			const atRule = cssItemAtRule(css, item);
			if (atRule?.name === 'layer') {
				if (encodeLayer) {
					const marker = encodeLayer(atRule.prelude, !!item.children);
					out += `@media ${marker} {${item.children ? write(item.children) : ''}}\n`;
				} else if (item.children) {
					const contents = write(item.children);
					if (topLevel) {
						legacyLayers.get(blocks.get(item)!)!.push(contents);
					} else {
						out += contents;
					}
				}
			} else if (!atRule || PARSEABLE_AT_RULE.test(atRule.name)) {
				out += item.children ? css.slice(item.start, item.open! + 1) + write(item.children) + css.slice(item.close!, item.end) : css.slice(item.start, item.end);
			}
		}
		return out;
	};

	if (encodeLayer || !legacyLayers.size) {
		return write(items, true);
	}
	let head = 0;
	while (head < items.length && !items[head].children && /^(?:charset|import|namespace|layer)$/i.test(cssItemAtRule(css, items[head])?.name ?? '')) {
		head++;
	}
	const leading = write(items.slice(0, head), true);
	const rest = write(items.slice(head), true);
	const layered = [...legacyLayers.values()].flat();
	return layered.length ? leading + '\n' + layered.join('\n') + '\n' + rest : leading + rest;
}

/** Parse a stylesheet into the AST consumed by NativeScript core. */
export function parseCssAst(code: string, options?: { silent?: boolean; source?: string; preserveLayers?: boolean }): any {
	const layers = new Map<string, { name: string; block: boolean }>();
	let markerPrefix = '__ns_layer_';
	while (code.includes(markerPrefix)) {
		markerPrefix += '_';
	}
	// Use media blocks to carry layers through the legacy parser.
	const encodeLayer = (name: string, block: boolean) => {
		const marker = markerPrefix + layers.size;
		layers.set(marker, { name, block });
		return marker;
	};
	const normalized = normalizeCssAtRules(code, options?.preserveLayers === false ? undefined : encodeLayer);
	const ast: any = parse(normalized, options);
	repairRules(ast?.stylesheet?.rules, layers);
	return ast;
}

/** Whether the `@nativescript/core` at `coreRoot` orders `@layer` rules itself. */
export function coreSupportsCssLayers(coreRoot: string): boolean {
	return ['css/cascade-layer.js', 'css/cascade-layer.ts'].some((file) => existsSync(path.join(coreRoot, file)));
}

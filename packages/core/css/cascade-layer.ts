import { isTokenFunction, isTokenIdent, isTokenString, isTokenURL, tokenize, TokenType, type CSSToken } from '@csstools/css-tokenizer';

export type LayerPath = readonly (string | symbol)[];

function preludeTokens(css: string): CSSToken[] {
	return tokenize({ css }).filter((token) => token[0] !== TokenType.Whitespace && token[0] !== TokenType.Comment && token[0] !== TokenType.EOF);
}

function layerNames(tokens: CSSToken[]): string[][] | undefined {
	if (!tokens.length) {
		return [];
	}

	const names: string[][] = [[]];
	for (let index = 0; index < tokens.length; index += 2) {
		const name = tokens[index];
		if (!isTokenIdent(name)) {
			return;
		}
		names[names.length - 1].push(name[4].value);

		const separator = tokens[index + 1];
		if (!separator) {
			return names;
		}
		if (separator[0] === TokenType.Comma) {
			names.push([]);
		} else if (separator[0] !== TokenType.Delim || separator[4].value !== '.') {
			return;
		}
	}
}

export function parseLayerNames(prelude: string): string[][] | undefined {
	return layerNames(preludeTokens(prelude));
}

export function parseLayerImport(prelude: string): { url: string; layer?: LayerPath } | undefined {
	const tokens = preludeTokens(prelude);
	const first = tokens[0];
	let url: string;
	let next: number;
	if (isTokenString(first) || isTokenURL(first)) {
		url = first[4].value;
		next = 1;
	} else if (isTokenFunction(first) && first[4].value.toLowerCase() === 'url' && isTokenString(tokens[1]) && tokens[2]?.[0] === TokenType.CloseParen) {
		url = tokens[1][4].value;
		next = 3;
	} else {
		return;
	}

	const qualifier = tokens[next];
	if (isTokenIdent(qualifier) && qualifier[4].value.toLowerCase() === 'layer') {
		return { url, layer: [Symbol()] };
	}
	if (isTokenFunction(qualifier) && qualifier[4].value.toLowerCase() === 'layer') {
		const close = tokens.findIndex((token, index) => index > next && token[0] === TokenType.CloseParen);
		const names = close >= 0 && layerNames(tokens.slice(next + 1, close));
		if (!names || names.length !== 1) {
			return;
		}
		return { url, layer: names[0] };
	}
	return { url };
}

export interface LayerDeclaration {
	path: LayerPath;
	mediaQuery?: string | string[];
}

interface RankedLayer {
	rank: number;
	children: Map<string | symbol, RankedLayer>;
}

export function rankLayers(declarations: LayerDeclaration[], matchesMedia?: (query: string | string[]) => boolean): Map<LayerPath, number[]> {
	const root = new Map<string | symbol, RankedLayer>();
	const ranks = new Map<LayerPath, number[]>();
	for (const declaration of declarations) {
		if (declaration.mediaQuery && !matchesMedia?.(declaration.mediaQuery)) {
			continue;
		}

		let siblings = root;
		const path: number[] = [];
		for (const part of declaration.path) {
			let layer = siblings.get(part);
			if (!layer) {
				layer = { rank: siblings.size, children: new Map() };
				siblings.set(part, layer);
			}
			path.push(layer.rank);
			siblings = layer.children;
		}
		ranks.set(declaration.path, path);
	}
	return ranks;
}

export function compareLayerRanks(a: number[] | undefined, b: number[] | undefined): number {
	const length = Math.max(a?.length ?? 0, b?.length ?? 0);
	for (let index = 0; index < length; index++) {
		const rankA = a?.[index] ?? Infinity;
		const rankB = b?.[index] ?? Infinity;
		if (rankA !== rankB) {
			return rankA - rankB;
		}
	}
	return 0;
}

import { decode, encode } from '@jridgewell/sourcemap-codec';
import { parseAst, Visitor, type Plugin } from 'vite';

const NON_ASCII = /[^\0-\x7f]/;
const ASTRAL = /[^\0-\uffff]/u;
// Names can be printed with escapes, as with Rolldown's `codegen.asciiOnly`.
const NON_ASCII_OR_ESCAPE = /[^\0-\x7f]|\\u/;
const INLINE_MAP = /(\n\/\/# sourceMappingURL=data:application\/json;charset=utf-8;base64,)(\S+)/;

interface Edit {
	start: number;
	end: number;
	text: string;
}

function findEdits(code: string, onUnsupported: (name: string) => void): Edit[] {
	const edits: Edit[] = [];
	const quoted = new Set<unknown>();
	const unsupported = new Set<string>();
	const needsQuotes = (node: any) => node.type === 'Identifier' && NON_ASCII.test(node.name);

	const quoteKey = (node: any) => {
		if (node.computed || node.shorthand || !needsQuotes(node.key)) return;
		const { start, end } = node.key;
		quoted.add(node.key);
		edits.push({ start, end: start, text: '"' }, { start: end, end, text: '"' });
	};
	const visitName = (node: any) => {
		// Below U+FFFF most letters work, and nothing here knows which.
		if (ASTRAL.test(node.name) && !quoted.has(node)) unsupported.add(node.name);
	};

	new Visitor({
		Property: quoteKey,
		MethodDefinition: quoteKey,
		PropertyDefinition: quoteKey,
		AccessorProperty: quoteKey,
		MemberExpression(node: any) {
			if (node.computed || !needsQuotes(node.property)) return;
			const { start, end } = node.property;
			if (code[start - 1] !== '.') return;
			quoted.add(node.property);
			edits.push({ start: node.optional ? start : start - 1, end: start, text: '["' }, { start: end, end, text: '"]' });
		},
		Identifier: visitName,
		PrivateIdentifier: visitName,
	}).visit(parseAst(code, { lang: 'js' }) as any);

	unsupported.forEach(onUnsupported);
	return edits.sort((a, b) => a.start - b.start || a.end - b.end);
}

function applyEdits(code: string, edits: Edit[]): string {
	let output = '';
	let position = 0;
	for (const { start, end, text } of edits) {
		output += code.slice(position, start) + text;
		position = end;
	}
	return output + code.slice(position);
}

// Assumes that no edit adds or removes a line.
function shiftMappings(mappings: string, code: string, edits: Edit[]): string {
	const lines = decode(mappings);
	let next = 0;
	let lineStart = 0;
	for (const segments of lines) {
		const newline = code.indexOf('\n', lineStart);
		const lineEnd = newline === -1 ? code.length : newline;
		let shift = 0;
		for (const segment of segments) {
			for (; next < edits.length && edits[next].end <= lineStart + segment[0]; next++) {
				shift += edits[next].text.length - (edits[next].end - edits[next].start);
			}
			segment[0] += shift;
		}
		while (next < edits.length && edits[next].end <= lineEnd) next++;
		lineStart = lineEnd + 1;
	}
	return encode(lines);
}

/**
 * Quotes non-ASCII property names in minified chunks. The minifier turns
 * `{"Ꟁ": 1}` into `{Ꟁ:1}`, but in identifiers the runtimes' V8, built without
 * ICU, accepts only the letters of Unicode 7.0 up to U+FFFF, escaped or not. Any
 * other is a syntax error that keeps the whole chunk from loading. For the app's
 * build and worker bundles.
 */
export function nonAsciiNamesPlugin(): Plugin {
	return {
		name: 'ns-non-ascii-names',
		apply: 'build',
		generateBundle: {
			order: 'pre',
			handler({ minify }, bundle) {
				if (!minify || minify === 'dce-only') return;
				for (const chunk of Object.values(bundle)) {
					if (chunk.type !== 'chunk' || !NON_ASCII_OR_ESCAPE.test(chunk.code)) continue;
					const { code, map } = chunk;
					const edits = findEdits(code, (name) => {
						this.warn(`${chunk.fileName} uses the identifier ${name}, which can't run on NativeScript, whose V8 has no Unicode data.`);
					});
					if (!edits.length) continue;

					chunk.code = applyEdits(code, edits);
					if (!map) continue;
					const mappings = shiftMappings(map.mappings, code, edits);
					const withMappings = (json: string) => JSON.stringify({ ...JSON.parse(json), mappings });
					map.mappings = mappings;
					chunk.code = chunk.code.replace(INLINE_MAP, (_, comment, data) => comment + Buffer.from(withMappings(Buffer.from(data, 'base64').toString())).toString('base64'));
					const mapFile = bundle[chunk.sourcemapFileName ?? `${chunk.fileName}.map`];
					if (mapFile?.type === 'asset') mapFile.source = withMappings(Buffer.from(mapFile.source).toString());
				}
			},
		},
	};
}

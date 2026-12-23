import MagicString from 'magic-string';
import { isCSSRequest, parseAst, Visitor, type Plugin } from 'vite';

const LAST_CODE_POINT = 0x10ffff;
const UNICODE_PROPERTY = /\\[pP]\{/;
const classContents = new Map<string, string>();

function escapeCodePoint(codePoint: number): string {
	const hex = codePoint.toString(16);
	const isSurrogate = codePoint >= 0xd800 && codePoint <= 0xdfff;
	if (codePoint > 0xffff || isSurrogate) return `\\u{${hex}}`;
	return codePoint > 0xff ? `\\u${hex.padStart(4, '0')}` : `\\x${hex.padStart(2, '0')}`;
}

/** The code points that `escape`, such as `\p{L}`, matches, as the inside of a character class. */
function getClassContent(escape: string): string {
	const known = classContents.get(escape);
	if (known !== undefined) return known;

	const pattern = new RegExp(escape, 'u');
	let content = '';
	let start = -1;
	for (let codePoint = 0; codePoint <= LAST_CODE_POINT + 1; codePoint++) {
		const matches = codePoint <= LAST_CODE_POINT && pattern.test(String.fromCodePoint(codePoint));
		if (matches && start === -1) start = codePoint;
		if (matches || start === -1) continue;
		const end = codePoint - 1;
		content += escapeCodePoint(start);
		if (end > start) content += (end > start + 1 ? '-' : '') + escapeCodePoint(end);
		start = -1;
	}

	classContents.set(escape, content);
	return content;
}

/**
 * `pattern` with its Unicode properties written out as ranges.
 * Throws for a property that isn't a set of code points, like `\p{RGI_Emoji}`.
 */
export function expandPattern(pattern: string, flags: string): string {
	// Without these flags `\p` is just the letter.
	if (!/[uv]/.test(flags)) return pattern;

	const nestsClasses = flags.includes('v');
	let classDepth = 0;
	return pattern.replace(/\\[pP]\{[^}]*\}|\\.|[[\]]/gs, (token) => {
		if (token === '[') classDepth = nestsClasses ? classDepth + 1 : 1;
		else if (token === ']') classDepth--;
		if (!UNICODE_PROPERTY.test(token)) return token;
		// With `v`, case folding comes before the complement.
		if (nestsClasses && token[1] === 'P') return `[^${getClassContent(`\\p${token.slice(2)}`)}]`;
		const content = getClassContent(token);
		return classDepth > 0 && !nestsClasses ? content : `[${content}]`;
	});
}

/** Expands the Unicode properties in the regular expression literals of `code`, or returns `null` when it has none. */
export function expandUnicodeProperties(code: string, onUnsupported: (literal: string, error: Error) => void = () => {}): MagicString | null {
	if (!UNICODE_PROPERTY.test(code)) return null;
	let program: any;
	try {
		program = parseAst(code, { lang: 'js' });
	} catch {
		return null;
	}

	const output = new MagicString(code);
	new Visitor({
		Literal(node: any) {
			if (!node.regex) return;
			const { pattern, flags } = node.regex;
			try {
				const expanded = expandPattern(pattern, flags);
				if (expanded !== pattern) output.update(node.start, node.end, `/${expanded}/${flags}`);
			} catch (error) {
				onUnsupported(`/${pattern}/${flags}`, error as Error);
			}
		},
	}).visit(program);

	return output.hasChanged() ? output : null;
}

/**
 * Lets the app and its dependencies use Unicode properties in regular
 * expression literals. The runtimes' V8 has no Unicode data, so one such
 * literal is a syntax error that keeps the whole bundle from loading. For the
 * build, the dev server, the dev dep optimizer and worker bundles.
 */
export function unicodePropertiesPlugin(): Plugin {
	return {
		name: 'ns-unicode-properties',
		// After the framework compilers and the TS transform, so the module is plain JS.
		enforce: 'post',
		transform(code, id) {
			if (isCSSRequest(id)) return null;
			const output = expandUnicodeProperties(code, (literal, error) => {
				this.warn(`${literal} can't run on NativeScript, whose V8 has no Unicode data: ${error.message}`);
			});
			return output && { code: output.toString(), map: output.generateMap({ source: id, hires: 'boundary' }) };
		},
	};
}

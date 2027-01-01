export interface Run {
	text: string;
	bold?: boolean;
	italic?: boolean;
	underline?: boolean;
	strike?: boolean;
	monospace?: boolean;
	/** Relative to the view's font size. */
	scale?: number;
	href?: string;
}

const TAGS: Record<string, Partial<Run>> = {
	b: { bold: true },
	strong: { bold: true },
	i: { italic: true },
	em: { italic: true },
	u: { underline: true },
	s: { strike: true },
	strike: { strike: true },
	del: { strike: true },
	small: { scale: 0.8 },
	sub: { scale: 0.7 },
	sup: { scale: 0.7 },
	big: { scale: 1.25 },
	code: { monospace: true },
	tt: { monospace: true },
	pre: { monospace: true },
	h1: { bold: true, scale: 2 },
	h2: { bold: true, scale: 1.5 },
	h3: { bold: true, scale: 1.17 },
	h4: { bold: true },
	h5: { bold: true, scale: 0.83 },
	h6: { bold: true, scale: 0.67 },
	a: { underline: true },
};

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0', copy: '©', reg: '®', hellip: '…', mdash: '—', ndash: '–', bull: '•' };

function decode(text: string): string {
	return text.replace(/&(?:#x([\da-f]+)|#(\d+)|(\w+));/gi, (match, hex, decimal, name) => {
		const code = hex ? parseInt(hex, 16) : Number(decimal);
		return name ? (ENTITIES[name] ?? match) : code <= 0x10ffff ? String.fromCodePoint(code) : match;
	});
}

export function htmlToRuns(html: string): Run[] {
	const runs: Run[] = [];
	const open: { tag: string; style: Partial<Run> }[] = [];
	const endsLine = () => !runs.length || runs[runs.length - 1].text.endsWith('\n');
	const add = (text: string) => text && runs.push(Object.assign({}, ...open.map(({ style }) => style), { text }));
	const lineBreaks = (count: number) => {
		if (runs.length) {
			const last = runs[runs.length - 1];
			last.text = last.text.replace(/[ \n]*$/, '\n'.repeat(count));
		}
	};
	const re = /<!--[^]*?-->|<(script|style|head)\b[^]*?<\/\1\s*>|<\s*(\/?)\s*([a-z][a-z0-9]*)([^>]*)>|([^<]+|<)/gi;
	for (const [, , closing, name, attributes, text] of (html || '').matchAll(re)) {
		if (text !== undefined) {
			const collapsed = text.replace(/\s+/g, ' ');
			add(decode(endsLine() ? collapsed.trimStart() : collapsed));
			continue;
		}
		const tag = name?.toLowerCase();
		if (tag === 'br') {
			add('\n');
		} else if (tag === 'li') {
			lineBreaks(1);
			if (!closing) {
				add('• ');
			}
		} else if (tag === 'p' || /^h[1-6]$/.test(tag)) {
			lineBreaks(2);
		} else if (tag === 'div' || tag === 'ul' || tag === 'ol') {
			lineBreaks(1);
		}
		if (!TAGS[tag]) {
			continue;
		}
		if (!closing) {
			const href = tag === 'a' ? /href\s*=\s*(?:"([^"]*)"|'([^']*)')/i.exec(attributes) : null;
			open.push({ tag, style: href ? { ...TAGS.a, href: decode(href[1] ?? href[2]) } : TAGS[tag] });
		} else {
			const index = open.map((entry) => entry.tag).lastIndexOf(tag);
			if (index !== -1) {
				open.length = index;
			}
		}
	}
	const last = runs[runs.length - 1];
	if (last) {
		last.text = last.text.trimEnd();
	}
	return runs;
}

import { describe, expect, it, vi } from 'vitest';

import { Font, nuiFont } from './font.tizen';

vi.mock('./font-files.tizen', () => {
	const file = (name: string, weight: number, italic = false) => ({ name, path: '', families: ['serif text'], weight, italic });
	const files = [file('serif-light', 300), file('serif-bold', 700), file('serif-italic', 400, true)];
	return {
		findFont: (family: string, weight: number, italic: boolean) => files.find((f) => f.name === family) ?? (family === 'Serif Text' ? files.find((f) => f.italic === italic && (italic || f.weight === (weight >= 600 ? 700 : 300))) : null),
		registerFont: (f: any) => ({ family: `${f.name} `, weight: f.weight, italic: f.italic }),
		isSystemFamily: (family: string) => family === 'System Serif',
	};
});

const font = (family?: string, weight?: any, style?: any) => nuiFont(new Font(family, 0, style, weight));

describe('nuiFont', () => {
	it.each([
		['no family', font(), [400, false, '']],
		['no font', nuiFont(undefined), [400, false, '']],
		["the file's own weight", font('Serif Text'), [300, false, 'serif-light ']],
		['the bold file', font('Serif Text', 'bold'), [700, false, 'serif-bold ']],
		['the italic file', font('Serif Text', 'normal', 'italic'), [400, true, 'serif-italic ']],
		['a file by its name', font('serif-bold'), [700, false, 'serif-bold ']],
		['bold and italic that the file lacks', font('serif-light', 'bold', 'italic'), [700, true, 'serif-light ']],
		['the first known of a list', font('Missing, Serif Text, sans-serif'), [300, false, 'serif-light ']],
		['a system font before a file', font('System Serif, Serif Text'), [400, false, 'System Serif']],
		['a generic family', font('Missing, monospace'), [400, false, 'monospace']],
		['an unknown family, for NUI to replace', font('Missing'), [400, false, 'Missing']],
	])('uses %s', (_name, actual, expected) => expect(actual).toEqual(expected));
});

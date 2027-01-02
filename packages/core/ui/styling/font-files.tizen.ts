import { readFont, type FontFile } from './font-files-common';

export * from './font-files-common';

export interface NuiFont {
	family: string;
	weight: number;
	italic: boolean;
}

const added = new Map<FontFile, NuiFont>();

/** NUI finds a font by the names inside its file, once its folder is added. */
export function registerFont(font: FontFile): NuiFont {
	let result = added.get(font);
	if (!result) {
		const { families, weight, italic } = readFont(font.name, font.path);
		Tizen.NUI.FontClient.Instance.AddCustomFontDirectory(font.path.slice(0, font.path.lastIndexOf('/')));
		// NUI remembers what it found for a name, also when that was nothing. Blanks make the name new to it, and don't count when looking for the font.
		result = { family: (families[0] ?? font.name) + ' '.repeat(added.size + 1), weight, italic };
		added.set(font, result);
	}
	return result;
}

let systemFamilies: Set<string>;

export function isSystemFamily(family: string): boolean {
	if (!systemFamilies) {
		const fonts = Tizen.NUI.FontClient.Instance.GetSystemFonts();
		systemFamilies = new Set();
		for (let i = 0; i < fonts.Count; i++) {
			systemFamilies.add(fonts[i].Family.toLowerCase());
		}
	}
	return systemFamilies.has(family.toLowerCase());
}

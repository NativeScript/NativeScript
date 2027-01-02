import { Font as FontBase, parseFontFamily, genericFontFamilies, getNumericFontWeight } from './font-common';
import { findFont, isSystemFamily, registerFont } from './font-files.tizen';
import type { FontStyleType, FontWeightType, FontVariationSettingsType } from './font-interfaces';

export * from './font-common';

const GENERIC: Record<string, string> = {
	[genericFontFamilies.serif]: 'serif',
	[genericFontFamilies.sansSerif]: 'sans-serif',
	[genericFontFamilies.monospace]: 'monospace',
};

export class Font extends FontBase {
	static default = new Font(undefined, undefined);

	constructor(family: string, size: number, style?: FontStyleType, weight?: FontWeightType, scale?: number, variationSettings?: Array<FontVariationSettingsType>) {
		super(family, size, style, weight, scale, variationSettings ?? undefined);
	}

	public withFontFamily(family: string): Font {
		return new Font(family, this.fontSize, this.fontStyle, this.fontWeight, 1, this.fontVariationSettings ?? undefined);
	}

	public withFontStyle(style: FontStyleType): Font {
		return new Font(this.fontFamily, this.fontSize, style, this.fontWeight, this.fontScale, this.fontVariationSettings ?? undefined);
	}

	public withFontWeight(weight: FontWeightType): Font {
		return new Font(this.fontFamily, this.fontSize, this.fontStyle, weight, this.fontScale, this.fontVariationSettings ?? undefined);
	}

	public withFontSize(size: number): Font {
		return new Font(this.fontFamily, size, this.fontStyle, this.fontWeight, this.fontScale, this.fontVariationSettings ?? undefined);
	}

	public withFontScale(scale: number): Font {
		return new Font(this.fontFamily, this.fontSize, this.fontStyle, this.fontWeight, scale, this.fontVariationSettings ?? undefined);
	}

	public withFontVariationSettings(variationSettings?: Array<FontVariationSettingsType>): Font {
		return new Font(this.fontFamily, this.fontSize, this.fontStyle, this.fontWeight, this.fontScale, variationSettings ?? undefined);
	}

	public getAndroidTypeface(): any {
		return undefined;
	}

	public getUIFont(_defaultFont: any): any {
		return undefined;
	}
}

const SEMI_BOLD = 600;

/** Weight, italic and family for NUI, with no family for the system font. */
export function nuiFont(font: FontBase | undefined): [number, boolean, string] {
	if (!font) {
		return [400, false, ''];
	}
	const weight = getNumericFontWeight(font.fontWeight);
	const families = font.fontFamily ? parseFontFamily(font.fontFamily) : [];
	for (const family of families) {
		const file = findFont(family, weight, font.isItalic);
		if (file) {
			const real = registerFont(file);
			// NUI makes the bold and italic itself that the file lacks
			return [weight >= SEMI_BOLD && file.weight < SEMI_BOLD ? weight : real.weight, real.italic || (font.isItalic && !file.italic), real.family];
		}
		if (family === genericFontFamilies.system) {
			break;
		}
		if (GENERIC[family] || families.length === 1 || isSystemFamily(family)) {
			return [weight, font.isItalic, GENERIC[family] ?? family];
		}
	}
	return [weight, font.isItalic, ''];
}

export namespace tizen {}

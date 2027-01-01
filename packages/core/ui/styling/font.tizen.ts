import { Font as FontBase, parseFontFamily, genericFontFamilies } from './font-common';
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

	/** The first family, for NUI. Undefined for the system font. */
	get tizenFamily(): string | undefined {
		const family = this.fontFamily && parseFontFamily(this.fontFamily)[0];
		return family && family !== genericFontFamilies.system ? (GENERIC[family] ?? family) : undefined;
	}
}

export namespace tizen {}

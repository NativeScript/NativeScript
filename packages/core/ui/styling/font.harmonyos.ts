import { Font as FontBase, parseFontFamily, genericFontFamilies, getNumericFontWeight } from './font-common';
import { layout } from '../../utils/layout-helper';
import { findFont, fontsVersion, registerFont, type FontFile } from './font-files.harmonyos';
import type { FontStyleType, FontWeightType, FontVariationSettingsType } from './font-interfaces';

export * from './font-common';

const systemFamilies: Record<string, string> = {
	[genericFontFamilies.sansSerif]: 'HarmonyOS Sans',
	[genericFontFamilies.system]: 'HarmonyOS Sans',
	'system-ui': 'HarmonyOS Sans',
};

export class Font extends FontBase {
	static default = new Font(undefined, undefined);
	private _families: string;
	private _version: number;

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

	get files(): FontFile[] {
		return parseFontFamily(this.fontFamily)
			.map((family) => findFont(family, getNumericFontWeight(this.fontWeight), this.isItalic))
			.filter((file) => !!file);
	}

	/** The families for ArkUI, whose own fonts are registered. */
	get harmonyosFamily(): string {
		if (this._version !== fontsVersion) {
			this._version = fontsVersion;
			this._families = parseFontFamily(this.fontFamily)
				.map((family) => {
					const file = findFont(family, getNumericFontWeight(this.fontWeight), this.isItalic);
					return file ? registerFont(file) : (systemFamilies[family] ?? family);
				})
				.join(',');
		}
		return this._families;
	}

	/** Device pixels, or 0 for the default. */
	get harmonyosSize(): number {
		return this.fontSize ? layout.toDevicePixels(this.fontSize * (this.fontScale ?? 1)) : 0;
	}
}

export namespace harmonyos {}

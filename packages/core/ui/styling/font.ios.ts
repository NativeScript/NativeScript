import { Font as FontBase, parseFontFamily, FontWeight, FontVariationSettings, fuzzySearch, getNumericFontWeight, FONTS_BASE_PATH } from './font-common';
import { FontStyleType, FontWeightType, FontVariationSettingsType } from './font-interfaces';
import { Trace } from '../../trace';
import { File, FileSystemEntity, Folder, knownFolders, path } from '../../file-system';
export { FontStyle, FontWeight, FontVariationSettings, parseFont } from './font-common';

interface FontDescriptor {
	fontFamily: string[];
	fontSize: number;
	fontWeight: number;
	cssFontWeight: number;
	fontVariationSettings: Array<FontVariationSettingsType> | null;
	isBold: boolean;
	isItalic: boolean;
}

const uiFontCache = new Map<string, UIFont>();

function computeFontCacheKey(fontDescriptor: FontDescriptor) {
	const { fontFamily, fontSize, fontWeight, cssFontWeight, fontVariationSettings, isBold, isItalic } = fontDescriptor;
	const sep = ':';
	return [fontFamily.join(sep), fontSize, fontWeight, cssFontWeight, String(FontVariationSettings.toString(fontVariationSettings)).replace(/'/g, '').replace(/[\s,]/g, '_'), isBold, isItalic].join(sep);
}

function getUIFontCached(fontDescriptor: FontDescriptor) {
	const cacheKey = computeFontCacheKey(fontDescriptor);

	if (uiFontCache.has(cacheKey)) {
		if (Trace.isEnabled()) {
			Trace.write(`UIFont reuse from cache: ${JSON.stringify(fontDescriptor)}, cache size: ${uiFontCache.size}`, Trace.categories.Style, Trace.messageType.info);
		}
		return uiFontCache.get(cacheKey);
	}
	let uiFont = NativeScriptUtils.createUIFont(fontDescriptor as any);
	const axes = getVariationAxes(uiFont);
	if (axes.length) {
		const values = matchVariationSettings(fontDescriptor.fontVariationSettings || [], axes);
		// The system font maps UIFontWeight to its own wght coordinates, so CSS weight
		// only drives the axis of a family the app asked for by name.
		const weightAxis = axes.find((axis) => axis.tag === 'wght');
		if (weightAxis && !values.has(weightAxis) && fontDescriptor.fontFamily.includes(uiFont.familyName)) {
			values.set(weightAxis, fontDescriptor.cssFontWeight);
		}
		if (values.size) {
			const variations = NSMutableDictionary.new<number, number>();
			const current = CTFontCopyVariation(uiFont);
			if (current) {
				variations.addEntriesFromDictionary(current);
			}
			values.forEach((value, axis) => {
				variations.setObjectForKey(Math.max(axis.minimum, Math.min(axis.maximum, value)), axis.identifier);
			});
			// Copying the resolved font keeps its other coordinates and emulated italic matrix.
			const attributes = NSMutableDictionary.new<string, NSDictionary<number, number>>();
			attributes.setObjectForKey(variations, kCTFontVariationAttribute);
			const descriptor = UIFontDescriptor.fontDescriptorWithFontAttributes(attributes);
			uiFont = CTFontCreateCopyWithAttributes(uiFont, fontDescriptor.fontSize, null, descriptor);
		}
	}

	uiFontCache.set(cacheKey, uiFont);
	if (Trace.isEnabled()) {
		Trace.write(`UIFont creation: ${JSON.stringify(fontDescriptor)}, cache size: ${uiFontCache.size}`, Trace.categories.Style, Trace.messageType.info);
	}

	return uiFont;
}

interface VariationAxis {
	identifier: number;
	tag: string;
	name: string;
	minimum: number;
	maximum: number;
}

function getVariationAxes(uiFont: UIFont): VariationAxis[] {
	const axes: NSArray<NSDictionary<string, string | number>> = CTFontCopyVariationAxes(uiFont);
	const result: VariationAxis[] = [];
	for (let index = 0; index < (axes?.count ?? 0); index++) {
		const axis = axes.objectAtIndex(index);
		const identifier = Number(axis.objectForKey(kCTFontVariationAxisIdentifierKey));
		result.push({
			identifier,
			tag: String.fromCharCode(identifier >>> 24, (identifier >>> 16) & 255, (identifier >>> 8) & 255, identifier & 255),
			name: String(axis.objectForKey(kCTFontVariationAxisNameKey)),
			minimum: Number(axis.objectForKey(kCTFontVariationAxisMinimumValueKey)),
			maximum: Number(axis.objectForKey(kCTFontVariationAxisMaximumValueKey)),
		});
	}
	return result;
}

/**
 * OpenType tags are case-sensitive and matched first. Settings that name no tag fall back
 * to the axis name, and each of those claims at most one axis no other setting claimed.
 */
function matchVariationSettings(settings: FontVariationSettingsType[], axes: VariationAxis[]): Map<VariationAxis, number> {
	const values = new Map<VariationAxis, number>();
	const byName: FontVariationSettingsType[] = [];
	for (const setting of settings) {
		const axis = axes.find((candidate) => candidate.tag === setting.axis);
		if (axis) {
			values.set(axis, setting.value);
		} else {
			byName.push(setting);
		}
	}
	for (const setting of byName) {
		const free = axes.filter((axis) => !values.has(axis));
		const matches = fuzzySearch(
			setting.axis,
			free.map((axis) => axis.name),
		);
		const axis = matches && free.find((candidate) => candidate.name === matches[0]);
		if (axis) {
			values.set(axis, setting.value);
		}
	}
	return values;
}

export class Font extends FontBase {
	static default = new Font(undefined, undefined);

	constructor(family: string, size: number, style?: FontStyleType, weight?: FontWeightType, scale?: number, variationSettings?: Array<FontVariationSettingsType>) {
		super(family, size, style, weight, scale, variationSettings);
	}

	public withFontFamily(family: string): Font {
		return new Font(family, this.fontSize, this.fontStyle, this.fontWeight, this.fontScale, this.fontVariationSettings);
	}

	public withFontStyle(style: FontStyleType): Font {
		return new Font(this.fontFamily, this.fontSize, style, this.fontWeight, this.fontScale, this.fontVariationSettings);
	}

	public withFontWeight(weight: FontWeightType): Font {
		return new Font(this.fontFamily, this.fontSize, this.fontStyle, weight, this.fontScale, this.fontVariationSettings);
	}

	public withFontSize(size: number): Font {
		return new Font(this.fontFamily, size, this.fontStyle, this.fontWeight, this.fontScale, this.fontVariationSettings);
	}

	public withFontScale(scale: number): Font {
		return new Font(this.fontFamily, this.fontSize, this.fontStyle, this.fontWeight, scale, this.fontVariationSettings);
	}

	public withFontVariationSettings(variationSettings: Array<FontVariationSettingsType> | null): Font {
		return new Font(this.fontFamily, this.fontSize, this.fontStyle, this.fontWeight, this.fontScale, variationSettings);
	}

	getUIFont(defaultFont: UIFont): UIFont {
		return getUIFontCached({
			fontFamily: parseFontFamily(this.fontFamily),
			// Apply a11y scale and calculate proper font size (avoid applying multiplier to native point size as it's messing calculations)
			fontSize: this.fontSize ? this.fontSize * this.fontScale : defaultFont.pointSize,
			fontWeight: getNativeFontWeight(this.fontWeight),
			cssFontWeight: getNumericFontWeight(this.fontWeight),
			fontVariationSettings: this.fontVariationSettings,
			isBold: this.isBold,
			isItalic: this.isItalic,
		});
	}

	getAndroidTypeface(): any {
		return undefined;
	}
}

function getNativeFontWeight(fontWeight: FontWeightType): number {
	const value = typeof fontWeight === 'number' ? fontWeight + '' : fontWeight;

	switch (value) {
		case FontWeight.THIN:
			return UIFontWeightUltraLight;
		case FontWeight.EXTRA_LIGHT:
			return UIFontWeightThin;
		case FontWeight.LIGHT:
			return UIFontWeightLight;
		case FontWeight.NORMAL:
		case '400':
		case undefined:
		case null:
			return UIFontWeightRegular;
		case FontWeight.MEDIUM:
			return UIFontWeightMedium;
		case FontWeight.SEMI_BOLD:
			return UIFontWeightSemibold;
		case FontWeight.BOLD:
		case '700':
			return UIFontWeightBold;
		case FontWeight.EXTRA_BOLD:
			return UIFontWeightHeavy;
		case FontWeight.BLACK:
			return UIFontWeightBlack;
		default:
			console.log(`Invalid font weight: "${fontWeight}"`);
	}
}

export namespace ios {
	export function registerFont(fontFile: string) {
		let filePath = path.join(knownFolders.currentApp().path, FONTS_BASE_PATH, fontFile);
		if (!File.exists(filePath)) {
			filePath = path.join(knownFolders.currentApp().path, fontFile);
		}
		if (!File.exists(filePath)) {
			throw new Error('Could not load font from: ' + fontFile);
		}

		const error = new interop.Reference<NSError>();
		if (!CTFontManagerRegisterFontsForURL(NSURL.fileURLWithPath(filePath), CTFontManagerScope.kCTFontManagerScopeProcess, error)) {
			const code = error.value?.code;
			if (code === CTFontManagerError.kCTFontManagerErrorUnrecognizedFormat || code === CTFontManagerError.kCTFontManagerErrorInvalidFontData) {
				throw new Error('Could not load font from: ' + fontFile);
			}
			if (Trace.isEnabled()) {
				Trace.write('Error occur while registering font: ' + CFErrorCopyDescription(<NSError>error.value), Trace.categories.Error, Trace.messageType.error);
			}
		}
	}
}

function registerFontsInFolder(fontsFolderPath) {
	const fontsFolder = Folder.fromPath(fontsFolderPath);

	fontsFolder.eachEntity((fileEntity: FileSystemEntity) => {
		if (Folder.exists(path.join(fontsFolderPath, fileEntity.name))) {
			return true;
		}

		if (fileEntity instanceof File && (fileEntity.extension === 'ttf' || fileEntity.extension === 'otf')) {
			ios.registerFont(fileEntity.name);
		}

		return true;
	});
}

function registerCustomFonts() {
	const appDir = knownFolders.currentApp().path;
	const fontsDir = path.join(appDir, FONTS_BASE_PATH);
	if (Folder.exists(fontsDir)) {
		registerFontsInFolder(fontsDir);
	}
}
registerCustomFonts();

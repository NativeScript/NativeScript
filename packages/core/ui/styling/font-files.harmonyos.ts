import { host } from 'ns:arkts';
import { systemModule } from '../../utils/arkts.harmonyos';
import { File, Folder, knownFolders, path } from '../../file-system';

export interface FontFile {
	/** Name it is registered with: the file's, without extension. */
	name: string;
	path: string;
	families: string[];
	weight: number;
	italic: boolean;
}

const LEGACY_FAMILY = 1;
const TYPOGRAPHIC_FAMILY = 16;
const GLOBAL_COLLECTION_API = 14;

const tableTag = (tag: string) => [...tag].reduce((value, c) => value * 256 + c.charCodeAt(0), 0);

function readFont(name: string, file: string): FontFile {
	const font: FontFile = { name, path: file, families: [], weight: 400, italic: false };
	const data = new DataView(File.fromPath(file).readSync());
	const u16 = (at: number) => data.getUint16(at);
	const u32 = (at: number) => data.getUint32(at);
	const start = u32(0) === tableTag('ttcf') ? u32(12) : 0;
	const tables = new Map<number, number>();
	for (let i = 0; i < u16(start + 4); i++) {
		const record = start + 12 + i * 16;
		tables.set(u32(record), u32(record + 8));
	}
	const os2 = tables.get(tableTag('OS/2'));
	if (os2 !== undefined) {
		font.weight = u16(os2 + 4);
		font.italic = !!(u16(os2 + 62) & 1);
	}
	const names = tables.get(tableTag('name'));
	if (names !== undefined) {
		const strings = names + u16(names + 4);
		for (let i = 0; i < u16(names + 2); i++) {
			const record = names + 6 + i * 12;
			const id = u16(record + 6);
			if (id !== LEGACY_FAMILY && id !== TYPOGRAPHIC_FAMILY) {
				continue;
			}
			const wide = u16(record) !== 1;
			const at = strings + u16(record + 10);
			let family = '';
			for (let n = 0; n < u16(record + 8); n += wide ? 2 : 1) {
				family += String.fromCharCode(wide ? u16(at + n) : data.getUint8(at + n));
			}
			family = family.toLowerCase();
			if (!font.families.includes(family)) {
				font.families.push(family);
			}
		}
	}
	return font;
}

let files: FontFile[];

function fontFiles(): FontFile[] {
	if (!files) {
		files = [];
		const folder = path.join(knownFolders.currentApp().path, 'fonts');
		for (const entry of Folder.exists(folder) ? Folder.fromPath(folder).getEntitiesSync() : []) {
			if (/\.(ttf|otf|ttc)$/i.test(entry.name)) {
				try {
					files.push(readFont(entry.name.replace(/\.\w+$/, ''), entry.path));
				} catch (error) {
					console.error(`Invalid font ${entry.path}: ${error}`);
				}
			}
		}
	}
	return files;
}

/** Goes up with every font added. */
export let fontsVersion = 0;

/** A font loaded while the app runs, for a CSS family. */
export function addFontFile(family: string, file: string, weight: number, italic: boolean): void {
	const name = `${family} ${weight}${italic ? ' italic' : ''}`;
	if (!fontFiles().some((font) => font.name === name)) {
		fontFiles().push({ name, path: file, families: [family.toLowerCase()], weight, italic });
		fontsVersion++;
	}
}

export function findFont(family: string, weight: number, italic: boolean): FontFile | null {
	const key = family.toLowerCase();
	const named = fontFiles().find((font) => font.name.toLowerCase() === key);
	if (named) {
		return named;
	}
	const distance = (font: FontFile) => Math.abs(font.weight - weight) + (font.italic === italic ? 0 : 1000);
	return fontFiles()
		.filter((font) => font.families.includes(key))
		.reduce((best, font) => (!best || distance(font) < distance(best) ? font : best), null);
}

const registered = new Set<string>();

/** ArkUI keeps the first font registered with a name, so every file has its own. */
export function registerFont(font: FontFile): string {
	if (!registered.has(font.name)) {
		if (systemModule('@ohos.deviceInfo').sdkApiVersion >= GLOBAL_COLLECTION_API) {
			OH_Drawing_RegisterFont(OH_Drawing_GetFontCollectionGlobalInstance(), font.name, font.path);
		} else {
			// takes a moment, and text laid out before then keeps its font
			const fonts = host.uiContext?.getFont() ?? systemModule('@ohos.font');
			fonts.registerFont({ familyName: font.name, familySrc: `file://${font.path}` });
		}
		registered.add(font.name);
	}
	return font.name;
}

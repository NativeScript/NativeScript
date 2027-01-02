import { host } from 'ns:arkts';
import { systemModule } from '../../utils/arkts.harmonyos';
import type { FontFile } from './font-files-common';

export * from './font-files-common';

const GLOBAL_COLLECTION_API = 14;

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

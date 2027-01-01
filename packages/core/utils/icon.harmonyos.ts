import type { Color } from '../color';
import type { Font } from '../ui/styling/font';
import { ImageSource } from '../image-source';
import { isFontIconURI } from './common';
import { imageUrl } from './image-url.harmonyos';
import { createNode, createWidget, destroyWidget, type Widget } from './arkui.harmonyos';

/** An image node showing a url, a resource or a font icon. */
export interface Icon {
	widget: Widget;
	setSource(source: string, font: Font, color: Color): void;
	dispose(): void;
}

export function createIcon(): Icon {
	const widget = createWidget(createNode(ArkUI_NodeType.IMAGE), NSLayoutKind.NONE);
	ns_widget_set_int(widget, ArkUI_NodeAttributeType.IMAGE_OBJECT_FIT, ArkUI_ObjectFit.CONTAIN);
	let drawable: any = null;
	return {
		widget,
		setSource(source, font, color) {
			const previous = drawable;
			drawable = null;
			if (isFontIconURI(source)) {
				const image = ImageSource.fromFontIconCodeSync(source.split('//')[1], font, color);
				drawable = image && OH_ArkUI_DrawableDescriptor_CreateFromPixelMap(image.harmonyos);
				ns_widget_set_object(widget, ArkUI_NodeAttributeType.IMAGE_SRC, drawable);
			} else {
				ns_widget_set_string(widget, ArkUI_NodeAttributeType.IMAGE_SRC, source ? imageUrl(source) : '');
			}
			if (previous) {
				OH_ArkUI_DrawableDescriptor_Dispose(previous);
			}
		},
		dispose() {
			destroyWidget(widget);
			if (drawable) {
				OH_ArkUI_DrawableDescriptor_Dispose(drawable);
				drawable = null;
			}
		},
	};
}

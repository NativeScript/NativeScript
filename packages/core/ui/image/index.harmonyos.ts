import { ImageBase, stretchProperty, imageSourceProperty, srcProperty, tintColorProperty } from './image-common';
import { ImageSource } from '../../image-source';
import { ImageAsset } from '../../image-asset';
import { Color } from '../../color';
import { layout } from '../../utils';
import { createNode, setValues } from '../../utils/arkui.harmonyos';

export * from './image-common';

const fits: Record<string, ArkUI_ObjectFit> = {
	none: ArkUI_ObjectFit.NONE,
	aspectFill: ArkUI_ObjectFit.COVER,
	aspectFit: ArkUI_ObjectFit.CONTAIN,
	fill: ArkUI_ObjectFit.FILL,
};

const stretches: Record<string, NSStretch> = {
	none: NSStretch.NONE,
	aspectFill: NSStretch.ASPECT_FILL,
	aspectFit: NSStretch.ASPECT_FIT,
	fill: NSStretch.FILL,
};

export class Image extends ImageBase {
	private _drawable: any = null;

	public createNativeView() {
		return createNode(ArkUI_NodeType.IMAGE);
	}

	public initNativeView(): void {
		super.initNativeView();
		// without it an image shows a frame late
		ns_widget_set_int(this._widget, ArkUI_NodeAttributeType.IMAGE_SYNC_LOAD, 1);
		this._setStretch(this.stretch);
	}

	public disposeImageSource() {
		this.imageSource = null;
	}

	public disposeNativeView(): void {
		this._showImage(null);
		this.disposeImageSource();
		super.disposeNativeView();
	}

	/** Shows an OH_PixelmapNative. */
	public _setNativeImage(pixelmap: any) {
		this._showImage(pixelmap);
	}

	private _showImage(pixelmap: any): void {
		if (!this._widget) {
			return;
		}
		const previous = this._drawable;
		this._drawable = pixelmap ? OH_ArkUI_DrawableDescriptor_CreateFromPixelMap(pixelmap) : null;
		if (this._drawable) {
			ns_widget_set_object(this._widget, ArkUI_NodeAttributeType.IMAGE_SRC, this._drawable);
		} else {
			ns_widget_reset(this._widget, ArkUI_NodeAttributeType.IMAGE_SRC);
		}
		if (previous) {
			OH_ArkUI_DrawableDescriptor_Dispose(previous);
		}
		const { width = 0, height = 0 } = (pixelmap && this.imageSource) || {};
		ns_widget_set_param(this._widget, NSParam.NATURAL_WIDTH, layout.toDevicePixels(width || 0));
		ns_widget_set_param(this._widget, NSParam.NATURAL_HEIGHT, layout.toDevicePixels(height || 0));
	}

	private _setStretch(value: string): void {
		ns_widget_set_int(this._widget, ArkUI_NodeAttributeType.IMAGE_OBJECT_FIT, fits[value] ?? ArkUI_ObjectFit.CONTAIN);
		ns_widget_set_param(this._widget, NSParam.STRETCH, stretches[value] ?? NSStretch.ASPECT_FIT);
	}

	[stretchProperty.setNative](value: 'none' | 'aspectFill' | 'aspectFit' | 'fill') {
		this._setStretch(value);
	}

	[imageSourceProperty.setNative](value: ImageSource) {
		this._setNativeImage(value?.harmonyos ?? null);
	}

	[srcProperty.setNative](value: string | ImageSource | ImageAsset) {
		this._createImageSourceFromSrc(value);
	}

	[tintColorProperty.setNative](value: Color) {
		if (value instanceof Color) {
			// the image's alpha with the tint's colour
			const { r, g, b, a } = value;
			const matrix = [0, 0, 0, 0, r / 255, 0, 0, 0, 0, g / 255, 0, 0, 0, 0, b / 255, 0, 0, 0, a / 255, 0];
			setValues(this._widget, ArkUI_NodeAttributeType.IMAGE_COLOR_FILTER, matrix);
		} else {
			ns_widget_reset(this._widget, ArkUI_NodeAttributeType.IMAGE_COLOR_FILTER);
		}
	}
}

Image.prototype._layoutKind = NSLayoutKind.IMAGE;

import { ImageAssetBase } from './image-asset-common';

export * from './image-asset-common';

export class ImageAsset extends ImageAssetBase {
	private _harmonyos: any;

	/** @param asset a path, a `file://media` URI of the gallery, or an OH_PixelmapNative pointer */
	constructor(asset: string | any) {
		super();
		this._harmonyos = asset;
	}

	get harmonyos(): any {
		return this._harmonyos;
	}

	set harmonyos(value: any) {
		this._harmonyos = value;
	}

	public getImageAsync(callback: (image: any, error: any) => void) {
		const image = this._harmonyos ?? this.nativeImage;
		if (image) {
			callback(image, null);
		} else {
			callback(null, new Error('ImageAsset: no image data'));
		}
	}
}

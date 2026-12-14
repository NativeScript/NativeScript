import { ImageAssetBase, getRequestedImageSize } from './image-asset-common';
import { resolveFilePath } from '../utils';
import { Screen } from '../platform/screen';
import { getNativeApp } from '../application/helpers-common';
export * from './image-asset-common';

export class ImageAsset extends ImageAssetBase {
	private _android: string; //file name of the image

	constructor(asset: string) {
		super();
		const fileName = typeof asset === 'string' ? asset.trim() : '';
		this.android = resolveFilePath(fileName) ?? fileName;
	}

	// @ts-ignore
	get android(): string {
		return this._android;
	}

	set android(value: string) {
		this._android = value;
	}

	public getImageAsync(callback: (image, error) => void) {
		org.nativescript.widgets.Utils.loadImageAsync(
			getNativeApp<android.app.Application>().getApplicationContext(),
			this.android,
			JSON.stringify(this.options || {}),
			Screen.mainScreen.widthPixels,
			Screen.mainScreen.heightPixels,
			new org.nativescript.widgets.Utils.AsyncImageCallback({
				onSuccess(bitmap) {
					callback(bitmap, null);
				},
				onError(ex) {
					callback(null, ex);
				},
			}),
		);
	}
}

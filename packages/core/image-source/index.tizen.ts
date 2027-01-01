import { ImageSource as ImageSourceDefinition } from '.';
import { ImageAsset } from '../image-asset';
import { Font } from '../ui/styling/font';
import { Color } from '../color';
import { path as fsPath, knownFolders, File } from '../file-system';
import { isFileOrResourcePath, RESOURCE_PREFIX } from '../utils';

export { isFileOrResourcePath };

const unsupported = (what: string) => new Error(`${what} is not available on Tizen yet.`);

function resourcePath(name: string): string | null {
	const folder = fsPath.join(knownFolders.currentApp().path, 'App_Resources', 'Tizen', 'images');
	return ['', '.png', '.jpg', '.svg'].map((extension) => fsPath.join(folder, name + extension)).find((path) => File.exists(path)) ?? null;
}

let written = 0;

function pathOfBytes(data: any): string {
	const path = fsPath.join(knownFolders.temp().path, `image-${Date.now()}-${written++}`);
	File.fromPath(path).writeSync(data instanceof ArrayBuffer || ArrayBuffer.isView(data) ? data : new Uint8Array(data));
	return path;
}

/** The path of an image file: NUI decodes it when it's shown. */
export class ImageSource implements ImageSourceDefinition {
	public android: any;
	public ios: any;
	public linux: any;
	public windows: any;
	public harmonyos: any;
	public tizen: string | null;
	private _size: { width: number; height: number } | null = null;

	constructor(nativeSource?: any) {
		this.setNativeSource(nativeSource ?? null);
	}

	private get size(): { width: number; height: number } {
		if (!this._size) {
			const size = this.tizen && (Tizen.NUI.ImageLoader ?? Tizen.NUI.ImageLoading).GetOriginalImageSize(this.tizen, true);
			this._size = size ? { width: size.Width, height: size.Height } : { width: NaN, height: NaN };
		}
		return this._size;
	}

	get height(): number {
		return this.size.height;
	}

	get width(): number {
		return this.size.width;
	}

	get rotationAngle(): number {
		return 0;
	}

	set rotationAngle(_value: number) {}

	static fromAsset(asset: ImageAsset): Promise<ImageSource> {
		return new Promise((resolve, reject) => asset.getImageAsync((image, error) => (image ? resolve(new ImageSource(image)) : reject(error))));
	}

	static async fromUrl(url: string): Promise<ImageSource> {
		const response = await fetch(url);
		return ImageSource.fromDataSync(await response.arrayBuffer());
	}

	static fromResourceSync(name: string): ImageSource {
		const path = resourcePath(name);
		return path ? new ImageSource(path) : null;
	}

	static fromResource(name: string): Promise<ImageSource> {
		return Promise.resolve(ImageSource.fromResourceSync(name));
	}

	static fromFileSync(path: string): ImageSource {
		const full = path.startsWith('~/') ? fsPath.join(knownFolders.currentApp().path, path.slice(2)) : path;
		return File.exists(full) ? new ImageSource(full) : null;
	}

	static fromFile(path: string): Promise<ImageSource> {
		return Promise.resolve(ImageSource.fromFileSync(path));
	}

	static fromFileOrResourceSync(path: string): ImageSource {
		if (!isFileOrResourcePath(path)) {
			throw new Error(`${path} is not a valid file or resource.`);
		}
		return path.startsWith(RESOURCE_PREFIX) ? ImageSource.fromResourceSync(path.slice(RESOURCE_PREFIX.length)) : ImageSource.fromFileSync(path);
	}

	static fromDataSync(data: any): ImageSource {
		return data ? new ImageSource(pathOfBytes(data)) : null;
	}

	static fromData(data: any): Promise<ImageSource> {
		return Promise.resolve(ImageSource.fromDataSync(data));
	}

	static fromBase64Sync(source: string): ImageSource {
		const binary = atob(source.replace(/^data:[^,]*,/, ''));
		return ImageSource.fromDataSync(Uint8Array.from(binary, (c) => c.charCodeAt(0)));
	}

	static fromBase64(source: string): Promise<ImageSource> {
		return Promise.resolve(ImageSource.fromBase64Sync(source));
	}

	static fromFontIconCodeSync(_source: string, _font: Font, _color: Color): ImageSource {
		throw unsupported('An image from a font icon');
	}

	static iosSymbolScaleFor(_scale: any) {
		return 0;
	}

	static fromSystemImageSync(_name: string, _instance?: any): ImageSource {
		return null;
	}

	static fromSystemImage(_name: string, _instance?: any): Promise<ImageSource> {
		return Promise.resolve(null);
	}

	fromAsset(asset: ImageAsset): Promise<ImageSource> {
		return ImageSource.fromAsset(asset).then((source) => {
			this.setNativeSource(source.tizen);
			return this;
		});
	}

	private _replace(source: ImageSource | null): boolean {
		this.setNativeSource(source?.tizen ?? null);
		return !!source;
	}

	loadFromResource(name: string): boolean {
		return this._replace(ImageSource.fromResourceSync(name));
	}

	fromResource(name: string): Promise<boolean> {
		return Promise.resolve(this.loadFromResource(name));
	}

	loadFromFile(path: string): boolean {
		return this._replace(ImageSource.fromFileSync(path));
	}

	fromFile(path: string): Promise<boolean> {
		return Promise.resolve(this.loadFromFile(path));
	}

	loadFromData(data: any): boolean {
		return this._replace(ImageSource.fromDataSync(data));
	}

	fromData(data: any): Promise<boolean> {
		return Promise.resolve(this.loadFromData(data));
	}

	loadFromBase64(source: string): boolean {
		return this._replace(ImageSource.fromBase64Sync(source));
	}

	fromBase64(source: string): Promise<boolean> {
		return Promise.resolve(this.loadFromBase64(source));
	}

	loadFromFontIconCode(source: string, font: Font, color: Color): boolean {
		return this._replace(ImageSource.fromFontIconCodeSync(source, font, color));
	}

	setNativeSource(source: any): void {
		this.tizen = source;
		this._size = null;
	}

	getNativeSource(): any {
		return this.tizen;
	}

	saveToFile(path: string, _format: 'png' | 'jpeg' | 'jpg', _quality?: number): boolean {
		if (!this.tizen) {
			return false;
		}
		File.fromPath(path).writeSync(File.fromPath(this.tizen).readSync());
		return true;
	}

	saveToFileAsync(path: string, format: 'png' | 'jpeg' | 'jpg', quality?: number): Promise<boolean> {
		return Promise.resolve(this.saveToFile(path, format, quality));
	}

	toBase64String(_format: 'png' | 'jpeg' | 'jpg', _quality?: number): string {
		throw unsupported('toBase64String');
	}

	toBase64StringAsync(format: 'png' | 'jpeg' | 'jpg', quality?: number): Promise<string> {
		return new Promise((resolve) => resolve(this.toBase64String(format, quality)));
	}

	resize(_maxSize: number, _options?: any): any {
		throw unsupported('resize');
	}

	resizeAsync(maxSize: number, options?: any): Promise<any> {
		return new Promise((resolve) => resolve(this.resize(maxSize, options)));
	}
}

export const fromAsset = ImageSource.fromAsset;
export const fromResource = ImageSource.fromResourceSync;
export const fromFile = ImageSource.fromFileSync;
export const fromData = ImageSource.fromDataSync;
export const fromFontIconCode = ImageSource.fromFontIconCodeSync;
export const fromBase64 = ImageSource.fromBase64Sync;
export const fromUrl = ImageSource.fromUrl;
export const fromFileOrResource = ImageSource.fromFileOrResourceSync;

export function fromNativeSource(nativeSource: any): ImageSource {
	return new ImageSource(nativeSource);
}

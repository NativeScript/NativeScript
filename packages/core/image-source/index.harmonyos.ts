import { ImageSource as ImageSourceDefinition } from '.';
import { ImageAsset } from '../image-asset';
import type { ImageBase } from '../ui/image/image-common';
import { Font } from '../ui/styling/font';
import type { Font as HarmonyOSFont } from '../ui/styling/font.harmonyos';
import { Color } from '../color';
import { File, path as fsPath, knownFolders } from '../file-system';
import { isFileOrResourcePath, layout, RESOURCE_PREFIX } from '../utils';
import { fromBase64 as decodeBase64, toBase64 } from '../utils/base64.harmonyos';
import { resourceBytes } from '../utils/image-url.harmonyos';
import { getScaledDimensions } from './image-source-common';
import { withHandle } from 'ns:arkts';
import { systemModule } from '../utils/arkts.harmonyos';

export { isFileOrResourcePath };

let imageModule: any;

function images(): any {
	return (imageModule ??= systemModule('@ohos.multimedia.image'));
}

function buffer(data: any): ArrayBuffer {
	if (data instanceof ArrayBuffer) return data;
	if (ArrayBuffer.isView(data)) return data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength) as ArrayBuffer;
	return null;
}

const own = (pixelmap: any) => (pixelmap ? (interop.adopt as any)(pixelmap, OH_PixelmapNative_Release) : null);

function out(create: (result: any) => number): any {
	const result = new interop.Reference(interop.types.pointer, null) as any;
	return create(result) === 0 ? result.value : null;
}

function nativePixelMap(pixelMap: any): any {
	try {
		return own(out((result) => withHandle(pixelMap, (env, value) => OH_PixelmapNative_ConvertPixelmapNativeFromNapi(env as any, value as any, result))));
	} finally {
		pixelMap.release();
	}
}

/** `source`: encoded bytes or a path. */
function decodeSync(source: ArrayBuffer | string): any {
	if (!source) {
		return null;
	}
	const decoder = images().createImageSource(source);
	try {
		return decoder ? nativePixelMap(decoder.createPixelMapSync({ editable: true })) : null;
	} catch {
		return null;
	} finally {
		decoder?.release();
	}
}

async function decode(source: ArrayBuffer | string): Promise<any> {
	const decoder = source && images().createImageSource(source);
	if (!decoder) {
		return null;
	}
	try {
		return nativePixelMap(await decoder.createPixelMap({ editable: true }));
	} catch {
		return null;
	} finally {
		decoder.release();
	}
}

const wrap = (pixelmap: any) => (pixelmap ? new ImageSource(pixelmap) : null);

function fileSource(path: string): string | ArrayBuffer {
	if (path.startsWith('~/')) {
		path = fsPath.join(knownFolders.currentApp().path, path.slice(2));
	}
	const appBundle = (globalThis as any).__nsBundle;
	if (appBundle?.mounted && appBundle.contains(path)) {
		return appBundle.realpath(path) || (appBundle.exists(path) ? appBundle.read(path) : null);
	}
	return path;
}

const base64Source = (source: string) => buffer(decodeBase64(source.replace(/^data:image\/[a-z+]+;base64,/, '')));

function imageInfo(pixelmap: any): { width: number; height: number } {
	const info = out(OH_PixelmapImageInfo_Create);
	const value = new interop.Reference(interop.types.uint32 as any, 0) as any;
	OH_PixelmapNative_GetImageInfo(pixelmap, info);
	OH_PixelmapImageInfo_GetWidth(info, value);
	const width = value.value;
	OH_PixelmapImageInfo_GetHeight(info, value);
	const height = value.value;
	OH_PixelmapImageInfo_Release(info);
	return { width, height };
}

function createPixelmap(width: number, height: number, pixels: ArrayBuffer): any {
	const options = out(OH_PixelmapInitializationOptions_Create);
	OH_PixelmapInitializationOptions_SetWidth(options, width);
	OH_PixelmapInitializationOptions_SetHeight(options, height);
	OH_PixelmapInitializationOptions_SetPixelFormat(options, PIXEL_FORMAT.RGBA_8888);
	OH_PixelmapInitializationOptions_SetSrcPixelFormat(options, PIXEL_FORMAT.RGBA_8888);
	OH_PixelmapInitializationOptions_SetAlphaType(options, PIXELMAP_ALPHA_TYPE.PREMULTIPLIED);
	const pixelmap = own(out((result) => OH_PixelmapNative_CreatePixelmap(pixels as any, pixels.byteLength, options, result)));
	OH_PixelmapInitializationOptions_Release(options);
	return pixelmap;
}

function drawText(text: string, font: HarmonyOSFont, color: Color): any {
	const collection = OH_Drawing_CreateSharedFontCollection();
	const typographyStyle = OH_Drawing_CreateTypographyStyle();
	const style = OH_Drawing_CreateTextStyle();
	OH_Drawing_SetTextStyleColor(style, color?.harmonyos ?? 0xff000000);
	OH_Drawing_SetTextStyleFontSize(style, font?.harmonyosSize || layout.toDevicePixels(16));
	for (const file of font?.files ?? []) {
		OH_Drawing_RegisterFont(collection, file.name, file.path);
	}
	const families = (font?.harmonyosFamily || '')
		.split(',')
		.filter((family) => family)
		.map((family) => interop.cstring(family));
	if (families.length) {
		const list = new BigUint64Array(families.map((family) => family.toBigInt()));
		OH_Drawing_SetTextStyleFontFamilies(style, families.length, list as any);
	}
	const handler = OH_Drawing_CreateTypographyHandler(typographyStyle, collection);
	OH_Drawing_TypographyHandlerPushTextStyle(handler, style);
	OH_Drawing_TypographyHandlerAddText(handler, text);
	const typography = OH_Drawing_CreateTypography(handler);
	OH_Drawing_TypographyLayout(typography, 1e5);
	const width = Math.ceil(OH_Drawing_TypographyGetMaxIntrinsicWidth(typography));
	const height = Math.ceil(OH_Drawing_TypographyGetHeight(typography));
	let pixelmap = null;
	if (width > 0 && height > 0) {
		const pixels = new ArrayBuffer(width * height * 4);
		const info = new OH_Drawing_Image_Info({ width, height, colorType: OH_Drawing_ColorFormat.RGBA_8888, alphaType: OH_Drawing_AlphaFormat.PREMUL });
		const bitmap = OH_Drawing_BitmapCreateFromPixels(info as any, pixels as any, width * 4);
		const canvas = OH_Drawing_CanvasCreate();
		OH_Drawing_CanvasBind(canvas, bitmap);
		OH_Drawing_TypographyPaint(typography, canvas, 0, 0);
		OH_Drawing_CanvasDestroy(canvas);
		OH_Drawing_BitmapDestroy(bitmap);
		pixelmap = createPixelmap(width, height, pixels);
	}
	OH_Drawing_DestroyTypography(typography);
	OH_Drawing_DestroyTypographyHandler(handler);
	OH_Drawing_DestroyTextStyle(style);
	OH_Drawing_DestroyTypographyStyle(typographyStyle);
	OH_Drawing_DestroyFontCollection(collection);
	return pixelmap;
}

export class ImageSource implements ImageSourceDefinition {
	public android: any;
	public ios: any;
	public windows: any;
	public linux: any;
	public tizen: any;
	private _harmonyos: any = null;
	private _size: { width: number; height: number } | null = null;

	/** The OH_PixelmapNative. */
	get harmonyos(): any {
		return this._harmonyos;
	}

	private get _info() {
		return this._harmonyos ? (this._size ??= imageInfo(this._harmonyos)) : null;
	}

	get height(): number {
		return this._info?.height ?? NaN;
	}

	get width(): number {
		return this._info?.width ?? NaN;
	}

	get rotationAngle(): number {
		return 0;
	}

	set rotationAngle(_value: number) {}

	constructor(nativeSource?: any) {
		if (nativeSource) {
			this.setNativeSource(nativeSource);
		}
	}

	static fromAsset(asset: ImageAsset): Promise<ImageSource> {
		return new Promise((resolve, reject) => {
			asset.getImageAsync((image, err) => (image ? resolve(new ImageSource(image)) : reject(err)));
		});
	}

	static fromUrl(url: string): Promise<ImageSource> {
		return fetch(url)
			.then((response) => response.arrayBuffer())
			.then((data) => ImageSource.fromDataSync(data));
	}

	static iosSystemScaleFor(_scale: any) {
		return 0;
	}

	static fromSystemImageSync(_name: string, _instance?: ImageBase): ImageSource {
		return null;
	}

	static fromSystemImage(name: string, instance?: ImageBase): Promise<ImageSource> {
		return Promise.resolve(ImageSource.fromSystemImageSync(name, instance));
	}

	static fromResourceSync(name: string): ImageSource {
		return wrap(decodeSync(buffer(resourceBytes(name))));
	}

	static fromResource(name: string): Promise<ImageSource> {
		return decode(buffer(resourceBytes(name))).then(wrap);
	}

	static fromFileSync(path: string): ImageSource {
		return wrap(decodeSync(fileSource(path)));
	}

	static fromFile(path: string): Promise<ImageSource> {
		return decode(fileSource(path)).then(wrap);
	}

	static fromFileOrResourceSync(path: string): ImageSource {
		if (!isFileOrResourcePath(path)) {
			throw new Error('Path "' + path + '" is not a valid file or resource.');
		}
		return path.startsWith(RESOURCE_PREFIX) ? ImageSource.fromResourceSync(path.slice(RESOURCE_PREFIX.length)) : ImageSource.fromFileSync(path);
	}

	static fromDataSync(data: any): ImageSource {
		return wrap(decodeSync(buffer(data)));
	}

	static fromData(data: any): Promise<ImageSource> {
		return decode(buffer(data)).then(wrap);
	}

	static fromBase64Sync(source: string): ImageSource {
		return wrap(decodeSync(base64Source(source)));
	}

	static fromBase64(source: string): Promise<ImageSource> {
		return decode(base64Source(source)).then(wrap);
	}

	static fromFontIconCodeSync(source: string, font: Font, color: Color): ImageSource {
		return wrap(drawText(source, font as HarmonyOSFont, color));
	}

	public fromAsset(asset: ImageAsset): any {
		return ImageSource.fromAsset(asset);
	}

	public loadFromResource(name: string): boolean {
		return this._replace(ImageSource.fromResourceSync(name));
	}

	public fromResource(name: string): Promise<boolean> {
		return ImageSource.fromResource(name).then((source) => this._replace(source));
	}

	public loadFromFile(path: string): boolean {
		return this._replace(ImageSource.fromFileSync(path));
	}

	public fromFile(path: string): Promise<boolean> {
		return ImageSource.fromFile(path).then((source) => this._replace(source));
	}

	public loadFromData(data: any): boolean {
		return this._replace(ImageSource.fromDataSync(data));
	}

	public fromData(data: any): Promise<boolean> {
		return ImageSource.fromData(data).then((source) => this._replace(source));
	}

	public loadFromBase64(source: string): boolean {
		return this._replace(ImageSource.fromBase64Sync(source));
	}

	public fromBase64(source: string): Promise<boolean> {
		return ImageSource.fromBase64(source).then((image) => this._replace(image));
	}

	public loadFromFontIconCode(source: string, font: Font, color: Color): boolean {
		return this._replace(ImageSource.fromFontIconCodeSync(source, font, color));
	}

	private _replace(source: ImageSource | null): boolean {
		this.setNativeSource(source?.harmonyos ?? null);
		return !!source;
	}

	public setNativeSource(source: any): void {
		this._harmonyos = source;
		this._size = null;
	}

	public getNativeSource(): any {
		return this._harmonyos;
	}

	public saveToFile(path: string, format: 'png' | 'jpeg' | 'jpg', quality?: number): boolean {
		const bytes = this._encode(format, quality);
		if (!bytes) {
			return false;
		}
		File.fromPath(path).writeSync(bytes);
		return true;
	}

	public saveToFileAsync(path: string, format: 'png' | 'jpeg' | 'jpg', quality?: number): Promise<boolean> {
		return Promise.resolve(this.saveToFile(path, format, quality));
	}

	public toBase64String(format: 'png' | 'jpeg' | 'jpg', quality?: number): string {
		const bytes = this._encode(format, quality);
		return bytes && toBase64(bytes);
	}

	public toBase64StringAsync(format: 'png' | 'jpeg' | 'jpg', quality?: number): Promise<string> {
		return Promise.resolve(this.toBase64String(format, quality));
	}

	/** `quality`: 0 to 100 */
	private _encode(format: 'png' | 'jpeg' | 'jpg', quality = 100): Uint8Array {
		if (!this._harmonyos) {
			return null;
		}
		const type = new TextEncoder().encode(format === 'png' ? 'image/png' : 'image/jpeg');
		const options = out(OH_PackingOptions_Create);
		const packer = out(OH_ImagePackerNative_Create);
		OH_PackingOptions_SetMimeType(options, new Image_MimeType({ data: interop.handleof(type), size: type.length }) as any);
		OH_PackingOptions_SetQuality(options, Math.round(quality));
		const data = new Uint8Array(this.width * this.height * 4 + 4096);
		const size = new interop.Reference(interop.types.uint64 as any, data.length) as any;
		const error = OH_ImagePackerNative_PackToDataFromPixelmap(packer, options, this._harmonyos, data as any, size);
		OH_ImagePackerNative_Release(packer);
		OH_PackingOptions_Release(options);
		return error === 0 ? data.subarray(0, Number(size.value)) : null;
	}

	public resize(maxSize: number, _options?: any): any {
		if (!this._harmonyos) {
			return null;
		}
		const { width, height } = this;
		const size = getScaledDimensions(width, height, maxSize);
		const pixels = new ArrayBuffer(width * height * 4);
		const length = new interop.Reference(interop.types.uint64 as any, pixels.byteLength) as any;
		if (OH_PixelmapNative_ReadPixels(this._harmonyos, pixels as any, length) !== 0) {
			return null;
		}
		const copy = createPixelmap(width, height, pixels);
		if (copy) {
			OH_PixelmapNative_ScaleWithAntiAliasing(copy, size.width / width, size.height / height, OH_PixelmapNative_AntiAliasingLevel.HIGH);
		}
		return wrap(copy);
	}

	public resizeAsync(maxSize: number, options?: any): Promise<any> {
		return Promise.resolve(this.resize(maxSize, options));
	}
}

export function fromAsset(asset: ImageAsset): Promise<ImageSource> {
	return ImageSource.fromAsset(asset);
}

export function fromResource(name: string): ImageSource {
	return ImageSource.fromResourceSync(name);
}

export function fromFile(path: string): ImageSource {
	return ImageSource.fromFileSync(path);
}

export function fromData(data: any): ImageSource {
	return ImageSource.fromDataSync(data);
}

export function fromFontIconCode(source: string, font: Font, color: Color): ImageSource {
	return ImageSource.fromFontIconCodeSync(source, font, color);
}

export function fromBase64(source: string): ImageSource {
	return ImageSource.fromBase64Sync(source);
}

export function fromNativeSource(nativeSource: any): ImageSource {
	return new ImageSource(nativeSource);
}

export function fromUrl(url: string): Promise<any> {
	return ImageSource.fromUrl(url);
}

export function fromFileOrResource(path: string): ImageSource {
	return ImageSource.fromFileOrResourceSync(path);
}

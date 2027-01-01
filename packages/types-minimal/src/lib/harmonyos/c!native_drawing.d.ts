
interface NativePixelMap {
}
declare var NativePixelMap: interop.StructType<NativePixelMap>;

/** Struct tag of {@link NativePixelMap}. */
type NativePixelMap_ = NativePixelMap;
declare var NativePixelMap_: typeof NativePixelMap;

declare function OH_Drawing_AddTextStyleDecoration(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null, decoration: number): void;

declare const enum OH_Drawing_AlphaFormat {

	UNKNOWN = 0,

	OPAQUE = 1,

	PREMUL = 2,

	UNPREMUL = 3
}

interface OH_Drawing_Array {
}
declare var OH_Drawing_Array: interop.StructType<OH_Drawing_Array>;

interface OH_Drawing_Bitmap {
}
declare var OH_Drawing_Bitmap: interop.StructType<OH_Drawing_Bitmap>;

declare function OH_Drawing_BitmapBuild(bitmap: interop.Pointer | interop.Reference<OH_Drawing_Bitmap> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Bitmap | null, width: number, height: number, bitmapFormat: interop.Pointer | interop.Reference<OH_Drawing_BitmapFormat> | ArrayBufferLike | ArrayBufferView | OH_Drawing_BitmapFormat | null): void;

declare function OH_Drawing_BitmapCreate(): interop.Pointer | interop.Reference<OH_Drawing_Bitmap> | null;

declare function OH_Drawing_BitmapCreateFromPixels(imageInfo: interop.Pointer | interop.Reference<OH_Drawing_Image_Info> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Image_Info | null, pixels: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, rowBytes: number): interop.Pointer | interop.Reference<OH_Drawing_Bitmap> | null;

declare function OH_Drawing_BitmapDestroy(bitmap: interop.Pointer | interop.Reference<OH_Drawing_Bitmap> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Bitmap | null): void;

interface OH_Drawing_BitmapFormat {
	colorFormat: OH_Drawing_ColorFormat;
	alphaFormat: OH_Drawing_AlphaFormat;
}
declare var OH_Drawing_BitmapFormat: interop.StructType<OH_Drawing_BitmapFormat>;

declare function OH_Drawing_BitmapGetAlphaFormat(bitmap: interop.Pointer | interop.Reference<OH_Drawing_Bitmap> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Bitmap | null): OH_Drawing_AlphaFormat;

declare function OH_Drawing_BitmapGetColorFormat(bitmap: interop.Pointer | interop.Reference<OH_Drawing_Bitmap> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Bitmap | null): OH_Drawing_ColorFormat;

declare function OH_Drawing_BitmapGetHeight(bitmap: interop.Pointer | interop.Reference<OH_Drawing_Bitmap> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Bitmap | null): number;

declare function OH_Drawing_BitmapGetImageInfo(bitmap: interop.Pointer | interop.Reference<OH_Drawing_Bitmap> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Bitmap | null, imageInfo: interop.Pointer | interop.Reference<OH_Drawing_Image_Info> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Image_Info | null): void;

declare function OH_Drawing_BitmapGetPixels(bitmap: interop.Pointer | interop.Reference<OH_Drawing_Bitmap> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Bitmap | null): interop.Pointer | interop.Reference<any> | null;

declare function OH_Drawing_BitmapGetWidth(bitmap: interop.Pointer | interop.Reference<OH_Drawing_Bitmap> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Bitmap | null): number;

declare function OH_Drawing_BitmapReadPixels(bitmap: interop.Pointer | interop.Reference<OH_Drawing_Bitmap> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Bitmap | null, dstInfo: interop.Pointer | interop.Reference<OH_Drawing_Image_Info> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Image_Info | null, dstPixels: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, dstRowBytes: number, srcX: number, srcY: number): boolean;

declare const enum OH_Drawing_BlendMode {

	CLEAR = 0,

	SRC = 1,

	DST = 2,

	SRC_OVER = 3,

	DST_OVER = 4,

	SRC_IN = 5,

	DST_IN = 6,

	SRC_OUT = 7,

	DST_OUT = 8,

	SRC_ATOP = 9,

	DST_ATOP = 10,

	XOR = 11,

	PLUS = 12,

	MODULATE = 13,

	SCREEN = 14,

	OVERLAY = 15,

	DARKEN = 16,

	LIGHTEN = 17,

	COLOR_DODGE = 18,

	COLOR_BURN = 19,

	HARD_LIGHT = 20,

	SOFT_LIGHT = 21,

	DIFFERENCE = 22,

	EXCLUSION = 23,

	MULTIPLY = 24,

	HUE = 25,

	SATURATION = 26,

	COLOR = 27,

	LUMINOSITY = 28
}

declare const enum OH_Drawing_BlurType {

	NORMAL = 0,

	SOLID = 1,

	OUTER = 2,

	INNER = 3
}

declare const enum OH_Drawing_BreakStrategy {

	GREEDY = 0,

	HIGH_QUALITY = 1,

	BALANCED = 2
}

interface OH_Drawing_Brush {
}
declare var OH_Drawing_Brush: interop.StructType<OH_Drawing_Brush>;

declare function OH_Drawing_BrushCopy(brush: interop.Pointer | interop.Reference<OH_Drawing_Brush> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Brush | null): interop.Pointer | interop.Reference<OH_Drawing_Brush> | null;

declare function OH_Drawing_BrushCreate(): interop.Pointer | interop.Reference<OH_Drawing_Brush> | null;

declare function OH_Drawing_BrushDestroy(brush: interop.Pointer | interop.Reference<OH_Drawing_Brush> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Brush | null): void;

declare function OH_Drawing_BrushGetAlpha(brush: interop.Pointer | interop.Reference<OH_Drawing_Brush> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Brush | null): number;

declare function OH_Drawing_BrushGetAlphaFloat(brush: interop.Pointer | interop.Reference<OH_Drawing_Brush> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Brush | null, a: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_BrushGetBlueFloat(brush: interop.Pointer | interop.Reference<OH_Drawing_Brush> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Brush | null, b: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_BrushGetColor(brush: interop.Pointer | interop.Reference<OH_Drawing_Brush> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Brush | null): number;

declare function OH_Drawing_BrushGetFilter(brush: interop.Pointer | interop.Reference<OH_Drawing_Brush> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Brush | null, filter: interop.Pointer | interop.Reference<OH_Drawing_Filter> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Filter | null): void;

declare function OH_Drawing_BrushGetGreenFloat(brush: interop.Pointer | interop.Reference<OH_Drawing_Brush> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Brush | null, g: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_BrushGetRedFloat(brush: interop.Pointer | interop.Reference<OH_Drawing_Brush> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Brush | null, r: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_BrushIsAntiAlias(brush: interop.Pointer | interop.Reference<OH_Drawing_Brush> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Brush | null): boolean;

declare function OH_Drawing_BrushReset(brush: interop.Pointer | interop.Reference<OH_Drawing_Brush> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Brush | null): void;

declare function OH_Drawing_BrushSetAlpha(brush: interop.Pointer | interop.Reference<OH_Drawing_Brush> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Brush | null, alpha: number): void;

declare function OH_Drawing_BrushSetAntiAlias(brush: interop.Pointer | interop.Reference<OH_Drawing_Brush> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Brush | null, antiAlias: boolean): void;

declare function OH_Drawing_BrushSetBlendMode(brush: interop.Pointer | interop.Reference<OH_Drawing_Brush> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Brush | null, blendMode: OH_Drawing_BlendMode): void;

declare function OH_Drawing_BrushSetColor(brush: interop.Pointer | interop.Reference<OH_Drawing_Brush> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Brush | null, color: number): void;

declare function OH_Drawing_BrushSetColor4f(brush: interop.Pointer | interop.Reference<OH_Drawing_Brush> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Brush | null, a: number, r: number, g: number, b: number, colorSpaceManager: interop.Pointer | interop.Reference<OH_NativeColorSpaceManager> | ArrayBufferLike | ArrayBufferView | OH_NativeColorSpaceManager | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_BrushSetFilter(brush: interop.Pointer | interop.Reference<OH_Drawing_Brush> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Brush | null, filter: interop.Pointer | interop.Reference<OH_Drawing_Filter> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Filter | null): void;

declare function OH_Drawing_BrushSetShaderEffect(brush: interop.Pointer | interop.Reference<OH_Drawing_Brush> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Brush | null, shaderEffect: interop.Pointer | interop.Reference<OH_Drawing_ShaderEffect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_ShaderEffect | null): void;

declare function OH_Drawing_BrushSetShadowLayer(brush: interop.Pointer | interop.Reference<OH_Drawing_Brush> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Brush | null, shadowLayer: interop.Pointer | interop.Reference<OH_Drawing_ShadowLayer> | ArrayBufferLike | ArrayBufferView | OH_Drawing_ShadowLayer | null): void;

interface OH_Drawing_Canvas {
}
declare var OH_Drawing_Canvas: interop.StructType<OH_Drawing_Canvas>;

declare function OH_Drawing_CanvasAttachBrush(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, brush: interop.Pointer | interop.Reference<OH_Drawing_Brush> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Brush | null): void;

declare function OH_Drawing_CanvasAttachPen(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, pen: interop.Pointer | interop.Reference<OH_Drawing_Pen> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Pen | null): void;

declare function OH_Drawing_CanvasBind(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, bitmap: interop.Pointer | interop.Reference<OH_Drawing_Bitmap> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Bitmap | null): void;

declare function OH_Drawing_CanvasClear(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, color: number): void;

declare const enum OH_Drawing_CanvasClipOp {

	DIFFERENCE = 0,

	INTERSECT = 1
}

declare function OH_Drawing_CanvasClipPath(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, clipOp: OH_Drawing_CanvasClipOp, doAntiAlias: boolean): void;

declare function OH_Drawing_CanvasClipRect(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, rect: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null, clipOp: OH_Drawing_CanvasClipOp, doAntiAlias: boolean): void;

declare function OH_Drawing_CanvasClipRegion(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, region: interop.Pointer | interop.Reference<OH_Drawing_Region> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Region | null, clipOp: OH_Drawing_CanvasClipOp): OH_Drawing_ErrorCode;

declare function OH_Drawing_CanvasClipRoundRect(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, roundRect: interop.Pointer | interop.Reference<OH_Drawing_RoundRect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_RoundRect | null, clipOp: OH_Drawing_CanvasClipOp, doAntiAlias: boolean): void;

declare function OH_Drawing_CanvasConcatMatrix(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, matrix: interop.Pointer | interop.Reference<OH_Drawing_Matrix> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Matrix | null): void;

declare function OH_Drawing_CanvasCreate(): interop.Pointer | interop.Reference<OH_Drawing_Canvas> | null;

declare function OH_Drawing_CanvasCreateWithPixelMap(pixelMap: interop.Pointer | interop.Reference<OH_Drawing_PixelMap> | ArrayBufferLike | ArrayBufferView | OH_Drawing_PixelMap | null): interop.Pointer | interop.Reference<OH_Drawing_Canvas> | null;

declare function OH_Drawing_CanvasDestroy(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null): void;

declare function OH_Drawing_CanvasDetachBrush(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null): void;

declare function OH_Drawing_CanvasDetachPen(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null): void;

declare function OH_Drawing_CanvasDrawArc(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, rect: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null, startAngle: number, sweepAngle: number): void;

declare function OH_Drawing_CanvasDrawArcWithCenter(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, rect: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null, startAngle: number, sweepAngle: number, useCenter: boolean): OH_Drawing_ErrorCode;

declare function OH_Drawing_CanvasDrawBackground(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, brush: interop.Pointer | interop.Reference<OH_Drawing_Brush> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Brush | null): void;

declare function OH_Drawing_CanvasDrawBitmap(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, bitmap: interop.Pointer | interop.Reference<OH_Drawing_Bitmap> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Bitmap | null, left: number, top: number): void;

declare function OH_Drawing_CanvasDrawBitmapRect(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, bitmap: interop.Pointer | interop.Reference<OH_Drawing_Bitmap> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Bitmap | null, src: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null, dst: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null, samplingOptions: interop.Pointer | interop.Reference<OH_Drawing_SamplingOptions> | ArrayBufferLike | ArrayBufferView | OH_Drawing_SamplingOptions | null): void;

declare function OH_Drawing_CanvasDrawCircle(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, point: interop.Pointer | interop.Reference<OH_Drawing_Point> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Point | null, radius: number): void;

declare function OH_Drawing_CanvasDrawColor(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, color: number, blendMode: OH_Drawing_BlendMode): OH_Drawing_ErrorCode;

declare function OH_Drawing_CanvasDrawImageRect(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, image: interop.Pointer | interop.Reference<OH_Drawing_Image> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Image | null, rect: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null, samplingOptions: interop.Pointer | interop.Reference<OH_Drawing_SamplingOptions> | ArrayBufferLike | ArrayBufferView | OH_Drawing_SamplingOptions | null): void;

declare function OH_Drawing_CanvasDrawImageRectWithSrc(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, image: interop.Pointer | interop.Reference<OH_Drawing_Image> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Image | null, src: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null, dst: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null, samplingOptions: interop.Pointer | interop.Reference<OH_Drawing_SamplingOptions> | ArrayBufferLike | ArrayBufferView | OH_Drawing_SamplingOptions | null, srcRectConstraint: OH_Drawing_SrcRectConstraint): void;

declare function OH_Drawing_CanvasDrawLine(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, x1: number, y1: number, x2: number, y2: number): void;

declare function OH_Drawing_CanvasDrawNestedRoundRect(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, outer: interop.Pointer | interop.Reference<OH_Drawing_RoundRect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_RoundRect | null, inner: interop.Pointer | interop.Reference<OH_Drawing_RoundRect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_RoundRect | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_CanvasDrawOval(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, rect: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null): void;

declare function OH_Drawing_CanvasDrawPath(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null): void;

declare function OH_Drawing_CanvasDrawPixelMapMesh(cCanvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, pixelMap: interop.Pointer | interop.Reference<OH_Drawing_PixelMap> | ArrayBufferLike | ArrayBufferView | OH_Drawing_PixelMap | null, meshWidth: number, meshHeight: number, vertices: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, verticesSize: number, vertOffset: number, colors: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, colorsSize: number, colorOffset: number): OH_Drawing_ErrorCode;

declare function OH_Drawing_CanvasDrawPixelMapNine(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, pixelMap: interop.Pointer | interop.Reference<OH_Drawing_PixelMap> | ArrayBufferLike | ArrayBufferView | OH_Drawing_PixelMap | null, center: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null, dst: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null, mode: OH_Drawing_FilterMode): OH_Drawing_ErrorCode;

declare function OH_Drawing_CanvasDrawPixelMapRect(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, pixelMap: interop.Pointer | interop.Reference<OH_Drawing_PixelMap> | ArrayBufferLike | ArrayBufferView | OH_Drawing_PixelMap | null, src: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null, dst: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null, samplingOptions: interop.Pointer | interop.Reference<OH_Drawing_SamplingOptions> | ArrayBufferLike | ArrayBufferView | OH_Drawing_SamplingOptions | null): void;

declare function OH_Drawing_CanvasDrawPixelMapRectConstraint(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, pixelMap: interop.Pointer | interop.Reference<OH_Drawing_PixelMap> | ArrayBufferLike | ArrayBufferView | OH_Drawing_PixelMap | null, src: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null, dst: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null, samplingOptions: interop.Pointer | interop.Reference<OH_Drawing_SamplingOptions> | ArrayBufferLike | ArrayBufferView | OH_Drawing_SamplingOptions | null, constraint: OH_Drawing_SrcRectConstraint): OH_Drawing_ErrorCode;

declare function OH_Drawing_CanvasDrawPoint(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, point: interop.Pointer | interop.Reference<OH_Drawing_Point2D> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Point2D | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_CanvasDrawPoints(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, mode: OH_Drawing_PointMode, count: number, point2D: interop.Pointer | interop.Reference<OH_Drawing_Point2D> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Point2D | null): void;

declare function OH_Drawing_CanvasDrawRecordCmd(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, recordCmd: interop.Pointer | interop.Reference<OH_Drawing_RecordCmd> | ArrayBufferLike | ArrayBufferView | OH_Drawing_RecordCmd | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_CanvasDrawRecordCmdNesting(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, recordCmd: interop.Pointer | interop.Reference<OH_Drawing_RecordCmd> | ArrayBufferLike | ArrayBufferView | OH_Drawing_RecordCmd | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_CanvasDrawRect(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, rect: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null): void;

declare function OH_Drawing_CanvasDrawRegion(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, region: interop.Pointer | interop.Reference<OH_Drawing_Region> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Region | null): void;

declare function OH_Drawing_CanvasDrawRoundRect(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, roundRect: interop.Pointer | interop.Reference<OH_Drawing_RoundRect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_RoundRect | null): void;

declare function OH_Drawing_CanvasDrawShadow(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, planeParams: OH_Drawing_Point3D, devLightPos: OH_Drawing_Point3D, lightRadius: number, ambientColor: number, spotColor: number, flag: OH_Drawing_CanvasShadowFlags): void;

declare function OH_Drawing_CanvasDrawSingleCharacter(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, str: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, font: interop.Pointer | interop.Reference<OH_Drawing_Font> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Font | null, x: number, y: number): OH_Drawing_ErrorCode;

declare function OH_Drawing_CanvasDrawSingleCharacterWithFeatures(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, str: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, font: interop.Pointer | interop.Reference<OH_Drawing_Font> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Font | null, x: number, y: number, fontFeatures: interop.Pointer | interop.Reference<OH_Drawing_FontFeatures> | ArrayBufferLike | ArrayBufferView | OH_Drawing_FontFeatures | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_CanvasDrawTextBlob(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, textBlob: interop.Pointer | interop.Reference<OH_Drawing_TextBlob> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextBlob | null, x: number, y: number): void;

declare function OH_Drawing_CanvasDrawVertices(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, vertexMmode: OH_Drawing_VertexMode, vertexCount: number, positions: interop.Pointer | interop.Reference<OH_Drawing_Point2D> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Point2D | null, texs: interop.Pointer | interop.Reference<OH_Drawing_Point2D> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Point2D | null, colors: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, indexCount: number, indices: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, mode: OH_Drawing_BlendMode): void;

declare function OH_Drawing_CanvasGetHeight(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null): number;

declare function OH_Drawing_CanvasGetImageInfo(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, imageInfo: interop.Pointer | interop.Reference<OH_Drawing_Image_Info> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Image_Info | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_CanvasGetLocalClipBounds(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, rect: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null): void;

declare function OH_Drawing_CanvasGetSaveCount(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null): number;

declare function OH_Drawing_CanvasGetTotalMatrix(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, matrix: interop.Pointer | interop.Reference<OH_Drawing_Matrix> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Matrix | null): void;

declare function OH_Drawing_CanvasGetWidth(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null): number;

declare function OH_Drawing_CanvasIsClipEmpty(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, isClipEmpty: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_CanvasQuickRejectPath(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, quickReject: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_CanvasQuickRejectRect(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, rect: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null, quickReject: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_CanvasReadPixels(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, imageInfo: interop.Pointer | interop.Reference<OH_Drawing_Image_Info> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Image_Info | null, dstPixels: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, dstRowBytes: number, srcX: number, srcY: number): boolean;

declare function OH_Drawing_CanvasReadPixelsToBitmap(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, bitmap: interop.Pointer | interop.Reference<OH_Drawing_Bitmap> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Bitmap | null, srcX: number, srcY: number): boolean;

declare function OH_Drawing_CanvasResetMatrix(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null): void;

declare function OH_Drawing_CanvasRestore(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null): void;

declare function OH_Drawing_CanvasRestoreToCount(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, saveCount: number): void;

declare function OH_Drawing_CanvasRotate(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, degrees: number, px: number, py: number): void;

declare function OH_Drawing_CanvasSave(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null): void;

declare function OH_Drawing_CanvasSaveLayer(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, rect: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null, brush: interop.Pointer | interop.Reference<OH_Drawing_Brush> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Brush | null): void;

declare function OH_Drawing_CanvasScale(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, sx: number, sy: number): void;

declare function OH_Drawing_CanvasSetMatrix(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, matrix: interop.Pointer | interop.Reference<OH_Drawing_Matrix> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Matrix | null): void;

declare const enum OH_Drawing_CanvasShadowFlags {

	NONE = 0,

	TRANSPARENT_OCCLUDER = 1,

	GEOMETRIC_ONLY = 2,

	ALL = 3
}

declare function OH_Drawing_CanvasSkew(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, sx: number, sy: number): void;

declare function OH_Drawing_CanvasTranslate(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, dx: number, dy: number): void;

declare function OH_Drawing_ClearFontCaches(fontCollection: interop.Pointer | interop.Reference<OH_Drawing_FontCollection> | ArrayBufferLike | ArrayBufferView | OH_Drawing_FontCollection | null): void;

interface OH_Drawing_ColorFilter {
}
declare var OH_Drawing_ColorFilter: interop.StructType<OH_Drawing_ColorFilter>;

declare function OH_Drawing_ColorFilterCreateBlendMode(color: number, blendMode: OH_Drawing_BlendMode): interop.Pointer | interop.Reference<OH_Drawing_ColorFilter> | null;

declare function OH_Drawing_ColorFilterCreateCompose(outerColorFilter: interop.Pointer | interop.Reference<OH_Drawing_ColorFilter> | ArrayBufferLike | ArrayBufferView | OH_Drawing_ColorFilter | null, innerColorFilter: interop.Pointer | interop.Reference<OH_Drawing_ColorFilter> | ArrayBufferLike | ArrayBufferView | OH_Drawing_ColorFilter | null): interop.Pointer | interop.Reference<OH_Drawing_ColorFilter> | null;

declare function OH_Drawing_ColorFilterCreateLighting(mulColor: number, addColor: number): interop.Pointer | interop.Reference<OH_Drawing_ColorFilter> | null;

declare function OH_Drawing_ColorFilterCreateLinearToSrgbGamma(): interop.Pointer | interop.Reference<OH_Drawing_ColorFilter> | null;

declare function OH_Drawing_ColorFilterCreateLuma(): interop.Pointer | interop.Reference<OH_Drawing_ColorFilter> | null;

declare function OH_Drawing_ColorFilterCreateMatrix(matrix: number[]): interop.Pointer | interop.Reference<OH_Drawing_ColorFilter> | null;

declare function OH_Drawing_ColorFilterCreateSrgbGammaToLinear(): interop.Pointer | interop.Reference<OH_Drawing_ColorFilter> | null;

declare function OH_Drawing_ColorFilterDestroy(colorFilter: interop.Pointer | interop.Reference<OH_Drawing_ColorFilter> | ArrayBufferLike | ArrayBufferView | OH_Drawing_ColorFilter | null): void;

declare const enum OH_Drawing_ColorFormat {

	UNKNOWN = 0,

	ALPHA_8 = 1,

	RGB_565 = 2,

	ARGB_4444 = 3,

	RGBA_8888 = 4,

	BGRA_8888 = 5
}

declare function OH_Drawing_ColorSetArgb(alpha: number, red: number, green: number, blue: number): number;

interface OH_Drawing_ColorSpace {
}
declare var OH_Drawing_ColorSpace: interop.StructType<OH_Drawing_ColorSpace>;

declare function OH_Drawing_ColorSpaceCreateSrgb(): interop.Pointer | interop.Reference<OH_Drawing_ColorSpace> | null;

declare function OH_Drawing_ColorSpaceCreateSrgbLinear(): interop.Pointer | interop.Reference<OH_Drawing_ColorSpace> | null;

declare function OH_Drawing_ColorSpaceDestroy(colorSpace: interop.Pointer | interop.Reference<OH_Drawing_ColorSpace> | ArrayBufferLike | ArrayBufferView | OH_Drawing_ColorSpace | null): void;

declare function OH_Drawing_CopyTextShadow(shadow: interop.Pointer | interop.Reference<OH_Drawing_TextShadow> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextShadow | null): interop.Pointer | interop.Reference<OH_Drawing_TextShadow> | null;

declare function OH_Drawing_CopyTextStyle(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null): interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | null;

declare function OH_Drawing_CopyTypographyStyle(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null): interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | null;

declare const enum OH_Drawing_CornerPos {

	TOP_LEFT = 0,

	TOP_RIGHT = 1,

	BOTTOM_RIGHT = 2,

	BOTTOM_LEFT = 3
}

declare function OH_Drawing_CreateComposePathEffect(outer: interop.Pointer | interop.Reference<OH_Drawing_PathEffect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_PathEffect | null, inner: interop.Pointer | interop.Reference<OH_Drawing_PathEffect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_PathEffect | null): interop.Pointer | interop.Reference<OH_Drawing_PathEffect> | null;

declare function OH_Drawing_CreateCornerPathEffect(radius: number): interop.Pointer | interop.Reference<OH_Drawing_PathEffect> | null;

declare function OH_Drawing_CreateDashPathEffect(intervals: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, count: number, phase: number): interop.Pointer | interop.Reference<OH_Drawing_PathEffect> | null;

declare function OH_Drawing_CreateDiscretePathEffect(segLength: number, deviation: number): interop.Pointer | interop.Reference<OH_Drawing_PathEffect> | null;

declare function OH_Drawing_CreateFontCollection(): interop.Pointer | interop.Reference<OH_Drawing_FontCollection> | null;

declare function OH_Drawing_CreateFontDescriptor(): interop.Pointer | interop.Reference<OH_Drawing_FontDescriptor> | null;

declare function OH_Drawing_CreateFontParser(): interop.Pointer | interop.Reference<OH_Drawing_FontParser> | null;

declare function OH_Drawing_CreateLineTypography(handler: interop.Pointer | interop.Reference<OH_Drawing_TypographyCreate> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyCreate | null): interop.Pointer | interop.Reference<OH_Drawing_LineTypography> | null;

declare function OH_Drawing_CreatePathDashEffect(path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, advance: number, phase: number, type: OH_Drawing_PathDashStyle): interop.Pointer | interop.Reference<OH_Drawing_PathEffect> | null;

declare function OH_Drawing_CreateSharedFontCollection(): interop.Pointer | interop.Reference<OH_Drawing_FontCollection> | null;

declare function OH_Drawing_CreateSumPathEffect(firstPathEffect: interop.Pointer | interop.Reference<OH_Drawing_PathEffect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_PathEffect | null, secondPathEffect: interop.Pointer | interop.Reference<OH_Drawing_PathEffect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_PathEffect | null): interop.Pointer | interop.Reference<OH_Drawing_PathEffect> | null;

declare function OH_Drawing_CreateTextShadow(): interop.Pointer | interop.Reference<OH_Drawing_TextShadow> | null;

declare function OH_Drawing_CreateTextStyle(): interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | null;

declare function OH_Drawing_CreateTextTab(alignment: OH_Drawing_TextAlign, location: number): interop.Pointer | interop.Reference<OH_Drawing_TextTab> | null;

declare function OH_Drawing_CreateTypography(handler: interop.Pointer | interop.Reference<OH_Drawing_TypographyCreate> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyCreate | null): interop.Pointer | interop.Reference<OH_Drawing_Typography> | null;

declare function OH_Drawing_CreateTypographyHandler(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null, fontCollection: interop.Pointer | interop.Reference<OH_Drawing_FontCollection> | ArrayBufferLike | ArrayBufferView | OH_Drawing_FontCollection | null): interop.Pointer | interop.Reference<OH_Drawing_TypographyCreate> | null;

declare function OH_Drawing_CreateTypographyStyle(): interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | null;

declare function OH_Drawing_DestroyFontCollection(fontCollection: interop.Pointer | interop.Reference<OH_Drawing_FontCollection> | ArrayBufferLike | ArrayBufferView | OH_Drawing_FontCollection | null): void;

declare function OH_Drawing_DestroyFontDescriptor(descriptor: interop.Pointer | interop.Reference<OH_Drawing_FontDescriptor> | ArrayBufferLike | ArrayBufferView | OH_Drawing_FontDescriptor | null): void;

declare function OH_Drawing_DestroyFontDescriptors(descriptors: interop.Pointer | interop.Reference<OH_Drawing_FontDescriptor> | ArrayBufferLike | ArrayBufferView | OH_Drawing_FontDescriptor | null, num: number): void;

declare function OH_Drawing_DestroyFontFullDescriptor(descriptor: interop.Pointer | interop.Reference<OH_Drawing_FontFullDescriptor> | ArrayBufferLike | ArrayBufferView | OH_Drawing_FontFullDescriptor | null): void;

declare function OH_Drawing_DestroyFontFullDescriptors(descriptorArray: interop.Pointer | interop.Reference<OH_Drawing_Array> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Array | null): void;

declare function OH_Drawing_DestroyFontParser(parser: interop.Pointer | interop.Reference<OH_Drawing_FontParser> | ArrayBufferLike | ArrayBufferView | OH_Drawing_FontParser | null): void;

declare function OH_Drawing_DestroyFontVariationAxis(fontVariaAxisArray: interop.Pointer | interop.Reference<OH_Drawing_Array> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Array | null): void;

declare function OH_Drawing_DestroyFontVariationInstance(fontVariaAxisInstance: interop.Pointer | interop.Reference<OH_Drawing_Array> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Array | null): void;

declare function OH_Drawing_DestroyLineMetrics(lineMetrics: interop.Pointer | interop.Reference<OH_Drawing_LineMetrics> | ArrayBufferLike | ArrayBufferView | OH_Drawing_LineMetrics | null): void;

declare function OH_Drawing_DestroyLineTypography(lineTypography: interop.Pointer | interop.Reference<OH_Drawing_LineTypography> | ArrayBufferLike | ArrayBufferView | OH_Drawing_LineTypography | null): void;

declare function OH_Drawing_DestroyPositionAndAffinity(positionAndAffinity: interop.Pointer | interop.Reference<OH_Drawing_PositionAndAffinity> | ArrayBufferLike | ArrayBufferView | OH_Drawing_PositionAndAffinity | null): void;

declare function OH_Drawing_DestroyRunGlyphAdvances(advances: interop.Pointer | interop.Reference<OH_Drawing_Array> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Array | null): void;

declare function OH_Drawing_DestroyRunGlyphs(glyphs: interop.Pointer | interop.Reference<OH_Drawing_Array> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Array | null): void;

declare function OH_Drawing_DestroyRunImageBounds(rect: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null): void;

declare function OH_Drawing_DestroyRunPositions(positions: interop.Pointer | interop.Reference<OH_Drawing_Array> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Array | null): void;

declare function OH_Drawing_DestroyRunStringIndices(stringIndices: interop.Pointer | interop.Reference<OH_Drawing_Array> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Array | null): void;

declare function OH_Drawing_DestroyRuns(runs: interop.Pointer | interop.Reference<OH_Drawing_Array> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Array | null): void;

declare function OH_Drawing_DestroySystemFontConfigInfo(drawFontCfgInfo: interop.Pointer | interop.Reference<OH_Drawing_FontConfigInfo> | ArrayBufferLike | ArrayBufferView | OH_Drawing_FontConfigInfo | null): void;

declare function OH_Drawing_DestroySystemFontFullNames(fullNameArray: interop.Pointer | interop.Reference<OH_Drawing_Array> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Array | null): void;

declare function OH_Drawing_DestroySystemFontList(fontList: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, num: number): void;

declare function OH_Drawing_DestroyTextLine(line: interop.Pointer | interop.Reference<OH_Drawing_TextLine> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextLine | null): void;

declare function OH_Drawing_DestroyTextLines(lines: interop.Pointer | interop.Reference<OH_Drawing_Array> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Array | null): void;

declare function OH_Drawing_DestroyTextShadow(shadow: interop.Pointer | interop.Reference<OH_Drawing_TextShadow> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextShadow | null): void;

declare function OH_Drawing_DestroyTextShadows(shadow: interop.Pointer | interop.Reference<OH_Drawing_TextShadow> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextShadow | null): void;

declare function OH_Drawing_DestroyTextStyle(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null): void;

declare function OH_Drawing_DestroyTextTab(tab: interop.Pointer | interop.Reference<OH_Drawing_TextTab> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextTab | null): void;

declare function OH_Drawing_DestroyTypography(typography: interop.Pointer | interop.Reference<OH_Drawing_Typography> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Typography | null): void;

declare function OH_Drawing_DestroyTypographyHandler(handler: interop.Pointer | interop.Reference<OH_Drawing_TypographyCreate> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyCreate | null): void;

declare function OH_Drawing_DestroyTypographyStyle(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null): void;

declare function OH_Drawing_DisableFontCollectionFallback(fontCollection: interop.Pointer | interop.Reference<OH_Drawing_FontCollection> | ArrayBufferLike | ArrayBufferView | OH_Drawing_FontCollection | null): void;

declare function OH_Drawing_DisableFontCollectionSystemFont(fontCollection: interop.Pointer | interop.Reference<OH_Drawing_FontCollection> | ArrayBufferLike | ArrayBufferView | OH_Drawing_FontCollection | null): void;

declare const enum OH_Drawing_EllipsisModal {

	HEAD = 0,

	MIDDLE = 1,

	TAIL = 2,

	MULTILINE_HEAD = 3,

	MULTILINE_MIDDLE = 4
}

declare const enum OH_Drawing_ErrorCode {

	SUCCESS = 0,

	ERROR_NO_PERMISSION = 201,

	ERROR_INVALID_PARAMETER = 401,

	ERROR_PARAMETER_OUT_OF_RANGE = 26200001,

	ERROR_ALLOCATION_FAILED = 26200002,

	ERROR_ATTRIBUTE_ID_MISMATCH = 26200003,

	ERROR_INCORRECT_PARAMETER = 26200004,

	ERROR_FILE_NOT_FOUND = 26200005,

	ERROR_OPEN_FILE_FAILED = 26200006,

	ERROR_FILE_SEEK_FAILED = 26200007,

	ERROR_GET_FILE_SIZE_FAILED = 26200008,

	ERROR_READ_FILE_FAILED = 26200009,

	ERROR_EMPTY_FILE = 26200010,

	ERROR_FILE_CORRUPTED = 26200011
}

declare function OH_Drawing_ErrorCodeGet(): OH_Drawing_ErrorCode;

declare function OH_Drawing_ErrorCodeReset(): void;

interface OH_Drawing_Filter {
}
declare var OH_Drawing_Filter: interop.StructType<OH_Drawing_Filter>;

declare function OH_Drawing_FilterCreate(): interop.Pointer | interop.Reference<OH_Drawing_Filter> | null;

declare function OH_Drawing_FilterDestroy(filter: interop.Pointer | interop.Reference<OH_Drawing_Filter> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Filter | null): void;

declare function OH_Drawing_FilterGetColorFilter(filter: interop.Pointer | interop.Reference<OH_Drawing_Filter> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Filter | null, colorFilter: interop.Pointer | interop.Reference<OH_Drawing_ColorFilter> | ArrayBufferLike | ArrayBufferView | OH_Drawing_ColorFilter | null): void;

declare const enum OH_Drawing_FilterMode {

	NEAREST = 0,

	LINEAR = 1
}

declare function OH_Drawing_FilterSetColorFilter(filter: interop.Pointer | interop.Reference<OH_Drawing_Filter> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Filter | null, colorFilter: interop.Pointer | interop.Reference<OH_Drawing_ColorFilter> | ArrayBufferLike | ArrayBufferView | OH_Drawing_ColorFilter | null): void;

declare function OH_Drawing_FilterSetImageFilter(filter: interop.Pointer | interop.Reference<OH_Drawing_Filter> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Filter | null, imageFilter: interop.Pointer | interop.Reference<OH_Drawing_ImageFilter> | ArrayBufferLike | ArrayBufferView | OH_Drawing_ImageFilter | null): void;

declare function OH_Drawing_FilterSetMaskFilter(filter: interop.Pointer | interop.Reference<OH_Drawing_Filter> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Filter | null, maskFilter: interop.Pointer | interop.Reference<OH_Drawing_MaskFilter> | ArrayBufferLike | ArrayBufferView | OH_Drawing_MaskFilter | null): void;

interface OH_Drawing_Font {
}
declare var OH_Drawing_Font: interop.StructType<OH_Drawing_Font>;

interface OH_Drawing_FontAdjustInfo {
	weight: number;
	to: number;
}
declare var OH_Drawing_FontAdjustInfo: interop.StructType<OH_Drawing_FontAdjustInfo>;

interface OH_Drawing_FontAliasInfo {
	familyName: interop.Pointer | interop.Reference<any> | null;
	weight: number;
}
declare var OH_Drawing_FontAliasInfo: interop.StructType<OH_Drawing_FontAliasInfo>;

interface OH_Drawing_FontArguments {
}
declare var OH_Drawing_FontArguments: interop.StructType<OH_Drawing_FontArguments>;

declare function OH_Drawing_FontArgumentsAddVariation(fontArguments: interop.Pointer | interop.Reference<OH_Drawing_FontArguments> | ArrayBufferLike | ArrayBufferView | OH_Drawing_FontArguments | null, axis: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: number): OH_Drawing_ErrorCode;

declare function OH_Drawing_FontArgumentsCreate(): interop.Pointer | interop.Reference<OH_Drawing_FontArguments> | null;

declare function OH_Drawing_FontArgumentsDestroy(fontArguments: interop.Pointer | interop.Reference<OH_Drawing_FontArguments> | ArrayBufferLike | ArrayBufferView | OH_Drawing_FontArguments | null): OH_Drawing_ErrorCode;

interface OH_Drawing_FontCollection {
}
declare var OH_Drawing_FontCollection: interop.StructType<OH_Drawing_FontCollection>;

interface OH_Drawing_FontConfigInfo {
	fontDirSize: number;
	fontGenericInfoSize: number;
	fallbackGroupSize: number;
	fontDirSet: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null;
	fontGenericInfoSet: interop.Pointer | interop.Reference<OH_Drawing_FontGenericInfo> | null;
	fallbackGroupSet: interop.Pointer | interop.Reference<OH_Drawing_FontFallbackGroup> | null;
}
declare var OH_Drawing_FontConfigInfo: interop.StructType<OH_Drawing_FontConfigInfo>;

declare const enum OH_Drawing_FontConfigInfoErrorCode {

	SUCCESS_FONT_CONFIG_INFO = 0,

	ERROR_FONT_CONFIG_INFO_UNKNOWN = 1,

	ERROR_FONT_CONFIG_INFO_PARSE_FILE = 2,

	ERROR_FONT_CONFIG_INFO_ALLOC_MEMORY = 3,

	ERROR_FONT_CONFIG_INFO_COPY_STRING_DATA = 4
}

declare function OH_Drawing_FontCountText(font: interop.Pointer | interop.Reference<OH_Drawing_Font> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Font | null, text: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, byteLength: number, encoding: OH_Drawing_TextEncoding): number;

declare function OH_Drawing_FontCreate(): interop.Pointer | interop.Reference<OH_Drawing_Font> | null;

interface OH_Drawing_FontDescriptor {
	path: interop.Pointer | interop.Reference<any> | null;
	postScriptName: interop.Pointer | interop.Reference<any> | null;
	fullName: interop.Pointer | interop.Reference<any> | null;
	fontFamily: interop.Pointer | interop.Reference<any> | null;
	fontSubfamily: interop.Pointer | interop.Reference<any> | null;
	weight: number;
	width: number;
	italic: number;
	monoSpace: boolean;
	symbolic: boolean;
}
declare var OH_Drawing_FontDescriptor: interop.StructType<OH_Drawing_FontDescriptor>;

declare function OH_Drawing_FontDestroy(font: interop.Pointer | interop.Reference<OH_Drawing_Font> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Font | null): void;

declare const enum OH_Drawing_FontEdging {

	ALIAS = 0,

	ANTI_ALIAS = 1,

	SUBPIXEL_ANTI_ALIAS = 2
}

interface OH_Drawing_FontFallbackGroup {
	groupName: interop.Pointer | interop.Reference<any> | null;
	fallbackInfoSize: number;
	fallbackInfoSet: interop.Pointer | interop.Reference<OH_Drawing_FontFallbackInfo> | null;
}
declare var OH_Drawing_FontFallbackGroup: interop.StructType<OH_Drawing_FontFallbackGroup>;

interface OH_Drawing_FontFallbackInfo {
	language: interop.Pointer | interop.Reference<any> | null;
	familyName: interop.Pointer | interop.Reference<any> | null;
}
declare var OH_Drawing_FontFallbackInfo: interop.StructType<OH_Drawing_FontFallbackInfo>;

interface OH_Drawing_FontFeature {
	tag: interop.Pointer | interop.Reference<any> | null;
	value: number;
}
declare var OH_Drawing_FontFeature: interop.StructType<OH_Drawing_FontFeature>;

interface OH_Drawing_FontFeatures {
}
declare var OH_Drawing_FontFeatures: interop.StructType<OH_Drawing_FontFeatures>;

declare function OH_Drawing_FontFeaturesAddFeature(fontFeatures: interop.Pointer | interop.Reference<OH_Drawing_FontFeatures> | ArrayBufferLike | ArrayBufferView | OH_Drawing_FontFeatures | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: number): OH_Drawing_ErrorCode;

declare function OH_Drawing_FontFeaturesCreate(): interop.Pointer | interop.Reference<OH_Drawing_FontFeatures> | null;

declare function OH_Drawing_FontFeaturesDestroy(fontFeatures: interop.Pointer | interop.Reference<OH_Drawing_FontFeatures> | ArrayBufferLike | ArrayBufferView | OH_Drawing_FontFeatures | null): OH_Drawing_ErrorCode;

interface OH_Drawing_FontFullDescriptor {
}
declare var OH_Drawing_FontFullDescriptor: interop.StructType<OH_Drawing_FontFullDescriptor>;

declare const enum OH_Drawing_FontFullDescriptorAttributeId {

	S_PATH = 0,

	S_POSTSCRIPT_NAME = 1,

	S_FULL_NAME = 2,

	S_FAMILY_NAME = 3,

	S_SUB_FAMILY_NAME = 4,

	I_WEIGHT = 5,

	I_WIDTH = 6,

	I_ITALIC = 7,

	B_MONO = 8,

	B_SYMBOLIC = 9,

	S_LOCAL_POSTSCRIPT_NAME = 10,

	S_LOCAL_FULL_NAME = 11,

	S_LOCAL_FAMILY_NAME = 12,

	S_LOCAL_SUB_FAMILY_NAME = 13,

	S_VERSION = 14,

	S_MANUFACTURE = 15,

	S_COPYRIGHT = 16,

	S_TRADEMARK = 17,

	S_LICENSE = 18,

	O_VARIATION_AXIS = 19,

	O_VARIATION_INSTANCE = 20,

	I_INDEX = 21
}

interface OH_Drawing_FontGenericInfo {
	familyName: interop.Pointer | interop.Reference<any> | null;
	aliasInfoSize: number;
	adjustInfoSize: number;
	aliasInfoSet: interop.Pointer | interop.Reference<OH_Drawing_FontAliasInfo> | null;
	adjustInfoSet: interop.Pointer | interop.Reference<OH_Drawing_FontAdjustInfo> | null;
}
declare var OH_Drawing_FontGenericInfo: interop.StructType<OH_Drawing_FontGenericInfo>;

declare function OH_Drawing_FontGetBounds(font: interop.Pointer | interop.Reference<OH_Drawing_Font> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Font | null, glyphs: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, count: number, bounds: interop.Pointer | interop.Reference<OH_Drawing_Array> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Array | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_FontGetEdging(font: interop.Pointer | interop.Reference<OH_Drawing_Font> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Font | null): OH_Drawing_FontEdging;

declare function OH_Drawing_FontGetHinting(font: interop.Pointer | interop.Reference<OH_Drawing_Font> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Font | null): OH_Drawing_FontHinting;

declare function OH_Drawing_FontGetMetrics(font: interop.Pointer | interop.Reference<OH_Drawing_Font> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Font | null, fontMetrics: interop.Pointer | interop.Reference<OH_Drawing_Font_Metrics> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Font_Metrics | null): number;

declare function OH_Drawing_FontGetPathForGlyph(font: interop.Pointer | interop.Reference<OH_Drawing_Font> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Font | null, glyph: number, path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_FontGetPos(font: interop.Pointer | interop.Reference<OH_Drawing_Font> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Font | null, glyphs: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, count: number, origin: interop.Pointer | interop.Reference<OH_Drawing_Point> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Point | null, points: interop.Pointer | interop.Reference<OH_Drawing_Point2D> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Point2D | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_FontGetScaleX(font: interop.Pointer | interop.Reference<OH_Drawing_Font> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Font | null): number;

declare function OH_Drawing_FontGetSpacing(font: interop.Pointer | interop.Reference<OH_Drawing_Font> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Font | null, spacing: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_FontGetTextPath(font: interop.Pointer | interop.Reference<OH_Drawing_Font> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Font | null, text: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, byteLength: number, encoding: OH_Drawing_TextEncoding, x: number, y: number, path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_FontGetTextSize(font: interop.Pointer | interop.Reference<OH_Drawing_Font> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Font | null): number;

declare function OH_Drawing_FontGetTextSkewX(font: interop.Pointer | interop.Reference<OH_Drawing_Font> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Font | null): number;

declare function OH_Drawing_FontGetTypeface(font: interop.Pointer | interop.Reference<OH_Drawing_Font> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Font | null): interop.Pointer | interop.Reference<OH_Drawing_Typeface> | null;

declare function OH_Drawing_FontGetWidths(font: interop.Pointer | interop.Reference<OH_Drawing_Font> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Font | null, glyphs: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, count: number, widths: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

declare function OH_Drawing_FontGetWidthsBounds(font: interop.Pointer | interop.Reference<OH_Drawing_Font> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Font | null, glyphs: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, count: number, brush: interop.Pointer | interop.Reference<OH_Drawing_Brush> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Brush | null, pen: interop.Pointer | interop.Reference<OH_Drawing_Pen> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Pen | null, widths: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, bounds: interop.Pointer | interop.Reference<OH_Drawing_Array> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Array | null): OH_Drawing_ErrorCode;

declare const enum OH_Drawing_FontHinting {

	NONE = 0,

	SLIGHT = 1,

	NORMAL = 2,

	FULL = 3
}

declare function OH_Drawing_FontIsBaselineSnap(font: interop.Pointer | interop.Reference<OH_Drawing_Font> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Font | null): boolean;

declare function OH_Drawing_FontIsEmbeddedBitmaps(font: interop.Pointer | interop.Reference<OH_Drawing_Font> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Font | null): boolean;

declare function OH_Drawing_FontIsFakeBoldText(font: interop.Pointer | interop.Reference<OH_Drawing_Font> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Font | null): boolean;

declare function OH_Drawing_FontIsForceAutoHinting(font: interop.Pointer | interop.Reference<OH_Drawing_Font> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Font | null): boolean;

declare function OH_Drawing_FontIsLinearText(font: interop.Pointer | interop.Reference<OH_Drawing_Font> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Font | null): boolean;

declare function OH_Drawing_FontIsSubpixel(font: interop.Pointer | interop.Reference<OH_Drawing_Font> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Font | null): boolean;

declare function OH_Drawing_FontIsThemeFontFollowed(font: interop.Pointer | interop.Reference<OH_Drawing_Font> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Font | null, followed: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_FontMeasureSingleCharacter(font: interop.Pointer | interop.Reference<OH_Drawing_Font> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Font | null, str: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, textWidth: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_FontMeasureSingleCharacterWithFeatures(font: interop.Pointer | interop.Reference<OH_Drawing_Font> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Font | null, str: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, fontFeatures: interop.Pointer | interop.Reference<OH_Drawing_FontFeatures> | ArrayBufferLike | ArrayBufferView | OH_Drawing_FontFeatures | null, textWidth: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_FontMeasureText(font: interop.Pointer | interop.Reference<OH_Drawing_Font> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Font | null, text: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, byteLength: number, encoding: OH_Drawing_TextEncoding, bounds: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null, textWidth: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_FontMeasureTextWithBrushOrPen(font: interop.Pointer | interop.Reference<OH_Drawing_Font> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Font | null, text: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, byteLength: number, encoding: OH_Drawing_TextEncoding, brush: interop.Pointer | interop.Reference<OH_Drawing_Brush> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Brush | null, pen: interop.Pointer | interop.Reference<OH_Drawing_Pen> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Pen | null, bounds: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null, textWidth: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

interface OH_Drawing_FontMgr {
}
declare var OH_Drawing_FontMgr: interop.StructType<OH_Drawing_FontMgr>;

declare function OH_Drawing_FontMgrCreate(): interop.Pointer | interop.Reference<OH_Drawing_FontMgr> | null;

declare function OH_Drawing_FontMgrCreateFontStyleSet(drawingFontMgr: interop.Pointer | interop.Reference<OH_Drawing_FontMgr> | ArrayBufferLike | ArrayBufferView | OH_Drawing_FontMgr | null, index: number): interop.Pointer | interop.Reference<OH_Drawing_FontStyleSet> | null;

declare function OH_Drawing_FontMgrDestroy(drawingFontMgr: interop.Pointer | interop.Reference<OH_Drawing_FontMgr> | ArrayBufferLike | ArrayBufferView | OH_Drawing_FontMgr | null): void;

declare function OH_Drawing_FontMgrDestroyFamilyName(familyName: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function OH_Drawing_FontMgrDestroyFontStyleSet(drawingFontStyleSet: interop.Pointer | interop.Reference<OH_Drawing_FontStyleSet> | ArrayBufferLike | ArrayBufferView | OH_Drawing_FontStyleSet | null): void;

declare function OH_Drawing_FontMgrGetFamilyCount(drawingFontMgr: interop.Pointer | interop.Reference<OH_Drawing_FontMgr> | ArrayBufferLike | ArrayBufferView | OH_Drawing_FontMgr | null): number;

declare function OH_Drawing_FontMgrGetFamilyName(drawingFontMgr: interop.Pointer | interop.Reference<OH_Drawing_FontMgr> | ArrayBufferLike | ArrayBufferView | OH_Drawing_FontMgr | null, index: number): interop.Pointer | interop.Reference<any> | null;

declare function OH_Drawing_FontMgrMatchFamily(drawingFontMgr: interop.Pointer | interop.Reference<OH_Drawing_FontMgr> | ArrayBufferLike | ArrayBufferView | OH_Drawing_FontMgr | null, familyName: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<OH_Drawing_FontStyleSet> | null;

declare function OH_Drawing_FontMgrMatchFamilyStyle(drawingFontMgr: interop.Pointer | interop.Reference<OH_Drawing_FontMgr> | ArrayBufferLike | ArrayBufferView | OH_Drawing_FontMgr | null, familyName: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, fontStyle: OH_Drawing_FontStyleStruct): interop.Pointer | interop.Reference<OH_Drawing_Typeface> | null;

declare function OH_Drawing_FontMgrMatchFamilyStyleCharacter(drawingFontMgr: interop.Pointer | interop.Reference<OH_Drawing_FontMgr> | ArrayBufferLike | ArrayBufferView | OH_Drawing_FontMgr | null, familyName: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, fontStyle: OH_Drawing_FontStyleStruct, bcp47: interop.Reference<string | null>, bcp47Count: number, character: number): interop.Pointer | interop.Reference<OH_Drawing_Typeface> | null;

interface OH_Drawing_FontParser {
}
declare var OH_Drawing_FontParser: interop.StructType<OH_Drawing_FontParser>;

declare function OH_Drawing_FontParserGetFontByName(fontParser: interop.Pointer | interop.Reference<OH_Drawing_FontParser> | ArrayBufferLike | ArrayBufferView | OH_Drawing_FontParser | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<OH_Drawing_FontDescriptor> | null;

declare function OH_Drawing_FontParserGetSystemFontList(fontParser: interop.Pointer | interop.Reference<OH_Drawing_FontParser> | ArrayBufferLike | ArrayBufferView | OH_Drawing_FontParser | null, num: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null;

declare function OH_Drawing_FontSetBaselineSnap(font: interop.Pointer | interop.Reference<OH_Drawing_Font> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Font | null, baselineSnap: boolean): void;

declare function OH_Drawing_FontSetEdging(font: interop.Pointer | interop.Reference<OH_Drawing_Font> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Font | null, fontEdging: OH_Drawing_FontEdging): void;

declare function OH_Drawing_FontSetEmbeddedBitmaps(font: interop.Pointer | interop.Reference<OH_Drawing_Font> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Font | null, isEmbeddedBitmaps: boolean): void;

declare function OH_Drawing_FontSetFakeBoldText(font: interop.Pointer | interop.Reference<OH_Drawing_Font> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Font | null, isFakeBoldText: boolean): void;

declare function OH_Drawing_FontSetForceAutoHinting(font: interop.Pointer | interop.Reference<OH_Drawing_Font> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Font | null, isForceAutoHinting: boolean): void;

declare function OH_Drawing_FontSetHinting(font: interop.Pointer | interop.Reference<OH_Drawing_Font> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Font | null, fontHinting: OH_Drawing_FontHinting): void;

declare function OH_Drawing_FontSetLinearText(font: interop.Pointer | interop.Reference<OH_Drawing_Font> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Font | null, isLinearText: boolean): void;

declare function OH_Drawing_FontSetScaleX(font: interop.Pointer | interop.Reference<OH_Drawing_Font> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Font | null, scaleX: number): void;

declare function OH_Drawing_FontSetSubpixel(font: interop.Pointer | interop.Reference<OH_Drawing_Font> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Font | null, isSubpixel: boolean): void;

declare function OH_Drawing_FontSetTextSize(font: interop.Pointer | interop.Reference<OH_Drawing_Font> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Font | null, textSize: number): void;

declare function OH_Drawing_FontSetTextSkewX(font: interop.Pointer | interop.Reference<OH_Drawing_Font> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Font | null, skewX: number): void;

declare function OH_Drawing_FontSetThemeFontFollowed(font: interop.Pointer | interop.Reference<OH_Drawing_Font> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Font | null, followed: boolean): OH_Drawing_ErrorCode;

declare function OH_Drawing_FontSetTypeface(font: interop.Pointer | interop.Reference<OH_Drawing_Font> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Font | null, typeface: interop.Pointer | interop.Reference<OH_Drawing_Typeface> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Typeface | null): void;

declare const enum OH_Drawing_FontStyle {

	NORMAL = 0,

	ITALIC = 1,

	OBLIQUE = 2
}

interface OH_Drawing_FontStyleSet {
}
declare var OH_Drawing_FontStyleSet: interop.StructType<OH_Drawing_FontStyleSet>;

declare function OH_Drawing_FontStyleSetCount(fontStyleSet: interop.Pointer | interop.Reference<OH_Drawing_FontStyleSet> | ArrayBufferLike | ArrayBufferView | OH_Drawing_FontStyleSet | null): number;

declare function OH_Drawing_FontStyleSetCreateTypeface(fontStyleSet: interop.Pointer | interop.Reference<OH_Drawing_FontStyleSet> | ArrayBufferLike | ArrayBufferView | OH_Drawing_FontStyleSet | null, index: number): interop.Pointer | interop.Reference<OH_Drawing_Typeface> | null;

declare function OH_Drawing_FontStyleSetFreeStyleName(styleName: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): void;

declare function OH_Drawing_FontStyleSetGetStyle(fontStyleSet: interop.Pointer | interop.Reference<OH_Drawing_FontStyleSet> | ArrayBufferLike | ArrayBufferView | OH_Drawing_FontStyleSet | null, index: number, styleName: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_FontStyleStruct;

declare function OH_Drawing_FontStyleSetMatchStyle(fontStyleSet: interop.Pointer | interop.Reference<OH_Drawing_FontStyleSet> | ArrayBufferLike | ArrayBufferView | OH_Drawing_FontStyleSet | null, fontStyleStruct: OH_Drawing_FontStyleStruct): interop.Pointer | interop.Reference<OH_Drawing_Typeface> | null;

interface OH_Drawing_FontStyleStruct {
	weight: OH_Drawing_FontWeight;
	width: OH_Drawing_FontWidth;
	slant: OH_Drawing_FontStyle;
}
declare var OH_Drawing_FontStyleStruct: interop.StructType<OH_Drawing_FontStyleStruct>;

declare function OH_Drawing_FontTextToGlyphs(font: interop.Pointer | interop.Reference<OH_Drawing_Font> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Font | null, text: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, byteLength: number, encoding: OH_Drawing_TextEncoding, glyphs: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, maxGlyphCount: number): number;

interface OH_Drawing_FontVariationAxis {
}
declare var OH_Drawing_FontVariationAxis: interop.StructType<OH_Drawing_FontVariationAxis>;

declare const enum OH_Drawing_FontVariationAxisAttributeId {

	S_KEY = 0,

	D_MIN_VALUE = 1,

	D_MAX_VALUE = 2,

	D_DEFAULT_VALUE = 3,

	I_FLAGS = 4,

	S_NAME = 5,

	S_LOCAL_NAME = 6
}

interface OH_Drawing_FontVariationInstance {
}
declare var OH_Drawing_FontVariationInstance: interop.StructType<OH_Drawing_FontVariationInstance>;

declare const enum OH_Drawing_FontVariationInstanceAttributeId {

	NAME = 0,

	LOCAL_NAME = 1
}

interface OH_Drawing_FontVariationInstanceCoordinate {
	axisKey: interop.Pointer | interop.Reference<any> | null;
	value: number;
}
declare var OH_Drawing_FontVariationInstanceCoordinate: interop.StructType<OH_Drawing_FontVariationInstanceCoordinate>;

declare const enum OH_Drawing_FontWeight {

	WEIGHT_100 = 0,

	WEIGHT_200 = 1,

	WEIGHT_300 = 2,

	WEIGHT_400 = 3,

	WEIGHT_500 = 4,

	WEIGHT_600 = 5,

	WEIGHT_700 = 6,

	WEIGHT_800 = 7,

	WEIGHT_900 = 8
}

declare const enum OH_Drawing_FontWidth {

	ULTRA_CONDENSED = 1,

	EXTRA_CONDENSED = 2,

	CONDENSED = 3,

	SEMI_CONDENSED = 4,

	NORMAL = 5,

	SEMI_EXPANDED = 6,

	EXPANDED = 7,

	EXTRA_EXPANDED = 8,

	ULTRA_EXPANDED = 9
}

interface OH_Drawing_Font_Metrics {
	flags: number;
	top: number;
	ascent: number;
	descent: number;
	bottom: number;
	leading: number;
	avgCharWidth: number;
	maxCharWidth: number;
	xMin: number;
	xMax: number;
	xHeight: number;
	capHeight: number;
	underlineThickness: number;
	underlinePosition: number;
	strikeoutThickness: number;
	strikeoutPosition: number;
}
declare var OH_Drawing_Font_Metrics: interop.StructType<OH_Drawing_Font_Metrics>;

declare function OH_Drawing_GetAffinityFromPositionAndAffinity(positionAndAffinity: interop.Pointer | interop.Reference<OH_Drawing_PositionAndAffinity> | ArrayBufferLike | ArrayBufferView | OH_Drawing_PositionAndAffinity | null): number;

declare function OH_Drawing_GetBottomFromTextBox(textbox: interop.Pointer | interop.Reference<OH_Drawing_TextBox> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextBox | null, index: number): number;

declare function OH_Drawing_GetDrawingArraySize(drawingArray: interop.Pointer | interop.Reference<OH_Drawing_Array> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Array | null): number;

declare function OH_Drawing_GetEndFromRange(range: interop.Pointer | interop.Reference<OH_Drawing_Range> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Range | null): number;

declare function OH_Drawing_GetFontCollectionGlobalInstance(): interop.Pointer | interop.Reference<OH_Drawing_FontCollection> | null;

declare function OH_Drawing_GetFontCountFromBuffer(fontBuffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, length: number): number;

declare function OH_Drawing_GetFontCountFromFile(fontSrc: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_Drawing_GetFontDescriptorByFullName(fullName: interop.Pointer | interop.Reference<OH_Drawing_String> | ArrayBufferLike | ArrayBufferView | OH_Drawing_String | null, fontType: OH_Drawing_SystemFontType): interop.Pointer | interop.Reference<OH_Drawing_FontDescriptor> | null;

declare function OH_Drawing_GetFontFullDescriptorAttributeArray(descriptor: interop.Pointer | interop.Reference<OH_Drawing_FontFullDescriptor> | ArrayBufferLike | ArrayBufferView | OH_Drawing_FontFullDescriptor | null, id: OH_Drawing_FontFullDescriptorAttributeId): interop.Pointer | interop.Reference<OH_Drawing_Array> | null;

declare function OH_Drawing_GetFontFullDescriptorAttributeBool(descriptor: interop.Pointer | interop.Reference<OH_Drawing_FontFullDescriptor> | ArrayBufferLike | ArrayBufferView | OH_Drawing_FontFullDescriptor | null, id: OH_Drawing_FontFullDescriptorAttributeId, value: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_GetFontFullDescriptorAttributeInt(descriptor: interop.Pointer | interop.Reference<OH_Drawing_FontFullDescriptor> | ArrayBufferLike | ArrayBufferView | OH_Drawing_FontFullDescriptor | null, id: OH_Drawing_FontFullDescriptorAttributeId, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_GetFontFullDescriptorAttributeString(descriptor: interop.Pointer | interop.Reference<OH_Drawing_FontFullDescriptor> | ArrayBufferLike | ArrayBufferView | OH_Drawing_FontFullDescriptor | null, id: OH_Drawing_FontFullDescriptorAttributeId, str: interop.Pointer | interop.Reference<OH_Drawing_String> | ArrayBufferLike | ArrayBufferView | OH_Drawing_String | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_GetFontFullDescriptorByFullName(fullName: interop.Pointer | interop.Reference<OH_Drawing_String> | ArrayBufferLike | ArrayBufferView | OH_Drawing_String | null, fontType: OH_Drawing_SystemFontType): interop.Pointer | interop.Reference<OH_Drawing_FontFullDescriptor> | null;

declare function OH_Drawing_GetFontFullDescriptorByIndex(descriptorArray: interop.Pointer | interop.Reference<OH_Drawing_Array> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Array | null, index: number): interop.Pointer | interop.Reference<OH_Drawing_FontFullDescriptor> | null;

declare function OH_Drawing_GetFontFullDescriptorsFromPath(path: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<OH_Drawing_Array> | null;

declare function OH_Drawing_GetFontFullDescriptorsFromStream(data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number): interop.Pointer | interop.Reference<OH_Drawing_Array> | null;

declare function OH_Drawing_GetFontPathsByType(fontType: OH_Drawing_SystemFontType, pathCount: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<OH_Drawing_String> | null;

declare function OH_Drawing_GetFontUnicodeArrayFromBuffer(fontBuffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, length: number, index: number, unicodeArray: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<number> | null> | ArrayBufferLike | ArrayBufferView | null, arrayLength: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_GetFontUnicodeArrayFromFile(fontSrc: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, index: number, unicodeArray: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<number> | null> | ArrayBufferLike | ArrayBufferView | null, arrayLength: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_GetFontVariationAxisAttributeDouble(variationAxis: interop.Pointer | interop.Reference<OH_Drawing_FontVariationAxis> | ArrayBufferLike | ArrayBufferView | OH_Drawing_FontVariationAxis | null, id: OH_Drawing_FontVariationAxisAttributeId, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_GetFontVariationAxisAttributeInt(variationAxis: interop.Pointer | interop.Reference<OH_Drawing_FontVariationAxis> | ArrayBufferLike | ArrayBufferView | OH_Drawing_FontVariationAxis | null, id: OH_Drawing_FontVariationAxisAttributeId, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_GetFontVariationAxisAttributeStr(variationAxis: interop.Pointer | interop.Reference<OH_Drawing_FontVariationAxis> | ArrayBufferLike | ArrayBufferView | OH_Drawing_FontVariationAxis | null, id: OH_Drawing_FontVariationAxisAttributeId, str: interop.Pointer | interop.Reference<OH_Drawing_String> | ArrayBufferLike | ArrayBufferView | OH_Drawing_String | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_GetFontVariationAxisByIndex(array: interop.Pointer | interop.Reference<OH_Drawing_Array> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Array | null, index: number): interop.Pointer | interop.Reference<OH_Drawing_FontVariationAxis> | null;

declare function OH_Drawing_GetFontVariationInstanceAttributeStr(variationInstance: interop.Pointer | interop.Reference<OH_Drawing_FontVariationInstance> | ArrayBufferLike | ArrayBufferView | OH_Drawing_FontVariationInstance | null, id: OH_Drawing_FontVariationInstanceAttributeId, str: interop.Pointer | interop.Reference<OH_Drawing_String> | ArrayBufferLike | ArrayBufferView | OH_Drawing_String | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_GetFontVariationInstanceByIndex(array: interop.Pointer | interop.Reference<OH_Drawing_Array> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Array | null, index: number): interop.Pointer | interop.Reference<OH_Drawing_FontVariationInstance> | null;

declare function OH_Drawing_GetFontVariationInstanceCoordinate(variationInstance: interop.Pointer | interop.Reference<OH_Drawing_FontVariationInstance> | ArrayBufferLike | ArrayBufferView | OH_Drawing_FontVariationInstance | null, arrayLength: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<OH_Drawing_FontVariationInstanceCoordinate> | null;

declare function OH_Drawing_GetLeftFromTextBox(textbox: interop.Pointer | interop.Reference<OH_Drawing_TextBox> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextBox | null, index: number): number;

declare function OH_Drawing_GetPositionFromPositionAndAffinity(positionAndAffinity: interop.Pointer | interop.Reference<OH_Drawing_PositionAndAffinity> | ArrayBufferLike | ArrayBufferView | OH_Drawing_PositionAndAffinity | null): number;

declare function OH_Drawing_GetRangeByArrayIndex(array: interop.Pointer | interop.Reference<OH_Drawing_Array> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Array | null, index: number): interop.Pointer | interop.Reference<OH_Drawing_Range> | null;

declare function OH_Drawing_GetRightFromTextBox(textbox: interop.Pointer | interop.Reference<OH_Drawing_TextBox> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextBox | null, index: number): number;

declare function OH_Drawing_GetRunByIndex(runs: interop.Pointer | interop.Reference<OH_Drawing_Array> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Array | null, index: number): interop.Pointer | interop.Reference<OH_Drawing_Run> | null;

declare function OH_Drawing_GetRunFont(run: interop.Pointer | interop.Reference<OH_Drawing_Run> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Run | null): interop.Pointer | interop.Reference<OH_Drawing_Font> | null;

declare function OH_Drawing_GetRunGlyphAdvanceByIndex(advances: interop.Pointer | interop.Reference<OH_Drawing_Array> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Array | null, index: number): interop.Pointer | interop.Reference<OH_Drawing_Point> | null;

declare function OH_Drawing_GetRunGlyphAdvances(run: interop.Pointer | interop.Reference<OH_Drawing_Run> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Run | null, start: number, length: number): interop.Pointer | interop.Reference<OH_Drawing_Array> | null;

declare function OH_Drawing_GetRunGlyphCount(run: interop.Pointer | interop.Reference<OH_Drawing_Run> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Run | null): number;

declare function OH_Drawing_GetRunGlyphs(run: interop.Pointer | interop.Reference<OH_Drawing_Run> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Run | null, start: number, length: number): interop.Pointer | interop.Reference<OH_Drawing_Array> | null;

declare function OH_Drawing_GetRunGlyphsByIndex(glyphs: interop.Pointer | interop.Reference<OH_Drawing_Array> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Array | null, index: number): number;

declare function OH_Drawing_GetRunImageBounds(run: interop.Pointer | interop.Reference<OH_Drawing_Run> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Run | null): interop.Pointer | interop.Reference<OH_Drawing_Rect> | null;

declare function OH_Drawing_GetRunPositions(run: interop.Pointer | interop.Reference<OH_Drawing_Run> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Run | null, start: number, length: number): interop.Pointer | interop.Reference<OH_Drawing_Array> | null;

declare function OH_Drawing_GetRunPositionsByIndex(positions: interop.Pointer | interop.Reference<OH_Drawing_Array> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Array | null, index: number): interop.Pointer | interop.Reference<OH_Drawing_Point> | null;

declare function OH_Drawing_GetRunStringIndices(run: interop.Pointer | interop.Reference<OH_Drawing_Run> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Run | null, start: number, length: number): interop.Pointer | interop.Reference<OH_Drawing_Array> | null;

declare function OH_Drawing_GetRunStringIndicesByIndex(stringIndices: interop.Pointer | interop.Reference<OH_Drawing_Array> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Array | null, index: number): number;

declare function OH_Drawing_GetRunStringRange(run: interop.Pointer | interop.Reference<OH_Drawing_Run> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Run | null, location: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, length: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

declare function OH_Drawing_GetRunTextDirection(run: interop.Pointer | interop.Reference<OH_Drawing_Run> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Run | null): OH_Drawing_TextDirection;

declare function OH_Drawing_GetRunTypographicBounds(run: interop.Pointer | interop.Reference<OH_Drawing_Run> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Run | null, ascent: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, descent: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, leading: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_Drawing_GetSizeOfTextBox(textBox: interop.Pointer | interop.Reference<OH_Drawing_TextBox> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextBox | null): number;

declare function OH_Drawing_GetStartFromRange(range: interop.Pointer | interop.Reference<OH_Drawing_Range> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Range | null): number;

declare function OH_Drawing_GetSystemFontConfigInfo(errorCode: interop.Pointer | interop.Reference<OH_Drawing_FontConfigInfoErrorCode> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<OH_Drawing_FontConfigInfo> | null;

declare function OH_Drawing_GetSystemFontFullNameByIndex(fullNameArray: interop.Pointer | interop.Reference<OH_Drawing_Array> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Array | null, index: number): interop.Pointer | interop.Reference<OH_Drawing_String> | null;

declare function OH_Drawing_GetSystemFontFullNamesByType(fontType: OH_Drawing_SystemFontType): interop.Pointer | interop.Reference<OH_Drawing_Array> | null;

declare function OH_Drawing_GetTextDirectionFromTextBox(textbox: interop.Pointer | interop.Reference<OH_Drawing_TextBox> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextBox | null, index: number): number;

declare function OH_Drawing_GetTextLineByIndex(lines: interop.Pointer | interop.Reference<OH_Drawing_Array> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Array | null, index: number): interop.Pointer | interop.Reference<OH_Drawing_TextLine> | null;

declare function OH_Drawing_GetTextStyleAttributeDouble(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null, id: OH_Drawing_TextStyleAttributeId, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_GetTextStyleAttributeInt(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null, id: OH_Drawing_TextStyleAttributeId, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_GetTextTabAlignment(tab: interop.Pointer | interop.Reference<OH_Drawing_TextTab> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextTab | null): OH_Drawing_TextAlign;

declare function OH_Drawing_GetTextTabLocation(tab: interop.Pointer | interop.Reference<OH_Drawing_TextTab> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextTab | null): number;

declare function OH_Drawing_GetTopFromTextBox(textbox: interop.Pointer | interop.Reference<OH_Drawing_TextBox> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextBox | null, index: number): number;

declare function OH_Drawing_GetTypographyStyleAttributeBool(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null, id: OH_Drawing_TypographyStyleAttributeId, value: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_GetTypographyStyleAttributeDouble(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null, id: OH_Drawing_TypographyStyleAttributeId, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_GetTypographyStyleAttributeInt(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null, id: OH_Drawing_TypographyStyleAttributeId, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

interface OH_Drawing_GpuContext {
}
declare var OH_Drawing_GpuContext: interop.StructType<OH_Drawing_GpuContext>;

declare function OH_Drawing_GpuContextCreate(): interop.Pointer | interop.Reference<OH_Drawing_GpuContext> | null;

declare function OH_Drawing_GpuContextCreateFromGL(gpuContextOptions: OH_Drawing_GpuContextOptions): interop.Pointer | interop.Reference<OH_Drawing_GpuContext> | null;

declare function OH_Drawing_GpuContextDestroy(gpuContext: interop.Pointer | interop.Reference<OH_Drawing_GpuContext> | ArrayBufferLike | ArrayBufferView | OH_Drawing_GpuContext | null): void;

interface OH_Drawing_GpuContextOptions {
	allowPathMaskCaching: boolean;
}
declare var OH_Drawing_GpuContextOptions: interop.StructType<OH_Drawing_GpuContextOptions>;

interface OH_Drawing_Image {
}
declare var OH_Drawing_Image: interop.StructType<OH_Drawing_Image>;

declare function OH_Drawing_ImageBuildFromBitmap(image: interop.Pointer | interop.Reference<OH_Drawing_Image> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Image | null, bitmap: interop.Pointer | interop.Reference<OH_Drawing_Bitmap> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Bitmap | null): boolean;

declare function OH_Drawing_ImageCreate(): interop.Pointer | interop.Reference<OH_Drawing_Image> | null;

declare function OH_Drawing_ImageDestroy(image: interop.Pointer | interop.Reference<OH_Drawing_Image> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Image | null): void;

interface OH_Drawing_ImageFilter {
}
declare var OH_Drawing_ImageFilter: interop.StructType<OH_Drawing_ImageFilter>;

declare function OH_Drawing_ImageFilterCreateBlur(sigmaX: number, sigmaY: number, tileMode: OH_Drawing_TileMode, imageFilter: interop.Pointer | interop.Reference<OH_Drawing_ImageFilter> | ArrayBufferLike | ArrayBufferView | OH_Drawing_ImageFilter | null): interop.Pointer | interop.Reference<OH_Drawing_ImageFilter> | null;

declare function OH_Drawing_ImageFilterCreateBlurWithCrop(sigmaX: number, sigmaY: number, tileMode: OH_Drawing_TileMode, input: interop.Pointer | interop.Reference<OH_Drawing_ImageFilter> | ArrayBufferLike | ArrayBufferView | OH_Drawing_ImageFilter | null, rect: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null): interop.Pointer | interop.Reference<OH_Drawing_ImageFilter> | null;

declare function OH_Drawing_ImageFilterCreateFromColorFilter(colorFilter: interop.Pointer | interop.Reference<OH_Drawing_ColorFilter> | ArrayBufferLike | ArrayBufferView | OH_Drawing_ColorFilter | null, imageFilter: interop.Pointer | interop.Reference<OH_Drawing_ImageFilter> | ArrayBufferLike | ArrayBufferView | OH_Drawing_ImageFilter | null): interop.Pointer | interop.Reference<OH_Drawing_ImageFilter> | null;

declare function OH_Drawing_ImageFilterCreateFromShaderEffect(shaderEffect: interop.Pointer | interop.Reference<OH_Drawing_ShaderEffect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_ShaderEffect | null): interop.Pointer | interop.Reference<OH_Drawing_ImageFilter> | null;

declare function OH_Drawing_ImageFilterCreateOffset(x: number, y: number, imageFilter: interop.Pointer | interop.Reference<OH_Drawing_ImageFilter> | ArrayBufferLike | ArrayBufferView | OH_Drawing_ImageFilter | null): interop.Pointer | interop.Reference<OH_Drawing_ImageFilter> | null;

declare function OH_Drawing_ImageFilterDestroy(imageFilter: interop.Pointer | interop.Reference<OH_Drawing_ImageFilter> | ArrayBufferLike | ArrayBufferView | OH_Drawing_ImageFilter | null): void;

declare function OH_Drawing_ImageGetHeight(image: interop.Pointer | interop.Reference<OH_Drawing_Image> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Image | null): number;

declare function OH_Drawing_ImageGetImageInfo(image: interop.Pointer | interop.Reference<OH_Drawing_Image> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Image | null, imageInfo: interop.Pointer | interop.Reference<OH_Drawing_Image_Info> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Image_Info | null): void;

declare function OH_Drawing_ImageGetWidth(image: interop.Pointer | interop.Reference<OH_Drawing_Image> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Image | null): number;

interface OH_Drawing_Image_Info {
	width: number;
	height: number;
	colorType: OH_Drawing_ColorFormat;
	alphaType: OH_Drawing_AlphaFormat;
}
declare var OH_Drawing_Image_Info: interop.StructType<OH_Drawing_Image_Info>;

declare function OH_Drawing_IsFontSupportedFromBuffer(data: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, dataLength: number): boolean;

declare function OH_Drawing_IsFontSupportedFromPath(path: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): boolean;

interface OH_Drawing_Lattice {
}
declare var OH_Drawing_Lattice: interop.StructType<OH_Drawing_Lattice>;

declare function OH_Drawing_LatticeCreate(xDivs: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, yDivs: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, xCount: number, yCount: number, bounds: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null, rectTypes: interop.Pointer | interop.Reference<OH_Drawing_LatticeRectType> | ArrayBufferLike | ArrayBufferView | null, rectTypeCount: number, colors: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, colorCount: number, lattice: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_Drawing_Lattice> | null> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_LatticeDestroy(lattice: interop.Pointer | interop.Reference<OH_Drawing_Lattice> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Lattice | null): OH_Drawing_ErrorCode;

declare const enum OH_Drawing_LatticeRectType {

	TRANSPARENT = 0,

	FIXED_COLOR = 1
}

declare const enum OH_Drawing_LineHeightStyle {

	SIZE = 0,

	HEIGHT = 1
}

interface OH_Drawing_LineMetrics {
	ascender: number;
	descender: number;
	capHeight: number;
	xHeight: number;
	width: number;
	height: number;
	x: number;
	y: number;
	startIndex: number;
	endIndex: number;
	firstCharMetrics: OH_Drawing_Font_Metrics;
}
declare var OH_Drawing_LineMetrics: interop.StructType<OH_Drawing_LineMetrics>;

declare function OH_Drawing_LineMetricsGetSize(lineMetrics: interop.Pointer | interop.Reference<OH_Drawing_LineMetrics> | ArrayBufferLike | ArrayBufferView | OH_Drawing_LineMetrics | null): number;

interface OH_Drawing_LineTypography {
}
declare var OH_Drawing_LineTypography: interop.StructType<OH_Drawing_LineTypography>;

declare function OH_Drawing_LineTypographyCreateLine(lineTypography: interop.Pointer | interop.Reference<OH_Drawing_LineTypography> | ArrayBufferLike | ArrayBufferView | OH_Drawing_LineTypography | null, startIndex: number, count: number): interop.Pointer | interop.Reference<OH_Drawing_TextLine> | null;

declare function OH_Drawing_LineTypographyGetLineBreak(lineTypography: interop.Pointer | interop.Reference<OH_Drawing_LineTypography> | ArrayBufferLike | ArrayBufferView | OH_Drawing_LineTypography | null, startIndex: number, width: number): number;

interface OH_Drawing_MaskFilter {
}
declare var OH_Drawing_MaskFilter: interop.StructType<OH_Drawing_MaskFilter>;

declare function OH_Drawing_MaskFilterCreateBlur(blurType: OH_Drawing_BlurType, sigma: number, respectCTM: boolean): interop.Pointer | interop.Reference<OH_Drawing_MaskFilter> | null;

declare function OH_Drawing_MaskFilterDestroy(maskFilter: interop.Pointer | interop.Reference<OH_Drawing_MaskFilter> | ArrayBufferLike | ArrayBufferView | OH_Drawing_MaskFilter | null): void;

declare function OH_Drawing_MatchFontDescriptors(desc: interop.Pointer | interop.Reference<OH_Drawing_FontDescriptor> | ArrayBufferLike | ArrayBufferView | OH_Drawing_FontDescriptor | null, num: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<OH_Drawing_FontDescriptor> | null;

interface OH_Drawing_Matrix {
}
declare var OH_Drawing_Matrix: interop.StructType<OH_Drawing_Matrix>;

declare function OH_Drawing_MatrixConcat(total: interop.Pointer | interop.Reference<OH_Drawing_Matrix> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Matrix | null, a: interop.Pointer | interop.Reference<OH_Drawing_Matrix> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Matrix | null, b: interop.Pointer | interop.Reference<OH_Drawing_Matrix> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Matrix | null): void;

declare function OH_Drawing_MatrixCopy(matrix: interop.Pointer | interop.Reference<OH_Drawing_Matrix> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Matrix | null): interop.Pointer | interop.Reference<OH_Drawing_Matrix> | null;

declare function OH_Drawing_MatrixCreate(): interop.Pointer | interop.Reference<OH_Drawing_Matrix> | null;

declare function OH_Drawing_MatrixCreateRotation(deg: number, x: number, y: number): interop.Pointer | interop.Reference<OH_Drawing_Matrix> | null;

declare function OH_Drawing_MatrixCreateScale(sx: number, sy: number, px: number, py: number): interop.Pointer | interop.Reference<OH_Drawing_Matrix> | null;

declare function OH_Drawing_MatrixCreateTranslation(dx: number, dy: number): interop.Pointer | interop.Reference<OH_Drawing_Matrix> | null;

declare function OH_Drawing_MatrixDestroy(matrix: interop.Pointer | interop.Reference<OH_Drawing_Matrix> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Matrix | null): void;

declare function OH_Drawing_MatrixGetAll(matrix: interop.Pointer | interop.Reference<OH_Drawing_Matrix> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Matrix | null, value: number[]): OH_Drawing_ErrorCode;

declare function OH_Drawing_MatrixGetValue(matrix: interop.Pointer | interop.Reference<OH_Drawing_Matrix> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Matrix | null, index: number): number;

declare function OH_Drawing_MatrixInvert(matrix: interop.Pointer | interop.Reference<OH_Drawing_Matrix> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Matrix | null, inverse: interop.Pointer | interop.Reference<OH_Drawing_Matrix> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Matrix | null): boolean;

declare function OH_Drawing_MatrixIsAffine(matrix: interop.Pointer | interop.Reference<OH_Drawing_Matrix> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Matrix | null, isAffine: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_MatrixIsEqual(matrix: interop.Pointer | interop.Reference<OH_Drawing_Matrix> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Matrix | null, other: interop.Pointer | interop.Reference<OH_Drawing_Matrix> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Matrix | null): boolean;

declare function OH_Drawing_MatrixIsIdentity(matrix: interop.Pointer | interop.Reference<OH_Drawing_Matrix> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Matrix | null): boolean;

declare function OH_Drawing_MatrixMapPoints(matrix: interop.Pointer | interop.Reference<OH_Drawing_Matrix> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Matrix | null, src: interop.Pointer | interop.Reference<OH_Drawing_Point2D> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Point2D | null, dst: interop.Pointer | interop.Reference<OH_Drawing_Point2D> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Point2D | null, count: number): void;

declare function OH_Drawing_MatrixMapRect(matrix: interop.Pointer | interop.Reference<OH_Drawing_Matrix> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Matrix | null, src: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null, dst: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null): boolean;

declare function OH_Drawing_MatrixPostRotate(matrix: interop.Pointer | interop.Reference<OH_Drawing_Matrix> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Matrix | null, degree: number, px: number, py: number): void;

declare function OH_Drawing_MatrixPostScale(matrix: interop.Pointer | interop.Reference<OH_Drawing_Matrix> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Matrix | null, sx: number, sy: number, px: number, py: number): void;

declare function OH_Drawing_MatrixPostTranslate(matrix: interop.Pointer | interop.Reference<OH_Drawing_Matrix> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Matrix | null, dx: number, dy: number): void;

declare function OH_Drawing_MatrixPreConcat(a: interop.Pointer | interop.Reference<OH_Drawing_Matrix> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Matrix | null, b: interop.Pointer | interop.Reference<OH_Drawing_Matrix> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Matrix | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_MatrixPreRotate(matrix: interop.Pointer | interop.Reference<OH_Drawing_Matrix> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Matrix | null, degree: number, px: number, py: number): void;

declare function OH_Drawing_MatrixPreScale(matrix: interop.Pointer | interop.Reference<OH_Drawing_Matrix> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Matrix | null, sx: number, sy: number, px: number, py: number): void;

declare function OH_Drawing_MatrixPreSkew(matrix: interop.Pointer | interop.Reference<OH_Drawing_Matrix> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Matrix | null, kx: number, ky: number, px: number, py: number): OH_Drawing_ErrorCode;

declare function OH_Drawing_MatrixPreTranslate(matrix: interop.Pointer | interop.Reference<OH_Drawing_Matrix> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Matrix | null, dx: number, dy: number): void;

declare function OH_Drawing_MatrixRectStaysRect(matrix: interop.Pointer | interop.Reference<OH_Drawing_Matrix> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Matrix | null, isRectStaysRect: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_MatrixReset(matrix: interop.Pointer | interop.Reference<OH_Drawing_Matrix> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Matrix | null): void;

declare function OH_Drawing_MatrixRotate(matrix: interop.Pointer | interop.Reference<OH_Drawing_Matrix> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Matrix | null, degree: number, px: number, py: number): void;

declare function OH_Drawing_MatrixScale(matrix: interop.Pointer | interop.Reference<OH_Drawing_Matrix> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Matrix | null, sx: number, sy: number, px: number, py: number): void;

declare function OH_Drawing_MatrixSetMatrix(matrix: interop.Pointer | interop.Reference<OH_Drawing_Matrix> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Matrix | null, scaleX: number, skewX: number, transX: number, skewY: number, scaleY: number, transY: number, persp0: number, persp1: number, persp2: number): void;

declare function OH_Drawing_MatrixSetPolyToPoly(matrix: interop.Pointer | interop.Reference<OH_Drawing_Matrix> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Matrix | null, src: interop.Pointer | interop.Reference<OH_Drawing_Point2D> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Point2D | null, dst: interop.Pointer | interop.Reference<OH_Drawing_Point2D> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Point2D | null, count: number): boolean;

declare function OH_Drawing_MatrixSetRectToRect(matrix: interop.Pointer | interop.Reference<OH_Drawing_Matrix> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Matrix | null, src: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null, dst: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null, stf: OH_Drawing_ScaleToFit): boolean;

declare function OH_Drawing_MatrixSetSinCos(matrix: interop.Pointer | interop.Reference<OH_Drawing_Matrix> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Matrix | null, sinValue: number, cosValue: number, px: number, py: number): OH_Drawing_ErrorCode;

declare function OH_Drawing_MatrixTranslate(matrix: interop.Pointer | interop.Reference<OH_Drawing_Matrix> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Matrix | null, dx: number, dy: number): void;

interface OH_Drawing_MemoryStream {
}
declare var OH_Drawing_MemoryStream: interop.StructType<OH_Drawing_MemoryStream>;

declare function OH_Drawing_MemoryStreamCreate(data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, length: number, copyData: boolean): interop.Pointer | interop.Reference<OH_Drawing_MemoryStream> | null;

declare function OH_Drawing_MemoryStreamDestroy(memoryStream: interop.Pointer | interop.Reference<OH_Drawing_MemoryStream> | ArrayBufferLike | ArrayBufferView | OH_Drawing_MemoryStream | null): void;

declare const enum OH_Drawing_MipmapMode {

	NONE = 0,

	NEAREST = 1,

	LINEAR = 2
}

interface OH_Drawing_Path {
}
declare var OH_Drawing_Path: interop.StructType<OH_Drawing_Path>;

declare function OH_Drawing_PathAddArc(path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, rect: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null, startAngle: number, sweepAngle: number): void;

declare function OH_Drawing_PathAddCircle(path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, x: number, y: number, radius: number, pathDirection: OH_Drawing_PathDirection): void;

declare const enum OH_Drawing_PathAddMode {

	APPEND = 0,

	EXTEND = 1
}

declare function OH_Drawing_PathAddOval(path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, rect: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null, pathDirection: OH_Drawing_PathDirection): void;

declare function OH_Drawing_PathAddOvalWithInitialPoint(path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, rect: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null, start: number, pathDirection: OH_Drawing_PathDirection): void;

declare function OH_Drawing_PathAddPath(path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, src: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, matrix: interop.Pointer | interop.Reference<OH_Drawing_Matrix> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Matrix | null): void;

declare function OH_Drawing_PathAddPathWithMatrixAndMode(path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, src: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, matrix: interop.Pointer | interop.Reference<OH_Drawing_Matrix> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Matrix | null, pathAddMode: OH_Drawing_PathAddMode): void;

declare function OH_Drawing_PathAddPathWithMode(path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, src: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, pathAddMode: OH_Drawing_PathAddMode): void;

declare function OH_Drawing_PathAddPathWithOffsetAndMode(path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, src: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, dx: number, dy: number, pathAddMode: OH_Drawing_PathAddMode): void;

declare function OH_Drawing_PathAddPolygon(path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, points: interop.Pointer | interop.Reference<OH_Drawing_Point2D> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Point2D | null, count: number, isClosed: boolean): void;

declare function OH_Drawing_PathAddRect(path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, left: number, top: number, right: number, bottom: number, pathDirection: OH_Drawing_PathDirection): void;

declare function OH_Drawing_PathAddRectWithInitialCorner(path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, rect: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null, pathDirection: OH_Drawing_PathDirection, start: number): void;

declare function OH_Drawing_PathAddRoundRect(path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, roundRect: interop.Pointer | interop.Reference<OH_Drawing_RoundRect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_RoundRect | null, pathDirection: OH_Drawing_PathDirection): void;

declare function OH_Drawing_PathApproximate(path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, acceptableError: number, vals: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, count: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_PathArcTo(path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, x1: number, y1: number, x2: number, y2: number, startDeg: number, sweepDeg: number): void;

declare function OH_Drawing_PathBuildFromSvgString(path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, str: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): boolean;

declare function OH_Drawing_PathClose(path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null): void;

declare function OH_Drawing_PathConicTo(path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, ctrlX: number, ctrlY: number, endX: number, endY: number, weight: number): void;

declare function OH_Drawing_PathContains(path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, x: number, y: number): boolean;

declare function OH_Drawing_PathCopy(path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null): interop.Pointer | interop.Reference<OH_Drawing_Path> | null;

declare function OH_Drawing_PathCreate(): interop.Pointer | interop.Reference<OH_Drawing_Path> | null;

declare function OH_Drawing_PathCubicTo(path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, ctrlX1: number, ctrlY1: number, ctrlX2: number, ctrlY2: number, endX: number, endY: number): void;

declare const enum OH_Drawing_PathDashStyle {

	TRANSLATE = 0,

	ROTATE = 1,

	MORPH = 2
}

declare function OH_Drawing_PathDestroy(path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null): void;

declare const enum OH_Drawing_PathDirection {

	CW = 0,

	CCW = 1
}

interface OH_Drawing_PathEffect {
}
declare var OH_Drawing_PathEffect: interop.StructType<OH_Drawing_PathEffect>;

declare function OH_Drawing_PathEffectDestroy(pathEffect: interop.Pointer | interop.Reference<OH_Drawing_PathEffect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_PathEffect | null): void;

declare const enum OH_Drawing_PathFillType {

	WINDING = 0,

	EVEN_ODD = 1,

	INVERSE_WINDING = 2,

	INVERSE_EVEN_ODD = 3
}

declare function OH_Drawing_PathGetBounds(path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, rect: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null): void;

declare function OH_Drawing_PathGetFillType(path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, pathFillType: interop.Pointer | interop.Reference<OH_Drawing_PathFillType> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_PathGetLength(path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, forceClosed: boolean): number;

declare function OH_Drawing_PathGetMatrix(path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, forceClosed: boolean, distance: number, matrix: interop.Pointer | interop.Reference<OH_Drawing_Matrix> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Matrix | null, flag: OH_Drawing_PathMeasureMatrixFlags): boolean;

declare function OH_Drawing_PathGetPositionTangent(path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, forceClosed: boolean, distance: number, position: interop.Pointer | interop.Reference<OH_Drawing_Point2D> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Point2D | null, tangent: interop.Pointer | interop.Reference<OH_Drawing_Point2D> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Point2D | null): boolean;

declare function OH_Drawing_PathGetSegment(path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, forceClosed: boolean, start: number, stop: number, startWithMoveTo: boolean, dst: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, result: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_PathInterpolate(path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, other: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, weight: number, success: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null, interpolatedPath: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_PathIsClosed(path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, forceClosed: boolean): boolean;

declare function OH_Drawing_PathIsEmpty(path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, isEmpty: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_PathIsInterpolate(path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, other: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, result: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_PathIsInverseFillType(path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, isInverse: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_PathIsRect(path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, rect: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null, isRect: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

interface OH_Drawing_PathIterator {
}
declare var OH_Drawing_PathIterator: interop.StructType<OH_Drawing_PathIterator>;

declare function OH_Drawing_PathIteratorCreate(path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, pathIterator: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_Drawing_PathIterator> | null> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_PathIteratorDestroy(pathIterator: interop.Pointer | interop.Reference<OH_Drawing_PathIterator> | ArrayBufferLike | ArrayBufferView | OH_Drawing_PathIterator | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_PathIteratorHasNext(pathIterator: interop.Pointer | interop.Reference<OH_Drawing_PathIterator> | ArrayBufferLike | ArrayBufferView | OH_Drawing_PathIterator | null, hasNext: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_PathIteratorNext(pathIterator: interop.Pointer | interop.Reference<OH_Drawing_PathIterator> | ArrayBufferLike | ArrayBufferView | OH_Drawing_PathIterator | null, points: interop.Pointer | interop.Reference<OH_Drawing_Point2D> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Point2D | null, count: number, offset: number, verb: interop.Pointer | interop.Reference<OH_Drawing_PathIteratorVerb> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_PathIteratorPeek(pathIterator: interop.Pointer | interop.Reference<OH_Drawing_PathIterator> | ArrayBufferLike | ArrayBufferView | OH_Drawing_PathIterator | null, verb: interop.Pointer | interop.Reference<OH_Drawing_PathIteratorVerb> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare const enum OH_Drawing_PathIteratorVerb {

	LINE = 1,

	QUAD = 2,

	CONIC = 3,

	CUBIC = 4,

	DONE = 1
}

declare function OH_Drawing_PathLineTo(path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, x: number, y: number): void;

declare const enum OH_Drawing_PathMeasureMatrixFlags {

	POSITION_MATRIX = 0,

	TANGENT_MATRIX = 1,

	POSITION_AND_TANGENT_MATRIX = 2
}

declare function OH_Drawing_PathMoveTo(path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, x: number, y: number): void;

declare function OH_Drawing_PathOffset(path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, dst: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, dx: number, dy: number): void;

declare function OH_Drawing_PathOp(path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, other: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, op: OH_Drawing_PathOpMode): boolean;

declare const enum OH_Drawing_PathOpMode {

	DIFFERENCE = 0,

	INTERSECT = 1,

	UNION = 2,

	XOR = 3,

	REVERSE_DIFFERENCE = 4
}

declare function OH_Drawing_PathQuadTo(path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, ctrlX: number, ctrlY: number, endX: number, endY: number): void;

declare function OH_Drawing_PathRConicTo(path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, ctrlX: number, ctrlY: number, endX: number, endY: number, weight: number): void;

declare function OH_Drawing_PathRCubicTo(path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, ctrlX1: number, ctrlY1: number, ctrlX2: number, ctrlY2: number, endX: number, endY: number): void;

declare function OH_Drawing_PathRLineTo(path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, x: number, y: number): void;

declare function OH_Drawing_PathRMoveTo(path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, x: number, y: number): void;

declare function OH_Drawing_PathRQuadTo(path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, ctrlX: number, ctrlY: number, endX: number, endY: number): void;

declare function OH_Drawing_PathReset(path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null): void;

declare function OH_Drawing_PathSetFillType(path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, pathFillType: OH_Drawing_PathFillType): void;

declare function OH_Drawing_PathSetPath(path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, other: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_PathToggleInverseFillType(path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_PathTransform(path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, matrix: interop.Pointer | interop.Reference<OH_Drawing_Matrix> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Matrix | null): void;

declare function OH_Drawing_PathTransformWithPerspectiveClip(src: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, matrix: interop.Pointer | interop.Reference<OH_Drawing_Matrix> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Matrix | null, dst: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, applyPerspectiveClip: boolean): void;

interface OH_Drawing_Pen {
}
declare var OH_Drawing_Pen: interop.StructType<OH_Drawing_Pen>;

declare function OH_Drawing_PenCopy(pen: interop.Pointer | interop.Reference<OH_Drawing_Pen> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Pen | null): interop.Pointer | interop.Reference<OH_Drawing_Pen> | null;

declare function OH_Drawing_PenCreate(): interop.Pointer | interop.Reference<OH_Drawing_Pen> | null;

declare function OH_Drawing_PenDestroy(pen: interop.Pointer | interop.Reference<OH_Drawing_Pen> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Pen | null): void;

declare function OH_Drawing_PenGetAlpha(pen: interop.Pointer | interop.Reference<OH_Drawing_Pen> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Pen | null): number;

declare function OH_Drawing_PenGetAlphaFloat(pen: interop.Pointer | interop.Reference<OH_Drawing_Pen> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Pen | null, a: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_PenGetBlueFloat(pen: interop.Pointer | interop.Reference<OH_Drawing_Pen> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Pen | null, b: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_PenGetCap(pen: interop.Pointer | interop.Reference<OH_Drawing_Pen> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Pen | null): OH_Drawing_PenLineCapStyle;

declare function OH_Drawing_PenGetColor(pen: interop.Pointer | interop.Reference<OH_Drawing_Pen> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Pen | null): number;

declare function OH_Drawing_PenGetFillPath(pen: interop.Pointer | interop.Reference<OH_Drawing_Pen> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Pen | null, src: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, dst: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, rect: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null, matrix: interop.Pointer | interop.Reference<OH_Drawing_Matrix> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Matrix | null): boolean;

declare function OH_Drawing_PenGetFilter(pen: interop.Pointer | interop.Reference<OH_Drawing_Pen> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Pen | null, filter: interop.Pointer | interop.Reference<OH_Drawing_Filter> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Filter | null): void;

declare function OH_Drawing_PenGetGreenFloat(pen: interop.Pointer | interop.Reference<OH_Drawing_Pen> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Pen | null, g: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_PenGetJoin(pen: interop.Pointer | interop.Reference<OH_Drawing_Pen> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Pen | null): OH_Drawing_PenLineJoinStyle;

declare function OH_Drawing_PenGetMiterLimit(pen: interop.Pointer | interop.Reference<OH_Drawing_Pen> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Pen | null): number;

declare function OH_Drawing_PenGetRedFloat(pen: interop.Pointer | interop.Reference<OH_Drawing_Pen> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Pen | null, r: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_PenGetWidth(pen: interop.Pointer | interop.Reference<OH_Drawing_Pen> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Pen | null): number;

declare function OH_Drawing_PenIsAntiAlias(pen: interop.Pointer | interop.Reference<OH_Drawing_Pen> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Pen | null): boolean;

declare const enum OH_Drawing_PenLineCapStyle {

	FLAT_CAP = 0,

	SQUARE_CAP = 1,

	ROUND_CAP = 2
}

declare const enum OH_Drawing_PenLineJoinStyle {

	MITER_JOIN = 0,

	ROUND_JOIN = 1,

	BEVEL_JOIN = 2
}

declare function OH_Drawing_PenReset(pen: interop.Pointer | interop.Reference<OH_Drawing_Pen> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Pen | null): void;

declare function OH_Drawing_PenSetAlpha(pen: interop.Pointer | interop.Reference<OH_Drawing_Pen> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Pen | null, alpha: number): void;

declare function OH_Drawing_PenSetAntiAlias(pen: interop.Pointer | interop.Reference<OH_Drawing_Pen> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Pen | null, antiAlias: boolean): void;

declare function OH_Drawing_PenSetBlendMode(pen: interop.Pointer | interop.Reference<OH_Drawing_Pen> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Pen | null, blendMode: OH_Drawing_BlendMode): void;

declare function OH_Drawing_PenSetCap(pen: interop.Pointer | interop.Reference<OH_Drawing_Pen> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Pen | null, capStyle: OH_Drawing_PenLineCapStyle): void;

declare function OH_Drawing_PenSetColor(pen: interop.Pointer | interop.Reference<OH_Drawing_Pen> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Pen | null, color: number): void;

declare function OH_Drawing_PenSetColor4f(pen: interop.Pointer | interop.Reference<OH_Drawing_Pen> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Pen | null, a: number, r: number, g: number, b: number, colorSpaceManager: interop.Pointer | interop.Reference<OH_NativeColorSpaceManager> | ArrayBufferLike | ArrayBufferView | OH_NativeColorSpaceManager | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_PenSetFilter(pen: interop.Pointer | interop.Reference<OH_Drawing_Pen> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Pen | null, filter: interop.Pointer | interop.Reference<OH_Drawing_Filter> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Filter | null): void;

declare function OH_Drawing_PenSetJoin(pen: interop.Pointer | interop.Reference<OH_Drawing_Pen> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Pen | null, joinStyle: OH_Drawing_PenLineJoinStyle): void;

declare function OH_Drawing_PenSetMiterLimit(pen: interop.Pointer | interop.Reference<OH_Drawing_Pen> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Pen | null, miter: number): void;

declare function OH_Drawing_PenSetPathEffect(pen: interop.Pointer | interop.Reference<OH_Drawing_Pen> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Pen | null, pathEffect: interop.Pointer | interop.Reference<OH_Drawing_PathEffect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_PathEffect | null): void;

declare function OH_Drawing_PenSetShaderEffect(pen: interop.Pointer | interop.Reference<OH_Drawing_Pen> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Pen | null, shaderEffect: interop.Pointer | interop.Reference<OH_Drawing_ShaderEffect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_ShaderEffect | null): void;

declare function OH_Drawing_PenSetShadowLayer(pen: interop.Pointer | interop.Reference<OH_Drawing_Pen> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Pen | null, shadowLayer: interop.Pointer | interop.Reference<OH_Drawing_ShadowLayer> | ArrayBufferLike | ArrayBufferView | OH_Drawing_ShadowLayer | null): void;

declare function OH_Drawing_PenSetWidth(pen: interop.Pointer | interop.Reference<OH_Drawing_Pen> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Pen | null, width: number): void;

interface OH_Drawing_PixelMap {
}
declare var OH_Drawing_PixelMap: interop.StructType<OH_Drawing_PixelMap>;

declare function OH_Drawing_PixelMapDissolve(pixelMap: interop.Pointer | interop.Reference<OH_Drawing_PixelMap> | ArrayBufferLike | ArrayBufferView | OH_Drawing_PixelMap | null): void;

declare function OH_Drawing_PixelMapGetFromNativePixelMap(nativePixelMap: interop.Pointer | interop.Reference<NativePixelMap> | ArrayBufferLike | ArrayBufferView | NativePixelMap | null): interop.Pointer | interop.Reference<OH_Drawing_PixelMap> | null;

declare function OH_Drawing_PixelMapGetFromOhPixelMapNative(pixelmapNative: interop.Pointer | interop.Reference<OH_PixelmapNative> | ArrayBufferLike | ArrayBufferView | OH_PixelmapNative | null): interop.Pointer | interop.Reference<OH_Drawing_PixelMap> | null;

interface OH_Drawing_PlaceholderSpan {
	width: number;
	height: number;
	alignment: OH_Drawing_PlaceholderVerticalAlignment;
	baseline: OH_Drawing_TextBaseline;
	baselineOffset: number;
}
declare var OH_Drawing_PlaceholderSpan: interop.StructType<OH_Drawing_PlaceholderSpan>;

declare const enum OH_Drawing_PlaceholderVerticalAlignment {

	OFFSET_AT_BASELINE = 0,

	ABOVE_BASELINE = 1,

	BELOW_BASELINE = 2,

	TOP_OF_ROW_BOX = 3,

	BOTTOM_OF_ROW_BOX = 4,

	CENTER_OF_ROW_BOX = 5,

	FOLLOW_PARAGRAPH = 6
}

interface OH_Drawing_Point {
}
declare var OH_Drawing_Point: interop.StructType<OH_Drawing_Point>;

interface OH_Drawing_Point2D {
	x: number;
	y: number;
}
declare var OH_Drawing_Point2D: interop.StructType<OH_Drawing_Point2D>;

interface OH_Drawing_Point3D {
	x: number;
	y: number;
	z: number;
}
declare var OH_Drawing_Point3D: interop.StructType<OH_Drawing_Point3D>;

declare function OH_Drawing_PointCreate(x: number, y: number): interop.Pointer | interop.Reference<OH_Drawing_Point> | null;

declare function OH_Drawing_PointDestroy(point: interop.Pointer | interop.Reference<OH_Drawing_Point> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Point | null): void;

declare function OH_Drawing_PointGetX(point: interop.Pointer | interop.Reference<OH_Drawing_Point> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Point | null, x: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_PointGetY(point: interop.Pointer | interop.Reference<OH_Drawing_Point> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Point | null, y: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare const enum OH_Drawing_PointMode {

	POINTS = 0,

	LINES = 1,

	POLYGON = 2
}

declare function OH_Drawing_PointSet(point: interop.Pointer | interop.Reference<OH_Drawing_Point> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Point | null, x: number, y: number): OH_Drawing_ErrorCode;

interface OH_Drawing_PositionAndAffinity {
}
declare var OH_Drawing_PositionAndAffinity: interop.StructType<OH_Drawing_PositionAndAffinity>;

interface OH_Drawing_Range {
}
declare var OH_Drawing_Range: interop.StructType<OH_Drawing_Range>;

interface OH_Drawing_RecordCmd {
}
declare var OH_Drawing_RecordCmd: interop.StructType<OH_Drawing_RecordCmd>;

declare function OH_Drawing_RecordCmdDestroy(recordCmd: interop.Pointer | interop.Reference<OH_Drawing_RecordCmd> | ArrayBufferLike | ArrayBufferView | OH_Drawing_RecordCmd | null): OH_Drawing_ErrorCode;

interface OH_Drawing_RecordCmdUtils {
}
declare var OH_Drawing_RecordCmdUtils: interop.StructType<OH_Drawing_RecordCmdUtils>;

declare function OH_Drawing_RecordCmdUtilsBeginRecording(recordCmdUtils: interop.Pointer | interop.Reference<OH_Drawing_RecordCmdUtils> | ArrayBufferLike | ArrayBufferView | OH_Drawing_RecordCmdUtils | null, width: number, height: number, canvas: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_Drawing_Canvas> | null> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_RecordCmdUtilsCreate(): interop.Pointer | interop.Reference<OH_Drawing_RecordCmdUtils> | null;

declare function OH_Drawing_RecordCmdUtilsDestroy(recordCmdUtils: interop.Pointer | interop.Reference<OH_Drawing_RecordCmdUtils> | ArrayBufferLike | ArrayBufferView | OH_Drawing_RecordCmdUtils | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_RecordCmdUtilsFinishRecording(recordCmdUtils: interop.Pointer | interop.Reference<OH_Drawing_RecordCmdUtils> | ArrayBufferLike | ArrayBufferView | OH_Drawing_RecordCmdUtils | null, recordCmd: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_Drawing_RecordCmd> | null> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

interface OH_Drawing_Rect {
}
declare var OH_Drawing_Rect: interop.StructType<OH_Drawing_Rect>;

declare function OH_Drawing_RectContains(rect: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null, other: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null, isContains: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_RectCopy(src: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null, dst: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null): void;

declare function OH_Drawing_RectCreate(left: number, top: number, right: number, bottom: number): interop.Pointer | interop.Reference<OH_Drawing_Rect> | null;

declare function OH_Drawing_RectCreateArray(size: number): interop.Pointer | interop.Reference<OH_Drawing_Array> | null;

declare function OH_Drawing_RectDestroy(rect: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null): void;

declare function OH_Drawing_RectDestroyArray(rectArray: interop.Pointer | interop.Reference<OH_Drawing_Array> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Array | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_RectGetArrayElement(rectArray: interop.Pointer | interop.Reference<OH_Drawing_Array> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Array | null, index: number, rect: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_Drawing_Rect> | null> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_RectGetArraySize(rectArray: interop.Pointer | interop.Reference<OH_Drawing_Array> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Array | null, pSize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_RectGetBottom(rect: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null): number;

declare function OH_Drawing_RectGetHeight(rect: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null): number;

declare function OH_Drawing_RectGetLeft(rect: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null): number;

declare function OH_Drawing_RectGetRight(rect: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null): number;

declare function OH_Drawing_RectGetTop(rect: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null): number;

declare function OH_Drawing_RectGetWidth(rect: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null): number;

declare const enum OH_Drawing_RectHeightStyle {

	TIGHT = 0,

	MAX = 1,

	INCLUDELINESPACEMIDDLE = 2,

	INCLUDELINESPACETOP = 3,

	INCLUDELINESPACEBOTTOM = 4,

	STRUCT = 5
}

declare function OH_Drawing_RectInset(rect: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null, left: number, top: number, right: number, bottom: number): OH_Drawing_ErrorCode;

declare function OH_Drawing_RectIntersect(rect: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null, other: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null): boolean;

declare function OH_Drawing_RectIsEmpty(rect: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null, isEmpty: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_RectJoin(rect: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null, other: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null): boolean;

declare function OH_Drawing_RectOffset(rect: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null, dx: number, dy: number): OH_Drawing_ErrorCode;

declare function OH_Drawing_RectOffsetTo(rect: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null, newLeft: number, newTop: number): OH_Drawing_ErrorCode;

declare function OH_Drawing_RectSetBottom(rect: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null, bottom: number): void;

declare function OH_Drawing_RectSetEmpty(rect: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_RectSetLeft(rect: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null, left: number): void;

declare function OH_Drawing_RectSetRight(rect: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null, right: number): void;

declare function OH_Drawing_RectSetTop(rect: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null, top: number): void;

interface OH_Drawing_RectSize {
	width: number;
	height: number;
}
declare var OH_Drawing_RectSize: interop.StructType<OH_Drawing_RectSize>;

declare function OH_Drawing_RectSort(rect: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null): OH_Drawing_ErrorCode;

interface OH_Drawing_RectStyle_Info {
	color: number;
	leftTopRadius: number;
	rightTopRadius: number;
	rightBottomRadius: number;
	leftBottomRadius: number;
}
declare var OH_Drawing_RectStyle_Info: interop.StructType<OH_Drawing_RectStyle_Info>;

declare function OH_Drawing_RectUnion(rect: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null, other: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null): OH_Drawing_ErrorCode;

declare const enum OH_Drawing_RectWidthStyle {

	TIGHT = 0,

	MAX = 1
}

interface OH_Drawing_Region {
}
declare var OH_Drawing_Region: interop.StructType<OH_Drawing_Region>;

declare function OH_Drawing_RegionContains(region: interop.Pointer | interop.Reference<OH_Drawing_Region> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Region | null, x: number, y: number): boolean;

declare function OH_Drawing_RegionCopy(region: interop.Pointer | interop.Reference<OH_Drawing_Region> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Region | null): interop.Pointer | interop.Reference<OH_Drawing_Region> | null;

declare function OH_Drawing_RegionCreate(): interop.Pointer | interop.Reference<OH_Drawing_Region> | null;

declare function OH_Drawing_RegionDestroy(region: interop.Pointer | interop.Reference<OH_Drawing_Region> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Region | null): void;

declare function OH_Drawing_RegionEmpty(region: interop.Pointer | interop.Reference<OH_Drawing_Region> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Region | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_RegionGetBoundaryPath(region: interop.Pointer | interop.Reference<OH_Drawing_Region> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Region | null, path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_RegionGetBounds(region: interop.Pointer | interop.Reference<OH_Drawing_Region> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Region | null, rect: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_RegionIsComplex(region: interop.Pointer | interop.Reference<OH_Drawing_Region> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Region | null, isComplex: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_RegionIsEmpty(region: interop.Pointer | interop.Reference<OH_Drawing_Region> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Region | null, isEmpty: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_RegionIsRect(region: interop.Pointer | interop.Reference<OH_Drawing_Region> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Region | null, isRect: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_RegionOp(region: interop.Pointer | interop.Reference<OH_Drawing_Region> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Region | null, other: interop.Pointer | interop.Reference<OH_Drawing_Region> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Region | null, op: OH_Drawing_RegionOpMode): boolean;

declare const enum OH_Drawing_RegionOpMode {

	DIFFERENCE = 0,

	INTERSECT = 1,

	UNION = 2,

	XOR = 3,

	REVERSE_DIFFERENCE = 4,

	REPLACE = 5
}

declare function OH_Drawing_RegionQuickContains(region: interop.Pointer | interop.Reference<OH_Drawing_Region> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Region | null, left: number, top: number, right: number, bottom: number, isContained: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_RegionQuickReject(region: interop.Pointer | interop.Reference<OH_Drawing_Region> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Region | null, left: number, top: number, right: number, bottom: number, isReject: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_RegionSetPath(region: interop.Pointer | interop.Reference<OH_Drawing_Region> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Region | null, path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, clip: interop.Pointer | interop.Reference<OH_Drawing_Region> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Region | null): boolean;

declare function OH_Drawing_RegionSetRect(region: interop.Pointer | interop.Reference<OH_Drawing_Region> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Region | null, rect: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null): boolean;

declare function OH_Drawing_RegionTranslate(region: interop.Pointer | interop.Reference<OH_Drawing_Region> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Region | null, dx: number, dy: number): OH_Drawing_ErrorCode;

declare function OH_Drawing_RegisterFont(p1: interop.Pointer | interop.Reference<OH_Drawing_FontCollection> | ArrayBufferLike | ArrayBufferView | OH_Drawing_FontCollection | null, fontFamily: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, familySrc: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_Drawing_RegisterFontBuffer(p1: interop.Pointer | interop.Reference<OH_Drawing_FontCollection> | ArrayBufferLike | ArrayBufferView | OH_Drawing_FontCollection | null, fontFamily: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, fontBuffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, length: number): number;

declare function OH_Drawing_RegisterFontBufferByIndex(fontCollection: interop.Pointer | interop.Reference<OH_Drawing_FontCollection> | ArrayBufferLike | ArrayBufferView | OH_Drawing_FontCollection | null, fontFamily: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, fontBuffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, length: number, index: number): number;

declare function OH_Drawing_RegisterFontByIndex(fontCollection: interop.Pointer | interop.Reference<OH_Drawing_FontCollection> | ArrayBufferLike | ArrayBufferView | OH_Drawing_FontCollection | null, fontFamily: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, familySrc: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, index: number): number;

declare function OH_Drawing_ReleaseArrayBuffer(array: interop.Pointer | interop.Reference<OH_Drawing_Array> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Array | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_ReleaseRangeBuffer(range: interop.Pointer | interop.Reference<OH_Drawing_Range> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Range | null): void;

declare function OH_Drawing_RemoveTextStyleDecoration(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null, decoration: number): void;

interface OH_Drawing_RoundRect {
}
declare var OH_Drawing_RoundRect: interop.StructType<OH_Drawing_RoundRect>;

declare function OH_Drawing_RoundRectCopy(roundRect: interop.Pointer | interop.Reference<OH_Drawing_RoundRect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_RoundRect | null): interop.Pointer | interop.Reference<OH_Drawing_RoundRect> | null;

declare function OH_Drawing_RoundRectCreate(rect: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null, xRad: number, yRad: number): interop.Pointer | interop.Reference<OH_Drawing_RoundRect> | null;

declare function OH_Drawing_RoundRectDestroy(roundRect: interop.Pointer | interop.Reference<OH_Drawing_RoundRect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_RoundRect | null): void;

declare function OH_Drawing_RoundRectGetCorner(roundRect: interop.Pointer | interop.Reference<OH_Drawing_RoundRect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_RoundRect | null, pos: OH_Drawing_CornerPos): OH_Drawing_Point2D;

declare function OH_Drawing_RoundRectOffset(roundRect: interop.Pointer | interop.Reference<OH_Drawing_RoundRect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_RoundRect | null, dx: number, dy: number): OH_Drawing_ErrorCode;

declare function OH_Drawing_RoundRectSetCorner(roundRect: interop.Pointer | interop.Reference<OH_Drawing_RoundRect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_RoundRect | null, pos: OH_Drawing_CornerPos, radii: OH_Drawing_Point2D): void;

interface OH_Drawing_Run {
}
declare var OH_Drawing_Run: interop.StructType<OH_Drawing_Run>;

interface OH_Drawing_RunBuffer {
	glyphs: interop.Pointer | interop.Reference<number> | null;
	pos: interop.Pointer | interop.Reference<number> | null;
	utf8text: interop.Pointer | interop.Reference<any> | null;
	clusters: interop.Pointer | interop.Reference<number> | null;
}
declare var OH_Drawing_RunBuffer: interop.StructType<OH_Drawing_RunBuffer>;

declare function OH_Drawing_RunPaint(canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, run: interop.Pointer | interop.Reference<OH_Drawing_Run> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Run | null, x: number, y: number): void;

interface OH_Drawing_SamplingOptions {
}
declare var OH_Drawing_SamplingOptions: interop.StructType<OH_Drawing_SamplingOptions>;

declare function OH_Drawing_SamplingOptionsCopy(samplingOptions: interop.Pointer | interop.Reference<OH_Drawing_SamplingOptions> | ArrayBufferLike | ArrayBufferView | OH_Drawing_SamplingOptions | null): interop.Pointer | interop.Reference<OH_Drawing_SamplingOptions> | null;

declare function OH_Drawing_SamplingOptionsCreate(filterMode: OH_Drawing_FilterMode, mipmapMode: OH_Drawing_MipmapMode): interop.Pointer | interop.Reference<OH_Drawing_SamplingOptions> | null;

declare function OH_Drawing_SamplingOptionsDestroy(samplingOptions: interop.Pointer | interop.Reference<OH_Drawing_SamplingOptions> | ArrayBufferLike | ArrayBufferView | OH_Drawing_SamplingOptions | null): void;

declare const enum OH_Drawing_ScaleToFit {

	FILL = 0,

	START = 1,

	CENTER = 2,

	END = 3
}

declare function OH_Drawing_SetTextHighContrast(action: OH_Drawing_TextHighContrast): void;

declare function OH_Drawing_SetTextShadow(shadow: interop.Pointer | interop.Reference<OH_Drawing_TextShadow> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextShadow | null, color: number, offset: interop.Pointer | interop.Reference<OH_Drawing_Point> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Point | null, blurRadius: number): void;

declare function OH_Drawing_SetTextStyleAttributeDouble(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null, id: OH_Drawing_TextStyleAttributeId, value: number): OH_Drawing_ErrorCode;

declare function OH_Drawing_SetTextStyleAttributeInt(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null, id: OH_Drawing_TextStyleAttributeId, value: number): OH_Drawing_ErrorCode;

declare function OH_Drawing_SetTextStyleBackgroundBrush(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null, backgroundBrush: interop.Pointer | interop.Reference<OH_Drawing_Brush> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Brush | null): void;

declare function OH_Drawing_SetTextStyleBackgroundPen(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null, backgroundPen: interop.Pointer | interop.Reference<OH_Drawing_Pen> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Pen | null): void;

declare function OH_Drawing_SetTextStyleBadgeType(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null, textBadgeType: OH_Drawing_TextBadgeType): void;

declare function OH_Drawing_SetTextStyleBaseLine(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null, baseline: number): void;

declare function OH_Drawing_SetTextStyleColor(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null, color: number): void;

declare function OH_Drawing_SetTextStyleDecoration(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null, decoration: number): void;

declare function OH_Drawing_SetTextStyleDecorationColor(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null, color: number): void;

declare function OH_Drawing_SetTextStyleDecorationStyle(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null, decorationStyle: number): void;

declare function OH_Drawing_SetTextStyleDecorationThicknessScale(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null, decorationThicknessScale: number): void;

declare function OH_Drawing_SetTextStyleEllipsis(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null, ellipsis: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function OH_Drawing_SetTextStyleEllipsisModal(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null, ellipsisModal: number): void;

declare function OH_Drawing_SetTextStyleFontFamilies(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null, fontFamiliesNumber: number, fontFamilies: interop.Reference<string | null>): void;

declare function OH_Drawing_SetTextStyleFontHeight(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null, fontHeight: number): void;

declare function OH_Drawing_SetTextStyleFontSize(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null, fontSize: number): void;

declare function OH_Drawing_SetTextStyleFontStyle(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null, fontStyle: number): void;

declare function OH_Drawing_SetTextStyleFontStyleStruct(drawingTextStyle: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null, fontStyle: OH_Drawing_FontStyleStruct): void;

declare function OH_Drawing_SetTextStyleFontWeight(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null, fontWeight: number): void;

declare function OH_Drawing_SetTextStyleForegroundBrush(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null, foregroundBrush: interop.Pointer | interop.Reference<OH_Drawing_Brush> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Brush | null): void;

declare function OH_Drawing_SetTextStyleForegroundPen(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null, foregroundPen: interop.Pointer | interop.Reference<OH_Drawing_Pen> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Pen | null): void;

declare function OH_Drawing_SetTextStyleHalfLeading(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null, halfLeading: boolean): void;

declare function OH_Drawing_SetTextStyleLetterSpacing(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null, letterSpacing: number): void;

declare function OH_Drawing_SetTextStyleLocale(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null, locale: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function OH_Drawing_SetTextStyleWordSpacing(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null, wordSpacing: number): void;

declare function OH_Drawing_SetTextUndefinedGlyphDisplay(undefinedGlyphDisplay: OH_Drawing_TextUndefinedGlyphDisplay): void;

declare function OH_Drawing_SetTypographyStyleAttributeBool(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null, id: OH_Drawing_TypographyStyleAttributeId, value: boolean): OH_Drawing_ErrorCode;

declare function OH_Drawing_SetTypographyStyleAttributeDouble(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null, id: OH_Drawing_TypographyStyleAttributeId, value: number): OH_Drawing_ErrorCode;

declare function OH_Drawing_SetTypographyStyleAttributeInt(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null, id: OH_Drawing_TypographyStyleAttributeId, value: number): OH_Drawing_ErrorCode;

declare function OH_Drawing_SetTypographyStyleFontStyleStruct(drawingStyle: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null, fontStyle: OH_Drawing_FontStyleStruct): void;

declare function OH_Drawing_SetTypographyStyleTextStrutStyle(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null, strutstyle: interop.Pointer | interop.Reference<OH_Drawing_StrutStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_StrutStyle | null): void;

declare function OH_Drawing_SetTypographyTextAlign(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null, align: number): void;

declare function OH_Drawing_SetTypographyTextAutoSpace(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null, enableAutoSpace: boolean): void;

declare function OH_Drawing_SetTypographyTextBreakStrategy(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null, breakStrategy: number): void;

declare function OH_Drawing_SetTypographyTextDirection(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null, direction: number): void;

declare function OH_Drawing_SetTypographyTextEllipsis(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null, ellipsis: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function OH_Drawing_SetTypographyTextEllipsisModal(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null, ellipsisModal: number): void;

declare function OH_Drawing_SetTypographyTextFontFamily(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null, fontFamily: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function OH_Drawing_SetTypographyTextFontHeight(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null, fontHeight: number): void;

declare function OH_Drawing_SetTypographyTextFontSize(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null, fontSize: number): void;

declare function OH_Drawing_SetTypographyTextFontStyle(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null, fontStyle: number): void;

declare function OH_Drawing_SetTypographyTextFontWeight(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null, weight: number): void;

declare function OH_Drawing_SetTypographyTextHalfLeading(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null, halfLeading: boolean): void;

declare function OH_Drawing_SetTypographyTextLineStyleFontFamilies(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null, fontFamiliesNumber: number, fontFamilies: interop.Reference<string | null>): void;

declare function OH_Drawing_SetTypographyTextLineStyleFontHeight(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null, lineStyleFontHeight: number): void;

declare function OH_Drawing_SetTypographyTextLineStyleFontSize(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null, lineStyleFontSize: number): void;

declare function OH_Drawing_SetTypographyTextLineStyleFontStyle(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null, fontStyle: number): void;

declare function OH_Drawing_SetTypographyTextLineStyleFontWeight(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null, weight: number): void;

declare function OH_Drawing_SetTypographyTextLineStyleHalfLeading(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null, lineStyleHalfLeading: boolean): void;

declare function OH_Drawing_SetTypographyTextLineStyleOnly(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null, lineStyleOnly: boolean): void;

declare function OH_Drawing_SetTypographyTextLineStyleSpacingScale(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null, spacingScale: number): void;

declare function OH_Drawing_SetTypographyTextLocale(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null, locale: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function OH_Drawing_SetTypographyTextMaxLines(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null, lineNumber: number): void;

declare function OH_Drawing_SetTypographyTextSplitRatio(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null, textSplitRatio: number): void;

declare function OH_Drawing_SetTypographyTextStyle(handler: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null, style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null): void;

declare function OH_Drawing_SetTypographyTextTab(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null, tab: interop.Pointer | interop.Reference<OH_Drawing_TextTab> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextTab | null): void;

declare function OH_Drawing_SetTypographyTextTrailingSpaceOptimized(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null, trailingSpaceOptimized: boolean): void;

declare function OH_Drawing_SetTypographyTextUseLineStyle(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null, useLineStyle: boolean): void;

declare function OH_Drawing_SetTypographyTextWordBreakType(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null, wordBreakType: number): void;

declare function OH_Drawing_SetTypographyVerticalAlignment(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null, align: OH_Drawing_TextVerticalAlignment): void;

interface OH_Drawing_ShaderEffect {
}
declare var OH_Drawing_ShaderEffect: interop.StructType<OH_Drawing_ShaderEffect>;

declare function OH_Drawing_ShaderEffectCreateColorShader(color: number): interop.Pointer | interop.Reference<OH_Drawing_ShaderEffect> | null;

declare function OH_Drawing_ShaderEffectCreateCompose(dst: interop.Pointer | interop.Reference<OH_Drawing_ShaderEffect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_ShaderEffect | null, src: interop.Pointer | interop.Reference<OH_Drawing_ShaderEffect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_ShaderEffect | null, mode: OH_Drawing_BlendMode): interop.Pointer | interop.Reference<OH_Drawing_ShaderEffect> | null;

declare function OH_Drawing_ShaderEffectCreateImageShader(image: interop.Pointer | interop.Reference<OH_Drawing_Image> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Image | null, tileX: OH_Drawing_TileMode, tileY: OH_Drawing_TileMode, samplingOptions: interop.Pointer | interop.Reference<OH_Drawing_SamplingOptions> | ArrayBufferLike | ArrayBufferView | OH_Drawing_SamplingOptions | null, matrix: interop.Pointer | interop.Reference<OH_Drawing_Matrix> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Matrix | null): interop.Pointer | interop.Reference<OH_Drawing_ShaderEffect> | null;

declare function OH_Drawing_ShaderEffectCreateLinearGradient(startPt: interop.Pointer | interop.Reference<OH_Drawing_Point> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Point | null, endPt: interop.Pointer | interop.Reference<OH_Drawing_Point> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Point | null, colors: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, pos: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, size: number, tileMode: OH_Drawing_TileMode): interop.Pointer | interop.Reference<OH_Drawing_ShaderEffect> | null;

declare function OH_Drawing_ShaderEffectCreateLinearGradientWithLocalMatrix(startPt: interop.Pointer | interop.Reference<OH_Drawing_Point2D> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Point2D | null, endPt: interop.Pointer | interop.Reference<OH_Drawing_Point2D> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Point2D | null, colors: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, pos: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, size: number, tileMode: OH_Drawing_TileMode, matrix: interop.Pointer | interop.Reference<OH_Drawing_Matrix> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Matrix | null): interop.Pointer | interop.Reference<OH_Drawing_ShaderEffect> | null;

declare function OH_Drawing_ShaderEffectCreatePixelMapShader(pixelMap: interop.Pointer | interop.Reference<OH_Drawing_PixelMap> | ArrayBufferLike | ArrayBufferView | OH_Drawing_PixelMap | null, tileX: OH_Drawing_TileMode, tileY: OH_Drawing_TileMode, samplingOptions: interop.Pointer | interop.Reference<OH_Drawing_SamplingOptions> | ArrayBufferLike | ArrayBufferView | OH_Drawing_SamplingOptions | null, matrix: interop.Pointer | interop.Reference<OH_Drawing_Matrix> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Matrix | null): interop.Pointer | interop.Reference<OH_Drawing_ShaderEffect> | null;

declare function OH_Drawing_ShaderEffectCreateRadialGradient(centerPt: interop.Pointer | interop.Reference<OH_Drawing_Point> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Point | null, radius: number, colors: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, pos: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, size: number, tileMode: OH_Drawing_TileMode): interop.Pointer | interop.Reference<OH_Drawing_ShaderEffect> | null;

declare function OH_Drawing_ShaderEffectCreateRadialGradientWithLocalMatrix(centerPt: interop.Pointer | interop.Reference<OH_Drawing_Point2D> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Point2D | null, radius: number, colors: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, pos: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, size: number, tileMode: OH_Drawing_TileMode, matrix: interop.Pointer | interop.Reference<OH_Drawing_Matrix> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Matrix | null): interop.Pointer | interop.Reference<OH_Drawing_ShaderEffect> | null;

declare function OH_Drawing_ShaderEffectCreateSweepGradient(centerPt: interop.Pointer | interop.Reference<OH_Drawing_Point> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Point | null, colors: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, pos: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, size: number, tileMode: OH_Drawing_TileMode): interop.Pointer | interop.Reference<OH_Drawing_ShaderEffect> | null;

declare function OH_Drawing_ShaderEffectCreateSweepGradientWithLocalMatrix(centerPt: interop.Pointer | interop.Reference<OH_Drawing_Point> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Point | null, colors: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, pos: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, size: number, tileMode: OH_Drawing_TileMode, matrix: interop.Pointer | interop.Reference<OH_Drawing_Matrix> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Matrix | null): interop.Pointer | interop.Reference<OH_Drawing_ShaderEffect> | null;

declare function OH_Drawing_ShaderEffectCreateTwoPointConicalGradient(startPt: interop.Pointer | interop.Reference<OH_Drawing_Point2D> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Point2D | null, startRadius: number, endPt: interop.Pointer | interop.Reference<OH_Drawing_Point2D> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Point2D | null, endRadius: number, colors: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, pos: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, size: number, tileMode: OH_Drawing_TileMode, matrix: interop.Pointer | interop.Reference<OH_Drawing_Matrix> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Matrix | null): interop.Pointer | interop.Reference<OH_Drawing_ShaderEffect> | null;

declare function OH_Drawing_ShaderEffectDestroy(shaderEffect: interop.Pointer | interop.Reference<OH_Drawing_ShaderEffect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_ShaderEffect | null): void;

interface OH_Drawing_ShadowLayer {
}
declare var OH_Drawing_ShadowLayer: interop.StructType<OH_Drawing_ShadowLayer>;

declare function OH_Drawing_ShadowLayerCreate(blurRadius: number, x: number, y: number, color: number): interop.Pointer | interop.Reference<OH_Drawing_ShadowLayer> | null;

declare function OH_Drawing_ShadowLayerDestroy(shadowLayer: interop.Pointer | interop.Reference<OH_Drawing_ShadowLayer> | ArrayBufferLike | ArrayBufferView | OH_Drawing_ShadowLayer | null): void;

declare const enum OH_Drawing_SrcRectConstraint {

	STRICT_SRC_RECT_CONSTRAINT = 0,

	FAST_SRC_RECT_CONSTRAINT = 1
}

interface OH_Drawing_String {
	strData: interop.Pointer | interop.Reference<any> | null;
	strLen: number;
}
declare var OH_Drawing_String: interop.StructType<OH_Drawing_String>;

interface OH_Drawing_StrutStyle {
	weight: OH_Drawing_FontWeight;
	style: OH_Drawing_FontStyle;
	size: number;
	heightScale: number;
	heightOverride: boolean;
	halfLeading: boolean;
	leading: number;
	forceStrutHeight: boolean;
	familiesSize: number;
	families: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null;
}
declare var OH_Drawing_StrutStyle: interop.StructType<OH_Drawing_StrutStyle>;

interface OH_Drawing_Surface {
}
declare var OH_Drawing_Surface: interop.StructType<OH_Drawing_Surface>;

declare function OH_Drawing_SurfaceCreateFromGpuContext(gpuContext: interop.Pointer | interop.Reference<OH_Drawing_GpuContext> | ArrayBufferLike | ArrayBufferView | OH_Drawing_GpuContext | null, flag: boolean, imageInfo: OH_Drawing_Image_Info): interop.Pointer | interop.Reference<OH_Drawing_Surface> | null;

declare function OH_Drawing_SurfaceCreateOnScreen(gpuContext: interop.Pointer | interop.Reference<OH_Drawing_GpuContext> | ArrayBufferLike | ArrayBufferView | OH_Drawing_GpuContext | null, imageInfo: OH_Drawing_Image_Info, window: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<OH_Drawing_Surface> | null;

declare function OH_Drawing_SurfaceDestroy(surface: interop.Pointer | interop.Reference<OH_Drawing_Surface> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Surface | null): void;

declare function OH_Drawing_SurfaceFlush(surface: interop.Pointer | interop.Reference<OH_Drawing_Surface> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Surface | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_SurfaceGetCanvas(surface: interop.Pointer | interop.Reference<OH_Drawing_Surface> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Surface | null): interop.Pointer | interop.Reference<OH_Drawing_Canvas> | null;

declare const enum OH_Drawing_SystemFontType {

	ALL = 1,

	GENERIC = 2,

	STYLISH = 4,

	INSTALLED = 8,

	CUSTOMIZED = 16
}

declare const enum OH_Drawing_TextAlign {

	LEFT = 0,

	RIGHT = 1,

	CENTER = 2,

	JUSTIFY = 3,

	START = 4,

	END = 5
}

declare const enum OH_Drawing_TextBadgeType {

	BADGE_NONE = 0,

	SUPERSCRIPT = 1,

	SUBSCRIPT = 2
}

declare const enum OH_Drawing_TextBaseline {

	ALPHABETIC = 0,

	IDEOGRAPHIC = 1
}

interface OH_Drawing_TextBlob {
}
declare var OH_Drawing_TextBlob: interop.StructType<OH_Drawing_TextBlob>;

interface OH_Drawing_TextBlobBuilder {
}
declare var OH_Drawing_TextBlobBuilder: interop.StructType<OH_Drawing_TextBlobBuilder>;

declare function OH_Drawing_TextBlobBuilderAllocRunPos(textBlobBuilder: interop.Pointer | interop.Reference<OH_Drawing_TextBlobBuilder> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextBlobBuilder | null, font: interop.Pointer | interop.Reference<OH_Drawing_Font> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Font | null, count: number, rect: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null): interop.Pointer | interop.Reference<OH_Drawing_RunBuffer> | null;

declare function OH_Drawing_TextBlobBuilderCreate(): interop.Pointer | interop.Reference<OH_Drawing_TextBlobBuilder> | null;

declare function OH_Drawing_TextBlobBuilderDestroy(textBlobBuilder: interop.Pointer | interop.Reference<OH_Drawing_TextBlobBuilder> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextBlobBuilder | null): void;

declare function OH_Drawing_TextBlobBuilderMake(textBlobBuilder: interop.Pointer | interop.Reference<OH_Drawing_TextBlobBuilder> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextBlobBuilder | null): interop.Pointer | interop.Reference<OH_Drawing_TextBlob> | null;

declare function OH_Drawing_TextBlobCreateFromPosText(text: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, byteLength: number, point2D: interop.Pointer | interop.Reference<OH_Drawing_Point2D> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Point2D | null, font: interop.Pointer | interop.Reference<OH_Drawing_Font> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Font | null, textEncoding: OH_Drawing_TextEncoding): interop.Pointer | interop.Reference<OH_Drawing_TextBlob> | null;

declare function OH_Drawing_TextBlobCreateFromString(str: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, font: interop.Pointer | interop.Reference<OH_Drawing_Font> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Font | null, textEncoding: OH_Drawing_TextEncoding): interop.Pointer | interop.Reference<OH_Drawing_TextBlob> | null;

declare function OH_Drawing_TextBlobCreateFromText(text: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, byteLength: number, font: interop.Pointer | interop.Reference<OH_Drawing_Font> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Font | null, textEncoding: OH_Drawing_TextEncoding): interop.Pointer | interop.Reference<OH_Drawing_TextBlob> | null;

declare function OH_Drawing_TextBlobDestroy(textBlob: interop.Pointer | interop.Reference<OH_Drawing_TextBlob> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextBlob | null): void;

declare function OH_Drawing_TextBlobGetBounds(textBlob: interop.Pointer | interop.Reference<OH_Drawing_TextBlob> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextBlob | null, rect: interop.Pointer | interop.Reference<OH_Drawing_Rect> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Rect | null): void;

declare function OH_Drawing_TextBlobUniqueID(textBlob: interop.Pointer | interop.Reference<OH_Drawing_TextBlob> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextBlob | null): number;

interface OH_Drawing_TextBox {
}
declare var OH_Drawing_TextBox: interop.StructType<OH_Drawing_TextBox>;

declare const enum OH_Drawing_TextDecoration {

	NONE = 0,

	UNDERLINE = 1,

	OVERLINE = 2,

	LINE_THROUGH = 4
}

declare const enum OH_Drawing_TextDecorationStyle {

	SOLID = 0,

	DOUBLE = 1,

	DOTTED = 2,

	DASHED = 3,

	WAVY = 4
}

declare const enum OH_Drawing_TextDirection {

	RTL = 0,

	LTR = 1
}

declare const enum OH_Drawing_TextEncoding {

	UTF8 = 0,

	UTF16 = 1,

	UTF32 = 2,

	GLYPH_ID = 3
}

declare const enum OH_Drawing_TextHeightBehavior {

	ALL = 0,

	DISABLE_FIRST_ASCENT = 1,

	DISABLE_LAST_ASCENT = 2,

	DISABLE_ALL = 3
}

declare const enum OH_Drawing_TextHighContrast {

	FOLLOW_SYSTEM_HIGH_CONTRAST = 0,

	APP_DISABLE_HIGH_CONTRAST = 1,

	APP_ENABLE_HIGH_CONTRAST = 2
}

interface OH_Drawing_TextLine {
}
declare var OH_Drawing_TextLine: interop.StructType<OH_Drawing_TextLine>;

declare function OH_Drawing_TextLineCreateTruncatedLine(line: interop.Pointer | interop.Reference<OH_Drawing_TextLine> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextLine | null, width: number, mode: number, ellipsis: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<OH_Drawing_TextLine> | null;

declare function OH_Drawing_TextLineEnumerateCaretOffsets(line: interop.Pointer | interop.Reference<OH_Drawing_TextLine> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextLine | null, callback: interop.FunctionReference<(p1: number, p2: number, p3: boolean) => boolean>): void;

declare function OH_Drawing_TextLineGetAlignmentOffset(line: interop.Pointer | interop.Reference<OH_Drawing_TextLine> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextLine | null, alignmentFactor: number, alignmentWidth: number): number;

declare function OH_Drawing_TextLineGetGlyphCount(line: interop.Pointer | interop.Reference<OH_Drawing_TextLine> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextLine | null): number;

declare function OH_Drawing_TextLineGetGlyphRuns(line: interop.Pointer | interop.Reference<OH_Drawing_TextLine> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextLine | null): interop.Pointer | interop.Reference<OH_Drawing_Array> | null;

declare function OH_Drawing_TextLineGetImageBounds(line: interop.Pointer | interop.Reference<OH_Drawing_TextLine> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextLine | null): interop.Pointer | interop.Reference<OH_Drawing_Rect> | null;

declare function OH_Drawing_TextLineGetOffsetForStringIndex(line: interop.Pointer | interop.Reference<OH_Drawing_TextLine> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextLine | null, index: number): number;

declare function OH_Drawing_TextLineGetStringIndexForPosition(line: interop.Pointer | interop.Reference<OH_Drawing_TextLine> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextLine | null, point: interop.Pointer | interop.Reference<OH_Drawing_Point> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Point | null): number;

declare function OH_Drawing_TextLineGetTextRange(line: interop.Pointer | interop.Reference<OH_Drawing_TextLine> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextLine | null, start: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, end: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

declare function OH_Drawing_TextLineGetTrailingSpaceWidth(line: interop.Pointer | interop.Reference<OH_Drawing_TextLine> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextLine | null): number;

declare function OH_Drawing_TextLineGetTypographicBounds(line: interop.Pointer | interop.Reference<OH_Drawing_TextLine> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextLine | null, ascent: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, descent: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, leading: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_Drawing_TextLinePaint(line: interop.Pointer | interop.Reference<OH_Drawing_TextLine> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextLine | null, canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, x: number, y: number): void;

interface OH_Drawing_TextShadow {
}
declare var OH_Drawing_TextShadow: interop.StructType<OH_Drawing_TextShadow>;

interface OH_Drawing_TextStyle {
}
declare var OH_Drawing_TextStyle: interop.StructType<OH_Drawing_TextStyle>;

declare function OH_Drawing_TextStyleAddFontFeature(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null, tag: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: number): void;

declare function OH_Drawing_TextStyleAddFontVariation(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null, axis: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: number): void;

declare function OH_Drawing_TextStyleAddFontVariationWithNormalization(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null, axis: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, normalizedValue: number): void;

declare function OH_Drawing_TextStyleAddShadow(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null, shadow: interop.Pointer | interop.Reference<OH_Drawing_TextShadow> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextShadow | null): void;

declare const enum OH_Drawing_TextStyleAttributeId {

	D_LINE_HEIGHT_MAXIMUM = 0,

	D_LINE_HEIGHT_MINIMUM = 1,

	I_LINE_HEIGHT_STYLE = 2,

	I_FONT_WIDTH = 3,

	I_FONT_EDGING = 4
}

declare function OH_Drawing_TextStyleClearFontFeature(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null): void;

declare function OH_Drawing_TextStyleClearShadows(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null): void;

declare function OH_Drawing_TextStyleDestroyFontFamilies(fontFamilies: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, num: number): void;

declare function OH_Drawing_TextStyleDestroyFontFeatures(fontFeature: interop.Pointer | interop.Reference<OH_Drawing_FontFeature> | ArrayBufferLike | ArrayBufferView | OH_Drawing_FontFeature | null, fontFeatureSize: number): void;

declare function OH_Drawing_TextStyleGetBackgroundBrush(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null, backgroundBrush: interop.Pointer | interop.Reference<OH_Drawing_Brush> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Brush | null): void;

declare function OH_Drawing_TextStyleGetBackgroundPen(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null, backgroundPen: interop.Pointer | interop.Reference<OH_Drawing_Pen> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Pen | null): void;

declare function OH_Drawing_TextStyleGetBaseline(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null): OH_Drawing_TextBaseline;

declare function OH_Drawing_TextStyleGetBaselineShift(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null): number;

declare function OH_Drawing_TextStyleGetColor(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null): number;

declare function OH_Drawing_TextStyleGetDecorationStyle(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null): OH_Drawing_TextDecorationStyle;

declare function OH_Drawing_TextStyleGetFontFamilies(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null, num: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null;

declare function OH_Drawing_TextStyleGetFontFeatureSize(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null): number;

declare function OH_Drawing_TextStyleGetFontFeatures(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null): interop.Pointer | interop.Reference<OH_Drawing_FontFeature> | null;

declare function OH_Drawing_TextStyleGetFontHeight(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null): number;

declare function OH_Drawing_TextStyleGetFontMetrics(typography: interop.Pointer | interop.Reference<OH_Drawing_Typography> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Typography | null, style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null, fontmetrics: interop.Pointer | interop.Reference<OH_Drawing_Font_Metrics> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Font_Metrics | null): boolean;

declare function OH_Drawing_TextStyleGetFontSize(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null): number;

declare function OH_Drawing_TextStyleGetFontStyle(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null): OH_Drawing_FontStyle;

declare function OH_Drawing_TextStyleGetFontStyleStruct(drawingTextStyle: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null): OH_Drawing_FontStyleStruct;

declare function OH_Drawing_TextStyleGetFontWeight(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null): OH_Drawing_FontWeight;

declare function OH_Drawing_TextStyleGetForegroundBrush(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null, foregroundBrush: interop.Pointer | interop.Reference<OH_Drawing_Brush> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Brush | null): void;

declare function OH_Drawing_TextStyleGetForegroundPen(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null, foregroundPen: interop.Pointer | interop.Reference<OH_Drawing_Pen> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Pen | null): void;

declare function OH_Drawing_TextStyleGetHalfLeading(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null): boolean;

declare function OH_Drawing_TextStyleGetLetterSpacing(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null): number;

declare function OH_Drawing_TextStyleGetLocale(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null): string | null;

declare function OH_Drawing_TextStyleGetShadowCount(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null): number;

declare function OH_Drawing_TextStyleGetShadowWithIndex(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null, index: number): interop.Pointer | interop.Reference<OH_Drawing_TextShadow> | null;

declare function OH_Drawing_TextStyleGetShadows(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null): interop.Pointer | interop.Reference<OH_Drawing_TextShadow> | null;

declare function OH_Drawing_TextStyleGetWordSpacing(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null): number;

declare function OH_Drawing_TextStyleIsAttributeMatched(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null, comparedStyle: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null, textStyleType: OH_Drawing_TextStyleType): boolean;

declare function OH_Drawing_TextStyleIsEqual(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null, comparedStyle: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null): boolean;

declare function OH_Drawing_TextStyleIsEqualByFont(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null, comparedStyle: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null): boolean;

declare function OH_Drawing_TextStyleIsPlaceholder(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null): boolean;

declare function OH_Drawing_TextStyleSetBackgroundRect(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null, rectStyleInfo: interop.Pointer | interop.Reference<OH_Drawing_RectStyle_Info> | ArrayBufferLike | ArrayBufferView | OH_Drawing_RectStyle_Info | null, styleId: number): void;

declare function OH_Drawing_TextStyleSetBaselineShift(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null, lineShift: number): void;

declare function OH_Drawing_TextStyleSetPlaceholder(style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null): void;

declare const enum OH_Drawing_TextStyleType {

	NONE = 0,

	ALL_ATTRIBUTES = 1,

	FONT = 2,

	FOREGROUND = 3,

	BACKGROUND = 4,

	SHADOW = 5,

	DECORATIONS = 6,

	LETTER_SPACING = 7,

	WORD_SPACING = 8
}

interface OH_Drawing_TextTab {
}
declare var OH_Drawing_TextTab: interop.StructType<OH_Drawing_TextTab>;

declare const enum OH_Drawing_TextUndefinedGlyphDisplay {

	DEFAULT = 0,

	TOFU = 1
}

declare const enum OH_Drawing_TextVerticalAlignment {

	BASELINE = 0,

	BOTTOM = 1,

	CENTER = 2,

	TOP = 3
}

declare const enum OH_Drawing_TileMode {
}

interface OH_Drawing_Typeface {
}
declare var OH_Drawing_Typeface: interop.StructType<OH_Drawing_Typeface>;

declare function OH_Drawing_TypefaceCreateDefault(): interop.Pointer | interop.Reference<OH_Drawing_Typeface> | null;

declare function OH_Drawing_TypefaceCreateFromCurrent(current: interop.Pointer | interop.Reference<OH_Drawing_Typeface> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Typeface | null, fontArguments: interop.Pointer | interop.Reference<OH_Drawing_FontArguments> | ArrayBufferLike | ArrayBufferView | OH_Drawing_FontArguments | null): interop.Pointer | interop.Reference<OH_Drawing_Typeface> | null;

declare function OH_Drawing_TypefaceCreateFromFile(path: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, index: number): interop.Pointer | interop.Reference<OH_Drawing_Typeface> | null;

declare function OH_Drawing_TypefaceCreateFromFileWithArguments(path: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, fontArguments: interop.Pointer | interop.Reference<OH_Drawing_FontArguments> | ArrayBufferLike | ArrayBufferView | OH_Drawing_FontArguments | null): interop.Pointer | interop.Reference<OH_Drawing_Typeface> | null;

declare function OH_Drawing_TypefaceCreateFromStream(memoryStream: interop.Pointer | interop.Reference<OH_Drawing_MemoryStream> | ArrayBufferLike | ArrayBufferView | OH_Drawing_MemoryStream | null, index: number): interop.Pointer | interop.Reference<OH_Drawing_Typeface> | null;

declare function OH_Drawing_TypefaceDestroy(typeface: interop.Pointer | interop.Reference<OH_Drawing_Typeface> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Typeface | null): void;

declare function OH_Drawing_TypefaceIsBold(typeface: interop.Pointer | interop.Reference<OH_Drawing_Typeface> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Typeface | null, isBold: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

declare function OH_Drawing_TypefaceIsItalic(typeface: interop.Pointer | interop.Reference<OH_Drawing_Typeface> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Typeface | null, isItalic: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_ErrorCode;

interface OH_Drawing_Typography {
}
declare var OH_Drawing_Typography: interop.StructType<OH_Drawing_Typography>;

interface OH_Drawing_TypographyCreate {
}
declare var OH_Drawing_TypographyCreate: interop.StructType<OH_Drawing_TypographyCreate>;

declare function OH_Drawing_TypographyDestroyEllipsis(ellipsis: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function OH_Drawing_TypographyDestroyLineFontMetrics(lineFontMetric: interop.Pointer | interop.Reference<OH_Drawing_Font_Metrics> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Font_Metrics | null): void;

declare function OH_Drawing_TypographyDestroyTextBox(textBox: interop.Pointer | interop.Reference<OH_Drawing_TextBox> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextBox | null): void;

declare function OH_Drawing_TypographyDidExceedMaxLines(typography: interop.Pointer | interop.Reference<OH_Drawing_Typography> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Typography | null): boolean;

declare function OH_Drawing_TypographyGetAlphabeticBaseline(typography: interop.Pointer | interop.Reference<OH_Drawing_Typography> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Typography | null): number;

declare function OH_Drawing_TypographyGetCharacterPositionAtCoordinateWithBuffer(typography: interop.Pointer | interop.Reference<OH_Drawing_Typography> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Typography | null, dx: number, dy: number, textEncodingType: OH_Drawing_TextEncoding): interop.Pointer | interop.Reference<OH_Drawing_PositionAndAffinity> | null;

declare function OH_Drawing_TypographyGetCharacterRangeForGlyphRangeWithBuffer(typography: interop.Pointer | interop.Reference<OH_Drawing_Typography> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Typography | null, glyphRangeStart: number, glyphRangeEnd: number, actualGlyphRange: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_Drawing_Range> | null> | ArrayBufferLike | ArrayBufferView | null, textEncodingType: OH_Drawing_TextEncoding): interop.Pointer | interop.Reference<OH_Drawing_Range> | null;

declare function OH_Drawing_TypographyGetEffectiveAlignment(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null): number;

declare function OH_Drawing_TypographyGetGlyphPositionAtCoordinate(typography: interop.Pointer | interop.Reference<OH_Drawing_Typography> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Typography | null, dx: number, dy: number): interop.Pointer | interop.Reference<OH_Drawing_PositionAndAffinity> | null;

declare function OH_Drawing_TypographyGetGlyphPositionAtCoordinateWithCluster(typography: interop.Pointer | interop.Reference<OH_Drawing_Typography> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Typography | null, dx: number, dy: number): interop.Pointer | interop.Reference<OH_Drawing_PositionAndAffinity> | null;

declare function OH_Drawing_TypographyGetGlyphRangeForCharacterRangeWithBuffer(typography: interop.Pointer | interop.Reference<OH_Drawing_Typography> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Typography | null, characterRangeStart: number, characterRangeEnd: number, actualCharacterRange: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_Drawing_Range> | null> | ArrayBufferLike | ArrayBufferView | null, textEncodingType: OH_Drawing_TextEncoding): interop.Pointer | interop.Reference<OH_Drawing_Range> | null;

declare function OH_Drawing_TypographyGetHeight(typography: interop.Pointer | interop.Reference<OH_Drawing_Typography> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Typography | null): number;

declare function OH_Drawing_TypographyGetIdeographicBaseline(typography: interop.Pointer | interop.Reference<OH_Drawing_Typography> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Typography | null): number;

declare function OH_Drawing_TypographyGetIndentsWithIndex(typography: interop.Pointer | interop.Reference<OH_Drawing_Typography> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Typography | null, index: number): number;

declare function OH_Drawing_TypographyGetLineCount(typography: interop.Pointer | interop.Reference<OH_Drawing_Typography> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Typography | null): number;

declare function OH_Drawing_TypographyGetLineFontMetrics(typography: interop.Pointer | interop.Reference<OH_Drawing_Typography> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Typography | null, lineNumber: number, fontMetricsSize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<OH_Drawing_Font_Metrics> | null;

declare function OH_Drawing_TypographyGetLineHeight(typography: interop.Pointer | interop.Reference<OH_Drawing_Typography> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Typography | null, lineNumber: number): number;

declare function OH_Drawing_TypographyGetLineInfo(typography: interop.Pointer | interop.Reference<OH_Drawing_Typography> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Typography | null, lineNumber: number, oneLine: boolean, includeWhitespace: boolean, drawingLineMetrics: interop.Pointer | interop.Reference<OH_Drawing_LineMetrics> | ArrayBufferLike | ArrayBufferView | OH_Drawing_LineMetrics | null): boolean;

declare function OH_Drawing_TypographyGetLineMetrics(typography: interop.Pointer | interop.Reference<OH_Drawing_Typography> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Typography | null): interop.Pointer | interop.Reference<OH_Drawing_LineMetrics> | null;

declare function OH_Drawing_TypographyGetLineMetricsAt(typography: interop.Pointer | interop.Reference<OH_Drawing_Typography> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Typography | null, lineNumber: number, lineMetric: interop.Pointer | interop.Reference<OH_Drawing_LineMetrics> | ArrayBufferLike | ArrayBufferView | OH_Drawing_LineMetrics | null): boolean;

declare function OH_Drawing_TypographyGetLineTextRange(typography: interop.Pointer | interop.Reference<OH_Drawing_Typography> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Typography | null, lineNumber: number, includeSpaces: boolean): interop.Pointer | interop.Reference<OH_Drawing_Range> | null;

declare function OH_Drawing_TypographyGetLineWidth(typography: interop.Pointer | interop.Reference<OH_Drawing_Typography> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Typography | null, lineNumber: number): number;

declare function OH_Drawing_TypographyGetLongestLine(typography: interop.Pointer | interop.Reference<OH_Drawing_Typography> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Typography | null): number;

declare function OH_Drawing_TypographyGetLongestLineWithIndent(typography: interop.Pointer | interop.Reference<OH_Drawing_Typography> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Typography | null): number;

declare function OH_Drawing_TypographyGetMaxIntrinsicWidth(typography: interop.Pointer | interop.Reference<OH_Drawing_Typography> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Typography | null): number;

declare function OH_Drawing_TypographyGetMaxWidth(typography: interop.Pointer | interop.Reference<OH_Drawing_Typography> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Typography | null): number;

declare function OH_Drawing_TypographyGetMinIntrinsicWidth(typography: interop.Pointer | interop.Reference<OH_Drawing_Typography> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Typography | null): number;

declare function OH_Drawing_TypographyGetRectsForPlaceholders(typography: interop.Pointer | interop.Reference<OH_Drawing_Typography> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Typography | null): interop.Pointer | interop.Reference<OH_Drawing_TextBox> | null;

declare function OH_Drawing_TypographyGetRectsForRange(typography: interop.Pointer | interop.Reference<OH_Drawing_Typography> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Typography | null, start: number, end: number, heightStyle: OH_Drawing_RectHeightStyle, widthStyle: OH_Drawing_RectWidthStyle): interop.Pointer | interop.Reference<OH_Drawing_TextBox> | null;

declare function OH_Drawing_TypographyGetTextAlign(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null): OH_Drawing_TextAlign;

declare function OH_Drawing_TypographyGetTextDirection(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null): OH_Drawing_TextDirection;

declare function OH_Drawing_TypographyGetTextEllipsis(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null): interop.Pointer | interop.Reference<any> | null;

declare function OH_Drawing_TypographyGetTextLines(typography: interop.Pointer | interop.Reference<OH_Drawing_Typography> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Typography | null): interop.Pointer | interop.Reference<OH_Drawing_Array> | null;

declare function OH_Drawing_TypographyGetTextMaxLines(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null): number;

declare function OH_Drawing_TypographyGetTextStyle(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null): interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | null;

declare function OH_Drawing_TypographyGetUnresolvedGlyphsCount(typography: interop.Pointer | interop.Reference<OH_Drawing_Typography> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Typography | null): number;

declare function OH_Drawing_TypographyGetWordBoundary(typography: interop.Pointer | interop.Reference<OH_Drawing_Typography> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Typography | null, offset: number): interop.Pointer | interop.Reference<OH_Drawing_Range> | null;

declare function OH_Drawing_TypographyHandlerAddEncodedText(handler: interop.Pointer | interop.Reference<OH_Drawing_TypographyCreate> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyCreate | null, text: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, byteLength: number, textEncodingType: OH_Drawing_TextEncoding): void;

declare function OH_Drawing_TypographyHandlerAddPlaceholder(handler: interop.Pointer | interop.Reference<OH_Drawing_TypographyCreate> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyCreate | null, span: interop.Pointer | interop.Reference<OH_Drawing_PlaceholderSpan> | ArrayBufferLike | ArrayBufferView | OH_Drawing_PlaceholderSpan | null): void;

declare function OH_Drawing_TypographyHandlerAddSymbol(handler: interop.Pointer | interop.Reference<OH_Drawing_TypographyCreate> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyCreate | null, symbol: number): void;

declare function OH_Drawing_TypographyHandlerAddText(handler: interop.Pointer | interop.Reference<OH_Drawing_TypographyCreate> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyCreate | null, text: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function OH_Drawing_TypographyHandlerPopTextStyle(handler: interop.Pointer | interop.Reference<OH_Drawing_TypographyCreate> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyCreate | null): void;

declare function OH_Drawing_TypographyHandlerPushTextStyle(handler: interop.Pointer | interop.Reference<OH_Drawing_TypographyCreate> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyCreate | null, style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null): void;

declare function OH_Drawing_TypographyIsEllipsized(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null): boolean;

declare function OH_Drawing_TypographyIsLineUnlimited(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null): boolean;

declare function OH_Drawing_TypographyLayout(typography: interop.Pointer | interop.Reference<OH_Drawing_Typography> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Typography | null, maxWidth: number): void;

declare function OH_Drawing_TypographyLayoutWithConstraintsWithBuffer(typography: interop.Pointer | interop.Reference<OH_Drawing_Typography> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Typography | null, constraintsRect: OH_Drawing_RectSize, fitStrRangeArr: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_Drawing_Array> | null> | ArrayBufferLike | ArrayBufferView | null, fitStrRangeArrayLen: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): OH_Drawing_RectSize;

declare function OH_Drawing_TypographyMarkDirty(typography: interop.Pointer | interop.Reference<OH_Drawing_Typography> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Typography | null): void;

declare function OH_Drawing_TypographyPaint(typography: interop.Pointer | interop.Reference<OH_Drawing_Typography> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Typography | null, canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, positionX: number, positionY: number): void;

declare function OH_Drawing_TypographyPaintOnPath(typography: interop.Pointer | interop.Reference<OH_Drawing_Typography> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Typography | null, canvas: interop.Pointer | interop.Reference<OH_Drawing_Canvas> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Canvas | null, path: interop.Pointer | interop.Reference<OH_Drawing_Path> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Path | null, hOffset: number, vOffset: number): void;

declare function OH_Drawing_TypographySetIndents(typography: interop.Pointer | interop.Reference<OH_Drawing_Typography> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Typography | null, indentsNumber: number, indents: interop.Reference<number>): void;

interface OH_Drawing_TypographyStyle {
}
declare var OH_Drawing_TypographyStyle: interop.StructType<OH_Drawing_TypographyStyle>;

declare const enum OH_Drawing_TypographyStyleAttributeId {

	D_LINE_HEIGHT_MAXIMUM = 0,

	D_LINE_HEIGHT_MINIMUM = 1,

	D_LINE_SPACING = 2,

	I_LINE_HEIGHT_STYLE = 3,

	I_FONT_WIDTH = 4,

	B_COMPRESS_HEAD_PUNCTUATION = 5,

	B_INCLUDE_FONT_PADDING = 6,

	B_FALLBACK_LINE_SPACING = 7,

	I_ELLIPSIS_MODAL = 8
}

declare function OH_Drawing_TypographyStyleDestroyStrutStyle(strutstyle: interop.Pointer | interop.Reference<OH_Drawing_StrutStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_StrutStyle | null): void;

declare function OH_Drawing_TypographyStyleEquals(from: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null, to: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null): boolean;

declare function OH_Drawing_TypographyStyleGetEffectiveAlignment(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null): OH_Drawing_TextAlign;

declare function OH_Drawing_TypographyStyleGetFontStyleStruct(drawingStyle: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null): OH_Drawing_FontStyleStruct;

declare function OH_Drawing_TypographyStyleGetStrutStyle(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null): interop.Pointer | interop.Reference<OH_Drawing_StrutStyle> | null;

declare function OH_Drawing_TypographyStyleIsHintEnabled(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null): boolean;

declare function OH_Drawing_TypographyStyleSetHintsEnabled(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null, hintsEnabled: boolean): void;

declare function OH_Drawing_TypographyStyleStrutStyleEquals(from: interop.Pointer | interop.Reference<OH_Drawing_StrutStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_StrutStyle | null, to: interop.Pointer | interop.Reference<OH_Drawing_StrutStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_StrutStyle | null): boolean;

declare function OH_Drawing_TypographyTextGetHeightBehavior(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null): OH_Drawing_TextHeightBehavior;

declare function OH_Drawing_TypographyTextGetLineStyle(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null): boolean;

declare function OH_Drawing_TypographyTextSetHeightBehavior(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null, heightMode: OH_Drawing_TextHeightBehavior): void;

declare function OH_Drawing_TypographyTextlineGetStyleOnly(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null): boolean;

declare function OH_Drawing_TypographyTextlineStyleDestroyFontFamilies(fontFamilies: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, fontFamiliesNum: number): void;

declare function OH_Drawing_TypographyTextlineStyleGetFontFamilies(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null, num: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null;

declare function OH_Drawing_TypographyTextlineStyleGetFontSize(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null): number;

declare function OH_Drawing_TypographyTextlineStyleGetFontStyle(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null): OH_Drawing_FontStyle;

declare function OH_Drawing_TypographyTextlineStyleGetFontWeight(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null): OH_Drawing_FontWeight;

declare function OH_Drawing_TypographyTextlineStyleGetHalfLeading(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null): boolean;

declare function OH_Drawing_TypographyTextlineStyleGetHeightOnly(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null): boolean;

declare function OH_Drawing_TypographyTextlineStyleGetHeightScale(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null): number;

declare function OH_Drawing_TypographyTextlineStyleGetSpacingScale(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null): number;

declare function OH_Drawing_TypographyUpdateDecoration(typography: interop.Pointer | interop.Reference<OH_Drawing_Typography> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Typography | null, decoration: OH_Drawing_TextDecoration): void;

declare function OH_Drawing_TypographyUpdateDecorationColor(typography: interop.Pointer | interop.Reference<OH_Drawing_Typography> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Typography | null, color: number): void;

declare function OH_Drawing_TypographyUpdateDecorationStyle(typography: interop.Pointer | interop.Reference<OH_Drawing_Typography> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Typography | null, decorationStyle: OH_Drawing_TextDecorationStyle): void;

declare function OH_Drawing_TypographyUpdateDecorationThicknessScale(typography: interop.Pointer | interop.Reference<OH_Drawing_Typography> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Typography | null, decorationThicknessScale: number): void;

declare function OH_Drawing_TypographyUpdateFontColor(typography: interop.Pointer | interop.Reference<OH_Drawing_Typography> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Typography | null, color: number): void;

declare function OH_Drawing_TypographyUpdateFontSize(typography: interop.Pointer | interop.Reference<OH_Drawing_Typography> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Typography | null, from: number, to: number, fontSize: number): void;

declare function OH_Drawing_UnregisterFont(fontCollection: interop.Pointer | interop.Reference<OH_Drawing_FontCollection> | ArrayBufferLike | ArrayBufferView | OH_Drawing_FontCollection | null, fontFamily: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

declare const enum OH_Drawing_VertexMode {

	TRIANGLES = 0,

	TRIANGLES_STRIP = 1,

	TRIANGLE_FAN = 2
}

declare const enum OH_Drawing_WordBreakType {

	NORMAL = 0,

	BREAK_ALL = 1,

	BREAK_WORD = 2,

	BREAK_HYPHEN = 3
}

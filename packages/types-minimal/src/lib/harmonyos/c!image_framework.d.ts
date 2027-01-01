
declare const enum IMAGE_ALLOCATOR_MODE {

	AUTO = 0,

	DMA = 1,

	SHARED_MEMORY = 2
}

declare const enum IMAGE_ALLOCATOR_TYPE {

	AUTO = 0,

	DMA = 1,

	SHARE_MEMORY = 2
}

declare const enum IMAGE_DYNAMIC_RANGE {

	AUTO = 0,

	SDR = 1,

	HDR = 2
}

declare const enum IMAGE_PACKER_DYNAMIC_RANGE {

	AUTO = 0,

	SDR = 1
}

declare const IMAGE_RESULT_BASE: number;

declare const enum IRNdkErrCode {

	SUCCESS = 0,

	BAD_PARAMETER = -1,

	IMAGE_RESULT_BASE = 62980096,

	ERR_IPC = 62980097,

	ERR_SHAMEM_NOT_EXIST = 62980098,

	ERR_SHAMEM_DATA_ABNORMAL = 62980099,

	DECODE_ABNORMAL = 62980100,

	DATA_ABNORMAL = 62980101,

	MALLOC_ABNORMAL = 62980102,

	DATA_UNSUPPORT = 62980103,

	INIT_ABNORMAL = 62980104,

	GET_DATA_ABNORMAL = 62980105,

	TOO_LARGE = 62980106,

	TRANSFORM = 62980107,

	COLOR_CONVERT = 62980108,

	CROP = 62980109,

	SOURCE_DATA = 62980110,

	SOURCE_DATA_INCOMPLETE = 62980111,

	MISMATCHED_FORMAT = 62980112,

	UNKNOWN_FORMAT = 62980113,

	SOURCE_UNRESOLVED = 62980114,

	INVALID_PARAMETER = 62980115,

	DECODE_FAILED = 62980116,

	PLUGIN_REGISTER_FAILED = 62980117,

	PLUGIN_CREATE_FAILED = 62980118,

	ENCODE_FAILED = 62980119,

	ADD_PIXEL_MAP_FAILED = 62980120,

	HW_DECODE_UNSUPPORT = 62980121,

	DECODE_HEAD_ABNORMAL = 62980122,

	DECODE_EXIF_UNSUPPORT = 62980123,

	PROPERTY_NOT_EXIST = 62980124,

	MEDIA_DATA_UNSUPPORT = 62980126,

	MEDIA_TOO_LARGE = 62980127,

	MEDIA_MALLOC_FAILED = 62980128,

	MEDIA_END_OF_STREAM = 62980129,

	MEDIA_IO_ABNORMAL = 62980130,

	MEDIA_MALFORMED = 62980131,

	MEDIA_BUFFER_TOO_SMALL = 62980132,

	MEDIA_OUT_OF_RANGE = 62980133,

	MEDIA_STATUS_ABNORMAL = 62980134,

	MEDIA_VALUE_INVALID = 62980135,

	MEDIA_NULL_POINTER = 62980136,

	MEDIA_INVALID_OPERATION = 62980137,

	MEDIA_ERR_PLAYER_NOT_INIT = 62980138,

	MEDIA_EARLY_PREPARE = 62980139,

	MEDIA_SEEK_ERR = 62980140,

	MEDIA_PERMISSION_DENIED = 62980141,

	MEDIA_DEAD_OBJECT = 62980142,

	MEDIA_TIMED_OUT = 62980143,

	MEDIA_TRACK_NOT_ALL_SUPPORTED = 62980144,

	MEDIA_ADAPTER_INIT_FAILED = 62980145,

	MEDIA_WRITE_PARCEL_FAIL = 62980146,

	MEDIA_READ_PARCEL_FAIL = 62980147,

	MEDIA_NO_AVAIL_BUFFER = 62980148,

	MEDIA_INVALID_PARAM = 62980149,

	MEDIA_CODEC_ADAPTER_NOT_EXIST = 62980150,

	MEDIA_CREATE_CODEC_ADAPTER_FAILED = 62980151,

	MEDIA_CODEC_ADAPTER_NOT_INIT = 62980152,

	MEDIA_ZCODEC_CREATE_FAILED = 62980153,

	MEDIA_ZCODEC_NOT_EXIST = 62980154,

	MEDIA_JNI_CLASS_NOT_EXIST = 62980155,

	MEDIA_JNI_METHOD_NOT_EXIST = 62980156,

	MEDIA_JNI_NEW_OBJ_FAILED = 62980157,

	MEDIA_JNI_COMMON_ERROR = 62980158,

	MEDIA_DISTRIBUTE_NOT_SUPPORT = 62980159,

	MEDIA_SOURCE_NOT_SET = 62980160,

	MEDIA_RTSP_ADAPTER_NOT_INIT = 62980161,

	MEDIA_RTSP_ADAPTER_NOT_EXIST = 62980162,

	MEDIA_RTSP_SURFACE_UNSUPPORT = 62980163,

	MEDIA_RTSP_CAPTURE_NOT_INIT = 62980164,

	MEDIA_RTSP_SOURCE_URL_INVALID = 62980165,

	MEDIA_RTSP_VIDEO_TRACK_NOT_FOUND = 62980166,

	MEDIA_RTSP_CAMERA_NUM_REACH_MAX = 62980167,

	MEDIA_SET_VOLUME = 62980168,

	MEDIA_NUMBER_OVERFLOW = 62980169,

	MEDIA_DIS_PLAYER_UNSUPPORTED = 62980170,

	MEDIA_DENCODE_ICC_FAILED = 62980171,

	MEDIA_ENCODE_ICC_FAILED = 62980172,

	MEDIA_READ_PIXELMAP_FAILED = 62980246,

	MEDIA_WRITE_PIXELMAP_FAILED = 62980247,

	MEDIA_PIXELMAP_NOT_ALLOW_MODIFY = 62980248,

	MEDIA_CONFIG_FAILED = 62980249,

	JNI_ENV_ABNORMAL = 62980250,

	SURFACE_GRALLOC_BUFFER_FAILED = 62980251,

	CREATE_SURFACE_FAILED = 62980252,

	SURFACE_GET_PARAMETER_FAILED = 62980253,

	GET_SURFACE_FAILED = 62980254,

	SURFACE_ACQUIRE_BUFFER_FAILED = 62980255,

	SURFACE_REQUEST_BUFFER_FAILED = 62980256,

	REGISTER_LISTENER_FAILED = 62980257,

	REGISTER_BUFFER_FAILED = 62980258,

	FREAD_FAILED = 62980259,

	PEEK_FAILED = 62980260,

	SEEK_FAILED = 62980261,

	STREAM_SIZE_ERROR = 62980262,

	FILE_FD_ERROR = 62980263,

	FILE_DAMAGED = 62980264,

	CREATE_DECODER_FAILED = 62980265,

	CREATE_ENCODER_FAILED = 62980266,

	CHECK_FORMAT_ERROR = 62980267,

	THIRDPART_SKIA_ERROR = 62980268,

	HW_DECODE_FAILED = 62980269,

	ALLOCATER_TYPE_ERROR = 62980270,

	ALPHA_TYPE_ERROR = 62980271,

	INDEX_INVALID = 62980272,

	MEDIA_UNKNOWN = 62980296
}

interface ImageNative {
}
declare var ImageNative: interop.StructType<ImageNative>;

/** Struct tag of {@link ImageNative}. */
type ImageNative_ = ImageNative;
declare var ImageNative_: typeof ImageNative;

interface ImagePacker_Native {
}
declare var ImagePacker_Native: interop.StructType<ImagePacker_Native>;

/** Struct tag of {@link ImagePacker_Native}. */
type ImagePacker_Native_ = ImagePacker_Native;
declare var ImagePacker_Native_: typeof ImagePacker_Native;

interface ImagePacker_Opts {
	format: string | null;
	quality: number;
}
declare var ImagePacker_Opts: interop.StructType<ImagePacker_Opts>;

/** Struct tag of {@link ImagePacker_Opts}. */
type ImagePacker_Opts_ = ImagePacker_Opts;
declare var ImagePacker_Opts_: typeof ImagePacker_Opts;

interface ImageReceiverNative {
}
declare var ImageReceiverNative: interop.StructType<ImageReceiverNative>;

/** Struct tag of {@link ImageReceiverNative}. */
type ImageReceiverNative_ = ImageReceiverNative;
declare var ImageReceiverNative_: typeof ImageReceiverNative;

declare const enum Image_AuxiliaryPictureType {

	GAINMAP = 1,

	DEPTH_MAP = 2,

	UNREFOCUS_MAP = 3,

	LINEAR_MAP = 4,

	FRAGMENT_MAP = 5
}

declare const enum Image_CropAndScaleStrategy {

	SCALE_FIRST = 1,

	CROP_FIRST = 2
}

declare const enum Image_ErrorCode {

	SUCCESS = 0,

	BAD_PARAMETER = 401,

	UNSUPPORTED_MIME_TYPE = 7600101,

	UNKNOWN_MIME_TYPE = 7600102,

	TOO_LARGE = 7600103,

	GET_IMAGE_DATA_FAILED = 7600104,

	DMA_NOT_EXIST = 7600173,

	DMA_OPERATION_FAILED = 7600174,

	UNSUPPORTED_OPERATION = 7600201,

	UNSUPPORTED_METADATA = 7600202,

	UNSUPPORTED_CONVERSION = 7600203,

	INVALID_REGION = 7600204,

	UNSUPPORTED_MEMORY_FORMAT = 7600205,

	INVALID_PARAMETER = 7600206,

	UNSUPPORTED_DATA_FORMAT = 7600207,

	ALLOC_FAILED = 7600301,

	COPY_FAILED = 7600302,

	LOCK_UNLOCK_FAILED = 7600303,

	INIT_FAILED = 7600304,

	CREATE_PIXELMAP_FAILED = 7600305,

	ALLOCATOR_MODE_UNSUPPORTED = 7600501,

	UNKNOWN_ERROR = 7600901,

	BAD_SOURCE = 7700101,

	SOURCE_UNSUPPORTED_MIME_TYPE = 7700102,

	SOURCE_TOO_LARGE = 7700103,

	SOURCE_UNSUPPORTED_ALLOCATOR_TYPE = 7700201,

	SOURCE_UNSUPPORTED_METADATA = 7700202,

	SOURCE_UNSUPPORTED_OPTIONS = 7700203,

	SOURCE_INVALID_PARAMETER = 7700204,

	DECODE_FAILED = 7700301,

	SOURCE_ALLOC_FAILED = 7700302,

	PACKER_INVALID_PARAMETER = 7800202,

	ENCODE_FAILED = 7800301,

	RECEIVER_INVALID_PARAMETER = 7900201
}

declare const enum Image_MetadataType {

	EXIF_METADATA = 1,

	FRAGMENT_METADATA = 2,

	GIF_METADATA = 5
}

interface Image_MimeType {
	data: interop.Pointer | interop.Reference<any> | null;
	size: number;
}
declare var Image_MimeType: interop.StructType<Image_MimeType>;

/** Struct tag of {@link Image_MimeType}. */
type Image_String = Image_MimeType;
declare var Image_String: typeof Image_MimeType;

interface Image_PositionArea {
	pixels: interop.Pointer | interop.Reference<any> | null;
	pixelsSize: number;
	offset: number;
	stride: number;
	region: Image_Region;
}
declare var Image_PositionArea: interop.StructType<Image_PositionArea>;

interface Image_Region {
	x: number;
	y: number;
	width: number;
	height: number;
}
declare var Image_Region: interop.StructType<Image_Region>;

interface Image_Scale {
	x: number;
	y: number;
}
declare var Image_Scale: interop.StructType<Image_Scale>;

interface Image_Size {
	width: number;
	height: number;
}
declare var Image_Size: interop.StructType<Image_Size>;

declare const OHOS_IMAGE_COMPONENT_FORMAT_JPEG: number;

declare const OHOS_IMAGE_COMPONENT_FORMAT_YUV_U: number;

declare const OHOS_IMAGE_COMPONENT_FORMAT_YUV_V: number;

declare const OHOS_IMAGE_COMPONENT_FORMAT_YUV_Y: number;

declare const OHOS_IMAGE_FORMAT_JPEG: number;

declare const OHOS_IMAGE_FORMAT_YCBCR_422_SP: number;

declare const OHOS_PIXEL_MAP_ALPHA_TYPE_OPAQUE: number;

declare const OHOS_PIXEL_MAP_ALPHA_TYPE_PREMUL: number;

declare const OHOS_PIXEL_MAP_ALPHA_TYPE_UNKNOWN: number;

declare const OHOS_PIXEL_MAP_ALPHA_TYPE_UNPREMUL: number;

declare const OHOS_PIXEL_MAP_EDITABLE: number;

declare const OHOS_PIXEL_MAP_READ_ONLY: number;

interface OH_AuxiliaryPictureInfo {
}
declare var OH_AuxiliaryPictureInfo: interop.StructType<OH_AuxiliaryPictureInfo>;

declare function OH_AuxiliaryPictureInfo_Create(info: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_AuxiliaryPictureInfo> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_AuxiliaryPictureInfo_GetPixelFormat(info: interop.Pointer | interop.Reference<OH_AuxiliaryPictureInfo> | ArrayBufferLike | ArrayBufferView | OH_AuxiliaryPictureInfo | null, pixelFormat: interop.Pointer | interop.Reference<PIXEL_FORMAT> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_AuxiliaryPictureInfo_GetRowStride(info: interop.Pointer | interop.Reference<OH_AuxiliaryPictureInfo> | ArrayBufferLike | ArrayBufferView | OH_AuxiliaryPictureInfo | null, rowStride: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_AuxiliaryPictureInfo_GetSize(info: interop.Pointer | interop.Reference<OH_AuxiliaryPictureInfo> | ArrayBufferLike | ArrayBufferView | OH_AuxiliaryPictureInfo | null, size: interop.Pointer | interop.Reference<Image_Size> | ArrayBufferLike | ArrayBufferView | Image_Size | null): Image_ErrorCode;

declare function OH_AuxiliaryPictureInfo_GetType(info: interop.Pointer | interop.Reference<OH_AuxiliaryPictureInfo> | ArrayBufferLike | ArrayBufferView | OH_AuxiliaryPictureInfo | null, type: interop.Pointer | interop.Reference<Image_AuxiliaryPictureType> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_AuxiliaryPictureInfo_Release(info: interop.Pointer | interop.Reference<OH_AuxiliaryPictureInfo> | ArrayBufferLike | ArrayBufferView | OH_AuxiliaryPictureInfo | null): Image_ErrorCode;

declare function OH_AuxiliaryPictureInfo_SetPixelFormat(info: interop.Pointer | interop.Reference<OH_AuxiliaryPictureInfo> | ArrayBufferLike | ArrayBufferView | OH_AuxiliaryPictureInfo | null, pixelFormat: PIXEL_FORMAT): Image_ErrorCode;

declare function OH_AuxiliaryPictureInfo_SetRowStride(info: interop.Pointer | interop.Reference<OH_AuxiliaryPictureInfo> | ArrayBufferLike | ArrayBufferView | OH_AuxiliaryPictureInfo | null, rowStride: number): Image_ErrorCode;

declare function OH_AuxiliaryPictureInfo_SetSize(info: interop.Pointer | interop.Reference<OH_AuxiliaryPictureInfo> | ArrayBufferLike | ArrayBufferView | OH_AuxiliaryPictureInfo | null, size: interop.Pointer | interop.Reference<Image_Size> | ArrayBufferLike | ArrayBufferView | Image_Size | null): Image_ErrorCode;

declare function OH_AuxiliaryPictureInfo_SetType(info: interop.Pointer | interop.Reference<OH_AuxiliaryPictureInfo> | ArrayBufferLike | ArrayBufferView | OH_AuxiliaryPictureInfo | null, type: Image_AuxiliaryPictureType): Image_ErrorCode;

interface OH_AuxiliaryPictureNative {
}
declare var OH_AuxiliaryPictureNative: interop.StructType<OH_AuxiliaryPictureNative>;

declare function OH_AuxiliaryPictureNative_Create(data: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, dataLength: number, size: interop.Pointer | interop.Reference<Image_Size> | ArrayBufferLike | ArrayBufferView | Image_Size | null, type: Image_AuxiliaryPictureType, auxiliaryPicture: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_AuxiliaryPictureNative> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_AuxiliaryPictureNative_GetInfo(auxiliaryPicture: interop.Pointer | interop.Reference<OH_AuxiliaryPictureNative> | ArrayBufferLike | ArrayBufferView | OH_AuxiliaryPictureNative | null, info: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_AuxiliaryPictureInfo> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_AuxiliaryPictureNative_GetMetadata(auxiliaryPicture: interop.Pointer | interop.Reference<OH_AuxiliaryPictureNative> | ArrayBufferLike | ArrayBufferView | OH_AuxiliaryPictureNative | null, metadataType: Image_MetadataType, metadata: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_PictureMetadata> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_AuxiliaryPictureNative_GetType(auxiliaryPicture: interop.Pointer | interop.Reference<OH_AuxiliaryPictureNative> | ArrayBufferLike | ArrayBufferView | OH_AuxiliaryPictureNative | null, type: interop.Pointer | interop.Reference<Image_AuxiliaryPictureType> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_AuxiliaryPictureNative_ReadPixels(auxiliaryPicture: interop.Pointer | interop.Reference<OH_AuxiliaryPictureNative> | ArrayBufferLike | ArrayBufferView | OH_AuxiliaryPictureNative | null, destination: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, bufferSize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_AuxiliaryPictureNative_Release(picture: interop.Pointer | interop.Reference<OH_AuxiliaryPictureNative> | ArrayBufferLike | ArrayBufferView | OH_AuxiliaryPictureNative | null): Image_ErrorCode;

declare function OH_AuxiliaryPictureNative_SetInfo(auxiliaryPicture: interop.Pointer | interop.Reference<OH_AuxiliaryPictureNative> | ArrayBufferLike | ArrayBufferView | OH_AuxiliaryPictureNative | null, info: interop.Pointer | interop.Reference<OH_AuxiliaryPictureInfo> | ArrayBufferLike | ArrayBufferView | OH_AuxiliaryPictureInfo | null): Image_ErrorCode;

declare function OH_AuxiliaryPictureNative_SetMetadata(auxiliaryPicture: interop.Pointer | interop.Reference<OH_AuxiliaryPictureNative> | ArrayBufferLike | ArrayBufferView | OH_AuxiliaryPictureNative | null, metadataType: Image_MetadataType, metadata: interop.Pointer | interop.Reference<OH_PictureMetadata> | ArrayBufferLike | ArrayBufferView | OH_PictureMetadata | null): Image_ErrorCode;

declare function OH_AuxiliaryPictureNative_WritePixels(auxiliaryPicture: interop.Pointer | interop.Reference<OH_AuxiliaryPictureNative> | ArrayBufferLike | ArrayBufferView | OH_AuxiliaryPictureNative | null, source: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, bufferSize: number): Image_ErrorCode;

interface OH_ComposeOptions {
}
declare var OH_ComposeOptions: interop.StructType<OH_ComposeOptions>;

declare function OH_ComposeOptions_Create(options: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_ComposeOptions> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_ComposeOptions_GetDesiredPixelFormat(options: interop.Pointer | interop.Reference<OH_ComposeOptions> | ArrayBufferLike | ArrayBufferView | OH_ComposeOptions | null, desiredPixelFormat: interop.Pointer | interop.Reference<PIXEL_FORMAT> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_ComposeOptions_Release(options: interop.Pointer | interop.Reference<OH_ComposeOptions> | ArrayBufferLike | ArrayBufferView | OH_ComposeOptions | null): Image_ErrorCode;

declare function OH_ComposeOptions_SetDesiredPixelFormat(options: interop.Pointer | interop.Reference<OH_ComposeOptions> | ArrayBufferLike | ArrayBufferView | OH_ComposeOptions | null, desiredPixelFormat: PIXEL_FORMAT): Image_ErrorCode;

interface OH_DecodingOptions {
}
declare var OH_DecodingOptions: interop.StructType<OH_DecodingOptions>;

interface OH_DecodingOptionsForPicture {
}
declare var OH_DecodingOptionsForPicture: interop.StructType<OH_DecodingOptionsForPicture>;

declare function OH_DecodingOptionsForPicture_Create(options: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_DecodingOptionsForPicture> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_DecodingOptionsForPicture_GetDesiredAuxiliaryPictures(options: interop.Pointer | interop.Reference<OH_DecodingOptionsForPicture> | ArrayBufferLike | ArrayBufferView | OH_DecodingOptionsForPicture | null, desiredAuxiliaryPictures: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<Image_AuxiliaryPictureType> | null> | ArrayBufferLike | ArrayBufferView | null, length: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_DecodingOptionsForPicture_Release(options: interop.Pointer | interop.Reference<OH_DecodingOptionsForPicture> | ArrayBufferLike | ArrayBufferView | OH_DecodingOptionsForPicture | null): Image_ErrorCode;

declare function OH_DecodingOptionsForPicture_SetDesiredAuxiliaryPictures(options: interop.Pointer | interop.Reference<OH_DecodingOptionsForPicture> | ArrayBufferLike | ArrayBufferView | OH_DecodingOptionsForPicture | null, desiredAuxiliaryPictures: interop.Pointer | interop.Reference<Image_AuxiliaryPictureType> | ArrayBufferLike | ArrayBufferView | null, length: number): Image_ErrorCode;

declare function OH_DecodingOptions_Create(options: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_DecodingOptions> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_DecodingOptions_GetCropAndScaleStrategy(options: interop.Pointer | interop.Reference<OH_DecodingOptions> | ArrayBufferLike | ArrayBufferView | OH_DecodingOptions | null, cropAndScaleStrategy: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_DecodingOptions_GetCropRegion(options: interop.Pointer | interop.Reference<OH_DecodingOptions> | ArrayBufferLike | ArrayBufferView | OH_DecodingOptions | null, cropRegion: interop.Pointer | interop.Reference<Image_Region> | ArrayBufferLike | ArrayBufferView | Image_Region | null): Image_ErrorCode;

declare function OH_DecodingOptions_GetDesiredColorSpace(options: interop.Pointer | interop.Reference<OH_DecodingOptions> | ArrayBufferLike | ArrayBufferView | OH_DecodingOptions | null, colorSpace: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_DecodingOptions_GetDesiredDynamicRange(options: interop.Pointer | interop.Reference<OH_DecodingOptions> | ArrayBufferLike | ArrayBufferView | OH_DecodingOptions | null, desiredDynamicRange: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_DecodingOptions_GetDesiredRegion(options: interop.Pointer | interop.Reference<OH_DecodingOptions> | ArrayBufferLike | ArrayBufferView | OH_DecodingOptions | null, desiredRegion: interop.Pointer | interop.Reference<Image_Region> | ArrayBufferLike | ArrayBufferView | Image_Region | null): Image_ErrorCode;

declare function OH_DecodingOptions_GetDesiredSize(options: interop.Pointer | interop.Reference<OH_DecodingOptions> | ArrayBufferLike | ArrayBufferView | OH_DecodingOptions | null, desiredSize: interop.Pointer | interop.Reference<Image_Size> | ArrayBufferLike | ArrayBufferView | Image_Size | null): Image_ErrorCode;

declare function OH_DecodingOptions_GetIndex(options: interop.Pointer | interop.Reference<OH_DecodingOptions> | ArrayBufferLike | ArrayBufferView | OH_DecodingOptions | null, index: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_DecodingOptions_GetPixelFormat(options: interop.Pointer | interop.Reference<OH_DecodingOptions> | ArrayBufferLike | ArrayBufferView | OH_DecodingOptions | null, pixelFormat: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_DecodingOptions_GetRotate(options: interop.Pointer | interop.Reference<OH_DecodingOptions> | ArrayBufferLike | ArrayBufferView | OH_DecodingOptions | null, rotate: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_DecodingOptions_Release(options: interop.Pointer | interop.Reference<OH_DecodingOptions> | ArrayBufferLike | ArrayBufferView | OH_DecodingOptions | null): Image_ErrorCode;

declare function OH_DecodingOptions_SetCropAndScaleStrategy(options: interop.Pointer | interop.Reference<OH_DecodingOptions> | ArrayBufferLike | ArrayBufferView | OH_DecodingOptions | null, cropAndScaleStrategy: number): Image_ErrorCode;

declare function OH_DecodingOptions_SetCropRegion(options: interop.Pointer | interop.Reference<OH_DecodingOptions> | ArrayBufferLike | ArrayBufferView | OH_DecodingOptions | null, cropRegion: interop.Pointer | interop.Reference<Image_Region> | ArrayBufferLike | ArrayBufferView | Image_Region | null): Image_ErrorCode;

declare function OH_DecodingOptions_SetDesiredColorSpace(options: interop.Pointer | interop.Reference<OH_DecodingOptions> | ArrayBufferLike | ArrayBufferView | OH_DecodingOptions | null, colorSpace: number): Image_ErrorCode;

declare function OH_DecodingOptions_SetDesiredDynamicRange(options: interop.Pointer | interop.Reference<OH_DecodingOptions> | ArrayBufferLike | ArrayBufferView | OH_DecodingOptions | null, desiredDynamicRange: number): Image_ErrorCode;

declare function OH_DecodingOptions_SetDesiredRegion(options: interop.Pointer | interop.Reference<OH_DecodingOptions> | ArrayBufferLike | ArrayBufferView | OH_DecodingOptions | null, desiredRegion: interop.Pointer | interop.Reference<Image_Region> | ArrayBufferLike | ArrayBufferView | Image_Region | null): Image_ErrorCode;

declare function OH_DecodingOptions_SetDesiredSize(options: interop.Pointer | interop.Reference<OH_DecodingOptions> | ArrayBufferLike | ArrayBufferView | OH_DecodingOptions | null, desiredSize: interop.Pointer | interop.Reference<Image_Size> | ArrayBufferLike | ArrayBufferView | Image_Size | null): Image_ErrorCode;

declare function OH_DecodingOptions_SetIndex(options: interop.Pointer | interop.Reference<OH_DecodingOptions> | ArrayBufferLike | ArrayBufferView | OH_DecodingOptions | null, index: number): Image_ErrorCode;

declare function OH_DecodingOptions_SetPixelFormat(options: interop.Pointer | interop.Reference<OH_DecodingOptions> | ArrayBufferLike | ArrayBufferView | OH_DecodingOptions | null, pixelFormat: number): Image_ErrorCode;

declare function OH_DecodingOptions_SetRotate(options: interop.Pointer | interop.Reference<OH_DecodingOptions> | ArrayBufferLike | ArrayBufferView | OH_DecodingOptions | null, rotate: number): Image_ErrorCode;

interface OH_ImageBufferData {
	rowStride: interop.Pointer | interop.Reference<number> | null;
	pixelStride: interop.Pointer | interop.Reference<number> | null;
	numStride: number;
	bufferSize: number;
	nativeBuffer: interop.Pointer | interop.Reference<OH_NativeBuffer> | null;
}
declare var OH_ImageBufferData: interop.StructType<OH_ImageBufferData>;

interface OH_ImageNative {
}
declare var OH_ImageNative: interop.StructType<OH_ImageNative>;

declare function OH_ImageNative_GetBufferData(image: interop.Pointer | interop.Reference<OH_ImageNative> | ArrayBufferLike | ArrayBufferView | OH_ImageNative | null, imageBufferData: interop.Pointer | interop.Reference<OH_ImageBufferData> | ArrayBufferLike | ArrayBufferView | OH_ImageBufferData | null): Image_ErrorCode;

declare function OH_ImageNative_GetBufferSize(image: interop.Pointer | interop.Reference<OH_ImageNative> | ArrayBufferLike | ArrayBufferView | OH_ImageNative | null, componentType: number, size: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_ImageNative_GetByteBuffer(image: interop.Pointer | interop.Reference<OH_ImageNative> | ArrayBufferLike | ArrayBufferView | OH_ImageNative | null, componentType: number, nativeBuffer: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_NativeBuffer> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_ImageNative_GetColorSpace(image: interop.Pointer | interop.Reference<OH_ImageNative> | ArrayBufferLike | ArrayBufferView | OH_ImageNative | null, colorSpaceName: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_ImageNative_GetComponentTypes(image: interop.Pointer | interop.Reference<OH_ImageNative> | ArrayBufferLike | ArrayBufferView | OH_ImageNative | null, types: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<number> | null> | ArrayBufferLike | ArrayBufferView | null, typeSize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_ImageNative_GetFormat(image: interop.Pointer | interop.Reference<OH_ImageNative> | ArrayBufferLike | ArrayBufferView | OH_ImageNative | null, format: interop.Pointer | interop.Reference<OH_NativeBuffer_Format> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_ImageNative_GetImageSize(image: interop.Pointer | interop.Reference<OH_ImageNative> | ArrayBufferLike | ArrayBufferView | OH_ImageNative | null, size: interop.Pointer | interop.Reference<Image_Size> | ArrayBufferLike | ArrayBufferView | Image_Size | null): Image_ErrorCode;

declare function OH_ImageNative_GetPixelStride(image: interop.Pointer | interop.Reference<OH_ImageNative> | ArrayBufferLike | ArrayBufferView | OH_ImageNative | null, componentType: number, pixelStride: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_ImageNative_GetRowStride(image: interop.Pointer | interop.Reference<OH_ImageNative> | ArrayBufferLike | ArrayBufferView | OH_ImageNative | null, componentType: number, rowStride: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_ImageNative_GetTimestamp(image: interop.Pointer | interop.Reference<OH_ImageNative> | ArrayBufferLike | ArrayBufferView | OH_ImageNative | null, timestamp: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_ImageNative_Release(image: interop.Pointer | interop.Reference<OH_ImageNative> | ArrayBufferLike | ArrayBufferView | OH_ImageNative | null): Image_ErrorCode;

interface OH_ImagePackerNative {
}
declare var OH_ImagePackerNative: interop.StructType<OH_ImagePackerNative>;

declare function OH_ImagePackerNative_Create(imagePacker: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_ImagePackerNative> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_ImagePackerNative_GetSupportedFormats(supportedFormats: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<Image_MimeType> | null> | ArrayBufferLike | ArrayBufferView | null, length: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_ImagePackerNative_PackToDataFromImageSource(imagePacker: interop.Pointer | interop.Reference<OH_ImagePackerNative> | ArrayBufferLike | ArrayBufferView | OH_ImagePackerNative | null, options: interop.Pointer | interop.Reference<OH_PackingOptions> | ArrayBufferLike | ArrayBufferView | OH_PackingOptions | null, imageSource: interop.Pointer | interop.Reference<OH_ImageSourceNative> | ArrayBufferLike | ArrayBufferView | OH_ImageSourceNative | null, outData: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_ImagePackerNative_PackToDataFromPicture(imagePacker: interop.Pointer | interop.Reference<OH_ImagePackerNative> | ArrayBufferLike | ArrayBufferView | OH_ImagePackerNative | null, options: interop.Pointer | interop.Reference<OH_PackingOptions> | ArrayBufferLike | ArrayBufferView | OH_PackingOptions | null, picture: interop.Pointer | interop.Reference<OH_PictureNative> | ArrayBufferLike | ArrayBufferView | OH_PictureNative | null, outData: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_ImagePackerNative_PackToDataFromPixelmap(imagePacker: interop.Pointer | interop.Reference<OH_ImagePackerNative> | ArrayBufferLike | ArrayBufferView | OH_ImagePackerNative | null, options: interop.Pointer | interop.Reference<OH_PackingOptions> | ArrayBufferLike | ArrayBufferView | OH_PackingOptions | null, pixelmap: interop.Pointer | interop.Reference<OH_PixelmapNative> | ArrayBufferLike | ArrayBufferView | OH_PixelmapNative | null, outData: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_ImagePackerNative_PackToDataFromPixelmapSequence(imagePacker: interop.Pointer | interop.Reference<OH_ImagePackerNative> | ArrayBufferLike | ArrayBufferView | OH_ImagePackerNative | null, options: interop.Pointer | interop.Reference<OH_PackingOptionsForSequence> | ArrayBufferLike | ArrayBufferView | OH_PackingOptionsForSequence | null, pixelmapSequence: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_PixelmapNative> | null> | ArrayBufferLike | ArrayBufferView | null, sequenceLength: number, outData: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, outDataSize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_ImagePackerNative_PackToFileFromImageSource(imagePacker: interop.Pointer | interop.Reference<OH_ImagePackerNative> | ArrayBufferLike | ArrayBufferView | OH_ImagePackerNative | null, options: interop.Pointer | interop.Reference<OH_PackingOptions> | ArrayBufferLike | ArrayBufferView | OH_PackingOptions | null, imageSource: interop.Pointer | interop.Reference<OH_ImageSourceNative> | ArrayBufferLike | ArrayBufferView | OH_ImageSourceNative | null, fd: number): Image_ErrorCode;

declare function OH_ImagePackerNative_PackToFileFromPicture(imagePacker: interop.Pointer | interop.Reference<OH_ImagePackerNative> | ArrayBufferLike | ArrayBufferView | OH_ImagePackerNative | null, options: interop.Pointer | interop.Reference<OH_PackingOptions> | ArrayBufferLike | ArrayBufferView | OH_PackingOptions | null, picture: interop.Pointer | interop.Reference<OH_PictureNative> | ArrayBufferLike | ArrayBufferView | OH_PictureNative | null, fd: number): Image_ErrorCode;

declare function OH_ImagePackerNative_PackToFileFromPixelmap(imagePacker: interop.Pointer | interop.Reference<OH_ImagePackerNative> | ArrayBufferLike | ArrayBufferView | OH_ImagePackerNative | null, options: interop.Pointer | interop.Reference<OH_PackingOptions> | ArrayBufferLike | ArrayBufferView | OH_PackingOptions | null, pixelmap: interop.Pointer | interop.Reference<OH_PixelmapNative> | ArrayBufferLike | ArrayBufferView | OH_PixelmapNative | null, fd: number): Image_ErrorCode;

declare function OH_ImagePackerNative_PackToFileFromPixelmapSequence(imagePacker: interop.Pointer | interop.Reference<OH_ImagePackerNative> | ArrayBufferLike | ArrayBufferView | OH_ImagePackerNative | null, options: interop.Pointer | interop.Reference<OH_PackingOptionsForSequence> | ArrayBufferLike | ArrayBufferView | OH_PackingOptionsForSequence | null, pixelmapSequence: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_PixelmapNative> | null> | ArrayBufferLike | ArrayBufferView | null, sequenceLength: number, fd: number): Image_ErrorCode;

declare function OH_ImagePackerNative_Release(imagePacker: interop.Pointer | interop.Reference<OH_ImagePackerNative> | ArrayBufferLike | ArrayBufferView | OH_ImagePackerNative | null): Image_ErrorCode;

declare function OH_ImagePacker_Create(env: interop.Pointer | interop.Reference<napi_env__> | ArrayBufferLike | ArrayBufferView | napi_env__ | null, res: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<napi_value__> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ImagePacker_InitNative(env: interop.Pointer | interop.Reference<napi_env__> | ArrayBufferLike | ArrayBufferView | napi_env__ | null, packer: interop.Pointer | interop.Reference<napi_value__> | ArrayBufferLike | ArrayBufferView | napi_value__ | null): interop.Pointer | interop.Reference<ImagePacker_Native> | null;

declare function OH_ImagePacker_PackToData(native: interop.Pointer | interop.Reference<ImagePacker_Native> | ArrayBufferLike | ArrayBufferView | ImagePacker_Native | null, source: interop.Pointer | interop.Reference<napi_value__> | ArrayBufferLike | ArrayBufferView | napi_value__ | null, opts: interop.Pointer | interop.Reference<ImagePacker_Opts> | ArrayBufferLike | ArrayBufferView | ImagePacker_Opts | null, outData: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ImagePacker_PackToFile(native: interop.Pointer | interop.Reference<ImagePacker_Native> | ArrayBufferLike | ArrayBufferView | ImagePacker_Native | null, source: interop.Pointer | interop.Reference<napi_value__> | ArrayBufferLike | ArrayBufferView | napi_value__ | null, opts: interop.Pointer | interop.Reference<ImagePacker_Opts> | ArrayBufferLike | ArrayBufferView | ImagePacker_Opts | null, fd: number): number;

declare function OH_ImagePacker_Release(native: interop.Pointer | interop.Reference<ImagePacker_Native> | ArrayBufferLike | ArrayBufferView | ImagePacker_Native | null): number;

interface OH_ImageRawData {
}
declare var OH_ImageRawData: interop.StructType<OH_ImageRawData>;

interface OH_ImageReceiverNative {
}
declare var OH_ImageReceiverNative: interop.StructType<OH_ImageReceiverNative>;

declare function OH_ImageReceiverNative_Create(options: interop.Pointer | interop.Reference<OH_ImageReceiverOptions> | ArrayBufferLike | ArrayBufferView | OH_ImageReceiverOptions | null, receiver: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_ImageReceiverNative> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_ImageReceiverNative_GetCapacity(receiver: interop.Pointer | interop.Reference<OH_ImageReceiverNative> | ArrayBufferLike | ArrayBufferView | OH_ImageReceiverNative | null, capacity: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_ImageReceiverNative_GetReceivingSurfaceId(receiver: interop.Pointer | interop.Reference<OH_ImageReceiverNative> | ArrayBufferLike | ArrayBufferView | OH_ImageReceiverNative | null, surfaceId: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_ImageReceiverNative_GetSize(receiver: interop.Pointer | interop.Reference<OH_ImageReceiverNative> | ArrayBufferLike | ArrayBufferView | OH_ImageReceiverNative | null, size: interop.Pointer | interop.Reference<Image_Size> | ArrayBufferLike | ArrayBufferView | Image_Size | null): Image_ErrorCode;

declare function OH_ImageReceiverNative_Off(receiver: interop.Pointer | interop.Reference<OH_ImageReceiverNative> | ArrayBufferLike | ArrayBufferView | OH_ImageReceiverNative | null): Image_ErrorCode;

declare function OH_ImageReceiverNative_OffImageArrive(receiver: interop.Pointer | interop.Reference<OH_ImageReceiverNative> | ArrayBufferLike | ArrayBufferView | OH_ImageReceiverNative | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<OH_ImageReceiverNative> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>): Image_ErrorCode;

declare function OH_ImageReceiverNative_On(receiver: interop.Pointer | interop.Reference<OH_ImageReceiverNative> | ArrayBufferLike | ArrayBufferView | OH_ImageReceiverNative | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<OH_ImageReceiverNative> | null) => void>): Image_ErrorCode;

declare function OH_ImageReceiverNative_OnImageArrive(receiver: interop.Pointer | interop.Reference<OH_ImageReceiverNative> | ArrayBufferLike | ArrayBufferView | OH_ImageReceiverNative | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<OH_ImageReceiverNative> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_ImageReceiverNative_ReadLatestImage(receiver: interop.Pointer | interop.Reference<OH_ImageReceiverNative> | ArrayBufferLike | ArrayBufferView | OH_ImageReceiverNative | null, image: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_ImageNative> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_ImageReceiverNative_ReadNextImage(receiver: interop.Pointer | interop.Reference<OH_ImageReceiverNative> | ArrayBufferLike | ArrayBufferView | OH_ImageReceiverNative | null, image: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_ImageNative> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_ImageReceiverNative_Release(receiver: interop.Pointer | interop.Reference<OH_ImageReceiverNative> | ArrayBufferLike | ArrayBufferView | OH_ImageReceiverNative | null): Image_ErrorCode;

interface OH_ImageReceiverOptions {
}
declare var OH_ImageReceiverOptions: interop.StructType<OH_ImageReceiverOptions>;

declare function OH_ImageReceiverOptions_Create(options: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_ImageReceiverOptions> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_ImageReceiverOptions_GetCapacity(options: interop.Pointer | interop.Reference<OH_ImageReceiverOptions> | ArrayBufferLike | ArrayBufferView | OH_ImageReceiverOptions | null, capacity: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_ImageReceiverOptions_GetSize(options: interop.Pointer | interop.Reference<OH_ImageReceiverOptions> | ArrayBufferLike | ArrayBufferView | OH_ImageReceiverOptions | null, size: interop.Pointer | interop.Reference<Image_Size> | ArrayBufferLike | ArrayBufferView | Image_Size | null): Image_ErrorCode;

declare function OH_ImageReceiverOptions_Release(options: interop.Pointer | interop.Reference<OH_ImageReceiverOptions> | ArrayBufferLike | ArrayBufferView | OH_ImageReceiverOptions | null): Image_ErrorCode;

declare function OH_ImageReceiverOptions_SetCapacity(options: interop.Pointer | interop.Reference<OH_ImageReceiverOptions> | ArrayBufferLike | ArrayBufferView | OH_ImageReceiverOptions | null, capacity: number): Image_ErrorCode;

declare function OH_ImageReceiverOptions_SetSize(options: interop.Pointer | interop.Reference<OH_ImageReceiverOptions> | ArrayBufferLike | ArrayBufferView | OH_ImageReceiverOptions | null, size: Image_Size): Image_ErrorCode;

declare function OH_ImageSourceInfo_Create(info: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_ImageSource_Info> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_ImageSourceInfo_GetDynamicRange(info: interop.Pointer | interop.Reference<OH_ImageSource_Info> | ArrayBufferLike | ArrayBufferView | OH_ImageSource_Info | null, isHdr: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_ImageSourceInfo_GetHeight(info: interop.Pointer | interop.Reference<OH_ImageSource_Info> | ArrayBufferLike | ArrayBufferView | OH_ImageSource_Info | null, height: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_ImageSourceInfo_GetMimeType(info: interop.Pointer | interop.Reference<OH_ImageSource_Info> | ArrayBufferLike | ArrayBufferView | OH_ImageSource_Info | null, mimetype: interop.Pointer | interop.Reference<Image_MimeType> | ArrayBufferLike | ArrayBufferView | Image_MimeType | null): Image_ErrorCode;

declare function OH_ImageSourceInfo_GetWidth(info: interop.Pointer | interop.Reference<OH_ImageSource_Info> | ArrayBufferLike | ArrayBufferView | OH_ImageSource_Info | null, width: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_ImageSourceInfo_Release(info: interop.Pointer | interop.Reference<OH_ImageSource_Info> | ArrayBufferLike | ArrayBufferView | OH_ImageSource_Info | null): Image_ErrorCode;

interface OH_ImageSourceNative {
}
declare var OH_ImageSourceNative: interop.StructType<OH_ImageSourceNative>;

declare function OH_ImageSourceNative_CreateFromData(data: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, dataSize: number, res: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_ImageSourceNative> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_ImageSourceNative_CreateFromDataWithUserBuffer(data: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, datalength: number, imageSource: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_ImageSourceNative> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_ImageSourceNative_CreateFromFd(fd: number, res: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_ImageSourceNative> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_ImageSourceNative_CreateFromRawFile(rawFile: interop.Pointer | interop.Reference<RawFileDescriptor> | ArrayBufferLike | ArrayBufferView | RawFileDescriptor | null, res: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_ImageSourceNative> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_ImageSourceNative_CreateFromUri(uri: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, uriSize: number, res: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_ImageSourceNative> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_ImageSourceNative_CreateImageRawData(source: interop.Pointer | interop.Reference<OH_ImageSourceNative> | ArrayBufferLike | ArrayBufferView | OH_ImageSourceNative | null, rawData: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_ImageRawData> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_ImageSourceNative_CreatePicture(source: interop.Pointer | interop.Reference<OH_ImageSourceNative> | ArrayBufferLike | ArrayBufferView | OH_ImageSourceNative | null, options: interop.Pointer | interop.Reference<OH_DecodingOptionsForPicture> | ArrayBufferLike | ArrayBufferView | OH_DecodingOptionsForPicture | null, picture: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_PictureNative> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_ImageSourceNative_CreatePictureAtIndex(source: interop.Pointer | interop.Reference<OH_ImageSourceNative> | ArrayBufferLike | ArrayBufferView | OH_ImageSourceNative | null, index: number, picture: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_PictureNative> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_ImageSourceNative_CreatePixelmap(source: interop.Pointer | interop.Reference<OH_ImageSourceNative> | ArrayBufferLike | ArrayBufferView | OH_ImageSourceNative | null, options: interop.Pointer | interop.Reference<OH_DecodingOptions> | ArrayBufferLike | ArrayBufferView | OH_DecodingOptions | null, pixelmap: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_PixelmapNative> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_ImageSourceNative_CreatePixelmapList(source: interop.Pointer | interop.Reference<OH_ImageSourceNative> | ArrayBufferLike | ArrayBufferView | OH_ImageSourceNative | null, options: interop.Pointer | interop.Reference<OH_DecodingOptions> | ArrayBufferLike | ArrayBufferView | OH_DecodingOptions | null, resVecPixMap: interop.Reference<interop.Pointer | interop.Reference<OH_PixelmapNative> | null>, size: number): Image_ErrorCode;

declare function OH_ImageSourceNative_CreatePixelmapUsingAllocator(source: interop.Pointer | interop.Reference<OH_ImageSourceNative> | ArrayBufferLike | ArrayBufferView | OH_ImageSourceNative | null, options: interop.Pointer | interop.Reference<OH_DecodingOptions> | ArrayBufferLike | ArrayBufferView | OH_DecodingOptions | null, allocator: IMAGE_ALLOCATOR_TYPE, pixelmap: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_PixelmapNative> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_ImageSourceNative_DestroyImageRawData(rawData: interop.Pointer | interop.Reference<OH_ImageRawData> | ArrayBufferLike | ArrayBufferView | OH_ImageRawData | null): Image_ErrorCode;

declare function OH_ImageSourceNative_GetBitsPerPixelFromRawData(rawData: interop.Pointer | interop.Reference<OH_ImageRawData> | ArrayBufferLike | ArrayBufferView | OH_ImageRawData | null, bitsPerPixel: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_ImageSourceNative_GetBufferFromRawData(rawData: interop.Pointer | interop.Reference<OH_ImageRawData> | ArrayBufferLike | ArrayBufferView | OH_ImageRawData | null, data: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, length: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_ImageSourceNative_GetDelayTimeList(source: interop.Pointer | interop.Reference<OH_ImageSourceNative> | ArrayBufferLike | ArrayBufferView | OH_ImageSourceNative | null, delayTimeList: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, size: number): Image_ErrorCode;

declare function OH_ImageSourceNative_GetFrameCount(source: interop.Pointer | interop.Reference<OH_ImageSourceNative> | ArrayBufferLike | ArrayBufferView | OH_ImageSourceNative | null, frameCount: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_ImageSourceNative_GetImageInfo(source: interop.Pointer | interop.Reference<OH_ImageSourceNative> | ArrayBufferLike | ArrayBufferView | OH_ImageSourceNative | null, index: number, info: interop.Pointer | interop.Reference<OH_ImageSource_Info> | ArrayBufferLike | ArrayBufferView | OH_ImageSource_Info | null): Image_ErrorCode;

declare function OH_ImageSourceNative_GetImageProperty(source: interop.Pointer | interop.Reference<OH_ImageSourceNative> | ArrayBufferLike | ArrayBufferView | OH_ImageSourceNative | null, key: interop.Pointer | interop.Reference<Image_MimeType> | ArrayBufferLike | ArrayBufferView | Image_MimeType | null, value: interop.Pointer | interop.Reference<Image_MimeType> | ArrayBufferLike | ArrayBufferView | Image_MimeType | null): Image_ErrorCode;

declare function OH_ImageSourceNative_GetImagePropertyArraySize(source: interop.Pointer | interop.Reference<OH_ImageSourceNative> | ArrayBufferLike | ArrayBufferView | OH_ImageSourceNative | null, key: interop.Pointer | interop.Reference<Image_MimeType> | ArrayBufferLike | ArrayBufferView | Image_MimeType | null, size: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_ImageSourceNative_GetImagePropertyBlob(source: interop.Pointer | interop.Reference<OH_ImageSourceNative> | ArrayBufferLike | ArrayBufferView | OH_ImageSourceNative | null, key: interop.Pointer | interop.Reference<Image_MimeType> | ArrayBufferLike | ArrayBufferView | Image_MimeType | null, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number): Image_ErrorCode;

declare function OH_ImageSourceNative_GetImagePropertyDouble(source: interop.Pointer | interop.Reference<OH_ImageSourceNative> | ArrayBufferLike | ArrayBufferView | OH_ImageSourceNative | null, key: interop.Pointer | interop.Reference<Image_MimeType> | ArrayBufferLike | ArrayBufferView | Image_MimeType | null, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_ImageSourceNative_GetImagePropertyDoubleArray(source: interop.Pointer | interop.Reference<OH_ImageSourceNative> | ArrayBufferLike | ArrayBufferView | OH_ImageSourceNative | null, key: interop.Pointer | interop.Reference<Image_MimeType> | ArrayBufferLike | ArrayBufferView | Image_MimeType | null, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, size: number): Image_ErrorCode;

declare function OH_ImageSourceNative_GetImagePropertyIntArray(source: interop.Pointer | interop.Reference<OH_ImageSourceNative> | ArrayBufferLike | ArrayBufferView | OH_ImageSourceNative | null, key: interop.Pointer | interop.Reference<Image_MimeType> | ArrayBufferLike | ArrayBufferView | Image_MimeType | null, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, size: number): Image_ErrorCode;

declare function OH_ImageSourceNative_GetImagePropertyLong(source: interop.Pointer | interop.Reference<OH_ImageSourceNative> | ArrayBufferLike | ArrayBufferView | OH_ImageSourceNative | null, key: interop.Pointer | interop.Reference<Image_MimeType> | ArrayBufferLike | ArrayBufferView | Image_MimeType | null, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_ImageSourceNative_GetImagePropertyShort(source: interop.Pointer | interop.Reference<OH_ImageSourceNative> | ArrayBufferLike | ArrayBufferView | OH_ImageSourceNative | null, key: interop.Pointer | interop.Reference<Image_MimeType> | ArrayBufferLike | ArrayBufferView | Image_MimeType | null, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_ImageSourceNative_GetImagePropertyString(source: interop.Pointer | interop.Reference<OH_ImageSourceNative> | ArrayBufferLike | ArrayBufferView | OH_ImageSourceNative | null, key: interop.Pointer | interop.Reference<Image_MimeType> | ArrayBufferLike | ArrayBufferView | Image_MimeType | null, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number): Image_ErrorCode;

declare function OH_ImageSourceNative_GetImagePropertyWithNull(source: interop.Pointer | interop.Reference<OH_ImageSourceNative> | ArrayBufferLike | ArrayBufferView | OH_ImageSourceNative | null, key: interop.Pointer | interop.Reference<Image_MimeType> | ArrayBufferLike | ArrayBufferView | Image_MimeType | null, value: interop.Pointer | interop.Reference<Image_MimeType> | ArrayBufferLike | ArrayBufferView | Image_MimeType | null): Image_ErrorCode;

declare function OH_ImageSourceNative_GetSupportedFormats(supportedFormats: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<Image_MimeType> | null> | ArrayBufferLike | ArrayBufferView | null, length: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_ImageSourceNative_ModifyImageProperty(source: interop.Pointer | interop.Reference<OH_ImageSourceNative> | ArrayBufferLike | ArrayBufferView | OH_ImageSourceNative | null, key: interop.Pointer | interop.Reference<Image_MimeType> | ArrayBufferLike | ArrayBufferView | Image_MimeType | null, value: interop.Pointer | interop.Reference<Image_MimeType> | ArrayBufferLike | ArrayBufferView | Image_MimeType | null): Image_ErrorCode;

declare function OH_ImageSourceNative_ModifyImagePropertyBlob(source: interop.Pointer | interop.Reference<OH_ImageSourceNative> | ArrayBufferLike | ArrayBufferView | OH_ImageSourceNative | null, key: interop.Pointer | interop.Reference<Image_MimeType> | ArrayBufferLike | ArrayBufferView | Image_MimeType | null, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number): Image_ErrorCode;

declare function OH_ImageSourceNative_ModifyImagePropertyDouble(source: interop.Pointer | interop.Reference<OH_ImageSourceNative> | ArrayBufferLike | ArrayBufferView | OH_ImageSourceNative | null, key: interop.Pointer | interop.Reference<Image_MimeType> | ArrayBufferLike | ArrayBufferView | Image_MimeType | null, value: number): Image_ErrorCode;

declare function OH_ImageSourceNative_ModifyImagePropertyDoubleArray(source: interop.Pointer | interop.Reference<OH_ImageSourceNative> | ArrayBufferLike | ArrayBufferView | OH_ImageSourceNative | null, key: interop.Pointer | interop.Reference<Image_MimeType> | ArrayBufferLike | ArrayBufferView | Image_MimeType | null, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, size: number): Image_ErrorCode;

declare function OH_ImageSourceNative_ModifyImagePropertyIntArray(source: interop.Pointer | interop.Reference<OH_ImageSourceNative> | ArrayBufferLike | ArrayBufferView | OH_ImageSourceNative | null, key: interop.Pointer | interop.Reference<Image_MimeType> | ArrayBufferLike | ArrayBufferView | Image_MimeType | null, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, size: number): Image_ErrorCode;

declare function OH_ImageSourceNative_ModifyImagePropertyLong(source: interop.Pointer | interop.Reference<OH_ImageSourceNative> | ArrayBufferLike | ArrayBufferView | OH_ImageSourceNative | null, key: interop.Pointer | interop.Reference<Image_MimeType> | ArrayBufferLike | ArrayBufferView | Image_MimeType | null, value: number): Image_ErrorCode;

declare function OH_ImageSourceNative_ModifyImagePropertyShort(source: interop.Pointer | interop.Reference<OH_ImageSourceNative> | ArrayBufferLike | ArrayBufferView | OH_ImageSourceNative | null, key: interop.Pointer | interop.Reference<Image_MimeType> | ArrayBufferLike | ArrayBufferView | Image_MimeType | null, value: number): Image_ErrorCode;

declare function OH_ImageSourceNative_Release(source: interop.Pointer | interop.Reference<OH_ImageSourceNative> | ArrayBufferLike | ArrayBufferView | OH_ImageSourceNative | null): Image_ErrorCode;

interface OH_ImageSource_Info {
}
declare var OH_ImageSource_Info: interop.StructType<OH_ImageSource_Info>;

declare function OH_Image_ClipRect(native: interop.Pointer | interop.Reference<ImageNative> | ArrayBufferLike | ArrayBufferView | ImageNative | null, rect: interop.Pointer | interop.Reference<OhosImageRect> | ArrayBufferLike | ArrayBufferView | OhosImageRect | null): number;

declare function OH_Image_Format(native: interop.Pointer | interop.Reference<ImageNative> | ArrayBufferLike | ArrayBufferView | ImageNative | null, format: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_Image_GetComponent(native: interop.Pointer | interop.Reference<ImageNative> | ArrayBufferLike | ArrayBufferView | ImageNative | null, componentType: number, componentNative: interop.Pointer | interop.Reference<OhosImageComponent> | ArrayBufferLike | ArrayBufferView | OhosImageComponent | null): number;

declare function OH_Image_InitImageNative(env: interop.Pointer | interop.Reference<napi_env__> | ArrayBufferLike | ArrayBufferView | napi_env__ | null, source: interop.Pointer | interop.Reference<napi_value__> | ArrayBufferLike | ArrayBufferView | napi_value__ | null): interop.Pointer | interop.Reference<ImageNative> | null;

declare function OH_Image_Receiver_CreateImageReceiver(env: interop.Pointer | interop.Reference<napi_env__> | ArrayBufferLike | ArrayBufferView | napi_env__ | null, info: OhosImageReceiverInfo, res: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<napi_value__> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_Image_Receiver_GetCapacity(native: interop.Pointer | interop.Reference<ImageReceiverNative> | ArrayBufferLike | ArrayBufferView | ImageReceiverNative | null, capacity: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_Image_Receiver_GetFormat(native: interop.Pointer | interop.Reference<ImageReceiverNative> | ArrayBufferLike | ArrayBufferView | ImageReceiverNative | null, format: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_Image_Receiver_GetReceivingSurfaceId(native: interop.Pointer | interop.Reference<ImageReceiverNative> | ArrayBufferLike | ArrayBufferView | ImageReceiverNative | null, id: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): number;

declare function OH_Image_Receiver_GetSize(native: interop.Pointer | interop.Reference<ImageReceiverNative> | ArrayBufferLike | ArrayBufferView | ImageReceiverNative | null, size: interop.Pointer | interop.Reference<OhosImageSize> | ArrayBufferLike | ArrayBufferView | OhosImageSize | null): number;

declare function OH_Image_Receiver_InitImageReceiverNative(env: interop.Pointer | interop.Reference<napi_env__> | ArrayBufferLike | ArrayBufferView | napi_env__ | null, source: interop.Pointer | interop.Reference<napi_value__> | ArrayBufferLike | ArrayBufferView | napi_value__ | null): interop.Pointer | interop.Reference<ImageReceiverNative> | null;

declare function OH_Image_Receiver_On(native: interop.Pointer | interop.Reference<ImageReceiverNative> | ArrayBufferLike | ArrayBufferView | ImageReceiverNative | null, callback: interop.FunctionReference<() => void>): number;

declare function OH_Image_Receiver_ReadLatestImage(native: interop.Pointer | interop.Reference<ImageReceiverNative> | ArrayBufferLike | ArrayBufferView | ImageReceiverNative | null, image: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<napi_value__> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_Image_Receiver_ReadNextImage(native: interop.Pointer | interop.Reference<ImageReceiverNative> | ArrayBufferLike | ArrayBufferView | ImageReceiverNative | null, image: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<napi_value__> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_Image_Receiver_Release(native: interop.Pointer | interop.Reference<ImageReceiverNative> | ArrayBufferLike | ArrayBufferView | ImageReceiverNative | null): number;

declare function OH_Image_Release(native: interop.Pointer | interop.Reference<ImageNative> | ArrayBufferLike | ArrayBufferView | ImageNative | null): number;

declare function OH_Image_Size(native: interop.Pointer | interop.Reference<ImageNative> | ArrayBufferLike | ArrayBufferView | ImageNative | null, size: interop.Pointer | interop.Reference<OhosImageSize> | ArrayBufferLike | ArrayBufferView | OhosImageSize | null): number;

interface OH_NativeBuffer {
}
declare var OH_NativeBuffer: interop.StructType<OH_NativeBuffer>;

interface OH_NativeColorSpaceManager {
}
declare var OH_NativeColorSpaceManager: interop.StructType<OH_NativeColorSpaceManager>;

interface OH_PackingOptions {
}
declare var OH_PackingOptions: interop.StructType<OH_PackingOptions>;

interface OH_PackingOptionsForSequence {
}
declare var OH_PackingOptionsForSequence: interop.StructType<OH_PackingOptionsForSequence>;

declare function OH_PackingOptionsForSequence_Create(options: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_PackingOptionsForSequence> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PackingOptionsForSequence_GetDelayTimeList(options: interop.Pointer | interop.Reference<OH_PackingOptionsForSequence> | ArrayBufferLike | ArrayBufferView | OH_PackingOptionsForSequence | null, delayTimeList: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, delayTimeListLength: number): Image_ErrorCode;

declare function OH_PackingOptionsForSequence_GetDisposalTypes(options: interop.Pointer | interop.Reference<OH_PackingOptionsForSequence> | ArrayBufferLike | ArrayBufferView | OH_PackingOptionsForSequence | null, disposalTypes: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, disposalTypesLength: number): Image_ErrorCode;

declare function OH_PackingOptionsForSequence_GetFrameCount(options: interop.Pointer | interop.Reference<OH_PackingOptionsForSequence> | ArrayBufferLike | ArrayBufferView | OH_PackingOptionsForSequence | null, frameCount: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PackingOptionsForSequence_GetLoopCount(options: interop.Pointer | interop.Reference<OH_PackingOptionsForSequence> | ArrayBufferLike | ArrayBufferView | OH_PackingOptionsForSequence | null, loopCount: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PackingOptionsForSequence_Release(options: interop.Pointer | interop.Reference<OH_PackingOptionsForSequence> | ArrayBufferLike | ArrayBufferView | OH_PackingOptionsForSequence | null): Image_ErrorCode;

declare function OH_PackingOptionsForSequence_SetDelayTimeList(options: interop.Pointer | interop.Reference<OH_PackingOptionsForSequence> | ArrayBufferLike | ArrayBufferView | OH_PackingOptionsForSequence | null, delayTimeList: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, delayTimeListLength: number): Image_ErrorCode;

declare function OH_PackingOptionsForSequence_SetDisposalTypes(options: interop.Pointer | interop.Reference<OH_PackingOptionsForSequence> | ArrayBufferLike | ArrayBufferView | OH_PackingOptionsForSequence | null, disposalTypes: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, disposalTypesLength: number): Image_ErrorCode;

declare function OH_PackingOptionsForSequence_SetFrameCount(options: interop.Pointer | interop.Reference<OH_PackingOptionsForSequence> | ArrayBufferLike | ArrayBufferView | OH_PackingOptionsForSequence | null, frameCount: number): Image_ErrorCode;

declare function OH_PackingOptionsForSequence_SetLoopCount(options: interop.Pointer | interop.Reference<OH_PackingOptionsForSequence> | ArrayBufferLike | ArrayBufferView | OH_PackingOptionsForSequence | null, loopCount: number): Image_ErrorCode;

declare function OH_PackingOptions_Create(options: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_PackingOptions> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PackingOptions_GetDesiredDynamicRange(options: interop.Pointer | interop.Reference<OH_PackingOptions> | ArrayBufferLike | ArrayBufferView | OH_PackingOptions | null, desiredDynamicRange: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PackingOptions_GetMimeType(options: interop.Pointer | interop.Reference<OH_PackingOptions> | ArrayBufferLike | ArrayBufferView | OH_PackingOptions | null, format: interop.Pointer | interop.Reference<Image_MimeType> | ArrayBufferLike | ArrayBufferView | Image_MimeType | null): Image_ErrorCode;

declare function OH_PackingOptions_GetMimeTypeWithNull(options: interop.Pointer | interop.Reference<OH_PackingOptions> | ArrayBufferLike | ArrayBufferView | OH_PackingOptions | null, format: interop.Pointer | interop.Reference<Image_MimeType> | ArrayBufferLike | ArrayBufferView | Image_MimeType | null): Image_ErrorCode;

declare function OH_PackingOptions_GetNeedsPackProperties(options: interop.Pointer | interop.Reference<OH_PackingOptions> | ArrayBufferLike | ArrayBufferView | OH_PackingOptions | null, needsPackProperties: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PackingOptions_GetQuality(options: interop.Pointer | interop.Reference<OH_PackingOptions> | ArrayBufferLike | ArrayBufferView | OH_PackingOptions | null, quality: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PackingOptions_Release(options: interop.Pointer | interop.Reference<OH_PackingOptions> | ArrayBufferLike | ArrayBufferView | OH_PackingOptions | null): Image_ErrorCode;

declare function OH_PackingOptions_SetDesiredDynamicRange(options: interop.Pointer | interop.Reference<OH_PackingOptions> | ArrayBufferLike | ArrayBufferView | OH_PackingOptions | null, desiredDynamicRange: number): Image_ErrorCode;

declare function OH_PackingOptions_SetMimeType(options: interop.Pointer | interop.Reference<OH_PackingOptions> | ArrayBufferLike | ArrayBufferView | OH_PackingOptions | null, format: interop.Pointer | interop.Reference<Image_MimeType> | ArrayBufferLike | ArrayBufferView | Image_MimeType | null): Image_ErrorCode;

declare function OH_PackingOptions_SetNeedsPackProperties(options: interop.Pointer | interop.Reference<OH_PackingOptions> | ArrayBufferLike | ArrayBufferView | OH_PackingOptions | null, needsPackProperties: boolean): Image_ErrorCode;

declare function OH_PackingOptions_SetQuality(options: interop.Pointer | interop.Reference<OH_PackingOptions> | ArrayBufferLike | ArrayBufferView | OH_PackingOptions | null, quality: number): Image_ErrorCode;

interface OH_PictureMetadata {
}
declare var OH_PictureMetadata: interop.StructType<OH_PictureMetadata>;

declare function OH_PictureMetadata_Clone(oldMetadata: interop.Pointer | interop.Reference<OH_PictureMetadata> | ArrayBufferLike | ArrayBufferView | OH_PictureMetadata | null, newMetadata: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_PictureMetadata> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PictureMetadata_Create(metadataType: Image_MetadataType, metadata: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_PictureMetadata> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PictureMetadata_GetProperty(metadata: interop.Pointer | interop.Reference<OH_PictureMetadata> | ArrayBufferLike | ArrayBufferView | OH_PictureMetadata | null, key: interop.Pointer | interop.Reference<Image_MimeType> | ArrayBufferLike | ArrayBufferView | Image_MimeType | null, value: interop.Pointer | interop.Reference<Image_MimeType> | ArrayBufferLike | ArrayBufferView | Image_MimeType | null): Image_ErrorCode;

declare function OH_PictureMetadata_GetPropertyWithNull(metadata: interop.Pointer | interop.Reference<OH_PictureMetadata> | ArrayBufferLike | ArrayBufferView | OH_PictureMetadata | null, key: interop.Pointer | interop.Reference<Image_MimeType> | ArrayBufferLike | ArrayBufferView | Image_MimeType | null, value: interop.Pointer | interop.Reference<Image_MimeType> | ArrayBufferLike | ArrayBufferView | Image_MimeType | null): Image_ErrorCode;

declare function OH_PictureMetadata_Release(metadata: interop.Pointer | interop.Reference<OH_PictureMetadata> | ArrayBufferLike | ArrayBufferView | OH_PictureMetadata | null): Image_ErrorCode;

declare function OH_PictureMetadata_SetProperty(metadata: interop.Pointer | interop.Reference<OH_PictureMetadata> | ArrayBufferLike | ArrayBufferView | OH_PictureMetadata | null, key: interop.Pointer | interop.Reference<Image_MimeType> | ArrayBufferLike | ArrayBufferView | Image_MimeType | null, value: interop.Pointer | interop.Reference<Image_MimeType> | ArrayBufferLike | ArrayBufferView | Image_MimeType | null): Image_ErrorCode;

interface OH_PictureNative {
}
declare var OH_PictureNative: interop.StructType<OH_PictureNative>;

declare function OH_PictureNative_CreatePicture(mainPixelmap: interop.Pointer | interop.Reference<OH_PixelmapNative> | ArrayBufferLike | ArrayBufferView | OH_PixelmapNative | null, picture: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_PictureNative> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PictureNative_GetAuxiliaryPicture(picture: interop.Pointer | interop.Reference<OH_PictureNative> | ArrayBufferLike | ArrayBufferView | OH_PictureNative | null, type: Image_AuxiliaryPictureType, auxiliaryPicture: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_AuxiliaryPictureNative> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PictureNative_GetGainmapPixelmap(picture: interop.Pointer | interop.Reference<OH_PictureNative> | ArrayBufferLike | ArrayBufferView | OH_PictureNative | null, gainmapPixelmap: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_PixelmapNative> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PictureNative_GetHdrComposedPixelmap(picture: interop.Pointer | interop.Reference<OH_PictureNative> | ArrayBufferLike | ArrayBufferView | OH_PictureNative | null, hdrPixelmap: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_PixelmapNative> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PictureNative_GetHdrComposedPixelmapWithOptions(picture: interop.Pointer | interop.Reference<OH_PictureNative> | ArrayBufferLike | ArrayBufferView | OH_PictureNative | null, options: interop.Pointer | interop.Reference<OH_ComposeOptions> | ArrayBufferLike | ArrayBufferView | OH_ComposeOptions | null, hdrPixelmap: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_PixelmapNative> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PictureNative_GetMainPixelmap(picture: interop.Pointer | interop.Reference<OH_PictureNative> | ArrayBufferLike | ArrayBufferView | OH_PictureNative | null, mainPixelmap: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_PixelmapNative> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PictureNative_GetMetadata(picture: interop.Pointer | interop.Reference<OH_PictureNative> | ArrayBufferLike | ArrayBufferView | OH_PictureNative | null, metadataType: Image_MetadataType, metadata: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_PictureMetadata> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PictureNative_Release(picture: interop.Pointer | interop.Reference<OH_PictureNative> | ArrayBufferLike | ArrayBufferView | OH_PictureNative | null): Image_ErrorCode;

declare function OH_PictureNative_SetAuxiliaryPicture(picture: interop.Pointer | interop.Reference<OH_PictureNative> | ArrayBufferLike | ArrayBufferView | OH_PictureNative | null, type: Image_AuxiliaryPictureType, auxiliaryPicture: interop.Pointer | interop.Reference<OH_AuxiliaryPictureNative> | ArrayBufferLike | ArrayBufferView | OH_AuxiliaryPictureNative | null): Image_ErrorCode;

declare function OH_PictureNative_SetMetadata(picture: interop.Pointer | interop.Reference<OH_PictureNative> | ArrayBufferLike | ArrayBufferView | OH_PictureNative | null, metadataType: Image_MetadataType, metadata: interop.Pointer | interop.Reference<OH_PictureMetadata> | ArrayBufferLike | ArrayBufferView | OH_PictureMetadata | null): Image_ErrorCode;

declare function OH_PixelMap_AccessPixels(native: interop.Pointer | interop.Reference<NativePixelMap> | ArrayBufferLike | ArrayBufferView | NativePixelMap | null, addr: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare const enum OH_PixelMap_AntiAliasingLevel {

	NONE = 0,

	LOW = 1,

	MEDIUM = 2,

	HIGH = 3
}

declare function OH_PixelMap_CreateAlphaPixelMap(env: interop.Pointer | interop.Reference<napi_env__> | ArrayBufferLike | ArrayBufferView | napi_env__ | null, source: interop.Pointer | interop.Reference<napi_value__> | ArrayBufferLike | ArrayBufferView | napi_value__ | null, alpha: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<napi_value__> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_PixelMap_CreatePixelMap(env: interop.Pointer | interop.Reference<napi_env__> | ArrayBufferLike | ArrayBufferView | napi_env__ | null, info: OhosPixelMapCreateOps, buf: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number, res: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<napi_value__> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_PixelMap_CreatePixelMapWithStride(env: interop.Pointer | interop.Reference<napi_env__> | ArrayBufferLike | ArrayBufferView | napi_env__ | null, info: OhosPixelMapCreateOps, buf: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number, rowStride: number, res: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<napi_value__> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_PixelMap_Crop(native: interop.Pointer | interop.Reference<NativePixelMap> | ArrayBufferLike | ArrayBufferView | NativePixelMap | null, x: number, y: number, width: number, height: number): number;

declare function OH_PixelMap_Flip(native: interop.Pointer | interop.Reference<NativePixelMap> | ArrayBufferLike | ArrayBufferView | NativePixelMap | null, x: number, y: number): number;

declare function OH_PixelMap_GetBytesNumberPerRow(native: interop.Pointer | interop.Reference<NativePixelMap> | ArrayBufferLike | ArrayBufferView | NativePixelMap | null, num: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_PixelMap_GetDensity(native: interop.Pointer | interop.Reference<NativePixelMap> | ArrayBufferLike | ArrayBufferView | NativePixelMap | null, density: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_PixelMap_GetImageInfo(native: interop.Pointer | interop.Reference<NativePixelMap> | ArrayBufferLike | ArrayBufferView | NativePixelMap | null, info: interop.Pointer | interop.Reference<OhosPixelMapInfos> | ArrayBufferLike | ArrayBufferView | OhosPixelMapInfos | null): number;

declare function OH_PixelMap_GetIsEditable(native: interop.Pointer | interop.Reference<NativePixelMap> | ArrayBufferLike | ArrayBufferView | NativePixelMap | null, editable: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_PixelMap_InitNativePixelMap(env: interop.Pointer | interop.Reference<napi_env__> | ArrayBufferLike | ArrayBufferView | napi_env__ | null, source: interop.Pointer | interop.Reference<napi_value__> | ArrayBufferLike | ArrayBufferView | napi_value__ | null): interop.Pointer | interop.Reference<NativePixelMap> | null;

declare function OH_PixelMap_IsSupportAlpha(native: interop.Pointer | interop.Reference<NativePixelMap> | ArrayBufferLike | ArrayBufferView | NativePixelMap | null, alpha: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_PixelMap_Rotate(native: interop.Pointer | interop.Reference<NativePixelMap> | ArrayBufferLike | ArrayBufferView | NativePixelMap | null, angle: number): number;

declare function OH_PixelMap_Scale(native: interop.Pointer | interop.Reference<NativePixelMap> | ArrayBufferLike | ArrayBufferView | NativePixelMap | null, x: number, y: number): number;

declare function OH_PixelMap_ScaleWithAntiAliasing(native: interop.Pointer | interop.Reference<NativePixelMap> | ArrayBufferLike | ArrayBufferView | NativePixelMap | null, x: number, y: number, level: OH_PixelMap_AntiAliasingLevel): number;

declare function OH_PixelMap_SetAlphaAble(native: interop.Pointer | interop.Reference<NativePixelMap> | ArrayBufferLike | ArrayBufferView | NativePixelMap | null, alpha: number): number;

declare function OH_PixelMap_SetDensity(native: interop.Pointer | interop.Reference<NativePixelMap> | ArrayBufferLike | ArrayBufferView | NativePixelMap | null, density: number): number;

declare function OH_PixelMap_SetOpacity(native: interop.Pointer | interop.Reference<NativePixelMap> | ArrayBufferLike | ArrayBufferView | NativePixelMap | null, opacity: number): number;

declare function OH_PixelMap_Translate(native: interop.Pointer | interop.Reference<NativePixelMap> | ArrayBufferLike | ArrayBufferView | NativePixelMap | null, x: number, y: number): number;

declare function OH_PixelMap_UnAccessPixels(native: interop.Pointer | interop.Reference<NativePixelMap> | ArrayBufferLike | ArrayBufferView | NativePixelMap | null): number;

declare function OH_PixelmapImageInfo_Create(info: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_Pixelmap_ImageInfo> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PixelmapImageInfo_GetAlphaMode(info: interop.Pointer | interop.Reference<OH_Pixelmap_ImageInfo> | ArrayBufferLike | ArrayBufferView | OH_Pixelmap_ImageInfo | null, alphaMode: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PixelmapImageInfo_GetAlphaType(info: interop.Pointer | interop.Reference<OH_Pixelmap_ImageInfo> | ArrayBufferLike | ArrayBufferView | OH_Pixelmap_ImageInfo | null, alphaType: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PixelmapImageInfo_GetDynamicRange(info: interop.Pointer | interop.Reference<OH_Pixelmap_ImageInfo> | ArrayBufferLike | ArrayBufferView | OH_Pixelmap_ImageInfo | null, isHdr: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PixelmapImageInfo_GetHeight(info: interop.Pointer | interop.Reference<OH_Pixelmap_ImageInfo> | ArrayBufferLike | ArrayBufferView | OH_Pixelmap_ImageInfo | null, height: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PixelmapImageInfo_GetPixelFormat(info: interop.Pointer | interop.Reference<OH_Pixelmap_ImageInfo> | ArrayBufferLike | ArrayBufferView | OH_Pixelmap_ImageInfo | null, pixelFormat: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PixelmapImageInfo_GetRowStride(info: interop.Pointer | interop.Reference<OH_Pixelmap_ImageInfo> | ArrayBufferLike | ArrayBufferView | OH_Pixelmap_ImageInfo | null, rowStride: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PixelmapImageInfo_GetWidth(info: interop.Pointer | interop.Reference<OH_Pixelmap_ImageInfo> | ArrayBufferLike | ArrayBufferView | OH_Pixelmap_ImageInfo | null, width: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PixelmapImageInfo_Release(info: interop.Pointer | interop.Reference<OH_Pixelmap_ImageInfo> | ArrayBufferLike | ArrayBufferView | OH_Pixelmap_ImageInfo | null): Image_ErrorCode;

declare function OH_PixelmapInitializationOptions_Create(options: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_Pixelmap_InitializationOptions> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PixelmapInitializationOptions_GetAlphaType(options: interop.Pointer | interop.Reference<OH_Pixelmap_InitializationOptions> | ArrayBufferLike | ArrayBufferView | OH_Pixelmap_InitializationOptions | null, alphaType: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PixelmapInitializationOptions_GetEditable(options: interop.Pointer | interop.Reference<OH_Pixelmap_InitializationOptions> | ArrayBufferLike | ArrayBufferView | OH_Pixelmap_InitializationOptions | null, editable: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PixelmapInitializationOptions_GetHeight(options: interop.Pointer | interop.Reference<OH_Pixelmap_InitializationOptions> | ArrayBufferLike | ArrayBufferView | OH_Pixelmap_InitializationOptions | null, height: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PixelmapInitializationOptions_GetPixelFormat(options: interop.Pointer | interop.Reference<OH_Pixelmap_InitializationOptions> | ArrayBufferLike | ArrayBufferView | OH_Pixelmap_InitializationOptions | null, pixelFormat: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PixelmapInitializationOptions_GetRowStride(options: interop.Pointer | interop.Reference<OH_Pixelmap_InitializationOptions> | ArrayBufferLike | ArrayBufferView | OH_Pixelmap_InitializationOptions | null, rowStride: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PixelmapInitializationOptions_GetSrcPixelFormat(options: interop.Pointer | interop.Reference<OH_Pixelmap_InitializationOptions> | ArrayBufferLike | ArrayBufferView | OH_Pixelmap_InitializationOptions | null, srcpixelFormat: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PixelmapInitializationOptions_GetWidth(options: interop.Pointer | interop.Reference<OH_Pixelmap_InitializationOptions> | ArrayBufferLike | ArrayBufferView | OH_Pixelmap_InitializationOptions | null, width: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PixelmapInitializationOptions_Release(options: interop.Pointer | interop.Reference<OH_Pixelmap_InitializationOptions> | ArrayBufferLike | ArrayBufferView | OH_Pixelmap_InitializationOptions | null): Image_ErrorCode;

declare function OH_PixelmapInitializationOptions_SetAlphaType(options: interop.Pointer | interop.Reference<OH_Pixelmap_InitializationOptions> | ArrayBufferLike | ArrayBufferView | OH_Pixelmap_InitializationOptions | null, alphaType: number): Image_ErrorCode;

declare function OH_PixelmapInitializationOptions_SetEditable(options: interop.Pointer | interop.Reference<OH_Pixelmap_InitializationOptions> | ArrayBufferLike | ArrayBufferView | OH_Pixelmap_InitializationOptions | null, editable: boolean): Image_ErrorCode;

declare function OH_PixelmapInitializationOptions_SetHeight(options: interop.Pointer | interop.Reference<OH_Pixelmap_InitializationOptions> | ArrayBufferLike | ArrayBufferView | OH_Pixelmap_InitializationOptions | null, height: number): Image_ErrorCode;

declare function OH_PixelmapInitializationOptions_SetPixelFormat(options: interop.Pointer | interop.Reference<OH_Pixelmap_InitializationOptions> | ArrayBufferLike | ArrayBufferView | OH_Pixelmap_InitializationOptions | null, pixelFormat: number): Image_ErrorCode;

declare function OH_PixelmapInitializationOptions_SetRowStride(options: interop.Pointer | interop.Reference<OH_Pixelmap_InitializationOptions> | ArrayBufferLike | ArrayBufferView | OH_Pixelmap_InitializationOptions | null, rowStride: number): Image_ErrorCode;

declare function OH_PixelmapInitializationOptions_SetSrcPixelFormat(options: interop.Pointer | interop.Reference<OH_Pixelmap_InitializationOptions> | ArrayBufferLike | ArrayBufferView | OH_Pixelmap_InitializationOptions | null, srcpixelFormat: number): Image_ErrorCode;

declare function OH_PixelmapInitializationOptions_SetWidth(options: interop.Pointer | interop.Reference<OH_Pixelmap_InitializationOptions> | ArrayBufferLike | ArrayBufferView | OH_Pixelmap_InitializationOptions | null, width: number): Image_ErrorCode;

declare function OH_PixelmapNative_AccessPixels(pixelmap: interop.Pointer | interop.Reference<OH_PixelmapNative> | ArrayBufferLike | ArrayBufferView | OH_PixelmapNative | null, addr: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare const enum OH_PixelmapNative_AntiAliasingLevel {

	NONE = 0,

	LOW = 1,

	MEDIUM = 2,

	HIGH = 3
}

declare function OH_PixelmapNative_Clone(srcPixelmap: interop.Pointer | interop.Reference<OH_PixelmapNative> | ArrayBufferLike | ArrayBufferView | OH_PixelmapNative | null, dstPixelmap: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_PixelmapNative> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PixelmapNative_ConvertAlphaFormat(srcpixelmap: interop.Pointer | interop.Reference<OH_PixelmapNative> | ArrayBufferLike | ArrayBufferView | OH_PixelmapNative | null, dstpixelmap: interop.Pointer | interop.Reference<OH_PixelmapNative> | ArrayBufferLike | ArrayBufferView | OH_PixelmapNative | null, isPremul: boolean): Image_ErrorCode;

declare function OH_PixelmapNative_ConvertPixelmapNativeFromNapi(env: interop.Pointer | interop.Reference<napi_env__> | ArrayBufferLike | ArrayBufferView | napi_env__ | null, pixelmapNapi: interop.Pointer | interop.Reference<napi_value__> | ArrayBufferLike | ArrayBufferView | napi_value__ | null, pixelmapNative: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_PixelmapNative> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PixelmapNative_ConvertPixelmapNativeToNapi(env: interop.Pointer | interop.Reference<napi_env__> | ArrayBufferLike | ArrayBufferView | napi_env__ | null, pixelmapNative: interop.Pointer | interop.Reference<OH_PixelmapNative> | ArrayBufferLike | ArrayBufferView | OH_PixelmapNative | null, pixelmapNapi: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<napi_value__> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PixelmapNative_CreateAlphaPixelmap(srcPixelmap: interop.Pointer | interop.Reference<OH_PixelmapNative> | ArrayBufferLike | ArrayBufferView | OH_PixelmapNative | null, dstPixelmap: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_PixelmapNative> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PixelmapNative_CreateCroppedAndScaledPixelMap(srcPixelmap: interop.Pointer | interop.Reference<OH_PixelmapNative> | ArrayBufferLike | ArrayBufferView | OH_PixelmapNative | null, region: interop.Pointer | interop.Reference<Image_Region> | ArrayBufferLike | ArrayBufferView | Image_Region | null, scale: interop.Pointer | interop.Reference<Image_Scale> | ArrayBufferLike | ArrayBufferView | Image_Scale | null, level: OH_PixelmapNative_AntiAliasingLevel, dstPixelmap: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_PixelmapNative> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PixelmapNative_CreateEmptyPixelmap(options: interop.Pointer | interop.Reference<OH_Pixelmap_InitializationOptions> | ArrayBufferLike | ArrayBufferView | OH_Pixelmap_InitializationOptions | null, pixelmap: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_PixelmapNative> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PixelmapNative_CreateEmptyPixelmapUsingAllocator(options: interop.Pointer | interop.Reference<OH_Pixelmap_InitializationOptions> | ArrayBufferLike | ArrayBufferView | OH_Pixelmap_InitializationOptions | null, allocator: IMAGE_ALLOCATOR_MODE, pixelmap: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_PixelmapNative> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PixelmapNative_CreatePixelmap(data: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, dataLength: number, options: interop.Pointer | interop.Reference<OH_Pixelmap_InitializationOptions> | ArrayBufferLike | ArrayBufferView | OH_Pixelmap_InitializationOptions | null, pixelmap: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_PixelmapNative> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PixelmapNative_CreatePixelmapFromNativeBuffer(nativeBuffer: interop.Pointer | interop.Reference<OH_NativeBuffer> | ArrayBufferLike | ArrayBufferView | OH_NativeBuffer | null, pixelmap: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_PixelmapNative> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PixelmapNative_CreatePixelmapFromSurface(surfaceId: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, length: number, pixelmap: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_PixelmapNative> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PixelmapNative_CreatePixelmapFromSurfaceWithTransformation(surfaceId: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, length: number, transformEnabled: boolean, pixelmap: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_PixelmapNative> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PixelmapNative_CreatePixelmapUsingAllocator(data: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, dataLength: number, options: interop.Pointer | interop.Reference<OH_Pixelmap_InitializationOptions> | ArrayBufferLike | ArrayBufferView | OH_Pixelmap_InitializationOptions | null, allocator: IMAGE_ALLOCATOR_MODE, pixelmap: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_PixelmapNative> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PixelmapNative_CreateScaledPixelMap(srcPixelmap: interop.Pointer | interop.Reference<OH_PixelmapNative> | ArrayBufferLike | ArrayBufferView | OH_PixelmapNative | null, dstPixelmap: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_PixelmapNative> | null> | ArrayBufferLike | ArrayBufferView | null, scaleX: number, scaleY: number): Image_ErrorCode;

declare function OH_PixelmapNative_CreateScaledPixelMapWithAntiAliasing(srcPixelmap: interop.Pointer | interop.Reference<OH_PixelmapNative> | ArrayBufferLike | ArrayBufferView | OH_PixelmapNative | null, dstPixelmap: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_PixelmapNative> | null> | ArrayBufferLike | ArrayBufferView | null, scaleX: number, scaleY: number, level: OH_PixelmapNative_AntiAliasingLevel): Image_ErrorCode;

declare function OH_PixelmapNative_Crop(pixelmap: interop.Pointer | interop.Reference<OH_PixelmapNative> | ArrayBufferLike | ArrayBufferView | OH_PixelmapNative | null, region: interop.Pointer | interop.Reference<Image_Region> | ArrayBufferLike | ArrayBufferView | Image_Region | null): Image_ErrorCode;

declare function OH_PixelmapNative_Destroy(pixelmap: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_PixelmapNative> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PixelmapNative_Flip(pixelmap: interop.Pointer | interop.Reference<OH_PixelmapNative> | ArrayBufferLike | ArrayBufferView | OH_PixelmapNative | null, shouldFlipHorizontally: boolean, shouldFlipVertically: boolean): Image_ErrorCode;

declare function OH_PixelmapNative_GetAllocationByteCount(pixelmap: interop.Pointer | interop.Reference<OH_PixelmapNative> | ArrayBufferLike | ArrayBufferView | OH_PixelmapNative | null, allocationByteCount: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PixelmapNative_GetArgbPixels(pixelmap: interop.Pointer | interop.Reference<OH_PixelmapNative> | ArrayBufferLike | ArrayBufferView | OH_PixelmapNative | null, destination: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, bufferSize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PixelmapNative_GetByteCount(pixelmap: interop.Pointer | interop.Reference<OH_PixelmapNative> | ArrayBufferLike | ArrayBufferView | OH_PixelmapNative | null, byteCount: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PixelmapNative_GetColorSpaceNative(pixelmap: interop.Pointer | interop.Reference<OH_PixelmapNative> | ArrayBufferLike | ArrayBufferView | OH_PixelmapNative | null, colorSpaceNative: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_NativeColorSpaceManager> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PixelmapNative_GetImageInfo(pixelmap: interop.Pointer | interop.Reference<OH_PixelmapNative> | ArrayBufferLike | ArrayBufferView | OH_PixelmapNative | null, imageInfo: interop.Pointer | interop.Reference<OH_Pixelmap_ImageInfo> | ArrayBufferLike | ArrayBufferView | OH_Pixelmap_ImageInfo | null): Image_ErrorCode;

declare function OH_PixelmapNative_GetMetadata(pixelmap: interop.Pointer | interop.Reference<OH_PixelmapNative> | ArrayBufferLike | ArrayBufferView | OH_PixelmapNative | null, key: OH_Pixelmap_HdrMetadataKey, value: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_Pixelmap_HdrMetadataValue> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PixelmapNative_GetNativeBuffer(pixelmap: interop.Pointer | interop.Reference<OH_PixelmapNative> | ArrayBufferLike | ArrayBufferView | OH_PixelmapNative | null, nativeBuffer: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_NativeBuffer> | null> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PixelmapNative_GetUniqueId(pixelmap: interop.Pointer | interop.Reference<OH_PixelmapNative> | ArrayBufferLike | ArrayBufferView | OH_PixelmapNative | null, uniqueId: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PixelmapNative_IsReleased(pixelmap: interop.Pointer | interop.Reference<OH_PixelmapNative> | ArrayBufferLike | ArrayBufferView | OH_PixelmapNative | null, released: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PixelmapNative_Opacity(pixelmap: interop.Pointer | interop.Reference<OH_PixelmapNative> | ArrayBufferLike | ArrayBufferView | OH_PixelmapNative | null, rate: number): Image_ErrorCode;

declare function OH_PixelmapNative_ReadPixels(pixelmap: interop.Pointer | interop.Reference<OH_PixelmapNative> | ArrayBufferLike | ArrayBufferView | OH_PixelmapNative | null, destination: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, bufferSize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PixelmapNative_ReadPixelsFromArea(pixelmap: interop.Pointer | interop.Reference<OH_PixelmapNative> | ArrayBufferLike | ArrayBufferView | OH_PixelmapNative | null, area: interop.Pointer | interop.Reference<Image_PositionArea> | ArrayBufferLike | ArrayBufferView | Image_PositionArea | null): Image_ErrorCode;

declare function OH_PixelmapNative_Release(pixelmap: interop.Pointer | interop.Reference<OH_PixelmapNative> | ArrayBufferLike | ArrayBufferView | OH_PixelmapNative | null): Image_ErrorCode;

declare function OH_PixelmapNative_Rotate(pixelmap: interop.Pointer | interop.Reference<OH_PixelmapNative> | ArrayBufferLike | ArrayBufferView | OH_PixelmapNative | null, angle: number): Image_ErrorCode;

declare function OH_PixelmapNative_Scale(pixelmap: interop.Pointer | interop.Reference<OH_PixelmapNative> | ArrayBufferLike | ArrayBufferView | OH_PixelmapNative | null, scaleX: number, scaleY: number): Image_ErrorCode;

declare function OH_PixelmapNative_ScaleWithAntiAliasing(pixelmap: interop.Pointer | interop.Reference<OH_PixelmapNative> | ArrayBufferLike | ArrayBufferView | OH_PixelmapNative | null, scaleX: number, scaleY: number, level: OH_PixelmapNative_AntiAliasingLevel): Image_ErrorCode;

declare function OH_PixelmapNative_SetColorSpaceNative(pixelmap: interop.Pointer | interop.Reference<OH_PixelmapNative> | ArrayBufferLike | ArrayBufferView | OH_PixelmapNative | null, colorSpaceNative: interop.Pointer | interop.Reference<OH_NativeColorSpaceManager> | ArrayBufferLike | ArrayBufferView | OH_NativeColorSpaceManager | null): Image_ErrorCode;

declare function OH_PixelmapNative_SetMemoryName(pixelmap: interop.Pointer | interop.Reference<OH_PixelmapNative> | ArrayBufferLike | ArrayBufferView | OH_PixelmapNative | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): Image_ErrorCode;

declare function OH_PixelmapNative_SetMetadata(pixelmap: interop.Pointer | interop.Reference<OH_PixelmapNative> | ArrayBufferLike | ArrayBufferView | OH_PixelmapNative | null, key: OH_Pixelmap_HdrMetadataKey, value: interop.Pointer | interop.Reference<OH_Pixelmap_HdrMetadataValue> | ArrayBufferLike | ArrayBufferView | OH_Pixelmap_HdrMetadataValue | null): Image_ErrorCode;

declare function OH_PixelmapNative_ToSdr(pixelmap: interop.Pointer | interop.Reference<OH_PixelmapNative> | ArrayBufferLike | ArrayBufferView | OH_PixelmapNative | null): Image_ErrorCode;

declare function OH_PixelmapNative_Translate(pixelmap: interop.Pointer | interop.Reference<OH_PixelmapNative> | ArrayBufferLike | ArrayBufferView | OH_PixelmapNative | null, x: number, y: number): Image_ErrorCode;

declare function OH_PixelmapNative_UnaccessPixels(pixelmap: interop.Pointer | interop.Reference<OH_PixelmapNative> | ArrayBufferLike | ArrayBufferView | OH_PixelmapNative | null): Image_ErrorCode;

declare function OH_PixelmapNative_WritePixels(pixelmap: interop.Pointer | interop.Reference<OH_PixelmapNative> | ArrayBufferLike | ArrayBufferView | OH_PixelmapNative | null, source: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, bufferSize: number): Image_ErrorCode;

declare function OH_PixelmapNative_WritePixelsToArea(pixelmap: interop.Pointer | interop.Reference<OH_PixelmapNative> | ArrayBufferLike | ArrayBufferView | OH_PixelmapNative | null, area: interop.Pointer | interop.Reference<Image_PositionArea> | ArrayBufferLike | ArrayBufferView | Image_PositionArea | null): Image_ErrorCode;

interface OH_Pixelmap_HdrDynamicMetadata {
	data: interop.Pointer | interop.Reference<any> | null;
	length: number;
}
declare var OH_Pixelmap_HdrDynamicMetadata: interop.StructType<OH_Pixelmap_HdrDynamicMetadata>;

interface OH_Pixelmap_HdrGainmapMetadata {
	writerVersion: number;
	miniVersion: number;
	gainmapChannelNum: number;
	useBaseColorFlag: boolean;
	baseHeadroom: number;
	alternateHeadroom: number;
	gainmapMax: number[];
	gainmapMin: number[];
	gamma: number[];
	baselineOffset: number[];
	alternateOffset: number[];
}
declare var OH_Pixelmap_HdrGainmapMetadata: interop.StructType<OH_Pixelmap_HdrGainmapMetadata>;

declare const enum OH_Pixelmap_HdrMetadataKey {

	METADATA_TYPE = 0,

	STATIC_METADATA = 1,

	DYNAMIC_METADATA = 2,

	GAINMAP_METADATA = 3
}

declare const enum OH_Pixelmap_HdrMetadataType {

	NONE = 0,

	BASE = 1,

	GAINMAP = 2,

	ALTERNATE = 3
}

interface OH_Pixelmap_HdrMetadataValue {
	type: OH_Pixelmap_HdrMetadataType;
	staticMetadata: OH_Pixelmap_HdrStaticMetadata;
	dynamicMetadata: OH_Pixelmap_HdrDynamicMetadata;
	gainmapMetadata: OH_Pixelmap_HdrGainmapMetadata;
}
declare var OH_Pixelmap_HdrMetadataValue: interop.StructType<OH_Pixelmap_HdrMetadataValue>;

interface OH_Pixelmap_HdrStaticMetadata {
	displayPrimariesX: number[];
	displayPrimariesY: number[];
	whitePointX: number;
	whitePointY: number;
	maxLuminance: number;
	minLuminance: number;
	maxContentLightLevel: number;
	maxFrameAverageLightLevel: number;
}
declare var OH_Pixelmap_HdrStaticMetadata: interop.StructType<OH_Pixelmap_HdrStaticMetadata>;

interface OH_Pixelmap_ImageInfo {
}
declare var OH_Pixelmap_ImageInfo: interop.StructType<OH_Pixelmap_ImageInfo>;

interface OH_Pixelmap_InitializationOptions {
}
declare var OH_Pixelmap_InitializationOptions: interop.StructType<OH_Pixelmap_InitializationOptions>;

interface OhosImageComponent {
	byteBuffer: interop.Pointer | interop.Reference<any> | null;
	size: number;
	componentType: number;
	rowStride: number;
	pixelStride: number;
}
declare var OhosImageComponent: interop.StructType<OhosImageComponent>;

interface OhosImageReceiverInfo {
	width: number;
	height: number;
	format: number;
	capicity: number;
}
declare var OhosImageReceiverInfo: interop.StructType<OhosImageReceiverInfo>;

interface OhosImageRect {
	x: number;
	y: number;
	width: number;
	height: number;
}
declare var OhosImageRect: interop.StructType<OhosImageRect>;

interface OhosImageSize {
	width: number;
	height: number;
}
declare var OhosImageSize: interop.StructType<OhosImageSize>;

interface OhosPixelMapCreateOps {
	width: number;
	height: number;
	pixelFormat: number;
	editable: number;
	alphaType: number;
	scaleMode: number;
}
declare var OhosPixelMapCreateOps: interop.StructType<OhosPixelMapCreateOps>;

interface OhosPixelMapInfos {
	width: number;
	height: number;
	rowSize: number;
	pixelFormat: number;
}
declare var OhosPixelMapInfos: interop.StructType<OhosPixelMapInfos>;

declare const enum PIXELMAP_ALPHA_TYPE {

	UNKNOWN = 0,

	OPAQUE = 1,

	PREMULTIPLIED = 2,

	UNPREMULTIPLIED = 3
}

declare const enum PIXEL_FORMAT {

	UNKNOWN = 0,

	RGB_565 = 2,

	RGBA_8888 = 3,

	BGRA_8888 = 4,

	RGB_888 = 5,

	ALPHA_8 = 6,

	RGBA_F16 = 7,

	NV21 = 8,

	NV12 = 9,

	RGBA_1010102 = 10,

	YCBCR_P010 = 11,

	YCRCB_P010 = 12
}

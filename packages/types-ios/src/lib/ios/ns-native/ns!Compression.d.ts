declare module "ns:native/ios/Compression" {
import type * as interop from "ns:interop";

export const enum compression_algorithm {

	COMPRESSION_LZ4 = 256,

	COMPRESSION_ZLIB = 517,

	COMPRESSION_LZMA = 774,

	COMPRESSION_LZ4_RAW = 257,

	COMPRESSION_BROTLI = 2818,

	COMPRESSION_LZFSE = 2049,

	COMPRESSION_LZBITMAP = 1794,

	COMPRESSION_LZRAVEN = 3333,

	COMPRESSION_LZMESH = 3589
}

/**
 * @since 9.0
 */
export function compression_decode_buffer(dst_buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, dst_size: number, src_buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, src_size: number, scratch_buffer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, algorithm: compression_algorithm): number;

/**
 * @since 9.0
 */
export function compression_decode_scratch_buffer_size(algorithm: compression_algorithm): number;

/**
 * @since 9.0
 */
export function compression_encode_buffer(dst_buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, dst_size: number, src_buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, src_size: number, scratch_buffer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, algorithm: compression_algorithm): number;

/**
 * @since 9.0
 */
export function compression_encode_scratch_buffer_size(algorithm: compression_algorithm): number;

export const enum compression_status {

	COMPRESSION_STATUS_OK = 0,

	COMPRESSION_STATUS_ERROR = -1,

	COMPRESSION_STATUS_END = 1
}

export interface compression_stream {
	dst_ptr: interop.Pointer | interop.Reference<any> | null;
	dst_size: number;
	src_ptr: interop.Pointer | interop.Reference<any> | null;
	src_size: number;
	state: interop.Pointer | interop.Reference<any> | null;
}
export var compression_stream: interop.StructType<compression_stream>;

/**
 * @since 9.0
 */
export function compression_stream_destroy(stream: interop.Pointer | interop.Reference<compression_stream> | ArrayBufferLike | ArrayBufferView): compression_status;

export const enum compression_stream_flags {

	COMPRESSION_STREAM_FINALIZE = 1
}

/**
 * @since 9.0
 */
export function compression_stream_init(stream: interop.Pointer | interop.Reference<compression_stream> | ArrayBufferLike | ArrayBufferView, operation: compression_stream_operation, algorithm: compression_algorithm): compression_status;

export const enum compression_stream_operation {

	COMPRESSION_STREAM_ENCODE = 0,

	COMPRESSION_STREAM_DECODE = 1
}

/**
 * @since 9.0
 */
export function compression_stream_process(stream: interop.Pointer | interop.Reference<compression_stream> | ArrayBufferLike | ArrayBufferView, flags: number): compression_status;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/Compression": typeof import("ns:native/ios/Compression");
	}
}

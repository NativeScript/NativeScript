declare module "ns:native/ios/zlib" {
import type * as interop from "ns:interop";

export function adler32(adler: number, buf: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): number;

export function adler32_combine(p1: number, p2: number, p3: number): number;

/**
 * @since 11.0
 */
export function adler32_z(adler: number, buf: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): number;

export function compress(dest: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, destLen: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, source: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, sourceLen: number): number;

export function compress2(dest: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, destLen: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, source: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, sourceLen: number, level: number): number;

export function compressBound(sourceLen: number): number;

export function crc32(crc: number, buf: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): number;

export function crc32_combine(p1: number, p2: number, p3: number): number;

/**
 * @since 17.0
 */
export function crc32_combine_gen(p1: number): number;

/**
 * @since 17.0
 */
export function crc32_combine_op(crc1: number, crc2: number, op: number): number;

/**
 * @since 11.0
 */
export function crc32_z(crc: number, buf: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): number;

export function deflate(strm: interop.Pointer | interop.Reference<z_stream> | ArrayBufferLike | ArrayBufferView | null, flush: number): number;

export function deflateBound(strm: interop.Pointer | interop.Reference<z_stream> | ArrayBufferLike | ArrayBufferView | null, sourceLen: number): number;

export function deflateCopy(dest: interop.Pointer | interop.Reference<z_stream> | ArrayBufferLike | ArrayBufferView | null, source: interop.Pointer | interop.Reference<z_stream> | ArrayBufferLike | ArrayBufferView | null): number;

export function deflateEnd(strm: interop.Pointer | interop.Reference<z_stream> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 11.0
 */
export function deflateGetDictionary(strm: interop.Pointer | interop.Reference<z_stream> | ArrayBufferLike | ArrayBufferView | null, dictionary: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, dictLength: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function deflateInit2_(strm: interop.Pointer | interop.Reference<z_stream> | ArrayBufferLike | ArrayBufferView | null, level: number, method: number, windowBits: number, memLevel: number, strategy: number, version: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, stream_size: number): number;

export function deflateInit_(strm: interop.Pointer | interop.Reference<z_stream> | ArrayBufferLike | ArrayBufferView | null, level: number, version: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, stream_size: number): number;

export function deflateParams(strm: interop.Pointer | interop.Reference<z_stream> | ArrayBufferLike | ArrayBufferView | null, level: number, strategy: number): number;

/**
 * @since 8.0
 */
export function deflatePending(strm: interop.Pointer | interop.Reference<z_stream> | ArrayBufferLike | ArrayBufferView | null, pending: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, bits: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function deflatePrime(strm: interop.Pointer | interop.Reference<z_stream> | ArrayBufferLike | ArrayBufferView | null, bits: number, value: number): number;

export function deflateReset(strm: interop.Pointer | interop.Reference<z_stream> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 8.0
 */
export function deflateResetKeep(p1: interop.Pointer | interop.Reference<z_stream> | ArrayBufferLike | ArrayBufferView | null): number;

export function deflateSetDictionary(strm: interop.Pointer | interop.Reference<z_stream> | ArrayBufferLike | ArrayBufferView | null, dictionary: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, dictLength: number): number;

export function deflateSetHeader(strm: interop.Pointer | interop.Reference<z_stream> | ArrayBufferLike | ArrayBufferView | null, head: interop.Pointer | interop.Reference<gz_header> | ArrayBufferLike | ArrayBufferView | null): number;

export function deflateTune(strm: interop.Pointer | interop.Reference<z_stream> | ArrayBufferLike | ArrayBufferView | null, good_length: number, max_lazy: number, nice_length: number, max_chain: number): number;

export function get_crc_table(): interop.Pointer | interop.Reference<number> | null;

export interface gzFile_s {
	have: number;
	next: interop.Pointer | interop.Reference<any> | null;
	pos: number;
}
export var gzFile_s: interop.StructType<gzFile_s>;

export interface gz_header {
	text: number;
	time: number;
	xflags: number;
	os: number;
	extra: interop.Pointer | interop.Reference<any> | null;
	extra_len: number;
	extra_max: number;
	name: interop.Pointer | interop.Reference<any> | null;
	name_max: number;
	comment: interop.Pointer | interop.Reference<any> | null;
	comm_max: number;
	hcrc: number;
	done: number;
}
export var gz_header: interop.StructType<gz_header>;

/**
 * @since 5.0
 */
export function gzbuffer(file: interop.Pointer | interop.Reference<gzFile_s> | ArrayBufferLike | ArrayBufferView | null, size: number): number;

export function gzclearerr(file: interop.Pointer | interop.Reference<gzFile_s> | ArrayBufferLike | ArrayBufferView | null): void;

export function gzclose(file: interop.Pointer | interop.Reference<gzFile_s> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 5.0
 */
export function gzclose_r(file: interop.Pointer | interop.Reference<gzFile_s> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 5.0
 */
export function gzclose_w(file: interop.Pointer | interop.Reference<gzFile_s> | ArrayBufferLike | ArrayBufferView | null): number;

export function gzdirect(file: interop.Pointer | interop.Reference<gzFile_s> | ArrayBufferLike | ArrayBufferView | null): number;

export function gzdopen(fd: number, mode: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<gzFile_s> | null;

export function gzeof(file: interop.Pointer | interop.Reference<gzFile_s> | ArrayBufferLike | ArrayBufferView | null): number;

export function gzerror(file: interop.Pointer | interop.Reference<gzFile_s> | ArrayBufferLike | ArrayBufferView | null, errnum: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function gzflush(file: interop.Pointer | interop.Reference<gzFile_s> | ArrayBufferLike | ArrayBufferView | null, flush: number): number;

/**
 * @since 11.0
 */
export function gzfread(buf: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number, nitems: number, file: interop.Pointer | interop.Reference<gzFile_s> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 11.0
 */
export function gzfwrite(buf: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number, nitems: number, file: interop.Pointer | interop.Reference<gzFile_s> | ArrayBufferLike | ArrayBufferView | null): number;

export function gzgetc(file: interop.Pointer | interop.Reference<gzFile_s> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 8.0
 */
export function gzgetc_(file: interop.Pointer | interop.Reference<gzFile_s> | ArrayBufferLike | ArrayBufferView | null): number;

export function gzgets(file: interop.Pointer | interop.Reference<gzFile_s> | ArrayBufferLike | ArrayBufferView | null, buf: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 5.0
 */
export function gzoffset(p1: interop.Pointer | interop.Reference<gzFile_s> | ArrayBufferLike | ArrayBufferView | null): number;

export function gzopen(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<gzFile_s> | null;

export function gzputc(file: interop.Pointer | interop.Reference<gzFile_s> | ArrayBufferLike | ArrayBufferView | null, c: number): number;

export function gzputs(file: interop.Pointer | interop.Reference<gzFile_s> | ArrayBufferLike | ArrayBufferView | null, s: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function gzread(file: interop.Pointer | interop.Reference<gzFile_s> | ArrayBufferLike | ArrayBufferView | null, buf: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): number;

export function gzrewind(file: interop.Pointer | interop.Reference<gzFile_s> | ArrayBufferLike | ArrayBufferView | null): number;

export function gzseek(p1: interop.Pointer | interop.Reference<gzFile_s> | ArrayBufferLike | ArrayBufferView | null, p2: number, p3: number): number;

export function gzsetparams(file: interop.Pointer | interop.Reference<gzFile_s> | ArrayBufferLike | ArrayBufferView | null, level: number, strategy: number): number;

export function gztell(p1: interop.Pointer | interop.Reference<gzFile_s> | ArrayBufferLike | ArrayBufferView | null): number;

export function gzungetc(c: number, file: interop.Pointer | interop.Reference<gzFile_s> | ArrayBufferLike | ArrayBufferView | null): number;

export function gzwrite(file: interop.Pointer | interop.Reference<gzFile_s> | ArrayBufferLike | ArrayBufferView | null, buf: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): number;

export function inflate(strm: interop.Pointer | interop.Reference<z_stream> | ArrayBufferLike | ArrayBufferView | null, flush: number): number;

export function inflateBack(strm: interop.Pointer | interop.Reference<z_stream> | ArrayBufferLike | ArrayBufferView | null, _in: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null) => number>, in_desc: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, out: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number) => number>, out_desc: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function inflateBackEnd(strm: interop.Pointer | interop.Reference<z_stream> | ArrayBufferLike | ArrayBufferView | null): number;

export function inflateBackInit_(strm: interop.Pointer | interop.Reference<z_stream> | ArrayBufferLike | ArrayBufferView | null, windowBits: number, window: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, version: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, stream_size: number): number;

/**
 * @since 11.0
 */
export function inflateCodesUsed(p1: interop.Pointer | interop.Reference<z_stream> | ArrayBufferLike | ArrayBufferView | null): number;

export function inflateCopy(dest: interop.Pointer | interop.Reference<z_stream> | ArrayBufferLike | ArrayBufferView | null, source: interop.Pointer | interop.Reference<z_stream> | ArrayBufferLike | ArrayBufferView | null): number;

export function inflateEnd(strm: interop.Pointer | interop.Reference<z_stream> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 8.0
 */
export function inflateGetDictionary(strm: interop.Pointer | interop.Reference<z_stream> | ArrayBufferLike | ArrayBufferView | null, dictionary: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, dictLength: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function inflateGetHeader(strm: interop.Pointer | interop.Reference<z_stream> | ArrayBufferLike | ArrayBufferView | null, head: interop.Pointer | interop.Reference<gz_header> | ArrayBufferLike | ArrayBufferView | null): number;

export function inflateInit2_(strm: interop.Pointer | interop.Reference<z_stream> | ArrayBufferLike | ArrayBufferView | null, windowBits: number, version: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, stream_size: number): number;

export function inflateInit_(strm: interop.Pointer | interop.Reference<z_stream> | ArrayBufferLike | ArrayBufferView | null, version: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, stream_size: number): number;

/**
 * @since 5.0
 */
export function inflateMark(strm: interop.Pointer | interop.Reference<z_stream> | ArrayBufferLike | ArrayBufferView | null): number;

export function inflatePrime(strm: interop.Pointer | interop.Reference<z_stream> | ArrayBufferLike | ArrayBufferView | null, bits: number, value: number): number;

export function inflateReset(strm: interop.Pointer | interop.Reference<z_stream> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 5.0
 */
export function inflateReset2(strm: interop.Pointer | interop.Reference<z_stream> | ArrayBufferLike | ArrayBufferView | null, windowBits: number): number;

/**
 * @since 8.0
 */
export function inflateResetKeep(p1: interop.Pointer | interop.Reference<z_stream> | ArrayBufferLike | ArrayBufferView | null): number;

export function inflateSetDictionary(strm: interop.Pointer | interop.Reference<z_stream> | ArrayBufferLike | ArrayBufferView | null, dictionary: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, dictLength: number): number;

export function inflateSync(strm: interop.Pointer | interop.Reference<z_stream> | ArrayBufferLike | ArrayBufferView | null): number;

export function inflateSyncPoint(p1: interop.Pointer | interop.Reference<z_stream> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 5.0
 */
export function inflateUndermine(p1: interop.Pointer | interop.Reference<z_stream> | ArrayBufferLike | ArrayBufferView | null, p2: number): number;

/**
 * @since 11.0
 */
export function inflateValidate(p1: interop.Pointer | interop.Reference<z_stream> | ArrayBufferLike | ArrayBufferView | null, p2: number): number;

export function uncompress(dest: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, destLen: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, source: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, sourceLen: number): number;

/**
 * @since 11.0
 */
export function uncompress2(dest: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, destLen: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, source: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, sourceLen: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function zError(p1: number): interop.Pointer | interop.Reference<any> | null;

export interface z_stream {
	next_in: interop.Pointer | interop.Reference<any> | null;
	avail_in: number;
	total_in: number;
	next_out: interop.Pointer | interop.Reference<any> | null;
	avail_out: number;
	total_out: number;
	msg: interop.Pointer | interop.Reference<any> | null;
	state: interop.Pointer | interop.Reference<any> | null;
	zalloc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: number, p3: number) => interop.Pointer | interop.Reference<any> | null>;
	zfree: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>;
	opaque: interop.Pointer | interop.Reference<any> | null;
	data_type: number;
	adler: number;
	reserved: number;
}
export var z_stream: interop.StructType<z_stream>;

export function zlibCompileFlags(): number;

export function zlibVersion(): interop.Pointer | interop.Reference<any> | null;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/zlib": typeof import("ns:native/ios/zlib");
	}
}

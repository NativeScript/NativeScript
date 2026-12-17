/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/AppleArchive" {
import type * as interop from "ns:interop";
import { timespec } from "ns:native/ios/_DarwinFoundation2";

export const enum AAACEQualifierTypes {

	A_ACE_QUALIFIER_TYPE_USER = 85,

	A_ACE_QUALIFIER_TYPE_GROUP = 71,

	A_ACE_QUALIFIER_TYPE_SID = 83,

	A_ACE_QUALIFIER_TYPE_UUID = 73
}

export interface AAAccessControlEntry {
	tag: number;
	perms: number;
	flags: number;
	qualifier_type: number;
}
export var AAAccessControlEntry: interop.StructType<AAAccessControlEntry>;

/**
 * @since 14.0
 */
export function AAArchiveStreamCancel(s: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): void;

/**
 * @since 14.0
 */
export function AAArchiveStreamClose(s: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 14.0
 */
export function AAArchiveStreamProcess(istream: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, ostream: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, msg_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, msg_proc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: number, p3: interop.Pointer | interop.Reference<any> | null, p4: interop.Pointer | interop.Reference<any> | null) => number> | null, flags: number, n_threads: number): number;

/**
 * @since 14.0
 */
export function AAArchiveStreamReadHeader(s: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, header: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 14.0
 */
export function AAArchiveStreamWriteHeader(s: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, header: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 14.0
 */
export function AAArchiveStreamWritePathList(s: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, path_list: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, key_set: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, dir: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, msg_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, msg_proc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: number, p3: interop.Pointer | interop.Reference<any> | null, p4: interop.Pointer | interop.Reference<any> | null) => number> | null, flags: number, n_threads: number): number;

/**
 * @since 14.0
 */
export function AAByteStreamCancel(s: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): void;

/**
 * @since 14.0
 */
export function AAByteStreamClose(s: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 14.0
 */
export function AAByteStreamPRead(s: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, buf: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, nbyte: number, offset: number): number;

/**
 * @since 14.0
 */
export function AAByteStreamPWrite(s: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, buf: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, nbyte: number, offset: number): number;

/**
 * @since 14.0
 */
export function AAByteStreamProcess(istream: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, ostream: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 14.0
 */
export function AAByteStreamRead(s: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, buf: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, nbyte: number): number;

/**
 * @since 14.0
 */
export function AAByteStreamSeek(s: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, offset: number, whence: number): number;

/**
 * @since 14.0
 */
export function AAByteStreamWrite(s: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, buf: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, nbyte: number): number;

export const enum AACompressionAlgorithms {

	A_COMPRESSION_ALGORITHM_NONE = 0,

	A_COMPRESSION_ALGORITHM_LZ4 = 256,

	A_COMPRESSION_ALGORITHM_ZLIB = 1285,

	A_COMPRESSION_ALGORITHM_LZMA = 774,

	A_COMPRESSION_ALGORITHM_LZFSE = 2049,

	A_COMPRESSION_ALGORITHM_LZBITMAP = 1794,

	A_COMPRESSION_ALGORITHM_LZRAVEN = 3333
}

/**
 * @since 14.0
 */
export function AACompressionOutputStreamOpen(compressed_stream: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, compression_algorithm: number, block_size: number, flags: number, n_threads: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 14.0
 */
export function AACompressionOutputStreamOpenExisting(compressed_stream: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, flags: number, n_threads: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 14.0
 */
export function AAConvertArchiveOutputStreamOpen(stream: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, insert_key_set: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, remove_key_set: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, msg_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, msg_proc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: number, p3: interop.Pointer | interop.Reference<any> | null, p4: interop.Pointer | interop.Reference<any> | null) => number> | null, flags: number, n_threads: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 14.0
 */
export function AACustomArchiveStreamOpen(): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 14.0
 */
export function AACustomArchiveStreamSetCancelProc(s: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, proc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void> | null): void;

/**
 * @since 14.0
 */
export function AACustomArchiveStreamSetCloseProc(s: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, proc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => number> | null): void;

/**
 * @since 14.0
 */
export function AACustomArchiveStreamSetData(s: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 14.0
 */
export function AACustomArchiveStreamSetReadHeaderProc(s: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, proc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null) => number> | null): void;

/**
 * @since 14.0
 */
export function AACustomArchiveStreamSetWriteHeaderProc(s: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, proc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => number> | null): void;

/**
 * @since 14.0
 */
export function AACustomByteStreamOpen(): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 14.0
 */
export function AACustomByteStreamSetCancelProc(s: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, proc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void> | null): void;

/**
 * @since 14.0
 */
export function AACustomByteStreamSetCloseProc(s: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, proc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => number> | null): void;

/**
 * @since 14.0
 */
export function AACustomByteStreamSetData(s: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 14.0
 */
export function AACustomByteStreamSetPReadProc(s: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, proc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number, p4: number) => number> | null): void;

/**
 * @since 14.0
 */
export function AACustomByteStreamSetPWriteProc(s: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, proc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number, p4: number) => number> | null): void;

/**
 * @since 14.0
 */
export function AACustomByteStreamSetReadProc(s: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, proc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number) => number> | null): void;

/**
 * @since 14.0
 */
export function AACustomByteStreamSetSeekProc(s: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, proc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: number, p3: number) => number> | null): void;

/**
 * @since 14.0
 */
export function AACustomByteStreamSetWriteProc(s: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, proc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number) => number> | null): void;

/**
 * @since 14.0
 */
export function AADecodeArchiveInputStreamOpen(stream: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, msg_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, msg_proc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: number, p3: interop.Pointer | interop.Reference<any> | null, p4: interop.Pointer | interop.Reference<any> | null) => number> | null, flags: number, n_threads: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 14.0
 */
export function AADecompressionInputStreamOpen(compressed_stream: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, flags: number, n_threads: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 14.0
 */
export function AADecompressionRandomAccessInputStreamOpen(compressed_stream: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, alloc_limit: number, flags: number, n_threads: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 14.0
 */
export function AAEncodeArchiveOutputStreamOpen(stream: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, msg_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, msg_proc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: number, p3: interop.Pointer | interop.Reference<any> | null, p4: interop.Pointer | interop.Reference<any> | null) => number> | null, flags: number, n_threads: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 14.0
 */
export function AAEntryACLBlobAppendEntry(acl: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, ace: interop.Pointer | interop.Reference<AAAccessControlEntry> | ArrayBufferLike | ArrayBufferView, qualifier_value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, qualifier_size: number): number;

/**
 * @since 14.0
 */
export function AAEntryACLBlobApplyToPath(acl: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, dir: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, path: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, flags: number): number;

/**
 * @since 14.0
 */
export function AAEntryACLBlobClear(acl: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 14.0
 */
export function AAEntryACLBlobCreate(): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 14.0
 */
export function AAEntryACLBlobCreateWithEncodedData(data: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, data_size: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 14.0
 */
export function AAEntryACLBlobCreateWithPath(dir: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, path: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, flags: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 14.0
 */
export function AAEntryACLBlobDestroy(acl: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 14.0
 */
export function AAEntryACLBlobGetEncodedData(acl: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): interop.Pointer | interop.Reference<any> | null | null;

/**
 * @since 14.0
 */
export function AAEntryACLBlobGetEncodedSize(acl: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 14.0
 */
export function AAEntryACLBlobGetEntry(acl: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, i: number, ace: interop.Pointer | interop.Reference<AAAccessControlEntry> | ArrayBufferLike | ArrayBufferView, qualifier_capacity: number, qualifier_value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null, qualifier_size: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 14.0
 */
export function AAEntryACLBlobGetEntryCount(acl: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 14.0
 */
export function AAEntryACLBlobRemoveEntry(acl: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, i: number): number;

/**
 * @since 14.0
 */
export function AAEntryACLBlobSetEntry(acl: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, i: number, ace: interop.Pointer | interop.Reference<AAAccessControlEntry> | ArrayBufferLike | ArrayBufferView, qualifier_value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, qualifier_size: number): number;

export const enum AAEntryMessages {

	A_ENTRY_MESSAGE_SEARCH_PRUNE_DIR = 10,

	A_ENTRY_MESSAGE_SEARCH_EXCLUDE = 11,

	A_ENTRY_MESSAGE_SEARCH_FAIL = 12,

	A_ENTRY_MESSAGE_EXTRACT_BEGIN = 20,

	A_ENTRY_MESSAGE_EXTRACT_END = 21,

	A_ENTRY_MESSAGE_EXTRACT_FAIL = 22,

	A_ENTRY_MESSAGE_EXTRACT_ATTRIBUTES = 23,

	A_ENTRY_MESSAGE_EXTRACT_XAT = 24,

	A_ENTRY_MESSAGE_EXTRACT_ACL = 25,

	A_ENTRY_MESSAGE_ENCODE_SCANNING = 30,

	A_ENTRY_MESSAGE_ENCODE_WRITING = 31,

	A_ENTRY_MESSAGE_CONVERT_EXCLUDE = 40,

	A_ENTRY_MESSAGE_PROCESS_EXCLUDE = 50,

	A_ENTRY_MESSAGE_DECODE_READING = 60
}

export const enum AAEntryTypes {

	A_ENTRY_TYPE_REG = 70,

	A_ENTRY_TYPE_DIR = 68,

	A_ENTRY_TYPE_LNK = 76,

	A_ENTRY_TYPE_FIFO = 80,

	A_ENTRY_TYPE_CHR = 67,

	A_ENTRY_TYPE_BLK = 66,

	A_ENTRY_TYPE_SOCK = 83,

	A_ENTRY_TYPE_WHT = 87,

	A_ENTRY_TYPE_DOOR = 82,

	A_ENTRY_TYPE_PORT = 84,

	A_ENTRY_TYPE_METADATA = 77
}

/**
 * @since 14.0
 */
export function AAEntryXATBlobAppendEntry(xat: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, key: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, data: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null, data_size: number): number;

/**
 * @since 14.0
 */
export function AAEntryXATBlobApplyToPath(xat: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, dir: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, path: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, flags: number): number;

/**
 * @since 14.0
 */
export function AAEntryXATBlobClear(xat: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 14.0
 */
export function AAEntryXATBlobCreate(): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 14.0
 */
export function AAEntryXATBlobCreateWithEncodedData(data: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null, data_size: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 14.0
 */
export function AAEntryXATBlobCreateWithPath(dir: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, path: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, flags: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 14.0
 */
export function AAEntryXATBlobDestroy(xat: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 14.0
 */
export function AAEntryXATBlobGetEncodedData(xat: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): interop.Pointer | interop.Reference<any> | null | null;

/**
 * @since 14.0
 */
export function AAEntryXATBlobGetEncodedSize(xat: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 14.0
 */
export function AAEntryXATBlobGetEntry(xat: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, i: number, key_capacity: number, key: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null, key_length: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, data_capacity: number, data: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null, data_size: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 14.0
 */
export function AAEntryXATBlobGetEntryCount(xat: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 14.0
 */
export function AAEntryXATBlobRemoveEntry(xat: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, i: number): number;

/**
 * @since 14.0
 */
export function AAEntryXATBlobSetEntry(xat: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, i: number, key: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, data: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null, data_size: number): number;

/**
 * @since 14.0
 */
export function AAExtractArchiveOutputStreamOpen(dir: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, msg_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, msg_proc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: number, p3: interop.Pointer | interop.Reference<any> | null, p4: interop.Pointer | interop.Reference<any> | null) => number> | null, flags: number, n_threads: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 14.0
 */
export function AAFieldKeySetClear(key_set: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 14.0
 */
export function AAFieldKeySetClone(key_set: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 14.0
 */
export function AAFieldKeySetCreate(): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 14.0
 */
export function AAFieldKeySetCreateWithString(s: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 14.0
 */
export function AAFieldKeySetDestroy(key_set: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 14.0
 */
export function AAFieldKeySetGetKeyCount(key_set: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 14.0
 */
export function AAFieldKeySetInsertKeySet(key_set: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, s: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 14.0
 */
export function AAFieldKeySetRemoveKeySet(key_set: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, s: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 14.0
 */
export function AAFieldKeySetSelectKeySet(key_set: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, s: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 14.0
 */
export function AAFieldKeySetSerialize(key_set: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, capacity: number, s: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export const enum AAFieldTypes {

	A_FIELD_TYPE_FLAG = 0,

	A_FIELD_TYPE_UINT = 1,

	A_FIELD_TYPE_STRING = 2,

	A_FIELD_TYPE_HASH = 3,

	A_FIELD_TYPE_TIMESPEC = 4,

	A_FIELD_TYPE_BLOB = 5
}

/**
 * @since 14.0
 */
export function AAFileStreamOpenWithFD(fd: number, automatic_close: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 14.0
 */
export function AAFileStreamOpenWithPath(path: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, open_flags: number, open_mode: number): interop.Pointer | interop.Reference<any> | null;

export const enum AAFlags {

	A_FLAG_IGNORE_EPERM = 1,

	A_FLAG_ARCHIVE_DEDUPLICATE_DAT = 2,

	A_FLAG_ARCHIVE_NO_RESOLVE_ACL_QUALIFIERS = 4,

	A_FLAG_REPLACE_ATTRIBUTES = 8,

	A_FLAG_EXTRACT_NO_AUTO_DEDUP = 16,

	A_FLAG_EXTRACT_NO_AUTO_SPARSE = 32,

	A_FLAG_CROSS_VOLUME_BOUNDARIES = 64,

	A_FLAG_EXTRACT_AUTO_DEDUP_AS_HARD_LINKS = 128,

	A_FLAG_DECODE_INSERT_IDX = 256,

	A_FLAG_EXCLUDE_METADATA_ENTRIES = 512,

	A_FLAG_PROCESS_RANDOM_ACCESS_OUTPUT = 1024,

	A_FLAG_VERBOSITY_0 = 0,

	A_FLAG_VERBOSITY_1 = 4611686018427387904,

	A_FLAG_VERBOSITY_2 = -9223372036854775808,

	A_FLAG_VERBOSITY_3 = -4611686018427387904
}

export const enum AAHashFunctions {

	A_HASH_FUNCTION_CRC32 = 1,

	A_HASH_FUNCTION_SHA1 = 2,

	A_HASH_FUNCTION_SHA256 = 3,

	A_HASH_FUNCTION_SHA384 = 4,

	A_HASH_FUNCTION_SHA512 = 5
}

/**
 * @since 14.0
 */
export function AAHeaderAssign(header: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, from_header: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 14.0
 */
export function AAHeaderClear(header: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 14.0
 */
export function AAHeaderClone(header: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 14.0
 */
export function AAHeaderCreate(): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 14.0
 */
export function AAHeaderCreateWithEncodedData(data_size: number, data: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 14.0
 */
export function AAHeaderCreateWithPath(key_set: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, dir: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, path: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, flags: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 14.0
 */
export function AAHeaderDestroy(header: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 14.0
 */
export function AAHeaderGetEncodedData(header: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): interop.Pointer | interop.Reference<any> | null | null;

/**
 * @since 14.0
 */
export function AAHeaderGetEncodedSize(header: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 14.0
 */
export function AAHeaderGetFieldBlob(header: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, i: number, size: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, offset: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 14.0
 */
export function AAHeaderGetFieldCount(header: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 14.0
 */
export function AAHeaderGetFieldHash(header: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, i: number, capacity: number, hash_function: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null): number;

/**
 * @since 14.0
 */
export function AAHeaderGetFieldString(header: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, i: number, capacity: number, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null, length: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 14.0
 */
export function AAHeaderGetFieldTimespec(header: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, i: number, value: interop.Pointer | interop.Reference<timespec> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 14.0
 */
export function AAHeaderGetFieldType(header: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, i: number): number;

/**
 * @since 14.0
 */
export function AAHeaderGetFieldUInt(header: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, i: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 14.0
 */
export function AAHeaderGetPayloadSize(header: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 14.0
 */
export function AAHeaderRemoveField(header: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, i: number): number;

/**
 * @since 14.0
 */
export function AAPathListCreateWithDirectoryContents(dir: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, path: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null, msg_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, msg_proc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: number, p3: interop.Pointer | interop.Reference<any> | null, p4: interop.Pointer | interop.Reference<any> | null) => number> | null, flags: number, n_threads: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 15.0
 */
export function AAPathListCreateWithPath(dir: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, path: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 14.0
 */
export function AAPathListDestroy(path_list: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 14.0
 */
export function AAPathListNodeFirst(path_list: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 14.0
 */
export function AAPathListNodeGetPath(path_list: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, node: number, path_capacity: number, path: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null, path_length: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 14.0
 */
export function AAPathListNodeNext(path_list: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, node: number): number;

/**
 * @since 15.0
 */
export function AARandomAccessByteStreamProcess(istream: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, ostream: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, max_offset: number, block_size: number, flags: number, n_threads: number): number;

/**
 * @since 14.0
 */
export function AASharedBufferPipeOpen(ostream: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, istream: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, buffer_capacity: number): number;

/**
 * @since 14.0
 */
export function AATempFileStreamOpen(): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 14.5
 */
export function AEAAuthDataAppendEntry(auth_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, key: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, data: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null, data_size: number): number;

/**
 * @since 14.5
 */
export function AEAAuthDataClear(auth_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 14.5
 */
export function AEAAuthDataCreate(): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 14.5
 */
export function AEAAuthDataCreateWithContext(context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 14.5
 */
export function AEAAuthDataDestroy(auth_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 14.5
 */
export function AEAAuthDataGetEncodedData(auth_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): interop.Pointer | interop.Reference<any> | null | null;

/**
 * @since 14.5
 */
export function AEAAuthDataGetEncodedSize(auth_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 14.5
 */
export function AEAAuthDataGetEntry(auth_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, i: number, key_capacity: number, key: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null, key_length: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, data_capacity: number, data: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null, data_size: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 14.5
 */
export function AEAAuthDataGetEntryCount(auth_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 14.5
 */
export function AEAAuthDataRemoveEntry(auth_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, i: number): number;

/**
 * @since 14.5
 */
export function AEAAuthDataSetEntry(auth_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, i: number, key: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, data: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null, data_size: number): number;

/**
 * @since 14.0
 */
export function AEAContextCreateWithEncryptedStream(encrypted_stream: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 14.0
 */
export function AEAContextCreateWithProfile(profile: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 16.0
 */
export function AEAContextDecryptAttributes(context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 14.0
 */
export function AEAContextDestroy(context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export const enum AEAContextFieldRepresentations {

	A_CONTEXT_FIELD_REPRESENTATION_RAW = 0,

	A_CONTEXT_FIELD_REPRESENTATION_X963 = 1,

	A_CONTEXT_FIELD_REPRESENTATION_GENERATE = 2
}

export const enum AEAContextFieldValues {

	A_CONTEXT_CIPHERSUITE_HKDF_SHA256_HMAC = 0,

	A_CONTEXT_CIPHERSUITE_HKDF_SHA256_AESCTR_HMAC = 1,

	A_CONTEXT_SIGNATURE_NONE = 0,

	A_CONTEXT_SIGNATURE_ECDSA_P256 = 1,

	A_CONTEXT_ENCRYPTION_NONE = 0,

	A_CONTEXT_ENCRYPTION_SYMMETRIC = 1,

	A_CONTEXT_ENCRYPTION_ECDHE_P256 = 2,

	A_CONTEXT_ENCRYPTION_SCRYPT = 3,

	A_CONTEXT_CHECKSUM_NONE = 0,

	A_CONTEXT_CHECKSUM_MURMURHASH64 = 1,

	A_CONTEXT_CHECKSUM_SHA256 = 2,

	A_CONTEXT_PADDING_NONE = 0,

	A_CONTEXT_PADDING_ADAPTIVE = 1,

	A_CONTEXT_PADDING_MIN_SIZE = 16
}

export const enum AEAContextFields {

	A_CONTEXT_FIELD_PROFILE = 0,

	A_CONTEXT_FIELD_PADDING_SIZE = 1,

	A_CONTEXT_FIELD_CHECKSUM_MODE = 2,

	A_CONTEXT_FIELD_COMPRESSION_ALGORITHM = 3,

	A_CONTEXT_FIELD_COMPRESSION_BLOCK_SIZE = 4,

	A_CONTEXT_FIELD_AUTH_DATA = 5,

	A_CONTEXT_FIELD_MAIN_KEY = 6,

	A_CONTEXT_FIELD_SIGNING_PUBLIC_KEY = 7,

	A_CONTEXT_FIELD_SIGNING_PRIVATE_KEY = 8,

	A_CONTEXT_FIELD_SYMMETRIC_KEY = 9,

	A_CONTEXT_FIELD_RECIPIENT_PUBLIC_KEY = 10,

	A_CONTEXT_FIELD_RECIPIENT_PRIVATE_KEY = 11,

	A_CONTEXT_FIELD_SIGNATURE_ENCRYPTION_KEY = 12,

	A_CONTEXT_FIELD_RAW_SIZE = 13,

	A_CONTEXT_FIELD_CONTAINER_SIZE = 14,

	A_CONTEXT_FIELD_BLOCKS_PER_CLUSTER = 17,

	A_CONTEXT_FIELD_ARCHIVE_IDENTIFIER = 18,

	A_CONTEXT_FIELD_PASSWORD = 19
}

/**
 * @since 15.0
 */
export function AEAContextGenerateFieldBlob(context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, field: number): number;

/**
 * @since 14.0
 */
export function AEAContextGetFieldBlob(context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, field: number, representation: number, buf_capacity: number, buf: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null, buf_size: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 14.0
 */
export function AEAContextGetFieldUInt(context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, field: number): number;

/**
 * @since 14.0
 */
export function AEAContextSetFieldBlob(context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, field: number, representation: number, buf: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null, buf_size: number): number;

/**
 * @since 14.0
 */
export function AEAContextSetFieldUInt(context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, field: number, value: number): number;

/**
 * @since 14.0
 */
export function AEADecryptionInputStreamOpen(encrypted_stream: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, flags: number, n_threads: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 14.0
 */
export function AEADecryptionRandomAccessInputStreamOpen(encrypted_stream: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, alloc_limit: number, flags: number, n_threads: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 14.5
 */
export function AEAEncryptionOutputStreamCloseAndUpdateContext(stream: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 14.0
 */
export function AEAEncryptionOutputStreamOpen(encrypted_stream: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, flags: number, n_threads: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 14.0
 */
export function AEAEncryptionOutputStreamOpenExisting(encrypted_stream: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, flags: number, n_threads: number): interop.Pointer | interop.Reference<any> | null;

export const enum AEAProfiles {

	A_PROFILE__HKDF_SHA256_HMAC__NONE__ECDSA_P256 = 0,

	A_PROFILE__HKDF_SHA256_AESCTR_HMAC__SYMMETRIC__NONE = 1,

	A_PROFILE__HKDF_SHA256_AESCTR_HMAC__SYMMETRIC__ECDSA_P256 = 2,

	A_PROFILE__HKDF_SHA256_AESCTR_HMAC__ECDHE_P256__NONE = 3,

	A_PROFILE__HKDF_SHA256_AESCTR_HMAC__ECDHE_P256__ECDSA_P256 = 4,

	A_PROFILE__HKDF_SHA256_AESCTR_HMAC__SCRYPT__NONE = 5
}

/**
 * @since 14.0
 */
export function AEAStreamSign(encrypted_stream: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/AppleArchive": typeof import("ns:native/ios/AppleArchive");
	}
}

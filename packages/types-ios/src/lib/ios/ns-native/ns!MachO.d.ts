/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
/// <reference path="./ns!_DarwinFoundation3.d.ts" />
declare module "ns:native/ios/MachO" {
import type * as interop from "ns:interop";
import { NXByteOrder } from "ns:native/ios/Darwin";
export * from "ns:native/ios/Darwin";
export * from "ns:native/ios/_DarwinFoundation2";
export * from "ns:native/ios/_DarwinFoundation3";
export { getopt } from "ns:native/ios/Darwin";
export { mknod } from "ns:native/ios/Darwin";
export { optarg } from "ns:native/ios/Darwin";
export { opterr } from "ns:native/ios/Darwin";
export { optind } from "ns:native/ios/Darwin";
export { optopt } from "ns:native/ios/Darwin";
export { optreset } from "ns:native/ios/Darwin";
export { swab } from "ns:native/ios/_DarwinFoundation2";
export { timezone } from "ns:native/ios/Darwin";

export const enum DYLD_BOOL {

	FALSE = 0,

	TRUE = 1
}

export const DYLD_CHAINED_IMPORT: number;

export const DYLD_CHAINED_IMPORT_ADDEND: number;

export const DYLD_CHAINED_IMPORT_ADDEND64: number;

export const DYLD_CHAINED_PTR_32: number;

export const DYLD_CHAINED_PTR_32_CACHE: number;

export const DYLD_CHAINED_PTR_32_FIRMWARE: number;

export const DYLD_CHAINED_PTR_64: number;

export const DYLD_CHAINED_PTR_64_KERNEL_CACHE: number;

export const DYLD_CHAINED_PTR_64_OFFSET: number;

export const DYLD_CHAINED_PTR_ARM64E: number;

export const DYLD_CHAINED_PTR_ARM64E_FIRMWARE: number;

export const DYLD_CHAINED_PTR_ARM64E_KERNEL: number;

export const DYLD_CHAINED_PTR_ARM64E_OFFSET: number;

export const DYLD_CHAINED_PTR_ARM64E_SEGMENTED: number;

export const DYLD_CHAINED_PTR_ARM64E_SHARED_CACHE: number;

export const DYLD_CHAINED_PTR_ARM64E_SHARED_CACHE_V3: number;

export const DYLD_CHAINED_PTR_ARM64E_USERLAND: number;

export const DYLD_CHAINED_PTR_ARM64E_USERLAND24: number;

export const DYLD_CHAINED_PTR_SHARED_CACHE_V2: number;

export const DYLD_CHAINED_PTR_START_LAST: number;

export const DYLD_CHAINED_PTR_START_MULTI: number;

export const DYLD_CHAINED_PTR_START_NONE: number;

export const DYLD_CHAINED_PTR_X86_64_KERNEL_CACHE: number;

export const DYLD_CHAINED_STARTS_USE_FILE_OFFSET: number;

export const DYLD_CHAINED_STARTS_USE_VM_OFFSET: number;

export const enum NSLinkEditErrors {

	FileAccessError = 0,

	FileFormatError = 1,

	MachResourceError = 2,

	UnixResourceError = 3,

	OtherError = 4,

	WarningError = 5,

	MultiplyDefinedError = 6,

	UndefinedError = 7
}

export const enum NSObjectFileImageReturnCode {

	Failure = 0,

	Success = 1,

	InappropriateFile = 2,

	Arch = 3,

	Format = 4,

	Access = 5
}

export const enum NSOtherErrorNumbers {

	Relocation = 0,

	LazyBind = 1,

	IndrLoop = 2,

	LazyInit = 3,

	InvalidArgs = 4
}

/**
 * @since 2.0
 */
export function NSVersionOfLinkTimeLibrary(libraryName: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function NSVersionOfRunTimeLibrary(libraryName: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export interface NXArchInfo {
	name: interop.Pointer | interop.Reference<any> | null;
	cputype: number;
	cpusubtype: number;
	byteorder: NXByteOrder;
	description: interop.Pointer | interop.Reference<any> | null;
}
export var NXArchInfo: interop.StructType<NXArchInfo>;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function NXCombineCpuSubtypes(cputype: number, cpusubtype1: number, cpusubtype2: number): number;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function NXFindBestFatArch(cputype: number, cpusubtype: number, fat_archs: interop.Pointer | interop.Reference<fat_arch> | ArrayBufferLike | ArrayBufferView | null, nfat_archs: number): interop.Pointer | interop.Reference<fat_arch> | null;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function NXFindBestFatArch_64(cputype: number, cpusubtype: number, fat_archs64: interop.Pointer | interop.Reference<fat_arch_64> | ArrayBufferLike | ArrayBufferView | null, nfat_archs: number): interop.Pointer | interop.Reference<fat_arch_64> | null;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function NXFreeArchInfo(x: interop.Pointer | interop.Reference<NXArchInfo> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function NXGetAllArchInfos(): interop.Pointer | interop.Reference<NXArchInfo> | null;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function NXGetArchInfoFromCpuType(cputype: number, cpusubtype: number): interop.Pointer | interop.Reference<NXArchInfo> | null;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function NXGetArchInfoFromName(name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<NXArchInfo> | null;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function NXGetLocalArchInfo(): interop.Pointer | interop.Reference<NXArchInfo> | null;

export const UNWIND_ARM64_DWARF_SECTION_OFFSET: number;

export const UNWIND_ARM64_FRAMELESS_STACK_SIZE_MASK: number;

export const UNWIND_ARM64_FRAME_D10_D11_PAIR: number;

export const UNWIND_ARM64_FRAME_D12_D13_PAIR: number;

export const UNWIND_ARM64_FRAME_D14_D15_PAIR: number;

export const UNWIND_ARM64_FRAME_D8_D9_PAIR: number;

export const UNWIND_ARM64_FRAME_X19_X20_PAIR: number;

export const UNWIND_ARM64_FRAME_X21_X22_PAIR: number;

export const UNWIND_ARM64_FRAME_X23_X24_PAIR: number;

export const UNWIND_ARM64_FRAME_X25_X26_PAIR: number;

export const UNWIND_ARM64_FRAME_X27_X28_PAIR: number;

export const UNWIND_ARM64_MODE_DWARF: number;

export const UNWIND_ARM64_MODE_FRAME: number;

export const UNWIND_ARM64_MODE_FRAMELESS: number;

export const UNWIND_ARM64_MODE_FRAME_PAUTH_LR: number;

export const UNWIND_ARM64_MODE_MASK: number;

export const UNWIND_ARM64_PAUTH_LR_OFFSET_MASK: number;

export const UNWIND_ARM64_PAUTH_LR_OFFSET_SHIFT: number;

export const UNWIND_ARM_DWARF_SECTION_OFFSET: number;

export const UNWIND_ARM_FRAME_D_REG_COUNT_MASK: number;

export const UNWIND_ARM_FRAME_FIRST_PUSH_R4: number;

export const UNWIND_ARM_FRAME_FIRST_PUSH_R5: number;

export const UNWIND_ARM_FRAME_FIRST_PUSH_R6: number;

export const UNWIND_ARM_FRAME_SECOND_PUSH_R10: number;

export const UNWIND_ARM_FRAME_SECOND_PUSH_R11: number;

export const UNWIND_ARM_FRAME_SECOND_PUSH_R12: number;

export const UNWIND_ARM_FRAME_SECOND_PUSH_R8: number;

export const UNWIND_ARM_FRAME_SECOND_PUSH_R9: number;

export const UNWIND_ARM_FRAME_STACK_ADJUST_MASK: number;

export const UNWIND_ARM_MODE_DWARF: number;

export const UNWIND_ARM_MODE_FRAME: number;

export const UNWIND_ARM_MODE_FRAME_D: number;

export const UNWIND_ARM_MODE_MASK: number;

export const UNWIND_HAS_LSDA: number;

export const UNWIND_IS_NOT_FUNCTION_START: number;

export const UNWIND_PERSONALITY_MASK: number;

export const UNWIND_X86_64_DWARF_SECTION_OFFSET: number;

export const UNWIND_X86_64_FRAMELESS_STACK_ADJUST: number;

export const UNWIND_X86_64_FRAMELESS_STACK_REG_COUNT: number;

export const UNWIND_X86_64_FRAMELESS_STACK_REG_PERMUTATION: number;

export const UNWIND_X86_64_FRAMELESS_STACK_SIZE: number;

export const UNWIND_X86_64_MODE_DWARF: number;

export const UNWIND_X86_64_MODE_MASK: number;

export const UNWIND_X86_64_MODE_RBP_FRAME: number;

export const UNWIND_X86_64_MODE_STACK_IMMD: number;

export const UNWIND_X86_64_MODE_STACK_IND: number;

export const UNWIND_X86_64_RBP_FRAME_OFFSET: number;

export const UNWIND_X86_64_RBP_FRAME_REGISTERS: number;

export const UNWIND_X86_64_REG_NONE: number;

export const UNWIND_X86_64_REG_R12: number;

export const UNWIND_X86_64_REG_R13: number;

export const UNWIND_X86_64_REG_R14: number;

export const UNWIND_X86_64_REG_R15: number;

export const UNWIND_X86_64_REG_RBP: number;

export const UNWIND_X86_64_REG_RBX: number;

export const UNWIND_X86_DWARF_SECTION_OFFSET: number;

export const UNWIND_X86_EBP_FRAME_OFFSET: number;

export const UNWIND_X86_EBP_FRAME_REGISTERS: number;

export const UNWIND_X86_FRAMELESS_STACK_ADJUST: number;

export const UNWIND_X86_FRAMELESS_STACK_REG_COUNT: number;

export const UNWIND_X86_FRAMELESS_STACK_REG_PERMUTATION: number;

export const UNWIND_X86_FRAMELESS_STACK_SIZE: number;

export const UNWIND_X86_MODE_DWARF: number;

export const UNWIND_X86_MODE_EBP_FRAME: number;

export const UNWIND_X86_MODE_MASK: number;

export const UNWIND_X86_MODE_STACK_IMMD: number;

export const UNWIND_X86_MODE_STACK_IND: number;

export const UNWIND_X86_REG_EBP: number;

export const UNWIND_X86_REG_EBX: number;

export const UNWIND_X86_REG_ECX: number;

export const UNWIND_X86_REG_EDI: number;

export const UNWIND_X86_REG_EDX: number;

export const UNWIND_X86_REG_ESI: number;

export const UNWIND_X86_REG_NONE: number;

/**
 * @since 2.0
 */
export function _NSGetExecutablePath(buf: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, bufsize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 16.0
 */
export function _dyld_get_dlopen_image_header(handle: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<mach_header> | null;

/**
 * @since 2.0
 */
export function _dyld_get_image_header(image_index: number): interop.Pointer | interop.Reference<mach_header> | null;

/**
 * @since 2.0
 */
export function _dyld_get_image_name(image_index: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 2.0
 */
export function _dyld_get_image_vmaddr_slide(image_index: number): number;

/**
 * @since 2.0
 */
export function _dyld_image_count(): number;

/**
 * @since 2.0
 */
export function _dyld_register_func_for_add_image(func: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<mach_header> | null, p2: number) => void>): void;

/**
 * @since 2.0
 */
export function _dyld_register_func_for_remove_image(func: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<mach_header> | null, p2: number) => void>): void;

/**
 * @since 14.0
 */
export function _dyld_shared_cache_contains_path(path: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): boolean;

export var _mh_bundle_header: mach_header_64;

export var _mh_dylib_header: mach_header_64;

export var _mh_dylinker_header: mach_header_64;

export var _mh_execute_header: mach_header_64;

/**
 * @since 8.0
 */
export function _tlv_atexit(termFunc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>, objAddr: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 8.0
 */
export function _tlv_bootstrap(): void;

export interface build_tool_version {
	tool: number;
	version: number;
}
export var build_tool_version: interop.StructType<build_tool_version>;

export interface build_version_command {
	cmd: number;
	cmdsize: number;
	platform: number;
	minos: number;
	sdk: number;
	ntools: number;
}
export var build_version_command: interop.StructType<build_version_command>;

export interface data_in_code_entry {
	offset: number;
	length: number;
	kind: number;
}
export var data_in_code_entry: interop.StructType<data_in_code_entry>;

export interface dyld_all_image_infos {
	version: number;
	infoArrayCount: number;
	infoArray: interop.Pointer | interop.Reference<dyld_image_info> | null;
	notification: interop.FunctionReference<(p1: dyld_image_mode, p2: number, p3: interop.Reference<dyld_image_info>) => void>;
	processDetachedFromSharedRegion: boolean;
	libSystemInitialized: boolean;
	dyldImageLoadAddress: interop.Pointer | interop.Reference<mach_header> | null;
	jitInfo: interop.Pointer | interop.Reference<any> | null;
	dyldVersion: interop.Pointer | interop.Reference<any> | null;
	errorMessage: interop.Pointer | interop.Reference<any> | null;
	terminationFlags: number;
	coreSymbolicationShmPage: interop.Pointer | interop.Reference<any> | null;
	systemOrderFlag: number;
	uuidArrayCount: number;
	uuidArray: interop.Pointer | interop.Reference<dyld_uuid_info> | null;
	dyldAllImageInfosAddress: interop.Pointer | interop.Reference<dyld_all_image_infos> | null;
	initialImageCount: number;
	errorKind: number;
	errorClientOfDylibPath: interop.Pointer | interop.Reference<any> | null;
	errorTargetDylibPath: interop.Pointer | interop.Reference<any> | null;
	errorSymbol: interop.Pointer | interop.Reference<any> | null;
	sharedCacheSlide: number;
	sharedCacheUUID: interop.Reference<number>;
	sharedCacheBaseAddress: number;
	infoArrayChangeTimestamp: number;
	dyldPath: interop.Pointer | interop.Reference<any> | null;
	notifyPorts: interop.Reference<number>;
	reserved: interop.Reference<number>;
	sharedCacheFSID: number;
	sharedCacheFSObjID: number;
	compact_dyld_image_info_addr: number;
	compact_dyld_image_info_size: number;
	platform: number;
	aotInfoCount: number;
	aotInfoArray: interop.Pointer | interop.Reference<dyld_aot_image_info> | null;
	aotInfoArrayChangeTimestamp: number;
	aotSharedCacheBaseAddress: number;
	aotSharedCacheUUID: interop.Reference<number>;
}
export var dyld_all_image_infos: interop.StructType<dyld_all_image_infos>;

export interface dyld_aot_image_info {
	x86LoadAddress: interop.Pointer | interop.Reference<mach_header> | null;
	aotLoadAddress: interop.Pointer | interop.Reference<mach_header> | null;
	aotImageSize: number;
	aotImageKey: interop.Reference<number>;
}
export var dyld_aot_image_info: interop.StructType<dyld_aot_image_info>;

export interface dyld_aot_shared_cache_info {
	cacheBaseAddress: number;
	cacheUUID: interop.Reference<number>;
}
export var dyld_aot_shared_cache_info: interop.StructType<dyld_aot_shared_cache_info>;

export interface dyld_chained_fixups_header {
	fixups_version: number;
	starts_offset: number;
	imports_offset: number;
	symbols_offset: number;
	imports_count: number;
	imports_format: number;
	symbols_format: number;
}
export var dyld_chained_fixups_header: interop.StructType<dyld_chained_fixups_header>;

export interface dyld_chained_import {
	lib_ordinal: number;
	weak_import: number;
	name_offset: number;
}
export var dyld_chained_import: interop.StructType<dyld_chained_import>;

export interface dyld_chained_import_addend {
	lib_ordinal: number;
	weak_import: number;
	name_offset: number;
	addend: number;
}
export var dyld_chained_import_addend: interop.StructType<dyld_chained_import_addend>;

export interface dyld_chained_import_addend64 {
	lib_ordinal: number;
	weak_import: number;
	reserved: number;
	name_offset: number;
	addend: number;
}
export var dyld_chained_import_addend64: interop.StructType<dyld_chained_import_addend64>;

export interface dyld_chained_ptr_32_bind {
	ordinal: number;
	addend: number;
	next: number;
	bind: number;
}
export var dyld_chained_ptr_32_bind: interop.StructType<dyld_chained_ptr_32_bind>;

export interface dyld_chained_ptr_32_cache_rebase {
	target: number;
	next: number;
}
export var dyld_chained_ptr_32_cache_rebase: interop.StructType<dyld_chained_ptr_32_cache_rebase>;

export interface dyld_chained_ptr_32_firmware_rebase {
	target: number;
	next: number;
}
export var dyld_chained_ptr_32_firmware_rebase: interop.StructType<dyld_chained_ptr_32_firmware_rebase>;

export interface dyld_chained_ptr_32_rebase {
	target: number;
	next: number;
	bind: number;
}
export var dyld_chained_ptr_32_rebase: interop.StructType<dyld_chained_ptr_32_rebase>;

export interface dyld_chained_ptr_64_bind {
	ordinal: number;
	addend: number;
	reserved: number;
	next: number;
	bind: number;
}
export var dyld_chained_ptr_64_bind: interop.StructType<dyld_chained_ptr_64_bind>;

export interface dyld_chained_ptr_64_kernel_cache_rebase {
	target: number;
	cacheLevel: number;
	diversity: number;
	addrDiv: number;
	key: number;
	next: number;
	isAuth: number;
}
export var dyld_chained_ptr_64_kernel_cache_rebase: interop.StructType<dyld_chained_ptr_64_kernel_cache_rebase>;

export interface dyld_chained_ptr_64_rebase {
	target: number;
	high8: number;
	reserved: number;
	next: number;
	bind: number;
}
export var dyld_chained_ptr_64_rebase: interop.StructType<dyld_chained_ptr_64_rebase>;

export interface dyld_chained_ptr_arm64e_auth_bind {
	ordinal: number;
	zero: number;
	diversity: number;
	addrDiv: number;
	key: number;
	next: number;
	bind: number;
	auth: number;
}
export var dyld_chained_ptr_arm64e_auth_bind: interop.StructType<dyld_chained_ptr_arm64e_auth_bind>;

export interface dyld_chained_ptr_arm64e_auth_bind24 {
	ordinal: number;
	zero: number;
	diversity: number;
	addrDiv: number;
	key: number;
	next: number;
	bind: number;
	auth: number;
}
export var dyld_chained_ptr_arm64e_auth_bind24: interop.StructType<dyld_chained_ptr_arm64e_auth_bind24>;

export interface dyld_chained_ptr_arm64e_auth_rebase {
	target: number;
	diversity: number;
	addrDiv: number;
	key: number;
	next: number;
	bind: number;
	auth: number;
}
export var dyld_chained_ptr_arm64e_auth_rebase: interop.StructType<dyld_chained_ptr_arm64e_auth_rebase>;

export interface dyld_chained_ptr_arm64e_auth_segmented_rebase {
	targetSegOffset: number;
	targetSegIndex: number;
	diversity: number;
	addrDiv: number;
	key: number;
	next: number;
	auth: number;
}
export var dyld_chained_ptr_arm64e_auth_segmented_rebase: interop.StructType<dyld_chained_ptr_arm64e_auth_segmented_rebase>;

export interface dyld_chained_ptr_arm64e_bind {
	ordinal: number;
	zero: number;
	addend: number;
	next: number;
	bind: number;
	auth: number;
}
export var dyld_chained_ptr_arm64e_bind: interop.StructType<dyld_chained_ptr_arm64e_bind>;

export interface dyld_chained_ptr_arm64e_bind24 {
	ordinal: number;
	zero: number;
	addend: number;
	next: number;
	bind: number;
	auth: number;
}
export var dyld_chained_ptr_arm64e_bind24: interop.StructType<dyld_chained_ptr_arm64e_bind24>;

export interface dyld_chained_ptr_arm64e_rebase {
	target: number;
	high8: number;
	next: number;
	bind: number;
	auth: number;
}
export var dyld_chained_ptr_arm64e_rebase: interop.StructType<dyld_chained_ptr_arm64e_rebase>;

export interface dyld_chained_ptr_arm64e_segmented_rebase {
	targetSegOffset: number;
	targetSegIndex: number;
	padding: number;
	next: number;
	auth: number;
}
export var dyld_chained_ptr_arm64e_segmented_rebase: interop.StructType<dyld_chained_ptr_arm64e_segmented_rebase>;

export interface dyld_chained_ptr_arm64e_shared_cache_auth_rebase {
	runtimeOffset: number;
	diversity: number;
	addrDiv: number;
	keyIsData: number;
	next: number;
	auth: number;
}
export var dyld_chained_ptr_arm64e_shared_cache_auth_rebase: interop.StructType<dyld_chained_ptr_arm64e_shared_cache_auth_rebase>;

export interface dyld_chained_ptr_arm64e_shared_cache_rebase {
	runtimeOffset: number;
	high8: number;
	unused: number;
	next: number;
	auth: number;
}
export var dyld_chained_ptr_arm64e_shared_cache_rebase: interop.StructType<dyld_chained_ptr_arm64e_shared_cache_rebase>;

export interface dyld_chained_ptr_arm64e_shared_cache_v3_auth_rebase {
	offsetFromSharedCacheBase: number;
	diversity: number;
	addrDiv: number;
	key: number;
	next: number;
	unused: number;
	auth: number;
}
export var dyld_chained_ptr_arm64e_shared_cache_v3_auth_rebase: interop.StructType<dyld_chained_ptr_arm64e_shared_cache_v3_auth_rebase>;

export interface dyld_chained_ptr_arm64e_shared_cache_v3_rebase {
	pointerValue: number;
	next: number;
	unused: number;
}
export var dyld_chained_ptr_arm64e_shared_cache_v3_rebase: interop.StructType<dyld_chained_ptr_arm64e_shared_cache_v3_rebase>;

export interface dyld_chained_ptr_shared_cache_v2_rebase {
	runtimeOffset: number;
	next: number;
	high8: number;
}
export var dyld_chained_ptr_shared_cache_v2_rebase: interop.StructType<dyld_chained_ptr_shared_cache_v2_rebase>;

export interface dyld_chained_starts_in_image {
	seg_count: number;
	seg_info_offset: interop.Reference<number>;
}
export var dyld_chained_starts_in_image: interop.StructType<dyld_chained_starts_in_image>;

export interface dyld_chained_starts_in_segment {
	size: number;
	page_size: number;
	pointer_format: number;
	segment_offset: number;
	max_valid_pointer: number;
	page_count: number;
	page_start: interop.Reference<number>;
}
export var dyld_chained_starts_in_segment: interop.StructType<dyld_chained_starts_in_segment>;

export interface dyld_chained_starts_offsets {
	pointer_format: number;
	starts_count: number;
	chain_starts: interop.Reference<number>;
}
export var dyld_chained_starts_offsets: interop.StructType<dyld_chained_starts_offsets>;

export const dyld_error_kind_dylib_missing: number;

export const dyld_error_kind_dylib_version: number;

export const dyld_error_kind_dylib_wrong_arch: number;

export const dyld_error_kind_none: number;

export const dyld_error_kind_symbol_missing: number;

export interface dyld_image_info {
	imageLoadAddress: interop.Pointer | interop.Reference<mach_header> | null;
	imageFilePath: interop.Pointer | interop.Reference<any> | null;
	imageFileModDate: number;
}
export var dyld_image_info: interop.StructType<dyld_image_info>;

export const enum dyld_image_mode {

	dyld_image_adding = 0,

	dyld_image_removing = 1,

	dyld_image_info_change = 2,

	dyld_image_dyld_moved = 3
}

export interface dyld_info_command {
	cmd: number;
	cmdsize: number;
	rebase_off: number;
	rebase_size: number;
	bind_off: number;
	bind_size: number;
	weak_bind_off: number;
	weak_bind_size: number;
	lazy_bind_off: number;
	lazy_bind_size: number;
	export_off: number;
	export_size: number;
}
export var dyld_info_command: interop.StructType<dyld_info_command>;

export var dyld_shared_cache_ranges: dyld_shared_cache_rangesStruct;

export interface dyld_shared_cache_rangesStruct {
	sharedRegionsCount: number;
	ranges: interop.Reference<{ start: number; length: number; }>;
}
export var dyld_shared_cache_rangesStruct: interop.StructType<dyld_shared_cache_rangesStruct>;

export interface dyld_uuid_info {
	imageLoadAddress: interop.Pointer | interop.Reference<mach_header> | null;
	imageUUID: interop.Reference<number>;
}
export var dyld_uuid_info: interop.StructType<dyld_uuid_info>;

export interface dylib_module {
	module_name: number;
	iextdefsym: number;
	nextdefsym: number;
	irefsym: number;
	nrefsym: number;
	ilocalsym: number;
	nlocalsym: number;
	iextrel: number;
	nextrel: number;
	iinit_iterm: number;
	ninit_nterm: number;
	objc_module_info_addr: number;
	objc_module_info_size: number;
}
export var dylib_module: interop.StructType<dylib_module>;

export interface dylib_module_64 {
	module_name: number;
	iextdefsym: number;
	nextdefsym: number;
	irefsym: number;
	nrefsym: number;
	ilocalsym: number;
	nlocalsym: number;
	iextrel: number;
	nextrel: number;
	iinit_iterm: number;
	ninit_nterm: number;
	objc_module_info_size: number;
	objc_module_info_addr: number;
}
export var dylib_module_64: interop.StructType<dylib_module_64>;

export interface dylib_reference {
	isym: number;
	flags: number;
}
export var dylib_reference: interop.StructType<dylib_reference>;

export interface dylib_table_of_contents {
	symbol_index: number;
	module_index: number;
}
export var dylib_table_of_contents: interop.StructType<dylib_table_of_contents>;

export interface dylib_use_command {
	cmd: number;
	cmdsize: number;
	nameoff: number;
	marker: number;
	current_version: number;
	compat_version: number;
	flags: number;
}
export var dylib_use_command: interop.StructType<dylib_use_command>;

export interface dysymtab_command {
	cmd: number;
	cmdsize: number;
	ilocalsym: number;
	nlocalsym: number;
	iextdefsym: number;
	nextdefsym: number;
	iundefsym: number;
	nundefsym: number;
	tocoff: number;
	ntoc: number;
	modtaboff: number;
	nmodtab: number;
	extrefsymoff: number;
	nextrefsyms: number;
	indirectsymoff: number;
	nindirectsyms: number;
	extreloff: number;
	nextrel: number;
	locreloff: number;
	nlocrel: number;
}
export var dysymtab_command: interop.StructType<dysymtab_command>;

export interface encryption_info_command {
	cmd: number;
	cmdsize: number;
	cryptoff: number;
	cryptsize: number;
	cryptid: number;
}
export var encryption_info_command: interop.StructType<encryption_info_command>;

export interface encryption_info_command_64 {
	cmd: number;
	cmdsize: number;
	cryptoff: number;
	cryptsize: number;
	cryptid: number;
	pad: number;
}
export var encryption_info_command_64: interop.StructType<encryption_info_command_64>;

export interface entry_point_command {
	cmd: number;
	cmdsize: number;
	entryoff: number;
	stacksize: number;
}
export var entry_point_command: interop.StructType<entry_point_command>;

export interface fat_arch {
	cputype: number;
	cpusubtype: number;
	offset: number;
	size: number;
	align: number;
}
export var fat_arch: interop.StructType<fat_arch>;

export interface fat_arch_64 {
	cputype: number;
	cpusubtype: number;
	offset: number;
	size: number;
	align: number;
	reserved: number;
}
export var fat_arch_64: interop.StructType<fat_arch_64>;

export interface fat_header {
	magic: number;
	nfat_arch: number;
}
export var fat_header: interop.StructType<fat_header>;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function get_edata(): number;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function get_end(): number;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function get_etext(): number;

export function getsectbyname(segname: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, sectname: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<section_64> | null;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function getsectbynamefromheader(mhp: interop.Pointer | interop.Reference<mach_header> | ArrayBufferLike | ArrayBufferView | null, segname: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, sectname: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<section> | null;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function getsectbynamefromheader_64(mhp: interop.Pointer | interop.Reference<mach_header_64> | ArrayBufferLike | ArrayBufferView | null, segname: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, sectname: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<section_64> | null;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function getsectbynamefromheaderwithswap(mhp: interop.Pointer | interop.Reference<mach_header> | ArrayBufferLike | ArrayBufferView | null, segname: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, sectname: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, fSwap: number): interop.Pointer | interop.Reference<section> | null;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function getsectbynamefromheaderwithswap_64(mhp: interop.Pointer | interop.Reference<mach_header_64> | ArrayBufferLike | ArrayBufferView | null, segname: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, sectname: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, fSwap: number): interop.Pointer | interop.Reference<section> | null;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function getsectdata(segname: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, sectname: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function getsectdatafromFramework(FrameworkName: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, segname: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, sectname: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function getsectdatafromheader(mhp: interop.Pointer | interop.Reference<mach_header> | ArrayBufferLike | ArrayBufferView | null, segname: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, sectname: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function getsectdatafromheader_64(mhp: interop.Pointer | interop.Reference<mach_header_64> | ArrayBufferLike | ArrayBufferView | null, segname: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, sectname: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function getsectiondata(mhp: interop.Pointer | interop.Reference<mach_header_64> | ArrayBufferLike | ArrayBufferView | null, segname: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, sectname: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function getsegbyname(segname: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<segment_command_64> | null;

export function getsegmentdata(mhp: interop.Pointer | interop.Reference<mach_header_64> | ArrayBufferLike | ArrayBufferView | null, segname: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export interface ident_command {
	cmd: number;
	cmdsize: number;
}
export var ident_command: interop.StructType<ident_command>;

export interface linkedit_data_command {
	cmd: number;
	cmdsize: number;
	dataoff: number;
	datasize: number;
}
export var linkedit_data_command: interop.StructType<linkedit_data_command>;

export interface linker_option_command {
	cmd: number;
	cmdsize: number;
	count: number;
}
export var linker_option_command: interop.StructType<linker_option_command>;

export interface load_command {
	cmd: number;
	cmdsize: number;
}
export var load_command: interop.StructType<load_command>;

export interface mach_header {
	magic: number;
	cputype: number;
	cpusubtype: number;
	filetype: number;
	ncmds: number;
	sizeofcmds: number;
	flags: number;
}
export var mach_header: interop.StructType<mach_header>;

export interface mach_header_64 {
	magic: number;
	cputype: number;
	cpusubtype: number;
	filetype: number;
	ncmds: number;
	sizeofcmds: number;
	flags: number;
	reserved: number;
}
export var mach_header_64: interop.StructType<mach_header_64>;

/**
 * @since 16.0
 */
export function macho_arch_name_for_cpu_type(type: number, subtype: number): interop.Pointer | interop.Reference<any> | null | null;

/**
 * @since 16.0
 */
export function macho_arch_name_for_mach_header(mh: interop.Pointer | interop.Reference<mach_header> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null | null;

/**
 * @since 16.0
 */
export function macho_best_slice(path: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, bestSlice: (p1: interop.Pointer | interop.Reference<mach_header> | null, p2: number, p3: number) => void | null): number;

/**
 * @since 16.0
 */
export function macho_best_slice_in_fd(fd: number, bestSlice: (p1: interop.Pointer | interop.Reference<mach_header> | null, p2: number, p3: number) => void | null): number;

/**
 * @since 16.0
 */
export function macho_cpu_type_for_arch_name(archName: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, type: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, subtype: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): boolean;

/**
 * @since 16.0
 */
export function macho_for_each_slice(path: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callback: (p1: interop.Pointer | interop.Reference<mach_header> | null, p2: number, p3: number, p4: interop.Pointer | interop.Reference<boolean> | null) => void | null): number;

/**
 * @since 16.0
 */
export function macho_for_each_slice_in_fd(fd: number, callback: (p1: interop.Pointer | interop.Reference<mach_header> | null, p2: number, p3: number, p4: interop.Pointer | interop.Reference<boolean> | null) => void | null): number;

export interface note_command {
	cmd: number;
	cmdsize: number;
	data_owner: interop.Reference<number>;
	offset: number;
	size: number;
}
export var note_command: interop.StructType<note_command>;

export interface prebind_cksum_command {
	cmd: number;
	cmdsize: number;
	cksum: number;
}
export var prebind_cksum_command: interop.StructType<prebind_cksum_command>;

export const enum reloc_type_arm {

	ARM_RELOC_VANILLA = 0,

	ARM_RELOC_PAIR = 1,

	ARM_RELOC_SECTDIFF = 2,

	ARM_RELOC_LOCAL_SECTDIFF = 3,

	ARM_RELOC_PB_LA_PTR = 4,

	ARM_RELOC_BR24 = 5,

	ARM_THUMB_RELOC_BR22 = 6,

	ARM_THUMB_32BIT_BRANCH = 7,

	ARM_RELOC_HALF = 8,

	ARM_RELOC_HALF_SECTDIFF = 9
}

export const enum reloc_type_arm64 {

	ARM64_RELOC_UNSIGNED = 0,

	ARM64_RELOC_SUBTRACTOR = 1,

	ARM64_RELOC_BRANCH26 = 2,

	ARM64_RELOC_PAGE21 = 3,

	ARM64_RELOC_PAGEOFF12 = 4,

	ARM64_RELOC_GOT_LOAD_PAGE21 = 5,

	ARM64_RELOC_GOT_LOAD_PAGEOFF12 = 6,

	ARM64_RELOC_POINTER_TO_GOT = 7,

	ARM64_RELOC_TLVP_LOAD_PAGE21 = 8,

	ARM64_RELOC_TLVP_LOAD_PAGEOFF12 = 9,

	ARM64_RELOC_ADDEND = 10,

	ARM64_RELOC_AUTHENTICATED_POINTER = 11
}

export const enum reloc_type_generic {

	GENERIC_RELOC_VANILLA = 0,

	GENERIC_RELOC_PAIR = 1,

	GENERIC_RELOC_SECTDIFF = 2,

	GENERIC_RELOC_PB_LA_PTR = 3,

	GENERIC_RELOC_LOCAL_SECTDIFF = 4,

	GENERIC_RELOC_TLV = 5
}

export const enum reloc_type_x86_64 {

	X86_64_RELOC_UNSIGNED = 0,

	X86_64_RELOC_SIGNED = 1,

	X86_64_RELOC_BRANCH = 2,

	X86_64_RELOC_GOT_LOAD = 3,

	X86_64_RELOC_GOT = 4,

	X86_64_RELOC_SUBTRACTOR = 5,

	X86_64_RELOC_SIGNED_1 = 6,

	X86_64_RELOC_SIGNED_2 = 7,

	X86_64_RELOC_SIGNED_4 = 8,

	X86_64_RELOC_TLV = 9
}

export interface relocation_info {
	r_address: number;
	r_symbolnum: number;
	r_pcrel: number;
	r_length: number;
	r_extern: number;
	r_type: number;
}
export var relocation_info: interop.StructType<relocation_info>;

export interface routines_command {
	cmd: number;
	cmdsize: number;
	init_address: number;
	init_module: number;
	reserved1: number;
	reserved2: number;
	reserved3: number;
	reserved4: number;
	reserved5: number;
	reserved6: number;
}
export var routines_command: interop.StructType<routines_command>;

export interface routines_command_64 {
	cmd: number;
	cmdsize: number;
	init_address: number;
	init_module: number;
	reserved1: number;
	reserved2: number;
	reserved3: number;
	reserved4: number;
	reserved5: number;
	reserved6: number;
}
export var routines_command_64: interop.StructType<routines_command_64>;

export interface scattered_relocation_info {
	r_address: number;
	r_type: number;
	r_length: number;
	r_pcrel: number;
	r_scattered: number;
	r_value: number;
}
export var scattered_relocation_info: interop.StructType<scattered_relocation_info>;

export interface section {
	sectname: interop.Reference<number>;
	segname: interop.Reference<number>;
	addr: number;
	size: number;
	offset: number;
	align: number;
	reloff: number;
	nreloc: number;
	flags: number;
	reserved1: number;
	reserved2: number;
}
export var section: interop.StructType<section>;

export interface section_64 {
	sectname: interop.Reference<number>;
	segname: interop.Reference<number>;
	addr: number;
	size: number;
	offset: number;
	align: number;
	reloff: number;
	nreloc: number;
	flags: number;
	reserved1: number;
	reserved2: number;
	reserved3: number;
}
export var section_64: interop.StructType<section_64>;

export interface segment_command {
	cmd: number;
	cmdsize: number;
	segname: interop.Reference<number>;
	vmaddr: number;
	vmsize: number;
	fileoff: number;
	filesize: number;
	maxprot: number;
	initprot: number;
	nsects: number;
	flags: number;
}
export var segment_command: interop.StructType<segment_command>;

export interface segment_command_64 {
	cmd: number;
	cmdsize: number;
	segname: interop.Reference<number>;
	vmaddr: number;
	vmsize: number;
	fileoff: number;
	filesize: number;
	maxprot: number;
	initprot: number;
	nsects: number;
	flags: number;
}
export var segment_command_64: interop.StructType<segment_command_64>;

export interface source_version_command {
	cmd: number;
	cmdsize: number;
	version: number;
}
export var source_version_command: interop.StructType<source_version_command>;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function swap_build_tool_version(bt: interop.Pointer | interop.Reference<build_tool_version> | ArrayBufferLike | ArrayBufferView | null, ntools: number, target_byte_sex: NXByteOrder): void;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function swap_build_version_command(bv: interop.Pointer | interop.Reference<build_version_command> | ArrayBufferLike | ArrayBufferView | null, target_byte_sex: NXByteOrder): void;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function swap_dyld_info_command(ed: interop.Pointer | interop.Reference<dyld_info_command> | ArrayBufferLike | ArrayBufferView | null, target_byte_sex: NXByteOrder): void;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function swap_dylib_module(mods: interop.Pointer | interop.Reference<dylib_module> | ArrayBufferLike | ArrayBufferView | null, nmods: number, target_byte_sex: NXByteOrder): void;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function swap_dylib_module_64(mods: interop.Pointer | interop.Reference<dylib_module_64> | ArrayBufferLike | ArrayBufferView | null, nmods: number, target_byte_sex: NXByteOrder): void;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function swap_dylib_reference(refs: interop.Pointer | interop.Reference<dylib_reference> | ArrayBufferLike | ArrayBufferView | null, nrefs: number, target_byte_sex: NXByteOrder): void;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function swap_dylib_table_of_contents(tocs: interop.Pointer | interop.Reference<dylib_table_of_contents> | ArrayBufferLike | ArrayBufferView | null, ntocs: number, target_byte_sex: NXByteOrder): void;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function swap_dysymtab_command(dyst: interop.Pointer | interop.Reference<dysymtab_command> | ArrayBufferLike | ArrayBufferView | null, target_byte_sex: NXByteOrder): void;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function swap_encryption_command(ec: interop.Pointer | interop.Reference<encryption_info_command> | ArrayBufferLike | ArrayBufferView | null, target_byte_sex: NXByteOrder): void;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function swap_encryption_command_64(ec: interop.Pointer | interop.Reference<encryption_info_command_64> | ArrayBufferLike | ArrayBufferView | null, target_byte_sex: NXByteOrder): void;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function swap_entry_point_command(ep: interop.Pointer | interop.Reference<entry_point_command> | ArrayBufferLike | ArrayBufferView | null, target_byte_sex: NXByteOrder): void;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function swap_fat_arch(fat_archs: interop.Pointer | interop.Reference<fat_arch> | ArrayBufferLike | ArrayBufferView | null, nfat_arch: number, target_byte_order: NXByteOrder): void;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function swap_fat_arch_64(fat_archs64: interop.Pointer | interop.Reference<fat_arch_64> | ArrayBufferLike | ArrayBufferView | null, nfat_arch: number, target_byte_order: NXByteOrder): void;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function swap_fat_header(fat_header: interop.Pointer | interop.Reference<fat_header> | ArrayBufferLike | ArrayBufferView | null, target_byte_order: NXByteOrder): void;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function swap_ident_command(ident: interop.Pointer | interop.Reference<ident_command> | ArrayBufferLike | ArrayBufferView | null, target_byte_order: NXByteOrder): void;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function swap_indirect_symbols(indirect_symbols: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, nindirect_symbols: number, target_byte_sex: NXByteOrder): void;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function swap_linkedit_data_command(ld: interop.Pointer | interop.Reference<linkedit_data_command> | ArrayBufferLike | ArrayBufferView | null, target_byte_sex: NXByteOrder): void;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function swap_linker_option_command(lo: interop.Pointer | interop.Reference<linker_option_command> | ArrayBufferLike | ArrayBufferView | null, target_byte_sex: NXByteOrder): void;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function swap_load_command(lc: interop.Pointer | interop.Reference<load_command> | ArrayBufferLike | ArrayBufferView | null, target_byte_order: NXByteOrder): void;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function swap_mach_header(mh: interop.Pointer | interop.Reference<mach_header> | ArrayBufferLike | ArrayBufferView | null, target_byte_order: NXByteOrder): void;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function swap_mach_header_64(mh: interop.Pointer | interop.Reference<mach_header_64> | ArrayBufferLike | ArrayBufferView | null, target_byte_order: NXByteOrder): void;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function swap_note_command(nc: interop.Pointer | interop.Reference<note_command> | ArrayBufferLike | ArrayBufferView | null, target_byte_sex: NXByteOrder): void;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function swap_prebind_cksum_command(cksum_cmd: interop.Pointer | interop.Reference<prebind_cksum_command> | ArrayBufferLike | ArrayBufferView | null, target_byte_sex: NXByteOrder): void;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function swap_prebind_cksum_commandFunction(cksum_cmd: interop.Pointer | interop.Reference<prebind_cksum_command> | ArrayBufferLike | ArrayBufferView | null, target_byte_sex: NXByteOrder): void;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function swap_relocation_info(relocs: interop.Pointer | interop.Reference<relocation_info> | ArrayBufferLike | ArrayBufferView | null, nrelocs: number, target_byte_order: NXByteOrder): void;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function swap_routines_command(r_cmd: interop.Pointer | interop.Reference<routines_command> | ArrayBufferLike | ArrayBufferView | null, target_byte_sex: NXByteOrder): void;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function swap_routines_command_64(r_cmd: interop.Pointer | interop.Reference<routines_command_64> | ArrayBufferLike | ArrayBufferView | null, target_byte_sex: NXByteOrder): void;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function swap_section(s: interop.Pointer | interop.Reference<section> | ArrayBufferLike | ArrayBufferView | null, nsects: number, target_byte_order: NXByteOrder): void;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function swap_section_64(s: interop.Pointer | interop.Reference<section_64> | ArrayBufferLike | ArrayBufferView | null, nsects: number, target_byte_order: NXByteOrder): void;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function swap_segment_command(sg: interop.Pointer | interop.Reference<segment_command> | ArrayBufferLike | ArrayBufferView | null, target_byte_order: NXByteOrder): void;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function swap_segment_command_64(sg: interop.Pointer | interop.Reference<segment_command_64> | ArrayBufferLike | ArrayBufferView | null, target_byte_order: NXByteOrder): void;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function swap_source_version_command(sv: interop.Pointer | interop.Reference<source_version_command> | ArrayBufferLike | ArrayBufferView | null, target_byte_sex: NXByteOrder): void;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function swap_symseg_command(ss: interop.Pointer | interop.Reference<symseg_command> | ArrayBufferLike | ArrayBufferView | null, target_byte_order: NXByteOrder): void;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function swap_symtab_command(st: interop.Pointer | interop.Reference<symtab_command> | ArrayBufferLike | ArrayBufferView | null, target_byte_order: NXByteOrder): void;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function swap_thread_command(ut: interop.Pointer | interop.Reference<thread_command> | ArrayBufferLike | ArrayBufferView | null, target_byte_order: NXByteOrder): void;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function swap_twolevel_hint(hints: interop.Pointer | interop.Reference<twolevel_hint> | ArrayBufferLike | ArrayBufferView | null, nhints: number, target_byte_sex: NXByteOrder): void;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function swap_twolevel_hints_command(hints_cmd: interop.Pointer | interop.Reference<twolevel_hints_command> | ArrayBufferLike | ArrayBufferView | null, target_byte_sex: NXByteOrder): void;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function swap_uuid_command(uuid_cmd: interop.Pointer | interop.Reference<uuid_command> | ArrayBufferLike | ArrayBufferView | null, target_byte_sex: NXByteOrder): void;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function swap_uuid_commandFunction(uuid_cmd: interop.Pointer | interop.Reference<uuid_command> | ArrayBufferLike | ArrayBufferView | null, target_byte_sex: NXByteOrder): void;

/**
 * @since 1.0
 * @deprecated 16.0
 */
export function swap_version_min_command(ver_cmd: interop.Pointer | interop.Reference<version_min_command> | ArrayBufferLike | ArrayBufferView | null, target_byte_sex: NXByteOrder): void;

export interface symseg_command {
	cmd: number;
	cmdsize: number;
	offset: number;
	size: number;
}
export var symseg_command: interop.StructType<symseg_command>;

export interface symtab_command {
	cmd: number;
	cmdsize: number;
	symoff: number;
	nsyms: number;
	stroff: number;
	strsize: number;
}
export var symtab_command: interop.StructType<symtab_command>;

export interface thread_command {
	cmd: number;
	cmdsize: number;
}
export var thread_command: interop.StructType<thread_command>;

export interface tlv_descriptor {
	thunk: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<tlv_descriptor> | null) => interop.Pointer | interop.Reference<any> | null>;
	key: number;
	offset: number;
}
export var tlv_descriptor: interop.StructType<tlv_descriptor>;

export interface twolevel_hint {
	isub_image: number;
	itoc: number;
}
export var twolevel_hint: interop.StructType<twolevel_hint>;

export interface twolevel_hints_command {
	cmd: number;
	cmdsize: number;
	offset: number;
	nhints: number;
}
export var twolevel_hints_command: interop.StructType<twolevel_hints_command>;

export interface unwind_info_compressed_second_level_page_header {
	kind: number;
	entryPageOffset: number;
	entryCount: number;
	encodingsPageOffset: number;
	encodingsCount: number;
}
export var unwind_info_compressed_second_level_page_header: interop.StructType<unwind_info_compressed_second_level_page_header>;

export interface unwind_info_regular_second_level_entry {
	functionOffset: number;
	encoding: number;
}
export var unwind_info_regular_second_level_entry: interop.StructType<unwind_info_regular_second_level_entry>;

export interface unwind_info_regular_second_level_page_header {
	kind: number;
	entryPageOffset: number;
	entryCount: number;
}
export var unwind_info_regular_second_level_page_header: interop.StructType<unwind_info_regular_second_level_page_header>;

export interface unwind_info_section_header {
	version: number;
	commonEncodingsArraySectionOffset: number;
	commonEncodingsArrayCount: number;
	personalityArraySectionOffset: number;
	personalityArrayCount: number;
	indexSectionOffset: number;
	indexCount: number;
}
export var unwind_info_section_header: interop.StructType<unwind_info_section_header>;

export interface unwind_info_section_header_index_entry {
	functionOffset: number;
	secondLevelPagesSectionOffset: number;
	lsdaIndexArraySectionOffset: number;
}
export var unwind_info_section_header_index_entry: interop.StructType<unwind_info_section_header_index_entry>;

export interface unwind_info_section_header_lsda_index_entry {
	functionOffset: number;
	lsdaOffset: number;
}
export var unwind_info_section_header_lsda_index_entry: interop.StructType<unwind_info_section_header_lsda_index_entry>;

export interface uuid_command {
	cmd: number;
	cmdsize: number;
	uuid: interop.Reference<number>;
}
export var uuid_command: interop.StructType<uuid_command>;

export interface version_min_command {
	cmd: number;
	cmdsize: number;
	version: number;
	sdk: number;
}
export var version_min_command: interop.StructType<version_min_command>;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/MachO": typeof import("ns:native/ios/MachO");
	}
}

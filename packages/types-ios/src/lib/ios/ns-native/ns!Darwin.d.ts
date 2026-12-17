/// <reference path="./ns!MachO.d.ts" />
/// <reference path="./ns!_DarwinFoundation1.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
/// <reference path="./ns!_DarwinFoundation3.d.ts" />
declare module "ns:native/ios/Darwin" {
import type * as interop from "ns:interop";
import { mach_header_64 } from "ns:native/ios/MachO";
import { qos_class_t } from "ns:native/ios/_DarwinFoundation1";
import { FILE, _opaque_pthread_attr_t, _opaque_pthread_mutex_t, _opaque_pthread_t, timespec, timeval } from "ns:native/ios/_DarwinFoundation2";
import { __darwin_mcontext64, __darwin_sigaltstack } from "ns:native/ios/_DarwinFoundation3";
export * from "ns:native/ios/_DarwinFoundation1";

export const enum ACTION {

	FIND = 0,

	ENTER = 1
}

export interface DBM {
	__opaque: interop.Reference<number>;
}
export var DBM: interop.StructType<DBM>;

export interface DIR {
	__dd_fd: number;
	__dd_loc: number;
	__dd_size: number;
	__dd_buf: interop.Pointer | interop.Reference<any> | null;
	__dd_len: number;
	__dd_seek: number;
	__padding: number;
	__dd_flags: number;
	__dd_lock: _opaque_pthread_mutex_t;
	__dd_td: interop.Pointer | interop.Reference<any> | null;
}
export var DIR: interop.StructType<DIR>;

export interface Dl_info {
	dli_fname: interop.Pointer | interop.Reference<any> | null;
	dli_fbase: interop.Pointer | interop.Reference<any> | null;
	dli_sname: interop.Pointer | interop.Reference<any> | null;
	dli_saddr: interop.Pointer | interop.Reference<any> | null;
}
export var Dl_info: interop.StructType<Dl_info>;

export interface ENTRY {
	key: interop.Pointer | interop.Reference<any> | null;
	data: interop.Pointer | interop.Reference<any> | null;
}
export var ENTRY: interop.StructType<ENTRY>;

export interface FTW {
	base: number;
	level: number;
}
export var FTW: interop.StructType<FTW>;

export interface FixedPoint {
	x: number;
	y: number;
}
export var FixedPoint: interop.StructType<FixedPoint>;

export interface FixedRect {
	left: number;
	top: number;
	right: number;
	bottom: number;
}
export var FixedRect: interop.StructType<FixedRect>;

export interface Float32Point {
	x: number;
	y: number;
}
export var Float32Point: interop.StructType<Float32Point>;

export interface Float80 {
	exp: number;
	man: interop.Reference<number>;
}
export var Float80: interop.StructType<Float80>;

export interface Float96 {
	exp: interop.Reference<number>;
	man: interop.Reference<number>;
}
export var Float96: interop.StructType<Float96>;

export var KERNEL_AUDIT_TOKEN: audit_token_t;

export var KERNEL_SECURITY_TOKEN: security_token_t;

export var NDR_record: NDR_record_t;

export interface NDR_record_t {
	mig_vers: number;
	if_vers: number;
	reserved1: number;
	mig_encoding: number;
	int_rep: number;
	char_rep: number;
	float_rep: number;
	reserved2: number;
}
export var NDR_record_t: interop.StructType<NDR_record_t>;

export const enum NXByteOrder {

	X_UnknownByteOrder = 0,

	X_LittleEndian = 1,

	X_BigEndian = 2
}

export interface NumVersion {
	nonRelRev: number;
	stage: number;
	minorAndBugRev: number;
	majorRev: number;
}
export var NumVersion: interop.StructType<NumVersion>;

/**
 * @since 2.0
 */
export function OSAtomicAdd32(__theAmount: number, __theValue: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function OSAtomicAdd32Barrier(__theAmount: number, __theValue: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function OSAtomicAdd64(__theAmount: number, __theValue: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 3.2
 */
export function OSAtomicAdd64Barrier(__theAmount: number, __theValue: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function OSAtomicAnd32(__theMask: number, __theValue: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function OSAtomicAnd32Barrier(__theMask: number, __theValue: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 3.2
 */
export function OSAtomicAnd32Orig(__theMask: number, __theValue: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 3.2
 */
export function OSAtomicAnd32OrigBarrier(__theMask: number, __theValue: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function OSAtomicCompareAndSwap32(__oldValue: number, __newValue: number, __theValue: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 */
export function OSAtomicCompareAndSwap32Barrier(__oldValue: number, __newValue: number, __theValue: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 */
export function OSAtomicCompareAndSwap64(__oldValue: number, __newValue: number, __theValue: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 3.2
 */
export function OSAtomicCompareAndSwap64Barrier(__oldValue: number, __newValue: number, __theValue: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 */
export function OSAtomicCompareAndSwapInt(__oldValue: number, __newValue: number, __theValue: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 */
export function OSAtomicCompareAndSwapIntBarrier(__oldValue: number, __newValue: number, __theValue: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 */
export function OSAtomicCompareAndSwapLong(__oldValue: number, __newValue: number, __theValue: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 */
export function OSAtomicCompareAndSwapLongBarrier(__oldValue: number, __newValue: number, __theValue: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 */
export function OSAtomicCompareAndSwapPtr(__oldValue: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __newValue: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __theValue: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 */
export function OSAtomicCompareAndSwapPtrBarrier(__oldValue: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __newValue: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __theValue: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 7.1
 */
export function OSAtomicDecrement32(__theValue: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 7.1
 */
export function OSAtomicDecrement32Barrier(__theValue: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 7.1
 */
export function OSAtomicDecrement64(__theValue: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 7.1
 */
export function OSAtomicDecrement64Barrier(__theValue: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 4.0
 */
export function OSAtomicDequeue(__list: interop.Pointer | interop.Reference<OSQueueHead> | ArrayBufferLike | ArrayBufferView | null, __offset: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 4.0
 */
export function OSAtomicEnqueue(__list: interop.Pointer | interop.Reference<OSQueueHead> | ArrayBufferLike | ArrayBufferView | null, __new: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __offset: number): void;

/**
 * @since 7.1
 */
export function OSAtomicIncrement32(__theValue: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 7.1
 */
export function OSAtomicIncrement32Barrier(__theValue: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 7.1
 */
export function OSAtomicIncrement64(__theValue: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 7.1
 */
export function OSAtomicIncrement64Barrier(__theValue: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function OSAtomicOr32(__theMask: number, __theValue: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function OSAtomicOr32Barrier(__theMask: number, __theValue: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 3.2
 */
export function OSAtomicOr32Orig(__theMask: number, __theValue: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 3.2
 */
export function OSAtomicOr32OrigBarrier(__theMask: number, __theValue: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function OSAtomicTestAndClear(__n: number, __theAddress: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 */
export function OSAtomicTestAndClearBarrier(__n: number, __theAddress: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 */
export function OSAtomicTestAndSet(__n: number, __theAddress: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 */
export function OSAtomicTestAndSetBarrier(__n: number, __theAddress: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 */
export function OSAtomicXor32(__theMask: number, __theValue: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function OSAtomicXor32Barrier(__theMask: number, __theValue: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 3.2
 */
export function OSAtomicXor32Orig(__theMask: number, __theValue: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 3.2
 */
export function OSAtomicXor32OrigBarrier(__theMask: number, __theValue: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export const OSBigEndian: number;

export const OSLittleEndian: number;

/**
 * @since 2.0
 */
export function OSMemoryBarrier(): void;

export interface OSQueueHead {
	opaque1: interop.Pointer | interop.Reference<any> | null;
	opaque2: number;
}
export var OSQueueHead: interop.StructType<OSQueueHead>;

/**
 * @since 2.0
 */
export function OSSpinLockLock(__lock: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 */
export function OSSpinLockTry(__lock: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 */
export function OSSpinLockUnlock(__lock: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

export const OSUnknownByteOrder: number;

export interface Point {
	v: number;
	h: number;
}
export var Point: interop.StructType<Point>;

export interface ProcessSerialNumber {
	highLongOfPSN: number;
	lowLongOfPSN: number;
}
export var ProcessSerialNumber: interop.StructType<ProcessSerialNumber>;

export const REMOVEFILE_ALLOW_LONG_PATHS: number;

export const REMOVEFILE_CLEAR_PURGEABLE: number;

export const REMOVEFILE_CROSS_MOUNT: number;

export const REMOVEFILE_KEEP_PARENT: number;

export const REMOVEFILE_PROCEED: number;

export const REMOVEFILE_RECURSIVE: number;

export const REMOVEFILE_RECURSIVE_SLIM: number;

export const REMOVEFILE_SECURE_1_PASS: number;

export const REMOVEFILE_SECURE_1_PASS_ZERO: number;

export const REMOVEFILE_SECURE_35_PASS: number;

export const REMOVEFILE_SECURE_3_PASS: number;

export const REMOVEFILE_SECURE_7_PASS: number;

export const REMOVEFILE_SKIP: number;

export const REMOVEFILE_STATE_CONFIRM_CALLBACK: number;

export const REMOVEFILE_STATE_CONFIRM_CONTEXT: number;

export const REMOVEFILE_STATE_ERRNO: number;

export const REMOVEFILE_STATE_ERROR_CALLBACK: number;

export const REMOVEFILE_STATE_ERROR_CONTEXT: number;

export const REMOVEFILE_STATE_FTSENT: number;

export const REMOVEFILE_STATE_STATUS_CALLBACK: number;

export const REMOVEFILE_STATE_STATUS_CONTEXT: number;

export const REMOVEFILE_STOP: number;

export const REMOVEFILE_SYSTEM_DISCARDED: number;

export interface Rect {
	top: number;
	left: number;
	bottom: number;
	right: number;
}
export var Rect: interop.StructType<Rect>;

export interface TimeRecord {
	value: wide;
	scale: number;
	base: interop.Pointer | interop.Reference<any> | null;
}
export var TimeRecord: interop.StructType<TimeRecord>;

export interface UnsignedWide {
	lo: number;
	hi: number;
}
export var UnsignedWide: interop.StructType<UnsignedWide>;

export const enum VISIT {

	preorder = 0,

	postorder = 1,

	endorder = 2,

	leaf = 3
}

export interface VersRec {
	numericVersion: NumVersion;
	countryCode: number;
	shortVersion: interop.Reference<number>;
	reserved: interop.Reference<number>;
}
export var VersRec: interop.StructType<VersRec>;

export function _Block_copy(aBlock: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function _Block_object_assign(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: number): void;

export function _Block_object_dispose(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: number): void;

export function _Block_release(aBlock: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export var _NSConcreteGlobalBlock: interop.Reference<interop.Pointer | interop.Reference<any> | null>;

export var _NSConcreteStackBlock: interop.Reference<interop.Pointer | interop.Reference<any> | null>;

export function _NSGetArgc(): interop.Pointer | interop.Reference<number> | null;

export function _NSGetArgv(): interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null> | null;

export function _NSGetEnviron(): interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null> | null;

export function _NSGetMachExecuteHeader(): interop.Pointer | interop.Reference<mach_header_64> | null;

export function _NSGetProgname(): interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null;

export interface __Reply___host_page_size_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	out_page_size: number;
}
export var __Reply___host_page_size_t: interop.StructType<__Reply___host_page_size_t>;

export interface __Reply__act_get_state_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	old_stateCnt: number;
	old_state: interop.Reference<number>;
}
export var __Reply__act_get_state_t: interop.StructType<__Reply__act_get_state_t>;

export interface __Reply__act_set_state_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__act_set_state_t: interop.StructType<__Reply__act_set_state_t>;

export interface __Reply__clock_alarm_reply_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__clock_alarm_reply_t: interop.StructType<__Reply__clock_alarm_reply_t>;

export interface __Reply__clock_alarm_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__clock_alarm_t: interop.StructType<__Reply__clock_alarm_t>;

export interface __Reply__clock_get_attributes_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	clock_attrCnt: number;
	clock_attr: interop.Reference<number>;
}
export var __Reply__clock_get_attributes_t: interop.StructType<__Reply__clock_get_attributes_t>;

export interface __Reply__clock_get_time_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	cur_time: mach_timespec;
}
export var __Reply__clock_get_time_t: interop.StructType<__Reply__clock_get_time_t>;

export interface __Reply__clock_set_attributes_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__clock_set_attributes_t: interop.StructType<__Reply__clock_set_attributes_t>;

export interface __Reply__clock_set_time_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__clock_set_time_t: interop.StructType<__Reply__clock_set_time_t>;

export interface __Reply__etap_trace_thread_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__etap_trace_thread_t: interop.StructType<__Reply__etap_trace_thread_t>;

export interface __Reply__exception_raise_state_identity_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	flavor: number;
	new_stateCnt: number;
	new_state: interop.Reference<number>;
}
export var __Reply__exception_raise_state_identity_t: interop.StructType<__Reply__exception_raise_state_identity_t>;

export interface __Reply__exception_raise_state_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	flavor: number;
	new_stateCnt: number;
	new_state: interop.Reference<number>;
}
export var __Reply__exception_raise_state_t: interop.StructType<__Reply__exception_raise_state_t>;

export interface __Reply__exception_raise_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__exception_raise_t: interop.StructType<__Reply__exception_raise_t>;

export interface __Reply__host_check_multiuser_mode_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	multiuser_mode: number;
}
export var __Reply__host_check_multiuser_mode_t: interop.StructType<__Reply__host_check_multiuser_mode_t>;

export interface __Reply__host_create_mach_voucher_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	voucher: mach_msg_port_descriptor_t;
}
export var __Reply__host_create_mach_voucher_t: interop.StructType<__Reply__host_create_mach_voucher_t>;

export interface __Reply__host_default_memory_manager_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	default_manager: mach_msg_port_descriptor_t;
}
export var __Reply__host_default_memory_manager_t: interop.StructType<__Reply__host_default_memory_manager_t>;

export interface __Reply__host_get_UNDServer_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	server: mach_msg_port_descriptor_t;
}
export var __Reply__host_get_UNDServer_t: interop.StructType<__Reply__host_get_UNDServer_t>;

export interface __Reply__host_get_atm_diagnostic_flag_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	diagnostic_flag: number;
}
export var __Reply__host_get_atm_diagnostic_flag_t: interop.StructType<__Reply__host_get_atm_diagnostic_flag_t>;

export interface __Reply__host_get_boot_info_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	boot_infoOffset: number;
	boot_infoCnt: number;
	boot_info: interop.Reference<number>;
}
export var __Reply__host_get_boot_info_t: interop.StructType<__Reply__host_get_boot_info_t>;

export interface __Reply__host_get_clock_control_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	clock_ctrl: mach_msg_port_descriptor_t;
}
export var __Reply__host_get_clock_control_t: interop.StructType<__Reply__host_get_clock_control_t>;

export interface __Reply__host_get_clock_service_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	clock_serv: mach_msg_port_descriptor_t;
}
export var __Reply__host_get_clock_service_t: interop.StructType<__Reply__host_get_clock_service_t>;

export interface __Reply__host_get_exception_ports_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	old_handlers: interop.Reference<mach_msg_port_descriptor_t>;
	NDR: NDR_record_t;
	masksCnt: number;
	masks: interop.Reference<number>;
	old_behaviors: interop.Reference<number>;
	old_flavors: interop.Reference<number>;
}
export var __Reply__host_get_exception_ports_t: interop.StructType<__Reply__host_get_exception_ports_t>;

export interface __Reply__host_get_io_main_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	io_main: mach_msg_port_descriptor_t;
}
export var __Reply__host_get_io_main_t: interop.StructType<__Reply__host_get_io_main_t>;

export interface __Reply__host_get_multiuser_config_flags_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	multiuser_flags: number;
}
export var __Reply__host_get_multiuser_config_flags_t: interop.StructType<__Reply__host_get_multiuser_config_flags_t>;

export interface __Reply__host_get_special_port_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	port: mach_msg_port_descriptor_t;
}
export var __Reply__host_get_special_port_t: interop.StructType<__Reply__host_get_special_port_t>;

export interface __Reply__host_info_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	host_info_outCnt: number;
	host_info_out: interop.Reference<number>;
}
export var __Reply__host_info_t: interop.StructType<__Reply__host_info_t>;

export interface __Reply__host_kernel_version_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	kernel_versionOffset: number;
	kernel_versionCnt: number;
	kernel_version: interop.Reference<number>;
}
export var __Reply__host_kernel_version_t: interop.StructType<__Reply__host_kernel_version_t>;

export interface __Reply__host_lockgroup_info_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	lockgroup_info: mach_msg_ool_descriptor_t;
	NDR: NDR_record_t;
	lockgroup_infoCnt: number;
}
export var __Reply__host_lockgroup_info_t: interop.StructType<__Reply__host_lockgroup_info_t>;

export interface __Reply__host_priv_statistics_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	host_info_outCnt: number;
	host_info_out: interop.Reference<number>;
}
export var __Reply__host_priv_statistics_t: interop.StructType<__Reply__host_priv_statistics_t>;

export interface __Reply__host_processor_info_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	out_processor_info: mach_msg_ool_descriptor_t;
	NDR: NDR_record_t;
	out_processor_count: number;
	out_processor_infoCnt: number;
}
export var __Reply__host_processor_info_t: interop.StructType<__Reply__host_processor_info_t>;

export interface __Reply__host_processor_set_priv_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	set: mach_msg_port_descriptor_t;
}
export var __Reply__host_processor_set_priv_t: interop.StructType<__Reply__host_processor_set_priv_t>;

export interface __Reply__host_processor_sets_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	processor_sets: mach_msg_ool_ports_descriptor_t;
	NDR: NDR_record_t;
	processor_setsCnt: number;
}
export var __Reply__host_processor_sets_t: interop.StructType<__Reply__host_processor_sets_t>;

export interface __Reply__host_processors_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	out_processor_list: mach_msg_ool_ports_descriptor_t;
	NDR: NDR_record_t;
	out_processor_listCnt: number;
}
export var __Reply__host_processors_t: interop.StructType<__Reply__host_processors_t>;

export interface __Reply__host_reboot_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__host_reboot_t: interop.StructType<__Reply__host_reboot_t>;

export interface __Reply__host_register_mach_voucher_attr_manager_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	new_attr_control: mach_msg_port_descriptor_t;
	NDR: NDR_record_t;
	new_key: number;
}
export var __Reply__host_register_mach_voucher_attr_manager_t: interop.StructType<__Reply__host_register_mach_voucher_attr_manager_t>;

export interface __Reply__host_register_well_known_mach_voucher_attr_manager_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	new_attr_control: mach_msg_port_descriptor_t;
}
export var __Reply__host_register_well_known_mach_voucher_attr_manager_t: interop.StructType<__Reply__host_register_well_known_mach_voucher_attr_manager_t>;

export interface __Reply__host_request_notification_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__host_request_notification_t: interop.StructType<__Reply__host_request_notification_t>;

export interface __Reply__host_security_create_task_token_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	child_task: mach_msg_port_descriptor_t;
}
export var __Reply__host_security_create_task_token_t: interop.StructType<__Reply__host_security_create_task_token_t>;

export interface __Reply__host_security_set_task_token_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__host_security_set_task_token_t: interop.StructType<__Reply__host_security_set_task_token_t>;

export interface __Reply__host_set_UNDServer_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__host_set_UNDServer_t: interop.StructType<__Reply__host_set_UNDServer_t>;

export interface __Reply__host_set_atm_diagnostic_flag_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__host_set_atm_diagnostic_flag_t: interop.StructType<__Reply__host_set_atm_diagnostic_flag_t>;

export interface __Reply__host_set_exception_ports_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__host_set_exception_ports_t: interop.StructType<__Reply__host_set_exception_ports_t>;

export interface __Reply__host_set_multiuser_config_flags_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__host_set_multiuser_config_flags_t: interop.StructType<__Reply__host_set_multiuser_config_flags_t>;

export interface __Reply__host_set_special_port_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__host_set_special_port_t: interop.StructType<__Reply__host_set_special_port_t>;

export interface __Reply__host_statistics64_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	host_info64_outCnt: number;
	host_info64_out: interop.Reference<number>;
}
export var __Reply__host_statistics64_t: interop.StructType<__Reply__host_statistics64_t>;

export interface __Reply__host_statistics_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	host_info_outCnt: number;
	host_info_out: interop.Reference<number>;
}
export var __Reply__host_statistics_t: interop.StructType<__Reply__host_statistics_t>;

export interface __Reply__host_swap_exception_ports_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	old_handlerss: interop.Reference<mach_msg_port_descriptor_t>;
	NDR: NDR_record_t;
	masksCnt: number;
	masks: interop.Reference<number>;
	old_behaviors: interop.Reference<number>;
	old_flavors: interop.Reference<number>;
}
export var __Reply__host_swap_exception_ports_t: interop.StructType<__Reply__host_swap_exception_ports_t>;

export interface __Reply__host_virtual_physical_table_info_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	info: mach_msg_ool_descriptor_t;
	NDR: NDR_record_t;
	infoCnt: number;
}
export var __Reply__host_virtual_physical_table_info_t: interop.StructType<__Reply__host_virtual_physical_table_info_t>;

export interface __Reply__kext_request_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	response_data: mach_msg_ool_descriptor_t;
	log_data: mach_msg_ool_descriptor_t;
	NDR: NDR_record_t;
	response_dataCnt: number;
	log_dataCnt: number;
	op_result: number;
}
export var __Reply__kext_request_t: interop.StructType<__Reply__kext_request_t>;

export interface __Reply__kmod_control_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	data: mach_msg_ool_descriptor_t;
	NDR: NDR_record_t;
	dataCnt: number;
}
export var __Reply__kmod_control_t: interop.StructType<__Reply__kmod_control_t>;

export interface __Reply__kmod_create_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	module: number;
}
export var __Reply__kmod_create_t: interop.StructType<__Reply__kmod_create_t>;

export interface __Reply__kmod_destroy_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__kmod_destroy_t: interop.StructType<__Reply__kmod_destroy_t>;

export interface __Reply__kmod_get_info_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	modules: mach_msg_ool_descriptor_t;
	NDR: NDR_record_t;
	modulesCnt: number;
}
export var __Reply__kmod_get_info_t: interop.StructType<__Reply__kmod_get_info_t>;

export interface __Reply__lock_set_create_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	new_lock_set: mach_msg_port_descriptor_t;
}
export var __Reply__lock_set_create_t: interop.StructType<__Reply__lock_set_create_t>;

export interface __Reply__lock_set_destroy_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__lock_set_destroy_t: interop.StructType<__Reply__lock_set_destroy_t>;

export interface __Reply__mach_make_memory_entry_64_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	object_handle: mach_msg_port_descriptor_t;
	NDR: NDR_record_t;
	size: number;
}
export var __Reply__mach_make_memory_entry_64_t: interop.StructType<__Reply__mach_make_memory_entry_64_t>;

export interface __Reply__mach_make_memory_entry_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	object_handle: mach_msg_port_descriptor_t;
	NDR: NDR_record_t;
	size: number;
}
export var __Reply__mach_make_memory_entry_t: interop.StructType<__Reply__mach_make_memory_entry_t>;

export interface __Reply__mach_memory_entry_access_tracking_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	access_tracking: number;
	access_tracking_reads: number;
	access_tracking_writes: number;
}
export var __Reply__mach_memory_entry_access_tracking_t: interop.StructType<__Reply__mach_memory_entry_access_tracking_t>;

export interface __Reply__mach_memory_entry_get_page_counts_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	resident_cnt: number;
	dirty_cnt: number;
	swapped_cnt: number;
}
export var __Reply__mach_memory_entry_get_page_counts_t: interop.StructType<__Reply__mach_memory_entry_get_page_counts_t>;

export interface __Reply__mach_memory_entry_ownership_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__mach_memory_entry_ownership_t: interop.StructType<__Reply__mach_memory_entry_ownership_t>;

export interface __Reply__mach_memory_entry_purgable_control_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	state: number;
}
export var __Reply__mach_memory_entry_purgable_control_t: interop.StructType<__Reply__mach_memory_entry_purgable_control_t>;

export interface __Reply__mach_memory_entry_region_info_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	offset: number;
	size: number;
	infoCnt: number;
	info: interop.Reference<number>;
}
export var __Reply__mach_memory_entry_region_info_t: interop.StructType<__Reply__mach_memory_entry_region_info_t>;

export interface __Reply__mach_memory_info_redacted_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	names: mach_msg_ool_descriptor_t;
	info: mach_msg_ool_descriptor_t;
	memory_info: mach_msg_ool_descriptor_t;
	NDR: NDR_record_t;
	namesCnt: number;
	infoCnt: number;
	memory_infoCnt: number;
}
export var __Reply__mach_memory_info_redacted_t: interop.StructType<__Reply__mach_memory_info_redacted_t>;

export interface __Reply__mach_memory_info_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	names: mach_msg_ool_descriptor_t;
	info: mach_msg_ool_descriptor_t;
	memory_info: mach_msg_ool_descriptor_t;
	NDR: NDR_record_t;
	namesCnt: number;
	infoCnt: number;
	memory_infoCnt: number;
}
export var __Reply__mach_memory_info_t: interop.StructType<__Reply__mach_memory_info_t>;

export interface __Reply__mach_memory_object_memory_entry_64_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	entry_handle: mach_msg_port_descriptor_t;
}
export var __Reply__mach_memory_object_memory_entry_64_t: interop.StructType<__Reply__mach_memory_object_memory_entry_64_t>;

export interface __Reply__mach_memory_object_memory_entry_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	entry_handle: mach_msg_port_descriptor_t;
}
export var __Reply__mach_memory_object_memory_entry_t: interop.StructType<__Reply__mach_memory_object_memory_entry_t>;

export interface __Reply__mach_port_allocate_full_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	qos: mach_port_qos_t;
	name: number;
}
export var __Reply__mach_port_allocate_full_t: interop.StructType<__Reply__mach_port_allocate_full_t>;

export interface __Reply__mach_port_allocate_name_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__mach_port_allocate_name_t: interop.StructType<__Reply__mach_port_allocate_name_t>;

export interface __Reply__mach_port_allocate_qos_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	qos: mach_port_qos_t;
	name: number;
}
export var __Reply__mach_port_allocate_qos_t: interop.StructType<__Reply__mach_port_allocate_qos_t>;

export interface __Reply__mach_port_allocate_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	name: number;
}
export var __Reply__mach_port_allocate_t: interop.StructType<__Reply__mach_port_allocate_t>;

export interface __Reply__mach_port_assert_attributes_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__mach_port_assert_attributes_t: interop.StructType<__Reply__mach_port_assert_attributes_t>;

export interface __Reply__mach_port_construct_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	name: number;
}
export var __Reply__mach_port_construct_t: interop.StructType<__Reply__mach_port_construct_t>;

export interface __Reply__mach_port_deallocate_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__mach_port_deallocate_t: interop.StructType<__Reply__mach_port_deallocate_t>;

export interface __Reply__mach_port_destroy_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__mach_port_destroy_t: interop.StructType<__Reply__mach_port_destroy_t>;

export interface __Reply__mach_port_destruct_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__mach_port_destruct_t: interop.StructType<__Reply__mach_port_destruct_t>;

export interface __Reply__mach_port_dnrequest_info_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	dnr_total: number;
	dnr_used: number;
}
export var __Reply__mach_port_dnrequest_info_t: interop.StructType<__Reply__mach_port_dnrequest_info_t>;

export interface __Reply__mach_port_extract_member_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__mach_port_extract_member_t: interop.StructType<__Reply__mach_port_extract_member_t>;

export interface __Reply__mach_port_extract_right_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	poly: mach_msg_port_descriptor_t;
}
export var __Reply__mach_port_extract_right_t: interop.StructType<__Reply__mach_port_extract_right_t>;

export interface __Reply__mach_port_get_attributes_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	port_info_outCnt: number;
	port_info_out: interop.Reference<number>;
}
export var __Reply__mach_port_get_attributes_t: interop.StructType<__Reply__mach_port_get_attributes_t>;

export interface __Reply__mach_port_get_context_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	context: number;
}
export var __Reply__mach_port_get_context_t: interop.StructType<__Reply__mach_port_get_context_t>;

export interface __Reply__mach_port_get_refs_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	refs: number;
}
export var __Reply__mach_port_get_refs_t: interop.StructType<__Reply__mach_port_get_refs_t>;

export interface __Reply__mach_port_get_service_port_info_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	sp_info_out: mach_service_port_info_data_t;
}
export var __Reply__mach_port_get_service_port_info_t: interop.StructType<__Reply__mach_port_get_service_port_info_t>;

export interface __Reply__mach_port_get_set_status_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	members: mach_msg_ool_descriptor_t;
	NDR: NDR_record_t;
	membersCnt: number;
}
export var __Reply__mach_port_get_set_status_t: interop.StructType<__Reply__mach_port_get_set_status_t>;

export interface __Reply__mach_port_get_srights_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	srights: number;
}
export var __Reply__mach_port_get_srights_t: interop.StructType<__Reply__mach_port_get_srights_t>;

export interface __Reply__mach_port_guard_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__mach_port_guard_t: interop.StructType<__Reply__mach_port_guard_t>;

export interface __Reply__mach_port_guard_with_flags_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__mach_port_guard_with_flags_t: interop.StructType<__Reply__mach_port_guard_with_flags_t>;

export interface __Reply__mach_port_insert_member_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__mach_port_insert_member_t: interop.StructType<__Reply__mach_port_insert_member_t>;

export interface __Reply__mach_port_insert_right_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__mach_port_insert_right_t: interop.StructType<__Reply__mach_port_insert_right_t>;

export interface __Reply__mach_port_is_connection_for_service_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	filter_policy_id: number;
}
export var __Reply__mach_port_is_connection_for_service_t: interop.StructType<__Reply__mach_port_is_connection_for_service_t>;

export interface __Reply__mach_port_kernel_object_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	object_type: number;
	object_addr: number;
}
export var __Reply__mach_port_kernel_object_t: interop.StructType<__Reply__mach_port_kernel_object_t>;

export interface __Reply__mach_port_kobject_description_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	object_type: ipc_info_object_type_t;
	object_addr: number;
	descriptionOffset: number;
	descriptionCnt: number;
	description: interop.Reference<number>;
}
export var __Reply__mach_port_kobject_description_t: interop.StructType<__Reply__mach_port_kobject_description_t>;

export interface __Reply__mach_port_kobject_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	object_type: ipc_info_object_type_t;
	object_addr: number;
}
export var __Reply__mach_port_kobject_t: interop.StructType<__Reply__mach_port_kobject_t>;

export interface __Reply__mach_port_mod_refs_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__mach_port_mod_refs_t: interop.StructType<__Reply__mach_port_mod_refs_t>;

export interface __Reply__mach_port_move_member_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__mach_port_move_member_t: interop.StructType<__Reply__mach_port_move_member_t>;

export interface __Reply__mach_port_names_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	names: mach_msg_ool_descriptor_t;
	types: mach_msg_ool_descriptor_t;
	NDR: NDR_record_t;
	namesCnt: number;
	typesCnt: number;
}
export var __Reply__mach_port_names_t: interop.StructType<__Reply__mach_port_names_t>;

export interface __Reply__mach_port_peek_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	request_seqnop: number;
	msg_sizep: number;
	msg_idp: number;
	trailer_infopCnt: number;
	trailer_infop: interop.Reference<number>;
}
export var __Reply__mach_port_peek_t: interop.StructType<__Reply__mach_port_peek_t>;

export interface __Reply__mach_port_rename_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__mach_port_rename_t: interop.StructType<__Reply__mach_port_rename_t>;

export interface __Reply__mach_port_request_notification_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	previous: mach_msg_port_descriptor_t;
}
export var __Reply__mach_port_request_notification_t: interop.StructType<__Reply__mach_port_request_notification_t>;

export interface __Reply__mach_port_set_attributes_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__mach_port_set_attributes_t: interop.StructType<__Reply__mach_port_set_attributes_t>;

export interface __Reply__mach_port_set_context_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__mach_port_set_context_t: interop.StructType<__Reply__mach_port_set_context_t>;

export interface __Reply__mach_port_set_mscount_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__mach_port_set_mscount_t: interop.StructType<__Reply__mach_port_set_mscount_t>;

export interface __Reply__mach_port_set_seqno_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__mach_port_set_seqno_t: interop.StructType<__Reply__mach_port_set_seqno_t>;

export interface __Reply__mach_port_space_basic_info_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	basic_info: ipc_info_space_basic_t;
}
export var __Reply__mach_port_space_basic_info_t: interop.StructType<__Reply__mach_port_space_basic_info_t>;

export interface __Reply__mach_port_space_info_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	table_info: mach_msg_ool_descriptor_t;
	tree_info: mach_msg_ool_descriptor_t;
	NDR: NDR_record_t;
	space_info: ipc_info_space_t;
	table_infoCnt: number;
	tree_infoCnt: number;
}
export var __Reply__mach_port_space_info_t: interop.StructType<__Reply__mach_port_space_info_t>;

export interface __Reply__mach_port_swap_guard_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__mach_port_swap_guard_t: interop.StructType<__Reply__mach_port_swap_guard_t>;

export interface __Reply__mach_port_type_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	ptype: number;
}
export var __Reply__mach_port_type_t: interop.StructType<__Reply__mach_port_type_t>;

export interface __Reply__mach_port_unguard_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__mach_port_unguard_t: interop.StructType<__Reply__mach_port_unguard_t>;

export interface __Reply__mach_ports_lookup_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	init_port_set: mach_msg_ool_ports_descriptor_t;
	NDR: NDR_record_t;
	init_port_setCnt: number;
}
export var __Reply__mach_ports_lookup_t: interop.StructType<__Reply__mach_ports_lookup_t>;

export interface __Reply__mach_ports_register_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__mach_ports_register_t: interop.StructType<__Reply__mach_ports_register_t>;

export interface __Reply__mach_vm_region_info_64_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	objects: mach_msg_ool_descriptor_t;
	NDR: NDR_record_t;
	region: vm_info_region_64_t;
	objectsCnt: number;
}
export var __Reply__mach_vm_region_info_64_t: interop.StructType<__Reply__mach_vm_region_info_64_t>;

export interface __Reply__mach_vm_region_info_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	objects: mach_msg_ool_descriptor_t;
	NDR: NDR_record_t;
	region: vm_info_region_t;
	objectsCnt: number;
}
export var __Reply__mach_vm_region_info_t: interop.StructType<__Reply__mach_vm_region_info_t>;

export interface __Reply__mach_vm_wire_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__mach_vm_wire_t: interop.StructType<__Reply__mach_vm_wire_t>;

export interface __Reply__mach_voucher_attr_command_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	out_contentCnt: number;
	out_content: interop.Reference<number>;
}
export var __Reply__mach_voucher_attr_command_t: interop.StructType<__Reply__mach_voucher_attr_command_t>;

export interface __Reply__mach_voucher_debug_info_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	recipesCnt: number;
	recipes: interop.Reference<number>;
}
export var __Reply__mach_voucher_debug_info_t: interop.StructType<__Reply__mach_voucher_debug_info_t>;

export interface __Reply__mach_voucher_extract_all_attr_recipes_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	recipesCnt: number;
	recipes: interop.Reference<number>;
}
export var __Reply__mach_voucher_extract_all_attr_recipes_t: interop.StructType<__Reply__mach_voucher_extract_all_attr_recipes_t>;

export interface __Reply__mach_voucher_extract_attr_content_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	contentCnt: number;
	content: interop.Reference<number>;
}
export var __Reply__mach_voucher_extract_attr_content_t: interop.StructType<__Reply__mach_voucher_extract_attr_content_t>;

export interface __Reply__mach_voucher_extract_attr_recipe_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	recipeCnt: number;
	recipe: interop.Reference<number>;
}
export var __Reply__mach_voucher_extract_attr_recipe_t: interop.StructType<__Reply__mach_voucher_extract_attr_recipe_t>;

export interface __Reply__mach_zone_info_for_zone_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	info: mach_zone_info_t;
}
export var __Reply__mach_zone_info_for_zone_t: interop.StructType<__Reply__mach_zone_info_for_zone_t>;

export interface __Reply__mach_zone_info_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	names: mach_msg_ool_descriptor_t;
	info: mach_msg_ool_descriptor_t;
	NDR: NDR_record_t;
	namesCnt: number;
	infoCnt: number;
}
export var __Reply__mach_zone_info_t: interop.StructType<__Reply__mach_zone_info_t>;

export interface __Reply__processor_assign_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__processor_assign_t: interop.StructType<__Reply__processor_assign_t>;

export interface __Reply__processor_control_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__processor_control_t: interop.StructType<__Reply__processor_control_t>;

export interface __Reply__processor_exit_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__processor_exit_t: interop.StructType<__Reply__processor_exit_t>;

export interface __Reply__processor_get_assignment_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	assigned_set: mach_msg_port_descriptor_t;
}
export var __Reply__processor_get_assignment_t: interop.StructType<__Reply__processor_get_assignment_t>;

export interface __Reply__processor_info_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	host: mach_msg_port_descriptor_t;
	NDR: NDR_record_t;
	processor_info_outCnt: number;
	processor_info_out: interop.Reference<number>;
}
export var __Reply__processor_info_t: interop.StructType<__Reply__processor_info_t>;

export interface __Reply__processor_set_create_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	new_set: mach_msg_port_descriptor_t;
	new_name: mach_msg_port_descriptor_t;
}
export var __Reply__processor_set_create_t: interop.StructType<__Reply__processor_set_create_t>;

export interface __Reply__processor_set_default_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	default_set: mach_msg_port_descriptor_t;
}
export var __Reply__processor_set_default_t: interop.StructType<__Reply__processor_set_default_t>;

export interface __Reply__processor_set_destroy_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__processor_set_destroy_t: interop.StructType<__Reply__processor_set_destroy_t>;

export interface __Reply__processor_set_info_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	host: mach_msg_port_descriptor_t;
	NDR: NDR_record_t;
	info_outCnt: number;
	info_out: interop.Reference<number>;
}
export var __Reply__processor_set_info_t: interop.StructType<__Reply__processor_set_info_t>;

export interface __Reply__processor_set_max_priority_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__processor_set_max_priority_t: interop.StructType<__Reply__processor_set_max_priority_t>;

export interface __Reply__processor_set_policy_control_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__processor_set_policy_control_t: interop.StructType<__Reply__processor_set_policy_control_t>;

export interface __Reply__processor_set_policy_disable_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__processor_set_policy_disable_t: interop.StructType<__Reply__processor_set_policy_disable_t>;

export interface __Reply__processor_set_policy_enable_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__processor_set_policy_enable_t: interop.StructType<__Reply__processor_set_policy_enable_t>;

export interface __Reply__processor_set_stack_usage_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	ltotal: number;
	space: number;
	resident: number;
	maxusage: number;
	maxstack: number;
}
export var __Reply__processor_set_stack_usage_t: interop.StructType<__Reply__processor_set_stack_usage_t>;

export interface __Reply__processor_set_statistics_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	info_outCnt: number;
	info_out: interop.Reference<number>;
}
export var __Reply__processor_set_statistics_t: interop.StructType<__Reply__processor_set_statistics_t>;

export interface __Reply__processor_set_tasks_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	task_list: mach_msg_ool_ports_descriptor_t;
	NDR: NDR_record_t;
	task_listCnt: number;
}
export var __Reply__processor_set_tasks_t: interop.StructType<__Reply__processor_set_tasks_t>;

export interface __Reply__processor_set_tasks_with_flavor_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	task_list: mach_msg_ool_ports_descriptor_t;
	NDR: NDR_record_t;
	task_listCnt: number;
}
export var __Reply__processor_set_tasks_with_flavor_t: interop.StructType<__Reply__processor_set_tasks_with_flavor_t>;

export interface __Reply__processor_set_threads_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	thread_list: mach_msg_ool_ports_descriptor_t;
	NDR: NDR_record_t;
	thread_listCnt: number;
}
export var __Reply__processor_set_threads_t: interop.StructType<__Reply__processor_set_threads_t>;

export interface __Reply__processor_start_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__processor_start_t: interop.StructType<__Reply__processor_start_t>;

export interface __Reply__semaphore_create_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	semaphore: mach_msg_port_descriptor_t;
}
export var __Reply__semaphore_create_t: interop.StructType<__Reply__semaphore_create_t>;

export interface __Reply__semaphore_destroy_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__semaphore_destroy_t: interop.StructType<__Reply__semaphore_destroy_t>;

export interface __Reply__task_assign_default_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__task_assign_default_t: interop.StructType<__Reply__task_assign_default_t>;

export interface __Reply__task_assign_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__task_assign_t: interop.StructType<__Reply__task_assign_t>;

export interface __Reply__task_create_identity_token_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	token: mach_msg_port_descriptor_t;
}
export var __Reply__task_create_identity_token_t: interop.StructType<__Reply__task_create_identity_token_t>;

export interface __Reply__task_create_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	child_task: mach_msg_port_descriptor_t;
}
export var __Reply__task_create_t: interop.StructType<__Reply__task_create_t>;

export interface __Reply__task_dyld_process_info_notify_deregister_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__task_dyld_process_info_notify_deregister_t: interop.StructType<__Reply__task_dyld_process_info_notify_deregister_t>;

export interface __Reply__task_dyld_process_info_notify_register_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__task_dyld_process_info_notify_register_t: interop.StructType<__Reply__task_dyld_process_info_notify_register_t>;

export interface __Reply__task_generate_corpse_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	corpse_task_port: mach_msg_port_descriptor_t;
}
export var __Reply__task_generate_corpse_t: interop.StructType<__Reply__task_generate_corpse_t>;

export interface __Reply__task_get_assignment_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	assigned_set: mach_msg_port_descriptor_t;
}
export var __Reply__task_get_assignment_t: interop.StructType<__Reply__task_get_assignment_t>;

export interface __Reply__task_get_dyld_image_infos_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	dyld_images: mach_msg_ool_descriptor_t;
	NDR: NDR_record_t;
	dyld_imagesCnt: number;
}
export var __Reply__task_get_dyld_image_infos_t: interop.StructType<__Reply__task_get_dyld_image_infos_t>;

export interface __Reply__task_get_emulation_vector_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	emulation_vector: mach_msg_ool_descriptor_t;
	NDR: NDR_record_t;
	vector_start: number;
	emulation_vectorCnt: number;
}
export var __Reply__task_get_emulation_vector_t: interop.StructType<__Reply__task_get_emulation_vector_t>;

export interface __Reply__task_get_exc_guard_behavior_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	behavior: number;
}
export var __Reply__task_get_exc_guard_behavior_t: interop.StructType<__Reply__task_get_exc_guard_behavior_t>;

export interface __Reply__task_get_exception_ports_info_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	masksCnt: number;
	masks: interop.Reference<number>;
	old_handlers_info: interop.Reference<ipc_info_port_t>;
	old_behaviors: interop.Reference<number>;
	old_flavors: interop.Reference<number>;
}
export var __Reply__task_get_exception_ports_info_t: interop.StructType<__Reply__task_get_exception_ports_info_t>;

export interface __Reply__task_get_exception_ports_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	old_handlers: interop.Reference<mach_msg_port_descriptor_t>;
	NDR: NDR_record_t;
	masksCnt: number;
	masks: interop.Reference<number>;
	old_behaviors: interop.Reference<number>;
	old_flavors: interop.Reference<number>;
}
export var __Reply__task_get_exception_ports_t: interop.StructType<__Reply__task_get_exception_ports_t>;

export interface __Reply__task_get_mach_voucher_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	voucher: mach_msg_port_descriptor_t;
}
export var __Reply__task_get_mach_voucher_t: interop.StructType<__Reply__task_get_mach_voucher_t>;

export interface __Reply__task_get_special_port_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	special_port: mach_msg_port_descriptor_t;
}
export var __Reply__task_get_special_port_t: interop.StructType<__Reply__task_get_special_port_t>;

export interface __Reply__task_get_state_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	old_stateCnt: number;
	old_state: interop.Reference<number>;
}
export var __Reply__task_get_state_t: interop.StructType<__Reply__task_get_state_t>;

export interface __Reply__task_identity_token_get_task_port_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	task_port: mach_msg_port_descriptor_t;
}
export var __Reply__task_identity_token_get_task_port_t: interop.StructType<__Reply__task_identity_token_get_task_port_t>;

export interface __Reply__task_info_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	task_info_outCnt: number;
	task_info_out: interop.Reference<number>;
}
export var __Reply__task_info_t: interop.StructType<__Reply__task_info_t>;

export interface __Reply__task_inspect_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	info_outCnt: number;
	info_out: interop.Reference<number>;
}
export var __Reply__task_inspect_t: interop.StructType<__Reply__task_inspect_t>;

export interface __Reply__task_map_corpse_info_64_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	kcd_addr_begin: number;
	kcd_size: number;
}
export var __Reply__task_map_corpse_info_64_t: interop.StructType<__Reply__task_map_corpse_info_64_t>;

export interface __Reply__task_map_corpse_info_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	kcd_addr_begin: number;
	kcd_size: number;
}
export var __Reply__task_map_corpse_info_t: interop.StructType<__Reply__task_map_corpse_info_t>;

export interface __Reply__task_map_kcdata_object_64_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	kcd_addr_begin: number;
	kcd_size: number;
}
export var __Reply__task_map_kcdata_object_64_t: interop.StructType<__Reply__task_map_kcdata_object_64_t>;

export interface __Reply__task_policy_get_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	policy_infoCnt: number;
	policy_info: interop.Reference<number>;
	get_default: number;
}
export var __Reply__task_policy_get_t: interop.StructType<__Reply__task_policy_get_t>;

export interface __Reply__task_policy_set_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__task_policy_set_t: interop.StructType<__Reply__task_policy_set_t>;

export interface __Reply__task_policy_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__task_policy_t: interop.StructType<__Reply__task_policy_t>;

export interface __Reply__task_purgable_info_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	stats: vm_purgeable_info;
}
export var __Reply__task_purgable_info_t: interop.StructType<__Reply__task_purgable_info_t>;

export interface __Reply__task_register_dyld_get_process_state_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	dyld_process_state: dyld_kernel_process_info;
}
export var __Reply__task_register_dyld_get_process_state_t: interop.StructType<__Reply__task_register_dyld_get_process_state_t>;

export interface __Reply__task_register_dyld_image_infos_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__task_register_dyld_image_infos_t: interop.StructType<__Reply__task_register_dyld_image_infos_t>;

export interface __Reply__task_register_dyld_set_dyld_state_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__task_register_dyld_set_dyld_state_t: interop.StructType<__Reply__task_register_dyld_set_dyld_state_t>;

export interface __Reply__task_register_dyld_shared_cache_image_info_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__task_register_dyld_shared_cache_image_info_t: interop.StructType<__Reply__task_register_dyld_shared_cache_image_info_t>;

export interface __Reply__task_register_hardened_exception_handler_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__task_register_hardened_exception_handler_t: interop.StructType<__Reply__task_register_hardened_exception_handler_t>;

export interface __Reply__task_resume2_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__task_resume2_t: interop.StructType<__Reply__task_resume2_t>;

export interface __Reply__task_resume_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__task_resume_t: interop.StructType<__Reply__task_resume_t>;

export interface __Reply__task_sample_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__task_sample_t: interop.StructType<__Reply__task_sample_t>;

export interface __Reply__task_set_corpse_forking_behavior_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__task_set_corpse_forking_behavior_t: interop.StructType<__Reply__task_set_corpse_forking_behavior_t>;

export interface __Reply__task_set_emulation_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__task_set_emulation_t: interop.StructType<__Reply__task_set_emulation_t>;

export interface __Reply__task_set_emulation_vector_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__task_set_emulation_vector_t: interop.StructType<__Reply__task_set_emulation_vector_t>;

export interface __Reply__task_set_exc_guard_behavior_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__task_set_exc_guard_behavior_t: interop.StructType<__Reply__task_set_exc_guard_behavior_t>;

export interface __Reply__task_set_exception_ports_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__task_set_exception_ports_t: interop.StructType<__Reply__task_set_exception_ports_t>;

export interface __Reply__task_set_info_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__task_set_info_t: interop.StructType<__Reply__task_set_info_t>;

export interface __Reply__task_set_mach_voucher_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__task_set_mach_voucher_t: interop.StructType<__Reply__task_set_mach_voucher_t>;

export interface __Reply__task_set_phys_footprint_limit_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	old_limit: number;
}
export var __Reply__task_set_phys_footprint_limit_t: interop.StructType<__Reply__task_set_phys_footprint_limit_t>;

export interface __Reply__task_set_policy_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__task_set_policy_t: interop.StructType<__Reply__task_set_policy_t>;

export interface __Reply__task_set_port_space_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__task_set_port_space_t: interop.StructType<__Reply__task_set_port_space_t>;

export interface __Reply__task_set_ras_pc_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__task_set_ras_pc_t: interop.StructType<__Reply__task_set_ras_pc_t>;

export interface __Reply__task_set_special_port_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__task_set_special_port_t: interop.StructType<__Reply__task_set_special_port_t>;

export interface __Reply__task_set_state_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__task_set_state_t: interop.StructType<__Reply__task_set_state_t>;

export interface __Reply__task_suspend2_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	suspend_token: mach_msg_port_descriptor_t;
}
export var __Reply__task_suspend2_t: interop.StructType<__Reply__task_suspend2_t>;

export interface __Reply__task_suspend_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__task_suspend_t: interop.StructType<__Reply__task_suspend_t>;

export interface __Reply__task_swap_exception_ports_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	old_handlers: interop.Reference<mach_msg_port_descriptor_t>;
	NDR: NDR_record_t;
	masksCnt: number;
	masks: interop.Reference<number>;
	old_behaviors: interop.Reference<number>;
	old_flavors: interop.Reference<number>;
}
export var __Reply__task_swap_exception_ports_t: interop.StructType<__Reply__task_swap_exception_ports_t>;

export interface __Reply__task_swap_mach_voucher_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	old_voucher: mach_msg_port_descriptor_t;
}
export var __Reply__task_swap_mach_voucher_t: interop.StructType<__Reply__task_swap_mach_voucher_t>;

export interface __Reply__task_terminate_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__task_terminate_t: interop.StructType<__Reply__task_terminate_t>;

export interface __Reply__task_test_async_upcall_propagation_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__task_test_async_upcall_propagation_t: interop.StructType<__Reply__task_test_async_upcall_propagation_t>;

export interface __Reply__task_test_sync_upcall_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__task_test_sync_upcall_t: interop.StructType<__Reply__task_test_sync_upcall_t>;

export interface __Reply__task_threads_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	act_list: mach_msg_ool_ports_descriptor_t;
	NDR: NDR_record_t;
	act_listCnt: number;
}
export var __Reply__task_threads_t: interop.StructType<__Reply__task_threads_t>;

export interface __Reply__task_unregister_dyld_image_infos_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__task_unregister_dyld_image_infos_t: interop.StructType<__Reply__task_unregister_dyld_image_infos_t>;

export interface __Reply__task_wire_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__task_wire_t: interop.StructType<__Reply__task_wire_t>;

export interface __Reply__task_zone_info_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	names: mach_msg_ool_descriptor_t;
	info: mach_msg_ool_descriptor_t;
	NDR: NDR_record_t;
	namesCnt: number;
	infoCnt: number;
}
export var __Reply__task_zone_info_t: interop.StructType<__Reply__task_zone_info_t>;

export interface __Reply__thread_abort_safely_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__thread_abort_safely_t: interop.StructType<__Reply__thread_abort_safely_t>;

export interface __Reply__thread_abort_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__thread_abort_t: interop.StructType<__Reply__thread_abort_t>;

export interface __Reply__thread_adopt_exception_handler_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__thread_adopt_exception_handler_t: interop.StructType<__Reply__thread_adopt_exception_handler_t>;

export interface __Reply__thread_assign_default_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__thread_assign_default_t: interop.StructType<__Reply__thread_assign_default_t>;

export interface __Reply__thread_assign_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__thread_assign_t: interop.StructType<__Reply__thread_assign_t>;

export interface __Reply__thread_convert_thread_state_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	out_stateCnt: number;
	out_state: interop.Reference<number>;
}
export var __Reply__thread_convert_thread_state_t: interop.StructType<__Reply__thread_convert_thread_state_t>;

export interface __Reply__thread_create_running_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	child_act: mach_msg_port_descriptor_t;
}
export var __Reply__thread_create_running_t: interop.StructType<__Reply__thread_create_running_t>;

export interface __Reply__thread_create_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	child_act: mach_msg_port_descriptor_t;
}
export var __Reply__thread_create_t: interop.StructType<__Reply__thread_create_t>;

export interface __Reply__thread_depress_abort_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__thread_depress_abort_t: interop.StructType<__Reply__thread_depress_abort_t>;

export interface __Reply__thread_get_assignment_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	assigned_set: mach_msg_port_descriptor_t;
}
export var __Reply__thread_get_assignment_t: interop.StructType<__Reply__thread_get_assignment_t>;

export interface __Reply__thread_get_exception_ports_info_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	masksCnt: number;
	masks: interop.Reference<number>;
	old_handlers_info: interop.Reference<ipc_info_port_t>;
	old_behaviors: interop.Reference<number>;
	old_flavors: interop.Reference<number>;
}
export var __Reply__thread_get_exception_ports_info_t: interop.StructType<__Reply__thread_get_exception_ports_info_t>;

export interface __Reply__thread_get_exception_ports_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	old_handlers: interop.Reference<mach_msg_port_descriptor_t>;
	NDR: NDR_record_t;
	masksCnt: number;
	masks: interop.Reference<number>;
	old_behaviors: interop.Reference<number>;
	old_flavors: interop.Reference<number>;
}
export var __Reply__thread_get_exception_ports_t: interop.StructType<__Reply__thread_get_exception_ports_t>;

export interface __Reply__thread_get_mach_voucher_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	voucher: mach_msg_port_descriptor_t;
}
export var __Reply__thread_get_mach_voucher_t: interop.StructType<__Reply__thread_get_mach_voucher_t>;

export interface __Reply__thread_get_special_port_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	special_port: mach_msg_port_descriptor_t;
}
export var __Reply__thread_get_special_port_t: interop.StructType<__Reply__thread_get_special_port_t>;

export interface __Reply__thread_get_state_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	old_stateCnt: number;
	old_state: interop.Reference<number>;
}
export var __Reply__thread_get_state_t: interop.StructType<__Reply__thread_get_state_t>;

export interface __Reply__thread_info_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	thread_info_outCnt: number;
	thread_info_out: interop.Reference<number>;
}
export var __Reply__thread_info_t: interop.StructType<__Reply__thread_info_t>;

export interface __Reply__thread_policy_get_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	policy_infoCnt: number;
	policy_info: interop.Reference<number>;
	get_default: number;
}
export var __Reply__thread_policy_get_t: interop.StructType<__Reply__thread_policy_get_t>;

export interface __Reply__thread_policy_set_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__thread_policy_set_t: interop.StructType<__Reply__thread_policy_set_t>;

export interface __Reply__thread_policy_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__thread_policy_t: interop.StructType<__Reply__thread_policy_t>;

export interface __Reply__thread_resume2_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__thread_resume2_t: interop.StructType<__Reply__thread_resume2_t>;

export interface __Reply__thread_resume_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__thread_resume_t: interop.StructType<__Reply__thread_resume_t>;

export interface __Reply__thread_sample_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__thread_sample_t: interop.StructType<__Reply__thread_sample_t>;

export interface __Reply__thread_set_exception_ports_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__thread_set_exception_ports_t: interop.StructType<__Reply__thread_set_exception_ports_t>;

export interface __Reply__thread_set_mach_voucher_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__thread_set_mach_voucher_t: interop.StructType<__Reply__thread_set_mach_voucher_t>;

export interface __Reply__thread_set_policy_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__thread_set_policy_t: interop.StructType<__Reply__thread_set_policy_t>;

export interface __Reply__thread_set_special_port_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__thread_set_special_port_t: interop.StructType<__Reply__thread_set_special_port_t>;

export interface __Reply__thread_set_state_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__thread_set_state_t: interop.StructType<__Reply__thread_set_state_t>;

export interface __Reply__thread_suspend2_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	suspend_token: mach_msg_port_descriptor_t;
}
export var __Reply__thread_suspend2_t: interop.StructType<__Reply__thread_suspend2_t>;

export interface __Reply__thread_suspend_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__thread_suspend_t: interop.StructType<__Reply__thread_suspend_t>;

export interface __Reply__thread_swap_exception_ports_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	old_handlers: interop.Reference<mach_msg_port_descriptor_t>;
	NDR: NDR_record_t;
	masksCnt: number;
	masks: interop.Reference<number>;
	old_behaviors: interop.Reference<number>;
	old_flavors: interop.Reference<number>;
}
export var __Reply__thread_swap_exception_ports_t: interop.StructType<__Reply__thread_swap_exception_ports_t>;

export interface __Reply__thread_swap_mach_voucher_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	old_voucher: mach_msg_port_descriptor_t;
}
export var __Reply__thread_swap_mach_voucher_t: interop.StructType<__Reply__thread_swap_mach_voucher_t>;

export interface __Reply__thread_terminate_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__thread_terminate_t: interop.StructType<__Reply__thread_terminate_t>;

export interface __Reply__thread_wire_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__thread_wire_t: interop.StructType<__Reply__thread_wire_t>;

export interface __Reply__vm_allocate_cpm_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	address: number;
}
export var __Reply__vm_allocate_cpm_t: interop.StructType<__Reply__vm_allocate_cpm_t>;

export interface __Reply__vm_allocate_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	address: number;
}
export var __Reply__vm_allocate_t: interop.StructType<__Reply__vm_allocate_t>;

export interface __Reply__vm_behavior_set_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__vm_behavior_set_t: interop.StructType<__Reply__vm_behavior_set_t>;

export interface __Reply__vm_copy_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__vm_copy_t: interop.StructType<__Reply__vm_copy_t>;

export interface __Reply__vm_deallocate_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__vm_deallocate_t: interop.StructType<__Reply__vm_deallocate_t>;

export interface __Reply__vm_inherit_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__vm_inherit_t: interop.StructType<__Reply__vm_inherit_t>;

export interface __Reply__vm_machine_attribute_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	value: number;
}
export var __Reply__vm_machine_attribute_t: interop.StructType<__Reply__vm_machine_attribute_t>;

export interface __Reply__vm_map_64_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	address: number;
}
export var __Reply__vm_map_64_t: interop.StructType<__Reply__vm_map_64_t>;

export interface __Reply__vm_map_exec_lockdown_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__vm_map_exec_lockdown_t: interop.StructType<__Reply__vm_map_exec_lockdown_t>;

export interface __Reply__vm_map_page_query_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	disposition: number;
	ref_count: number;
}
export var __Reply__vm_map_page_query_t: interop.StructType<__Reply__vm_map_page_query_t>;

export interface __Reply__vm_map_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	address: number;
}
export var __Reply__vm_map_t: interop.StructType<__Reply__vm_map_t>;

export interface __Reply__vm_mapped_pages_info_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	pages: mach_msg_ool_descriptor_t;
	NDR: NDR_record_t;
	pagesCnt: number;
}
export var __Reply__vm_mapped_pages_info_t: interop.StructType<__Reply__vm_mapped_pages_info_t>;

export interface __Reply__vm_msync_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__vm_msync_t: interop.StructType<__Reply__vm_msync_t>;

export interface __Reply__vm_protect_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__vm_protect_t: interop.StructType<__Reply__vm_protect_t>;

export interface __Reply__vm_purgable_control_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	state: number;
}
export var __Reply__vm_purgable_control_t: interop.StructType<__Reply__vm_purgable_control_t>;

export interface __Reply__vm_read_list_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	data_list: interop.Reference<vm_read_entry>;
}
export var __Reply__vm_read_list_t: interop.StructType<__Reply__vm_read_list_t>;

export interface __Reply__vm_read_overwrite_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	outsize: number;
}
export var __Reply__vm_read_overwrite_t: interop.StructType<__Reply__vm_read_overwrite_t>;

export interface __Reply__vm_read_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	data: mach_msg_ool_descriptor_t;
	NDR: NDR_record_t;
	dataCnt: number;
}
export var __Reply__vm_read_t: interop.StructType<__Reply__vm_read_t>;

export interface __Reply__vm_reallocate_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	dst: number;
}
export var __Reply__vm_reallocate_t: interop.StructType<__Reply__vm_reallocate_t>;

export interface __Reply__vm_region_64_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	object_name: mach_msg_port_descriptor_t;
	NDR: NDR_record_t;
	address: number;
	size: number;
	infoCnt: number;
	info: interop.Reference<number>;
}
export var __Reply__vm_region_64_t: interop.StructType<__Reply__vm_region_64_t>;

export interface __Reply__vm_region_recurse_64_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	address: number;
	size: number;
	nesting_depth: number;
	infoCnt: number;
	info: interop.Reference<number>;
}
export var __Reply__vm_region_recurse_64_t: interop.StructType<__Reply__vm_region_recurse_64_t>;

export interface __Reply__vm_region_recurse_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	address: number;
	size: number;
	nesting_depth: number;
	infoCnt: number;
	info: interop.Reference<number>;
}
export var __Reply__vm_region_recurse_t: interop.StructType<__Reply__vm_region_recurse_t>;

export interface __Reply__vm_region_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	object_name: mach_msg_port_descriptor_t;
	NDR: NDR_record_t;
	address: number;
	size: number;
	infoCnt: number;
	info: interop.Reference<number>;
}
export var __Reply__vm_region_t: interop.StructType<__Reply__vm_region_t>;

export interface __Reply__vm_remap_new_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	target_address: number;
	cur_protection: number;
	max_protection: number;
}
export var __Reply__vm_remap_new_t: interop.StructType<__Reply__vm_remap_new_t>;

export interface __Reply__vm_remap_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
	target_address: number;
	cur_protection: number;
	max_protection: number;
}
export var __Reply__vm_remap_t: interop.StructType<__Reply__vm_remap_t>;

export interface __Reply__vm_wire_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__vm_wire_t: interop.StructType<__Reply__vm_wire_t>;

export interface __Reply__vm_write_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var __Reply__vm_write_t: interop.StructType<__Reply__vm_write_t>;

export interface __Request___host_page_size_t {
	Head: mach_msg_header_t;
}
export var __Request___host_page_size_t: interop.StructType<__Request___host_page_size_t>;

export interface __Request__act_get_state_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	flavor: number;
	old_stateCnt: number;
}
export var __Request__act_get_state_t: interop.StructType<__Request__act_get_state_t>;

export interface __Request__act_set_state_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	flavor: number;
	new_stateCnt: number;
	new_state: interop.Reference<number>;
}
export var __Request__act_set_state_t: interop.StructType<__Request__act_set_state_t>;

export interface __Request__clock_alarm_reply_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	alarm_code: number;
	alarm_type: number;
	alarm_time: mach_timespec;
}
export var __Request__clock_alarm_reply_t: interop.StructType<__Request__clock_alarm_reply_t>;

export interface __Request__clock_alarm_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	alarm_port: mach_msg_port_descriptor_t;
	NDR: NDR_record_t;
	alarm_type: number;
	alarm_time: mach_timespec;
}
export var __Request__clock_alarm_t: interop.StructType<__Request__clock_alarm_t>;

export interface __Request__clock_get_attributes_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	flavor: number;
	clock_attrCnt: number;
}
export var __Request__clock_get_attributes_t: interop.StructType<__Request__clock_get_attributes_t>;

export interface __Request__clock_get_time_t {
	Head: mach_msg_header_t;
}
export var __Request__clock_get_time_t: interop.StructType<__Request__clock_get_time_t>;

export interface __Request__clock_set_attributes_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	flavor: number;
	clock_attrCnt: number;
	clock_attr: interop.Reference<number>;
}
export var __Request__clock_set_attributes_t: interop.StructType<__Request__clock_set_attributes_t>;

export interface __Request__clock_set_time_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	new_time: mach_timespec;
}
export var __Request__clock_set_time_t: interop.StructType<__Request__clock_set_time_t>;

export interface __Request__etap_trace_thread_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	trace_status: number;
}
export var __Request__etap_trace_thread_t: interop.StructType<__Request__etap_trace_thread_t>;

export interface __Request__exception_raise_state_identity_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	thread: mach_msg_port_descriptor_t;
	task: mach_msg_port_descriptor_t;
	NDR: NDR_record_t;
	exception: number;
	codeCnt: number;
	code: interop.Reference<number>;
	flavor: number;
	old_stateCnt: number;
	old_state: interop.Reference<number>;
}
export var __Request__exception_raise_state_identity_t: interop.StructType<__Request__exception_raise_state_identity_t>;

export interface __Request__exception_raise_state_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	exception: number;
	codeCnt: number;
	code: interop.Reference<number>;
	flavor: number;
	old_stateCnt: number;
	old_state: interop.Reference<number>;
}
export var __Request__exception_raise_state_t: interop.StructType<__Request__exception_raise_state_t>;

export interface __Request__exception_raise_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	thread: mach_msg_port_descriptor_t;
	task: mach_msg_port_descriptor_t;
	NDR: NDR_record_t;
	exception: number;
	codeCnt: number;
	code: interop.Reference<number>;
}
export var __Request__exception_raise_t: interop.StructType<__Request__exception_raise_t>;

export interface __Request__host_check_multiuser_mode_t {
	Head: mach_msg_header_t;
}
export var __Request__host_check_multiuser_mode_t: interop.StructType<__Request__host_check_multiuser_mode_t>;

export interface __Request__host_create_mach_voucher_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	recipesCnt: number;
	recipes: interop.Reference<number>;
}
export var __Request__host_create_mach_voucher_t: interop.StructType<__Request__host_create_mach_voucher_t>;

export interface __Request__host_default_memory_manager_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	default_manager: mach_msg_port_descriptor_t;
	NDR: NDR_record_t;
	cluster_size: number;
}
export var __Request__host_default_memory_manager_t: interop.StructType<__Request__host_default_memory_manager_t>;

export interface __Request__host_get_UNDServer_t {
	Head: mach_msg_header_t;
}
export var __Request__host_get_UNDServer_t: interop.StructType<__Request__host_get_UNDServer_t>;

export interface __Request__host_get_atm_diagnostic_flag_t {
	Head: mach_msg_header_t;
}
export var __Request__host_get_atm_diagnostic_flag_t: interop.StructType<__Request__host_get_atm_diagnostic_flag_t>;

export interface __Request__host_get_boot_info_t {
	Head: mach_msg_header_t;
}
export var __Request__host_get_boot_info_t: interop.StructType<__Request__host_get_boot_info_t>;

export interface __Request__host_get_clock_control_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	clock_id: number;
}
export var __Request__host_get_clock_control_t: interop.StructType<__Request__host_get_clock_control_t>;

export interface __Request__host_get_clock_service_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	clock_id: number;
}
export var __Request__host_get_clock_service_t: interop.StructType<__Request__host_get_clock_service_t>;

export interface __Request__host_get_exception_ports_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	exception_mask: number;
}
export var __Request__host_get_exception_ports_t: interop.StructType<__Request__host_get_exception_ports_t>;

export interface __Request__host_get_io_main_t {
	Head: mach_msg_header_t;
}
export var __Request__host_get_io_main_t: interop.StructType<__Request__host_get_io_main_t>;

export interface __Request__host_get_multiuser_config_flags_t {
	Head: mach_msg_header_t;
}
export var __Request__host_get_multiuser_config_flags_t: interop.StructType<__Request__host_get_multiuser_config_flags_t>;

export interface __Request__host_get_special_port_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	node: number;
	which: number;
}
export var __Request__host_get_special_port_t: interop.StructType<__Request__host_get_special_port_t>;

export interface __Request__host_info_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	flavor: number;
	host_info_outCnt: number;
}
export var __Request__host_info_t: interop.StructType<__Request__host_info_t>;

export interface __Request__host_kernel_version_t {
	Head: mach_msg_header_t;
}
export var __Request__host_kernel_version_t: interop.StructType<__Request__host_kernel_version_t>;

export interface __Request__host_lockgroup_info_t {
	Head: mach_msg_header_t;
}
export var __Request__host_lockgroup_info_t: interop.StructType<__Request__host_lockgroup_info_t>;

export interface __Request__host_priv_statistics_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	flavor: number;
	host_info_outCnt: number;
}
export var __Request__host_priv_statistics_t: interop.StructType<__Request__host_priv_statistics_t>;

export interface __Request__host_processor_info_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	flavor: number;
}
export var __Request__host_processor_info_t: interop.StructType<__Request__host_processor_info_t>;

export interface __Request__host_processor_set_priv_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	set_name: mach_msg_port_descriptor_t;
}
export var __Request__host_processor_set_priv_t: interop.StructType<__Request__host_processor_set_priv_t>;

export interface __Request__host_processor_sets_t {
	Head: mach_msg_header_t;
}
export var __Request__host_processor_sets_t: interop.StructType<__Request__host_processor_sets_t>;

export interface __Request__host_processors_t {
	Head: mach_msg_header_t;
}
export var __Request__host_processors_t: interop.StructType<__Request__host_processors_t>;

export interface __Request__host_reboot_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	options: number;
}
export var __Request__host_reboot_t: interop.StructType<__Request__host_reboot_t>;

export interface __Request__host_register_mach_voucher_attr_manager_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	attr_manager: mach_msg_port_descriptor_t;
	NDR: NDR_record_t;
	default_value: number;
}
export var __Request__host_register_mach_voucher_attr_manager_t: interop.StructType<__Request__host_register_mach_voucher_attr_manager_t>;

export interface __Request__host_register_well_known_mach_voucher_attr_manager_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	attr_manager: mach_msg_port_descriptor_t;
	NDR: NDR_record_t;
	default_value: number;
	key: number;
}
export var __Request__host_register_well_known_mach_voucher_attr_manager_t: interop.StructType<__Request__host_register_well_known_mach_voucher_attr_manager_t>;

export interface __Request__host_request_notification_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	notify_port: mach_msg_port_descriptor_t;
	NDR: NDR_record_t;
	notify_type: number;
}
export var __Request__host_request_notification_t: interop.StructType<__Request__host_request_notification_t>;

export interface __Request__host_security_create_task_token_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	parent_task: mach_msg_port_descriptor_t;
	host: mach_msg_port_descriptor_t;
	ledgers: mach_msg_ool_ports_descriptor_t;
	NDR: NDR_record_t;
	sec_token: security_token_t;
	audit_token: audit_token_t;
	ledgersCnt: number;
	inherit_memory: number;
}
export var __Request__host_security_create_task_token_t: interop.StructType<__Request__host_security_create_task_token_t>;

export interface __Request__host_security_set_task_token_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	target_task: mach_msg_port_descriptor_t;
	host: mach_msg_port_descriptor_t;
	NDR: NDR_record_t;
	sec_token: security_token_t;
	audit_token: audit_token_t;
}
export var __Request__host_security_set_task_token_t: interop.StructType<__Request__host_security_set_task_token_t>;

export interface __Request__host_set_UNDServer_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	server: mach_msg_port_descriptor_t;
}
export var __Request__host_set_UNDServer_t: interop.StructType<__Request__host_set_UNDServer_t>;

export interface __Request__host_set_atm_diagnostic_flag_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	diagnostic_flag: number;
}
export var __Request__host_set_atm_diagnostic_flag_t: interop.StructType<__Request__host_set_atm_diagnostic_flag_t>;

export interface __Request__host_set_exception_ports_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	new_port: mach_msg_port_descriptor_t;
	NDR: NDR_record_t;
	exception_mask: number;
	behavior: number;
	new_flavor: number;
}
export var __Request__host_set_exception_ports_t: interop.StructType<__Request__host_set_exception_ports_t>;

export interface __Request__host_set_multiuser_config_flags_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	multiuser_flags: number;
}
export var __Request__host_set_multiuser_config_flags_t: interop.StructType<__Request__host_set_multiuser_config_flags_t>;

export interface __Request__host_set_special_port_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	port: mach_msg_port_descriptor_t;
	NDR: NDR_record_t;
	which: number;
}
export var __Request__host_set_special_port_t: interop.StructType<__Request__host_set_special_port_t>;

export interface __Request__host_statistics64_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	flavor: number;
	host_info64_outCnt: number;
}
export var __Request__host_statistics64_t: interop.StructType<__Request__host_statistics64_t>;

export interface __Request__host_statistics_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	flavor: number;
	host_info_outCnt: number;
}
export var __Request__host_statistics_t: interop.StructType<__Request__host_statistics_t>;

export interface __Request__host_swap_exception_ports_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	new_port: mach_msg_port_descriptor_t;
	NDR: NDR_record_t;
	exception_mask: number;
	behavior: number;
	new_flavor: number;
}
export var __Request__host_swap_exception_ports_t: interop.StructType<__Request__host_swap_exception_ports_t>;

export interface __Request__host_virtual_physical_table_info_t {
	Head: mach_msg_header_t;
}
export var __Request__host_virtual_physical_table_info_t: interop.StructType<__Request__host_virtual_physical_table_info_t>;

export interface __Request__kext_request_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	request_data: mach_msg_ool_descriptor_t;
	NDR: NDR_record_t;
	user_log_flags: number;
	request_dataCnt: number;
}
export var __Request__kext_request_t: interop.StructType<__Request__kext_request_t>;

export interface __Request__kmod_control_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	data: mach_msg_ool_descriptor_t;
	NDR: NDR_record_t;
	module: number;
	flavor: number;
	dataCnt: number;
}
export var __Request__kmod_control_t: interop.StructType<__Request__kmod_control_t>;

export interface __Request__kmod_create_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	info: number;
}
export var __Request__kmod_create_t: interop.StructType<__Request__kmod_create_t>;

export interface __Request__kmod_destroy_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	module: number;
}
export var __Request__kmod_destroy_t: interop.StructType<__Request__kmod_destroy_t>;

export interface __Request__kmod_get_info_t {
	Head: mach_msg_header_t;
}
export var __Request__kmod_get_info_t: interop.StructType<__Request__kmod_get_info_t>;

export interface __Request__lock_set_create_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	n_ulocks: number;
	policy: number;
}
export var __Request__lock_set_create_t: interop.StructType<__Request__lock_set_create_t>;

export interface __Request__lock_set_destroy_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	lock_set: mach_msg_port_descriptor_t;
}
export var __Request__lock_set_destroy_t: interop.StructType<__Request__lock_set_destroy_t>;

export interface __Request__mach_make_memory_entry_64_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	parent_entry: mach_msg_port_descriptor_t;
	NDR: NDR_record_t;
	size: number;
	offset: number;
	permission: number;
}
export var __Request__mach_make_memory_entry_64_t: interop.StructType<__Request__mach_make_memory_entry_64_t>;

export interface __Request__mach_make_memory_entry_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	parent_entry: mach_msg_port_descriptor_t;
	NDR: NDR_record_t;
	size: number;
	offset: number;
	permission: number;
}
export var __Request__mach_make_memory_entry_t: interop.StructType<__Request__mach_make_memory_entry_t>;

export interface __Request__mach_memory_entry_access_tracking_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	access_tracking: number;
}
export var __Request__mach_memory_entry_access_tracking_t: interop.StructType<__Request__mach_memory_entry_access_tracking_t>;

export interface __Request__mach_memory_entry_get_page_counts_t {
	Head: mach_msg_header_t;
}
export var __Request__mach_memory_entry_get_page_counts_t: interop.StructType<__Request__mach_memory_entry_get_page_counts_t>;

export interface __Request__mach_memory_entry_ownership_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	owner: mach_msg_port_descriptor_t;
	NDR: NDR_record_t;
	ledger_tag: number;
	ledger_flags: number;
}
export var __Request__mach_memory_entry_ownership_t: interop.StructType<__Request__mach_memory_entry_ownership_t>;

export interface __Request__mach_memory_entry_purgable_control_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	control: number;
	state: number;
}
export var __Request__mach_memory_entry_purgable_control_t: interop.StructType<__Request__mach_memory_entry_purgable_control_t>;

export interface __Request__mach_memory_entry_region_info_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	offset: number;
	infoCnt: number;
}
export var __Request__mach_memory_entry_region_info_t: interop.StructType<__Request__mach_memory_entry_region_info_t>;

export interface __Request__mach_memory_info_redacted_t {
	Head: mach_msg_header_t;
}
export var __Request__mach_memory_info_redacted_t: interop.StructType<__Request__mach_memory_info_redacted_t>;

export interface __Request__mach_memory_info_t {
	Head: mach_msg_header_t;
}
export var __Request__mach_memory_info_t: interop.StructType<__Request__mach_memory_info_t>;

export interface __Request__mach_memory_object_memory_entry_64_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	pager: mach_msg_port_descriptor_t;
	NDR: NDR_record_t;
	internal: number;
	size: number;
	permission: number;
}
export var __Request__mach_memory_object_memory_entry_64_t: interop.StructType<__Request__mach_memory_object_memory_entry_64_t>;

export interface __Request__mach_memory_object_memory_entry_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	pager: mach_msg_port_descriptor_t;
	NDR: NDR_record_t;
	internal: number;
	size: number;
	permission: number;
}
export var __Request__mach_memory_object_memory_entry_t: interop.StructType<__Request__mach_memory_object_memory_entry_t>;

export interface __Request__mach_port_allocate_full_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	proto: mach_msg_port_descriptor_t;
	NDR: NDR_record_t;
	right: number;
	qos: mach_port_qos_t;
	name: number;
}
export var __Request__mach_port_allocate_full_t: interop.StructType<__Request__mach_port_allocate_full_t>;

export interface __Request__mach_port_allocate_name_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	right: number;
	name: number;
}
export var __Request__mach_port_allocate_name_t: interop.StructType<__Request__mach_port_allocate_name_t>;

export interface __Request__mach_port_allocate_qos_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	right: number;
	qos: mach_port_qos_t;
}
export var __Request__mach_port_allocate_qos_t: interop.StructType<__Request__mach_port_allocate_qos_t>;

export interface __Request__mach_port_allocate_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	right: number;
}
export var __Request__mach_port_allocate_t: interop.StructType<__Request__mach_port_allocate_t>;

export interface __Request__mach_port_assert_attributes_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	name: number;
	flavor: number;
	infoCnt: number;
	info: interop.Reference<number>;
}
export var __Request__mach_port_assert_attributes_t: interop.StructType<__Request__mach_port_assert_attributes_t>;

export interface __Request__mach_port_construct_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	options: mach_msg_ool_descriptor_t;
	NDR: NDR_record_t;
	context: number;
}
export var __Request__mach_port_construct_t: interop.StructType<__Request__mach_port_construct_t>;

export interface __Request__mach_port_deallocate_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	name: number;
}
export var __Request__mach_port_deallocate_t: interop.StructType<__Request__mach_port_deallocate_t>;

export interface __Request__mach_port_destroy_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	name: number;
}
export var __Request__mach_port_destroy_t: interop.StructType<__Request__mach_port_destroy_t>;

export interface __Request__mach_port_destruct_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	name: number;
	srdelta: number;
	guard: number;
}
export var __Request__mach_port_destruct_t: interop.StructType<__Request__mach_port_destruct_t>;

export interface __Request__mach_port_dnrequest_info_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	name: number;
}
export var __Request__mach_port_dnrequest_info_t: interop.StructType<__Request__mach_port_dnrequest_info_t>;

export interface __Request__mach_port_extract_member_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	name: number;
	pset: number;
}
export var __Request__mach_port_extract_member_t: interop.StructType<__Request__mach_port_extract_member_t>;

export interface __Request__mach_port_extract_right_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	name: number;
	msgt_name: number;
}
export var __Request__mach_port_extract_right_t: interop.StructType<__Request__mach_port_extract_right_t>;

export interface __Request__mach_port_get_attributes_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	name: number;
	flavor: number;
	port_info_outCnt: number;
}
export var __Request__mach_port_get_attributes_t: interop.StructType<__Request__mach_port_get_attributes_t>;

export interface __Request__mach_port_get_context_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	name: number;
}
export var __Request__mach_port_get_context_t: interop.StructType<__Request__mach_port_get_context_t>;

export interface __Request__mach_port_get_refs_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	name: number;
	right: number;
}
export var __Request__mach_port_get_refs_t: interop.StructType<__Request__mach_port_get_refs_t>;

export interface __Request__mach_port_get_service_port_info_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	name: number;
}
export var __Request__mach_port_get_service_port_info_t: interop.StructType<__Request__mach_port_get_service_port_info_t>;

export interface __Request__mach_port_get_set_status_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	name: number;
}
export var __Request__mach_port_get_set_status_t: interop.StructType<__Request__mach_port_get_set_status_t>;

export interface __Request__mach_port_get_srights_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	name: number;
}
export var __Request__mach_port_get_srights_t: interop.StructType<__Request__mach_port_get_srights_t>;

export interface __Request__mach_port_guard_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	name: number;
	guard: number;
	strict: number;
}
export var __Request__mach_port_guard_t: interop.StructType<__Request__mach_port_guard_t>;

export interface __Request__mach_port_guard_with_flags_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	name: number;
	guard: number;
	flags: number;
}
export var __Request__mach_port_guard_with_flags_t: interop.StructType<__Request__mach_port_guard_with_flags_t>;

export interface __Request__mach_port_insert_member_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	name: number;
	pset: number;
}
export var __Request__mach_port_insert_member_t: interop.StructType<__Request__mach_port_insert_member_t>;

export interface __Request__mach_port_insert_right_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	poly: mach_msg_port_descriptor_t;
	NDR: NDR_record_t;
	name: number;
}
export var __Request__mach_port_insert_right_t: interop.StructType<__Request__mach_port_insert_right_t>;

export interface __Request__mach_port_is_connection_for_service_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	connection_port: number;
	service_port: number;
}
export var __Request__mach_port_is_connection_for_service_t: interop.StructType<__Request__mach_port_is_connection_for_service_t>;

export interface __Request__mach_port_kernel_object_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	name: number;
}
export var __Request__mach_port_kernel_object_t: interop.StructType<__Request__mach_port_kernel_object_t>;

export interface __Request__mach_port_kobject_description_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	name: number;
}
export var __Request__mach_port_kobject_description_t: interop.StructType<__Request__mach_port_kobject_description_t>;

export interface __Request__mach_port_kobject_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	name: number;
}
export var __Request__mach_port_kobject_t: interop.StructType<__Request__mach_port_kobject_t>;

export interface __Request__mach_port_mod_refs_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	name: number;
	right: number;
	delta: number;
}
export var __Request__mach_port_mod_refs_t: interop.StructType<__Request__mach_port_mod_refs_t>;

export interface __Request__mach_port_move_member_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	member: number;
	after: number;
}
export var __Request__mach_port_move_member_t: interop.StructType<__Request__mach_port_move_member_t>;

export interface __Request__mach_port_names_t {
	Head: mach_msg_header_t;
}
export var __Request__mach_port_names_t: interop.StructType<__Request__mach_port_names_t>;

export interface __Request__mach_port_peek_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	name: number;
	trailer_type: number;
	request_seqnop: number;
	trailer_infopCnt: number;
}
export var __Request__mach_port_peek_t: interop.StructType<__Request__mach_port_peek_t>;

export interface __Request__mach_port_rename_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	old_name: number;
	new_name: number;
}
export var __Request__mach_port_rename_t: interop.StructType<__Request__mach_port_rename_t>;

export interface __Request__mach_port_request_notification_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	notify: mach_msg_port_descriptor_t;
	NDR: NDR_record_t;
	name: number;
	msgid: number;
	sync: number;
}
export var __Request__mach_port_request_notification_t: interop.StructType<__Request__mach_port_request_notification_t>;

export interface __Request__mach_port_set_attributes_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	name: number;
	flavor: number;
	port_infoCnt: number;
	port_info: interop.Reference<number>;
}
export var __Request__mach_port_set_attributes_t: interop.StructType<__Request__mach_port_set_attributes_t>;

export interface __Request__mach_port_set_context_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	name: number;
	context: number;
}
export var __Request__mach_port_set_context_t: interop.StructType<__Request__mach_port_set_context_t>;

export interface __Request__mach_port_set_mscount_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	name: number;
	mscount: number;
}
export var __Request__mach_port_set_mscount_t: interop.StructType<__Request__mach_port_set_mscount_t>;

export interface __Request__mach_port_set_seqno_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	name: number;
	seqno: number;
}
export var __Request__mach_port_set_seqno_t: interop.StructType<__Request__mach_port_set_seqno_t>;

export interface __Request__mach_port_space_basic_info_t {
	Head: mach_msg_header_t;
}
export var __Request__mach_port_space_basic_info_t: interop.StructType<__Request__mach_port_space_basic_info_t>;

export interface __Request__mach_port_space_info_t {
	Head: mach_msg_header_t;
}
export var __Request__mach_port_space_info_t: interop.StructType<__Request__mach_port_space_info_t>;

export interface __Request__mach_port_swap_guard_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	name: number;
	old_guard: number;
	new_guard: number;
}
export var __Request__mach_port_swap_guard_t: interop.StructType<__Request__mach_port_swap_guard_t>;

export interface __Request__mach_port_type_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	name: number;
}
export var __Request__mach_port_type_t: interop.StructType<__Request__mach_port_type_t>;

export interface __Request__mach_port_unguard_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	name: number;
	guard: number;
}
export var __Request__mach_port_unguard_t: interop.StructType<__Request__mach_port_unguard_t>;

export interface __Request__mach_ports_lookup_t {
	Head: mach_msg_header_t;
}
export var __Request__mach_ports_lookup_t: interop.StructType<__Request__mach_ports_lookup_t>;

export interface __Request__mach_ports_register_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	init_port_set: mach_msg_ool_ports_descriptor_t;
	NDR: NDR_record_t;
	init_port_setCnt: number;
}
export var __Request__mach_ports_register_t: interop.StructType<__Request__mach_ports_register_t>;

export interface __Request__mach_vm_region_info_64_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	address: number;
}
export var __Request__mach_vm_region_info_64_t: interop.StructType<__Request__mach_vm_region_info_64_t>;

export interface __Request__mach_vm_region_info_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	address: number;
}
export var __Request__mach_vm_region_info_t: interop.StructType<__Request__mach_vm_region_info_t>;

export interface __Request__mach_vm_wire_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	task: mach_msg_port_descriptor_t;
	NDR: NDR_record_t;
	address: number;
	size: number;
	desired_access: number;
}
export var __Request__mach_vm_wire_t: interop.StructType<__Request__mach_vm_wire_t>;

export interface __Request__mach_voucher_attr_command_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	key: number;
	command: number;
	in_contentCnt: number;
	in_content: interop.Reference<number>;
	out_contentCnt: number;
}
export var __Request__mach_voucher_attr_command_t: interop.StructType<__Request__mach_voucher_attr_command_t>;

export interface __Request__mach_voucher_debug_info_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	voucher_name: number;
	recipesCnt: number;
}
export var __Request__mach_voucher_debug_info_t: interop.StructType<__Request__mach_voucher_debug_info_t>;

export interface __Request__mach_voucher_extract_all_attr_recipes_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	recipesCnt: number;
}
export var __Request__mach_voucher_extract_all_attr_recipes_t: interop.StructType<__Request__mach_voucher_extract_all_attr_recipes_t>;

export interface __Request__mach_voucher_extract_attr_content_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	key: number;
	contentCnt: number;
}
export var __Request__mach_voucher_extract_attr_content_t: interop.StructType<__Request__mach_voucher_extract_attr_content_t>;

export interface __Request__mach_voucher_extract_attr_recipe_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	key: number;
	recipeCnt: number;
}
export var __Request__mach_voucher_extract_attr_recipe_t: interop.StructType<__Request__mach_voucher_extract_attr_recipe_t>;

export interface __Request__mach_zone_info_for_zone_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	name: mach_zone_name_t;
}
export var __Request__mach_zone_info_for_zone_t: interop.StructType<__Request__mach_zone_info_for_zone_t>;

export interface __Request__mach_zone_info_t {
	Head: mach_msg_header_t;
}
export var __Request__mach_zone_info_t: interop.StructType<__Request__mach_zone_info_t>;

export interface __Request__processor_assign_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	new_set: mach_msg_port_descriptor_t;
	NDR: NDR_record_t;
	wait: number;
}
export var __Request__processor_assign_t: interop.StructType<__Request__processor_assign_t>;

export interface __Request__processor_control_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	processor_cmdCnt: number;
	processor_cmd: interop.Reference<number>;
}
export var __Request__processor_control_t: interop.StructType<__Request__processor_control_t>;

export interface __Request__processor_exit_t {
	Head: mach_msg_header_t;
}
export var __Request__processor_exit_t: interop.StructType<__Request__processor_exit_t>;

export interface __Request__processor_get_assignment_t {
	Head: mach_msg_header_t;
}
export var __Request__processor_get_assignment_t: interop.StructType<__Request__processor_get_assignment_t>;

export interface __Request__processor_info_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	flavor: number;
	processor_info_outCnt: number;
}
export var __Request__processor_info_t: interop.StructType<__Request__processor_info_t>;

export interface __Request__processor_set_create_t {
	Head: mach_msg_header_t;
}
export var __Request__processor_set_create_t: interop.StructType<__Request__processor_set_create_t>;

export interface __Request__processor_set_default_t {
	Head: mach_msg_header_t;
}
export var __Request__processor_set_default_t: interop.StructType<__Request__processor_set_default_t>;

export interface __Request__processor_set_destroy_t {
	Head: mach_msg_header_t;
}
export var __Request__processor_set_destroy_t: interop.StructType<__Request__processor_set_destroy_t>;

export interface __Request__processor_set_info_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	flavor: number;
	info_outCnt: number;
}
export var __Request__processor_set_info_t: interop.StructType<__Request__processor_set_info_t>;

export interface __Request__processor_set_max_priority_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	max_priority: number;
	change_threads: number;
}
export var __Request__processor_set_max_priority_t: interop.StructType<__Request__processor_set_max_priority_t>;

export interface __Request__processor_set_policy_control_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	flavor: number;
	policy_infoCnt: number;
	policy_info: interop.Reference<number>;
	change: number;
}
export var __Request__processor_set_policy_control_t: interop.StructType<__Request__processor_set_policy_control_t>;

export interface __Request__processor_set_policy_disable_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	policy: number;
	change_threads: number;
}
export var __Request__processor_set_policy_disable_t: interop.StructType<__Request__processor_set_policy_disable_t>;

export interface __Request__processor_set_policy_enable_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	policy: number;
}
export var __Request__processor_set_policy_enable_t: interop.StructType<__Request__processor_set_policy_enable_t>;

export interface __Request__processor_set_stack_usage_t {
	Head: mach_msg_header_t;
}
export var __Request__processor_set_stack_usage_t: interop.StructType<__Request__processor_set_stack_usage_t>;

export interface __Request__processor_set_statistics_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	flavor: number;
	info_outCnt: number;
}
export var __Request__processor_set_statistics_t: interop.StructType<__Request__processor_set_statistics_t>;

export interface __Request__processor_set_tasks_t {
	Head: mach_msg_header_t;
}
export var __Request__processor_set_tasks_t: interop.StructType<__Request__processor_set_tasks_t>;

export interface __Request__processor_set_tasks_with_flavor_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	flavor: number;
}
export var __Request__processor_set_tasks_with_flavor_t: interop.StructType<__Request__processor_set_tasks_with_flavor_t>;

export interface __Request__processor_set_threads_t {
	Head: mach_msg_header_t;
}
export var __Request__processor_set_threads_t: interop.StructType<__Request__processor_set_threads_t>;

export interface __Request__processor_start_t {
	Head: mach_msg_header_t;
}
export var __Request__processor_start_t: interop.StructType<__Request__processor_start_t>;

export interface __Request__semaphore_create_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	policy: number;
	value: number;
}
export var __Request__semaphore_create_t: interop.StructType<__Request__semaphore_create_t>;

export interface __Request__semaphore_destroy_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	semaphore: mach_msg_port_descriptor_t;
}
export var __Request__semaphore_destroy_t: interop.StructType<__Request__semaphore_destroy_t>;

export interface __Request__task_assign_default_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	assign_threads: number;
}
export var __Request__task_assign_default_t: interop.StructType<__Request__task_assign_default_t>;

export interface __Request__task_assign_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	new_set: mach_msg_port_descriptor_t;
	NDR: NDR_record_t;
	assign_threads: number;
}
export var __Request__task_assign_t: interop.StructType<__Request__task_assign_t>;

export interface __Request__task_create_identity_token_t {
	Head: mach_msg_header_t;
}
export var __Request__task_create_identity_token_t: interop.StructType<__Request__task_create_identity_token_t>;

export interface __Request__task_create_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	ledgers: mach_msg_ool_ports_descriptor_t;
	NDR: NDR_record_t;
	ledgersCnt: number;
	inherit_memory: number;
}
export var __Request__task_create_t: interop.StructType<__Request__task_create_t>;

export interface __Request__task_dyld_process_info_notify_deregister_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	notify: number;
}
export var __Request__task_dyld_process_info_notify_deregister_t: interop.StructType<__Request__task_dyld_process_info_notify_deregister_t>;

export interface __Request__task_dyld_process_info_notify_register_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	notify: mach_msg_port_descriptor_t;
}
export var __Request__task_dyld_process_info_notify_register_t: interop.StructType<__Request__task_dyld_process_info_notify_register_t>;

export interface __Request__task_generate_corpse_t {
	Head: mach_msg_header_t;
}
export var __Request__task_generate_corpse_t: interop.StructType<__Request__task_generate_corpse_t>;

export interface __Request__task_get_assignment_t {
	Head: mach_msg_header_t;
}
export var __Request__task_get_assignment_t: interop.StructType<__Request__task_get_assignment_t>;

export interface __Request__task_get_dyld_image_infos_t {
	Head: mach_msg_header_t;
}
export var __Request__task_get_dyld_image_infos_t: interop.StructType<__Request__task_get_dyld_image_infos_t>;

export interface __Request__task_get_emulation_vector_t {
	Head: mach_msg_header_t;
}
export var __Request__task_get_emulation_vector_t: interop.StructType<__Request__task_get_emulation_vector_t>;

export interface __Request__task_get_exc_guard_behavior_t {
	Head: mach_msg_header_t;
}
export var __Request__task_get_exc_guard_behavior_t: interop.StructType<__Request__task_get_exc_guard_behavior_t>;

export interface __Request__task_get_exception_ports_info_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	exception_mask: number;
}
export var __Request__task_get_exception_ports_info_t: interop.StructType<__Request__task_get_exception_ports_info_t>;

export interface __Request__task_get_exception_ports_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	exception_mask: number;
}
export var __Request__task_get_exception_ports_t: interop.StructType<__Request__task_get_exception_ports_t>;

export interface __Request__task_get_mach_voucher_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	which: number;
}
export var __Request__task_get_mach_voucher_t: interop.StructType<__Request__task_get_mach_voucher_t>;

export interface __Request__task_get_special_port_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	which_port: number;
}
export var __Request__task_get_special_port_t: interop.StructType<__Request__task_get_special_port_t>;

export interface __Request__task_get_state_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	flavor: number;
	old_stateCnt: number;
}
export var __Request__task_get_state_t: interop.StructType<__Request__task_get_state_t>;

export interface __Request__task_identity_token_get_task_port_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	flavor: number;
}
export var __Request__task_identity_token_get_task_port_t: interop.StructType<__Request__task_identity_token_get_task_port_t>;

export interface __Request__task_info_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	flavor: number;
	task_info_outCnt: number;
}
export var __Request__task_info_t: interop.StructType<__Request__task_info_t>;

export interface __Request__task_inspect_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	flavor: number;
	info_outCnt: number;
}
export var __Request__task_inspect_t: interop.StructType<__Request__task_inspect_t>;

export interface __Request__task_map_corpse_info_64_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	corspe_task: mach_msg_port_descriptor_t;
}
export var __Request__task_map_corpse_info_64_t: interop.StructType<__Request__task_map_corpse_info_64_t>;

export interface __Request__task_map_corpse_info_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	corspe_task: mach_msg_port_descriptor_t;
}
export var __Request__task_map_corpse_info_t: interop.StructType<__Request__task_map_corpse_info_t>;

export interface __Request__task_map_kcdata_object_64_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	kcdata_object: mach_msg_port_descriptor_t;
}
export var __Request__task_map_kcdata_object_64_t: interop.StructType<__Request__task_map_kcdata_object_64_t>;

export interface __Request__task_policy_get_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	flavor: number;
	policy_infoCnt: number;
	get_default: number;
}
export var __Request__task_policy_get_t: interop.StructType<__Request__task_policy_get_t>;

export interface __Request__task_policy_set_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	flavor: number;
	policy_infoCnt: number;
	policy_info: interop.Reference<number>;
}
export var __Request__task_policy_set_t: interop.StructType<__Request__task_policy_set_t>;

export interface __Request__task_policy_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	policy: number;
	baseCnt: number;
	base: interop.Reference<number>;
	set_limit: number;
	change: number;
}
export var __Request__task_policy_t: interop.StructType<__Request__task_policy_t>;

export interface __Request__task_purgable_info_t {
	Head: mach_msg_header_t;
}
export var __Request__task_purgable_info_t: interop.StructType<__Request__task_purgable_info_t>;

export interface __Request__task_register_dyld_get_process_state_t {
	Head: mach_msg_header_t;
}
export var __Request__task_register_dyld_get_process_state_t: interop.StructType<__Request__task_register_dyld_get_process_state_t>;

export interface __Request__task_register_dyld_image_infos_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	dyld_images: mach_msg_ool_descriptor_t;
	NDR: NDR_record_t;
	dyld_imagesCnt: number;
}
export var __Request__task_register_dyld_image_infos_t: interop.StructType<__Request__task_register_dyld_image_infos_t>;

export interface __Request__task_register_dyld_set_dyld_state_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	dyld_state: number;
	dyld_statePad: interop.Reference<number>;
}
export var __Request__task_register_dyld_set_dyld_state_t: interop.StructType<__Request__task_register_dyld_set_dyld_state_t>;

export interface __Request__task_register_dyld_shared_cache_image_info_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	dyld_cache_image: dyld_kernel_image_info;
	no_cache: number;
	private_cache: number;
}
export var __Request__task_register_dyld_shared_cache_image_info_t: interop.StructType<__Request__task_register_dyld_shared_cache_image_info_t>;

export interface __Request__task_register_hardened_exception_handler_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	new_exception_port: mach_msg_port_descriptor_t;
	NDR: NDR_record_t;
	signed_pc_key: number;
	exceptions_allowed: number;
	behaviors_allowed: number;
	flavors_allowed: number;
}
export var __Request__task_register_hardened_exception_handler_t: interop.StructType<__Request__task_register_hardened_exception_handler_t>;

export interface __Request__task_resume2_t {
	Head: mach_msg_header_t;
}
export var __Request__task_resume2_t: interop.StructType<__Request__task_resume2_t>;

export interface __Request__task_resume_t {
	Head: mach_msg_header_t;
}
export var __Request__task_resume_t: interop.StructType<__Request__task_resume_t>;

export interface __Request__task_sample_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	reply: mach_msg_port_descriptor_t;
}
export var __Request__task_sample_t: interop.StructType<__Request__task_sample_t>;

export interface __Request__task_set_corpse_forking_behavior_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	behavior: number;
}
export var __Request__task_set_corpse_forking_behavior_t: interop.StructType<__Request__task_set_corpse_forking_behavior_t>;

export interface __Request__task_set_emulation_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	routine_entry_pt: number;
	routine_number: number;
}
export var __Request__task_set_emulation_t: interop.StructType<__Request__task_set_emulation_t>;

export interface __Request__task_set_emulation_vector_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	emulation_vector: mach_msg_ool_descriptor_t;
	NDR: NDR_record_t;
	vector_start: number;
	emulation_vectorCnt: number;
}
export var __Request__task_set_emulation_vector_t: interop.StructType<__Request__task_set_emulation_vector_t>;

export interface __Request__task_set_exc_guard_behavior_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	behavior: number;
}
export var __Request__task_set_exc_guard_behavior_t: interop.StructType<__Request__task_set_exc_guard_behavior_t>;

export interface __Request__task_set_exception_ports_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	new_port: mach_msg_port_descriptor_t;
	NDR: NDR_record_t;
	exception_mask: number;
	behavior: number;
	new_flavor: number;
}
export var __Request__task_set_exception_ports_t: interop.StructType<__Request__task_set_exception_ports_t>;

export interface __Request__task_set_info_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	flavor: number;
	task_info_inCnt: number;
	task_info_in: interop.Reference<number>;
}
export var __Request__task_set_info_t: interop.StructType<__Request__task_set_info_t>;

export interface __Request__task_set_mach_voucher_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	voucher: mach_msg_port_descriptor_t;
}
export var __Request__task_set_mach_voucher_t: interop.StructType<__Request__task_set_mach_voucher_t>;

export interface __Request__task_set_phys_footprint_limit_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	new_limit: number;
}
export var __Request__task_set_phys_footprint_limit_t: interop.StructType<__Request__task_set_phys_footprint_limit_t>;

export interface __Request__task_set_policy_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	pset: mach_msg_port_descriptor_t;
	NDR: NDR_record_t;
	policy: number;
	baseCnt: number;
	base: interop.Reference<number>;
	limitCnt: number;
	limit: interop.Reference<number>;
	change: number;
}
export var __Request__task_set_policy_t: interop.StructType<__Request__task_set_policy_t>;

export interface __Request__task_set_port_space_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	table_entries: number;
}
export var __Request__task_set_port_space_t: interop.StructType<__Request__task_set_port_space_t>;

export interface __Request__task_set_ras_pc_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	basepc: number;
	boundspc: number;
}
export var __Request__task_set_ras_pc_t: interop.StructType<__Request__task_set_ras_pc_t>;

export interface __Request__task_set_special_port_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	special_port: mach_msg_port_descriptor_t;
	NDR: NDR_record_t;
	which_port: number;
}
export var __Request__task_set_special_port_t: interop.StructType<__Request__task_set_special_port_t>;

export interface __Request__task_set_state_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	flavor: number;
	new_stateCnt: number;
	new_state: interop.Reference<number>;
}
export var __Request__task_set_state_t: interop.StructType<__Request__task_set_state_t>;

export interface __Request__task_suspend2_t {
	Head: mach_msg_header_t;
}
export var __Request__task_suspend2_t: interop.StructType<__Request__task_suspend2_t>;

export interface __Request__task_suspend_t {
	Head: mach_msg_header_t;
}
export var __Request__task_suspend_t: interop.StructType<__Request__task_suspend_t>;

export interface __Request__task_swap_exception_ports_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	new_port: mach_msg_port_descriptor_t;
	NDR: NDR_record_t;
	exception_mask: number;
	behavior: number;
	new_flavor: number;
}
export var __Request__task_swap_exception_ports_t: interop.StructType<__Request__task_swap_exception_ports_t>;

export interface __Request__task_swap_mach_voucher_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	new_voucher: mach_msg_port_descriptor_t;
	old_voucher: mach_msg_port_descriptor_t;
}
export var __Request__task_swap_mach_voucher_t: interop.StructType<__Request__task_swap_mach_voucher_t>;

export interface __Request__task_terminate_t {
	Head: mach_msg_header_t;
}
export var __Request__task_terminate_t: interop.StructType<__Request__task_terminate_t>;

export interface __Request__task_test_async_upcall_propagation_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	port: mach_msg_port_descriptor_t;
	NDR: NDR_record_t;
	qos: number;
	iotier: number;
}
export var __Request__task_test_async_upcall_propagation_t: interop.StructType<__Request__task_test_async_upcall_propagation_t>;

export interface __Request__task_test_sync_upcall_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	port: mach_msg_port_descriptor_t;
}
export var __Request__task_test_sync_upcall_t: interop.StructType<__Request__task_test_sync_upcall_t>;

export interface __Request__task_threads_t {
	Head: mach_msg_header_t;
}
export var __Request__task_threads_t: interop.StructType<__Request__task_threads_t>;

export interface __Request__task_unregister_dyld_image_infos_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	dyld_images: mach_msg_ool_descriptor_t;
	NDR: NDR_record_t;
	dyld_imagesCnt: number;
}
export var __Request__task_unregister_dyld_image_infos_t: interop.StructType<__Request__task_unregister_dyld_image_infos_t>;

export interface __Request__task_wire_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	must_wire: number;
}
export var __Request__task_wire_t: interop.StructType<__Request__task_wire_t>;

export interface __Request__task_zone_info_t {
	Head: mach_msg_header_t;
}
export var __Request__task_zone_info_t: interop.StructType<__Request__task_zone_info_t>;

export interface __Request__thread_abort_safely_t {
	Head: mach_msg_header_t;
}
export var __Request__thread_abort_safely_t: interop.StructType<__Request__thread_abort_safely_t>;

export interface __Request__thread_abort_t {
	Head: mach_msg_header_t;
}
export var __Request__thread_abort_t: interop.StructType<__Request__thread_abort_t>;

export interface __Request__thread_adopt_exception_handler_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	exc_port: mach_msg_port_descriptor_t;
	NDR: NDR_record_t;
	exc_mask: number;
	behavior_mask: number;
	flavor_mask: number;
}
export var __Request__thread_adopt_exception_handler_t: interop.StructType<__Request__thread_adopt_exception_handler_t>;

export interface __Request__thread_assign_default_t {
	Head: mach_msg_header_t;
}
export var __Request__thread_assign_default_t: interop.StructType<__Request__thread_assign_default_t>;

export interface __Request__thread_assign_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	new_set: mach_msg_port_descriptor_t;
}
export var __Request__thread_assign_t: interop.StructType<__Request__thread_assign_t>;

export interface __Request__thread_convert_thread_state_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	direction: number;
	flavor: number;
	in_stateCnt: number;
	in_state: interop.Reference<number>;
	out_stateCnt: number;
}
export var __Request__thread_convert_thread_state_t: interop.StructType<__Request__thread_convert_thread_state_t>;

export interface __Request__thread_create_running_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	flavor: number;
	new_stateCnt: number;
	new_state: interop.Reference<number>;
}
export var __Request__thread_create_running_t: interop.StructType<__Request__thread_create_running_t>;

export interface __Request__thread_create_t {
	Head: mach_msg_header_t;
}
export var __Request__thread_create_t: interop.StructType<__Request__thread_create_t>;

export interface __Request__thread_depress_abort_t {
	Head: mach_msg_header_t;
}
export var __Request__thread_depress_abort_t: interop.StructType<__Request__thread_depress_abort_t>;

export interface __Request__thread_get_assignment_t {
	Head: mach_msg_header_t;
}
export var __Request__thread_get_assignment_t: interop.StructType<__Request__thread_get_assignment_t>;

export interface __Request__thread_get_exception_ports_info_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	exception_mask: number;
}
export var __Request__thread_get_exception_ports_info_t: interop.StructType<__Request__thread_get_exception_ports_info_t>;

export interface __Request__thread_get_exception_ports_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	exception_mask: number;
}
export var __Request__thread_get_exception_ports_t: interop.StructType<__Request__thread_get_exception_ports_t>;

export interface __Request__thread_get_mach_voucher_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	which: number;
}
export var __Request__thread_get_mach_voucher_t: interop.StructType<__Request__thread_get_mach_voucher_t>;

export interface __Request__thread_get_special_port_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	which_port: number;
}
export var __Request__thread_get_special_port_t: interop.StructType<__Request__thread_get_special_port_t>;

export interface __Request__thread_get_state_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	flavor: number;
	old_stateCnt: number;
}
export var __Request__thread_get_state_t: interop.StructType<__Request__thread_get_state_t>;

export interface __Request__thread_info_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	flavor: number;
	thread_info_outCnt: number;
}
export var __Request__thread_info_t: interop.StructType<__Request__thread_info_t>;

export interface __Request__thread_policy_get_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	flavor: number;
	policy_infoCnt: number;
	get_default: number;
}
export var __Request__thread_policy_get_t: interop.StructType<__Request__thread_policy_get_t>;

export interface __Request__thread_policy_set_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	flavor: number;
	policy_infoCnt: number;
	policy_info: interop.Reference<number>;
}
export var __Request__thread_policy_set_t: interop.StructType<__Request__thread_policy_set_t>;

export interface __Request__thread_policy_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	policy: number;
	baseCnt: number;
	base: interop.Reference<number>;
	set_limit: number;
}
export var __Request__thread_policy_t: interop.StructType<__Request__thread_policy_t>;

export interface __Request__thread_resume2_t {
	Head: mach_msg_header_t;
}
export var __Request__thread_resume2_t: interop.StructType<__Request__thread_resume2_t>;

export interface __Request__thread_resume_t {
	Head: mach_msg_header_t;
}
export var __Request__thread_resume_t: interop.StructType<__Request__thread_resume_t>;

export interface __Request__thread_sample_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	reply: mach_msg_port_descriptor_t;
}
export var __Request__thread_sample_t: interop.StructType<__Request__thread_sample_t>;

export interface __Request__thread_set_exception_ports_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	new_port: mach_msg_port_descriptor_t;
	NDR: NDR_record_t;
	exception_mask: number;
	behavior: number;
	new_flavor: number;
}
export var __Request__thread_set_exception_ports_t: interop.StructType<__Request__thread_set_exception_ports_t>;

export interface __Request__thread_set_mach_voucher_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	voucher: mach_msg_port_descriptor_t;
}
export var __Request__thread_set_mach_voucher_t: interop.StructType<__Request__thread_set_mach_voucher_t>;

export interface __Request__thread_set_policy_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	pset: mach_msg_port_descriptor_t;
	NDR: NDR_record_t;
	policy: number;
	baseCnt: number;
	base: interop.Reference<number>;
	limitCnt: number;
	limit: interop.Reference<number>;
}
export var __Request__thread_set_policy_t: interop.StructType<__Request__thread_set_policy_t>;

export interface __Request__thread_set_special_port_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	special_port: mach_msg_port_descriptor_t;
	NDR: NDR_record_t;
	which_port: number;
}
export var __Request__thread_set_special_port_t: interop.StructType<__Request__thread_set_special_port_t>;

export interface __Request__thread_set_state_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	flavor: number;
	new_stateCnt: number;
	new_state: interop.Reference<number>;
}
export var __Request__thread_set_state_t: interop.StructType<__Request__thread_set_state_t>;

export interface __Request__thread_suspend2_t {
	Head: mach_msg_header_t;
}
export var __Request__thread_suspend2_t: interop.StructType<__Request__thread_suspend2_t>;

export interface __Request__thread_suspend_t {
	Head: mach_msg_header_t;
}
export var __Request__thread_suspend_t: interop.StructType<__Request__thread_suspend_t>;

export interface __Request__thread_swap_exception_ports_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	new_port: mach_msg_port_descriptor_t;
	NDR: NDR_record_t;
	exception_mask: number;
	behavior: number;
	new_flavor: number;
}
export var __Request__thread_swap_exception_ports_t: interop.StructType<__Request__thread_swap_exception_ports_t>;

export interface __Request__thread_swap_mach_voucher_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	new_voucher: mach_msg_port_descriptor_t;
	old_voucher: mach_msg_port_descriptor_t;
}
export var __Request__thread_swap_mach_voucher_t: interop.StructType<__Request__thread_swap_mach_voucher_t>;

export interface __Request__thread_terminate_t {
	Head: mach_msg_header_t;
}
export var __Request__thread_terminate_t: interop.StructType<__Request__thread_terminate_t>;

export interface __Request__thread_wire_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	thread: mach_msg_port_descriptor_t;
	NDR: NDR_record_t;
	wired: number;
}
export var __Request__thread_wire_t: interop.StructType<__Request__thread_wire_t>;

export interface __Request__vm_allocate_cpm_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	task: mach_msg_port_descriptor_t;
	NDR: NDR_record_t;
	address: number;
	size: number;
	flags: number;
}
export var __Request__vm_allocate_cpm_t: interop.StructType<__Request__vm_allocate_cpm_t>;

export interface __Request__vm_allocate_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	address: number;
	size: number;
	flags: number;
}
export var __Request__vm_allocate_t: interop.StructType<__Request__vm_allocate_t>;

export interface __Request__vm_behavior_set_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	address: number;
	size: number;
	new_behavior: number;
}
export var __Request__vm_behavior_set_t: interop.StructType<__Request__vm_behavior_set_t>;

export interface __Request__vm_copy_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	source_address: number;
	size: number;
	dest_address: number;
}
export var __Request__vm_copy_t: interop.StructType<__Request__vm_copy_t>;

export interface __Request__vm_deallocate_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	address: number;
	size: number;
}
export var __Request__vm_deallocate_t: interop.StructType<__Request__vm_deallocate_t>;

export interface __Request__vm_inherit_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	address: number;
	size: number;
	new_inheritance: number;
}
export var __Request__vm_inherit_t: interop.StructType<__Request__vm_inherit_t>;

export interface __Request__vm_machine_attribute_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	address: number;
	size: number;
	attribute: number;
	value: number;
}
export var __Request__vm_machine_attribute_t: interop.StructType<__Request__vm_machine_attribute_t>;

export interface __Request__vm_map_64_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	object: mach_msg_port_descriptor_t;
	NDR: NDR_record_t;
	address: number;
	size: number;
	mask: number;
	flags: number;
	offset: number;
	copy: number;
	cur_protection: number;
	max_protection: number;
	inheritance: number;
}
export var __Request__vm_map_64_t: interop.StructType<__Request__vm_map_64_t>;

export interface __Request__vm_map_exec_lockdown_t {
	Head: mach_msg_header_t;
}
export var __Request__vm_map_exec_lockdown_t: interop.StructType<__Request__vm_map_exec_lockdown_t>;

export interface __Request__vm_map_page_query_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	offset: number;
}
export var __Request__vm_map_page_query_t: interop.StructType<__Request__vm_map_page_query_t>;

export interface __Request__vm_map_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	object: mach_msg_port_descriptor_t;
	NDR: NDR_record_t;
	address: number;
	size: number;
	mask: number;
	flags: number;
	offset: number;
	copy: number;
	cur_protection: number;
	max_protection: number;
	inheritance: number;
}
export var __Request__vm_map_t: interop.StructType<__Request__vm_map_t>;

export interface __Request__vm_mapped_pages_info_t {
	Head: mach_msg_header_t;
}
export var __Request__vm_mapped_pages_info_t: interop.StructType<__Request__vm_mapped_pages_info_t>;

export interface __Request__vm_msync_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	address: number;
	size: number;
	sync_flags: number;
}
export var __Request__vm_msync_t: interop.StructType<__Request__vm_msync_t>;

export interface __Request__vm_protect_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	address: number;
	size: number;
	set_maximum: number;
	new_protection: number;
}
export var __Request__vm_protect_t: interop.StructType<__Request__vm_protect_t>;

export interface __Request__vm_purgable_control_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	address: number;
	control: number;
	state: number;
}
export var __Request__vm_purgable_control_t: interop.StructType<__Request__vm_purgable_control_t>;

export interface __Request__vm_read_list_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	data_list: interop.Reference<vm_read_entry>;
	count: number;
}
export var __Request__vm_read_list_t: interop.StructType<__Request__vm_read_list_t>;

export interface __Request__vm_read_overwrite_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	address: number;
	size: number;
	data: number;
}
export var __Request__vm_read_overwrite_t: interop.StructType<__Request__vm_read_overwrite_t>;

export interface __Request__vm_read_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	address: number;
	size: number;
}
export var __Request__vm_read_t: interop.StructType<__Request__vm_read_t>;

export interface __Request__vm_reallocate_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	src: number;
	src_size: number;
	dst: number;
	dst_size: number;
	align_mask: number;
	options: number;
	flags: number;
}
export var __Request__vm_reallocate_t: interop.StructType<__Request__vm_reallocate_t>;

export interface __Request__vm_region_64_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	address: number;
	flavor: number;
	infoCnt: number;
}
export var __Request__vm_region_64_t: interop.StructType<__Request__vm_region_64_t>;

export interface __Request__vm_region_recurse_64_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	address: number;
	nesting_depth: number;
	infoCnt: number;
}
export var __Request__vm_region_recurse_64_t: interop.StructType<__Request__vm_region_recurse_64_t>;

export interface __Request__vm_region_recurse_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	address: number;
	nesting_depth: number;
	infoCnt: number;
}
export var __Request__vm_region_recurse_t: interop.StructType<__Request__vm_region_recurse_t>;

export interface __Request__vm_region_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	address: number;
	flavor: number;
	infoCnt: number;
}
export var __Request__vm_region_t: interop.StructType<__Request__vm_region_t>;

export interface __Request__vm_remap_new_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	src_task: mach_msg_port_descriptor_t;
	NDR: NDR_record_t;
	target_address: number;
	size: number;
	mask: number;
	flags: number;
	src_address: number;
	copy: number;
	cur_protection: number;
	max_protection: number;
	inheritance: number;
}
export var __Request__vm_remap_new_t: interop.StructType<__Request__vm_remap_new_t>;

export interface __Request__vm_remap_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	src_task: mach_msg_port_descriptor_t;
	NDR: NDR_record_t;
	target_address: number;
	size: number;
	mask: number;
	flags: number;
	src_address: number;
	copy: number;
	inheritance: number;
}
export var __Request__vm_remap_t: interop.StructType<__Request__vm_remap_t>;

export interface __Request__vm_wire_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	task: mach_msg_port_descriptor_t;
	NDR: NDR_record_t;
	address: number;
	size: number;
	desired_access: number;
}
export var __Request__vm_wire_t: interop.StructType<__Request__vm_wire_t>;

export interface __Request__vm_write_t {
	Head: mach_msg_header_t;
	msgh_body: mach_msg_body_t;
	data: mach_msg_ool_descriptor_t;
	NDR: NDR_record_t;
	address: number;
	dataCnt: number;
}
export var __Request__vm_write_t: interop.StructType<__Request__vm_write_t>;

export interface __darwin_ucontext64 {
	uc_onstack: number;
	uc_sigmask: number;
	uc_stack: __darwin_sigaltstack;
	uc_link: interop.Pointer | interop.Reference<__darwin_ucontext64> | null;
	uc_mcsize: number;
	uc_mcontext64: interop.Pointer | interop.Reference<__darwin_mcontext64> | null;
}
export var __darwin_ucontext64: interop.StructType<__darwin_ucontext64>;

export function __iconv(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, p3: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, p4: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, p5: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, p6: number, p7: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function __iconv_free_list(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, p2: number): void;

export function __iconv_get_list(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, p3: boolean): number;

export interface __msfilterreq {
	msfr_ifindex: number;
	msfr_fmode: number;
	msfr_nsrcs: number;
	__msfr_align: number;
	msfr_group: sockaddr_storage;
	msfr_srcs: interop.Pointer | interop.Reference<sockaddr_storage> | null;
}
export var __msfilterreq: interop.StructType<__msfilterreq>;

export interface __msqid_ds_new {
	msg_perm: ipc_perm;
	msg_first: number;
	msg_last: number;
	msg_cbytes: number;
	msg_qnum: number;
	msg_qbytes: number;
	msg_lspid: number;
	msg_lrpid: number;
	msg_stime: number;
	msg_pad1: number;
	msg_rtime: number;
	msg_pad2: number;
	msg_ctime: number;
	msg_pad3: number;
	msg_pad4: interop.Reference<number>;
}
export var __msqid_ds_new: interop.StructType<__msqid_ds_new>;

export function __opendir2(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: number): interop.Pointer | interop.Reference<DIR> | null;

export interface __semid_ds_new {
	sem_perm: ipc_perm;
	sem_base: number;
	sem_nsems: number;
	sem_otime: number;
	sem_pad1: number;
	sem_ctime: number;
	sem_pad2: number;
	sem_pad3: interop.Reference<number>;
}
export var __semid_ds_new: interop.StructType<__semid_ds_new>;

export interface __shmid_ds_new {
	shm_perm: ipc_perm;
	shm_segsz: number;
	shm_lpid: number;
	shm_cpid: number;
	shm_nattch: number;
	shm_atime: number;
	shm_dtime: number;
	shm_ctime: number;
	shm_internal: interop.Pointer | interop.Reference<any> | null;
}
export var __shmid_ds_new: interop.StructType<__shmid_ds_new>;

export interface __sockaddr_header {
	sa_len: number;
	sa_family: number;
}
export var __sockaddr_header: interop.StructType<__sockaddr_header>;

export function _host_page_size(host: number, out_page_size: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export interface _inpcb_list_entry {
	le_next: number;
	le_prev: number;
}
export var _inpcb_list_entry: interop.StructType<_inpcb_list_entry>;

export function _kernelrpc_mach_port_allocate_trap(target: number, right: number, name: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function _kernelrpc_mach_port_deallocate_trap(target: number, name: number): number;

export function _kernelrpc_mach_port_destruct_trap(target: number, name: number, srdelta: number, guard: number): number;

export function _kernelrpc_mach_port_extract_member_trap(target: number, name: number, pset: number): number;

export function _kernelrpc_mach_port_get_attributes_trap(target: number, name: number, flavor: number, port_info_out: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, port_info_outCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function _kernelrpc_mach_port_guard_trap(target: number, name: number, guard: number, strict: number): number;

export function _kernelrpc_mach_port_insert_member_trap(target: number, name: number, pset: number): number;

export function _kernelrpc_mach_port_insert_right_trap(target: number, name: number, poly: number, polyPoly: number): number;

export function _kernelrpc_mach_port_mod_refs_trap(target: number, name: number, right: number, delta: number): number;

export function _kernelrpc_mach_port_move_member_trap(target: number, member: number, after: number): number;

export function _kernelrpc_mach_port_request_notification_trap(task: number, name: number, msgid: number, sync: number, notify: number, notifyPoly: number, previous: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function _kernelrpc_mach_port_type_trap(task: number, name: number, ptype: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function _kernelrpc_mach_port_unguard_trap(target: number, name: number, guard: number): number;

export function _kernelrpc_mach_vm_allocate_trap(target: number, addr: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, size: number, flags: number): number;

export function _kernelrpc_mach_vm_deallocate_trap(target: number, address: number, size: number): number;

export function _kernelrpc_mach_vm_map_trap(target: number, address: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, size: number, mask: number, flags: number, cur_protection: number): number;

export function _kernelrpc_mach_vm_protect_trap(target: number, address: number, size: number, set_maximum: number, new_protection: number): number;

export function _kernelrpc_mach_vm_purgable_control_trap(target: number, address: number, control: number, state: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export var _libiconv_version: number;

export interface _pcred {
	pc_lock: interop.Reference<number>;
	pc_ucred: interop.Pointer | interop.Reference<any> | null;
	p_ruid: number;
	p_svuid: number;
	p_rgid: number;
	p_svgid: number;
	p_refcnt: number;
}
export var _pcred: interop.StructType<_pcred>;

export interface _ucred {
	cr_ref: number;
	cr_uid: number;
	cr_ngroups: number;
	cr_groups: interop.Reference<number>;
}
export var _ucred: interop.StructType<_ucred>;

export function accept(p1: number, p2: interop.Pointer | interop.Reference<sockaddr> | ArrayBufferLike | ArrayBufferView | null, p3: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function acl_add_flag_np(flagset_d: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, flag: acl_flag_t): number;

export function acl_add_perm(permset_d: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, perm: acl_perm_t): number;

export function acl_calc_mask(acl_p: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

export function acl_clear_flags_np(flagset_d: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function acl_clear_perms(permset_d: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function acl_copy_entry(dest_d: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, src_d: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function acl_copy_ext(buf_p: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, acl: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number): number;

export function acl_copy_ext_native(buf_p: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, acl: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number): number;

export function acl_copy_int(buf_p: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function acl_copy_int_native(buf_p: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function acl_create_entry(acl_p: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, entry_p: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

export function acl_create_entry_np(acl_p: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, entry_p: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, entry_index: number): number;

export function acl_delete_def_file(path_p: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function acl_delete_entry(acl: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, entry_d: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function acl_delete_flag_np(flagset_d: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, flag: acl_flag_t): number;

export function acl_delete_perm(permset_d: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, perm: acl_perm_t): number;

export function acl_dup(acl: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export const enum acl_entry_id_t {

	ACL_FIRST_ENTRY = 0,

	ACL_NEXT_ENTRY = -1,

	ACL_LAST_ENTRY = -2
}

export const enum acl_flag_t {

	ACL_FLAG_DEFER_INHERIT = 1,

	ACL_FLAG_NO_INHERIT = 131072,

	ACL_ENTRY_INHERITED = 16,

	ACL_ENTRY_FILE_INHERIT = 32,

	ACL_ENTRY_DIRECTORY_INHERIT = 64,

	ACL_ENTRY_LIMIT_INHERIT = 128,

	ACL_ENTRY_ONLY_INHERIT = 256
}

export function acl_free(obj_p: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function acl_from_text(buf_p: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function acl_get_entry(acl: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, entry_id: number, entry_p: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

export function acl_get_fd(fd: number): interop.Pointer | interop.Reference<any> | null;

export function acl_get_fd_np(fd: number, type: acl_type_t): interop.Pointer | interop.Reference<any> | null;

export function acl_get_file(path_p: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, type: acl_type_t): interop.Pointer | interop.Reference<any> | null;

export function acl_get_flag_np(flagset_d: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, flag: acl_flag_t): number;

export function acl_get_flagset_np(obj_p: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, flagset_p: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

export function acl_get_link_np(path_p: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, type: acl_type_t): interop.Pointer | interop.Reference<any> | null;

export function acl_get_perm_np(permset_d: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, perm: acl_perm_t): number;

export function acl_get_permset(entry_d: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, permset_p: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 4.3
 */
export function acl_get_permset_mask_np(entry_d: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, mask_p: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function acl_get_qualifier(entry_d: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function acl_get_tag_type(entry_d: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, tag_type_p: interop.Pointer | interop.Reference<acl_tag_t> | ArrayBufferLike | ArrayBufferView | null): number;

export function acl_init(count: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 4.3
 */
export function acl_maximal_permset_mask_np(mask_p: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export const enum acl_perm_t {

	ACL_READ_DATA = 2,

	ACL_LIST_DIRECTORY = 2,

	ACL_WRITE_DATA = 4,

	ACL_ADD_FILE = 4,

	ACL_EXECUTE = 8,

	ACL_SEARCH = 8,

	ACL_DELETE = 16,

	ACL_APPEND_DATA = 32,

	ACL_ADD_SUBDIRECTORY = 32,

	ACL_DELETE_CHILD = 64,

	ACL_READ_ATTRIBUTES = 128,

	ACL_WRITE_ATTRIBUTES = 256,

	ACL_READ_EXTATTRIBUTES = 512,

	ACL_WRITE_EXTATTRIBUTES = 1024,

	ACL_READ_SECURITY = 2048,

	ACL_WRITE_SECURITY = 4096,

	ACL_CHANGE_OWNER = 8192,

	ACL_SYNCHRONIZE = 1048576
}

export function acl_set_fd(fd: number, acl: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function acl_set_fd_np(fd: number, acl: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, acl_type: acl_type_t): number;

export function acl_set_file(path_p: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, type: acl_type_t, acl: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function acl_set_flagset_np(obj_p: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, flagset_d: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function acl_set_link_np(path_p: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, type: acl_type_t, acl: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function acl_set_permset(entry_d: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, permset_d: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 4.3
 */
export function acl_set_permset_mask_np(entry_d: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, mask: number): number;

export function acl_set_qualifier(entry_d: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, tag_qualifier_p: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function acl_set_tag_type(entry_d: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, tag_type: acl_tag_t): number;

export function acl_size(acl: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export const enum acl_tag_t {

	ACL_UNDEFINED_TAG = 0,

	ACL_EXTENDED_ALLOW = 1,

	ACL_EXTENDED_DENY = 2
}

export function acl_to_text(acl: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len_p: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export const enum acl_type_t {

	ACL_TYPE_EXTENDED = 256,

	ACL_TYPE_ACCESS = 0,

	ACL_TYPE_DEFAULT = 1,

	ACL_TYPE_AFS = 2,

	ACL_TYPE_CODA = 3,

	ACL_TYPE_NTFS = 4,

	ACL_TYPE_NWFS = 5
}

export function acl_valid(acl: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function acl_valid_fd_np(fd: number, type: acl_type_t, acl: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function acl_valid_file_np(path: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, type: acl_type_t, acl: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function acl_valid_link_np(path: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, type: acl_type_t, acl: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function act_get_state(target_act: number, flavor: number, old_state: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, old_stateCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function act_set_state(target_act: number, flavor: number, new_state: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, new_stateCnt: number): number;

export function addr2ascii(p1: number, p2: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __size: number, p4: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export interface addrinfo {
	ai_flags: number;
	ai_family: number;
	ai_socktype: number;
	ai_protocol: number;
	ai_addrlen: number;
	ai_canonname: interop.Pointer | interop.Reference<any> | null;
	ai_addr: interop.Pointer | interop.Reference<sockaddr> | null;
	ai_next: interop.Pointer | interop.Reference<addrinfo> | null;
}
export var addrinfo: interop.StructType<addrinfo>;

export function adjtime(p1: interop.Pointer | interop.Reference<timeval> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<timeval> | ArrayBufferLike | ArrayBufferView | null): number;

export const alphaStage: number;

export function alphasort(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<dirent> | null> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<dirent> | null> | ArrayBufferLike | ArrayBufferView | null): number;

export function ascii2addr(p1: number, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export interface attribute_set_t {
	commonattr: number;
	volattr: number;
	dirattr: number;
	fileattr: number;
	forkattr: number;
}
export var attribute_set_t: interop.StructType<attribute_set_t>;

export interface attrlist {
	bitmapcount: number;
	reserved: number;
	commonattr: number;
	volattr: number;
	dirattr: number;
	fileattr: number;
	forkattr: number;
}
export var attrlist: interop.StructType<attrlist>;

export interface attrreference_t {
	attr_dataoffset: number;
	attr_length: number;
}
export var attrreference_t: interop.StructType<attrreference_t>;

export interface au_evclass_map {
	ec_number: number;
	ec_class: number;
}
export var au_evclass_map: interop.StructType<au_evclass_map>;

export interface au_expire_after {
	age: number;
	size: number;
	op_type: number;
}
export var au_expire_after: interop.StructType<au_expire_after>;

export interface au_mask {
	am_success: number;
	am_failure: number;
}
export var au_mask: interop.StructType<au_mask>;

export interface au_qctrl {
	aq_hiwater: number;
	aq_lowater: number;
	aq_bufsz: number;
	aq_delay: number;
	aq_minfree: number;
}
export var au_qctrl: interop.StructType<au_qctrl>;

export interface au_session {
	as_aia_p: interop.Pointer | interop.Reference<auditinfo_addr> | null;
	as_mask: au_mask;
}
export var au_session: interop.StructType<au_session>;

export interface au_tid {
	port: number;
	machine: number;
}
export var au_tid: interop.StructType<au_tid>;

export interface au_tid_addr {
	at_port: number;
	at_type: number;
	at_addr: interop.Reference<number>;
}
export var au_tid_addr: interop.StructType<au_tid_addr>;

export function audit(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: number): number;

export interface audit_fstat {
	af_filesz: number;
	af_currsz: number;
}
export var audit_fstat: interop.StructType<audit_fstat>;

export const enum audit_session_flags {

	AU_SESSION_FLAG_IS_INITIAL = 1,

	AU_SESSION_FLAG_HAS_GRAPHIC_ACCESS = 16,

	AU_SESSION_FLAG_HAS_TTY = 32,

	AU_SESSION_FLAG_IS_REMOTE = 4096,

	AU_SESSION_FLAG_HAS_CONSOLE_ACCESS = 8192,

	AU_SESSION_FLAG_HAS_AUTHENTICATED = 16384
}

export function audit_session_join(port: number): number;

export function audit_session_port(asid: number, portname: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function audit_session_self(): number;

export interface audit_stat {
	as_version: number;
	as_numevent: number;
	as_generated: number;
	as_nonattrib: number;
	as_kernel: number;
	as_audit: number;
	as_auditctl: number;
	as_enqueue: number;
	as_written: number;
	as_wblocked: number;
	as_rblocked: number;
	as_dropped: number;
	as_totalsize: number;
	as_memused: number;
}
export var audit_stat: interop.StructType<audit_stat>;

export interface audit_token_t {
	val: interop.Reference<number>;
}
export var audit_token_t: interop.StructType<audit_token_t>;

export function auditctl(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export interface auditinfo {
	ai_auid: number;
	ai_mask: au_mask;
	ai_termid: au_tid;
	ai_asid: number;
}
export var auditinfo: interop.StructType<auditinfo>;

export interface auditinfo_addr {
	ai_auid: number;
	ai_mask: au_mask;
	ai_termid: au_tid_addr;
	ai_asid: number;
	ai_flags: number;
}
export var auditinfo_addr: interop.StructType<auditinfo_addr>;

export function auditon(p1: number, p2: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: number): number;

export interface auditpinfo {
	ap_pid: number;
	ap_auid: number;
	ap_mask: au_mask;
	ap_termid: au_tid;
	ap_asid: number;
}
export var auditpinfo: interop.StructType<auditpinfo>;

export interface auditpinfo_addr {
	ap_pid: number;
	ap_auid: number;
	ap_mask: au_mask;
	ap_termid: au_tid_addr;
	ap_asid: number;
	ap_flags: number;
}
export var auditpinfo_addr: interop.StructType<auditpinfo_addr>;

export var averunnable: loadavg;

/**
 * @since 2.0
 */
export function backtrace(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, __size: number): number;

/**
 * @since 15.0
 */
export function backtrace_async(array: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, length: number, task_id: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 12.0
 */
export function backtrace_from_fp(startfp: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, array: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, size: number): number;

/**
 * @since 12.0
 */
export function backtrace_image_offsets(array: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, image_offsets: interop.Pointer | interop.Reference<image_offset> | ArrayBufferLike | ArrayBufferView | null, size: number): void;

/**
 * @since 2.0
 */
export function backtrace_symbols(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, __size: number): interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null;

/**
 * @since 2.0
 */
export function backtrace_symbols_fd(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, __size: number, p3: number): void;

export function basename(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 10.0
 */
export function basename_r(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export const betaStage: number;

export function bind(p1: number, p2: interop.Pointer | interop.Reference<sockaddr> | ArrayBufferLike | ArrayBufferView | null, p3: number): number;

export function bindresvport(p1: number, p2: interop.Pointer | interop.Reference<sockaddr_in> | ArrayBufferLike | ArrayBufferView | null): number;

export function bindresvport_sa(p1: number, p2: interop.Pointer | interop.Reference<sockaddr> | ArrayBufferLike | ArrayBufferView | null): number;

export const bold: number;

export var bootstrap_port: number;

export function cfgetispeed(p1: interop.Pointer | interop.Reference<termios> | ArrayBufferLike | ArrayBufferView | null): number;

export function cfgetospeed(p1: interop.Pointer | interop.Reference<termios> | ArrayBufferLike | ArrayBufferView | null): number;

export function cfmakeraw(p1: interop.Pointer | interop.Reference<termios> | ArrayBufferLike | ArrayBufferView | null): void;

export function cfsetispeed(p1: interop.Pointer | interop.Reference<termios> | ArrayBufferLike | ArrayBufferView | null, p2: number): number;

export function cfsetospeed(p1: interop.Pointer | interop.Reference<termios> | ArrayBufferLike | ArrayBufferView | null, p2: number): number;

export function cfsetspeed(p1: interop.Pointer | interop.Reference<termios> | ArrayBufferLike | ArrayBufferView | null, p2: number): number;

export function chflags(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: number): number;

export function chmod(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: number): number;

export function chmodx_np(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function clock_alarm(clock_serv: number, alarm_type: number, alarm_time: mach_timespec, alarm_port: number): number;

export function clock_alarm_reply(alarm_port: number, alarm_portPoly: number, alarm_code: number, alarm_type: number, alarm_time: mach_timespec): number;

export function clock_get_attributes(clock_serv: number, flavor: number, clock_attr: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, clock_attrCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function clock_get_res(p1: number, p2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function clock_get_time(clock_serv: number, cur_time: interop.Pointer | interop.Reference<mach_timespec> | ArrayBufferLike | ArrayBufferView | null): number;

export function clock_set_attributes(clock_ctrl: number, flavor: number, clock_attr: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, clock_attrCnt: number): number;

export function clock_set_res(p1: number, p2: number): number;

export function clock_set_time(clock_ctrl: number, new_time: mach_timespec): number;

export function clock_sleep(p1: number, p2: number, p3: mach_timespec, p4: interop.Pointer | interop.Reference<mach_timespec> | ArrayBufferLike | ArrayBufferView | null): number;

export function clock_sleep_trap(clock_name: number, sleep_type: number, sleep_sec: number, sleep_nsec: number, wakeup_time: interop.Pointer | interop.Reference<mach_timespec> | ArrayBufferLike | ArrayBufferView | null): number;

export interface clockinfo {
	hz: number;
	tick: number;
	tickadj: number;
	stathz: number;
	profhz: number;
}
export var clockinfo: interop.StructType<clockinfo>;

/**
 * @since 10.0
 */
export function clonefile(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: number): number;

/**
 * @since 10.0
 */
export function clonefileat(p1: number, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: number, p4: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p5: number): number;

export function closedir(p1: interop.Pointer | interop.Reference<DIR> | ArrayBufferLike | ArrayBufferView | null): number;

export function closelog(): void;

export interface cmsghdr {
	cmsg_len: number;
	cmsg_level: number;
	cmsg_type: number;
}
export var cmsghdr: interop.StructType<cmsghdr>;

export const condense: number;

export function connect(p1: number, p2: interop.Pointer | interop.Reference<sockaddr> | ArrayBufferLike | ArrayBufferView | null, p3: number): number;

/**
 * @since 9.0
 */
export function connectx(p1: number, p2: interop.Pointer | interop.Reference<sa_endpoints_t> | ArrayBufferLike | ArrayBufferView | null, p3: number, p4: number, p5: interop.Pointer | interop.Reference<iovec> | ArrayBufferLike | ArrayBufferView | null, p6: number, p7: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, p8: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function copyfile(from: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, to: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, state: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, flags: number): number;

export function copyfile_state_alloc(): interop.Pointer | interop.Reference<any> | null;

export function copyfile_state_free(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function copyfile_state_get(s: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, flag: number, dst: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function copyfile_state_set(s: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, flag: number, src: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function creat(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: number): number;

export const enum cryptex_auth_type_t {

	CRYPTEX1_AUTH_ENV_GENERIC = 4,

	CRYPTEX1_AUTH_ENV_GENERIC_SUPPLEMENTAL = 5,

	CRYPTEX_AUTH_PDI_NONCE = 6,

	CRYPTEX_AUTH_MOBILE_ASSET = 8,

	CRYPTEX_AUTH_MOBILE_ASSET_WITH_CODE = 9,

	CRYPTEX_AUTH_MAX = 9
}

export interface ctlname {
	ctl_name: interop.Pointer | interop.Reference<any> | null;
	ctl_type: number;
}
export var ctlname: interop.StructType<ctlname>;

export interface datum {
	dptr: interop.Pointer | interop.Reference<any> | null;
	dsize: number;
}
export var datum: interop.StructType<datum>;

export function dbm_clearerr(p1: interop.Pointer | interop.Reference<DBM> | ArrayBufferLike | ArrayBufferView | null): number;

export function dbm_close(p1: interop.Pointer | interop.Reference<DBM> | ArrayBufferLike | ArrayBufferView | null): void;

export function dbm_delete(p1: interop.Pointer | interop.Reference<DBM> | ArrayBufferLike | ArrayBufferView | null, p2: datum): number;

export function dbm_dirfno(p1: interop.Pointer | interop.Reference<DBM> | ArrayBufferLike | ArrayBufferView | null): number;

export function dbm_error(p1: interop.Pointer | interop.Reference<DBM> | ArrayBufferLike | ArrayBufferView | null): number;

export function dbm_fetch(p1: interop.Pointer | interop.Reference<DBM> | ArrayBufferLike | ArrayBufferView | null, p2: datum): datum;

export function dbm_firstkey(p1: interop.Pointer | interop.Reference<DBM> | ArrayBufferLike | ArrayBufferView | null): datum;

export function dbm_forder(p1: interop.Pointer | interop.Reference<DBM> | ArrayBufferLike | ArrayBufferView | null, p2: datum): number;

export function dbm_nextkey(p1: interop.Pointer | interop.Reference<DBM> | ArrayBufferLike | ArrayBufferView | null): datum;

export function dbm_open(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: number, p3: number): interop.Pointer | interop.Reference<DBM> | null;

export function dbm_store(p1: interop.Pointer | interop.Reference<DBM> | ArrayBufferLike | ArrayBufferView | null, p2: datum, p3: datum, p4: number): number;

export function debug_control_port_for_pid(target_tport: number, pid: number, t: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export const developStage: number;

export interface dirent {
	d_ino: number;
	d_seekoff: number;
	d_reclen: number;
	d_namlen: number;
	d_type: number;
	d_name: interop.Reference<number>;
}
export var dirent: interop.StructType<dirent>;

/**
 * @since 6.0
 */
export function dirfd(dirp: interop.Pointer | interop.Reference<DIR> | ArrayBufferLike | ArrayBufferView | null): number;

export function dirname(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 10.0
 */
export function dirname_r(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 9.0
 */
export function disconnectx(p1: number, p2: number, p3: number): number;

export interface diskextent {
	startblock: number;
	blockcount: number;
}
export var diskextent: interop.StructType<diskextent>;

export function dladdr(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<Dl_info> | ArrayBufferLike | ArrayBufferView | null): number;

export function dlclose(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function dlerror(): interop.Pointer | interop.Reference<any> | null;

export function dlopen(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 2.0
 */
export function dlopen_preflight(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): boolean;

export function dlsym(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export interface dqblk {
	dqb_bhardlimit: number;
	dqb_bsoftlimit: number;
	dqb_curbytes: number;
	dqb_ihardlimit: number;
	dqb_isoftlimit: number;
	dqb_curinodes: number;
	dqb_btime: number;
	dqb_itime: number;
	dqb_id: number;
	dqb_spare: interop.Reference<number>;
}
export var dqblk: interop.StructType<dqblk>;

export interface dqfilehdr {
	dqh_magic: number;
	dqh_version: number;
	dqh_maxentries: number;
	dqh_entrycnt: number;
	dqh_flags: number;
	dqh_chktime: number;
	dqh_btime: number;
	dqh_itime: number;
	dqh_string: interop.Reference<number>;
	dqh_spare: interop.Reference<number>;
}
export var dqfilehdr: interop.StructType<dqfilehdr>;

export function dqhashshift(p1: number): number;

export interface dyld_kernel_image_info {
	uuid: interop.Reference<number>;
	fsobjid: fsobj_id_t;
	fsid: fsid_t;
	load_addr: number;
}
export var dyld_kernel_image_info: interop.StructType<dyld_kernel_image_info>;

export interface dyld_kernel_process_info {
	cache_image_info: dyld_kernel_image_info;
	timestamp: number;
	imageCount: number;
	initialImageCount: number;
	dyldState: number;
	no_cache: number;
	private_cache: number;
}
export var dyld_kernel_process_info: interop.StructType<dyld_kernel_process_info>;

export const eNoteExitReparentedDeprecated: number;

export const eNoteReapDeprecated: number;

export function endfsent(): void;

export function endgrent(): void;

export function endhostent(): void;

export function endnetent(): void;

export function endnetgrent(): void;

export function endprotoent(): void;

export function endpwent(): void;

export function endrpcent(): void;

export function endservent(): void;

export function endutxent(): void;

/**
 * @since 2.0
 */
export function endutxent_wtmp(): void;

export interface eproc {
	e_paddr: interop.Pointer | interop.Reference<any> | null;
	e_sess: interop.Pointer | interop.Reference<any> | null;
	e_pcred: _pcred;
	e_ucred: _ucred;
	e_vm: vmspace;
	e_ppid: number;
	e_pgid: number;
	e_jobc: number;
	e_tdev: number;
	e_tpgid: number;
	e_tsess: interop.Pointer | interop.Reference<any> | null;
	e_wmesg: interop.Reference<number>;
	e_xsize: number;
	e_xrssize: number;
	e_xccount: number;
	e_xswrss: number;
	e_flag: number;
	e_login: interop.Reference<number>;
	e_spare: interop.Reference<number>;
}
export var eproc: interop.StructType<eproc>;

export function err_set_exit(p1: interop.FunctionReference<(p1: number) => void> | null): void;

/**
 * @since 3.2
 */
export function err_set_exit_b(p1: (p1: number) => void | null): void;

export function err_set_file(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function etap_trace_thread(target_act: number, trace_status: number): number;

export interface ether_addr_t {
	octet: interop.Reference<number>;
}
export var ether_addr_t: interop.StructType<ether_addr_t>;

export function ether_aton(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<ether_addr_t> | null;

export interface ether_header_t {
	ether_dhost: interop.Reference<number>;
	ether_shost: interop.Reference<number>;
	ether_type: number;
}
export var ether_header_t: interop.StructType<ether_header_t>;

export function ether_hostton(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<ether_addr_t> | ArrayBufferLike | ArrayBufferView | null): number;

export function ether_line(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<ether_addr_t> | ArrayBufferLike | ArrayBufferView | null, p3: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function ether_ntoa(p1: interop.Pointer | interop.Reference<ether_addr_t> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function ether_ntohost(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<ether_addr_t> | ArrayBufferLike | ArrayBufferView | null): number;

export function exception_raise(exception_port: number, thread: number, task: number, exception: number, code: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, codeCnt: number): number;

export function exception_raise_state(exception_port: number, exception: number, code: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, codeCnt: number, flavor: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, old_state: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, old_stateCnt: number, new_state: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, new_stateCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function exception_raise_state_identity(exception_port: number, thread: number, task: number, exception: number, code: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, codeCnt: number, flavor: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, old_state: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, old_stateCnt: number, new_state: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, new_stateCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export const extend: number;

export interface fasttrap_machtp_t {
	ftmt_instr: interop.Reference<number>;
	ftmt_size: number;
	ftmt_ripmode: number;
	ftmt_modrm: number;
	ftmt_type: number;
	ftmt_code: number;
	ftmt_base: number;
	ftmt_index: number;
	ftmt_scale: number;
	ftmt_segment: number;
	ftmt_dest: number;
	ftmt_installed: number;
	ftmt_retired: number;
}
export var fasttrap_machtp_t: interop.StructType<fasttrap_machtp_t>;

export interface fattributiontag_t {
	ft_flags: number;
	ft_hash: number;
	ft_attribution_name: interop.Reference<number>;
}
export var fattributiontag_t: interop.StructType<fattributiontag_t>;

export interface fchecklv_t {
	lv_file_start: number;
	lv_error_message_size: number;
	lv_error_message: interop.Pointer | interop.Reference<any> | null;
}
export var fchecklv_t: interop.StructType<fchecklv_t>;

export function fchflags(p1: number, p2: number): number;

/**
 * @since 27.0
 */
export function fchflagsat(p1: number, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: number, p4: number): number;

export function fchmod(p1: number, p2: number): number;

/**
 * @since 8.0
 */
export function fchmodat(p1: number, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: number, p4: number): number;

export function fchmodx_np(p1: number, p2: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 10.0
 */
export function fclonefileat(p1: number, p2: number, p3: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p4: number): number;

export function fcopyfile(from_fd: number, to_fd: number, p3: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, flags: number): number;

/**
 * @since 26.4
 */
export function fdclosedir(p1: interop.Pointer | interop.Reference<DIR> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 8.0
 */
export function fdopendir(p1: number): interop.Pointer | interop.Reference<DIR> | null;

/**
 * @since 26.4
 */
export function fdscandir(p1: number, p2: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<dirent> | null> | null> | ArrayBufferLike | ArrayBufferView | null, p3: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<dirent> | null) => number>, p4: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<dirent> | null> | null, p2: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<dirent> | null> | null) => number>): number;

/**
 * @since 26.4
 */
export function fdscandir_b(p1: number, p2: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<dirent> | null> | null> | ArrayBufferLike | ArrayBufferView | null, p3: (p1: interop.Pointer | interop.Reference<dirent> | null) => number, p4: (p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<dirent> | null> | null, p2: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<dirent> | null> | null) => number): number;

export interface fgetsigsinfo_t {
	fg_file_start: number;
	fg_info_request: number;
	fg_sig_is_platform: number;
}
export var fgetsigsinfo_t: interop.StructType<fgetsigsinfo_t>;

export function fgetxattr(fd: number, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number, position: number, options: number): number;

export interface fhandle {
	fh_len: number;
	fh_data: interop.Reference<number>;
}
export var fhandle: interop.StructType<fhandle>;

export function fhopen(p1: interop.Pointer | interop.Reference<fhandle> | ArrayBufferLike | ArrayBufferView | null, p2: number): number;

/**
 * @since 4.3
 */
export function fileport_makefd(p1: number): number;

/**
 * @since 4.3
 */
export function fileport_makeport(p1: number, p2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function filesec_dup(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function filesec_free(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function filesec_get_property(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: filesec_property_t, p3: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function filesec_init(): interop.Pointer | interop.Reference<any> | null;

export const enum filesec_property_t {

	FILESEC_OWNER = 1,

	FILESEC_GROUP = 2,

	FILESEC_UUID = 3,

	FILESEC_MODE = 4,

	FILESEC_ACL = 5,

	FILESEC_GRPUUID = 6,

	FILESEC_ACL_RAW = 100,

	FILESEC_ACL_ALLOCSIZE = 101
}

export function filesec_query_property(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: filesec_property_t, p3: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function filesec_set_property(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: filesec_property_t, p3: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 3.2
 */
export function filesec_unset_property(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: filesec_property_t): number;

export const finalStage: number;

export function flistxattr(fd: number, namebuff: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number, options: number): number;

export function flock(p1: number, p2: number): number;

export interface flockStruct {
	l_start: number;
	l_len: number;
	l_pid: number;
	l_type: number;
	l_whence: number;
}
export var flockStruct: interop.StructType<flockStruct>;

export interface flocktimeout {
	fl: flockStruct;
	timeout: timespec;
}
export var flocktimeout: interop.StructType<flocktimeout>;

/**
 * @since 11.0
 */
export function fmount(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: number, p3: number, p4: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function fmtmsg(p1: number, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: number, p4: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p5: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p6: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function fnmatch(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: number): number;

export function forkpty(p1: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: interop.Pointer | interop.Reference<termios> | ArrayBufferLike | ArrayBufferView | null, p4: interop.Pointer | interop.Reference<winsize> | ArrayBufferLike | ArrayBufferView | null): number;

export function fparseln(p1: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, p3: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, p4: interop.Reference<number>, p5: number): interop.Pointer | interop.Reference<any> | null;

export interface fpunchhole_t {
	fp_flags: number;
	reserved: number;
	fp_offset: number;
	fp_length: number;
}
export var fpunchhole_t: interop.StructType<fpunchhole_t>;

export function freeaddrinfo(p1: interop.Pointer | interop.Reference<addrinfo> | ArrayBufferLike | ArrayBufferView | null): void;

export function freehostent(p1: interop.Pointer | interop.Reference<hostent> | ArrayBufferLike | ArrayBufferView | null): void;

export function freeifaddrs(p1: interop.Pointer | interop.Reference<ifaddrs> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 4.3
 */
export function freeifmaddrs(p1: interop.Pointer | interop.Reference<ifmaddrs> | ArrayBufferLike | ArrayBufferView | null): void;

export function fremovexattr(fd: number, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, options: number): number;

export function fsetxattr(fd: number, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number, position: number, options: number): number;

/**
 * @since 11.0
 */
export function fsgetpath(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: number, p3: interop.Pointer | interop.Reference<fsid_t> | ArrayBufferLike | ArrayBufferView | null, p4: number): number;

export interface fsid_t {
	val: interop.Reference<number>;
}
export var fsid_t: interop.StructType<fsid_t>;

export interface fsignatures_t {
	fs_file_start: number;
	fs_blob_start: interop.Pointer | interop.Reference<any> | null;
	fs_blob_size: number;
	fs_fsignatures_size: number;
	fs_cdhash: interop.Reference<number>;
	fs_hash_type: number;
}
export var fsignatures_t: interop.StructType<fsignatures_t>;

export interface fsobj_id_t {
	fid_objno: number;
	fid_generation: number;
}
export var fsobj_id_t: interop.StructType<fsobj_id_t>;

export interface fspecread_t {
	fsr_flags: number;
	reserved: number;
	fsr_offset: number;
	fsr_length: number;
}
export var fspecread_t: interop.StructType<fspecread_t>;

export interface fssearchblock {
	returnattrs: interop.Pointer | interop.Reference<attrlist> | null;
	returnbuffer: interop.Pointer | interop.Reference<any> | null;
	returnbuffersize: number;
	maxmatches: number;
	timelimit: timeval;
	searchparams1: interop.Pointer | interop.Reference<any> | null;
	sizeofsearchparams1: number;
	searchparams2: interop.Pointer | interop.Reference<any> | null;
	sizeofsearchparams2: number;
	searchattrs: attrlist;
}
export var fssearchblock: interop.StructType<fssearchblock>;

export interface fstab {
	fs_spec: interop.Pointer | interop.Reference<any> | null;
	fs_file: interop.Pointer | interop.Reference<any> | null;
	fs_vfstype: interop.Pointer | interop.Reference<any> | null;
	fs_mntops: interop.Pointer | interop.Reference<any> | null;
	fs_type: interop.Pointer | interop.Reference<any> | null;
	fs_freq: number;
	fs_passno: number;
}
export var fstab: interop.StructType<fstab>;

export function fstat(p1: number, p2: interop.Pointer | interop.Reference<statStruct> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 8.0
 */
export function fstatat(p1: number, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: interop.Pointer | interop.Reference<statStruct> | ArrayBufferLike | ArrayBufferView | null, p4: number): number;

export function fstatfs(p1: number, p2: interop.Pointer | interop.Reference<statfsStruct> | ArrayBufferLike | ArrayBufferView | null): number;

export function fstatvfs(p1: number, p2: interop.Pointer | interop.Reference<statvfsStruct> | ArrayBufferLike | ArrayBufferView | null): number;

export function fstatx_np(p1: number, p2: interop.Pointer | interop.Reference<statStruct> | ArrayBufferLike | ArrayBufferView | null, p3: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export interface fstore_t {
	fst_flags: number;
	fst_posmode: number;
	fst_offset: number;
	fst_length: number;
	fst_bytesalloc: number;
}
export var fstore_t: interop.StructType<fstore_t>;

export interface fsupplement_t {
	fs_file_start: number;
	fs_blob_start: number;
	fs_blob_size: number;
	fs_orig_fd: number;
}
export var fsupplement_t: interop.StructType<fsupplement_t>;

export function ftime(p1: interop.Pointer | interop.Reference<timeb> | ArrayBufferLike | ArrayBufferView | null): number;

export function ftok(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: number): number;

export interface ftrimactivefile_t {
	fta_offset: number;
	fta_length: number;
}
export var ftrimactivefile_t: interop.StructType<ftrimactivefile_t>;

export function ftw(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<statStruct> | null, p3: number) => number>, p3: number): number;

/**
 * @since 19.0
 */
export function funmount(p1: number, p2: number): number;

/**
 * @since 11.0
 */
export function futimens(__fd: number, __times: interop.Reference<timespec>): number;

export function futimes(p1: number, p2: interop.Pointer | interop.Reference<timeval> | ArrayBufferLike | ArrayBufferView | null): number;

export function gai_strerror(p1: number): interop.Pointer | interop.Reference<any> | null;

export function getaddrinfo(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: interop.Pointer | interop.Reference<addrinfo> | ArrayBufferLike | ArrayBufferView | null, p4: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<addrinfo> | null> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 * @deprecated 6.0
 */
export function getaudit(p1: interop.Pointer | interop.Reference<auditinfo> | ArrayBufferLike | ArrayBufferView | null): number;

export function getaudit_addr(p1: interop.Pointer | interop.Reference<auditinfo_addr> | ArrayBufferLike | ArrayBufferView | null, p2: number): number;

export function getauid(p1: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function getdirentries(p1: number, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __nbytes: number, p4: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function getfh(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<fhandle> | ArrayBufferLike | ArrayBufferView | null): number;

export function getfsent(): interop.Pointer | interop.Reference<fstab> | null;

export function getfsfile(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<fstab> | null;

export function getfsspec(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<fstab> | null;

export function getfsstat(p1: interop.Pointer | interop.Reference<statfsStruct> | ArrayBufferLike | ArrayBufferView | null, p2: number, p3: number): number;

export function getgrent(): interop.Pointer | interop.Reference<group> | null;

export function getgrgid(p1: number): interop.Pointer | interop.Reference<group> | null;

export function getgrgid_r(p1: number, p2: interop.Pointer | interop.Reference<group> | ArrayBufferLike | ArrayBufferView | null, p3: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p4: number, p5: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<group> | null> | ArrayBufferLike | ArrayBufferView | null): number;

export function getgrnam(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<group> | null;

export function getgrnam_r(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<group> | ArrayBufferLike | ArrayBufferView | null, p3: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p4: number, p5: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<group> | null> | ArrayBufferLike | ArrayBufferView | null): number;

export function getgruuid(p1: interop.Reference<number>): interop.Pointer | interop.Reference<group> | null;

export function getgruuid_r(p1: interop.Reference<number>, p2: interop.Pointer | interop.Reference<group> | ArrayBufferLike | ArrayBufferView | null, p3: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p4: number, p5: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<group> | null> | ArrayBufferLike | ArrayBufferView | null): number;

export function gethostbyaddr(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: number, p3: number): interop.Pointer | interop.Reference<hostent> | null;

export function gethostbyname(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<hostent> | null;

export function gethostbyname2(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: number): interop.Pointer | interop.Reference<hostent> | null;

export function gethostent(): interop.Pointer | interop.Reference<hostent> | null;

export function getifaddrs(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<ifaddrs> | null> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 4.3
 */
export function getifmaddrs(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<ifmaddrs> | null> | ArrayBufferLike | ArrayBufferView | null): number;

export function getipnodebyaddr(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: number, p3: number, p4: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<hostent> | null;

export function getipnodebyname(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: number, p3: number, p4: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<hostent> | null;

/**
 * @since 4.3
 */
export function getipv4sourcefilter(p1: number, p2: in_addr, p3: in_addr, p4: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, p5: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, p6: interop.Pointer | interop.Reference<in_addr> | ArrayBufferLike | ArrayBufferView | null): number;

export function getitimer(p1: number, p2: interop.Pointer | interop.Reference<itimerval> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function getlastlogx(p1: number, p2: interop.Pointer | interop.Reference<lastlogx> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<lastlogx> | null;

/**
 * @since 2.0
 */
export function getlastlogxbyname(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<lastlogx> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<lastlogx> | null;

export function getmntinfo(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<statfsStruct> | null> | ArrayBufferLike | ArrayBufferView | null, p2: number): number;

/**
 * @since 11.0
 */
export function getmntinfo_r_np(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<statfsStruct> | null> | ArrayBufferLike | ArrayBufferView | null, p2: number): number;

export function getnameinfo(p1: interop.Pointer | interop.Reference<sockaddr> | ArrayBufferLike | ArrayBufferView | null, p2: number, p3: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p4: number, p5: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p6: number, p7: number): number;

export function getnetbyaddr(p1: number, p2: number): interop.Pointer | interop.Reference<netent> | null;

export function getnetbyname(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<netent> | null;

export function getnetent(): interop.Pointer | interop.Reference<netent> | null;

export function getnetgrent(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, p3: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

export function getopt(__argc: number, p2: interop.Reference<interop.Pointer | interop.Reference<any> | null>, p3: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function getopt_long(__argc: number, p2: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, p3: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p4: interop.Pointer | interop.Reference<option> | ArrayBufferLike | ArrayBufferView | null, p5: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function getopt_long_only(__argc: number, p2: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, p3: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p4: interop.Pointer | interop.Reference<option> | ArrayBufferLike | ArrayBufferView | null, p5: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function getpeername(p1: number, p2: interop.Pointer | interop.Reference<sockaddr> | ArrayBufferLike | ArrayBufferView | null, p3: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function getprotobyname(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<protoent> | null;

export function getprotobynumber(p1: number): interop.Pointer | interop.Reference<protoent> | null;

export function getprotoent(): interop.Pointer | interop.Reference<protoent> | null;

export function getpwent(): interop.Pointer | interop.Reference<passwd> | null;

export function getpwnam(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<passwd> | null;

export function getpwnam_r(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<passwd> | ArrayBufferLike | ArrayBufferView | null, p3: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p4: number, p5: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<passwd> | null> | ArrayBufferLike | ArrayBufferView | null): number;

export function getpwuid(p1: number): interop.Pointer | interop.Reference<passwd> | null;

export function getpwuid_r(p1: number, p2: interop.Pointer | interop.Reference<passwd> | ArrayBufferLike | ArrayBufferView | null, p3: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p4: number, p5: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<passwd> | null> | ArrayBufferLike | ArrayBufferView | null): number;

export function getpwuuid(p1: interop.Reference<number>): interop.Pointer | interop.Reference<passwd> | null;

export function getpwuuid_r(p1: interop.Reference<number>, p2: interop.Pointer | interop.Reference<passwd> | ArrayBufferLike | ArrayBufferView | null, p3: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p4: number, p5: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<passwd> | null> | ArrayBufferLike | ArrayBufferView | null): number;

export function getrpcbyname(name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<rpcent> | null;

export function getrpcbynumber(number: number): interop.Pointer | interop.Reference<rpcent> | null;

export function getrpcent(): interop.Pointer | interop.Reference<rpcent> | null;

export function getservbyname(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<servent> | null;

export function getservbyport(p1: number, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<servent> | null;

export function getservent(): interop.Pointer | interop.Reference<servent> | null;

export function getsockname(p1: number, p2: interop.Pointer | interop.Reference<sockaddr> | ArrayBufferLike | ArrayBufferView | null, p3: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function getsockopt(p1: number, p2: number, p3: number, p4: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p5: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 4.3
 */
export function getsourcefilter(p1: number, p2: number, p3: interop.Pointer | interop.Reference<sockaddr> | ArrayBufferLike | ArrayBufferView | null, p4: number, p5: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, p6: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, p7: interop.Pointer | interop.Reference<sockaddr_storage> | ArrayBufferLike | ArrayBufferView | null): number;

export function gettimeofday(p1: interop.Pointer | interop.Reference<timeval> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 27.0
 */
export function getumask(): number;

export function getutxent(): interop.Pointer | interop.Reference<utmpx> | null;

/**
 * @since 2.0
 */
export function getutxent_wtmp(): interop.Pointer | interop.Reference<utmpx> | null;

export function getutxid(p1: interop.Pointer | interop.Reference<utmpx> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<utmpx> | null;

export function getutxline(p1: interop.Pointer | interop.Reference<utmpx> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<utmpx> | null;

export function getvfsbyname(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<vfsconf> | ArrayBufferLike | ArrayBufferView | null): number;

export function getxattr(path: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number, position: number, options: number): number;

export interface gpu_energy_data {
	task_gpu_utilisation: number;
	task_gpu_stat_reserved0: number;
	task_gpu_stat_reserved1: number;
	task_gpu_stat_reserved2: number;
}
export var gpu_energy_data: interop.StructType<gpu_energy_data>;

export const enum graftdmg_type_t {

	GRAFTDMG_CRYPTEX_BOOT = 1,

	GRAFTDMG_CRYPTEX_PREBOOT = 2,

	GRAFTDMG_CRYPTEX_DOWNLEVEL = 3,

	GRAFTDMG_CRYPTEX_AUTH_ENV_GENERIC = 4,

	GRAFTDMG_CRYPTEX_PDI_NONCE = 6,

	GRAFTDMG_CRYPTEX_EFFECTIVE_AP = 7,

	GRAFTDMG_CRYPTEX_MOBILE_ASSET = 8,

	GRAFTDMG_CRYPTEX_MOBILE_ASSET_WITH_CODE = 9,

	GRAFTDMG_CRYPTEX_MAX = 9
}

export interface group {
	gr_name: interop.Pointer | interop.Reference<any> | null;
	gr_passwd: interop.Pointer | interop.Reference<any> | null;
	gr_gid: number;
	gr_mem: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null;
}
export var group: interop.StructType<group>;

export function group_from_gid(p1: number, p2: number): interop.Pointer | interop.Reference<any> | null;

export interface group_req {
	gr_interface: number;
	gr_group: sockaddr_storage;
}
export var group_req: interop.StructType<group_req>;

export interface group_source_req {
	gsr_interface: number;
	gsr_group: sockaddr_storage;
	gsr_source: sockaddr_storage;
}
export var group_source_req: interop.StructType<group_source_req>;

export var h_errno: number;

export interface hash_info_bucket_t {
	hib_count: number;
}
export var hash_info_bucket_t: interop.StructType<hash_info_bucket_t>;

export function hcreate(p1: number): number;

export function hdestroy(): void;

export function herror(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export interface host_basic_info {
	max_cpus: number;
	avail_cpus: number;
	memory_size: number;
	cpu_type: number;
	cpu_subtype: number;
	cpu_threadtype: number;
	physical_cpu: number;
	physical_cpu_max: number;
	logical_cpu: number;
	logical_cpu_max: number;
	max_mem: number;
}
export var host_basic_info: interop.StructType<host_basic_info>;

export interface host_can_has_debugger_info {
	can_has_debugger: number;
}
export var host_can_has_debugger_info: interop.StructType<host_can_has_debugger_info>;

export function host_check_multiuser_mode(host: number, multiuser_mode: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export interface host_cpu_counters_info {
	user_time_mach: number;
	system_time_mach: number;
	idle_time_mach: number;
	cycles: number;
	instructions: number;
	energy_nj: number;
}
export var host_cpu_counters_info: interop.StructType<host_cpu_counters_info>;

export interface host_cpu_load_info {
	cpu_ticks: interop.Reference<number>;
}
export var host_cpu_load_info: interop.StructType<host_cpu_load_info>;

export function host_create_mach_voucher(host: number, recipes: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, recipesCnt: number, voucher: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function host_create_mach_voucher_trap(host: number, recipes: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, recipes_size: number, voucher: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function host_default_memory_manager(host_priv: number, default_manager: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, cluster_size: number): number;

export function host_get_UNDServer(host: number, server: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function host_get_atm_diagnostic_flag(host: number, diagnostic_flag: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function host_get_boot_info(host_priv: number, boot_info: interop.Reference<number>): number;

export function host_get_clock_control(host_priv: number, clock_id: number, clock_ctrl: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function host_get_clock_service(host: number, clock_id: number, clock_serv: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function host_get_exception_ports(host_priv: number, exception_mask: number, masks: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, masksCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, old_handlers: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, old_behaviors: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, old_flavors: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function host_get_io_main(host: number, io_main: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function host_get_multiuser_config_flags(host: number, multiuser_flags: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function host_get_special_port(host_priv: number, node: number, which: number, port: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function host_info(host: number, flavor: number, host_info_out: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, host_info_outCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function host_kernel_version(host: number, kernel_version: interop.Reference<number>): number;

export interface host_load_info {
	avenrun: interop.Reference<number>;
	mach_factor: interop.Reference<number>;
}
export var host_load_info: interop.StructType<host_load_info>;

export function host_lockgroup_info(host_priv_t: number, lockgroup_info: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<lockgroup_info_t> | null> | ArrayBufferLike | ArrayBufferView | null, lockgroup_infoCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function host_page_size(p1: number, p2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export interface host_preferred_user_arch {
	cpu_type: number;
	cpu_subtype: number;
}
export var host_preferred_user_arch: interop.StructType<host_preferred_user_arch>;

export interface host_priority_info {
	kernel_priority: number;
	system_priority: number;
	server_priority: number;
	user_priority: number;
	depress_priority: number;
	idle_priority: number;
	minimum_priority: number;
	maximum_priority: number;
}
export var host_priority_info: interop.StructType<host_priority_info>;

export function host_priv_statistics(host_priv: number, flavor: number, host_info_out: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, host_info_outCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function host_processor_info(host: number, flavor: number, out_processor_count: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, out_processor_info: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<number> | null> | ArrayBufferLike | ArrayBufferView | null, out_processor_infoCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function host_processor_set_priv(host_priv: number, set_name: number, set: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function host_processor_sets(host_priv: number, processor_sets: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<number> | null> | ArrayBufferLike | ArrayBufferView | null, processor_setsCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function host_processors(host_priv: number, out_processor_list: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<number> | null> | ArrayBufferLike | ArrayBufferView | null, out_processor_listCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function host_reboot(host_priv: number, options: number): number;

export function host_register_mach_voucher_attr_manager(host: number, attr_manager: number, default_value: number, new_key: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, new_attr_control: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function host_register_well_known_mach_voucher_attr_manager(host: number, attr_manager: number, default_value: number, key: number, new_attr_control: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function host_request_notification(host: number, notify_type: number, notify_port: number): number;

export interface host_sched_info {
	min_timeout: number;
	min_quantum: number;
}
export var host_sched_info: interop.StructType<host_sched_info>;

export function host_security_create_task_token(host_security: number, parent_task: number, sec_token: security_token_t, audit_token: audit_token_t, host: number, ledgers: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, ledgersCnt: number, inherit_memory: number, child_task: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function host_security_set_task_token(host_security: number, target_task: number, sec_token: security_token_t, audit_token: audit_token_t, host: number): number;

export function host_set_UNDServer(host: number, server: number): number;

export function host_set_atm_diagnostic_flag(host: number, diagnostic_flag: number): number;

export function host_set_exception_ports(host_priv: number, exception_mask: number, new_port: number, behavior: number, new_flavor: number): number;

export function host_set_multiuser_config_flags(host_priv: number, multiuser_flags: number): number;

export function host_set_special_port(host_priv: number, which: number, port: number): number;

export function host_statistics(host_priv: number, flavor: number, host_info_out: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, host_info_outCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function host_statistics64(host_priv: number, flavor: number, host_info64_out: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, host_info64_outCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function host_swap_exception_ports(host_priv: number, exception_mask: number, new_port: number, behavior: number, new_flavor: number, masks: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, masksCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, old_handlerss: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, old_behaviors: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, old_flavors: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function host_virtual_physical_table_info(host: number, info: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<hash_info_bucket_t> | null> | ArrayBufferLike | ArrayBufferView | null, infoCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export interface hostent {
	h_name: interop.Pointer | interop.Reference<any> | null;
	h_aliases: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null;
	h_addrtype: number;
	h_length: number;
	h_addr_list: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null;
}
export var hostent: interop.StructType<hostent>;

export function hsearch(p1: ENTRY, p2: ACTION): interop.Pointer | interop.Reference<ENTRY> | null;

export function hstrerror(p1: number): interop.Pointer | interop.Reference<any> | null;

export function i386_get_ldt(p1: number, p2: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: number): number;

export function i386_set_ldt(p1: number, p2: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: number): number;

export interface icmp6_filter {
	icmp6_filt: interop.Reference<number>;
}
export var icmp6_filter: interop.StructType<icmp6_filter>;

export interface icmp6errstat {
	icp6errs_dst_unreach_noroute: number;
	icp6errs_dst_unreach_admin: number;
	icp6errs_dst_unreach_beyondscope: number;
	icp6errs_dst_unreach_addr: number;
	icp6errs_dst_unreach_noport: number;
	icp6errs_packet_too_big: number;
	icp6errs_time_exceed_transit: number;
	icp6errs_time_exceed_reassembly: number;
	icp6errs_paramprob_header: number;
	icp6errs_paramprob_nextheader: number;
	icp6errs_paramprob_option: number;
	icp6errs_redirect: number;
	icp6errs_unknown: number;
}
export var icmp6errstat: interop.StructType<icmp6errstat>;

export interface icmp6stat {
	icp6s_error: number;
	icp6s_canterror: number;
	icp6s_toofreq: number;
	icp6s_outhist: interop.Reference<number>;
	icp6s_badcode: number;
	icp6s_tooshort: number;
	icp6s_checksum: number;
	icp6s_badlen: number;
	icp6s_reflect: number;
	icp6s_inhist: interop.Reference<number>;
	icp6s_nd_toomanyopt: number;
	icp6s_outerrhist: icmp6errstat;
	icp6s_pmtuchg: number;
	icp6s_nd_badopt: number;
	icp6s_badns: number;
	icp6s_badna: number;
	icp6s_badrs: number;
	icp6s_badra: number;
	icp6s_badredirect: number;
	icp6s_rfc6980_drop: number;
	icp6s_badpkttoobig: number;
}
export var icmp6stat: interop.StructType<icmp6stat>;

export interface icmp_ra_addr {
	ira_addr: number;
	ira_preference: number;
}
export var icmp_ra_addr: interop.StructType<icmp_ra_addr>;

export function iconv(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, p3: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, p4: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, p5: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export interface iconv_allocation_t {
	spaceholder: interop.Reference<interop.Pointer | interop.Reference<any> | null>;
}
export var iconv_allocation_t: interop.StructType<iconv_allocation_t>;

export function iconv_canonicalize(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function iconv_close(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export interface iconv_fallbacks {
	mb_to_uc_fallback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: number, p3: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<number> | null, p2: number, p3: interop.Pointer | interop.Reference<any> | null) => void>, p4: interop.Pointer | interop.Reference<any> | null, p5: interop.Pointer | interop.Reference<any> | null) => void>;
	uc_to_mb_fallback: interop.FunctionReference<(p1: number, p2: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: number, p3: interop.Pointer | interop.Reference<any> | null) => void>, p3: interop.Pointer | interop.Reference<any> | null, p4: interop.Pointer | interop.Reference<any> | null) => void>;
	mb_to_wc_fallback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: number, p3: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<number> | null, p2: number, p3: interop.Pointer | interop.Reference<any> | null) => void>, p4: interop.Pointer | interop.Reference<any> | null, p5: interop.Pointer | interop.Reference<any> | null) => void>;
	wc_to_mb_fallback: interop.FunctionReference<(p1: number, p2: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: number, p3: interop.Pointer | interop.Reference<any> | null) => void>, p3: interop.Pointer | interop.Reference<any> | null, p4: interop.Pointer | interop.Reference<any> | null) => void>;
	data: interop.Pointer | interop.Reference<any> | null;
}
export var iconv_fallbacks: interop.StructType<iconv_fallbacks>;

export interface iconv_hooks {
	uc_hook: interop.FunctionReference<(p1: number, p2: interop.Pointer | interop.Reference<any> | null) => void>;
	wc_hook: interop.FunctionReference<(p1: number, p2: interop.Pointer | interop.Reference<any> | null) => void>;
	data: interop.Pointer | interop.Reference<any> | null;
}
export var iconv_hooks: interop.StructType<iconv_hooks>;

export function iconv_open(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function iconv_open_into(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: interop.Pointer | interop.Reference<iconv_allocation_t> | ArrayBufferLike | ArrayBufferView | null): number;

export function iconvctl(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: number, p3: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function iconvlist(do_one: interop.FunctionReference<(p1: number, p2: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null, p3: interop.Pointer | interop.Reference<any> | null) => number>, p2: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export interface id_ip {
	idi_ip: ip;
}
export var id_ip: interop.StructType<id_ip>;

export interface id_ts {
	its_otime: number;
	its_rtime: number;
	its_ttime: number;
}
export var id_ts: interop.StructType<id_ts>;

export interface if_cellular_status_v1 {
	valid_bitmask: number;
	link_quality_metric: number;
	ul_effective_bandwidth: number;
	ul_max_bandwidth: number;
	ul_min_latency: number;
	ul_effective_latency: number;
	ul_max_latency: number;
	ul_retxt_level: number;
	ul_bytes_lost: number;
	ul_min_queue_size: number;
	ul_avg_queue_size: number;
	ul_max_queue_size: number;
	dl_effective_bandwidth: number;
	dl_max_bandwidth: number;
	config_inactivity_time: number;
	config_backoff_time: number;
	mss_recommended: number;
	reserved_1: number;
	reserved_2: number;
	reserved_3: number;
	reserved_4: number;
	reserved_5: number;
	reserved_6: number;
}
export var if_cellular_status_v1: interop.StructType<if_cellular_status_v1>;

export interface if_clonereq {
	ifcr_total: number;
	ifcr_count: number;
	ifcr_buffer: interop.Pointer | interop.Reference<any> | null;
}
export var if_clonereq: interop.StructType<if_clonereq>;

export interface if_data {
	ifi_type: number;
	ifi_typelen: number;
	ifi_physical: number;
	ifi_addrlen: number;
	ifi_hdrlen: number;
	ifi_recvquota: number;
	ifi_xmitquota: number;
	ifi_unused1: number;
	ifi_mtu: number;
	ifi_metric: number;
	ifi_baudrate: number;
	ifi_ipackets: number;
	ifi_ierrors: number;
	ifi_opackets: number;
	ifi_oerrors: number;
	ifi_collisions: number;
	ifi_ibytes: number;
	ifi_obytes: number;
	ifi_imcasts: number;
	ifi_omcasts: number;
	ifi_iqdrops: number;
	ifi_noproto: number;
	ifi_recvtiming: number;
	ifi_xmittiming: number;
	ifi_lastchange: timeval32;
	ifi_unused2: number;
	ifi_hwassist: number;
	ifi_reserved1: number;
	ifi_reserved2: number;
}
export var if_data: interop.StructType<if_data>;

export interface if_data64 {
	ifi_type: number;
	ifi_typelen: number;
	ifi_physical: number;
	ifi_addrlen: number;
	ifi_hdrlen: number;
	ifi_recvquota: number;
	ifi_xmitquota: number;
	ifi_unused1: number;
	ifi_mtu: number;
	ifi_metric: number;
	ifi_baudrate: number;
	ifi_ipackets: number;
	ifi_ierrors: number;
	ifi_opackets: number;
	ifi_oerrors: number;
	ifi_collisions: number;
	ifi_ibytes: number;
	ifi_obytes: number;
	ifi_imcasts: number;
	ifi_omcasts: number;
	ifi_iqdrops: number;
	ifi_noproto: number;
	ifi_recvtiming: number;
	ifi_xmittiming: number;
	ifi_lastchange: timeval32;
}
export var if_data64: interop.StructType<if_data64>;

export function if_freenameindex(p1: interop.Pointer | interop.Reference<if_nameindexStruct> | ArrayBufferLike | ArrayBufferView | null): void;

export function if_indextoname(p1: number, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export interface if_msghdr {
	ifm_msglen: number;
	ifm_version: number;
	ifm_type: number;
	ifm_addrs: number;
	ifm_flags: number;
	ifm_index: number;
	ifm_data: if_data;
}
export var if_msghdr: interop.StructType<if_msghdr>;

export interface if_msghdr2 {
	ifm_msglen: number;
	ifm_version: number;
	ifm_type: number;
	ifm_addrs: number;
	ifm_flags: number;
	ifm_index: number;
	ifm_snd_len: number;
	ifm_snd_maxlen: number;
	ifm_snd_drops: number;
	ifm_timer: number;
	ifm_data: if_data64;
}
export var if_msghdr2: interop.StructType<if_msghdr2>;

export function if_nameindex(): interop.Pointer | interop.Reference<if_nameindexStruct> | null;

export interface if_nameindexStruct {
	if_index: number;
	if_name: interop.Pointer | interop.Reference<any> | null;
}
export var if_nameindexStruct: interop.StructType<if_nameindexStruct>;

export function if_nametoindex(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export interface if_wifi_status_v1 {
	valid_bitmask: number;
	link_quality_metric: number;
	ul_effective_bandwidth: number;
	ul_max_bandwidth: number;
	ul_min_latency: number;
	ul_effective_latency: number;
	ul_max_latency: number;
	ul_retxt_level: number;
	ul_bytes_lost: number;
	ul_error_rate: number;
	dl_effective_bandwidth: number;
	dl_max_bandwidth: number;
	dl_min_latency: number;
	dl_effective_latency: number;
	dl_max_latency: number;
	dl_error_rate: number;
	config_frequency: number;
	config_multicast_rate: number;
	scan_count: number;
	scan_duration: number;
	reserved_1: number;
	reserved_2: number;
	reserved_3: number;
	reserved_4: number;
}
export var if_wifi_status_v1: interop.StructType<if_wifi_status_v1>;

export interface ifa_msghdr {
	ifam_msglen: number;
	ifam_version: number;
	ifam_type: number;
	ifam_addrs: number;
	ifam_flags: number;
	ifam_index: number;
	ifam_metric: number;
}
export var ifa_msghdr: interop.StructType<ifa_msghdr>;

export interface ifaddrs {
	ifa_next: interop.Pointer | interop.Reference<ifaddrs> | null;
	ifa_name: interop.Pointer | interop.Reference<any> | null;
	ifa_flags: number;
	ifa_addr: interop.Pointer | interop.Reference<sockaddr> | null;
	ifa_netmask: interop.Pointer | interop.Reference<sockaddr> | null;
	ifa_dstaddr: interop.Pointer | interop.Reference<sockaddr> | null;
	ifa_data: interop.Pointer | interop.Reference<any> | null;
}
export var ifaddrs: interop.StructType<ifaddrs>;

export interface ifaliasreq {
	ifra_name: interop.Reference<number>;
	ifra_addr: sockaddr;
	ifra_broadaddr: sockaddr;
	ifra_mask: sockaddr;
}
export var ifaliasreq: interop.StructType<ifaliasreq>;

export interface ifdevmtu {
	ifdm_current: number;
	ifdm_min: number;
	ifdm_max: number;
}
export var ifdevmtu: interop.StructType<ifdevmtu>;

export interface ifdrv {
	ifd_name: interop.Reference<number>;
	ifd_cmd: number;
	ifd_len: number;
	ifd_data: interop.Pointer | interop.Reference<any> | null;
}
export var ifdrv: interop.StructType<ifdrv>;

export interface ifma_msghdr {
	ifmam_msglen: number;
	ifmam_version: number;
	ifmam_type: number;
	ifmam_addrs: number;
	ifmam_flags: number;
	ifmam_index: number;
}
export var ifma_msghdr: interop.StructType<ifma_msghdr>;

export interface ifma_msghdr2 {
	ifmam_msglen: number;
	ifmam_version: number;
	ifmam_type: number;
	ifmam_addrs: number;
	ifmam_flags: number;
	ifmam_index: number;
	ifmam_refcount: number;
}
export var ifma_msghdr2: interop.StructType<ifma_msghdr2>;

export interface ifmaddrs {
	ifma_next: interop.Pointer | interop.Reference<ifmaddrs> | null;
	ifma_name: interop.Pointer | interop.Reference<sockaddr> | null;
	ifma_addr: interop.Pointer | interop.Reference<sockaddr> | null;
	ifma_lladdr: interop.Pointer | interop.Reference<sockaddr> | null;
}
export var ifmaddrs: interop.StructType<ifmaddrs>;

export interface ifmediareq {
	ifm_name: interop.Reference<number>;
	ifm_current: number;
	ifm_mask: number;
	ifm_status: number;
	ifm_active: number;
	ifm_count: number;
	ifm_ulist: interop.Pointer | interop.Reference<number> | null;
}
export var ifmediareq: interop.StructType<ifmediareq>;

export interface ifnet_interface_advisory_capacity {
	rate_trend_suggestion: ifnet_interface_advisory_rate_trend;
	timestamp: number;
	max_bandwidth: number;
	total_byte_count: number;
	average_throughput: number;
	flushable_queue_size: number;
	non_flushable_queue_size: number;
	average_delay: number;
}
export var ifnet_interface_advisory_capacity: interop.StructType<ifnet_interface_advisory_capacity>;

export interface ifnet_interface_advisory_cell_context {
	radio_access_technology: number;
	reference_signal_level: number;
	signal_level: number;
	signal_quality: number;
	uplink_bler: number;
	downlink_bler: number;
	bandwidth_limitation_indication: number;
	cdrx_state: number;
	cdrx_cycle: number;
	estimated_outage_period: number;
	outage_state: number;
	__pad: number;
}
export var ifnet_interface_advisory_cell_context: interop.StructType<ifnet_interface_advisory_cell_context>;

export const enum ifnet_interface_advisory_direction {

	IF_INTERFACE_ADVISORY_DIRECTION_TX = 1,

	IF_INTERFACE_ADVISORY_DIRECTION_RX = 2
}

export const enum ifnet_interface_advisory_interface_type {

	IF_INTERFACE_ADVISORY_INTERFACE_TYPE_WIFI = 1,

	IF_INTERFACE_ADVISORY_INTERFACE_TYPE_CELL = 2
}

export const enum ifnet_interface_advisory_notification_type_cell {

	IF_INTERFACE_ADVISORY_NOTIFICATION_TYPE_CELLULAR_DEFAULT = 0,

	IF_INTERFACE_ADVISORY_NOTIFICATION_TYPE_CELLULAR_UPLINK_CRA = 1,

	IF_INTERFACE_ADVISORY_NOTIFICATION_TYPE_CELLULAR_MEASUREMENT_UPDATE = 2,

	IF_INTERFACE_ADVISORY_NOTIFICATION_TYPE_CELLULAR_BANDWIDTH_LIMITATION_EVENT = 3,

	IF_INTERFACE_ADVISORY_NOTIFICATION_TYPE_CELLULAR_DISCONTINUOUS_RECEPTION_EVENT = 4,

	IF_INTERFACE_ADVISORY_NOTIFICATION_TYPE_CELLULAR_OUTAGE_EVENT = 5,

	IF_INTERFACE_ADVISORY_NOTIFICATION_TYPE_CELLULAR_THERMAL_CRA_EVENT = 6
}

export const enum ifnet_interface_advisory_notification_type_wifi {

	IF_INTERFACE_ADVISORY_NOTIFICATION_TYPE_WIFI_UNDEFINED = 0
}

export const enum ifnet_interface_advisory_rate_trend {

	IF_INTERFACE_ADVISORY_RATE_SUGGESTION_RAMP_UP = 2147483647,

	IF_INTERFACE_ADVISORY_RATE_SUGGESTION_RAMP_DOWN = -2147483648,

	IF_INTERFACE_ADVISORY_RATE_SUGGESTION_RAMP_NEUTRAL = 0
}

export const enum ifnet_interface_advisory_version {

	IF_INTERFACE_ADVISORY_VERSION_1 = 1,

	IF_INTERFACE_ADVISORY_VERSION_2 = 2,

	IF_INTERFACE_ADVISORY_VERSION_CURRENT = 2
}

export interface ifnet_interface_advisory_wifi_context {
	frequency_band: ifnet_interface_advisory_wifi_freq_band;
	intermittent_state: number;
	estimated_intermittent_period: number;
	single_outage_period: number;
	bt_coex: number;
	quality_score_delay: number;
	quality_score_loss: number;
	quality_score_channel: number;
	radio_coex: number;
	wlan_duty_cycle: number;
	wifi_observed_tx_bitrate: interop.Reference<number>;
}
export var ifnet_interface_advisory_wifi_context: interop.StructType<ifnet_interface_advisory_wifi_context>;

export const enum ifnet_interface_advisory_wifi_freq_band {

	IF_INTERFACE_ADVISORY_FREQ_BAND_NOT_AVAIL = 0,

	IF_INTERFACE_ADVISORY_FREQ_BAND_WIFI_24GHZ = 1,

	IF_INTERFACE_ADVISORY_FREQ_BAND_WIFI_5GHZ = 2,

	IF_INTERFACE_ADVISORY_FREQ_BAND_WIFI_6GHZ = 3
}

export interface ifnet_traffic_descriptor_common {
	itd_type: number;
	_reserved: number;
	itd_len: number;
	itd_flags: number;
}
export var ifnet_traffic_descriptor_common: interop.StructType<ifnet_traffic_descriptor_common>;

export interface ifnet_traffic_descriptor_eth {
	eth_common: ifnet_traffic_descriptor_common;
	eth_raddr: ether_addr_t;
	eth_type: number;
	eth_mask: number;
}
export var ifnet_traffic_descriptor_eth: interop.StructType<ifnet_traffic_descriptor_eth>;

export interface ifnet_traffic_rule_action {
	ra_type: number;
	_reserved: number;
	ra_len: number;
}
export var ifnet_traffic_rule_action: interop.StructType<ifnet_traffic_rule_action>;

export interface ifnet_traffic_rule_action_steer {
	ras_common: ifnet_traffic_rule_action;
	ras_qset_id: number;
}
export var ifnet_traffic_rule_action_steer: interop.StructType<ifnet_traffic_rule_action_steer>;

export interface ifqueue {
	ifq_head: interop.Pointer | interop.Reference<any> | null;
	ifq_tail: interop.Pointer | interop.Reference<any> | null;
	ifq_len: number;
	ifq_maxlen: number;
	ifq_drops: number;
}
export var ifqueue: interop.StructType<ifqueue>;

export interface ifstat {
	ifs_name: interop.Reference<number>;
	ascii: interop.Reference<number>;
}
export var ifstat: interop.StructType<ifstat>;

export interface ih_idseq {
	icd_id: number;
	icd_seq: number;
}
export var ih_idseq: interop.StructType<ih_idseq>;

export interface ih_pmtu {
	ipm_void: number;
	ipm_nextmtu: number;
}
export var ih_pmtu: interop.StructType<ih_pmtu>;

export interface ih_rtradv {
	irt_num_addrs: number;
	irt_wpa: number;
	irt_lifetime: number;
}
export var ih_rtradv: interop.StructType<ih_rtradv>;

export interface image_offset {
	uuid: interop.Reference<number>;
	offset: number;
}
export var image_offset: interop.StructType<image_offset>;

export interface in_addr {
	s_addr: number;
}
export var in_addr: interop.StructType<in_addr>;

export interface in_addr_4in6 {
	ia46_pad32: interop.Reference<number>;
	ia46_addr4: in_addr;
}
export var in_addr_4in6: interop.StructType<in_addr_4in6>;

export interface in_pktinfo {
	ipi_ifindex: number;
	ipi_spec_dst: in_addr;
	ipi_addr: in_addr;
}
export var in_pktinfo: interop.StructType<in_pktinfo>;

export function inet_addr(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function inet_aton(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<in_addr> | ArrayBufferLike | ArrayBufferView | null): number;

export function inet_lnaof(p1: in_addr): number;

export function inet_makeaddr(p1: number, p2: number): in_addr;

export function inet_net_ntop(p1: number, p2: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: number, p4: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __size: number): interop.Pointer | interop.Reference<any> | null;

export function inet_net_pton(p1: number, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __size: number): number;

export function inet_neta(p1: number, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __size: number): interop.Pointer | interop.Reference<any> | null;

export function inet_netof(p1: in_addr): number;

export function inet_network(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function inet_nsap_addr(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __maxlen: number): number;

export function inet_nsap_ntoa(__binlen: number, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function inet_ntoa(p1: in_addr): interop.Pointer | interop.Reference<any> | null;

export function inet_ntop(p1: number, p2: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __size: number): interop.Pointer | interop.Reference<any> | null;

export function inet_pton(p1: number, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function innetgr(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p4: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export interface inpcb64_list_entry {
	le_next: number;
	le_prev: number;
}
export var inpcb64_list_entry: interop.StructType<inpcb64_list_entry>;

export function insque(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export interface io_stat_entry {
	count: number;
	size: number;
}
export var io_stat_entry: interop.StructType<io_stat_entry>;

export interface io_stat_info {
	disk_reads: io_stat_entry;
	io_priority: interop.Reference<io_stat_entry>;
	paging: io_stat_entry;
	metadata: io_stat_entry;
	total_io: io_stat_entry;
}
export var io_stat_info: interop.StructType<io_stat_info>;

export interface iovec {
	iov_base: interop.Pointer | interop.Reference<any> | null;
	iov_len: number;
}
export var iovec: interop.StructType<iovec>;

export interface ip {
	ip_hl: number;
	ip_v: number;
	ip_tos: number;
	ip_len: number;
	ip_id: number;
	ip_off: number;
	ip_ttl: number;
	ip_p: number;
	ip_sum: number;
	ip_src: in_addr;
	ip_dst: in_addr;
}
export var ip: interop.StructType<ip>;

export interface ip6_dest {
	ip6d_nxt: number;
	ip6d_len: number;
}
export var ip6_dest: interop.StructType<ip6_dest>;

export interface ip6_ext {
	ip6e_nxt: number;
	ip6e_len: number;
}
export var ip6_ext: interop.StructType<ip6_ext>;

export interface ip6_frag {
	ip6f_nxt: number;
	ip6f_reserved: number;
	ip6f_offlg: number;
	ip6f_ident: number;
}
export var ip6_frag: interop.StructType<ip6_frag>;

export interface ip6_hbh {
	ip6h_nxt: number;
	ip6h_len: number;
}
export var ip6_hbh: interop.StructType<ip6_hbh>;

export interface ip6_hdrctl {
	ip6_un1_flow: number;
	ip6_un1_plen: number;
	ip6_un1_nxt: number;
	ip6_un1_hlim: number;
}
export var ip6_hdrctl: interop.StructType<ip6_hdrctl>;

export interface ip6_opt {
	ip6o_type: number;
	ip6o_len: number;
}
export var ip6_opt: interop.StructType<ip6_opt>;

export interface ip6_opt_jumbo {
	ip6oj_type: number;
	ip6oj_len: number;
	ip6oj_jumbo_len: interop.Reference<number>;
}
export var ip6_opt_jumbo: interop.StructType<ip6_opt_jumbo>;

export interface ip6_opt_nsap {
	ip6on_type: number;
	ip6on_len: number;
	ip6on_src_nsap_len: number;
	ip6on_dst_nsap_len: number;
}
export var ip6_opt_nsap: interop.StructType<ip6_opt_nsap>;

export interface ip6_opt_router {
	ip6or_type: number;
	ip6or_len: number;
	ip6or_value: interop.Reference<number>;
}
export var ip6_opt_router: interop.StructType<ip6_opt_router>;

export interface ip6_opt_tunnel {
	ip6ot_type: number;
	ip6ot_len: number;
	ip6ot_encap_limit: number;
}
export var ip6_opt_tunnel: interop.StructType<ip6_opt_tunnel>;

export interface ip6_rthdr {
	ip6r_nxt: number;
	ip6r_len: number;
	ip6r_type: number;
	ip6r_segleft: number;
}
export var ip6_rthdr: interop.StructType<ip6_rthdr>;

export interface ip6_rthdr0 {
	ip6r0_nxt: number;
	ip6r0_len: number;
	ip6r0_type: number;
	ip6r0_segleft: number;
	ip6r0_reserved: number;
}
export var ip6_rthdr0: interop.StructType<ip6_rthdr0>;

export interface ip_mreq {
	imr_multiaddr: in_addr;
	imr_interface: in_addr;
}
export var ip_mreq: interop.StructType<ip_mreq>;

export interface ip_mreq_source {
	imr_multiaddr: in_addr;
	imr_sourceaddr: in_addr;
	imr_interface: in_addr;
}
export var ip_mreq_source: interop.StructType<ip_mreq_source>;

export interface ip_mreqn {
	imr_multiaddr: in_addr;
	imr_address: in_addr;
	imr_ifindex: number;
}
export var ip_mreqn: interop.StructType<ip_mreqn>;

export interface ip_opts {
	ip_dst: in_addr;
	ip_opts: interop.Reference<number>;
}
export var ip_opts: interop.StructType<ip_opts>;

export interface ipc_info_name_t {
	iin_name: number;
	iin_collision: number;
	iin_type: number;
	iin_urefs: number;
	iin_object: number;
	iin_next: number;
	iin_hash: number;
}
export var ipc_info_name_t: interop.StructType<ipc_info_name_t>;

export const enum ipc_info_object_type_t {

	IPC_OTYPE_NONE = 0,

	IPC_OTYPE_THREAD_CONTROL = 1,

	IPC_OTYPE_TASK_CONTROL = 2,

	IPC_OTYPE_HOST = 3,

	IPC_OTYPE_HOST_PRIV = 4,

	IPC_OTYPE_PROCESSOR = 5,

	IPC_OTYPE_PROCESSOR_SET = 6,

	IPC_OTYPE_PROCESSOR_SET_NAME = 7,

	IPC_OTYPE_TIMER = 8,

	IPC_OTYPE_PORT_SUBST_ONCE = 9,

	IPC_OTYPE_MIG = 10,

	IPC_OTYPE_MEMORY_OBJECT = 11,

	IPC_OTYPE_XMM_PAGER = 12,

	IPC_OTYPE_XMM_KERNEL = 13,

	IPC_OTYPE_XMM_REPLY = 14,

	IPC_OTYPE_UND_REPLY = 15,

	IPC_OTYPE_HOST_NOTIFY = 16,

	IPC_OTYPE_HOST_SECURITY = 17,

	IPC_OTYPE_LEDGER = 18,

	IPC_OTYPE_MAIN_DEVICE = 19,

	IPC_OTYPE_TASK_NAME = 20,

	IPC_OTYPE_SUBSYSTEM = 21,

	IPC_OTYPE_IO_DONE_QUEUE = 22,

	IPC_OTYPE_SEMAPHORE = 23,

	IPC_OTYPE_LOCK_SET = 24,

	IPC_OTYPE_CLOCK = 25,

	IPC_OTYPE_CLOCK_CTRL = 26,

	IPC_OTYPE_IOKIT_IDENT = 27,

	IPC_OTYPE_NAMED_ENTRY = 28,

	IPC_OTYPE_IOKIT_CONNECT = 29,

	IPC_OTYPE_IOKIT_OBJECT = 30,

	IPC_OTYPE_UPL = 31,

	IPC_OTYPE_MEM_OBJ_CONTROL = 32,

	IPC_OTYPE_AU_SESSIONPORT = 33,

	IPC_OTYPE_FILEPORT = 34,

	IPC_OTYPE_LABELH = 35,

	IPC_OTYPE_TASK_RESUME = 36,

	IPC_OTYPE_VOUCHER = 37,

	IPC_OTYPE_VOUCHER_ATTR_CONTROL = 38,

	IPC_OTYPE_WORK_INTERVAL = 39,

	IPC_OTYPE_UX_HANDLER = 40,

	IPC_OTYPE_UEXT_OBJECT = 41,

	IPC_OTYPE_ARCADE_REG = 42,

	IPC_OTYPE_EVENTLINK = 43,

	IPC_OTYPE_TASK_INSPECT = 44,

	IPC_OTYPE_TASK_READ = 45,

	IPC_OTYPE_THREAD_INSPECT = 46,

	IPC_OTYPE_THREAD_READ = 47,

	IPC_OTYPE_SUID_CRED = 48,

	IPC_OTYPE_HYPERVISOR = 49,

	IPC_OTYPE_TASK_ID_TOKEN = 50,

	IPC_OTYPE_TASK_FATAL = 51,

	IPC_OTYPE_KCDATA = 52,

	IPC_OTYPE_EXCLAVES_RESOURCE = 53,

	IPC_OTYPE_THREAD_RESUME = 54,

	IPC_OTYPE_UNKNOWN = 4294967295
}

export interface ipc_info_port_t {
	iip_port_object: number;
	iip_receiver_object: number;
}
export var ipc_info_port_t: interop.StructType<ipc_info_port_t>;

export interface ipc_info_space_basic_t {
	iisb_genno_mask: number;
	iisb_table_size: number;
	iisb_table_next: number;
	iisb_table_inuse: number;
	iisb_reserved: interop.Reference<number>;
}
export var ipc_info_space_basic_t: interop.StructType<ipc_info_space_basic_t>;

export interface ipc_info_space_t {
	iis_genno_mask: number;
	iis_table_size: number;
	iis_table_next: number;
	iis_tree_size: number;
	iis_tree_small: number;
	iis_tree_hash: number;
}
export var ipc_info_space_t: interop.StructType<ipc_info_space_t>;

export interface ipc_info_tree_name_t {
	iitn_name: ipc_info_name_t;
	iitn_lchild: number;
	iitn_rchild: number;
}
export var ipc_info_tree_name_t: interop.StructType<ipc_info_tree_name_t>;

export interface ipc_perm {
	uid: number;
	gid: number;
	cuid: number;
	cgid: number;
	mode: number;
	_seq: number;
	_key: number;
}
export var ipc_perm: interop.StructType<ipc_perm>;

export function ipsec_dump_policy(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function ipsec_get_policylen(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function ipsec_set_policy(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: number): interop.Pointer | interop.Reference<any> | null;

export function ipsec_strerror(): interop.Pointer | interop.Reference<any> | null;

export interface ipsec_wake_pkt_event_data {
	wake_uuid: interop.Reference<number>;
}
export var ipsec_wake_pkt_event_data: interop.StructType<ipsec_wake_pkt_event_data>;

export interface ipsec_wake_pkt_info {
	wake_pkt: interop.Reference<number>;
	wake_uuid: interop.Reference<number>;
	wake_pkt_spi: number;
	wake_pkt_seq: number;
	wake_pkt_len: number;
}
export var ipsec_wake_pkt_info: interop.StructType<ipsec_wake_pkt_info>;

export interface ipsecstat {
	in_success: number;
	in_polvio: number;
	in_nosa: number;
	in_inval: number;
	in_nomem: number;
	in_badspi: number;
	in_ahreplay: number;
	in_espreplay: number;
	in_ahauthsucc: number;
	in_ahauthfail: number;
	in_espauthsucc: number;
	in_espauthfail: number;
	in_esphist: interop.Reference<number>;
	in_ahhist: interop.Reference<number>;
	in_comphist: interop.Reference<number>;
	out_success: number;
	out_polvio: number;
	out_nosa: number;
	out_inval: number;
	out_nomem: number;
	out_noroute: number;
	out_esphist: interop.Reference<number>;
	out_ahhist: interop.Reference<number>;
	out_comphist: interop.Reference<number>;
	out_notmature: number;
	out_iofail: number;
	out_flowctl: number;
}
export var ipsecstat: interop.StructType<ipsecstat>;

export interface ipt_ta {
	ipt_addr: in_addr;
	ipt_time: number;
}
export var ipt_ta: interop.StructType<ipt_ta>;

export const italic: number;

export interface itimerval {
	it_interval: timeval;
	it_value: timeval;
}
export var itimerval: interop.StructType<itimerval>;

export const kNilOptions: number;

export const kUnknownType: number;

export const kVariableLengthArray: number;

export interface kauth_cache_sizes {
	kcs_group_size: number;
	kcs_id_size: number;
}
export var kauth_cache_sizes: interop.StructType<kauth_cache_sizes>;

/**
 * @since 10.0
 * @deprecated 13.0
 */
export function kdebug_signpost(code: number, arg1: number, arg2: number, arg3: number, arg4: number): number;

/**
 * @since 10.0
 * @deprecated 13.0
 */
export function kdebug_signpost_end(code: number, arg1: number, arg2: number, arg3: number, arg4: number): number;

/**
 * @since 10.0
 * @deprecated 13.0
 */
export function kdebug_signpost_start(code: number, arg1: number, arg2: number, arg3: number, arg4: number): number;

export interface kernel_resource_sizes {
	task: number;
	thread: number;
	port: number;
	memory_region: number;
	memory_object: number;
}
export var kernel_resource_sizes: interop.StructType<kernel_resource_sizes>;

export interface kev_dl_proto_data {
	link_data: net_event_data;
	proto_family: number;
	proto_remaining_count: number;
}
export var kev_dl_proto_data: interop.StructType<kev_dl_proto_data>;

export function kevent(kq: number, changelist: interop.Pointer | interop.Reference<keventStruct> | ArrayBufferLike | ArrayBufferView | null, nchanges: number, eventlist: interop.Pointer | interop.Reference<keventStruct> | ArrayBufferLike | ArrayBufferView | null, nevents: number, timeout: interop.Pointer | interop.Reference<timespec> | ArrayBufferLike | ArrayBufferView | null): number;

export function kevent64(kq: number, changelist: interop.Pointer | interop.Reference<kevent64_s> | ArrayBufferLike | ArrayBufferView | null, nchanges: number, eventlist: interop.Pointer | interop.Reference<kevent64_s> | ArrayBufferLike | ArrayBufferView | null, nevents: number, flags: number, timeout: interop.Pointer | interop.Reference<timespec> | ArrayBufferLike | ArrayBufferView | null): number;

export interface kevent64_s {
	ident: number;
	filter: number;
	flags: number;
	fflags: number;
	data: number;
	udata: number;
	ext: interop.Reference<number>;
}
export var kevent64_s: interop.StructType<kevent64_s>;

export interface keventStruct {
	ident: number;
	filter: number;
	flags: number;
	fflags: number;
	data: number;
	udata: interop.Pointer | interop.Reference<any> | null;
}
export var keventStruct: interop.StructType<keventStruct>;

export function kext_request(host_priv: number, user_log_flags: number, request_data: number, request_dataCnt: number, response_data: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, response_dataCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, log_data: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, log_dataCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, op_result: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export interface klist {
	slh_first: interop.Pointer | interop.Reference<any> | null;
}
export var klist: interop.StructType<klist>;

export function kmod_control(host_priv: number, module: number, flavor: number, data: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, dataCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function kmod_create(host_priv: number, info: number, module: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function kmod_destroy(host_priv: number, module: number): number;

export function kmod_get_info(host: number, modules: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, modulesCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export interface kmod_info_32_v1_t {
	next_addr: number;
	info_version: number;
	id: number;
	name: interop.Reference<number>;
	version: interop.Reference<number>;
	reference_count: number;
	reference_list_addr: number;
	address: number;
	size: number;
	hdr_size: number;
	start_addr: number;
	stop_addr: number;
}
export var kmod_info_32_v1_t: interop.StructType<kmod_info_32_v1_t>;

export interface kmod_info_64_v1_t {
	next_addr: number;
	info_version: number;
	id: number;
	name: interop.Reference<number>;
	version: interop.Reference<number>;
	reference_count: number;
	reference_list_addr: number;
	address: number;
	size: number;
	hdr_size: number;
	start_addr: number;
	stop_addr: number;
}
export var kmod_info_64_v1_t: interop.StructType<kmod_info_64_v1_t>;

export interface kmod_info_t {
	next: interop.Pointer | interop.Reference<kmod_info_t> | null;
	info_version: number;
	id: number;
	name: interop.Reference<number>;
	version: interop.Reference<number>;
	reference_count: number;
	reference_list: interop.Pointer | interop.Reference<kmod_reference_t> | null;
	address: number;
	size: number;
	hdr_size: number;
	start: interop.Pointer | interop.Reference<interop.FunctionReference<(p1: interop.Pointer | interop.Reference<kmod_info_t> | null, p2: interop.Pointer | interop.Reference<any> | null) => number>> | null;
	stop: interop.Pointer | interop.Reference<interop.FunctionReference<(p1: interop.Pointer | interop.Reference<kmod_info_t> | null, p2: interop.Pointer | interop.Reference<any> | null) => number>> | null;
}
export var kmod_info_t: interop.StructType<kmod_info_t>;

export interface kmod_reference_t {
	next: interop.Pointer | interop.Reference<kmod_reference_t> | null;
	info: interop.Pointer | interop.Reference<kmod_info_t> | null;
}
export var kmod_reference_t: interop.StructType<kmod_reference_t>;

export function kqueue(): number;

export interface lastlogx {
	ll_tv: timeval;
	ll_line: interop.Reference<number>;
	ll_host: interop.Reference<number>;
}
export var lastlogx: interop.StructType<lastlogx>;

/**
 * @since 2.0
 */
export function lchflags(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: number): number;

/**
 * @since 2.0
 */
export function lchmod(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: number): number;

export function lfind(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, p4: number, p5: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => number>): interop.Pointer | interop.Reference<any> | null;

export function libiconv_set_relocation_prefix(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export interface linger {
	l_onoff: number;
	l_linger: number;
}
export var linger: interop.StructType<linger>;

export function link_addr(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<sockaddr_dl> | ArrayBufferLike | ArrayBufferView | null): void;

export function link_ntoa(p1: interop.Pointer | interop.Reference<sockaddr_dl> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function listen(p1: number, p2: number): number;

export function listxattr(path: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, namebuff: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number, options: number): number;

export interface loadavg {
	ldavg: interop.Reference<number>;
	fscale: number;
}
export var loadavg: interop.StructType<loadavg>;

export function lock_set_create(task: number, new_lock_set: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, n_ulocks: number, policy: number): number;

export function lock_set_destroy(task: number, lock_set: number): number;

export interface lockgroup_info_t {
	lockgroup_name: interop.Reference<number>;
	lockgroup_attr: number;
	lock_spin_cnt: number;
	lock_spin_util_cnt: number;
	lock_spin_held_cnt: number;
	lock_spin_miss_cnt: number;
	lock_spin_held_max: number;
	lock_spin_held_cum: number;
	lock_mtx_cnt: number;
	lock_mtx_util_cnt: number;
	lock_mtx_held_cnt: number;
	lock_mtx_miss_cnt: number;
	lock_mtx_wait_cnt: number;
	lock_mtx_held_max: number;
	lock_mtx_held_cum: number;
	lock_mtx_wait_max: number;
	lock_mtx_wait_cum: number;
	lock_rw_cnt: number;
	lock_rw_util_cnt: number;
	lock_rw_held_cnt: number;
	lock_rw_miss_cnt: number;
	lock_rw_wait_cnt: number;
	lock_rw_held_max: number;
	lock_rw_held_cum: number;
	lock_rw_wait_max: number;
	lock_rw_wait_cum: number;
}
export var lockgroup_info_t: interop.StructType<lockgroup_info_t>;

export interface log2phys {
	l2p_flags: number;
	l2p_contigbytes: number;
	l2p_devoffset: number;
}
export var log2phys: interop.StructType<log2phys>;

export function login_tty(p1: number): number;

/**
 * @since 2.0
 * @deprecated 2.0
 */
export function logwtmp(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function lsearch(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, p4: number, p5: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => number>): interop.Pointer | interop.Reference<any> | null;

export function lstat(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<statStruct> | ArrayBufferLike | ArrayBufferView | null): number;

export function lstatx_np(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<statStruct> | ArrayBufferLike | ArrayBufferView | null, p3: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function lutimes(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<timeval> | ArrayBufferLike | ArrayBufferView | null): number;

export function mach_absolute_time(): number;

/**
 * @since 8.0
 */
export function mach_approximate_time(): number;

/**
 * @since 10.0
 */
export function mach_continuous_approximate_time(): number;

/**
 * @since 10.0
 */
export function mach_continuous_time(): number;

export interface mach_core_details {
	gzip_offset: number;
	gzip_length: number;
	core_name: interop.Reference<number>;
}
export var mach_core_details: interop.StructType<mach_core_details>;

export interface mach_core_details_v2 {
	flags: number;
	offset: number;
	length: number;
	core_name: interop.Reference<number>;
}
export var mach_core_details_v2: interop.StructType<mach_core_details_v2>;

export interface mach_core_fileheader {
	signature: number;
	log_offset: number;
	log_length: number;
	num_files: number;
	files: interop.Reference<mach_core_details>;
}
export var mach_core_fileheader: interop.StructType<mach_core_fileheader>;

export interface mach_core_fileheader_base {
	signature: number;
	version: number;
}
export var mach_core_fileheader_base: interop.StructType<mach_core_fileheader_base>;

export interface mach_core_fileheader_v2 {
	signature: number;
	version: number;
	flags: number;
	pub_key_offset: number;
	pub_key_length: number;
	log_offset: number;
	log_length: number;
	num_files: number;
	files: interop.Reference<mach_core_details_v2>;
}
export var mach_core_fileheader_v2: interop.StructType<mach_core_fileheader_v2>;

export interface mach_dead_name_notification_t {
	not_header: mach_msg_header_t;
	NDR: NDR_record_t;
	not_port: number;
	trailer: mach_msg_security_trailer_t;
}
export var mach_dead_name_notification_t: interop.StructType<mach_dead_name_notification_t>;

export function mach_error(str: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, error_value: number): void;

export function mach_error_string(error_value: number): interop.Pointer | interop.Reference<any> | null;

export function mach_error_type(error_value: number): interop.Pointer | interop.Reference<any> | null;

export function mach_generate_activity_id(target: number, count: number, activity_id: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function mach_host_self(): number;

export function mach_make_memory_entry(target_task: number, size: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, offset: number, permission: number, object_handle: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, parent_entry: number): number;

export function mach_make_memory_entry_64(target_task: number, size: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, offset: number, permission: number, object_handle: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, parent_entry: number): number;

export function mach_memory_entry_access_tracking(mem_entry: number, access_tracking: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, access_tracking_reads: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, access_tracking_writes: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function mach_memory_entry_get_page_counts(mem_entry: number, resident_cnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, dirty_cnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, swapped_cnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function mach_memory_entry_ownership(mem_entry: number, owner: number, ledger_tag: number, ledger_flags: number): number;

export function mach_memory_entry_purgable_control(mem_entry: number, control: number, state: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function mach_memory_entry_region_info(mem_entry: number, offset: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, size: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, info: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, infoCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function mach_memory_info(host: number, names: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<mach_zone_name_t> | null> | ArrayBufferLike | ArrayBufferView | null, namesCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, info: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<mach_zone_info_t> | null> | ArrayBufferLike | ArrayBufferView | null, infoCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, memory_info: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<mach_memory_info_t> | null> | ArrayBufferLike | ArrayBufferView | null, memory_infoCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function mach_memory_info_redacted(host: number, names: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<mach_zone_name_t> | null> | ArrayBufferLike | ArrayBufferView | null, namesCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, info: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<mach_zone_info_t> | null> | ArrayBufferLike | ArrayBufferView | null, infoCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, memory_info: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<mach_memory_info_t> | null> | ArrayBufferLike | ArrayBufferView | null, memory_infoCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export interface mach_memory_info_t {
	flags: number;
	site: number;
	size: number;
	free: number;
	largest: number;
	collectable_bytes: number;
	mapped: number;
	peak: number;
	tag: number;
	zone: number;
	_resvA: interop.Reference<number>;
	_resv: interop.Reference<number>;
	name: interop.Reference<number>;
}
export var mach_memory_info_t: interop.StructType<mach_memory_info_t>;

export function mach_memory_object_memory_entry(host: number, internal: number, size: number, permission: number, pager: number, entry_handle: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function mach_memory_object_memory_entry_64(host: number, internal: number, size: number, permission: number, pager: number, entry_handle: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function mach_msg(msg: interop.Pointer | interop.Reference<mach_msg_header_t> | ArrayBufferLike | ArrayBufferView | null, option: number, send_size: number, rcv_size: number, rcv_name: number, timeout: number, notify: number): number;

export interface mach_msg_audit_trailer_t {
	msgh_trailer_type: number;
	msgh_trailer_size: number;
	msgh_seqno: number;
	msgh_sender: security_token_t;
	msgh_audit: audit_token_t;
}
export var mach_msg_audit_trailer_t: interop.StructType<mach_msg_audit_trailer_t>;

export interface mach_msg_base_t {
	header: mach_msg_header_t;
	body: mach_msg_body_t;
}
export var mach_msg_base_t: interop.StructType<mach_msg_base_t>;

export interface mach_msg_body_t {
	msgh_descriptor_count: number;
}
export var mach_msg_body_t: interop.StructType<mach_msg_body_t>;

export interface mach_msg_context_trailer_t {
	msgh_trailer_type: number;
	msgh_trailer_size: number;
	msgh_seqno: number;
	msgh_sender: security_token_t;
	msgh_audit: audit_token_t;
	msgh_context: number;
}
export var mach_msg_context_trailer_t: interop.StructType<mach_msg_context_trailer_t>;

export function mach_msg_destroy(p1: interop.Pointer | interop.Reference<mach_msg_header_t> | ArrayBufferLike | ArrayBufferView | null): void;

export interface mach_msg_empty_rcv_t {
	header: mach_msg_header_t;
	trailer: mach_msg_trailer_t;
}
export var mach_msg_empty_rcv_t: interop.StructType<mach_msg_empty_rcv_t>;

export interface mach_msg_empty_send_t {
	header: mach_msg_header_t;
}
export var mach_msg_empty_send_t: interop.StructType<mach_msg_empty_send_t>;

export interface mach_msg_guarded_port_descriptor32_t {
	context: number;
	name: number;
	flags: number;
	disposition: number;
	type: number;
}
export var mach_msg_guarded_port_descriptor32_t: interop.StructType<mach_msg_guarded_port_descriptor32_t>;

export interface mach_msg_guarded_port_descriptor64_t {
	context: number;
	flags: number;
	disposition: number;
	type: number;
	name: number;
}
export var mach_msg_guarded_port_descriptor64_t: interop.StructType<mach_msg_guarded_port_descriptor64_t>;

export interface mach_msg_guarded_port_descriptor_t {
	context: number;
	flags: number;
	disposition: number;
	type: number;
	name: number;
}
export var mach_msg_guarded_port_descriptor_t: interop.StructType<mach_msg_guarded_port_descriptor_t>;

export interface mach_msg_header_t {
	msgh_bits: number;
	msgh_size: number;
	msgh_remote_port: number;
	msgh_local_port: number;
	msgh_voucher_port: number;
	msgh_id: number;
}
export var mach_msg_header_t: interop.StructType<mach_msg_header_t>;

export interface mach_msg_mac_trailer_t {
	msgh_trailer_type: number;
	msgh_trailer_size: number;
	msgh_seqno: number;
	msgh_sender: security_token_t;
	msgh_audit: audit_token_t;
	msgh_context: number;
	msgh_ad: number;
	msgh_labels: msg_labels_t;
}
export var mach_msg_mac_trailer_t: interop.StructType<mach_msg_mac_trailer_t>;

export interface mach_msg_ool_descriptor32_t {
	address: number;
	size: number;
	deallocate: number;
	copy: number;
	pad1: number;
	type: number;
}
export var mach_msg_ool_descriptor32_t: interop.StructType<mach_msg_ool_descriptor32_t>;

export interface mach_msg_ool_descriptor64_t {
	address: number;
	deallocate: number;
	copy: number;
	pad1: number;
	type: number;
	size: number;
}
export var mach_msg_ool_descriptor64_t: interop.StructType<mach_msg_ool_descriptor64_t>;

export interface mach_msg_ool_descriptor_t {
	address: interop.Pointer | interop.Reference<any> | null;
	deallocate: number;
	copy: number;
	pad1: number;
	type: number;
	size: number;
}
export var mach_msg_ool_descriptor_t: interop.StructType<mach_msg_ool_descriptor_t>;

export interface mach_msg_ool_ports_descriptor32_t {
	address: number;
	count: number;
	deallocate: number;
	copy: number;
	disposition: number;
	type: number;
}
export var mach_msg_ool_ports_descriptor32_t: interop.StructType<mach_msg_ool_ports_descriptor32_t>;

export interface mach_msg_ool_ports_descriptor64_t {
	address: number;
	deallocate: number;
	copy: number;
	disposition: number;
	type: number;
	count: number;
}
export var mach_msg_ool_ports_descriptor64_t: interop.StructType<mach_msg_ool_ports_descriptor64_t>;

export interface mach_msg_ool_ports_descriptor_t {
	address: interop.Pointer | interop.Reference<any> | null;
	deallocate: number;
	copy: number;
	disposition: number;
	type: number;
	count: number;
}
export var mach_msg_ool_ports_descriptor_t: interop.StructType<mach_msg_ool_ports_descriptor_t>;

export function mach_msg_overwrite(msg: interop.Pointer | interop.Reference<mach_msg_header_t> | ArrayBufferLike | ArrayBufferView | null, option: number, send_size: number, rcv_size: number, rcv_name: number, timeout: number, notify: number, rcv_msg: interop.Pointer | interop.Reference<mach_msg_header_t> | ArrayBufferLike | ArrayBufferView | null, rcv_limit: number): number;

export interface mach_msg_port_descriptor_t {
	name: number;
	pad1: number;
	pad2: number;
	disposition: number;
	type: number;
}
export var mach_msg_port_descriptor_t: interop.StructType<mach_msg_port_descriptor_t>;

export function mach_msg_receive(p1: interop.Pointer | interop.Reference<mach_msg_header_t> | ArrayBufferLike | ArrayBufferView | null): number;

export interface mach_msg_security_trailer_t {
	msgh_trailer_type: number;
	msgh_trailer_size: number;
	msgh_seqno: number;
	msgh_sender: security_token_t;
}
export var mach_msg_security_trailer_t: interop.StructType<mach_msg_security_trailer_t>;

export function mach_msg_send(p1: interop.Pointer | interop.Reference<mach_msg_header_t> | ArrayBufferLike | ArrayBufferView | null): number;

export interface mach_msg_seqno_trailer_t {
	msgh_trailer_type: number;
	msgh_trailer_size: number;
	msgh_seqno: number;
}
export var mach_msg_seqno_trailer_t: interop.StructType<mach_msg_seqno_trailer_t>;

export function mach_msg_server(p1: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<mach_msg_header_t> | null, p2: interop.Pointer | interop.Reference<mach_msg_header_t> | null) => number>, p2: number, p3: number, p4: number): number;

export function mach_msg_server_importance(p1: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<mach_msg_header_t> | null, p2: interop.Pointer | interop.Reference<mach_msg_header_t> | null) => number>, p2: number, p3: number, p4: number): number;

export function mach_msg_server_once(p1: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<mach_msg_header_t> | null, p2: interop.Pointer | interop.Reference<mach_msg_header_t> | null) => number>, p2: number, p3: number, p4: number): number;

export interface mach_msg_trailer_t {
	msgh_trailer_type: number;
	msgh_trailer_size: number;
}
export var mach_msg_trailer_t: interop.StructType<mach_msg_trailer_t>;

export interface mach_msg_type_descriptor_t {
	pad1: number;
	pad2: number;
	pad3: number;
	type: number;
}
export var mach_msg_type_descriptor_t: interop.StructType<mach_msg_type_descriptor_t>;

export interface mach_no_senders_notification_t {
	not_header: mach_msg_header_t;
	NDR: NDR_record_t;
	not_count: number;
	trailer: mach_msg_security_trailer_t;
}
export var mach_no_senders_notification_t: interop.StructType<mach_no_senders_notification_t>;

export function mach_port_allocate(task: number, right: number, name: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function mach_port_allocate_full(task: number, right: number, proto: number, qos: interop.Pointer | interop.Reference<mach_port_qos_t> | ArrayBufferLike | ArrayBufferView | null, name: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function mach_port_allocate_name(task: number, right: number, name: number): number;

export function mach_port_allocate_qos(task: number, right: number, qos: interop.Pointer | interop.Reference<mach_port_qos_t> | ArrayBufferLike | ArrayBufferView | null, name: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function mach_port_assert_attributes(task: number, name: number, flavor: number, info: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, infoCnt: number): number;

export function mach_port_deallocate(task: number, name: number): number;

export interface mach_port_deleted_notification_t {
	not_header: mach_msg_header_t;
	NDR: NDR_record_t;
	not_port: number;
	trailer: mach_msg_security_trailer_t;
}
export var mach_port_deleted_notification_t: interop.StructType<mach_port_deleted_notification_t>;

/**
 * @since 2.0
 * @deprecated 15.0
 */
export function mach_port_destroy(task: number, name: number): number;

export interface mach_port_destroyed_notification_t {
	not_header: mach_msg_header_t;
	not_body: mach_msg_body_t;
	not_port: mach_msg_port_descriptor_t;
	trailer: mach_msg_security_trailer_t;
}
export var mach_port_destroyed_notification_t: interop.StructType<mach_port_destroyed_notification_t>;

export function mach_port_destruct(task: number, name: number, srdelta: number, guard: number): number;

export function mach_port_dnrequest_info(task: number, name: number, dnr_total: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, dnr_used: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function mach_port_extract_member(task: number, name: number, pset: number): number;

export function mach_port_extract_right(task: number, name: number, msgt_name: number, poly: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, polyPoly: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function mach_port_get_attributes(task: number, name: number, flavor: number, port_info_out: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, port_info_outCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function mach_port_get_context(task: number, name: number, context: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function mach_port_get_refs(task: number, name: number, right: number, refs: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function mach_port_get_service_port_info(task: number, name: number, sp_info_out: interop.Pointer | interop.Reference<mach_service_port_info_data_t> | ArrayBufferLike | ArrayBufferView | null): number;

export function mach_port_get_set_status(task: number, name: number, members: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<number> | null> | ArrayBufferLike | ArrayBufferView | null, membersCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function mach_port_get_srights(task: number, name: number, srights: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function mach_port_guard(task: number, name: number, guard: number, strict: number): number;

export const enum mach_port_guard_exception_codes {

	kGUARD_EXC_NONE = 0,

	kGUARD_EXC_DESTROY = 1,

	kGUARD_EXC_MOD_REFS = 2,

	kGUARD_EXC_INVALID_OPTIONS = 3,

	kGUARD_EXC_SET_CONTEXT = 4,

	kGUARD_EXC_THREAD_SET_STATE = 5,

	kGUARD_EXC_EXCEPTION_BEHAVIOR_ENFORCE = 6,

	kGUARD_EXC_SERVICE_PORT_VIOLATION_FATAL = 7,

	kGUARD_EXC_UNGUARDED = 8,

	kGUARD_EXC_KOBJECT_REPLY_PORT_SEMANTICS = 9,

	kGUARD_EXC_REQUIRE_REPLY_PORT_SEMANTICS = 10,

	kGUARD_EXC_RESTRICT_VOUCHER_OPERATIONS = 11,

	kGUARD_EXC_MACH_EXC_THREAD_SET_STATE = 12,

	kGUARD_EXC_MOVE_WEAK_REPLY_PORT_FATAL = 13,

	kGUARD_EXC_INCORRECT_GUARD = 16,

	kGUARD_EXC_BOOTSTRAP_PORT_NOTIFICATION = 17,

	kGUARD_EXC_CV_INVALID_EXCEPTION_PORT = 18,

	kGUARD_EXC_IMMOVABLE = 32,

	kGUARD_EXC_RESTRICT_VOUCHER_RECIPE_SIZE = 33,

	kGUARD_EXC_RESTRICT_INLINE_PORT_DESCRIPTORS = 34,

	kGUARD_EXC_STRICT_REPLY = 64,

	kGUARD_EXC_INVALID_NOTIFICATION_REQ = 65,

	kGUARD_EXC_INVALID_MPO_ENTITLEMENT = 66,

	kGUARD_EXC_DESCRIPTOR_VIOLATION = 67,

	kGUARD_EXC_MSG_FILTERED = 128,

	kGUARD_EXC_INVALID_RIGHT = 256,

	kGUARD_EXC_INVALID_NAME = 512,

	kGUARD_EXC_INVALID_VALUE = 1024,

	kGUARD_EXC_INVALID_ARGUMENT = 2048,

	kGUARD_EXC_RIGHT_EXISTS = 4096,

	kGUARD_EXC_KERN_NO_SPACE = 8192,

	kGUARD_EXC_KERN_FAILURE = 16384,

	kGUARD_EXC_KERN_RESOURCE = 32768,

	kGUARD_EXC_SEND_INVALID_REPLY = 65536,

	kGUARD_EXC_SEND_INVALID_VOUCHER = 131072,

	kGUARD_EXC_SEND_INVALID_RIGHT = 262144,

	kGUARD_EXC_RCV_INVALID_NAME = 524288,

	kGUARD_EXC_RCV_GUARDED_DESC = 1048576,

	kGUARD_EXC_SERVICE_PORT_VIOLATION_NON_FATAL = 1048577,

	kGUARD_EXC_WEAK_REPLY_PORT = 1048578,

	kGUARD_EXC_OOL_PORT_ARRAY_CREATION = 1048579,

	kGUARD_EXC_MOVE_WEAK_REPLY_PORT = 1048580,

	kGUARD_EXC_REPLY_PORT_SINGLE_SO_RIGHT = 1048581,

	kGUARD_EXC_INVALID_NOTIFICATION_PORT = 1048582,

	kGUARD_EXC_CV_NOTIFICATION_PORT_REQ = 1048584,

	kGUARD_EXC_MOD_REFS_NON_FATAL = 2097152,

	kGUARD_EXC_IMMOVABLE_NON_FATAL = 4194304
}

export interface mach_port_guard_info_t {
	mpgi_guard: number;
}
export var mach_port_guard_info_t: interop.StructType<mach_port_guard_info_t>;

export function mach_port_guard_with_flags(task: number, name: number, guard: number, flags: number): number;

export interface mach_port_info_ext_t {
	mpie_status: mach_port_status_t;
	mpie_boost_cnt: number;
	reserved: interop.Reference<number>;
}
export var mach_port_info_ext_t: interop.StructType<mach_port_info_ext_t>;

export function mach_port_insert_member(task: number, name: number, pset: number): number;

export function mach_port_insert_right(task: number, name: number, poly: number, polyPoly: number): number;

export function mach_port_is_connection_for_service(task: number, connection_port: number, service_port: number, filter_policy_id: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function mach_port_kernel_object(task: number, name: number, object_type: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, object_addr: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function mach_port_kobject(task: number, name: number, object_type: interop.Pointer | interop.Reference<ipc_info_object_type_t> | ArrayBufferLike | ArrayBufferView | null, object_addr: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function mach_port_kobject_description(task: number, name: number, object_type: interop.Pointer | interop.Reference<ipc_info_object_type_t> | ArrayBufferLike | ArrayBufferView | null, object_addr: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, description: interop.Reference<number>): number;

export interface mach_port_limits_t {
	mpl_qlimit: number;
}
export var mach_port_limits_t: interop.StructType<mach_port_limits_t>;

export function mach_port_mod_refs(task: number, name: number, right: number, delta: number): number;

export function mach_port_move_member(task: number, member: number, after: number): number;

export function mach_port_names(task: number, names: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<number> | null> | ArrayBufferLike | ArrayBufferView | null, namesCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, types: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<number> | null> | ArrayBufferLike | ArrayBufferView | null, typesCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function mach_port_peek(task: number, name: number, trailer_type: number, request_seqnop: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, msg_sizep: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, msg_idp: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, trailer_infop: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, trailer_infopCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export interface mach_port_qos_t {
	name: number;
	prealloc: number;
	pad1: number;
	len: number;
}
export var mach_port_qos_t: interop.StructType<mach_port_qos_t>;

export function mach_port_rename(task: number, old_name: number, new_name: number): number;

export function mach_port_request_notification(task: number, name: number, msgid: number, sync: number, notify: number, notifyPoly: number, previous: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function mach_port_set_attributes(task: number, name: number, flavor: number, port_info: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, port_infoCnt: number): number;

export function mach_port_set_context(task: number, name: number, context: number): number;

export function mach_port_set_mscount(task: number, name: number, mscount: number): number;

export function mach_port_set_seqno(task: number, name: number, seqno: number): number;

export function mach_port_space_basic_info(task: number, basic_info: interop.Pointer | interop.Reference<ipc_info_space_basic_t> | ArrayBufferLike | ArrayBufferView | null): number;

export function mach_port_space_info(space: number, space_info: interop.Pointer | interop.Reference<ipc_info_space_t> | ArrayBufferLike | ArrayBufferView | null, table_info: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<ipc_info_name_t> | null> | ArrayBufferLike | ArrayBufferView | null, table_infoCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, tree_info: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<ipc_info_tree_name_t> | null> | ArrayBufferLike | ArrayBufferView | null, tree_infoCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export interface mach_port_status_t {
	mps_pset: number;
	mps_seqno: number;
	mps_mscount: number;
	mps_qlimit: number;
	mps_msgcount: number;
	mps_sorights: number;
	mps_srights: number;
	mps_pdrequest: number;
	mps_nsrequest: number;
	mps_flags: number;
}
export var mach_port_status_t: interop.StructType<mach_port_status_t>;

export function mach_port_swap_guard(task: number, name: number, old_guard: number, new_guard: number): number;

export function mach_port_type(task: number, name: number, ptype: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function mach_port_unguard(task: number, name: number, guard: number): number;

export function mach_ports_lookup(target_task: number, init_port_set: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<number> | null> | ArrayBufferLike | ArrayBufferView | null, init_port_setCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function mach_ports_register(target_task: number, init_port_set: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, init_port_setCnt: number): number;

export interface mach_send_once_notification_t {
	not_header: mach_msg_header_t;
	trailer: mach_msg_security_trailer_t;
}
export var mach_send_once_notification_t: interop.StructType<mach_send_once_notification_t>;

export interface mach_send_possible_notification_t {
	not_header: mach_msg_header_t;
	NDR: NDR_record_t;
	not_port: number;
	trailer: mach_msg_security_trailer_t;
}
export var mach_send_possible_notification_t: interop.StructType<mach_send_possible_notification_t>;

export interface mach_service_port_info_data_t {
	mspi_string_name: interop.Reference<number>;
	mspi_domain_type: number;
}
export var mach_service_port_info_data_t: interop.StructType<mach_service_port_info_data_t>;

export interface mach_task_basic_info {
	virtual_size: number;
	resident_size: number;
	resident_size_max: number;
	user_time: time_value;
	system_time: time_value;
	policy: number;
	suspend_count: number;
}
export var mach_task_basic_info: interop.StructType<mach_task_basic_info>;

/**
 * @since 14.5
 */
export function mach_task_is_self(task: number): number;

export var mach_task_self_: number;

export function mach_thread_self(): number;

export function mach_timebase_info(info: interop.Pointer | interop.Reference<mach_timebase_infoStruct> | ArrayBufferLike | ArrayBufferView | null): number;

export interface mach_timebase_infoStruct {
	numer: number;
	denom: number;
}
export var mach_timebase_infoStruct: interop.StructType<mach_timebase_infoStruct>;

export interface mach_timespec {
	tv_sec: number;
	tv_nsec: number;
}
export var mach_timespec: interop.StructType<mach_timespec>;

export interface mach_vm_info_region_t {
	vir_start: number;
	vir_end: number;
	vir_object: number;
	vir_offset: number;
	vir_needs_copy: number;
	vir_protection: number;
	vir_max_protection: number;
	vir_inheritance: number;
	vir_wired_count: number;
	vir_user_wired_count: number;
}
export var mach_vm_info_region_t: interop.StructType<mach_vm_info_region_t>;

export interface mach_vm_range {
	min_address: number;
	max_address: number;
}
export var mach_vm_range: interop.StructType<mach_vm_range>;

export const enum mach_vm_range_flags_t {

	MACH_VM_RANGE_NONE = 0
}

export const enum mach_vm_range_flavor_t {

	MACH_VM_RANGE_FLAVOR_INVALID = 0,

	MACH_VM_RANGE_FLAVOR_V1 = 1
}

export interface mach_vm_range_recipe_v1_t {
	flags: mach_vm_range_flags_t;
	range_tag: mach_vm_range_tag_t;
	vm_tag: number;
	range: mach_vm_range;
}
export var mach_vm_range_recipe_v1_t: interop.StructType<mach_vm_range_recipe_v1_t>;

export const enum mach_vm_range_tag_t {

	MACH_VM_RANGE_DEFAULT = 0,

	MACH_VM_RANGE_DATA = 1,

	MACH_VM_RANGE_FIXED = 2
}

export interface mach_vm_read_entry {
	address: number;
	size: number;
}
export var mach_vm_read_entry: interop.StructType<mach_vm_read_entry>;

export function mach_vm_reclaim_update_kernel_accounting_trap(target_tport: number, bytes_reclaimed: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, next_deadline: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function mach_vm_region_info(task: number, address: number, region: interop.Pointer | interop.Reference<vm_info_region_t> | ArrayBufferLike | ArrayBufferView | null, objects: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<vm_info_object_t> | null> | ArrayBufferLike | ArrayBufferView | null, objectsCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function mach_vm_region_info_64(task: number, address: number, region: interop.Pointer | interop.Reference<vm_info_region_64_t> | ArrayBufferLike | ArrayBufferView | null, objects: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<vm_info_object_t> | null> | ArrayBufferLike | ArrayBufferView | null, objectsCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function mach_vm_wire(host_priv: number, task: number, address: number, size: number, desired_access: number): number;

export function mach_voucher_attr_command(voucher: number, key: number, command: number, in_content: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, in_contentCnt: number, out_content: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, out_contentCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export interface mach_voucher_attr_recipe_data_t {
	key: number;
	command: number;
	previous_voucher: number;
	content_size: number;
	content: interop.Reference<number>;
}
export var mach_voucher_attr_recipe_data_t: interop.StructType<mach_voucher_attr_recipe_data_t>;

export function mach_voucher_deallocate(voucher: number): number;

export function mach_voucher_debug_info(task: number, voucher_name: number, recipes: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, recipesCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function mach_voucher_extract_all_attr_recipes(voucher: number, recipes: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, recipesCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function mach_voucher_extract_attr_content(voucher: number, key: number, content: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, contentCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function mach_voucher_extract_attr_recipe(voucher: number, key: number, recipe: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, recipeCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function mach_voucher_extract_attr_recipe_trap(voucher_name: number, key: number, recipe: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, recipe_size: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function mach_wait_until(deadline: number): number;

export function mach_zone_info(host: number, names: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<mach_zone_name_t> | null> | ArrayBufferLike | ArrayBufferView | null, namesCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, info: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<mach_zone_info_t> | null> | ArrayBufferLike | ArrayBufferView | null, infoCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function mach_zone_info_for_zone(host: number, name: mach_zone_name_t, info: interop.Pointer | interop.Reference<mach_zone_info_t> | ArrayBufferLike | ArrayBufferView | null): number;

export interface mach_zone_info_t {
	mzi_count: number;
	mzi_cur_size: number;
	mzi_max_size: number;
	mzi_elem_size: number;
	mzi_alloc_size: number;
	mzi_sum_size: number;
	mzi_exhaustible: number;
	mzi_collectable: number;
}
export var mach_zone_info_t: interop.StructType<mach_zone_info_t>;

export interface mach_zone_name_t {
	mzn_name: interop.Reference<number>;
}
export var mach_zone_name_t: interop.StructType<mach_zone_name_t>;

export function macx_backing_store_recovery(pid: number): number;

export function macx_backing_store_suspend(suspend: number): number;

export function macx_swapoff(filename: number, flags: number): number;

export function macx_swapon(filename: number, flags: number, size: number, priority: number): number;

export function macx_triggers(hi_water: number, low_water: number, flags: number, alert_port: number): number;

export function madvise(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: number, p3: number): number;

export function malloc_create_zone(start_size: number, flags: number): interop.Pointer | interop.Reference<malloc_zone_t> | null;

/**
 * @since 3.0
 */
export function malloc_default_purgeable_zone(): interop.Pointer | interop.Reference<malloc_zone_t> | null;

export function malloc_default_zone(): interop.Pointer | interop.Reference<malloc_zone_t> | null;

export function malloc_destroy_zone(zone: interop.Pointer | interop.Reference<malloc_zone_t> | ArrayBufferLike | ArrayBufferView | null): void;

export function malloc_get_all_zones(task: number, reader: interop.FunctionReference<(p1: number, p2: number, p3: number, p4: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null) => number>, addresses: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<number> | null> | ArrayBufferLike | ArrayBufferView | null, count: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function malloc_get_zone_name(zone: interop.Pointer | interop.Reference<malloc_zone_t> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function malloc_good_size(size: number): number;

export interface malloc_introspection_t {
	enumerator: interop.FunctionReference<(p1: number, p2: interop.Pointer | interop.Reference<any> | null, p3: number, p4: number, p5: interop.FunctionReference<(p1: number, p2: number, p3: number, p4: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null) => number>, p6: interop.FunctionReference<(p1: number, p2: interop.Pointer | interop.Reference<any> | null, p3: number, p4: interop.Pointer | interop.Reference<vm_range_t> | null, p5: number) => void>) => number>;
	good_size: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<malloc_zone_t> | null, p2: number) => number>;
	check: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<malloc_zone_t> | null) => number>;
	print: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<malloc_zone_t> | null, p2: number) => void>;
	log: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<malloc_zone_t> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>;
	force_lock: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<malloc_zone_t> | null) => void>;
	force_unlock: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<malloc_zone_t> | null) => void>;
	statistics: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<malloc_zone_t> | null, p2: interop.Pointer | interop.Reference<malloc_statistics_t> | null) => void>;
	zone_locked: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<malloc_zone_t> | null) => number>;
	enable_discharge_checking: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<malloc_zone_t> | null) => number>;
	disable_discharge_checking: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<malloc_zone_t> | null) => void>;
	discharge: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<malloc_zone_t> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>;
	enumerate_discharged_pointers: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<malloc_zone_t> | null, p2: (p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void) => void>;
	reinit_lock: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<malloc_zone_t> | null) => void>;
	print_task: interop.FunctionReference<(p1: number, p2: number, p3: number, p4: interop.FunctionReference<(p1: number, p2: number, p3: number, p4: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null) => number>, p5: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>) => void>;
	task_statistics: interop.FunctionReference<(p1: number, p2: number, p3: interop.FunctionReference<(p1: number, p2: number, p3: number, p4: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null) => number>, p4: interop.Pointer | interop.Reference<malloc_statistics_t> | null) => void>;
	zone_type: number;
}
export var malloc_introspection_t: interop.StructType<malloc_introspection_t>;

/**
 * @since 3.0
 */
export function malloc_make_nonpurgeable(ptr: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 3.0
 */
export function malloc_make_purgeable(ptr: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function malloc_set_zone_name(zone: interop.Pointer | interop.Reference<malloc_zone_t> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function malloc_size(ptr: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export interface malloc_statistics_t {
	blocks_in_use: number;
	size_in_use: number;
	max_size_in_use: number;
	size_allocated: number;
}
export var malloc_statistics_t: interop.StructType<malloc_statistics_t>;

export const enum malloc_type_callsite_flags_v0_t {

	MALLOC_TYPE_CALLSITE_FLAGS_V0_NONE = 0,

	MALLOC_TYPE_CALLSITE_FLAGS_V0_FIXED_SIZE = 1,

	MALLOC_TYPE_CALLSITE_FLAGS_V0_ARRAY = 2
}

export const enum malloc_type_kind_v0_t {

	MALLOC_TYPE_KIND_V0_OTHER = 0,

	MALLOC_TYPE_KIND_V0_OBJC = 1,

	MALLOC_TYPE_KIND_V0_SWIFT = 2,

	MALLOC_TYPE_KIND_V0_CXX = 3
}

export interface malloc_type_layout_semantics_v0_t {
	contains_data_pointer: boolean;
	contains_struct_pointer: boolean;
	contains_immutable_pointer: boolean;
	contains_anonymous_pointer: boolean;
	is_reference_counted: boolean;
	reserved_0: number;
	contains_generic_data: boolean;
	reserved_1: number;
}
export var malloc_type_layout_semantics_v0_t: interop.StructType<malloc_type_layout_semantics_v0_t>;

export interface malloc_type_summary_v0_t {
	version: number;
	reserved_0: number;
	callsite_flags: malloc_type_callsite_flags_v0_t;
	type_kind: malloc_type_kind_v0_t;
	reserved_1: number;
	layout_semantics: malloc_type_layout_semantics_v0_t;
}
export var malloc_type_summary_v0_t: interop.StructType<malloc_type_summary_v0_t>;

/**
 * @since 26.0
 */
export function malloc_type_zone_malloc_with_options(zone: interop.Pointer | interop.Reference<malloc_zone_t> | ArrayBufferLike | ArrayBufferView | null, alignment: number, size: number, type_id: number, opts: malloc_zone_malloc_options_t): interop.Pointer | interop.Reference<any> | null;

export function malloc_zone_batch_free(zone: interop.Pointer | interop.Reference<malloc_zone_t> | ArrayBufferLike | ArrayBufferView | null, to_be_freed: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, num: number): void;

export function malloc_zone_batch_malloc(zone: interop.Pointer | interop.Reference<malloc_zone_t> | ArrayBufferLike | ArrayBufferView | null, size: number, results: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, num_requested: number): number;

export function malloc_zone_calloc(zone: interop.Pointer | interop.Reference<malloc_zone_t> | ArrayBufferLike | ArrayBufferView | null, num_items: number, size: number): interop.Pointer | interop.Reference<any> | null;

export function malloc_zone_check(zone: interop.Pointer | interop.Reference<malloc_zone_t> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 4.3
 */
export function malloc_zone_disable_discharge_checking(zone: interop.Pointer | interop.Reference<malloc_zone_t> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 4.3
 */
export function malloc_zone_discharge(zone: interop.Pointer | interop.Reference<malloc_zone_t> | ArrayBufferLike | ArrayBufferView | null, memory: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 4.3
 */
export function malloc_zone_enable_discharge_checking(zone: interop.Pointer | interop.Reference<malloc_zone_t> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 4.3
 */
export function malloc_zone_enumerate_discharged_pointers(zone: interop.Pointer | interop.Reference<malloc_zone_t> | ArrayBufferLike | ArrayBufferView | null, report_discharged: (p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void): void;

export function malloc_zone_free(zone: interop.Pointer | interop.Reference<malloc_zone_t> | ArrayBufferLike | ArrayBufferView | null, ptr: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function malloc_zone_from_ptr(ptr: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<malloc_zone_t> | null;

export function malloc_zone_log(zone: interop.Pointer | interop.Reference<malloc_zone_t> | ArrayBufferLike | ArrayBufferView | null, address: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function malloc_zone_malloc(zone: interop.Pointer | interop.Reference<malloc_zone_t> | ArrayBufferLike | ArrayBufferView | null, size: number): interop.Pointer | interop.Reference<any> | null;

export const enum malloc_zone_malloc_options_t {

	MALLOC_ZONE_MALLOC_OPTION_NONE = 0,

	MALLOC_ZONE_MALLOC_OPTION_CLEAR = 1,

	MALLOC_ZONE_MALLOC_OPTION_CANONICAL_TAG = 2
}

/**
 * @since 26.0
 */
export function malloc_zone_malloc_with_options(zone: interop.Pointer | interop.Reference<malloc_zone_t> | ArrayBufferLike | ArrayBufferView | null, align: number, size: number, opts: malloc_zone_malloc_options_t): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 3.0
 */
export function malloc_zone_memalign(zone: interop.Pointer | interop.Reference<malloc_zone_t> | ArrayBufferLike | ArrayBufferView | null, alignment: number, size: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 4.3
 */
export function malloc_zone_pressure_relief(zone: interop.Pointer | interop.Reference<malloc_zone_t> | ArrayBufferLike | ArrayBufferView | null, goal: number): number;

export function malloc_zone_print(zone: interop.Pointer | interop.Reference<malloc_zone_t> | ArrayBufferLike | ArrayBufferView | null, verbose: number): void;

export function malloc_zone_print_ptr_info(ptr: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function malloc_zone_realloc(zone: interop.Pointer | interop.Reference<malloc_zone_t> | ArrayBufferLike | ArrayBufferView | null, ptr: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number): interop.Pointer | interop.Reference<any> | null;

export function malloc_zone_register(zone: interop.Pointer | interop.Reference<malloc_zone_t> | ArrayBufferLike | ArrayBufferView | null): void;

export function malloc_zone_statistics(zone: interop.Pointer | interop.Reference<malloc_zone_t> | ArrayBufferLike | ArrayBufferView | null, stats: interop.Pointer | interop.Reference<malloc_statistics_t> | ArrayBufferLike | ArrayBufferView | null): void;

export interface malloc_zone_t {
	reserved1: interop.Pointer | interop.Reference<any> | null;
	reserved2: interop.Pointer | interop.Reference<any> | null;
	size: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<malloc_zone_t> | null, p2: interop.Pointer | interop.Reference<any> | null) => number>;
	malloc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<malloc_zone_t> | null, p2: number) => interop.Pointer | interop.Reference<any> | null>;
	calloc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<malloc_zone_t> | null, p2: number, p3: number) => interop.Pointer | interop.Reference<any> | null>;
	valloc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<malloc_zone_t> | null, p2: number) => interop.Pointer | interop.Reference<any> | null>;
	free: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<malloc_zone_t> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>;
	realloc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<malloc_zone_t> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number) => interop.Pointer | interop.Reference<any> | null>;
	destroy: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<malloc_zone_t> | null) => void>;
	zone_name: interop.Pointer | interop.Reference<any> | null;
	batch_malloc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<malloc_zone_t> | null, p2: number, p3: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null, p4: number) => number>;
	batch_free: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<malloc_zone_t> | null, p2: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null, p3: number) => void>;
	introspect: interop.Pointer | interop.Reference<malloc_introspection_t> | null;
	version: number;
	memalign: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<malloc_zone_t> | null, p2: number, p3: number) => interop.Pointer | interop.Reference<any> | null>;
	free_definite_size: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<malloc_zone_t> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number) => void>;
	pressure_relief: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<malloc_zone_t> | null, p2: number) => number>;
	claimed_address: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<malloc_zone_t> | null, p2: interop.Pointer | interop.Reference<any> | null) => number>;
	try_free_default: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<malloc_zone_t> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>;
	malloc_with_options: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<malloc_zone_t> | null, p2: number, p3: number, p4: number) => interop.Pointer | interop.Reference<any> | null>;
	malloc_type_malloc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<malloc_zone_t> | null, p2: number, p3: number) => interop.Pointer | interop.Reference<any> | null>;
	malloc_type_calloc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<malloc_zone_t> | null, p2: number, p3: number, p4: number) => interop.Pointer | interop.Reference<any> | null>;
	malloc_type_realloc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<malloc_zone_t> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number, p4: number) => interop.Pointer | interop.Reference<any> | null>;
	malloc_type_memalign: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<malloc_zone_t> | null, p2: number, p3: number, p4: number) => interop.Pointer | interop.Reference<any> | null>;
	malloc_type_malloc_with_options: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<malloc_zone_t> | null, p2: number, p3: number, p4: number, p5: number) => interop.Pointer | interop.Reference<any> | null>;
}
export var malloc_zone_t: interop.StructType<malloc_zone_t>;

export function malloc_zone_unregister(zone: interop.Pointer | interop.Reference<malloc_zone_t> | ArrayBufferLike | ArrayBufferView | null): void;

export function malloc_zone_valloc(zone: interop.Pointer | interop.Reference<malloc_zone_t> | ArrayBufferLike | ArrayBufferView | null, size: number): interop.Pointer | interop.Reference<any> | null;

export function mbr_check_membership(user: interop.Reference<number>, group: interop.Reference<number>, ismember: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function mbr_check_service_membership(user: interop.Reference<number>, servicename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ismember: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function mbr_gid_to_uuid(gid: number, uu: interop.Reference<number>): number;

export function mbr_identifier_to_uuid(id_type: number, identifier: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, identifier_size: number, uu: interop.Reference<number>): number;

export function mbr_sid_to_string(sid: interop.Pointer | interop.Reference<nt_sid_t> | ArrayBufferLike | ArrayBufferView | null, string: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function mbr_sid_to_uuid(sid: interop.Pointer | interop.Reference<nt_sid_t> | ArrayBufferLike | ArrayBufferView | null, uu: interop.Reference<number>): number;

export function mbr_string_to_sid(string: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, sid: interop.Pointer | interop.Reference<nt_sid_t> | ArrayBufferLike | ArrayBufferView | null): number;

export function mbr_uid_to_uuid(uid: number, uu: interop.Reference<number>): number;

export function mbr_uuid_to_id(uu: interop.Reference<number>, uid_or_gid: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, id_type: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function mbr_uuid_to_sid(uu: interop.Reference<number>, sid: interop.Pointer | interop.Reference<nt_sid_t> | ArrayBufferLike | ArrayBufferView | null): number;

export interface memory_object_attr_info {
	copy_strategy: number;
	cluster_size: number;
	may_cache_object: number;
	temporary: number;
}
export var memory_object_attr_info: interop.StructType<memory_object_attr_info>;

export interface memory_object_behave_info {
	copy_strategy: number;
	temporary: number;
	invalidate: number;
	silent_overwrite: number;
	advisory_pageout: number;
}
export var memory_object_behave_info: interop.StructType<memory_object_behave_info>;

export interface memory_object_perf_info {
	cluster_size: number;
	may_cache: number;
}
export var memory_object_perf_info: interop.StructType<memory_object_perf_info>;

export function mig_allocate(p1: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, p2: number): void;

export function mig_dealloc_reply_port(reply_port: number): void;

export function mig_deallocate(p1: number, p2: number): void;

export function mig_get_reply_port(): number;

export function mig_put_reply_port(reply_port: number): void;

export interface mig_reply_error_t {
	Head: mach_msg_header_t;
	NDR: NDR_record_t;
	RetCode: number;
}
export var mig_reply_error_t: interop.StructType<mig_reply_error_t>;

export function mig_reply_setup(p1: interop.Pointer | interop.Reference<mach_msg_header_t> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<mach_msg_header_t> | ArrayBufferLike | ArrayBufferView | null): void;

export function mig_strncpy(dest: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, src: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): number;

export function mig_strncpy_zerofill(dest: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, src: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): number;

export function mig_strncpy_zerofillFunction(dest: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, src: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): number;

export interface mig_subsystem {
	server: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<mach_msg_header_t> | null) => interop.FunctionReference<(p1: interop.Pointer | interop.Reference<mach_msg_header_t> | null, p2: interop.Pointer | interop.Reference<mach_msg_header_t> | null) => void>>;
	start: number;
	end: number;
	maxsize: number;
	reserved: number;
	routine: interop.Reference<routine_descriptor>;
}
export var mig_subsystem: interop.StructType<mig_subsystem>;

export interface mig_symtab_t {
	ms_routine_name: interop.Pointer | interop.Reference<any> | null;
	ms_routine_number: number;
	ms_routine: interop.FunctionReference<() => void>;
}
export var mig_symtab_t: interop.StructType<mig_symtab_t>;

export function mincore(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: number, p3: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function minherit(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: number, p3: number): number;

export function mkdir(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: number): number;

/**
 * @since 8.0
 */
export function mkdirat(p1: number, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: number): number;

export function mkdirx_np(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function mkfifo(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: number): number;

/**
 * @since 16.0
 */
export function mkfifoat(p1: number, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: number): number;

export function mkfifox_np(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function mknod(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: number, p3: number): number;

/**
 * @since 16.0
 */
export function mknodat(p1: number, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: number, p4: number): number;

export function mlock(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: number): number;

export function mlockall(p1: number): number;

export function mmap(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: number, p3: number, p4: number, p5: number, p6: number): interop.Pointer | interop.Reference<any> | null;

export function mount(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: number, p4: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export const enum mpo_flags_t {

	MPO_PORT = 0,

	MPO_SERVICE_PORT = 1024,

	MPO_CONNECTION_PORT = 2048,

	MPO_REPLY_PORT = 4096,

	MPO_WEAK_REPLY_PORT = 16384,

	MPO_NOTIFICATION_PORT = 17408,

	MPO_EXCEPTION_PORT = 32768,

	MPO_CONNECTION_PORT_WITH_PORT_ARRAY = 65536
}

export function mprotect(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: number, p3: number): number;

export interface msg {
	msg_next: interop.Pointer | interop.Reference<msg> | null;
	msg_type: number;
	msg_ts: number;
	msg_spot: number;
	label: interop.Pointer | interop.Reference<any> | null;
}
export var msg: interop.StructType<msg>;

export interface msg_labels_t {
	sender: number;
}
export var msg_labels_t: interop.StructType<msg_labels_t>;

export function msgctl(p1: number, p2: number, p3: interop.Pointer | interop.Reference<__msqid_ds_new> | ArrayBufferLike | ArrayBufferView | null): number;

export function msgget(p1: number, p2: number): number;

export interface msghdr {
	msg_name: interop.Pointer | interop.Reference<any> | null;
	msg_namelen: number;
	msg_iov: interop.Pointer | interop.Reference<iovec> | null;
	msg_iovlen: number;
	msg_control: interop.Pointer | interop.Reference<any> | null;
	msg_controllen: number;
	msg_flags: number;
}
export var msghdr: interop.StructType<msghdr>;

export interface msginfo {
	msgmax: number;
	msgmni: number;
	msgmnb: number;
	msgtql: number;
	msgssz: number;
	msgseg: number;
}
export var msginfo: interop.StructType<msginfo>;

export function msgrcv(p1: number, p2: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: number, p4: number, p5: number): number;

export function msgsnd(p1: number, p2: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: number, p4: number): number;

export function mstats(): mstatsStruct;

export interface mstatsStruct {
	bytes_total: number;
	chunks_used: number;
	bytes_used: number;
	chunks_free: number;
	bytes_free: number;
}
export var mstatsStruct: interop.StructType<mstatsStruct>;

export function msync(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: number, p3: number): number;

export function munlock(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: number): number;

export function munlockall(): number;

export function munmap(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: number): number;

export interface mymsg {
	mtype: number;
	mtext: interop.Reference<number>;
}
export var mymsg: interop.StructType<mymsg>;

export interface nd_opt_dnr {
	nd_opt_dnr_type: number;
	nd_opt_dnr_len: number;
	nd_opt_dnr_svc_priority: interop.Reference<number>;
	nd_opt_dnr_lifetime: interop.Reference<number>;
	nd_opt_dnr_adn_len: interop.Reference<number>;
	nd_opt_dnr_continuation: interop.Reference<number>;
}
export var nd_opt_dnr: interop.StructType<nd_opt_dnr>;

export interface nd_opt_dnssl {
	nd_opt_dnssl_type: number;
	nd_opt_dnssl_len: number;
	nd_opt_dnssl_reserved: number;
	nd_opt_dnssl_lifetime: number;
	nd_opt_dnssl_domains: interop.Reference<number>;
}
export var nd_opt_dnssl: interop.StructType<nd_opt_dnssl>;

export interface nd_opt_hdr {
	nd_opt_type: number;
	nd_opt_len: number;
}
export var nd_opt_hdr: interop.StructType<nd_opt_hdr>;

export interface nd_opt_mtu {
	nd_opt_mtu_type: number;
	nd_opt_mtu_len: number;
	nd_opt_mtu_reserved: number;
	nd_opt_mtu_mtu: number;
}
export var nd_opt_mtu: interop.StructType<nd_opt_mtu>;

export interface nd_opt_nonce {
	nd_opt_nonce_type: number;
	nd_opt_nonce_len: number;
	nd_opt_nonce: interop.Reference<number>;
}
export var nd_opt_nonce: interop.StructType<nd_opt_nonce>;

export interface nd_opt_pref64 {
	nd_opt_pref64_type: number;
	nd_opt_pref64_len: number;
	nd_opt_pref64_scaled_lifetime_plc: number;
	nd_opt_pref64_prefix: interop.Reference<number>;
}
export var nd_opt_pref64: interop.StructType<nd_opt_pref64>;

export interface nd_opt_pvd {
	nd_opt_pvd_type: number;
	nd_opt_pvd_len: number;
	nd_opt_flags_delay: interop.Reference<number>;
	nd_opt_pvd_seq: number;
	nd_opt_pvd_id: interop.Reference<number>;
}
export var nd_opt_pvd: interop.StructType<nd_opt_pvd>;

export interface nd_opt_rd_hdr {
	nd_opt_rh_type: number;
	nd_opt_rh_len: number;
	nd_opt_rh_reserved1: number;
	nd_opt_rh_reserved2: number;
}
export var nd_opt_rd_hdr: interop.StructType<nd_opt_rd_hdr>;

export interface nd_opt_route_info {
	nd_opt_rti_type: number;
	nd_opt_rti_len: number;
	nd_opt_rti_prefixlen: number;
	nd_opt_rti_flags: number;
	nd_opt_rti_lifetime: number;
}
export var nd_opt_route_info: interop.StructType<nd_opt_route_info>;

export interface net_event_data {
	if_family: number;
	if_unit: number;
	if_name: interop.Reference<number>;
}
export var net_event_data: interop.StructType<net_event_data>;

export interface netent {
	n_name: interop.Pointer | interop.Reference<any> | null;
	n_aliases: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null;
	n_addrtype: number;
	n_net: number;
}
export var netent: interop.StructType<netent>;

export interface netfs_status {
	ns_status: number;
	ns_mountopts: interop.Reference<number>;
	ns_waittime: number;
	ns_threadcount: number;
	ns_threadids: interop.Reference<number>;
}
export var netfs_status: interop.StructType<netfs_status>;

export function nftw(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<statStruct> | null, p3: number, p4: interop.Pointer | interop.Reference<FTW> | null) => number>, p3: number, p4: number): number;

export interface ni_reply_fqdn {
	ni_fqdn_ttl: number;
	ni_fqdn_namelen: number;
	ni_fqdn_name: interop.Reference<number>;
}
export var ni_reply_fqdn: interop.StructType<ni_reply_fqdn>;

export function nl_langinfo(p1: number): interop.Pointer | interop.Reference<any> | null;

export function nl_langinfo_l(p1: number, p2: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export const noErr: number;

export const normal: number;

export interface nt_sid_t {
	sid_kind: number;
	sid_authcount: number;
	sid_authority: interop.Reference<number>;
	sid_authorities: interop.Reference<number>;
}
export var nt_sid_t: interop.StructType<nt_sid_t>;

export interface ntsid_t {
	sid_kind: number;
	sid_authcount: number;
	sid_authority: interop.Reference<number>;
	sid_authorities: interop.Reference<number>;
}
export var ntsid_t: interop.StructType<ntsid_t>;

export function openat_authenticated_np(p1: number, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: number, p4: number): number;

export function opendev(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: number, p3: number, p4: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

export function opendir(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<DIR> | null;

export function openlog(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: number, p3: number): void;

export function openpty(p1: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, p3: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p4: interop.Pointer | interop.Reference<termios> | ArrayBufferLike | ArrayBufferView | null, p5: interop.Pointer | interop.Reference<winsize> | ArrayBufferLike | ArrayBufferView | null): number;

export function openx_np(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: number, p3: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export var optarg: interop.Pointer | interop.Reference<any> | null;

export var opterr: number;

export var optind: number;

export interface option {
	name: interop.Pointer | interop.Reference<any> | null;
	has_arg: number;
	flag: interop.Pointer | interop.Reference<number> | null;
	val: number;
}
export var option: interop.StructType<option>;

export var optopt: number;

export var optreset: number;

export const enum os_clockid_t {

	OS_CLOCK_MACH_ABSOLUTE_TIME = 32
}

/**
 * @since 27.0
 */
export function os_lockdown_mode_enabled(): boolean;

/**
 * @since 13.0
 */
export function os_proc_available_memory(): number;

/**
 * @since 26.0
 */
export function os_security_config_get(): os_security_config_t;

/**
 * @since 26.0
 */
export function os_security_config_get_for_proc(pid: number, config: interop.Pointer | interop.Reference<os_security_config_t> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 26.0
 */
export function os_security_config_get_for_task(task: number, config: interop.Pointer | interop.Reference<os_security_config_t> | ArrayBufferLike | ArrayBufferView | null): number;

export const enum os_security_config_t {

	OS_SECURITY_CONFIG_NONE = 0,

	OS_SECURITY_CONFIG_HARDENED_HEAP = 1,

	OS_SECURITY_CONFIG_TPRO = 2,

	OS_SECURITY_CONFIG_MTE = 4,

	OS_SECURITY_CONFIG_SCRIPT_RESTRICTIONS = 64,

	OS_SECURITY_CONFIG_GUARD_OBJECTS = 256
}

export interface os_unfair_lock {
	_os_unfair_lock_opaque: number;
}
export var os_unfair_lock: interop.StructType<os_unfair_lock>;

/**
 * @since 10.0
 */
export function os_unfair_lock_assert_not_owner(lock: interop.Pointer | interop.Reference<os_unfair_lock> | ArrayBufferLike | ArrayBufferView): void;

/**
 * @since 10.0
 */
export function os_unfair_lock_assert_owner(lock: interop.Pointer | interop.Reference<os_unfair_lock> | ArrayBufferLike | ArrayBufferView): void;

export const enum os_unfair_lock_flags_t {

	OS_UNFAIR_LOCK_FLAG_NONE = 0,

	OS_UNFAIR_LOCK_FLAG_ADAPTIVE_SPIN = 262144
}

/**
 * @since 10.0
 */
export function os_unfair_lock_lock(lock: interop.Pointer | interop.Reference<os_unfair_lock> | ArrayBufferLike | ArrayBufferView): void;

/**
 * @since 18.0
 */
export function os_unfair_lock_lock_with_flags(lock: interop.Pointer | interop.Reference<os_unfair_lock> | ArrayBufferLike | ArrayBufferView, flags: os_unfair_lock_flags_t): void;

/**
 * @since 10.0
 */
export function os_unfair_lock_trylock(lock: interop.Pointer | interop.Reference<os_unfair_lock> | ArrayBufferLike | ArrayBufferView): boolean;

/**
 * @since 10.0
 */
export function os_unfair_lock_unlock(lock: interop.Pointer | interop.Reference<os_unfair_lock> | ArrayBufferLike | ArrayBufferView): void;

export interface ostat {
	st_dev: number;
	st_ino: number;
	st_mode: number;
	st_nlink: number;
	st_uid: number;
	st_gid: number;
	st_rdev: number;
	st_size: number;
	st_atimespec: timespec;
	st_mtimespec: timespec;
	st_ctimespec: timespec;
	st_blksize: number;
	st_blocks: number;
	st_flags: number;
	st_gen: number;
}
export var ostat: interop.StructType<ostat>;

export const outline: number;

export function panic_init(p1: number): void;

export interface passwd {
	pw_name: interop.Pointer | interop.Reference<any> | null;
	pw_passwd: interop.Pointer | interop.Reference<any> | null;
	pw_uid: number;
	pw_gid: number;
	pw_change: number;
	pw_class: interop.Pointer | interop.Reference<any> | null;
	pw_gecos: interop.Pointer | interop.Reference<any> | null;
	pw_dir: interop.Pointer | interop.Reference<any> | null;
	pw_shell: interop.Pointer | interop.Reference<any> | null;
	pw_expire: number;
}
export var passwd: interop.StructType<passwd>;

export interface persona_modify_info {
	persona_id: number;
	unique_pid: number;
}
export var persona_modify_info: interop.StructType<persona_modify_info>;

export interface persona_token {
	originator: proc_persona_info;
	proximate: proc_persona_info;
}
export var persona_token: interop.StructType<persona_token>;

export function pfctlinput(p1: number, p2: interop.Pointer | interop.Reference<sockaddr> | ArrayBufferLike | ArrayBufferView | null): void;

export function pid_for_task(t: number, x: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export interface policy_bases {
	ts: policy_timeshare_base;
	rr: policy_rr_base;
	fifo: policy_fifo_base;
}
export var policy_bases: interop.StructType<policy_bases>;

export interface policy_fifo_base {
	base_priority: number;
}
export var policy_fifo_base: interop.StructType<policy_fifo_base>;

export interface policy_fifo_info {
	max_priority: number;
	base_priority: number;
	depressed: number;
	depress_priority: number;
}
export var policy_fifo_info: interop.StructType<policy_fifo_info>;

export interface policy_fifo_limit {
	max_priority: number;
}
export var policy_fifo_limit: interop.StructType<policy_fifo_limit>;

export interface policy_infos {
	ts: policy_timeshare_info;
	rr: policy_rr_info;
	fifo: policy_fifo_info;
}
export var policy_infos: interop.StructType<policy_infos>;

export interface policy_limits {
	ts: policy_timeshare_limit;
	rr: policy_rr_limit;
	fifo: policy_fifo_limit;
}
export var policy_limits: interop.StructType<policy_limits>;

export interface policy_rr_base {
	base_priority: number;
	quantum: number;
}
export var policy_rr_base: interop.StructType<policy_rr_base>;

export interface policy_rr_info {
	max_priority: number;
	base_priority: number;
	quantum: number;
	depressed: number;
	depress_priority: number;
}
export var policy_rr_info: interop.StructType<policy_rr_info>;

export interface policy_rr_limit {
	max_priority: number;
}
export var policy_rr_limit: interop.StructType<policy_rr_limit>;

export interface policy_timeshare_base {
	base_priority: number;
}
export var policy_timeshare_base: interop.StructType<policy_timeshare_base>;

export interface policy_timeshare_info {
	max_priority: number;
	base_priority: number;
	cur_priority: number;
	depressed: number;
	depress_priority: number;
}
export var policy_timeshare_info: interop.StructType<policy_timeshare_info>;

export interface policy_timeshare_limit {
	max_priority: number;
}
export var policy_timeshare_limit: interop.StructType<policy_timeshare_limit>;

export function poll(p1: interop.Pointer | interop.Reference<pollfd> | ArrayBufferLike | ArrayBufferView | null, p2: number, p3: number): number;

export interface pollfd {
	fd: number;
	events: number;
	revents: number;
}
export var pollfd: interop.StructType<pollfd>;

export function port_obj_init(p1: number): void;

export var port_obj_table: interop.Pointer | interop.Reference<port_obj_tentry> | null;

export var port_obj_table_size: number;

export interface port_obj_tentry {
	pos_value: interop.Pointer | interop.Reference<any> | null;
	pos_type: number;
}
export var port_obj_tentry: interop.StructType<port_obj_tentry>;

export function posix_madvise(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: number, p3: number): number;

/**
 * @since 2.0
 */
export function posix_spawn(p1: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, p4: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, __argv: interop.Reference<interop.Pointer | interop.Reference<any> | null>, __envp: interop.Reference<interop.Pointer | interop.Reference<any> | null>): number;

/**
 * @since 2.0
 */
export function posix_spawn_file_actions_addclose(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, p2: number): number;

/**
 * @since 2.0
 */
export function posix_spawn_file_actions_adddup2(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, p2: number, p3: number): number;

/**
 * @since 4.3
 */
export function posix_spawn_file_actions_addinherit_np(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, p2: number): number;

/**
 * @since 2.0
 */
export function posix_spawn_file_actions_addopen(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, p2: number, p3: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p4: number, p5: number): number;

/**
 * @since 2.0
 */
export function posix_spawn_file_actions_destroy(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function posix_spawn_file_actions_init(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function posix_spawnattr_destroy(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 8.0
 */
export function posix_spawnattr_get_qos_class_np(__attr: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, __qos_class: interop.Pointer | interop.Reference<qos_class_t> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 14.0
 */
export function posix_spawnattr_getarchpref_np(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, p2: number, p3: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, p4: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, p5: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function posix_spawnattr_getbinpref_np(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, p2: number, p3: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, p4: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function posix_spawnattr_getflags(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function posix_spawnattr_getpgroup(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function posix_spawnattr_getsigdefault(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function posix_spawnattr_getsigmask(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function posix_spawnattr_init(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

export function posix_spawnattr_set_4k_page_size_np(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

export function posix_spawnattr_set_csm_np(attr: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, flags: number): number;

/**
 * @since 8.0
 */
export function posix_spawnattr_set_qos_class_np(__attr: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, __qos_class: qos_class_t): number;

/**
 * @since 14.0
 */
export function posix_spawnattr_setarchpref_np(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, p2: number, p3: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, p4: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, p5: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 3.2
 */
export function posix_spawnattr_setauditsessionport_np(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, p2: number): number;

/**
 * @since 2.0
 */
export function posix_spawnattr_setbinpref_np(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, p2: number, p3: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, p4: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function posix_spawnattr_setexceptionports_np(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, p2: number, p3: number, p4: number, p5: number): number;

/**
 * @since 2.0
 */
export function posix_spawnattr_setflags(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, p2: number): number;

export function posix_spawnattr_setnosmt_np(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function posix_spawnattr_setpgroup(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, p2: number): number;

/**
 * @since 2.0
 */
export function posix_spawnattr_setsigdefault(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function posix_spawnattr_setsigmask(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function posix_spawnattr_setspecialport_np(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, p2: number, p3: number): number;

/**
 * @since 2.0
 */
export function posix_spawnp(p1: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, p4: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, __argv: interop.Reference<interop.Pointer | interop.Reference<any> | null>, __envp: interop.Reference<interop.Pointer | interop.Reference<any> | null>): number;

/**
 * @since 14.0
 */
export function preadv(p1: number, p2: interop.Pointer | interop.Reference<iovec> | ArrayBufferLike | ArrayBufferView | null, p3: number, p4: number): number;

export interface proc_persona_info {
	unique_pid: number;
	pid: number;
	flags: number;
	pidversion: number;
	persona_id: number;
	uid: number;
	gid: number;
	macho_uuid: interop.Reference<number>;
}
export var proc_persona_info: interop.StructType<proc_persona_info>;

export function processor_assign(processor: number, new_set: number, wait: number): number;

export function processor_control(processor: number, processor_cmd: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, processor_cmdCnt: number): number;

export interface processor_cpu_counters_info {
	user_time_mach: number;
	system_time_mach: number;
	idle_time_mach: number;
	cycles: number;
	instructions: number;
	energy_nj: number;
}
export var processor_cpu_counters_info: interop.StructType<processor_cpu_counters_info>;

export interface processor_cpu_load_info {
	cpu_ticks: interop.Reference<number>;
}
export var processor_cpu_load_info: interop.StructType<processor_cpu_load_info>;

export function processor_exit(processor: number): number;

export function processor_get_assignment(processor: number, assigned_set: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function processor_info(processor: number, flavor: number, host: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, processor_info_out: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, processor_info_outCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export interface processor_set_basic_info {
	processor_count: number;
	default_policy: number;
}
export var processor_set_basic_info: interop.StructType<processor_set_basic_info>;

export function processor_set_create(host: number, new_set: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, new_name: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function processor_set_default(host: number, default_set: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function processor_set_destroy(set: number): number;

export function processor_set_info(set_name: number, flavor: number, host: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, info_out: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, info_outCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export interface processor_set_load_info {
	task_count: number;
	thread_count: number;
	load_average: number;
	mach_factor: number;
}
export var processor_set_load_info: interop.StructType<processor_set_load_info>;

export function processor_set_max_priority(processor_set: number, max_priority: number, change_threads: number): number;

export function processor_set_policy_control(pset: number, flavor: number, policy_info: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, policy_infoCnt: number, change: number): number;

export function processor_set_policy_disable(processor_set: number, policy: number, change_threads: number): number;

export function processor_set_policy_enable(processor_set: number, policy: number): number;

export function processor_set_stack_usage(pset: number, ltotal: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, space: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, resident: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, maxusage: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, maxstack: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function processor_set_statistics(pset: number, flavor: number, info_out: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, info_outCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function processor_set_tasks(processor_set: number, task_list: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<number> | null> | ArrayBufferLike | ArrayBufferView | null, task_listCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function processor_set_tasks_with_flavor(processor_set: number, flavor: number, task_list: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<number> | null> | ArrayBufferLike | ArrayBufferView | null, task_listCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function processor_set_threads(processor_set: number, thread_list: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<number> | null> | ArrayBufferLike | ArrayBufferView | null, thread_listCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function processor_start(processor: number): number;

export interface protoent {
	p_name: interop.Pointer | interop.Reference<any> | null;
	p_aliases: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null;
	p_proto: number;
}
export var protoent: interop.StructType<protoent>;

/**
 * @since 10.0
 */
export function pthread_create_from_mach_thread(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<_opaque_pthread_t> | null> | ArrayBufferLike | ArrayBufferView, p2: interop.Pointer | interop.Reference<_opaque_pthread_attr_t> | ArrayBufferLike | ArrayBufferView | null, p3: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<any> | null>, p4: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function pututxline(p1: interop.Pointer | interop.Reference<utmpx> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<utmpx> | null;

/**
 * @since 14.0
 */
export function pwritev(p1: number, p2: interop.Pointer | interop.Reference<iovec> | ArrayBufferLike | ArrayBufferView | null, p3: number, p4: number): number;

export function quotactl(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: number, p3: number, p4: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export interface radvisory {
	ra_offset: number;
	ra_count: number;
}
export var radvisory: interop.StructType<radvisory>;

export interface radvisoryv {
	rav_flags: number;
	rav_count: number;
	rav_ranges: interop.Pointer | interop.Reference<radvisory> | null;
}
export var radvisoryv: interop.StructType<radvisoryv>;

export interface rb_node_t {
	opaque: interop.Reference<interop.Pointer | interop.Reference<any> | null>;
}
export var rb_node_t: interop.StructType<rb_node_t>;

/**
 * @since 7.0
 */
export function rb_tree_count(p1: interop.Pointer | interop.Reference<rb_tree_t> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 7.0
 */
export function rb_tree_find_node(p1: interop.Pointer | interop.Reference<rb_tree_t> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 7.0
 */
export function rb_tree_find_node_geq(p1: interop.Pointer | interop.Reference<rb_tree_t> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 7.0
 */
export function rb_tree_find_node_leq(p1: interop.Pointer | interop.Reference<rb_tree_t> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 7.0
 */
export function rb_tree_init(p1: interop.Pointer | interop.Reference<rb_tree_t> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<rb_tree_ops_t> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 */
export function rb_tree_insert_node(p1: interop.Pointer | interop.Reference<rb_tree_t> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 7.0
 */
export function rb_tree_iterate(p1: interop.Pointer | interop.Reference<rb_tree_t> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: number): interop.Pointer | interop.Reference<any> | null;

export interface rb_tree_ops_t {
	rbto_compare_nodes: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null) => number>;
	rbto_compare_key: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null) => number>;
	rbto_node_offset: number;
	rbto_context: interop.Pointer | interop.Reference<any> | null;
}
export var rb_tree_ops_t: interop.StructType<rb_tree_ops_t>;

/**
 * @since 7.0
 */
export function rb_tree_remove_node(p1: interop.Pointer | interop.Reference<rb_tree_t> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export interface rb_tree_t {
	opaque: interop.Reference<interop.Pointer | interop.Reference<any> | null>;
}
export var rb_tree_t: interop.StructType<rb_tree_t>;

export function readdir(p1: interop.Pointer | interop.Reference<DIR> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<dirent> | null;

export function readdir_r(p1: interop.Pointer | interop.Reference<DIR> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<dirent> | ArrayBufferLike | ArrayBufferView | null, p3: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<dirent> | null> | ArrayBufferLike | ArrayBufferView | null): number;

export function readpassphrase(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __bufsiz: number, p4: number): interop.Pointer | interop.Reference<any> | null;

export function readv(p1: number, p2: interop.Pointer | interop.Reference<iovec> | ArrayBufferLike | ArrayBufferView | null, p3: number): number;

export function recv(p1: number, p2: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: number, p4: number): number;

export function recvfrom(p1: number, p2: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: number, p4: number, p5: interop.Pointer | interop.Reference<sockaddr> | ArrayBufferLike | ArrayBufferView | null, p6: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function recvmsg(p1: number, p2: interop.Pointer | interop.Reference<msghdr> | ArrayBufferLike | ArrayBufferView | null, p3: number): number;

export function regcomp(p1: interop.Pointer | interop.Reference<regex_t> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: number): number;

export function regerror(p1: number, p2: interop.Pointer | interop.Reference<regex_t> | ArrayBufferLike | ArrayBufferView | null, p3: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __errbuf_size: number): number;

export interface regex_t {
	re_magic: number;
	re_nsub: number;
	re_endp: interop.Pointer | interop.Reference<any> | null;
	re_g: interop.Pointer | interop.Reference<any> | null;
}
export var regex_t: interop.StructType<regex_t>;

export function regexec(p1: interop.Pointer | interop.Reference<regex_t> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __nmatch: number, __pmatch: interop.Reference<regmatch_t>, p5: number): number;

export function regfree(p1: interop.Pointer | interop.Reference<regex_t> | ArrayBufferLike | ArrayBufferView | null): void;

export interface regmatch_t {
	rm_so: number;
	rm_eo: number;
}
export var regmatch_t: interop.StructType<regmatch_t>;

/**
 * @since 6.0
 */
export function regncomp(p1: interop.Pointer | interop.Reference<regex_t> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __len: number, p4: number): number;

/**
 * @since 6.0
 */
export function regnexec(p1: interop.Pointer | interop.Reference<regex_t> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __len: number, __nmatch: number, __pmatch: interop.Reference<regmatch_t>, p6: number): number;

/**
 * @since 6.0
 */
export function regwcomp(p1: interop.Pointer | interop.Reference<regex_t> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, p3: number): number;

/**
 * @since 6.0
 */
export function regwexec(p1: interop.Pointer | interop.Reference<regex_t> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, __nmatch: number, __pmatch: interop.Reference<regmatch_t>, p5: number): number;

/**
 * @since 6.0
 */
export function regwncomp(p1: interop.Pointer | interop.Reference<regex_t> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, __len: number, p4: number): number;

/**
 * @since 6.0
 */
export function regwnexec(p1: interop.Pointer | interop.Reference<regex_t> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, __len: number, __nmatch: number, __pmatch: interop.Reference<regmatch_t>, p6: number): number;

export function removefile(path: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, state: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, flags: number): number;

export function removefile_cancel(state: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function removefile_state_alloc(): interop.Pointer | interop.Reference<any> | null;

export function removefile_state_free(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function removefile_state_get(state: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, key: number, dst: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function removefile_state_set(state: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, key: number, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function removefileat(fd: number, path: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, state: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, flags: number): number;

export function removexattr(path: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, options: number): number;

export function remque(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function rewinddir(p1: interop.Pointer | interop.Reference<DIR> | ArrayBufferLike | ArrayBufferView | null): void;

export interface routine_descriptor {
	impl_routine: interop.FunctionReference<() => number>;
	stub_routine: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<mach_msg_header_t> | null, p2: interop.Pointer | interop.Reference<mach_msg_header_t> | null) => void>;
	argc: number;
	descr_count: number;
	arg_descr: interop.Pointer | interop.Reference<mach_msg_type_descriptor_t> | null;
	max_reply_msg: number;
}
export var routine_descriptor: interop.StructType<routine_descriptor>;

export interface rpc_routine_arg_descriptor {
	type: number;
	size: number;
	count: number;
	offset: number;
}
export var rpc_routine_arg_descriptor: interop.StructType<rpc_routine_arg_descriptor>;

export interface rpc_routine_descriptor {
	impl_routine: interop.FunctionReference<() => number>;
	stub_routine: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<mach_msg_header_t> | null, p2: interop.Pointer | interop.Reference<mach_msg_header_t> | null) => void>;
	argc: number;
	descr_count: number;
	arg_descr: interop.Pointer | interop.Reference<rpc_routine_arg_descriptor> | null;
	max_reply_msg: number;
}
export var rpc_routine_descriptor: interop.StructType<rpc_routine_descriptor>;

export interface rpc_signature {
	rd: rpc_routine_descriptor;
	rad: interop.Reference<rpc_routine_arg_descriptor>;
}
export var rpc_signature: interop.StructType<rpc_signature>;

export interface rpc_subsystem {
	reserved: interop.Pointer | interop.Reference<any> | null;
	start: number;
	end: number;
	maxsize: number;
	base_addr: number;
	routine: interop.Reference<rpc_routine_descriptor>;
	arg_descriptor: interop.Reference<rpc_routine_arg_descriptor>;
}
export var rpc_subsystem: interop.StructType<rpc_subsystem>;

export interface rpcent {
	r_name: interop.Pointer | interop.Reference<any> | null;
	r_aliases: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null;
	r_number: number;
}
export var rpcent: interop.StructType<rpcent>;

export interface rslvmulti_req {
	sa: interop.Pointer | interop.Reference<sockaddr> | null;
	llsa: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<sockaddr> | null> | null;
}
export var rslvmulti_req: interop.StructType<rslvmulti_req>;

export interface sa_endpoints_t {
	sae_srcif: number;
	sae_srcaddr: interop.Pointer | interop.Reference<sockaddr> | null;
	sae_srcaddrlen: number;
	sae_dstaddr: interop.Pointer | interop.Reference<sockaddr> | null;
	sae_dstaddrlen: number;
}
export var sa_endpoints_t: interop.StructType<sa_endpoints_t>;

export interface sadb_address {
	sadb_address_len: number;
	sadb_address_exttype: number;
	sadb_address_proto: number;
	sadb_address_prefixlen: number;
	sadb_address_reserved: number;
}
export var sadb_address: interop.StructType<sadb_address>;

export interface sadb_alg {
	sadb_alg_id: number;
	sadb_alg_ivlen: number;
	sadb_alg_minbits: number;
	sadb_alg_maxbits: number;
	sadb_alg_reserved: number;
}
export var sadb_alg: interop.StructType<sadb_alg>;

export interface sadb_comb {
	sadb_comb_auth: number;
	sadb_comb_encrypt: number;
	sadb_comb_flags: number;
	sadb_comb_auth_minbits: number;
	sadb_comb_auth_maxbits: number;
	sadb_comb_encrypt_minbits: number;
	sadb_comb_encrypt_maxbits: number;
	sadb_comb_reserved: number;
	sadb_comb_soft_allocations: number;
	sadb_comb_hard_allocations: number;
	sadb_comb_soft_bytes: number;
	sadb_comb_hard_bytes: number;
	sadb_comb_soft_addtime: number;
	sadb_comb_hard_addtime: number;
	sadb_comb_soft_usetime: number;
	sadb_comb_hard_usetime: number;
}
export var sadb_comb: interop.StructType<sadb_comb>;

export interface sadb_ext {
	sadb_ext_len: number;
	sadb_ext_type: number;
}
export var sadb_ext: interop.StructType<sadb_ext>;

export interface sadb_ident {
	sadb_ident_len: number;
	sadb_ident_exttype: number;
	sadb_ident_type: number;
	sadb_ident_reserved: number;
	sadb_ident_id: number;
}
export var sadb_ident: interop.StructType<sadb_ident>;

export interface sadb_key {
	sadb_key_len: number;
	sadb_key_exttype: number;
	sadb_key_bits: number;
	sadb_key_reserved: number;
}
export var sadb_key: interop.StructType<sadb_key>;

export interface sadb_lifetime {
	sadb_lifetime_len: number;
	sadb_lifetime_exttype: number;
	sadb_lifetime_allocations: number;
	sadb_lifetime_bytes: number;
	sadb_lifetime_addtime: number;
	sadb_lifetime_usetime: number;
}
export var sadb_lifetime: interop.StructType<sadb_lifetime>;

export interface sadb_msg {
	sadb_msg_version: number;
	sadb_msg_type: number;
	sadb_msg_errno: number;
	sadb_msg_satype: number;
	sadb_msg_len: number;
	sadb_msg_reserved: number;
	sadb_msg_seq: number;
	sadb_msg_pid: number;
}
export var sadb_msg: interop.StructType<sadb_msg>;

export interface sadb_prop {
	sadb_prop_len: number;
	sadb_prop_exttype: number;
	sadb_prop_replay: number;
	sadb_prop_reserved: interop.Reference<number>;
}
export var sadb_prop: interop.StructType<sadb_prop>;

export interface sadb_sa {
	sadb_sa_len: number;
	sadb_sa_exttype: number;
	sadb_sa_spi: number;
	sadb_sa_replay: number;
	sadb_sa_state: number;
	sadb_sa_auth: number;
	sadb_sa_encrypt: number;
	sadb_sa_flags: number;
}
export var sadb_sa: interop.StructType<sadb_sa>;

export interface sadb_sastat {
	sadb_sastat_len: number;
	sadb_sastat_exttype: number;
	sadb_sastat_dir: number;
	sadb_sastat_reserved: number;
	sadb_sastat_list_len: number;
}
export var sadb_sastat: interop.StructType<sadb_sastat>;

export interface sadb_sens {
	sadb_sens_len: number;
	sadb_sens_exttype: number;
	sadb_sens_dpd: number;
	sadb_sens_sens_level: number;
	sadb_sens_sens_len: number;
	sadb_sens_integ_level: number;
	sadb_sens_integ_len: number;
	sadb_sens_reserved: number;
}
export var sadb_sens: interop.StructType<sadb_sens>;

export interface sadb_session_id {
	sadb_session_id_len: number;
	sadb_session_id_exttype: number;
	sadb_session_id_v: interop.Reference<number>;
}
export var sadb_session_id: interop.StructType<sadb_session_id>;

export interface sadb_spirange {
	sadb_spirange_len: number;
	sadb_spirange_exttype: number;
	sadb_spirange_min: number;
	sadb_spirange_max: number;
	sadb_spirange_reserved: number;
}
export var sadb_spirange: interop.StructType<sadb_spirange>;

export interface sadb_supported {
	sadb_supported_len: number;
	sadb_supported_exttype: number;
	sadb_supported_reserved: number;
}
export var sadb_supported: interop.StructType<sadb_supported>;

export interface sadb_x_ipsecrequest {
	sadb_x_ipsecrequest_len: number;
	sadb_x_ipsecrequest_proto: number;
	sadb_x_ipsecrequest_mode: number;
	sadb_x_ipsecrequest_level: number;
	sadb_x_ipsecrequest_reqid: number;
}
export var sadb_x_ipsecrequest: interop.StructType<sadb_x_ipsecrequest>;

export interface sadb_x_kmprivate {
	sadb_x_kmprivate_len: number;
	sadb_x_kmprivate_exttype: number;
	sadb_x_kmprivate_reserved: number;
}
export var sadb_x_kmprivate: interop.StructType<sadb_x_kmprivate>;

export interface sadb_x_policy {
	sadb_x_policy_len: number;
	sadb_x_policy_exttype: number;
	sadb_x_policy_type: number;
	sadb_x_policy_dir: number;
	sadb_x_policy_reserved: number;
	sadb_x_policy_id: number;
	sadb_x_policy_reserved2: number;
}
export var sadb_x_policy: interop.StructType<sadb_x_policy>;

export interface sastat {
	spi: number;
	created: number;
	lft_c: sadb_lifetime;
}
export var sastat: interop.StructType<sastat>;

export function scandir(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<dirent> | null> | null> | ArrayBufferLike | ArrayBufferView | null, p3: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<dirent> | null) => number>, p4: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<dirent> | null> | null, p2: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<dirent> | null> | null) => number>): number;

/**
 * @since 3.2
 */
export function scandir_b(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<dirent> | null> | null> | ArrayBufferLike | ArrayBufferView | null, p3: (p1: interop.Pointer | interop.Reference<dirent> | null) => number, p4: (p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<dirent> | null> | null, p2: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<dirent> | null> | null) => number): number;

/**
 * @since 26.4
 */
export function scandirat(p1: number, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<dirent> | null> | null> | ArrayBufferLike | ArrayBufferView | null, p4: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<dirent> | null) => number>, p5: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<dirent> | null> | null, p2: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<dirent> | null> | null) => number>): number;

/**
 * @since 26.4
 */
export function scandirat_b(p1: number, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<dirent> | null> | null> | ArrayBufferLike | ArrayBufferView | null, p4: (p1: interop.Pointer | interop.Reference<dirent> | null) => number, p5: (p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<dirent> | null> | null, p2: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<dirent> | null> | null) => number): number;

export interface searchstate {
	ss_union_flags: number;
	ss_union_layer: number;
	ss_fsstate: interop.Reference<number>;
}
export var searchstate: interop.StructType<searchstate>;

export interface secure_boot_cryptex_args_t {
	sbc_version: number;
	sbc_4cc: number;
	sbc_authentic_manifest_fd: number;
	sbc_user_manifest_fd: number;
	sbc_payload_fd: number;
	sbc_flags: number;
}
export var secure_boot_cryptex_args_t: interop.StructType<secure_boot_cryptex_args_t>;

export interface security_token_t {
	val: interop.Reference<number>;
}
export var security_token_t: interop.StructType<security_token_t>;

export function seekdir(p1: interop.Pointer | interop.Reference<DIR> | ArrayBufferLike | ArrayBufferView | null, p2: number): void;

export interface sem {
	semval: number;
	sempid: number;
	semncnt: number;
	semzcnt: number;
}
export var sem: interop.StructType<sem>;

export function sem_close(p1: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function sem_destroy(p1: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function sem_getvalue(p1: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function sem_init(p1: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, p2: number, p3: number): number;

export function sem_post(p1: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function sem_trywait(p1: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function sem_unlink(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function sem_wait(p1: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function semaphore_create(task: number, semaphore: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, policy: number, value: number): number;

export function semaphore_destroy(task: number, semaphore: number): number;

export function semaphore_signal(semaphore: number): number;

export function semaphore_signal_all(semaphore: number): number;

export function semaphore_signal_thread(semaphore: number, thread: number): number;

export function semaphore_timedwait(semaphore: number, wait_time: mach_timespec): number;

export function semaphore_timedwait_signal(wait_semaphore: number, signal_semaphore: number, wait_time: mach_timespec): number;

export function semaphore_wait(semaphore: number): number;

export function semaphore_wait_signal(wait_semaphore: number, signal_semaphore: number): number;

export interface sembuf {
	sem_num: number;
	sem_op: number;
	sem_flg: number;
}
export var sembuf: interop.StructType<sembuf>;

export function semget(p1: number, p2: number, p3: number): number;

export function semop(p1: number, p2: interop.Pointer | interop.Reference<sembuf> | ArrayBufferLike | ArrayBufferView | null, p3: number): number;

export function send(p1: number, p2: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: number, p4: number): number;

export function sendfile(p1: number, p2: number, p3: number, p4: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, p5: interop.Pointer | interop.Reference<sf_hdtr> | ArrayBufferLike | ArrayBufferView | null, p6: number): number;

export function sendmsg(p1: number, p2: interop.Pointer | interop.Reference<msghdr> | ArrayBufferLike | ArrayBufferView | null, p3: number): number;

export function sendto(p1: number, p2: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: number, p4: number, p5: interop.Pointer | interop.Reference<sockaddr> | ArrayBufferLike | ArrayBufferView | null, p6: number): number;

export interface servent {
	s_name: interop.Pointer | interop.Reference<any> | null;
	s_aliases: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null;
	s_port: number;
	s_proto: interop.Pointer | interop.Reference<any> | null;
}
export var servent: interop.StructType<servent>;

/**
 * @since 2.0
 * @deprecated 6.0
 */
export function setaudit(p1: interop.Pointer | interop.Reference<auditinfo> | ArrayBufferLike | ArrayBufferView | null): number;

export function setaudit_addr(p1: interop.Pointer | interop.Reference<auditinfo_addr> | ArrayBufferLike | ArrayBufferView | null, p2: number): number;

export function setauid(p1: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function setfsent(): number;

export function setgrent(): void;

export function setgrfile(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function setgroupent(p1: number): number;

export function sethostent(p1: number): void;

/**
 * @since 4.3
 */
export function setipv4sourcefilter(p1: number, p2: in_addr, p3: in_addr, p4: number, p5: number, p6: interop.Pointer | interop.Reference<in_addr> | ArrayBufferLike | ArrayBufferView | null): number;

export function setitimer(p1: number, p2: interop.Pointer | interop.Reference<itimerval> | ArrayBufferLike | ArrayBufferView | null, p3: interop.Pointer | interop.Reference<itimerval> | ArrayBufferLike | ArrayBufferView | null): number;

export function setlogmask(p1: number): number;

export function setnetent(p1: number): void;

export function setnetgrent(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function setpassent(p1: number): number;

export function setprotoent(p1: number): void;

export function setpwent(): void;

export function setrpcent(stayopen: number): void;

export function setservent(p1: number): void;

export function setsockopt(p1: number, p2: number, p3: number, p4: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p5: number): number;

/**
 * @since 4.3
 */
export function setsourcefilter(p1: number, p2: number, p3: interop.Pointer | interop.Reference<sockaddr> | ArrayBufferLike | ArrayBufferView | null, p4: number, p5: number, p6: number, p7: interop.Pointer | interop.Reference<sockaddr_storage> | ArrayBufferLike | ArrayBufferView | null): number;

export function settimeofday(p1: interop.Pointer | interop.Reference<timeval> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<timezone> | ArrayBufferLike | ArrayBufferView | null): number;

export function setutxent(): void;

/**
 * @since 2.0
 */
export function setutxent_wtmp(p1: number): void;

export function setxattr(path: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number, position: number, options: number): number;

export interface sf_hdtr {
	headers: interop.Pointer | interop.Reference<iovec> | null;
	hdr_cnt: number;
	trailers: interop.Pointer | interop.Reference<iovec> | null;
	trl_cnt: number;
}
export var sf_hdtr: interop.StructType<sf_hdtr>;

export const shadow: number;

export function shm_unlink(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function shmat(p1: number, p2: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: number): interop.Pointer | interop.Reference<any> | null;

export function shmctl(p1: number, p2: number, p3: interop.Pointer | interop.Reference<__shmid_ds_new> | ArrayBufferLike | ArrayBufferView | null): number;

export function shmdt(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function shmget(p1: number, p2: number, p3: number): number;

export function shutdown(p1: number, p2: number): number;

export function slot_name(p1: number, p2: number, p3: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, p4: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): void;

export interface so_np_extensions {
	npx_flags: number;
	npx_mask: number;
}
export var so_np_extensions: interop.StructType<so_np_extensions>;

export const enum so_tracker_action {

	SO_TRACKER_ACTION_INVALID = 0,

	SO_TRACKER_ACTION_ADD = 1,

	SO_TRACKER_ACTION_DUMP_BY_APP = 2,

	SO_TRACKER_ACTION_DUMP_ALL = 3,

	SO_TRACKER_ACTION_DUMP_MAX = 4
}

export const enum so_tracker_attribute {

	SO_TRACKER_ATTRIBUTE_INVALID = 0,

	SO_TRACKER_ATTRIBUTE_ADDRESS_FAMILY = 1,

	SO_TRACKER_ATTRIBUTE_ADDRESS = 2,

	SO_TRACKER_ATTRIBUTE_APP_UUID = 3,

	SO_TRACKER_ATTRIBUTE_DOMAIN = 4,

	SO_TRACKER_ATTRIBUTE_DOMAIN_OWNER = 5,

	SO_TRACKER_ATTRIBUTE_FLAGS = 6,

	SO_TRACKER_ATTRIBUTE_DUMP_ENTRY = 7,

	SO_TRACKER_ATTRIBUTE_MEMORY_USED = 8,

	SO_TRACKER_ATTRIBUTE_MAX = 9
}

export interface sockaddr {
	sa_len: number;
	sa_family: number;
	sa_data: interop.Reference<number>;
}
export var sockaddr: interop.StructType<sockaddr>;

export interface sockaddr_dl {
	sdl_len: number;
	sdl_family: number;
	sdl_index: number;
	sdl_type: number;
	sdl_nlen: number;
	sdl_alen: number;
	sdl_slen: number;
	sdl_data: interop.Reference<number>;
}
export var sockaddr_dl: interop.StructType<sockaddr_dl>;

export interface sockaddr_in {
	sin_len: number;
	sin_family: number;
	sin_port: number;
	sin_addr: in_addr;
	sin_zero: interop.Reference<number>;
}
export var sockaddr_in: interop.StructType<sockaddr_in>;

export interface sockaddr_storage {
	ss_len: number;
	ss_family: number;
	__ss_pad1: interop.Reference<number>;
	__ss_align: number;
	__ss_pad2: interop.Reference<number>;
}
export var sockaddr_storage: interop.StructType<sockaddr_storage>;

export interface sockaddr_un {
	sun_len: number;
	sun_family: number;
	sun_path: interop.Reference<number>;
}
export var sockaddr_un: interop.StructType<sockaddr_un>;

export interface sockaddr_vm {
	svm_len: number;
	svm_family: number;
	svm_reserved1: number;
	svm_port: number;
	svm_cid: number;
}
export var sockaddr_vm: interop.StructType<sockaddr_vm>;

/**
 * @since 2.0
 */
export function sockatmark(p1: number): number;

export function socket(p1: number, p2: number, p3: number): number;

export function socketpair(p1: number, p2: number, p3: number, p4: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export interface sockproto {
	sp_family: number;
	sp_protocol: number;
}
export var sockproto: interop.StructType<sockproto>;

export function stat(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<statStruct> | ArrayBufferLike | ArrayBufferView | null): number;

export interface statStruct {
	st_dev: number;
	st_mode: number;
	st_nlink: number;
	st_ino: number;
	st_uid: number;
	st_gid: number;
	st_rdev: number;
	st_atimespec: timespec;
	st_mtimespec: timespec;
	st_ctimespec: timespec;
	st_birthtimespec: timespec;
	st_size: number;
	st_blocks: number;
	st_blksize: number;
	st_flags: number;
	st_gen: number;
	st_lspare: number;
	st_qspare: interop.Reference<number>;
}
export var statStruct: interop.StructType<statStruct>;

export function statfs(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<statfsStruct> | ArrayBufferLike | ArrayBufferView | null): number;

export interface statfsStruct {
	f_bsize: number;
	f_iosize: number;
	f_blocks: number;
	f_bfree: number;
	f_bavail: number;
	f_files: number;
	f_ffree: number;
	f_fsid: fsid_t;
	f_owner: number;
	f_type: number;
	f_flags: number;
	f_fssubtype: number;
	f_fstypename: interop.Reference<number>;
	f_mntonname: interop.Reference<number>;
	f_mntfromname: interop.Reference<number>;
	f_flags_ext: number;
	f_reserved: interop.Reference<number>;
}
export var statfsStruct: interop.StructType<statfsStruct>;

export function statvfs(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<statvfsStruct> | ArrayBufferLike | ArrayBufferView | null): number;

export interface statvfsStruct {
	f_bsize: number;
	f_frsize: number;
	f_blocks: number;
	f_bfree: number;
	f_bavail: number;
	f_files: number;
	f_ffree: number;
	f_favail: number;
	f_fsid: number;
	f_flag: number;
	f_namemax: number;
}
export var statvfsStruct: interop.StructType<statvfsStruct>;

export function statx_np(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<statStruct> | ArrayBufferLike | ArrayBufferView | null, p3: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function swtch(): number;

export function swtch_pri(pri: number): number;

export function sysctl(p1: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, p2: number, p3: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, oldlenp: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, p5: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, newlen: number): number;

export function sysctlbyname(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, oldlenp: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, p4: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, newlen: number): number;

export function sysctlnametomib(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, sizep: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 10.0
 */
export function sysdir_get_next_search_path_enumeration(state: number, path: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export const enum sysdir_search_path_directory_t {

	SYSDIR_DIRECTORY_APPLICATION = 1,

	SYSDIR_DIRECTORY_DEMO_APPLICATION = 2,

	SYSDIR_DIRECTORY_DEVELOPER_APPLICATION = 3,

	SYSDIR_DIRECTORY_ADMIN_APPLICATION = 4,

	SYSDIR_DIRECTORY_LIBRARY = 5,

	SYSDIR_DIRECTORY_DEVELOPER = 6,

	SYSDIR_DIRECTORY_USER = 7,

	SYSDIR_DIRECTORY_DOCUMENTATION = 8,

	SYSDIR_DIRECTORY_DOCUMENT = 9,

	SYSDIR_DIRECTORY_CORESERVICE = 10,

	SYSDIR_DIRECTORY_AUTOSAVED_INFORMATION = 11,

	SYSDIR_DIRECTORY_DESKTOP = 12,

	SYSDIR_DIRECTORY_CACHES = 13,

	SYSDIR_DIRECTORY_APPLICATION_SUPPORT = 14,

	SYSDIR_DIRECTORY_DOWNLOADS = 15,

	SYSDIR_DIRECTORY_INPUT_METHODS = 16,

	SYSDIR_DIRECTORY_MOVIES = 17,

	SYSDIR_DIRECTORY_MUSIC = 18,

	SYSDIR_DIRECTORY_PICTURES = 19,

	SYSDIR_DIRECTORY_PRINTER_DESCRIPTION = 20,

	SYSDIR_DIRECTORY_SHARED_PUBLIC = 21,

	SYSDIR_DIRECTORY_PREFERENCE_PANES = 22,

	SYSDIR_DIRECTORY_ALL_APPLICATIONS = 100,

	SYSDIR_DIRECTORY_ALL_LIBRARIES = 101
}

export const enum sysdir_search_path_domain_mask_t {

	SYSDIR_DOMAIN_MASK_USER = 1,

	SYSDIR_DOMAIN_MASK_LOCAL = 2,

	SYSDIR_DOMAIN_MASK_NETWORK = 4,

	SYSDIR_DOMAIN_MASK_SYSTEM = 8,

	SYSDIR_DOMAIN_MASK_ALL = 65535
}

/**
 * @since 10.0
 */
export function sysdir_start_search_path_enumeration(dir: sysdir_search_path_directory_t, domainMask: sysdir_search_path_domain_mask_t): number;

export interface task_absolutetime_info {
	total_user: number;
	total_system: number;
	threads_user: number;
	threads_system: number;
}
export var task_absolutetime_info: interop.StructType<task_absolutetime_info>;

export interface task_affinity_tag_info {
	set_count: number;
	min: number;
	max: number;
	task_count: number;
}
export var task_affinity_tag_info: interop.StructType<task_affinity_tag_info>;

export function task_assign(task: number, new_set: number, assign_threads: number): number;

export function task_assign_default(task: number, assign_threads: number): number;

export interface task_basic_info {
	suspend_count: number;
	virtual_size: number;
	resident_size: number;
	user_time: time_value;
	system_time: time_value;
	policy: number;
}
export var task_basic_info: interop.StructType<task_basic_info>;

export interface task_basic_info_32 {
	suspend_count: number;
	virtual_size: number;
	resident_size: number;
	user_time: time_value;
	system_time: time_value;
	policy: number;
}
export var task_basic_info_32: interop.StructType<task_basic_info_32>;

export interface task_basic_info_64 {
	suspend_count: number;
	virtual_size: number;
	resident_size: number;
	user_time: time_value;
	system_time: time_value;
	policy: number;
}
export var task_basic_info_64: interop.StructType<task_basic_info_64>;

export interface task_category_policy {
	role: task_role_t;
}
export var task_category_policy: interop.StructType<task_category_policy>;

export function task_create(target_task: number, ledgers: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, ledgersCnt: number, inherit_memory: number, child_task: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function task_create_identity_token(task: number, token: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export interface task_dyld_info {
	all_image_info_addr: number;
	all_image_info_size: number;
	all_image_info_format: number;
}
export var task_dyld_info: interop.StructType<task_dyld_info>;

export function task_dyld_process_info_notify_deregister(target_task: number, notify: number): number;

export function task_dyld_process_info_notify_get(names_addr: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, names_count_addr: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function task_dyld_process_info_notify_register(target_task: number, notify: number): number;

export interface task_events_info {
	faults: number;
	pageins: number;
	cow_faults: number;
	messages_sent: number;
	messages_received: number;
	syscalls_mach: number;
	syscalls_unix: number;
	csw: number;
}
export var task_events_info: interop.StructType<task_events_info>;

export interface task_extmod_info {
	task_uuid: interop.Reference<number>;
	extmod_statistics: vm_extmod_statistics;
}
export var task_extmod_info: interop.StructType<task_extmod_info>;

export interface task_flags_info {
	flags: number;
}
export var task_flags_info: interop.StructType<task_flags_info>;

export function task_for_pid(target_tport: number, pid: number, t: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function task_generate_corpse(task: number, corpse_task_port: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function task_get_assignment(task: number, assigned_set: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function task_get_dyld_image_infos(task: number, dyld_images: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<dyld_kernel_image_info> | null> | ArrayBufferLike | ArrayBufferView | null, dyld_imagesCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function task_get_emulation_vector(task: number, vector_start: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, emulation_vector: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<number> | null> | ArrayBufferLike | ArrayBufferView | null, emulation_vectorCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function task_get_exc_guard_behavior(task: number, behavior: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function task_get_exception_ports(task: number, exception_mask: number, masks: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, masksCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, old_handlers: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, old_behaviors: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, old_flavors: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function task_get_exception_ports_info(port: number, exception_mask: number, masks: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, masksCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, old_handlers_info: interop.Pointer | interop.Reference<ipc_info_port_t> | ArrayBufferLike | ArrayBufferView | null, old_behaviors: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, old_flavors: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function task_get_mach_voucher(task: number, which: number, voucher: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function task_get_special_port(task: number, which_port: number, special_port: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function task_get_state(task: number, flavor: number, old_state: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, old_stateCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function task_identity_token_get_task_port(token: number, flavor: number, task_port: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function task_info(target_task: number, flavor: number, task_info_out: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, task_info_outCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function task_inspect(task: number, flavor: number, info_out: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, info_outCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export interface task_inspect_basic_counts {
	instructions: number;
	cycles: number;
}
export var task_inspect_basic_counts: interop.StructType<task_inspect_basic_counts>;

export const enum task_inspect_flavor {

	TASK_INSPECT_BASIC_COUNTS = 1
}

export interface task_ipc_space_policy_info {
	space_policy: number;
}
export var task_ipc_space_policy_info: interop.StructType<task_ipc_space_policy_info>;

export interface task_kernelmemory_info {
	total_palloc: number;
	total_pfree: number;
	total_salloc: number;
	total_sfree: number;
}
export var task_kernelmemory_info: interop.StructType<task_kernelmemory_info>;

export const enum task_latency_qos {

	LATENCY_QOS_TIER_UNSPECIFIED = 0,

	LATENCY_QOS_TIER_0 = 16711681,

	LATENCY_QOS_TIER_1 = 16711682,

	LATENCY_QOS_TIER_2 = 16711683,

	LATENCY_QOS_TIER_3 = 16711684,

	LATENCY_QOS_TIER_4 = 16711685,

	LATENCY_QOS_TIER_5 = 16711686
}

export function task_map_corpse_info(task: number, corspe_task: number, kcd_addr_begin: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, kcd_size: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function task_map_corpse_info_64(task: number, corspe_task: number, kcd_addr_begin: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, kcd_size: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function task_map_kcdata_object_64(task: number, kcdata_object: number, kcd_addr_begin: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, kcd_size: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function task_name_for_pid(target_tport: number, pid: number, tn: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function task_policy(task: number, policy: number, base: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, baseCnt: number, set_limit: number, change: number): number;

export function task_policy_get(task: number, flavor: number, policy_info: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, policy_infoCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, get_default: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function task_policy_set(task: number, flavor: number, policy_info: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, policy_infoCnt: number): number;

export interface task_power_info {
	total_user: number;
	total_system: number;
	task_interrupt_wakeups: number;
	task_platform_idle_wakeups: number;
	task_timer_wakeups_bin_1: number;
	task_timer_wakeups_bin_2: number;
}
export var task_power_info: interop.StructType<task_power_info>;

export interface task_power_info_v2 {
	cpu_energy: task_power_info;
	gpu_energy: gpu_energy_data;
	task_ptime: number;
	task_pset_switches: number;
}
export var task_power_info_v2: interop.StructType<task_power_info_v2>;

export function task_purgable_info(task: number, stats: interop.Pointer | interop.Reference<vm_purgeable_info> | ArrayBufferLike | ArrayBufferView | null): number;

export interface task_qos_policy {
	task_latency_qos_tier: number;
	task_throughput_qos_tier: number;
}
export var task_qos_policy: interop.StructType<task_qos_policy>;

export function task_register_dyld_get_process_state(task: number, dyld_process_state: interop.Pointer | interop.Reference<dyld_kernel_process_info> | ArrayBufferLike | ArrayBufferView | null): number;

export function task_register_dyld_image_infos(task: number, dyld_images: interop.Pointer | interop.Reference<dyld_kernel_image_info> | ArrayBufferLike | ArrayBufferView | null, dyld_imagesCnt: number): number;

export function task_register_dyld_set_dyld_state(task: number, dyld_state: number): number;

export function task_register_dyld_shared_cache_image_info(task: number, dyld_cache_image: dyld_kernel_image_info, no_cache: number, private_cache: number): number;

export function task_register_hardened_exception_handler(task: number, signed_pc_key: number, exceptions_allowed: number, behaviors_allowed: number, flavors_allowed: number, new_exception_port: number): number;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function task_resume(target_task: number): number;

/**
 * @since 7.0
 */
export function task_resume2(suspend_token: number): number;

export const enum task_role_t {

	TASK_RENICED = -1,

	TASK_UNSPECIFIED = 0,

	TASK_FOREGROUND_APPLICATION = 1,

	TASK_BACKGROUND_APPLICATION = 2,

	TASK_CONTROL_APPLICATION = 3,

	TASK_GRAPHICS_SERVER = 4,

	TASK_THROTTLE_APPLICATION = 5,

	TASK_NONUI_APPLICATION = 6,

	TASK_DEFAULT_APPLICATION = 7,

	TASK_DARWINBG_APPLICATION = 8,

	TASK_USER_INIT_APPLICATION = 9
}

export function task_sample(task: number, reply: number): number;

export interface task_security_config_info {
	config: number;
}
export var task_security_config_info: interop.StructType<task_security_config_info>;

export function task_self_trap(): number;

export function task_set_corpse_forking_behavior(task: number, behavior: number): number;

export function task_set_emulation(target_port: number, routine_entry_pt: number, routine_number: number): number;

export function task_set_emulation_vector(task: number, vector_start: number, emulation_vector: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, emulation_vectorCnt: number): number;

export function task_set_exc_guard_behavior(task: number, behavior: number): number;

export function task_set_exception_ports(task: number, exception_mask: number, new_port: number, behavior: number, new_flavor: number): number;

export function task_set_info(target_task: number, flavor: number, task_info_in: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, task_info_inCnt: number): number;

export function task_set_mach_voucher(task: number, voucher: number): number;

export function task_set_phys_footprint_limit(task: number, new_limit: number, old_limit: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function task_set_policy(task: number, pset: number, policy: number, base: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, baseCnt: number, limit: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, limitCnt: number, change: number): number;

export function task_set_port_space(task: number, table_entries: number): number;

export function task_set_ras_pc(target_task: number, basepc: number, boundspc: number): number;

export function task_set_special_port(task: number, which_port: number, special_port: number): number;

export function task_set_state(task: number, flavor: number, new_state: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, new_stateCnt: number): number;

export interface task_shared_region_info {
	sri_base_address: number;
	sri_size: number;
	sri_slide: number;
	sri_id: number;
	sri_namespace_id: number;
	sri_cpu_type: number;
	sri_cpu_subtype: number;
	sri_reslid: number;
	sri_driverkit: number;
	sri_stubs: task_shared_region_stubs_t;
}
export var task_shared_region_info: interop.StructType<task_shared_region_info>;

export const enum task_shared_region_stubs_t {

	TASK_SHARED_REGION_STUBS_DEV = 1,

	TASK_SHARED_REGION_STUBS_PROD = 2
}

/**
 * @since 2.0
 * @deprecated 100000
 */
export function task_suspend(target_task: number): number;

/**
 * @since 7.0
 */
export function task_suspend2(target_task: number, suspend_token: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function task_swap_exception_ports(task: number, exception_mask: number, new_port: number, behavior: number, new_flavor: number, masks: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, masksCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, old_handlers: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, old_behaviors: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, old_flavors: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function task_swap_mach_voucher(task: number, new_voucher: number, old_voucher: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function task_terminate(target_task: number): number;

export function task_test_async_upcall_propagation(task: number, port: number, qos: number, iotier: number): number;

export function task_test_sync_upcall(task: number, port: number): number;

export interface task_thread_times_info {
	user_time: time_value;
	system_time: time_value;
}
export var task_thread_times_info: interop.StructType<task_thread_times_info>;

export function task_threads(target_task: number, act_list: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<number> | null> | ArrayBufferLike | ArrayBufferView | null, act_listCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export const enum task_throughput_qos {

	THROUGHPUT_QOS_TIER_UNSPECIFIED = 0,

	THROUGHPUT_QOS_TIER_0 = 16646145,

	THROUGHPUT_QOS_TIER_1 = 16646146,

	THROUGHPUT_QOS_TIER_2 = 16646147,

	THROUGHPUT_QOS_TIER_3 = 16646148,

	THROUGHPUT_QOS_TIER_4 = 16646149,

	THROUGHPUT_QOS_TIER_5 = 16646150
}

export interface task_trace_memory_info {
	user_memory_address: number;
	buffer_size: number;
	mailbox_array_size: number;
}
export var task_trace_memory_info: interop.StructType<task_trace_memory_info>;

export function task_unregister_dyld_image_infos(task: number, dyld_images: interop.Pointer | interop.Reference<dyld_kernel_image_info> | ArrayBufferLike | ArrayBufferView | null, dyld_imagesCnt: number): number;

export interface task_vm_info {
	virtual_size: number;
	region_count: number;
	page_size: number;
	resident_size: number;
	resident_size_peak: number;
	device: number;
	device_peak: number;
	internal: number;
	internal_peak: number;
	external: number;
	external_peak: number;
	reusable: number;
	reusable_peak: number;
	purgeable_volatile_pmap: number;
	purgeable_volatile_resident: number;
	purgeable_volatile_virtual: number;
	compressed: number;
	compressed_peak: number;
	compressed_lifetime: number;
	phys_footprint: number;
	min_address: number;
	max_address: number;
	ledger_phys_footprint_peak: number;
	ledger_purgeable_nonvolatile: number;
	ledger_purgeable_novolatile_compressed: number;
	ledger_purgeable_volatile: number;
	ledger_purgeable_volatile_compressed: number;
	ledger_tag_network_nonvolatile: number;
	ledger_tag_network_nonvolatile_compressed: number;
	ledger_tag_network_volatile: number;
	ledger_tag_network_volatile_compressed: number;
	ledger_tag_media_footprint: number;
	ledger_tag_media_footprint_compressed: number;
	ledger_tag_media_nofootprint: number;
	ledger_tag_media_nofootprint_compressed: number;
	ledger_tag_graphics_footprint: number;
	ledger_tag_graphics_footprint_compressed: number;
	ledger_tag_graphics_nofootprint: number;
	ledger_tag_graphics_nofootprint_compressed: number;
	ledger_tag_neural_footprint: number;
	ledger_tag_neural_footprint_compressed: number;
	ledger_tag_neural_nofootprint: number;
	ledger_tag_neural_nofootprint_compressed: number;
	limit_bytes_remaining: number;
	decompressions: number;
	ledger_swapins: number;
	ledger_tag_neural_nofootprint_total: number;
	ledger_tag_neural_nofootprint_peak: number;
}
export var task_vm_info: interop.StructType<task_vm_info>;

export interface task_vm_shared_cache_info {
	slide: number;
}
export var task_vm_shared_cache_info: interop.StructType<task_vm_shared_cache_info>;

export interface task_wait_state_info {
	total_wait_state_time: number;
	total_wait_sfi_state_time: number;
	_reserved: interop.Reference<number>;
}
export var task_wait_state_info: interop.StructType<task_wait_state_info>;

export function task_wire(target_task: number, must_wire: number): number;

export function task_zone_info(target_task: number, names: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<mach_zone_name_t> | null> | ArrayBufferLike | ArrayBufferView | null, namesCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, info: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<task_zone_info_t> | null> | ArrayBufferLike | ArrayBufferView | null, infoCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export interface task_zone_info_t {
	tzi_count: number;
	tzi_cur_size: number;
	tzi_max_size: number;
	tzi_elem_size: number;
	tzi_alloc_size: number;
	tzi_sum_size: number;
	tzi_exhaustible: number;
	tzi_collectable: number;
	tzi_caller_acct: number;
	tzi_task_alloc: number;
	tzi_task_free: number;
}
export var task_zone_info_t: interop.StructType<task_zone_info_t>;

export function tcdrain(p1: number): number;

export function tcflow(p1: number, p2: number): number;

export function tcflush(p1: number, p2: number): number;

export function tcgetattr(p1: number, p2: interop.Pointer | interop.Reference<termios> | ArrayBufferLike | ArrayBufferView | null): number;

export function tcgetsid(p1: number): number;

export interface tcp_connection_info {
	tcpi_state: number;
	tcpi_snd_wscale: number;
	tcpi_rcv_wscale: number;
	__pad1: number;
	tcpi_options: number;
	tcpi_flags: number;
	tcpi_rto: number;
	tcpi_maxseg: number;
	tcpi_snd_ssthresh: number;
	tcpi_snd_cwnd: number;
	tcpi_snd_wnd: number;
	tcpi_snd_sbbytes: number;
	tcpi_rcv_wnd: number;
	tcpi_rttcur: number;
	tcpi_srtt: number;
	tcpi_rttvar: number;
	tcpi_tfo_cookie_req: number;
	tcpi_tfo_cookie_rcv: number;
	tcpi_tfo_syn_loss: number;
	tcpi_tfo_syn_data_sent: number;
	tcpi_tfo_syn_data_acked: number;
	tcpi_tfo_syn_data_rcv: number;
	tcpi_tfo_cookie_req_rcv: number;
	tcpi_tfo_cookie_sent: number;
	tcpi_tfo_cookie_invalid: number;
	tcpi_tfo_cookie_wrong: number;
	tcpi_tfo_no_cookie_rcv: number;
	tcpi_tfo_heuristics_disable: number;
	tcpi_tfo_send_blackhole: number;
	tcpi_tfo_recv_blackhole: number;
	tcpi_tfo_onebyte_proxy: number;
	__pad2: number;
	tcpi_txpackets: number;
	tcpi_txbytes: number;
	tcpi_txretransmitbytes: number;
	tcpi_rxpackets: number;
	tcpi_rxbytes: number;
	tcpi_rxoutoforderbytes: number;
	tcpi_txretransmitpackets: number;
}
export var tcp_connection_info: interop.StructType<tcp_connection_info>;

export interface tcpcb {
	t_segq: tsegqe_head;
	t_dupacks: number;
	unused: number;
	t_timer: interop.Reference<number>;
	t_inpcb: number;
	t_state: number;
	t_flags: number;
	t_force: number;
	snd_una: number;
	snd_max: number;
	snd_nxt: number;
	snd_up: number;
	snd_wl1: number;
	snd_wl2: number;
	iss: number;
	irs: number;
	rcv_nxt: number;
	rcv_adv: number;
	rcv_wnd: number;
	rcv_up: number;
	snd_wnd: number;
	snd_cwnd: number;
	snd_ssthresh: number;
	t_maxopd: number;
	t_rcvtime: number;
	t_starttime: number;
	t_rtttime: number;
	t_rtseq: number;
	t_rxtcur: number;
	t_maxseg: number;
	t_srtt: number;
	t_rttvar: number;
	t_rxtshift: number;
	t_rttmin: number;
	t_rttupdated: number;
	max_sndwnd: number;
	t_softerror: number;
	t_oobflags: number;
	t_iobc: number;
	snd_scale: number;
	rcv_scale: number;
	request_r_scale: number;
	requested_s_scale: number;
	ts_recent: number;
	ts_recent_age: number;
	last_ack_sent: number;
	cc_send: number;
	cc_recv: number;
	snd_recover: number;
	snd_cwnd_prev: number;
	snd_ssthresh_prev: number;
	t_badrxtwin: number;
}
export var tcpcb: interop.StructType<tcpcb>;

export interface tcphdr {
	th_sport: number;
	th_dport: number;
	th_seq: number;
	th_ack: number;
	th_x2: number;
	th_off: number;
	th_flags: number;
	th_win: number;
	th_sum: number;
	th_urp: number;
}
export var tcphdr: interop.StructType<tcphdr>;

export interface tcpstat {
	tcps_connattempt: number;
	tcps_accepts: number;
	tcps_connects: number;
	tcps_drops: number;
	tcps_conndrops: number;
	tcps_closed: number;
	tcps_segstimed: number;
	tcps_rttupdated: number;
	tcps_delack: number;
	tcps_timeoutdrop: number;
	tcps_rexmttimeo: number;
	tcps_persisttimeo: number;
	tcps_keeptimeo: number;
	tcps_keepprobe: number;
	tcps_keepdrops: number;
	tcps_sndtotal: number;
	tcps_sndpack: number;
	tcps_sndbyte: number;
	tcps_sndrexmitpack: number;
	tcps_sndrexmitbyte: number;
	tcps_sndacks: number;
	tcps_sndprobe: number;
	tcps_sndurg: number;
	tcps_sndwinup: number;
	tcps_sndctrl: number;
	tcps_rcvtotal: number;
	tcps_rcvpack: number;
	tcps_rcvbyte: number;
	tcps_rcvbadsum: number;
	tcps_rcvbadoff: number;
	tcps_rcvmemdrop: number;
	tcps_rcvshort: number;
	tcps_rcvduppack: number;
	tcps_rcvdupbyte: number;
	tcps_rcvpartduppack: number;
	tcps_rcvpartdupbyte: number;
	tcps_rcvoopack: number;
	tcps_rcvoobyte: number;
	tcps_rcvpackafterwin: number;
	tcps_rcvbyteafterwin: number;
	tcps_rcvafterclose: number;
	tcps_rcvwinprobe: number;
	tcps_rcvdupack: number;
	tcps_rcvacktoomuch: number;
	tcps_rcvackpack: number;
	tcps_rcvackbyte: number;
	tcps_rcvwinupd: number;
	tcps_pawsdrop: number;
	tcps_predack: number;
	tcps_preddat: number;
	tcps_cachedrtt: number;
	tcps_cachedrttvar: number;
	tcps_cachedssthresh: number;
	tcps_usedrtt: number;
	tcps_usedrttvar: number;
	tcps_usedssthresh: number;
	tcps_persistdrop: number;
	tcps_badsyn: number;
	tcps_mturesent: number;
	tcps_listendrop: number;
	tcps_synchallenge: number;
	tcps_rstchallenge: number;
	tcps_minmssdrops: number;
	tcps_sndrexmitbad: number;
	tcps_badrst: number;
	tcps_sc_dropped: number;
	tcps_sc_completed: number;
	tcps_sc_aborted: number;
	tcps_sc_sendcookie: number;
	tcps_sc_recvcookie: number;
	tcps_sack_recovery_episode: number;
	tcps_sack_rexmits: number;
	tcps_sack_rexmit_bytes: number;
	tcps_sack_rcv_blocks: number;
	tcps_sack_send_blocks: number;
	tcps_sack_sboverflow: number;
	tcps_rack_recovery_episode: number;
	tcps_rack_reordering_timeout_recovery_episode: number;
	tcps_rack_rexmits: number;
	tcps_bg_rcvtotal: number;
	tcps_rxtfindrop: number;
	tcps_fcholdpacket: number;
	tcps_limited_txt: number;
	tcps_early_rexmt: number;
	tcps_sack_ackadv: number;
	tcps_rcv_swcsum: number;
	tcps_rcv_swcsum_bytes: number;
	tcps_rcv6_swcsum: number;
	tcps_rcv6_swcsum_bytes: number;
	tcps_snd_swcsum: number;
	tcps_snd_swcsum_bytes: number;
	tcps_snd6_swcsum: number;
	tcps_snd6_swcsum_bytes: number;
	tcps_invalid_mpcap: number;
	tcps_invalid_joins: number;
	tcps_mpcap_fallback: number;
	tcps_join_fallback: number;
	tcps_estab_fallback: number;
	tcps_invalid_opt: number;
	tcps_mp_reducedwin: number;
	tcps_mp_badcsum: number;
	tcps_mp_oodata: number;
	tcps_mp_switches: number;
	tcps_mp_rcvtotal: number;
	tcps_mp_rcvbytes: number;
	tcps_mp_sndpacks: number;
	tcps_mp_sndbytes: number;
	tcps_join_rxmts: number;
	tcps_tailloss_rto: number;
	tcps_reordered_pkts: number;
	tcps_recovered_pkts: number;
	tcps_pto: number;
	tcps_rto_after_pto: number;
	tcps_tlp_recovery: number;
	tcps_tlp_recoverlastpkt: number;
	tcps_ecn_client_success: number;
	tcps_ecn_recv_ece: number;
	tcps_ecn_sent_ece: number;
	tcps_detect_reordering: number;
	tcps_delay_recovery: number;
	tcps_avoid_rxmt: number;
	tcps_pto_in_recovery: number;
	tcps_pmtudbh_reverted: number;
	tcps_dsack_ackloss: number;
	tcps_dsack_badrexmt: number;
	tcps_dsack_sent: number;
	tcps_dsack_recvd: number;
	tcps_dsack_recvd_old: number;
	tcps_mp_sel_rtt: number;
	tcps_mp_sel_rto: number;
	tcps_mp_num_probes: number;
	tcps_mp_verdowngrade: number;
	tcps_drop_after_sleep: number;
	tcps_probe_if: number;
	tcps_probe_if_conflict: number;
	tcps_ecn_client_setup: number;
	tcps_ecn_server_setup: number;
	tcps_ecn_server_success: number;
	tcps_ecn_ace_syn_not_ect: number;
	tcps_ecn_ace_syn_ect1: number;
	tcps_ecn_ace_syn_ect0: number;
	tcps_ecn_ace_syn_ce: number;
	tcps_ecn_lost_synack: number;
	tcps_ecn_lost_syn: number;
	tcps_ecn_not_supported: number;
	tcps_ecn_recv_ce: number;
	tcps_ecn_ace_recv_ce: number;
	tcps_ecn_conn_recv_ce: number;
	tcps_ecn_conn_recv_ece: number;
	tcps_ecn_conn_plnoce: number;
	tcps_ecn_conn_pl_ce: number;
	tcps_ecn_conn_nopl_ce: number;
	tcps_ecn_fallback_synloss: number;
	tcps_ecn_fallback_reorder: number;
	tcps_ecn_fallback_ce: number;
	tcps_tfo_syn_data_rcv: number;
	tcps_tfo_cookie_req_rcv: number;
	tcps_tfo_cookie_sent: number;
	tcps_tfo_cookie_invalid: number;
	tcps_tfo_cookie_req: number;
	tcps_tfo_cookie_rcv: number;
	tcps_tfo_syn_data_sent: number;
	tcps_tfo_syn_data_acked: number;
	tcps_tfo_syn_loss: number;
	tcps_tfo_blackhole: number;
	tcps_tfo_cookie_wrong: number;
	tcps_tfo_no_cookie_rcv: number;
	tcps_tfo_heuristics_disable: number;
	tcps_tfo_sndblackhole: number;
	tcps_mss_to_default: number;
	tcps_mss_to_medium: number;
	tcps_mss_to_low: number;
	tcps_ecn_fallback_droprst: number;
	tcps_ecn_fallback_droprxmt: number;
	tcps_ecn_fallback_synrst: number;
	tcps_mptcp_rcvmemdrop: number;
	tcps_mptcp_rcvduppack: number;
	tcps_mptcp_rcvpackafterwin: number;
	tcps_timer_drift_le_1_ms: number;
	tcps_timer_drift_le_10_ms: number;
	tcps_timer_drift_le_20_ms: number;
	tcps_timer_drift_le_50_ms: number;
	tcps_timer_drift_le_100_ms: number;
	tcps_timer_drift_le_200_ms: number;
	tcps_timer_drift_le_500_ms: number;
	tcps_timer_drift_le_1000_ms: number;
	tcps_timer_drift_gt_1000_ms: number;
	tcps_mptcp_handover_attempt: number;
	tcps_mptcp_interactive_attempt: number;
	tcps_mptcp_aggregate_attempt: number;
	tcps_mptcp_fp_handover_attempt: number;
	tcps_mptcp_fp_interactive_attempt: number;
	tcps_mptcp_fp_aggregate_attempt: number;
	tcps_mptcp_heuristic_fallback: number;
	tcps_mptcp_fp_heuristic_fallback: number;
	tcps_mptcp_handover_success_wifi: number;
	tcps_mptcp_handover_success_cell: number;
	tcps_mptcp_interactive_success: number;
	tcps_mptcp_aggregate_success: number;
	tcps_mptcp_fp_handover_success_wifi: number;
	tcps_mptcp_fp_handover_success_cell: number;
	tcps_mptcp_fp_interactive_success: number;
	tcps_mptcp_fp_aggregate_success: number;
	tcps_mptcp_handover_cell_from_wifi: number;
	tcps_mptcp_handover_wifi_from_cell: number;
	tcps_mptcp_interactive_cell_from_wifi: number;
	tcps_mptcp_handover_cell_bytes: number;
	tcps_mptcp_interactive_cell_bytes: number;
	tcps_mptcp_aggregate_cell_bytes: number;
	tcps_mptcp_handover_all_bytes: number;
	tcps_mptcp_interactive_all_bytes: number;
	tcps_mptcp_aggregate_all_bytes: number;
	tcps_mptcp_back_to_wifi: number;
	tcps_mptcp_wifi_proxy: number;
	tcps_mptcp_cell_proxy: number;
	tcps_ka_offload_drops: number;
	tcps_mptcp_triggered_cell: number;
	tcps_fin_timeout_drops: number;
	tcps_rst_dup_suppressed: number;
	tcps_rst_not_suppressed: number;
}
export var tcpstat: interop.StructType<tcpstat>;

export interface tcpstat_local {
	badformat: number;
	unspecv6: number;
	synfin: number;
	badformatipsec: number;
	noconnnolist: number;
	noconnlist: number;
	listbadsyn: number;
	icmp6unreach: number;
	deprecate6: number;
	ooopacket: number;
	rstinsynrcv: number;
	dospacket: number;
	cleanup: number;
	synwindow: number;
	linkheur_stealthdrop: number;
	linkheur_noackpri: number;
	linkheur_comprxmt: number;
	linkheur_synrxmt: number;
	linkheur_rxmtfloor: number;
}
export var tcpstat_local: interop.StructType<tcpstat_local>;

export function tcsendbreak(p1: number, p2: number): number;

export function tcsetattr(p1: number, p2: number, p3: interop.Pointer | interop.Reference<termios> | ArrayBufferLike | ArrayBufferView | null): number;

export function tdelete(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, p3: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => number>): interop.Pointer | interop.Reference<any> | null;

export function telldir(p1: interop.Pointer | interop.Reference<DIR> | ArrayBufferLike | ArrayBufferView | null): number;

export interface termios {
	c_iflag: number;
	c_oflag: number;
	c_cflag: number;
	c_lflag: number;
	c_cc: interop.Reference<number>;
	c_ispeed: number;
	c_ospeed: number;
}
export var termios: interop.StructType<termios>;

export function tfind(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, p3: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => number>): interop.Pointer | interop.Reference<any> | null;

export function thread_abort(target_act: number): number;

export function thread_abort_safely(target_act: number): number;

export function thread_adopt_exception_handler(thread: number, exc_port: number, exc_mask: number, behavior_mask: number, flavor_mask: number): number;

export interface thread_affinity_policy {
	affinity_tag: number;
}
export var thread_affinity_policy: interop.StructType<thread_affinity_policy>;

export function thread_assign(thread: number, new_set: number): number;

export function thread_assign_default(thread: number): number;

export interface thread_background_policy {
	priority: number;
}
export var thread_background_policy: interop.StructType<thread_background_policy>;

export interface thread_basic_info {
	user_time: time_value;
	system_time: time_value;
	cpu_usage: number;
	policy: number;
	run_state: number;
	flags: number;
	suspend_count: number;
	sleep_time: number;
}
export var thread_basic_info: interop.StructType<thread_basic_info>;

export function thread_convert_thread_state(thread: number, direction: number, flavor: number, in_state: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, in_stateCnt: number, out_state: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, out_stateCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function thread_create(parent_task: number, child_act: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function thread_create_running(parent_task: number, flavor: number, new_state: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, new_stateCnt: number, child_act: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function thread_depress_abort(thread: number): number;

export interface thread_extended_info {
	pth_user_time: number;
	pth_system_time: number;
	pth_cpu_usage: number;
	pth_policy: number;
	pth_run_state: number;
	pth_flags: number;
	pth_sleep_time: number;
	pth_curpri: number;
	pth_priority: number;
	pth_maxpriority: number;
	pth_name: interop.Reference<number>;
}
export var thread_extended_info: interop.StructType<thread_extended_info>;

export interface thread_extended_policy {
	timeshare: number;
}
export var thread_extended_policy: interop.StructType<thread_extended_policy>;

export function thread_get_assignment(thread: number, assigned_set: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function thread_get_exception_ports(thread: number, exception_mask: number, masks: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, masksCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, old_handlers: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, old_behaviors: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, old_flavors: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function thread_get_exception_ports_info(port: number, exception_mask: number, masks: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, masksCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, old_handlers_info: interop.Pointer | interop.Reference<ipc_info_port_t> | ArrayBufferLike | ArrayBufferView | null, old_behaviors: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, old_flavors: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function thread_get_mach_voucher(thr_act: number, which: number, voucher: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 12.0
 */
export function thread_get_register_pointer_values(thread: number, sp: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, length: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, values: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function thread_get_special_port(thr_act: number, which_port: number, special_port: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function thread_get_state(target_act: number, flavor: number, old_state: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, old_stateCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export interface thread_identifier_info {
	thread_id: number;
	thread_handle: number;
	dispatch_qaddr: number;
}
export var thread_identifier_info: interop.StructType<thread_identifier_info>;

export function thread_info(target_act: number, flavor: number, thread_info_out: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, thread_info_outCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export interface thread_latency_qos_policy {
	thread_latency_qos_tier: number;
}
export var thread_latency_qos_policy: interop.StructType<thread_latency_qos_policy>;

export function thread_policy(thr_act: number, policy: number, base: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, baseCnt: number, set_limit: number): number;

export function thread_policy_get(thread: number, flavor: number, policy_info: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, policy_infoCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, get_default: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function thread_policy_set(thread: number, flavor: number, policy_info: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, policy_infoCnt: number): number;

export interface thread_precedence_policy {
	importance: number;
}
export var thread_precedence_policy: interop.StructType<thread_precedence_policy>;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function thread_resume(target_act: number): number;

/**
 * @since 26.4
 */
export function thread_resume2(suspend_token: number): number;

export function thread_sample(thread: number, reply: number): number;

export function thread_set_exception_ports(thread: number, exception_mask: number, new_port: number, behavior: number, new_flavor: number): number;

export function thread_set_mach_voucher(thr_act: number, voucher: number): number;

export function thread_set_policy(thr_act: number, pset: number, policy: number, base: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, baseCnt: number, limit: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, limitCnt: number): number;

export function thread_set_special_port(thr_act: number, which_port: number, special_port: number): number;

export function thread_set_state(target_act: number, flavor: number, new_state: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, new_stateCnt: number): number;

export function thread_set_x86_64_compat(enable: number): number;

export interface thread_standard_policy {
	no_data: number;
}
export var thread_standard_policy: interop.StructType<thread_standard_policy>;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function thread_suspend(target_act: number): number;

/**
 * @since 26.4
 */
export function thread_suspend2(target_act: number, suspend_token: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function thread_swap_exception_ports(thread: number, exception_mask: number, new_port: number, behavior: number, new_flavor: number, masks: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, masksCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, old_handlers: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, old_behaviors: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, old_flavors: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function thread_swap_mach_voucher(thr_act: number, new_voucher: number, old_voucher: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function thread_switch(thread_name: number, option: number, option_time: number): number;

export function thread_terminate(target_act: number): number;

export interface thread_throughput_qos_policy {
	thread_throughput_qos_tier: number;
}
export var thread_throughput_qos_policy: interop.StructType<thread_throughput_qos_policy>;

export interface thread_time_constraint_policy {
	period: number;
	computation: number;
	constraint: number;
	preemptible: number;
}
export var thread_time_constraint_policy: interop.StructType<thread_time_constraint_policy>;

export function thread_wire(host_priv: number, thread: number, wired: number): number;

export interface time_value {
	seconds: number;
	microseconds: number;
}
export var time_value: interop.StructType<time_value>;

export interface timeb {
	time: number;
	millitm: number;
	timezone: number;
	dstflag: number;
}
export var timeb: interop.StructType<timeb>;

export function times(p1: interop.Pointer | interop.Reference<tms> | ArrayBufferLike | ArrayBufferView | null): number;

export interface timeval32 {
	tv_sec: number;
	tv_usec: number;
}
export var timeval32: interop.StructType<timeval32>;

export interface timeval64 {
	tv_sec: number;
	tv_usec: number;
}
export var timeval64: interop.StructType<timeval64>;

export interface timezone {
	tz_minuteswest: number;
	tz_dsttime: number;
}
export var timezone: interop.StructType<timezone>;

export interface tms {
	tms_utime: number;
	tms_stime: number;
	tms_cutime: number;
	tms_cstime: number;
}
export var tms: interop.StructType<tms>;

export function tracker_action(action: number, buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, buffer_size: number): number;

export function tsearch(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, p3: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => number>): interop.Pointer | interop.Reference<any> | null;

export interface tsegqe_head {
	lh_first: number;
}
export var tsegqe_head: interop.StructType<tsegqe_head>;

export interface ttysize {
	ts_lines: number;
	ts_cols: number;
	ts_xxx: number;
	ts_yyy: number;
}
export var ttysize: interop.StructType<ttysize>;

export function twalk(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: VISIT, p3: number) => void>): void;

export interface udphdr {
	uh_sport: number;
	uh_dport: number;
	uh_ulen: number;
	uh_sum: number;
}
export var udphdr: interop.StructType<udphdr>;

export const enum uio_rw {

	UIO_READ = 0,

	UIO_WRITE = 1
}

export function umask(p1: number): number;

export function uname(p1: interop.Pointer | interop.Reference<utsname> | ArrayBufferLike | ArrayBufferView | null): number;

export const underline: number;

export function unmount(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: number): number;

export function user_from_uid(p1: number, p2: number): interop.Pointer | interop.Reference<any> | null;

export interface utimbuf {
	actime: number;
	modtime: number;
}
export var utimbuf: interop.StructType<utimbuf>;

export function utime(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<utimbuf> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 11.0
 */
export function utimensat(__fd: number, __path: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __times: interop.Reference<timespec>, __flag: number): number;

export function utimes(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<timeval> | ArrayBufferLike | ArrayBufferView | null): number;

export interface utmpx {
	ut_user: interop.Reference<number>;
	ut_id: interop.Reference<number>;
	ut_line: interop.Reference<number>;
	ut_pid: number;
	ut_type: number;
	ut_tv: timeval;
	ut_host: interop.Reference<number>;
	ut_pad: interop.Reference<number>;
}
export var utmpx: interop.StructType<utmpx>;

/**
 * @since 2.0
 */
export function utmpxname(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export interface utsname {
	sysname: interop.Reference<number>;
	nodename: interop.Reference<number>;
	release: interop.Reference<number>;
	version: interop.Reference<number>;
	machine: interop.Reference<number>;
}
export var utsname: interop.StructType<utsname>;

export function uuid_clear(uu: interop.Reference<number>): void;

export function uuid_compare(uu1: interop.Reference<number>, uu2: interop.Reference<number>): number;

export function uuid_copy(dst: interop.Reference<number>, src: interop.Reference<number>): void;

export function uuid_generate(out: interop.Reference<number>): void;

export function uuid_generate_random(out: interop.Reference<number>): void;

export function uuid_generate_time(out: interop.Reference<number>): void;

export function uuid_is_null(uu: interop.Reference<number>): number;

export function uuid_parse(_in: interop.Reference<number>, uu: interop.Reference<number>): number;

export function uuid_unparse(uu: interop.Reference<number>, out: interop.Reference<number>): void;

export function uuid_unparse_lower(uu: interop.Reference<number>, out: interop.Reference<number>): void;

export function uuid_unparse_upper(uu: interop.Reference<number>, out: interop.Reference<number>): void;

export interface vfs_server {
	vs_minutes: number;
	vs_server_name: interop.Reference<number>;
}
export var vfs_server: interop.StructType<vfs_server>;

export interface vfsconf {
	vfc_reserved1: number;
	vfc_name: interop.Reference<number>;
	vfc_typenum: number;
	vfc_refcount: number;
	vfc_flags: number;
	vfc_reserved2: number;
	vfc_reserved3: number;
}
export var vfsconf: interop.StructType<vfsconf>;

export interface vfsidctl {
	vc_vers: number;
	vc_fsid: fsid_t;
	vc_ptr: interop.Pointer | interop.Reference<any> | null;
	vc_len: number;
	vc_spare: interop.Reference<number>;
}
export var vfsidctl: interop.StructType<vfsidctl>;

export interface vfsquery {
	vq_flags: number;
	vq_spare: interop.Reference<number>;
}
export var vfsquery: interop.StructType<vfsquery>;

export interface vfsstatfs {
	f_bsize: number;
	f_iosize: number;
	f_blocks: number;
	f_bfree: number;
	f_bavail: number;
	f_bused: number;
	f_files: number;
	f_ffree: number;
	f_fsid: fsid_t;
	f_owner: number;
	f_flags: number;
	f_fstypename: interop.Reference<number>;
	f_mntonname: interop.Reference<number>;
	f_mntfromname: interop.Reference<number>;
	f_fssubtype: number;
	f_reserved: interop.Reference<interop.Pointer | interop.Reference<any> | null>;
}
export var vfsstatfs: interop.StructType<vfsstatfs>;

export const enum virtual_memory_guard_exception_code_t {

	kGUARD_EXC_DEALLOC_GAP = 1,

	kGUARD_EXC_RECLAIM_COPYIO_FAILURE = 2,

	kGUARD_EXC_RECLAIM_INDEX_FAILURE = 4,

	kGUARD_EXC_RECLAIM_DEALLOCATE_FAILURE = 8,

	kGUARD_EXC_RECLAIM_ACCOUNTING_FAILURE = 9,

	kGUARD_EXC_SEC_IOPL_ON_EXEC_PAGE = 10,

	kGUARD_EXC_SEC_EXEC_ON_IOPL_PAGE = 11,

	kGUARD_EXC_SEC_UPL_WRITE_ON_EXEC_REGION = 12,

	kGUARD_EXC_COW_DEFEATURED_COPY_DENIED = 13,

	kGUARD_EXC_COW_DEFEATURED_EXTRACT_DENIED = 14,

	kGUARD_EXC_COW_DEFEATURED_SHARE_MAP_AS_COPY_DENIED = 15,

	kGUARD_EXC_COW_DEFEATURED_FIRST = 13,

	kGUARD_EXC_COW_DEFEATURED_LAST = 15,

	kGUARD_EXC_LARGE_ALLOCATION_TELEMETRY = 16,

	kGUARD_EXC_SEC_ACCESS_FAULT = 98,

	kGUARD_EXC_SEC_ASYNC_ACCESS_FAULT = 99,

	kGUARD_EXC_SEC_COPY_DENIED = 100,

	kGUARD_EXC_SEC_SHARING_DENIED = 101,

	kGUARD_EXC_MTE_SYNC_FAULT = 200,

	kGUARD_EXC_MTE_ASYNC_USER_FAULT = 201,

	kGUARD_EXC_MTE_ASYNC_KERN_FAULT = 202,

	kGUARD_EXC_GUARD_OBJECT_ASYNC_USER_FAULT = 203,

	kGUARD_EXC_GUARD_OBJECT_ASYNC_KERN_FAULT = 204
}

export function vm_allocate(target_task: number, address: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, size: number, flags: number): number;

export function vm_allocate_cpm(host_priv: number, task: number, address: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, size: number, flags: number): number;

export function vm_behavior_set(target_task: number, address: number, size: number, new_behavior: number): number;

export function vm_copy(target_task: number, source_address: number, size: number, dest_address: number): number;

export function vm_deallocate(target_task: number, address: number, size: number): number;

export interface vm_extmod_statistics {
	task_for_pid_count: number;
	task_for_pid_caller_count: number;
	thread_creation_count: number;
	thread_creation_caller_count: number;
	thread_set_state_count: number;
	thread_set_state_caller_count: number;
}
export var vm_extmod_statistics: interop.StructType<vm_extmod_statistics>;

export interface vm_info_object_t {
	vio_object: number;
	vio_size: number;
	vio_ref_count: number;
	vio_resident_page_count: number;
	vio_absent_count: number;
	vio_copy: number;
	vio_shadow: number;
	vio_shadow_offset: number;
	vio_paging_offset: number;
	vio_copy_strategy: number;
	vio_last_alloc: number;
	vio_paging_in_progress: number;
	vio_pager_created: number;
	vio_pager_initialized: number;
	vio_pager_ready: number;
	vio_can_persist: number;
	vio_internal: number;
	vio_temporary: number;
	vio_alive: number;
	vio_purgable: number;
	vio_purgable_volatile: number;
}
export var vm_info_object_t: interop.StructType<vm_info_object_t>;

export interface vm_info_region_64_t {
	vir_start: number;
	vir_end: number;
	vir_object: number;
	vir_offset: number;
	vir_needs_copy: number;
	vir_protection: number;
	vir_max_protection: number;
	vir_inheritance: number;
	vir_wired_count: number;
	vir_user_wired_count: number;
}
export var vm_info_region_64_t: interop.StructType<vm_info_region_64_t>;

export interface vm_info_region_t {
	vir_start: number;
	vir_end: number;
	vir_object: number;
	vir_offset: number;
	vir_needs_copy: number;
	vir_protection: number;
	vir_max_protection: number;
	vir_inheritance: number;
	vir_wired_count: number;
	vir_user_wired_count: number;
}
export var vm_info_region_t: interop.StructType<vm_info_region_t>;

export function vm_inherit(target_task: number, address: number, size: number, new_inheritance: number): number;

/**
 * @since 7.0
 */
export var vm_kernel_page_mask: number;

/**
 * @since 7.0
 */
export var vm_kernel_page_shift: number;

/**
 * @since 7.0
 */
export var vm_kernel_page_size: number;

export function vm_machine_attribute(target_task: number, address: number, size: number, attribute: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function vm_map(target_task: number, address: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, size: number, mask: number, flags: number, object: number, offset: number, copy: number, cur_protection: number, max_protection: number, inheritance: number): number;

export function vm_map_64(target_task: number, address: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, size: number, mask: number, flags: number, object: number, offset: number, copy: number, cur_protection: number, max_protection: number, inheritance: number): number;

export function vm_map_exec_lockdown(target_task: number): number;

export function vm_map_page_query(target_map: number, offset: number, disposition: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, ref_count: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function vm_mapped_pages_info(task: number, pages: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<number> | null> | ArrayBufferLike | ArrayBufferView | null, pagesCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function vm_msync(target_task: number, address: number, size: number, sync_flags: number): number;

export interface vm_page_info_basic {
	disposition: number;
	ref_count: number;
	object_id: number;
	offset: number;
	depth: number;
	__pad: number;
}
export var vm_page_info_basic: interop.StructType<vm_page_info_basic>;

export interface vm_page_info_extended_data_t {
	disposition: number;
	ref_count: number;
	object_id: number;
	offset: number;
	depth: number;
	__pad1: number;
	disposition_ts: number;
	__reserved: interop.Reference<number>;
}
export var vm_page_info_extended_data_t: interop.StructType<vm_page_info_extended_data_t>;

export var vm_page_mask: number;

export var vm_page_shift: number;

export var vm_page_size: number;

export function vm_protect(target_task: number, address: number, size: number, set_maximum: number, new_protection: number): number;

export function vm_purgable_control(target_task: number, address: number, control: number, state: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export interface vm_purgeable_info {
	fifo_data: interop.Reference<vm_purgeable_stat_t>;
	obsolete_data: vm_purgeable_stat_t;
	lifo_data: interop.Reference<vm_purgeable_stat_t>;
}
export var vm_purgeable_info: interop.StructType<vm_purgeable_info>;

export interface vm_purgeable_stat_t {
	count: number;
	size: number;
}
export var vm_purgeable_stat_t: interop.StructType<vm_purgeable_stat_t>;

export interface vm_range_t {
	address: number;
	size: number;
}
export var vm_range_t: interop.StructType<vm_range_t>;

export function vm_read(target_task: number, address: number, size: number, data: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, dataCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export interface vm_read_entry {
	address: number;
	size: number;
}
export var vm_read_entry: interop.StructType<vm_read_entry>;

export function vm_read_list(target_task: number, data_list: interop.Reference<vm_read_entry>, count: number): number;

export function vm_read_overwrite(target_task: number, address: number, size: number, data: number, outsize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function vm_reallocate(target_task: number, src: number, src_size: number, dst: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, dst_size: number, align_mask: number, options: number, flags: number): number;

export function vm_region(target_task: number, address: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, size: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, flavor: number, info: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, infoCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, object_name: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function vm_region_64(target_task: number, address: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, size: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, flavor: number, info: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, infoCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, object_name: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export interface vm_region_basic_info {
	protection: number;
	max_protection: number;
	inheritance: number;
	shared: number;
	reserved: number;
	offset: number;
	behavior: number;
	user_wired_count: number;
}
export var vm_region_basic_info: interop.StructType<vm_region_basic_info>;

export interface vm_region_basic_info_64 {
	protection: number;
	max_protection: number;
	inheritance: number;
	shared: number;
	reserved: number;
	offset: number;
	behavior: number;
	user_wired_count: number;
}
export var vm_region_basic_info_64: interop.StructType<vm_region_basic_info_64>;

export interface vm_region_extended_info {
	protection: number;
	user_tag: number;
	pages_resident: number;
	pages_shared_now_private: number;
	pages_swapped_out: number;
	pages_dirtied: number;
	ref_count: number;
	shadow_depth: number;
	external_pager: number;
	share_mode: number;
	pages_reusable: number;
}
export var vm_region_extended_info: interop.StructType<vm_region_extended_info>;

export function vm_region_recurse(target_task: number, address: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, size: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, nesting_depth: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, info: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, infoCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function vm_region_recurse_64(target_task: number, address: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, size: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, nesting_depth: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, info: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, infoCnt: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export interface vm_region_submap_info {
	protection: number;
	max_protection: number;
	inheritance: number;
	offset: number;
	user_tag: number;
	pages_resident: number;
	pages_shared_now_private: number;
	pages_swapped_out: number;
	pages_dirtied: number;
	ref_count: number;
	shadow_depth: number;
	external_pager: number;
	share_mode: number;
	is_submap: number;
	behavior: number;
	object_id: number;
	user_wired_count: number;
}
export var vm_region_submap_info: interop.StructType<vm_region_submap_info>;

export interface vm_region_submap_info_64 {
	protection: number;
	max_protection: number;
	inheritance: number;
	offset: number;
	user_tag: number;
	pages_resident: number;
	pages_shared_now_private: number;
	pages_swapped_out: number;
	pages_dirtied: number;
	ref_count: number;
	shadow_depth: number;
	external_pager: number;
	share_mode: number;
	is_submap: number;
	behavior: number;
	object_id: number;
	user_wired_count: number;
	flags: number;
	pages_reusable: number;
	object_id_full: number;
	pages_wired: number;
	wire_tag: number;
	__padding0: number;
}
export var vm_region_submap_info_64: interop.StructType<vm_region_submap_info_64>;

export interface vm_region_submap_short_info_64 {
	protection: number;
	max_protection: number;
	inheritance: number;
	offset: number;
	user_tag: number;
	ref_count: number;
	shadow_depth: number;
	external_pager: number;
	share_mode: number;
	is_submap: number;
	behavior: number;
	object_id: number;
	user_wired_count: number;
	flags: number;
}
export var vm_region_submap_short_info_64: interop.StructType<vm_region_submap_short_info_64>;

export interface vm_region_top_info {
	obj_id: number;
	ref_count: number;
	private_pages_resident: number;
	shared_pages_resident: number;
	share_mode: number;
}
export var vm_region_top_info: interop.StructType<vm_region_top_info>;

export function vm_remap(target_task: number, target_address: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, size: number, mask: number, flags: number, src_task: number, src_address: number, copy: number, cur_protection: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, max_protection: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, inheritance: number): number;

export function vm_remap_new(target_task: number, target_address: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, size: number, mask: number, flags: number, src_task: number, src_address: number, copy: number, cur_protection: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, max_protection: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, inheritance: number): number;

export interface vm_statistics {
	free_count: number;
	active_count: number;
	inactive_count: number;
	wire_count: number;
	zero_fill_count: number;
	reactivations: number;
	pageins: number;
	pageouts: number;
	faults: number;
	cow_faults: number;
	lookups: number;
	hits: number;
	purgeable_count: number;
	purges: number;
	speculative_count: number;
}
export var vm_statistics: interop.StructType<vm_statistics>;

export interface vm_statistics64 {
	free_count: number;
	active_count: number;
	inactive_count: number;
	wire_count: number;
	zero_fill_count: number;
	reactivations: number;
	pageins: number;
	pageouts: number;
	faults: number;
	cow_faults: number;
	lookups: number;
	hits: number;
	purges: number;
	purgeable_count: number;
	speculative_count: number;
	decompressions: number;
	compressions: number;
	swapins: number;
	swapouts: number;
	compressor_page_count: number;
	throttled_count: number;
	external_page_count: number;
	internal_page_count: number;
	total_uncompressed_pages_in_compressor: number;
	swapped_count: number;
	total_tag_storage_pages: number;
	nontag_pageable_tag_storage_pages: number;
	nontag_wired_tag_storage_pages: number;
	free_tag_storage_pages: number;
	tag_storing_tag_storage_pages: number;
	total_tagged_pages: number;
	resident_tagged_pages: number;
	compressed_tagged_pages: number;
	tagged_compressions: number;
	tagged_decompressions: number;
	compressed_tag_storage_bytes: number;
	speculative_pages_created: number;
	speculative_pages_activated: number;
	swap_count: number;
	empty_tag_storing_tag_storage_pages: number;
	executable_count: number;
	shared_region_count: number;
	boot_stolen_count: number;
	secluded_count: number;
	active_internal_count: number;
	inactive_internal_count: number;
	active_external_count: number;
	inactive_external_count: number;
	purgeable_pageable_count: number;
	purgeable_wired_count: number;
	background_internal_count: number;
	background_external_count: number;
	donated_count: number;
	realtime_count: number;
	max_mem_count: number;
	phantom_ghosts_found: number;
	phantom_ghosts_added: number;
}
export var vm_statistics64: interop.StructType<vm_statistics64>;

export function vm_wire(host_priv: number, task: number, address: number, size: number, desired_access: number): number;

export function vm_write(target_task: number, address: number, data: number, dataCnt: number): number;

export interface vmspace {
	dummy: number;
	dummy2: interop.Pointer | interop.Reference<any> | null;
	dummy3: interop.Reference<number>;
	dummy4: interop.Reference<interop.Pointer | interop.Reference<any> | null>;
}
export var vmspace: interop.StructType<vmspace>;

export interface vol_attributes_attr_t {
	validattr: attribute_set_t;
	nativeattr: attribute_set_t;
}
export var vol_attributes_attr_t: interop.StructType<vol_attributes_attr_t>;

export interface vol_capabilities_attr_t {
	capabilities: interop.Reference<number>;
	valid: interop.Reference<number>;
}
export var vol_capabilities_attr_t: interop.StructType<vol_capabilities_attr_t>;

export function voucher_mach_msg_adopt(msg: interop.Pointer | interop.Reference<mach_msg_header_t> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function voucher_mach_msg_clear(msg: interop.Pointer | interop.Reference<mach_msg_header_t> | ArrayBufferLike | ArrayBufferView | null): void;

export function voucher_mach_msg_revert(state: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function voucher_mach_msg_set(msg: interop.Pointer | interop.Reference<mach_msg_header_t> | ArrayBufferLike | ArrayBufferView | null): number;

export interface wide {
	lo: number;
	hi: number;
}
export var wide: interop.StructType<wide>;

export interface winsize {
	ws_row: number;
	ws_col: number;
	ws_xpixel: number;
	ws_ypixel: number;
}
export var winsize: interop.StructType<winsize>;

export interface wordexp_t {
	we_wordc: number;
	we_wordv: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null;
	we_offs: number;
}
export var wordexp_t: interop.StructType<wordexp_t>;

export function writev(p1: number, p2: interop.Pointer | interop.Reference<iovec> | ArrayBufferLike | ArrayBufferView | null, p3: number): number;

/**
 * @since 2.0
 */
export function wtmpxname(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export interface x86_state_hdr {
	flavor: number;
	count: number;
}
export var x86_state_hdr: interop.StructType<x86_state_hdr>;

/**
 * @since 8.0
 */
export function xattr_flags_from_name(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 8.0
 */
export function xattr_intent_with_flags(p1: number, p2: number): number;

/**
 * @since 8.0
 */
export function xattr_name_with_flags(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 8.0
 */
export function xattr_name_without_flags(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 8.0
 */
export function xattr_preserve_for_intent(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: number): number;

export interface xinpgen {
	xig_len: number;
	xig_count: number;
	xig_gen: number;
	xig_sogen: number;
}
export var xinpgen: interop.StructType<xinpgen>;

export interface xsockbuf {
	sb_cc: number;
	sb_hiwat: number;
	sb_mbcnt: number;
	sb_mbmax: number;
	sb_lowat: number;
	sb_flags: number;
	sb_timeo: number;
}
export var xsockbuf: interop.StructType<xsockbuf>;

export interface xsocket {
	xso_len: number;
	xso_so: number;
	so_type: number;
	so_options: number;
	so_linger: number;
	so_state: number;
	so_pcb: number;
	xso_protocol: number;
	xso_family: number;
	so_qlen: number;
	so_incqlen: number;
	so_qlimit: number;
	so_timeo: number;
	so_error: number;
	so_pgid: number;
	so_oobmark: number;
	so_rcv: xsockbuf;
	so_snd: xsockbuf;
	so_uid: number;
}
export var xsocket: interop.StructType<xsocket>;

export interface xsocket64 {
	xso_len: number;
	xso_so: number;
	so_type: number;
	so_options: number;
	so_linger: number;
	so_state: number;
	so_pcb: number;
	xso_protocol: number;
	xso_family: number;
	so_qlen: number;
	so_incqlen: number;
	so_qlimit: number;
	so_timeo: number;
	so_error: number;
	so_pgid: number;
	so_oobmark: number;
	so_rcv: xsockbuf;
	so_snd: xsockbuf;
	so_uid: number;
}
export var xsocket64: interop.StructType<xsocket64>;

export interface xsw_usage {
	xsu_total: number;
	xsu_avail: number;
	xsu_used: number;
	xsu_pagesize: number;
	xsu_encrypted: number;
}
export var xsw_usage: interop.StructType<xsw_usage>;

export interface xucred {
	cr_version: number;
	cr_uid: number;
	cr_ngroups: number;
	cr_groups: interop.Reference<number>;
}
export var xucred: interop.StructType<xucred>;

export interface xvsockpcb {
	xv_len: number;
	xv_vsockpp: number;
	xvp_local_cid: number;
	xvp_local_port: number;
	xvp_remote_cid: number;
	xvp_remote_port: number;
	xvp_rxcnt: number;
	xvp_txcnt: number;
	xvp_peer_rxhiwat: number;
	xvp_peer_rxcnt: number;
	xvp_last_pid: number;
	xvp_gencnt: number;
	xv_socket: xsocket;
}
export var xvsockpcb: interop.StructType<xvsockpcb>;

export interface xvsockpgen {
	xvg_len: number;
	xvg_count: number;
	xvg_gen: number;
	xvg_sogen: number;
}
export var xvsockpgen: interop.StructType<xvsockpgen>;

export interface zone_btrecord_t {
	ref_count: number;
	operation_type: number;
	bt: interop.Reference<number>;
}
export var zone_btrecord_t: interop.StructType<zone_btrecord_t>;

export interface zone_info_t {
	zi_count: number;
	zi_cur_size: number;
	zi_max_size: number;
	zi_elem_size: number;
	zi_alloc_size: number;
	zi_pageable: number;
	zi_sleepable: number;
	zi_exhaustible: number;
	zi_collectable: number;
}
export var zone_info_t: interop.StructType<zone_info_t>;

export interface zone_name_t {
	zn_name: interop.Reference<number>;
}
export var zone_name_t: interop.StructType<zone_name_t>;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/Darwin": typeof import("ns:native/ios/Darwin");
	}
}

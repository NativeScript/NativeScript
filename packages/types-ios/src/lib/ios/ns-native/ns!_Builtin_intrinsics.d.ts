declare module "ns:native/ios/_Builtin_intrinsics" {
import type * as interop from "ns:interop";

export interface __loadu_i16 {
	__v: number;
}
export var __loadu_i16: interop.StructType<__loadu_i16>;

export interface __loadu_i32 {
	__v: number;
}
export var __loadu_i32: interop.StructType<__loadu_i32>;

export interface __loadu_i64 {
	__v: number;
}
export var __loadu_i64: interop.StructType<__loadu_i64>;

export interface __loadu_si16 {
	__v: number;
}
export var __loadu_si16: interop.StructType<__loadu_si16>;

export interface __loadu_si32 {
	__v: number;
}
export var __loadu_si32: interop.StructType<__loadu_si32>;

export interface __loadu_si64 {
	__v: number;
}
export var __loadu_si64: interop.StructType<__loadu_si64>;

export interface __mm_load1_pd_struct {
	__u: number;
}
export var __mm_load1_pd_struct: interop.StructType<__mm_load1_pd_struct>;

export interface __mm_load1_ps_struct {
	__u: number;
}
export var __mm_load1_ps_struct: interop.StructType<__mm_load1_ps_struct>;

export interface __mm_load_sd_struct {
	__u: number;
}
export var __mm_load_sd_struct: interop.StructType<__mm_load_sd_struct>;

export interface __mm_load_ss_struct {
	__u: number;
}
export var __mm_load_ss_struct: interop.StructType<__mm_load_ss_struct>;

export interface __mm_loadh_pd_struct {
	__u: number;
}
export var __mm_loadh_pd_struct: interop.StructType<__mm_loadh_pd_struct>;

export interface __mm_loadl_epi64_struct {
	__u: number;
}
export var __mm_loadl_epi64_struct: interop.StructType<__mm_loadl_epi64_struct>;

export interface __mm_loadl_pd_struct {
	__u: number;
}
export var __mm_loadl_pd_struct: interop.StructType<__mm_loadl_pd_struct>;

export interface __mm_store_sd_struct {
	__u: number;
}
export var __mm_store_sd_struct: interop.StructType<__mm_store_sd_struct>;

export interface __mm_store_ss_struct {
	__u: number;
}
export var __mm_store_ss_struct: interop.StructType<__mm_store_ss_struct>;

export interface __mm_storeh_pd_struct {
	__u: number;
}
export var __mm_storeh_pd_struct: interop.StructType<__mm_storeh_pd_struct>;

export interface __mm_storeh_pd_structStruct {
	__u: number;
}
export var __mm_storeh_pd_structStruct: interop.StructType<__mm_storeh_pd_structStruct>;

export interface __mm_storel_epi64_struct {
	__u: number;
}
export var __mm_storel_epi64_struct: interop.StructType<__mm_storel_epi64_struct>;

export interface __storeu_i16 {
	__v: number;
}
export var __storeu_i16: interop.StructType<__storeu_i16>;

export interface __storeu_i32 {
	__v: number;
}
export var __storeu_i32: interop.StructType<__storeu_i32>;

export interface __storeu_i64 {
	__v: number;
}
export var __storeu_i64: interop.StructType<__storeu_i64>;

export interface __storeu_si16 {
	__v: number;
}
export var __storeu_si16: interop.StructType<__storeu_si16>;

export interface __storeu_si32 {
	__v: number;
}
export var __storeu_si32: interop.StructType<__storeu_si32>;

export interface __storeu_si64 {
	__v: number;
}
export var __storeu_si64: interop.StructType<__storeu_si64>;

export function _mm_clflush(__p: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function _mm_getcsr(): number;

export function _mm_lfence(): void;

export function _mm_mfence(): void;

export function _mm_pause(): void;

export function _mm_setcsr(__i: number): void;

export function _mm_sfence(): void;

/**
 * @since 3.0
 */
export function posix_memalign(__memptr: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, __alignment: number, __size: number): number;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/_Builtin_intrinsics": typeof import("ns:native/ios/_Builtin_intrinsics");
	}
}

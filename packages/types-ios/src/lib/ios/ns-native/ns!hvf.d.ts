/// <reference path="./ns!_DarwinFoundation1.d.ts" />
declare module "ns:native/ios/hvf" {
import type * as interop from "ns:interop";
export * from "ns:native/ios/_DarwinFoundation1";

export interface HVFLibraryVersion {
	major: number;
	minor: number;
	patch: number;
}
export var HVFLibraryVersion: interop.StructType<HVFLibraryVersion>;

export interface HVFPartInfo {
	partId: number;
}
export var HVFPartInfo: interop.StructType<HVFPartInfo>;

export const enum HVFPartRenderAction {

	Continue = 0,

	Skip = 1,

	Stop = 2
}

export const enum HVFPartRenderInstruction {

	BeginPart = 0,

	BeginPath = 1,

	AddPoint = 2,

	AddLine = 3,

	AddQuad = 4,

	AddCubic = 5,

	ClosePath = 6,

	EndPath = 7,

	EndPart = 8,

	Stop = 9
}

export interface HVFPoint {
	x: number;
	y: number;
}
export var HVFPoint: interop.StructType<HVFPoint>;

export interface HVFTableVersion {
	major: number;
	minor: number;
}
export var HVFTableVersion: interop.StructType<HVFTableVersion>;

export interface HVFTranslation {
	dx: number;
	dy: number;
}
export var HVFTranslation: interop.StructType<HVFTranslation>;

/**
 * @since 18.4
 */
export function HVF_clear_part_cache(renderer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 18.4
 */
export function HVF_close_part_renderer(renderer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 18.4
 */
export function HVF_glyph_count(renderer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 18.4
 */
export function HVF_library_version(): HVFLibraryVersion;

/**
 * @since 18.4
 */
export function HVF_open_part_renderer(hvgl: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, hvglSize: number, hvpm: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, hvpmSize: number, storage: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, storageSize: number): number;

/**
 * @since 18.4
 */
export function HVF_part_count(renderer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 18.4
 */
export function HVF_part_renderer_storage_size(): number;

/**
 * @since 18.4
 */
export function HVF_render_part_axis_count(renderer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 18.4
 */
export function HVF_set_axis_value(renderer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, axis: number, value: number): number;

/**
 * @since 18.4
 */
export function HVF_set_render_part(renderer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, partIndex: number): number;

/**
 * @since 18.4
 */
export function HVF_table_version(renderer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): HVFTableVersion;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/hvf": typeof import("ns:native/ios/hvf");
	}
}

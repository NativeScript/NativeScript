declare module "ns:native/ios/unwind" {
import type * as interop from "ns:interop";

export const enum _Unwind_Action {

	A_SEARCH_PHASE = 1,

	A_CLEANUP_PHASE = 2,

	A_HANDLER_FRAME = 4,

	A_FORCE_UNWIND = 8,

	A_END_OF_STACK = 16
}

export function _Unwind_Backtrace(p1: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => _Unwind_Reason_Code>, p2: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): _Unwind_Reason_Code;

export function _Unwind_FindEnclosingFunction(pc: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function _Unwind_Find_FDE(pc: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<dwarf_eh_bases> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function _Unwind_GetCFA(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function _Unwind_GetIPInfo(context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ipBefore: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function _Unwind_GetLanguageSpecificData(context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function _Unwind_GetRegionStart(context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export const enum _Unwind_Reason_Code {

	RC_NO_REASON = 0,

	RC_OK = 0,

	RC_FOREIGN_EXCEPTION_CAUGHT = 1,

	RC_FATAL_PHASE2_ERROR = 2,

	RC_FATAL_PHASE1_ERROR = 3,

	RC_NORMAL_STOP = 4,

	RC_END_OF_STACK = 5,

	RC_HANDLER_FOUND = 6,

	RC_INSTALL_CONTEXT = 7,

	RC_CONTINUE_UNWIND = 8
}

export function __deregister_frame(fde: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function __register_frame(fde: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export interface dwarf_eh_bases {
	tbase: number;
	dbase: number;
	func: number;
}
export var dwarf_eh_bases: interop.StructType<dwarf_eh_bases>;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/unwind": typeof import("ns:native/ios/unwind");
	}
}

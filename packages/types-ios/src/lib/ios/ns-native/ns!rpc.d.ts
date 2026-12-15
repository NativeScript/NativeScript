/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/rpc" {
import type * as interop from "ns:interop";
import { sockaddr, sockaddr_in } from "ns:native/ios/Darwin";
import { FILE, fd_set } from "ns:native/ios/_DarwinFoundation2";
export * from "ns:native/ios/Darwin";

export interface SVCXPRT {
	xp_sock: number;
	xp_port: number;
	xp_ops: interop.Pointer | interop.Reference<xp_ops> | null;
	xp_addrlen: number;
	xp_raddr: sockaddr_in;
	xp_verf: opaque_auth;
	xp_p1: interop.Pointer | interop.Reference<any> | null;
	xp_p2: interop.Pointer | interop.Reference<any> | null;
}
export var SVCXPRT: interop.StructType<SVCXPRT>;

export interface XDR {
	x_op: xdr_op;
	x_ops: interop.Pointer | interop.Reference<xdr_ops> | null;
	x_public: interop.Pointer | interop.Reference<any> | null;
	x_private: interop.Pointer | interop.Reference<any> | null;
	x_base: interop.Pointer | interop.Reference<any> | null;
	x_handy: number;
}
export var XDR: interop.StructType<XDR>;

export var _null_auth: opaque_auth;

export const enum accept_stat {

	SUCCESS = 0,

	PROG_UNAVAIL = 1,

	PROG_MISMATCH = 2,

	PROC_UNAVAIL = 3,

	GARBAGE_ARGS = 4,

	SYSTEM_ERR = 5
}

export interface auth_ops {
	ah_nextverf: interop.FunctionReference<() => void>;
	ah_marshal: interop.FunctionReference<() => number>;
	ah_validate: interop.FunctionReference<() => number>;
	ah_refresh: interop.FunctionReference<() => number>;
	ah_destroy: interop.FunctionReference<() => void>;
}
export var auth_ops: interop.StructType<auth_ops>;

export const enum auth_stat {

	AUTH_OK = 0,

	AUTH_BADCRED = 1,

	AUTH_REJECTEDCRED = 2,

	AUTH_BADVERF = 3,

	AUTH_REJECTEDVERF = 4,

	AUTH_TOOWEAK = 5,

	AUTH_INVALIDRESP = 6,

	AUTH_FAILED = 7
}

export interface authunix_parms {
	aup_time: number;
	aup_machname: interop.Pointer | interop.Reference<any> | null;
	aup_uid: number;
	aup_gid: number;
	aup_len: number;
	aup_gids: interop.Pointer | interop.Reference<number> | null;
}
export var authunix_parms: interop.StructType<authunix_parms>;

export function bindresvport(p1: number, p2: interop.Pointer | interop.Reference<sockaddr_in> | ArrayBufferLike | ArrayBufferView | null): number;

export function bindresvport_sa(p1: number, p2: interop.Pointer | interop.Reference<sockaddr> | ArrayBufferLike | ArrayBufferView | null): number;

export interface call_body {
	cb_rpcvers: number;
	cb_prog: number;
	cb_vers: number;
	cb_proc: number;
	cb_cred: opaque_auth;
	cb_verf: opaque_auth;
}
export var call_body: interop.StructType<call_body>;

export function clnt_pcreateerror(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function clnt_perrno(p1: clnt_stat): void;

export function clnt_spcreateerror(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function clnt_sperrno(p1: clnt_stat): interop.Pointer | interop.Reference<any> | null;

export const enum clnt_stat {

	RPC_SUCCESS = 0,

	RPC_CANTENCODEARGS = 1,

	RPC_CANTDECODERES = 2,

	RPC_CANTSEND = 3,

	RPC_CANTRECV = 4,

	RPC_TIMEDOUT = 5,

	RPC_VERSMISMATCH = 6,

	RPC_AUTHERROR = 7,

	RPC_PROGUNAVAIL = 8,

	RPC_PROGVERSMISMATCH = 9,

	RPC_PROCUNAVAIL = 10,

	RPC_CANTDECODEARGS = 11,

	RPC_SYSTEMERROR = 12,

	RPC_UNKNOWNHOST = 13,

	RPC_UNKNOWNPROTO = 17,

	RPC_PMAPFAILURE = 14,

	RPC_PROGNOTREGISTERED = 15,

	RPC_FAILED = 16
}

export const enum msg_type {

	CALL = 0,

	REPLY = 1
}

export interface netobj {
	n_len: number;
	n_bytes: interop.Pointer | interop.Reference<any> | null;
}
export var netobj: interop.StructType<netobj>;

export interface opaque_auth {
	oa_flavor: number;
	oa_base: interop.Pointer | interop.Reference<any> | null;
	oa_length: number;
}
export var opaque_auth: interop.StructType<opaque_auth>;

export const enum reject_stat {

	RPC_MISMATCH = 0,

	AUTH_ERROR = 1
}

export const enum reply_stat {

	MSG_ACCEPTED = 0,

	MSG_DENIED = 1
}

export function rpctest_service(): void;

export interface short_hand_verf {
	new_cred: opaque_auth;
}
export var short_hand_verf: interop.StructType<short_hand_verf>;

export var svc_fdset: fd_set;

export function svc_getreq(p1: number): void;

export function svc_getreqset(p1: interop.Pointer | interop.Reference<fd_set> | ArrayBufferLike | ArrayBufferView | null): void;

export function svc_register(p1: interop.Pointer | interop.Reference<SVCXPRT> | ArrayBufferLike | ArrayBufferView | null, p2: number, p3: number, p4: interop.FunctionReference<() => void>, p5: number): number;

export interface svc_req {
	rq_prog: number;
	rq_vers: number;
	rq_proc: number;
	rq_cred: opaque_auth;
	rq_clntcred: interop.Pointer | interop.Reference<any> | null;
	rq_xprt: interop.Pointer | interop.Reference<SVCXPRT> | null;
}
export var svc_req: interop.StructType<svc_req>;

export function svc_run(): void;

export function svc_sendreply(p1: interop.Pointer | interop.Reference<SVCXPRT> | ArrayBufferLike | ArrayBufferView | null, p2: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<XDR> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number) => number>, p3: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function svc_unregister(p1: number, p2: number): void;

export function svcerr_auth(p1: interop.Pointer | interop.Reference<SVCXPRT> | ArrayBufferLike | ArrayBufferView | null, p2: auth_stat): void;

export function svcerr_decode(p1: interop.Pointer | interop.Reference<SVCXPRT> | ArrayBufferLike | ArrayBufferView | null): void;

export function svcerr_noproc(p1: interop.Pointer | interop.Reference<SVCXPRT> | ArrayBufferLike | ArrayBufferView | null): void;

export function svcerr_noprog(p1: interop.Pointer | interop.Reference<SVCXPRT> | ArrayBufferLike | ArrayBufferView | null): void;

export function svcerr_progvers(p1: interop.Pointer | interop.Reference<SVCXPRT> | ArrayBufferLike | ArrayBufferView | null, p2: number, p3: number): void;

export function svcerr_systemerr(p1: interop.Pointer | interop.Reference<SVCXPRT> | ArrayBufferLike | ArrayBufferView | null): void;

export function svcerr_weakauth(p1: interop.Pointer | interop.Reference<SVCXPRT> | ArrayBufferLike | ArrayBufferView | null): void;

export function svcfd_create(p1: number, p2: number, p3: number): interop.Pointer | interop.Reference<SVCXPRT> | null;

export function svcraw_create(): interop.Pointer | interop.Reference<SVCXPRT> | null;

export function svctcp_create(p1: number, p2: number, p3: number): interop.Pointer | interop.Reference<SVCXPRT> | null;

export function svcudp_bufcreate(p1: number, p2: number, p3: number): interop.Pointer | interop.Reference<SVCXPRT> | null;

export function svcudp_create(p1: number): interop.Pointer | interop.Reference<SVCXPRT> | null;

export function xdr_array(p1: interop.Pointer | interop.Reference<XDR> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, p3: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, p4: number, p5: number, p6: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<XDR> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number) => number>): number;

export function xdr_authunix_parms(p1: interop.Pointer | interop.Reference<XDR> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<authunix_parms> | ArrayBufferLike | ArrayBufferView | null): number;

export function xdr_bool(p1: interop.Pointer | interop.Reference<XDR> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function xdr_bytes(p1: interop.Pointer | interop.Reference<XDR> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, p3: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, p4: number): number;

export function xdr_char(p1: interop.Pointer | interop.Reference<XDR> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export interface xdr_discrim {
	value: number;
	proc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<XDR> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number) => number>;
}
export var xdr_discrim: interop.StructType<xdr_discrim>;

export function xdr_double(p1: interop.Pointer | interop.Reference<XDR> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function xdr_enum(p1: interop.Pointer | interop.Reference<XDR> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function xdr_float(p1: interop.Pointer | interop.Reference<XDR> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function xdr_free(p1: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<XDR> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number) => number>, p2: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function xdr_hyper(p1: interop.Pointer | interop.Reference<XDR> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function xdr_int(p1: interop.Pointer | interop.Reference<XDR> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function xdr_int16_t(p1: interop.Pointer | interop.Reference<XDR> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function xdr_int32_t(p1: interop.Pointer | interop.Reference<XDR> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function xdr_int64_t(p1: interop.Pointer | interop.Reference<XDR> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function xdr_long(p1: interop.Pointer | interop.Reference<XDR> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function xdr_longlong_t(p1: interop.Pointer | interop.Reference<XDR> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function xdr_netobj(p1: interop.Pointer | interop.Reference<XDR> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<netobj> | ArrayBufferLike | ArrayBufferView | null): number;

export const enum xdr_op {

	XDR_ENCODE = 0,

	XDR_DECODE = 1,

	XDR_FREE = 2
}

export function xdr_opaque(p1: interop.Pointer | interop.Reference<XDR> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: number): number;

export interface xdr_ops {
	x_getlong: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<XDR> | null, p2: interop.Pointer | interop.Reference<number> | null) => number>;
	x_putlong: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<XDR> | null, p2: interop.Pointer | interop.Reference<number> | null) => number>;
	x_getbytes: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<XDR> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number) => number>;
	x_putbytes: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<XDR> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number) => number>;
	x_getpostn: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<XDR> | null) => number>;
	x_setpostn: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<XDR> | null, p2: number) => number>;
	x_inline: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<XDR> | null, p2: number) => interop.Pointer | interop.Reference<number> | null>;
	x_destroy: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<XDR> | null) => void>;
	x_control: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<XDR> | null, p2: number, p3: interop.Pointer | interop.Reference<any> | null) => number>;
}
export var xdr_ops: interop.StructType<xdr_ops>;

export function xdr_pointer(p1: interop.Pointer | interop.Reference<XDR> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, p3: number, p4: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<XDR> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number) => number>): number;

export function xdr_quadruple(p1: interop.Pointer | interop.Reference<XDR> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function xdr_reference(p1: interop.Pointer | interop.Reference<XDR> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, p3: number, p4: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<XDR> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number) => number>): number;

export function xdr_short(p1: interop.Pointer | interop.Reference<XDR> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function xdr_string(p1: interop.Pointer | interop.Reference<XDR> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, p3: number): number;

export function xdr_u_char(p1: interop.Pointer | interop.Reference<XDR> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function xdr_u_hyper(p1: interop.Pointer | interop.Reference<XDR> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function xdr_u_int(p1: interop.Pointer | interop.Reference<XDR> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function xdr_u_int16_t(p1: interop.Pointer | interop.Reference<XDR> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function xdr_u_int32_t(p1: interop.Pointer | interop.Reference<XDR> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function xdr_u_int64_t(p1: interop.Pointer | interop.Reference<XDR> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function xdr_u_long(p1: interop.Pointer | interop.Reference<XDR> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function xdr_u_longlong_t(p1: interop.Pointer | interop.Reference<XDR> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function xdr_u_short(p1: interop.Pointer | interop.Reference<XDR> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function xdr_union(p1: interop.Pointer | interop.Reference<XDR> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, p3: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p4: interop.Pointer | interop.Reference<xdr_discrim> | ArrayBufferLike | ArrayBufferView | null, p5: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<XDR> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number) => number>): number;

export function xdr_vector(p1: interop.Pointer | interop.Reference<XDR> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: number, p4: number, p5: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<XDR> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number) => number>): number;

export function xdr_void(): number;

export function xdr_wrapstring(p1: interop.Pointer | interop.Reference<XDR> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

export function xdrmem_create(p1: interop.Pointer | interop.Reference<XDR> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: number, p4: xdr_op): void;

export function xdrrec_create(p1: interop.Pointer | interop.Reference<XDR> | ArrayBufferLike | ArrayBufferView | null, p2: number, p3: number, p4: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p5: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number) => number>, p6: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number) => number>): void;

export function xdrrec_endofrecord(p1: interop.Pointer | interop.Reference<XDR> | ArrayBufferLike | ArrayBufferView | null, p2: number): number;

export function xdrrec_eof(p1: interop.Pointer | interop.Reference<XDR> | ArrayBufferLike | ArrayBufferView | null): number;

export function xdrrec_readbytes(p1: interop.Pointer | interop.Reference<XDR> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: number): number;

export function xdrrec_skiprecord(p1: interop.Pointer | interop.Reference<XDR> | ArrayBufferLike | ArrayBufferView | null): number;

export function xdrstdio_create(p1: interop.Pointer | interop.Reference<XDR> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null, p3: xdr_op): void;

export interface xp_ops {
	xp_recv: interop.FunctionReference<() => number>;
	xp_stat: interop.FunctionReference<() => xprt_stat>;
	xp_getargs: interop.FunctionReference<() => number>;
	xp_reply: interop.FunctionReference<() => number>;
	xp_freeargs: interop.FunctionReference<() => number>;
	xp_destroy: interop.FunctionReference<() => void>;
}
export var xp_ops: interop.StructType<xp_ops>;

export function xprt_register(p1: interop.Pointer | interop.Reference<SVCXPRT> | ArrayBufferLike | ArrayBufferView | null): void;

export const enum xprt_stat {

	XPRT_DIED = 0,

	XPRT_MOREREQS = 1,

	XPRT_IDLE = 2
}

export function xprt_unregister(p1: interop.Pointer | interop.Reference<SVCXPRT> | ArrayBufferLike | ArrayBufferView | null): void;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/rpc": typeof import("ns:native/ios/rpc");
	}
}

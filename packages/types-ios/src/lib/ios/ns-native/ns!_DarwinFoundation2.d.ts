declare module "ns:native/ios/_DarwinFoundation2" {
import type * as interop from "ns:interop";

export interface FILE {
	_p: interop.Pointer | interop.Reference<any> | null;
	_r: number;
	_w: number;
	_flags: number;
	_file: number;
	_bf: __sbuf;
	_lbfsize: number;
	_cookie: interop.Pointer | interop.Reference<any> | null;
	_close: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => number> | null;
	_read: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number) => number> | null;
	_seek: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: number, p3: number) => number> | null;
	_write: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number) => number> | null;
	_ub: __sbuf;
	_extra: interop.Pointer | interop.Reference<any> | null;
	_ur: number;
	_ubuf: interop.Reference<number>;
	_nbuf: interop.Reference<number>;
	_lb: __sbuf;
	_blksize: number;
	_offset: number;
}
export var FILE: interop.StructType<FILE>;

export var _CurrentRuneLocale: interop.Pointer | interop.Reference<_RuneLocale> | null;

export var _DefaultRuneLocale: _RuneLocale;

export interface _RuneCharClass {
	__name: interop.Reference<number>;
	__mask: number;
}
export var _RuneCharClass: interop.StructType<_RuneCharClass>;

export interface _RuneEntry {
	__min: number;
	__max: number;
	__map: number;
	__types: interop.Pointer | interop.Reference<number> | null;
}
export var _RuneEntry: interop.StructType<_RuneEntry>;

export interface _RuneLocale {
	__magic: interop.Reference<number>;
	__encoding: interop.Reference<number>;
	__sgetrune: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: number, p3: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null) => number>;
	__sputrune: interop.FunctionReference<(p1: number, p2: interop.Pointer | interop.Reference<any> | null, p3: number, p4: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null) => number>;
	__invalid_rune: number;
	__runetype: interop.Reference<number>;
	__maplower: interop.Reference<number>;
	__mapupper: interop.Reference<number>;
	__runetype_ext: _RuneRange;
	__maplower_ext: _RuneRange;
	__mapupper_ext: _RuneRange;
	__variable: interop.Pointer | interop.Reference<any> | null;
	__variable_len: number;
	__ncharclasses: number;
	__charclasses: interop.Pointer | interop.Reference<_RuneCharClass> | null;
}
export var _RuneLocale: interop.StructType<_RuneLocale>;

export interface _RuneRange {
	__nranges: number;
	__ranges: interop.Pointer | interop.Reference<_RuneEntry> | null;
}
export var _RuneRange: interop.StructType<_RuneRange>;

export function ___runetype(p1: number): number;

export function ___runetype_l(p1: number, p2: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function ___tolower(p1: number): number;

export function ___tolower_l(p1: number, p2: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function ___toupper(p1: number): number;

export function ___toupper_l(p1: number, p2: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 14.0
 */
export function __darwin_check_fd_set_overflow(p1: number, p2: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: number): number;

export interface __darwin_pthread_handler_rec {
	__routine: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>;
	__arg: interop.Pointer | interop.Reference<any> | null;
	__next: interop.Pointer | interop.Reference<__darwin_pthread_handler_rec> | null;
}
export var __darwin_pthread_handler_rec: interop.StructType<__darwin_pthread_handler_rec>;

export function __maskrune(p1: number, p2: number): number;

export function __maskrune_l(p1: number, p2: number, p3: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export interface __nl_cat_d {
	__data: interop.Pointer | interop.Reference<any> | null;
	__size: number;
}
export var __nl_cat_d: interop.StructType<__nl_cat_d>;

export interface __sbuf {
	_base: interop.Pointer | interop.Reference<any> | null;
	_size: number;
}
export var __sbuf: interop.StructType<__sbuf>;

export function __srget(p1: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null): number;

export var __stderrp: interop.Pointer | interop.Reference<FILE> | null;

export var __stdinp: interop.Pointer | interop.Reference<FILE> | null;

export var __stdoutp: interop.Pointer | interop.Reference<FILE> | null;

export function __swbuf(p1: number, p2: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null): number;

export function __tg_promote(p1: number): number;

export function __tg_promoteFunction(p1: number): number;

export function __tg_promoteFunction2(p1: number): number;

export function __tg_promoteFunction3(p1: number): number;

export function __tg_promoteFunction4(p1: number): number;

export function __tg_promoteFunction5(p1: number): number;

export function __tg_promoteFunction6(p1: number): number;

export function __tg_promoteFunction7(p1: number): number;

export function __tg_promoteFunction8(p1: number): number;

export function __tolower(p1: number): number;

export function __toupper(p1: number): number;

export interface _opaque_pthread_attr_t {
	__sig: number;
	__opaque: interop.Reference<number>;
}
export var _opaque_pthread_attr_t: interop.StructType<_opaque_pthread_attr_t>;

export interface _opaque_pthread_cond_t {
	__sig: number;
	__opaque: interop.Reference<number>;
}
export var _opaque_pthread_cond_t: interop.StructType<_opaque_pthread_cond_t>;

export interface _opaque_pthread_condattr_t {
	__sig: number;
	__opaque: interop.Reference<number>;
}
export var _opaque_pthread_condattr_t: interop.StructType<_opaque_pthread_condattr_t>;

export interface _opaque_pthread_mutex_t {
	__sig: number;
	__opaque: interop.Reference<number>;
}
export var _opaque_pthread_mutex_t: interop.StructType<_opaque_pthread_mutex_t>;

export interface _opaque_pthread_mutexattr_t {
	__sig: number;
	__opaque: interop.Reference<number>;
}
export var _opaque_pthread_mutexattr_t: interop.StructType<_opaque_pthread_mutexattr_t>;

export interface _opaque_pthread_once_t {
	__sig: number;
	__opaque: interop.Reference<number>;
}
export var _opaque_pthread_once_t: interop.StructType<_opaque_pthread_once_t>;

export interface _opaque_pthread_rwlock_t {
	__sig: number;
	__opaque: interop.Reference<number>;
}
export var _opaque_pthread_rwlock_t: interop.StructType<_opaque_pthread_rwlock_t>;

export interface _opaque_pthread_rwlockattr_t {
	__sig: number;
	__opaque: interop.Reference<number>;
}
export var _opaque_pthread_rwlockattr_t: interop.StructType<_opaque_pthread_rwlockattr_t>;

export interface _opaque_pthread_t {
	__sig: number;
	__cleanup_stack: interop.Pointer | interop.Reference<__darwin_pthread_handler_rec> | null;
	__opaque: interop.Reference<number>;
}
export var _opaque_pthread_t: interop.StructType<_opaque_pthread_t>;

export function alloca(__size: number): interop.Pointer | interop.Reference<any> | null;

export function asctime(p1: interop.Pointer | interop.Reference<tm> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function asctime_r(p1: interop.Pointer | interop.Reference<tm> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function bcmp(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __n: number): number;

export function bcopy(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __n: number): void;

export function bzero(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __n: number): void;

export function catclose(p1: interop.Pointer | interop.Reference<__nl_cat_d> | ArrayBufferLike | ArrayBufferView | null): number;

export function catgets(p1: interop.Pointer | interop.Reference<__nl_cat_d> | ArrayBufferLike | ArrayBufferView | null, p2: number, p3: number, p4: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function catopen(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: number): interop.Pointer | interop.Reference<__nl_cat_d> | null;

export function clearerr(p1: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null): void;

export function clock(): number;

/**
 * @since 10.0
 */
export function clock_getres(__clock_id: clockid_t, __res: interop.Pointer | interop.Reference<timespec> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 10.0
 */
export function clock_gettime(__clock_id: clockid_t, __tp: interop.Pointer | interop.Reference<timespec> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 10.0
 */
export function clock_gettime_nsec_np(__clock_id: clockid_t): number;

export const enum clockid_t {

	_CLOCK_REALTIME = 0,

	_CLOCK_MONOTONIC = 6,

	_CLOCK_MONOTONIC_RAW = 4,

	_CLOCK_MONOTONIC_RAW_APPROX = 5,

	_CLOCK_UPTIME_RAW = 8,

	_CLOCK_UPTIME_RAW_APPROX = 9,

	_CLOCK_PROCESS_CPUTIME_ID = 12,

	_CLOCK_THREAD_CPUTIME_ID = 16
}

export function ctermid(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function ctermid_r(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function ctime(p1: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function ctime_r(p1: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export var daylight: number;

export function difftime(p1: number, p2: number): number;

export function duplocale(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function fclose(p1: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null): number;

export interface fd_set {
	fds_bits: interop.Reference<number>;
}
export var fd_set: interop.StructType<fd_set>;

export function fdopen(p1: number, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<FILE> | null;

export function feof(p1: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null): number;

export function ferror(p1: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null): number;

export function fflush(p1: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null): number;

export function ffs(p1: number): number;

/**
 * @since 2.0
 */
export function ffsl(p1: number): number;

/**
 * @since 7.0
 */
export function ffsll(p1: number): number;

export function fgetc(p1: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null): number;

export function fgetln(p1: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null, __len: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function fgetpos(p1: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function fgets(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __size: number, p3: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function fileno(p1: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null): number;

export function flockfile(p1: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 */
export function fls(p1: number): number;

/**
 * @since 2.0
 */
export function flsl(p1: number): number;

/**
 * @since 7.0
 */
export function flsll(p1: number): number;

/**
 * @since 11.0
 */
export function fmemopen(__buf: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __size: number, __mode: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<FILE> | null;

export function fmtcheck(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function fopen(__filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __mode: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<FILE> | null;

export function fpurge(p1: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null): number;

export function fputc(p1: number, p2: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null): number;

export function fputs(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null): number;

export function fread(__ptr: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __size: number, __nitems: number, __stream: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null): number;

export function freelocale(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function freopen(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<FILE> | null;

export function fseek(p1: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null, p2: number, p3: number): number;

export function fseeko(__stream: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null, __offset: number, __whence: number): number;

export function fsetpos(p1: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function ftell(p1: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null): number;

export function ftello(__stream: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null): number;

export function ftrylockfile(p1: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null): number;

export function funlockfile(p1: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null): void;

export function funopen(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number) => number> | null, p3: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number) => number> | null, p4: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: number, p3: number) => number> | null, p5: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => number> | null): interop.Pointer | interop.Reference<FILE> | null;

export function fwrite(__ptr: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __size: number, __nitems: number, __stream: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null): number;

export function getc(p1: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null): number;

export function getc_unlocked(p1: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null): number;

export function getchar(): number;

export function getchar_unlocked(): number;

export function getdate(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<tm> | null;

export var getdate_err: number;

/**
 * @since 4.3
 */
export function getdelim(__linep: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, __linecapp: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, __delimiter: number, __stream: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 4.3
 */
export function getline(__linep: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, __linecapp: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, __stream: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null): number;

export function gets(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function getw(p1: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null): number;

export function gmtime(p1: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<tm> | null;

export function gmtime_r(p1: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<tm> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<tm> | null;

export function index(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: number): interop.Pointer | interop.Reference<any> | null;

export interface lconv {
	decimal_point: interop.Pointer | interop.Reference<any> | null;
	thousands_sep: interop.Pointer | interop.Reference<any> | null;
	grouping: interop.Pointer | interop.Reference<any> | null;
	int_curr_symbol: interop.Pointer | interop.Reference<any> | null;
	currency_symbol: interop.Pointer | interop.Reference<any> | null;
	mon_decimal_point: interop.Pointer | interop.Reference<any> | null;
	mon_thousands_sep: interop.Pointer | interop.Reference<any> | null;
	mon_grouping: interop.Pointer | interop.Reference<any> | null;
	positive_sign: interop.Pointer | interop.Reference<any> | null;
	negative_sign: interop.Pointer | interop.Reference<any> | null;
	int_frac_digits: number;
	frac_digits: number;
	p_cs_precedes: number;
	p_sep_by_space: number;
	n_cs_precedes: number;
	n_sep_by_space: number;
	p_sign_posn: number;
	n_sign_posn: number;
	int_p_cs_precedes: number;
	int_n_cs_precedes: number;
	int_p_sep_by_space: number;
	int_n_sep_by_space: number;
	int_p_sign_posn: number;
	int_n_sign_posn: number;
}
export var lconv: interop.StructType<lconv>;

export function localeconv(): interop.Pointer | interop.Reference<lconv> | null;

export function localtime(p1: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<tm> | null;

export function localtime_r(p1: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<tm> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<tm> | null;

export function memccpy(__dst: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __src: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __c: number, __n: number): interop.Pointer | interop.Reference<any> | null;

export function memchr(__s: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __c: number, __n: number): interop.Pointer | interop.Reference<any> | null;

export function memcmp(__s1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __s2: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __n: number): number;

export function memcpy(__dst: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __src: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __n: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 4.3
 */
export function memmem(__big: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __big_len: number, __little: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __little_len: number): interop.Pointer | interop.Reference<any> | null;

export function memmove(__dst: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __src: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __len: number): interop.Pointer | interop.Reference<any> | null;

export function memset(__b: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __c: number, __len: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 3.0
 */
export function memset_pattern16(__b: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __pattern16: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __len: number): void;

/**
 * @since 3.0
 */
export function memset_pattern4(__b: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __pattern4: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __len: number): void;

/**
 * @since 3.0
 */
export function memset_pattern8(__b: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __pattern8: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __len: number): void;

/**
 * @since 7.0
 */
export function memset_s(__s: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __smax: number, __c: number, __n: number): number;

export function mktime(p1: interop.Pointer | interop.Reference<tm> | ArrayBufferLike | ArrayBufferView | null): number;

export function nanosleep(__rqtp: interop.Pointer | interop.Reference<timespec> | ArrayBufferLike | ArrayBufferView | null, __rmtp: interop.Pointer | interop.Reference<timespec> | ArrayBufferLike | ArrayBufferView | null): number;

export function newlocale(p1: number, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 11.0
 */
export function open_memstream(__bufp: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, __sizep: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<FILE> | null;

export function pclose(p1: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null): number;

export function perror(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function popen(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<FILE> | null;

export function posix2time(p1: number): number;

export function putc(p1: number, p2: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null): number;

export function putc_unlocked(p1: number, p2: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null): number;

export function putchar(p1: number): number;

export function putchar_unlocked(p1: number): number;

export function puts(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function putw(p1: number, p2: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null): number;

export function remove(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function rename(__old: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __new: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 8.0
 */
export function renameat(p1: number, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: number, p4: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 10.0
 */
export function renameatx_np(p1: number, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: number, p4: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p5: number): number;

/**
 * @since 10.0
 */
export function renamex_np(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: number): number;

export function rewind(p1: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null): void;

export function rindex(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: number): interop.Pointer | interop.Reference<any> | null;

export function setbuf(p1: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function setbuffer(p1: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __size: number): void;

export function setlinebuf(p1: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null): number;

export function setlocale(p1: number, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function setvbuf(p1: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: number, __size: number): number;

export function stpcpy(__dst: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __src: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 4.3
 */
export function stpncpy(__dst: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __src: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __n: number): interop.Pointer | interop.Reference<any> | null;

export function strcasecmp(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function strcasecmp_l(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function strcasestr(__big: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __little: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function strcasestr_l(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function strcat(__s1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __s2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function strchr(__s: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __c: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 18.4
 */
export function strchrnul(__s: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __c: number): interop.Pointer | interop.Reference<any> | null;

export function strcmp(__s1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __s2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function strcoll(__s1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __s2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function strcoll_l(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function strcpy(__dst: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __src: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function strcspn(__s: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __charset: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function strdup(__s1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function strerror(__errnum: number): interop.Pointer | interop.Reference<any> | null;

export function strerror_r(__errnum: number, __strerrbuf: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __buflen: number): number;

export function strftime(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __maxsize: number, p3: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p4: interop.Pointer | interop.Reference<tm> | ArrayBufferLike | ArrayBufferView | null): number;

export function strftime_l(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __n: number, p3: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p4: interop.Pointer | interop.Reference<tm> | ArrayBufferLike | ArrayBufferView | null, p5: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function strlcat(__dst: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __source: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __size: number): number;

export function strlcpy(__dst: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __source: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __size: number): number;

export function strlen(__s: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function strmode(__mode: number, __bp: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function strncasecmp(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: number): number;

export function strncasecmp_l(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: number, p4: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function strncat(__s1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __s2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __n: number): interop.Pointer | interop.Reference<any> | null;

export function strncmp(__s1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __s2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __n: number): number;

export function strncpy(__dst: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __src: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __n: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 4.3
 */
export function strndup(__s1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __n: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 4.3
 */
export function strnlen(__s1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __n: number): number;

export function strnstr(__big: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __little: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __len: number): interop.Pointer | interop.Reference<any> | null;

export function strpbrk(__s: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __charset: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function strptime(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: interop.Pointer | interop.Reference<tm> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function strptime_l(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: interop.Pointer | interop.Reference<tm> | ArrayBufferLike | ArrayBufferView | null, p4: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function strrchr(__s: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __c: number): interop.Pointer | interop.Reference<any> | null;

export function strsep(__stringp: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, __delim: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function strsignal(__sig: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 14.0
 */
export function strsignal_r(__sig: number, __strsignalbuf: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __buflen: number): number;

export function strspn(__s: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __charset: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function strstr(__big: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __little: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function strtok(__str: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __sep: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function strtok_r(__str: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __sep: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __lasts: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function strxfrm(__s1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __s2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __n: number): number;

export function strxfrm_l(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __n: number, p4: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function swab(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __len: number): void;

export var sys_errlist: interop.Reference<interop.Pointer | interop.Reference<any> | null>;

export var sys_nerr: number;

export function tempnam(__dir: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __prefix: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function time(p1: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function time2posix(p1: number): number;

export function timegm(p1: interop.Pointer | interop.Reference<tm> | ArrayBufferLike | ArrayBufferView | null): number;

export function timelocal(p1: interop.Pointer | interop.Reference<tm> | ArrayBufferLike | ArrayBufferView | null): number;

export interface timespec {
	tv_sec: number;
	tv_nsec: number;
}
export var timespec: interop.StructType<timespec>;

/**
 * @since 13.0
 */
export function timespec_get(ts: interop.Pointer | interop.Reference<timespec> | ArrayBufferLike | ArrayBufferView | null, base: number): number;

export interface timeval {
	tv_sec: number;
	tv_usec: number;
}
export var timeval: interop.StructType<timeval>;

export var timezone: number;

/**
 * @since 10.1
 */
export function timingsafe_bcmp(__b1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __b2: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, __len: number): number;

export interface tm {
	tm_sec: number;
	tm_min: number;
	tm_hour: number;
	tm_mday: number;
	tm_mon: number;
	tm_year: number;
	tm_wday: number;
	tm_yday: number;
	tm_isdst: number;
	tm_gmtoff: number;
	tm_zone: interop.Pointer | interop.Reference<any> | null;
}
export var tm: interop.StructType<tm>;

export function tmpfile(): interop.Pointer | interop.Reference<FILE> | null;

export function tmpnam(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export var tzname: interop.Reference<interop.Pointer | interop.Reference<any> | null>;

export function tzset(): void;

export function tzsetwall(): void;

export function ungetc(p1: number, p2: interop.Pointer | interop.Reference<FILE> | ArrayBufferLike | ArrayBufferView | null): number;

export function uselocale(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/_DarwinFoundation2": typeof import("ns:native/ios/_DarwinFoundation2");
	}
}

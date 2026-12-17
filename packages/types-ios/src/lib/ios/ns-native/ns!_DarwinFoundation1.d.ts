declare module "ns:native/ios/_DarwinFoundation1" {
import type * as interop from "ns:interop";

export var _FE_DFL_DISABLE_SSE_DENORMS_ENV: fenv_t;

export var _FE_DFL_ENV: fenv_t;

export function ___mb_cur_max(): number;

export function ___mb_cur_max_l(p1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function __assert_rtn(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: number, p4: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 */
export function __cospi(p1: number): number;

/**
 * @since 7.0
 */
export function __cospif(p1: number): number;

export interface __double2 {
	__sinval: number;
	__cosval: number;
}
export var __double2: interop.StructType<__double2>;

export function __error(): interop.Pointer | interop.Reference<number> | null;

/**
 * @since 7.0
 */
export function __exp10(p1: number): number;

/**
 * @since 7.0
 */
export function __exp10f(p1: number): number;

export interface __float2 {
	__sinval: number;
	__cosval: number;
}
export var __float2: interop.StructType<__float2>;

export function __fpclassifyd(p1: number): number;

export function __fpclassifyf(p1: number): number;

export function __fpclassifyl(p1: number): number;

export function __inline_isfinited(p1: number): number;

export function __inline_isfinitef(p1: number): number;

export function __inline_isfinitel(p1: number): number;

export function __inline_isinfd(p1: number): number;

export function __inline_isinff(p1: number): number;

export function __inline_isinfl(p1: number): number;

export function __inline_isnand(p1: number): number;

export function __inline_isnanf(p1: number): number;

export function __inline_isnanl(p1: number): number;

export function __inline_isnormald(p1: number): number;

export function __inline_isnormalf(p1: number): number;

export function __inline_isnormall(p1: number): number;

export function __inline_signbitd(p1: number): number;

export function __inline_signbitf(p1: number): number;

export function __inline_signbitl(p1: number): number;

export function __math_errhandling(): number;

export function __sincos(__x: number, __sinp: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, __cosp: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

export function __sincos_stret(p1: number): __double2;

export function __sincosf(__x: number, __sinp: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, __cosp: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

export function __sincosf_stret(p1: number): __float2;

export function __sincospi(__x: number, __sinp: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, __cosp: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

export function __sincospi_stret(p1: number): __double2;

export function __sincospif(__x: number, __sinp: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, __cosp: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

export function __sincospif_stret(p1: number): __float2;

/**
 * @since 7.0
 */
export function __sinpi(p1: number): number;

/**
 * @since 7.0
 */
export function __sinpif(p1: number): number;

/**
 * @since 7.0
 */
export function __tanpi(p1: number): number;

/**
 * @since 7.0
 */
export function __tanpif(p1: number): number;

export function _longjmp(p1: interop.Reference<number>, p2: number): void;

export function _setjmp(p1: interop.Reference<number>): number;

export function acos(p1: number): number;

export function acosf(p1: number): number;

export function acosh(p1: number): number;

export function acoshf(p1: number): number;

export function acoshl(p1: number): number;

export function acosl(p1: number): number;

export function asin(p1: number): number;

export function asinf(p1: number): number;

export function asinh(p1: number): number;

export function asinhf(p1: number): number;

export function asinhl(p1: number): number;

export function asinl(p1: number): number;

export function atan(p1: number): number;

export function atan2(p1: number, p2: number): number;

export function atan2f(p1: number, p2: number): number;

export function atan2l(p1: number, p2: number): number;

export function atanf(p1: number): number;

export function atanh(p1: number): number;

export function atanhf(p1: number): number;

export function atanhl(p1: number): number;

export function atanl(p1: number): number;

export function cbrt(p1: number): number;

export function cbrtf(p1: number): number;

export function cbrtl(p1: number): number;

export function ceil(p1: number): number;

export function ceilf(p1: number): number;

export function ceill(p1: number): number;

export function copysign(p1: number, p2: number): number;

export function copysignf(p1: number, p2: number): number;

export function copysignl(p1: number, p2: number): number;

export function cos(p1: number): number;

export function cosf(p1: number): number;

export function cosh(p1: number): number;

export function coshf(p1: number): number;

export function coshl(p1: number): number;

export function cosl(p1: number): number;

export function erf(p1: number): number;

export function erfc(p1: number): number;

export function erfcf(p1: number): number;

export function erfcl(p1: number): number;

export function erff(p1: number): number;

export function erfl(p1: number): number;

export interface exception {
	type: number;
	name: interop.Pointer | interop.Reference<any> | null;
	arg1: number;
	arg2: number;
	retval: number;
}
export var exception: interop.StructType<exception>;

export function exp(p1: number): number;

export function exp2(p1: number): number;

export function exp2f(p1: number): number;

export function exp2l(p1: number): number;

export function expf(p1: number): number;

export function expl(p1: number): number;

export function expm1(p1: number): number;

export function expm1f(p1: number): number;

export function expm1l(p1: number): number;

export function fabs(p1: number): number;

export function fabsf(p1: number): number;

export function fabsl(p1: number): number;

export function fdim(p1: number, p2: number): number;

export function fdimf(p1: number, p2: number): number;

export function fdiml(p1: number, p2: number): number;

export function feclearexcept(p1: number): number;

export function fegetenv(p1: interop.Pointer | interop.Reference<fenv_t> | ArrayBufferLike | ArrayBufferView | null): number;

export function fegetexceptflag(p1: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, p2: number): number;

export function fegetround(): number;

export function feholdexcept(p1: interop.Pointer | interop.Reference<fenv_t> | ArrayBufferLike | ArrayBufferView | null): number;

export interface fenv_t {
	__control: number;
	__status: number;
	__mxcsr: number;
	__reserved: interop.Reference<number>;
}
export var fenv_t: interop.StructType<fenv_t>;

export function feraiseexcept(p1: number): number;

export function fesetenv(p1: interop.Pointer | interop.Reference<fenv_t> | ArrayBufferLike | ArrayBufferView | null): number;

export function fesetexceptflag(p1: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, p2: number): number;

export function fesetround(p1: number): number;

export function fetestexcept(p1: number): number;

export function feupdateenv(p1: interop.Pointer | interop.Reference<fenv_t> | ArrayBufferLike | ArrayBufferView | null): number;

export function floor(p1: number): number;

export function floorf(p1: number): number;

export function floorl(p1: number): number;

export function fma(p1: number, p2: number, p3: number): number;

export function fmaf(p1: number, p2: number, p3: number): number;

export function fmal(p1: number, p2: number, p3: number): number;

export function fmax(p1: number, p2: number): number;

export function fmaxf(p1: number, p2: number): number;

export function fmaxl(p1: number, p2: number): number;

export function fmin(p1: number, p2: number): number;

export function fminf(p1: number, p2: number): number;

export function fminl(p1: number, p2: number): number;

export function fmod(p1: number, p2: number): number;

export function fmodf(p1: number, p2: number): number;

export function fmodl(p1: number, p2: number): number;

export function frexp(p1: number, p2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function frexpf(p1: number, p2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function frexpl(p1: number, p2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function hypot(p1: number, p2: number): number;

export function hypotf(p1: number, p2: number): number;

export function hypotl(p1: number, p2: number): number;

export function ilogb(p1: number): number;

export function ilogbf(p1: number): number;

export function ilogbl(p1: number): number;

/**
 * @since 3.2
 */
export function j0(p1: number): number;

/**
 * @since 3.2
 */
export function j1(p1: number): number;

/**
 * @since 3.2
 */
export function jn(p1: number, p2: number): number;

export function ldexp(p1: number, p2: number): number;

export function ldexpf(p1: number, p2: number): number;

export function ldexpl(p1: number, p2: number): number;

export function lgamma(p1: number): number;

export function lgammaf(p1: number): number;

export function lgammal(p1: number): number;

export function llrint(p1: number): number;

export function llrintf(p1: number): number;

export function llrintl(p1: number): number;

export function llround(p1: number): number;

export function llroundf(p1: number): number;

export function llroundl(p1: number): number;

export function log(p1: number): number;

export function log10(p1: number): number;

export function log10f(p1: number): number;

export function log10l(p1: number): number;

export function log1p(p1: number): number;

export function log1pf(p1: number): number;

export function log1pl(p1: number): number;

export function log2(p1: number): number;

export function log2f(p1: number): number;

export function log2l(p1: number): number;

export function logb(p1: number): number;

export function logbf(p1: number): number;

export function logbl(p1: number): number;

export function logf(p1: number): number;

export function logl(p1: number): number;

export function longjmp(p1: interop.Reference<number>, p2: number): void;

export function longjmperror(): void;

export function lrint(p1: number): number;

export function lrintf(p1: number): number;

export function lrintl(p1: number): number;

export function lround(p1: number): number;

export function lroundf(p1: number): number;

export function lroundl(p1: number): number;

export function modf(p1: number, p2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function modff(p1: number, p2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function modfl(p1: number, p2: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function nan(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function nanf(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function nanl(p1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function nearbyint(p1: number): number;

export function nearbyintf(p1: number): number;

export function nearbyintl(p1: number): number;

export function nextafter(p1: number, p2: number): number;

export function nextafterf(p1: number, p2: number): number;

export function nextafterl(p1: number, p2: number): number;

export function nexttoward(p1: number, p2: number): number;

export function nexttowardf(p1: number, p2: number): number;

export function nexttowardl(p1: number, p2: number): number;

export function pow(p1: number, p2: number): number;

export function powf(p1: number, p2: number): number;

export function powl(p1: number, p2: number): number;

/**
 * @since 8.0
 */
export function qos_class_main(): qos_class_t;

/**
 * @since 8.0
 */
export function qos_class_self(): qos_class_t;

export const enum qos_class_t {

	QOS_CLASS_USER_INTERACTIVE = 33,

	QOS_CLASS_USER_INITIATED = 25,

	QOS_CLASS_DEFAULT = 21,

	QOS_CLASS_UTILITY = 17,

	QOS_CLASS_BACKGROUND = 9,

	QOS_CLASS_UNSPECIFIED = 0
}

export function remainder(p1: number, p2: number): number;

export function remainderf(p1: number, p2: number): number;

export function remainderl(p1: number, p2: number): number;

export function remquo(p1: number, p2: number, p3: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function remquof(p1: number, p2: number, p3: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function remquol(p1: number, p2: number, p3: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function rint(p1: number): number;

export function rintf(p1: number): number;

export function rintl(p1: number): number;

export function round(p1: number): number;

export function roundf(p1: number): number;

export function roundl(p1: number): number;

export function scalb(p1: number, p2: number): number;

export function scalbln(p1: number, p2: number): number;

export function scalblnf(p1: number, p2: number): number;

export function scalblnl(p1: number, p2: number): number;

export function scalbn(p1: number, p2: number): number;

export function scalbnf(p1: number, p2: number): number;

export function scalbnl(p1: number, p2: number): number;

export function setjmp(p1: interop.Reference<number>): number;

export function siglongjmp(p1: interop.Reference<number>, p2: number): void;

export var signgam: number;

export function sigsetjmp(p1: interop.Reference<number>, p2: number): number;

export function sin(p1: number): number;

export function sinf(p1: number): number;

export function sinh(p1: number): number;

export function sinhf(p1: number): number;

export function sinhl(p1: number): number;

export function sinl(p1: number): number;

export function sqrt(p1: number): number;

export function sqrtf(p1: number): number;

export function sqrtl(p1: number): number;

export function tan(p1: number): number;

export function tanf(p1: number): number;

export function tanh(p1: number): number;

export function tanhf(p1: number): number;

export function tanhl(p1: number): number;

export function tanl(p1: number): number;

export function tgamma(p1: number): number;

export function tgammaf(p1: number): number;

export function tgammal(p1: number): number;

export function trunc(p1: number): number;

export function truncf(p1: number): number;

export function truncl(p1: number): number;

/**
 * @since 3.2
 */
export function y0(p1: number): number;

/**
 * @since 3.2
 */
export function y1(p1: number): number;

/**
 * @since 3.2
 */
export function yn(p1: number, p2: number): number;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/_DarwinFoundation1": typeof import("ns:native/ios/_DarwinFoundation1");
	}
}

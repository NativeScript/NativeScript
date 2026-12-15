/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_DarwinFoundation1.d.ts" />
declare module "ns:native/ios/OpenGLES" {
import type * as interop from "ns:interop";
import { NSDictionary } from "ns:native/ios/Foundation";
import { NSObject } from "ns:native/ios/ObjectiveC";
export * from "ns:native/ios/_DarwinFoundation1";

/**
 * @since 2.0
 * @deprecated 12.0
 */
export class EAGLContext extends NSObject {

	static currentContext(): EAGLContext | null;

	static setCurrentContext(context: EAGLContext | null): boolean;

	readonly API: EAGLRenderingAPI;

	/**
	 * @since 6.0
	 */
	debugLabel: string | null;

	/**
	 * @since 7.1
	 */
	multiThreaded: boolean;

	readonly sharegroup: EAGLSharegroup;

	constructor(o: { API: EAGLRenderingAPI; });

	constructor(o: { API: EAGLRenderingAPI; sharegroup: EAGLSharegroup; });

	constructor(args: interop.Args<{}, EAGLContext.Initializers>);

	initWithAPI(api: EAGLRenderingAPI): this;

	initWithAPISharegroup(api: EAGLRenderingAPI, sharegroup: EAGLSharegroup): this;

	presentRenderbuffer(target: number): boolean;

	presentRenderbufferAfterMinimumDuration(target: number, duration: number): boolean;

	presentRenderbufferAtTime(target: number, presentationTime: number): boolean;

	renderbufferStorageFromDrawable(target: number, drawable: EAGLDrawable | null): boolean;
}

export namespace EAGLContext {
	/** The initializer token objects EAGLContext answers to, for [interop.initializer.args]. */
	type Initializers = { API: EAGLRenderingAPI; } | { API: EAGLRenderingAPI; sharegroup: EAGLSharegroup; };
}

/**
 * @since 2.0
 * @deprecated 12.0
 */
export interface EAGLDrawable {

	drawableProperties: NSDictionary<string, any> | null;
}
export var EAGLDrawable: {

	prototype: EAGLDrawable;
};

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function EAGLGetVersion(major: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, minor: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): void;

export const enum EAGLRenderingAPI {

	kEAGLRenderingAPIOpenGLES1 = 1,

	kEAGLRenderingAPIOpenGLES2 = 2,

	kEAGLRenderingAPIOpenGLES3 = 3
}

/**
 * @since 2.0
 * @deprecated 12.0
 */
export class EAGLSharegroup extends NSObject {

	/**
	 * @since 6.0
	 */
	debugLabel: string | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, EAGLSharegroup.Initializers>);
}

export namespace EAGLSharegroup {
	/** The initializer token objects EAGLSharegroup answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glActiveShaderProgramEXT(pipeline: number, program: number): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glActiveShaderProgramEXTFunction(pipeline: number, program: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glActiveTexture(texture: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glActiveTextureFunction(texture: number): void;

export function glActiveTextureFunction2(texture: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glAlphaFunc(func: number, ref: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glAlphaFuncx(func: number, ref: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glAttachShader(program: number, shader: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glAttachShaderFunction(program: number, shader: number): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glBeginQuery(target: number, id: number): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glBeginQueryEXT(target: number, id: number): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glBeginTransformFeedback(primitiveMode: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glBindAttribLocation(program: number, index: number, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glBindAttribLocationFunction(program: number, index: number, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glBindBuffer(target: number, buffer: number): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glBindBufferBase(target: number, index: number, buffer: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glBindBufferFunction(target: number, buffer: number): void;

export function glBindBufferFunction2(target: number, buffer: number): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glBindBufferRange(target: number, index: number, buffer: number, offset: number, size: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glBindFramebuffer(target: number, framebuffer: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glBindFramebufferFunction(target: number, framebuffer: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glBindFramebufferOES(target: number, framebuffer: number): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glBindProgramPipelineEXT(pipeline: number): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glBindProgramPipelineEXTFunction(pipeline: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glBindRenderbuffer(target: number, renderbuffer: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glBindRenderbufferFunction(target: number, renderbuffer: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glBindRenderbufferOES(target: number, renderbuffer: number): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glBindSampler(unit: number, sampler: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glBindTexture(target: number, texture: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glBindTextureFunction(target: number, texture: number): void;

export function glBindTextureFunction2(target: number, texture: number): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glBindTransformFeedback(target: number, id: number): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glBindVertexArray(array: number): void;

/**
 * @since 4.0
 * @deprecated 12.0
 */
export function glBindVertexArrayOES(array: number): void;

/**
 * @since 4.0
 * @deprecated 12.0
 */
export function glBindVertexArrayOESFunction(array: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glBlendColor(red: number, green: number, blue: number, alpha: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glBlendColorFunction(red: number, green: number, blue: number, alpha: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glBlendEquation(mode: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glBlendEquationFunction(mode: number): void;

export function glBlendEquationOES(mode: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glBlendEquationSeparate(modeRGB: number, modeAlpha: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glBlendEquationSeparateFunction(modeRGB: number, modeAlpha: number): void;

/**
 * @since 3.1
 * @deprecated 12.0
 */
export function glBlendEquationSeparateOES(modeRGB: number, modeAlpha: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glBlendFunc(sfactor: number, dfactor: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glBlendFuncFunction(sfactor: number, dfactor: number): void;

export function glBlendFuncFunction2(sfactor: number, dfactor: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glBlendFuncSeparate(srcRGB: number, dstRGB: number, srcAlpha: number, dstAlpha: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glBlendFuncSeparateFunction(srcRGB: number, dstRGB: number, srcAlpha: number, dstAlpha: number): void;

/**
 * @since 3.1
 * @deprecated 12.0
 */
export function glBlendFuncSeparateOES(srcRGB: number, dstRGB: number, srcAlpha: number, dstAlpha: number): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glBlitFramebuffer(srcX0: number, srcY0: number, srcX1: number, srcY1: number, dstX0: number, dstY0: number, dstX1: number, dstY1: number, mask: number, filter: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glBufferData(target: number, size: number, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, usage: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glBufferDataFunction(target: number, size: number, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, usage: number): void;

export function glBufferDataFunction2(target: number, size: number, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, usage: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glBufferSubData(target: number, offset: number, size: number, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glBufferSubDataFunction(target: number, offset: number, size: number, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function glBufferSubDataFunction2(target: number, offset: number, size: number, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glCheckFramebufferStatus(target: number): number;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glCheckFramebufferStatusFunction(target: number): number;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glCheckFramebufferStatusOES(target: number): number;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glClear(mask: number): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glClearBufferfi(buffer: number, drawbuffer: number, depth: number, stencil: number): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glClearBufferfv(buffer: number, drawbuffer: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glClearBufferiv(buffer: number, drawbuffer: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glClearBufferuiv(buffer: number, drawbuffer: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glClearColor(red: number, green: number, blue: number, alpha: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glClearColorFunction(red: number, green: number, blue: number, alpha: number): void;

export function glClearColorFunction2(red: number, green: number, blue: number, alpha: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glClearColorx(red: number, green: number, blue: number, alpha: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glClearDepthf(depth: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glClearDepthfFunction(depth: number): void;

export function glClearDepthfFunction2(depth: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glClearDepthx(depth: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glClearFunction(mask: number): void;

export function glClearFunction2(mask: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glClearStencil(s: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glClearStencilFunction(s: number): void;

export function glClearStencilFunction2(s: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glClientActiveTexture(texture: number): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glClientWaitSync(sync: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, flags: number, timeout: number): number;

/**
 * @since 6.0
 * @deprecated 12.0
 */
export function glClientWaitSyncAPPLE(sync: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, flags: number, timeout: number): number;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glClipPlanef(plane: number, equation: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glClipPlanex(plane: number, equation: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glColor4f(red: number, green: number, blue: number, alpha: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glColor4ub(red: number, green: number, blue: number, alpha: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glColor4x(red: number, green: number, blue: number, alpha: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glColorMask(red: number, green: number, blue: number, alpha: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glColorMaskFunction(red: number, green: number, blue: number, alpha: number): void;

export function glColorMaskFunction2(red: number, green: number, blue: number, alpha: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glColorPointer(size: number, type: number, stride: number, pointer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glCompileShader(shader: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glCompileShaderFunction(shader: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glCompressedTexImage2D(target: number, level: number, internalformat: number, width: number, height: number, border: number, imageSize: number, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glCompressedTexImage2DFunction(target: number, level: number, internalformat: number, width: number, height: number, border: number, imageSize: number, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function glCompressedTexImage2DFunction2(target: number, level: number, internalformat: number, width: number, height: number, border: number, imageSize: number, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glCompressedTexImage3D(target: number, level: number, internalformat: number, width: number, height: number, depth: number, border: number, imageSize: number, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glCompressedTexSubImage2D(target: number, level: number, xoffset: number, yoffset: number, width: number, height: number, format: number, imageSize: number, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glCompressedTexSubImage2DFunction(target: number, level: number, xoffset: number, yoffset: number, width: number, height: number, format: number, imageSize: number, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function glCompressedTexSubImage2DFunction2(target: number, level: number, xoffset: number, yoffset: number, width: number, height: number, format: number, imageSize: number, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glCompressedTexSubImage3D(target: number, level: number, xoffset: number, yoffset: number, zoffset: number, width: number, height: number, depth: number, format: number, imageSize: number, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glCopyBufferSubData(readTarget: number, writeTarget: number, readOffset: number, writeOffset: number, size: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glCopyTexImage2D(target: number, level: number, internalformat: number, x: number, y: number, width: number, height: number, border: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glCopyTexImage2DFunction(target: number, level: number, internalformat: number, x: number, y: number, width: number, height: number, border: number): void;

export function glCopyTexImage2DFunction2(target: number, level: number, internalformat: number, x: number, y: number, width: number, height: number, border: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glCopyTexSubImage2D(target: number, level: number, xoffset: number, yoffset: number, x: number, y: number, width: number, height: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glCopyTexSubImage2DFunction(target: number, level: number, xoffset: number, yoffset: number, x: number, y: number, width: number, height: number): void;

export function glCopyTexSubImage2DFunction2(target: number, level: number, xoffset: number, yoffset: number, x: number, y: number, width: number, height: number): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glCopyTexSubImage3D(target: number, level: number, xoffset: number, yoffset: number, zoffset: number, x: number, y: number, width: number, height: number): void;

/**
 * @since 6.0
 * @deprecated 12.0
 */
export function glCopyTextureLevelsAPPLE(destinationTexture: number, sourceTexture: number, sourceBaseLevel: number, sourceLevelCount: number): void;

/**
 * @since 6.0
 * @deprecated 12.0
 */
export function glCopyTextureLevelsAPPLEFunction(destinationTexture: number, sourceTexture: number, sourceBaseLevel: number, sourceLevelCount: number): void;

/**
 * @since 6.0
 * @deprecated 12.0
 */
export function glCopyTextureLevelsAPPLEFunction2(destinationTexture: number, sourceTexture: number, sourceBaseLevel: number, sourceLevelCount: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glCreateProgram(): number;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glCreateProgramFunction(): number;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glCreateShader(type: number): number;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glCreateShaderFunction(type: number): number;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glCreateShaderProgramvEXT(type: number, count: number, strings: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glCreateShaderProgramvEXTFunction(type: number, count: number, strings: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glCullFace(mode: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glCullFaceFunction(mode: number): void;

export function glCullFaceFunction2(mode: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glCurrentPaletteMatrixOES(matrixpaletteindex: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glDeleteBuffers(n: number, buffers: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glDeleteBuffersFunction(n: number, buffers: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

export function glDeleteBuffersFunction2(n: number, buffers: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glDeleteFramebuffers(n: number, framebuffers: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glDeleteFramebuffersFunction(n: number, framebuffers: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glDeleteFramebuffersOES(n: number, framebuffers: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glDeleteProgram(program: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glDeleteProgramFunction(program: number): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glDeleteProgramPipelinesEXT(n: number, pipelines: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glDeleteProgramPipelinesEXTFunction(n: number, pipelines: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glDeleteQueries(n: number, ids: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glDeleteQueriesEXT(n: number, ids: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glDeleteRenderbuffers(n: number, renderbuffers: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glDeleteRenderbuffersFunction(n: number, renderbuffers: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glDeleteRenderbuffersOES(n: number, renderbuffers: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glDeleteSamplers(count: number, samplers: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glDeleteShader(shader: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glDeleteShaderFunction(shader: number): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glDeleteSync(sync: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 6.0
 * @deprecated 12.0
 */
export function glDeleteSyncAPPLE(sync: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glDeleteTextures(n: number, textures: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glDeleteTexturesFunction(n: number, textures: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

export function glDeleteTexturesFunction2(n: number, textures: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glDeleteTransformFeedbacks(n: number, ids: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glDeleteVertexArrays(n: number, arrays: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 4.0
 * @deprecated 12.0
 */
export function glDeleteVertexArraysOES(n: number, arrays: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 4.0
 * @deprecated 12.0
 */
export function glDeleteVertexArraysOESFunction(n: number, arrays: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glDepthFunc(func: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glDepthFuncFunction(func: number): void;

export function glDepthFuncFunction2(func: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glDepthMask(flag: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glDepthMaskFunction(flag: number): void;

export function glDepthMaskFunction2(flag: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glDepthRangef(zNear: number, zFar: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glDepthRangefFunction(zNear: number, zFar: number): void;

export function glDepthRangefFunction2(zNear: number, zFar: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glDepthRangex(zNear: number, zFar: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glDetachShader(program: number, shader: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glDetachShaderFunction(program: number, shader: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glDisable(cap: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glDisableClientState(array: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glDisableFunction(cap: number): void;

export function glDisableFunction2(cap: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glDisableVertexAttribArray(index: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glDisableVertexAttribArrayFunction(index: number): void;

/**
 * @since 4.0
 * @deprecated 12.0
 */
export function glDiscardFramebufferEXT(target: number, numAttachments: number, attachments: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 4.0
 * @deprecated 12.0
 */
export function glDiscardFramebufferEXTFunction(target: number, numAttachments: number, attachments: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glDrawArrays(mode: number, first: number, count: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glDrawArraysFunction(mode: number, first: number, count: number): void;

export function glDrawArraysFunction2(mode: number, first: number, count: number): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glDrawArraysInstanced(mode: number, first: number, count: number, instancecount: number): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glDrawArraysInstancedEXT(mode: number, first: number, count: number, instanceCount: number): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glDrawBuffers(n: number, bufs: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glDrawElements(mode: number, count: number, type: number, indices: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glDrawElementsFunction(mode: number, count: number, type: number, indices: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function glDrawElementsFunction2(mode: number, count: number, type: number, indices: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glDrawElementsInstanced(mode: number, count: number, type: number, indices: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, instancecount: number): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glDrawElementsInstancedEXT(mode: number, count: number, type: number, indices: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, instanceCount: number): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glDrawRangeElements(mode: number, start: number, end: number, count: number, type: number, indices: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glDrawTexfOES(x: number, y: number, z: number, width: number, height: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glDrawTexfvOES(coords: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glDrawTexiOES(x: number, y: number, z: number, width: number, height: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glDrawTexivOES(coords: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glDrawTexsOES(x: number, y: number, z: number, width: number, height: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glDrawTexsvOES(coords: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glDrawTexxOES(x: number, y: number, z: number, width: number, height: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glDrawTexxvOES(coords: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glEnable(cap: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glEnableClientState(array: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glEnableFunction(cap: number): void;

export function glEnableFunction2(cap: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glEnableVertexAttribArray(index: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glEnableVertexAttribArrayFunction(index: number): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glEndQuery(target: number): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glEndQueryEXT(target: number): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glEndTransformFeedback(): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glFenceSync(condition: number, flags: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 6.0
 * @deprecated 12.0
 */
export function glFenceSyncAPPLE(condition: number, flags: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glFinish(): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glFinishFunction(): void;

export function glFinishFunction2(): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glFlush(): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glFlushFunction(): void;

export function glFlushFunction2(): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glFlushMappedBufferRange(target: number, offset: number, length: number): void;

/**
 * @since 6.0
 * @deprecated 12.0
 */
export function glFlushMappedBufferRangeEXT(target: number, offset: number, length: number): void;

/**
 * @since 6.0
 * @deprecated 12.0
 */
export function glFlushMappedBufferRangeEXTFunction(target: number, offset: number, length: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glFogf(pname: number, param: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glFogfv(pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glFogx(pname: number, param: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glFogxv(pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glFramebufferRenderbuffer(target: number, attachment: number, renderbuffertarget: number, renderbuffer: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glFramebufferRenderbufferFunction(target: number, attachment: number, renderbuffertarget: number, renderbuffer: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glFramebufferRenderbufferOES(target: number, attachment: number, renderbuffertarget: number, renderbuffer: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glFramebufferTexture2D(target: number, attachment: number, textarget: number, texture: number, level: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glFramebufferTexture2DFunction(target: number, attachment: number, textarget: number, texture: number, level: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glFramebufferTexture2DOES(target: number, attachment: number, textarget: number, texture: number, level: number): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glFramebufferTextureLayer(target: number, attachment: number, texture: number, level: number, layer: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glFrontFace(mode: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glFrontFaceFunction(mode: number): void;

export function glFrontFaceFunction2(mode: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glFrustumf(left: number, right: number, bottom: number, top: number, zNear: number, zFar: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glFrustumx(left: number, right: number, bottom: number, top: number, zNear: number, zFar: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGenBuffers(n: number, buffers: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGenBuffersFunction(n: number, buffers: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

export function glGenBuffersFunction2(n: number, buffers: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGenFramebuffers(n: number, framebuffers: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGenFramebuffersFunction(n: number, framebuffers: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glGenFramebuffersOES(n: number, framebuffers: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glGenProgramPipelinesEXT(n: number, pipelines: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glGenProgramPipelinesEXTFunction(n: number, pipelines: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glGenQueries(n: number, ids: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glGenQueriesEXT(n: number, ids: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGenRenderbuffers(n: number, renderbuffers: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGenRenderbuffersFunction(n: number, renderbuffers: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glGenRenderbuffersOES(n: number, renderbuffers: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glGenSamplers(count: number, samplers: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGenTextures(n: number, textures: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGenTexturesFunction(n: number, textures: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

export function glGenTexturesFunction2(n: number, textures: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glGenTransformFeedbacks(n: number, ids: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glGenVertexArrays(n: number, arrays: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 4.0
 * @deprecated 12.0
 */
export function glGenVertexArraysOES(n: number, arrays: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 4.0
 * @deprecated 12.0
 */
export function glGenVertexArraysOESFunction(n: number, arrays: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGenerateMipmap(target: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGenerateMipmapFunction(target: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glGenerateMipmapOES(target: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetActiveAttrib(program: number, index: number, bufsize: number, length: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, size: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, type: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetActiveAttribFunction(program: number, index: number, bufsize: number, length: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, size: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, type: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetActiveUniform(program: number, index: number, bufsize: number, length: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, size: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, type: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glGetActiveUniformBlockName(program: number, uniformBlockIndex: number, bufSize: number, length: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, uniformBlockName: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glGetActiveUniformBlockiv(program: number, uniformBlockIndex: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetActiveUniformFunction(program: number, index: number, bufsize: number, length: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, size: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, type: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glGetActiveUniformsiv(program: number, uniformCount: number, uniformIndices: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetAttachedShaders(program: number, maxcount: number, count: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, shaders: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetAttachedShadersFunction(program: number, maxcount: number, count: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, shaders: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetAttribLocation(program: number, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetAttribLocationFunction(program: number, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetBooleanv(pname: number, params: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetBooleanvFunction(pname: number, params: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function glGetBooleanvFunction2(pname: number, params: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glGetBufferParameteri64v(target: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetBufferParameteriv(target: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetBufferParameterivFunction(target: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

export function glGetBufferParameterivFunction2(target: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glGetBufferPointerv(target: number, pname: number, params: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetBufferPointervOES(target: number, pname: number, params: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): void;

export function glGetBufferPointervOESFunction(target: number, pname: number, params: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glGetClipPlanef(pname: number, equation: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glGetClipPlanex(pname: number, eqn: interop.Reference<number>): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetError(): number;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetErrorFunction(): number;

export function glGetErrorFunction2(): number;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glGetFixedv(pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetFloatv(pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetFloatvFunction(pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

export function glGetFloatvFunction2(pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glGetFragDataLocation(program: number, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetFramebufferAttachmentParameteriv(target: number, attachment: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetFramebufferAttachmentParameterivFunction(target: number, attachment: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glGetFramebufferAttachmentParameterivOES(target: number, attachment: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glGetInteger64i_v(target: number, index: number, data: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glGetInteger64v(pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 6.0
 * @deprecated 12.0
 */
export function glGetInteger64vAPPLE(pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glGetIntegeri_v(target: number, index: number, data: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetIntegerv(pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetIntegervFunction(pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

export function glGetIntegervFunction2(pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glGetInternalformativ(target: number, internalformat: number, pname: number, bufSize: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glGetLightfv(light: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glGetLightxv(light: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glGetMaterialfv(face: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glGetMaterialxv(face: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glGetObjectLabelEXT(type: number, object: number, bufSize: number, length: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, label: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glGetObjectLabelEXTFunction(type: number, object: number, bufSize: number, length: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, label: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glGetObjectLabelEXTFunction2(type: number, object: number, bufSize: number, length: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, label: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glGetPointerv(pname: number, params: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glGetProgramBinary(program: number, bufSize: number, length: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, binaryFormat: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, binary: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetProgramInfoLog(program: number, bufsize: number, length: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, infolog: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetProgramInfoLogFunction(program: number, bufsize: number, length: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, infolog: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glGetProgramPipelineInfoLogEXT(pipeline: number, bufSize: number, length: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, infoLog: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glGetProgramPipelineInfoLogEXTFunction(pipeline: number, bufSize: number, length: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, infoLog: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glGetProgramPipelineivEXT(pipeline: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glGetProgramPipelineivEXTFunction(pipeline: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetProgramiv(program: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetProgramivFunction(program: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glGetQueryObjectuiv(id: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glGetQueryObjectuivEXT(id: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glGetQueryiv(target: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glGetQueryivEXT(target: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetRenderbufferParameteriv(target: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetRenderbufferParameterivFunction(target: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glGetRenderbufferParameterivOES(target: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glGetSamplerParameterfv(sampler: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glGetSamplerParameteriv(sampler: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetShaderInfoLog(shader: number, bufsize: number, length: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, infolog: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetShaderInfoLogFunction(shader: number, bufsize: number, length: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, infolog: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetShaderPrecisionFormat(shadertype: number, precisiontype: number, range: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, precision: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetShaderPrecisionFormatFunction(shadertype: number, precisiontype: number, range: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, precision: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetShaderSource(shader: number, bufsize: number, length: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, source: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetShaderSourceFunction(shader: number, bufsize: number, length: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, source: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetShaderiv(shader: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetShaderivFunction(shader: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetString(name: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetStringFunction(name: number): interop.Pointer | interop.Reference<any> | null;

export function glGetStringFunction2(name: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glGetStringi(name: number, index: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glGetSynciv(sync: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, pname: number, bufSize: number, length: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, values: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 6.0
 * @deprecated 12.0
 */
export function glGetSyncivAPPLE(sync: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, pname: number, bufSize: number, length: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, values: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glGetTexEnvfv(env: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glGetTexEnviv(env: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glGetTexEnvxv(env: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetTexParameterfv(target: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetTexParameterfvFunction(target: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

export function glGetTexParameterfvFunction2(target: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetTexParameteriv(target: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetTexParameterivFunction(target: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

export function glGetTexParameterivFunction2(target: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glGetTexParameterxv(target: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glGetTransformFeedbackVarying(program: number, index: number, bufSize: number, length: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, size: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, type: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glGetUniformBlockIndex(program: number, uniformBlockName: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glGetUniformIndices(program: number, uniformCount: number, uniformNames: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, uniformIndices: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetUniformLocation(program: number, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetUniformLocationFunction(program: number, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetUniformfv(program: number, location: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetUniformfvFunction(program: number, location: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetUniformiv(program: number, location: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetUniformivFunction(program: number, location: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glGetUniformuiv(program: number, location: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glGetVertexAttribIiv(index: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glGetVertexAttribIuiv(index: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetVertexAttribPointerv(index: number, pname: number, pointer: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetVertexAttribPointervFunction(index: number, pname: number, pointer: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetVertexAttribfv(index: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetVertexAttribfvFunction(index: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetVertexAttribiv(index: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glGetVertexAttribivFunction(index: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glHint(target: number, mode: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glHintFunction(target: number, mode: number): void;

export function glHintFunction2(target: number, mode: number): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glInsertEventMarkerEXT(length: number, marker: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glInsertEventMarkerEXTFunction(length: number, marker: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glInsertEventMarkerEXTFunction2(length: number, marker: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glInvalidateFramebuffer(target: number, numAttachments: number, attachments: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glInvalidateSubFramebuffer(target: number, numAttachments: number, attachments: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, x: number, y: number, width: number, height: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glIsBuffer(buffer: number): number;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glIsBufferFunction(buffer: number): number;

export function glIsBufferFunction2(buffer: number): number;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glIsEnabled(cap: number): number;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glIsEnabledFunction(cap: number): number;

export function glIsEnabledFunction2(cap: number): number;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glIsFramebuffer(framebuffer: number): number;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glIsFramebufferFunction(framebuffer: number): number;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glIsFramebufferOES(framebuffer: number): number;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glIsProgram(program: number): number;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glIsProgramFunction(program: number): number;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glIsProgramPipelineEXT(pipeline: number): number;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glIsProgramPipelineEXTFunction(pipeline: number): number;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glIsQuery(id: number): number;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glIsQueryEXT(id: number): number;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glIsRenderbuffer(renderbuffer: number): number;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glIsRenderbufferFunction(renderbuffer: number): number;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glIsRenderbufferOES(renderbuffer: number): number;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glIsSampler(sampler: number): number;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glIsShader(shader: number): number;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glIsShaderFunction(shader: number): number;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glIsSync(sync: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 6.0
 * @deprecated 12.0
 */
export function glIsSyncAPPLE(sync: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glIsTexture(texture: number): number;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glIsTextureFunction(texture: number): number;

export function glIsTextureFunction2(texture: number): number;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glIsTransformFeedback(id: number): number;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glIsVertexArray(array: number): number;

/**
 * @since 4.0
 * @deprecated 12.0
 */
export function glIsVertexArrayOES(array: number): number;

/**
 * @since 4.0
 * @deprecated 12.0
 */
export function glIsVertexArrayOESFunction(array: number): number;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glLabelObjectEXT(type: number, object: number, length: number, label: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glLabelObjectEXTFunction(type: number, object: number, length: number, label: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glLabelObjectEXTFunction2(type: number, object: number, length: number, label: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glLightModelf(pname: number, param: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glLightModelfv(pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glLightModelx(pname: number, param: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glLightModelxv(pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glLightf(light: number, pname: number, param: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glLightfv(light: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glLightx(light: number, pname: number, param: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glLightxv(light: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glLineWidth(width: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glLineWidthFunction(width: number): void;

export function glLineWidthFunction2(width: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glLineWidthx(width: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glLinkProgram(program: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glLinkProgramFunction(program: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glLoadIdentity(): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glLoadMatrixf(m: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glLoadMatrixx(m: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glLoadPaletteFromModelViewMatrixOES(): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glLogicOp(opcode: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glMapBufferOES(target: number, access: number): interop.Pointer | interop.Reference<any> | null;

export function glMapBufferOESFunction(target: number, access: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glMapBufferRange(target: number, offset: number, length: number, access: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 6.0
 * @deprecated 12.0
 */
export function glMapBufferRangeEXT(target: number, offset: number, length: number, access: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 6.0
 * @deprecated 12.0
 */
export function glMapBufferRangeEXTFunction(target: number, offset: number, length: number, access: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glMaterialf(face: number, pname: number, param: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glMaterialfv(face: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glMaterialx(face: number, pname: number, param: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glMaterialxv(face: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glMatrixIndexPointerOES(size: number, type: number, stride: number, pointer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glMatrixMode(mode: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glMultMatrixf(m: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glMultMatrixx(m: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glMultiTexCoord4f(target: number, s: number, t: number, r: number, q: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glMultiTexCoord4x(target: number, s: number, t: number, r: number, q: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glNormal3f(nx: number, ny: number, nz: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glNormal3x(nx: number, ny: number, nz: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glNormalPointer(type: number, stride: number, pointer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glOrthof(left: number, right: number, bottom: number, top: number, zNear: number, zFar: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glOrthox(left: number, right: number, bottom: number, top: number, zNear: number, zFar: number): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glPauseTransformFeedback(): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glPixelStorei(pname: number, param: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glPixelStoreiFunction(pname: number, param: number): void;

export function glPixelStoreiFunction2(pname: number, param: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glPointParameterf(pname: number, param: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glPointParameterfv(pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glPointParameterx(pname: number, param: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glPointParameterxv(pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glPointSize(size: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glPointSizePointerOES(type: number, stride: number, pointer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glPointSizex(size: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glPolygonOffset(factor: number, units: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glPolygonOffsetFunction(factor: number, units: number): void;

export function glPolygonOffsetFunction2(factor: number, units: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glPolygonOffsetx(factor: number, units: number): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glPopGroupMarkerEXT(): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glPopGroupMarkerEXTFunction(): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glPopGroupMarkerEXTFunction2(): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glPopMatrix(): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glProgramBinary(program: number, binaryFormat: number, binary: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, length: number): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glProgramParameteri(program: number, pname: number, value: number): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glProgramParameteriEXT(program: number, pname: number, value: number): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glProgramParameteriEXTFunction(program: number, pname: number, value: number): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glProgramUniform1fEXT(program: number, location: number, x: number): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glProgramUniform1fEXTFunction(program: number, location: number, x: number): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glProgramUniform1fvEXT(program: number, location: number, count: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glProgramUniform1fvEXTFunction(program: number, location: number, count: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glProgramUniform1iEXT(program: number, location: number, x: number): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glProgramUniform1iEXTFunction(program: number, location: number, x: number): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glProgramUniform1ivEXT(program: number, location: number, count: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glProgramUniform1ivEXTFunction(program: number, location: number, count: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glProgramUniform1uiEXT(program: number, location: number, x: number): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glProgramUniform1uivEXT(program: number, location: number, count: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glProgramUniform2fEXT(program: number, location: number, x: number, y: number): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glProgramUniform2fEXTFunction(program: number, location: number, x: number, y: number): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glProgramUniform2fvEXT(program: number, location: number, count: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glProgramUniform2fvEXTFunction(program: number, location: number, count: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glProgramUniform2iEXT(program: number, location: number, x: number, y: number): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glProgramUniform2iEXTFunction(program: number, location: number, x: number, y: number): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glProgramUniform2ivEXT(program: number, location: number, count: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glProgramUniform2ivEXTFunction(program: number, location: number, count: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glProgramUniform2uiEXT(program: number, location: number, x: number, y: number): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glProgramUniform2uivEXT(program: number, location: number, count: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glProgramUniform3fEXT(program: number, location: number, x: number, y: number, z: number): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glProgramUniform3fEXTFunction(program: number, location: number, x: number, y: number, z: number): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glProgramUniform3fvEXT(program: number, location: number, count: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glProgramUniform3fvEXTFunction(program: number, location: number, count: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glProgramUniform3iEXT(program: number, location: number, x: number, y: number, z: number): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glProgramUniform3iEXTFunction(program: number, location: number, x: number, y: number, z: number): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glProgramUniform3ivEXT(program: number, location: number, count: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glProgramUniform3ivEXTFunction(program: number, location: number, count: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glProgramUniform3uiEXT(program: number, location: number, x: number, y: number, z: number): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glProgramUniform3uivEXT(program: number, location: number, count: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glProgramUniform4fEXT(program: number, location: number, x: number, y: number, z: number, w: number): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glProgramUniform4fEXTFunction(program: number, location: number, x: number, y: number, z: number, w: number): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glProgramUniform4fvEXT(program: number, location: number, count: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glProgramUniform4fvEXTFunction(program: number, location: number, count: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glProgramUniform4iEXT(program: number, location: number, x: number, y: number, z: number, w: number): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glProgramUniform4iEXTFunction(program: number, location: number, x: number, y: number, z: number, w: number): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glProgramUniform4ivEXT(program: number, location: number, count: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glProgramUniform4ivEXTFunction(program: number, location: number, count: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glProgramUniform4uiEXT(program: number, location: number, x: number, y: number, z: number, w: number): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glProgramUniform4uivEXT(program: number, location: number, count: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glProgramUniformMatrix2fvEXT(program: number, location: number, count: number, transpose: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glProgramUniformMatrix2fvEXTFunction(program: number, location: number, count: number, transpose: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glProgramUniformMatrix2x3fvEXT(program: number, location: number, count: number, transpose: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glProgramUniformMatrix2x4fvEXT(program: number, location: number, count: number, transpose: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glProgramUniformMatrix3fvEXT(program: number, location: number, count: number, transpose: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glProgramUniformMatrix3fvEXTFunction(program: number, location: number, count: number, transpose: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glProgramUniformMatrix3x2fvEXT(program: number, location: number, count: number, transpose: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glProgramUniformMatrix3x4fvEXT(program: number, location: number, count: number, transpose: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glProgramUniformMatrix4fvEXT(program: number, location: number, count: number, transpose: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glProgramUniformMatrix4fvEXTFunction(program: number, location: number, count: number, transpose: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glProgramUniformMatrix4x2fvEXT(program: number, location: number, count: number, transpose: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glProgramUniformMatrix4x3fvEXT(program: number, location: number, count: number, transpose: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glPushGroupMarkerEXT(length: number, marker: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glPushGroupMarkerEXTFunction(length: number, marker: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glPushGroupMarkerEXTFunction2(length: number, marker: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glPushMatrix(): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glReadBuffer(mode: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glReadPixels(x: number, y: number, width: number, height: number, format: number, type: number, pixels: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glReadPixelsFunction(x: number, y: number, width: number, height: number, format: number, type: number, pixels: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function glReadPixelsFunction2(x: number, y: number, width: number, height: number, format: number, type: number, pixels: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glReleaseShaderCompiler(): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glReleaseShaderCompilerFunction(): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glRenderbufferStorage(target: number, internalformat: number, width: number, height: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glRenderbufferStorageFunction(target: number, internalformat: number, width: number, height: number): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glRenderbufferStorageMultisample(target: number, samples: number, internalformat: number, width: number, height: number): void;

/**
 * @since 4.0
 * @deprecated 12.0
 */
export function glRenderbufferStorageMultisampleAPPLE(target: number, samples: number, internalformat: number, width: number, height: number): void;

/**
 * @since 4.0
 * @deprecated 12.0
 */
export function glRenderbufferStorageMultisampleAPPLEFunction(target: number, samples: number, internalformat: number, width: number, height: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glRenderbufferStorageOES(target: number, internalformat: number, width: number, height: number): void;

/**
 * @since 4.0
 * @deprecated 12.0
 */
export function glResolveMultisampleFramebufferAPPLE(): void;

/**
 * @since 4.0
 * @deprecated 12.0
 */
export function glResolveMultisampleFramebufferAPPLEFunction(): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glResumeTransformFeedback(): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glRotatef(angle: number, x: number, y: number, z: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glRotatex(angle: number, x: number, y: number, z: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glSampleCoverage(value: number, invert: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glSampleCoverageFunction(value: number, invert: number): void;

export function glSampleCoverageFunction2(value: number, invert: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glSampleCoveragex(value: number, invert: number): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glSamplerParameterf(sampler: number, pname: number, param: number): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glSamplerParameterfv(sampler: number, pname: number, param: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glSamplerParameteri(sampler: number, pname: number, param: number): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glSamplerParameteriv(sampler: number, pname: number, param: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glScalef(x: number, y: number, z: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glScalex(x: number, y: number, z: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glScissor(x: number, y: number, width: number, height: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glScissorFunction(x: number, y: number, width: number, height: number): void;

export function glScissorFunction2(x: number, y: number, width: number, height: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glShadeModel(mode: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glShaderBinary(n: number, shaders: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, binaryformat: number, binary: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, length: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glShaderBinaryFunction(n: number, shaders: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, binaryformat: number, binary: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, length: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glShaderSource(shader: number, count: number, string: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, length: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glShaderSourceFunction(shader: number, count: number, string: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, length: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glStencilFunc(func: number, ref: number, mask: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glStencilFuncFunction(func: number, ref: number, mask: number): void;

export function glStencilFuncFunction2(func: number, ref: number, mask: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glStencilFuncSeparate(face: number, func: number, ref: number, mask: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glStencilFuncSeparateFunction(face: number, func: number, ref: number, mask: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glStencilMask(mask: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glStencilMaskFunction(mask: number): void;

export function glStencilMaskFunction2(mask: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glStencilMaskSeparate(face: number, mask: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glStencilMaskSeparateFunction(face: number, mask: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glStencilOp(fail: number, zfail: number, zpass: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glStencilOpFunction(fail: number, zfail: number, zpass: number): void;

export function glStencilOpFunction2(fail: number, zfail: number, zpass: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glStencilOpSeparate(face: number, fail: number, zfail: number, zpass: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glStencilOpSeparateFunction(face: number, fail: number, zfail: number, zpass: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glTexCoordPointer(size: number, type: number, stride: number, pointer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glTexEnvf(target: number, pname: number, param: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glTexEnvfv(target: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glTexEnvi(target: number, pname: number, param: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glTexEnviv(target: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glTexEnvx(target: number, pname: number, param: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glTexEnvxv(target: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glTexImage2D(target: number, level: number, internalformat: number, width: number, height: number, border: number, format: number, type: number, pixels: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glTexImage2DFunction(target: number, level: number, internalformat: number, width: number, height: number, border: number, format: number, type: number, pixels: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function glTexImage2DFunction2(target: number, level: number, internalformat: number, width: number, height: number, border: number, format: number, type: number, pixels: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glTexImage3D(target: number, level: number, internalformat: number, width: number, height: number, depth: number, border: number, format: number, type: number, pixels: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glTexParameterf(target: number, pname: number, param: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glTexParameterfFunction(target: number, pname: number, param: number): void;

export function glTexParameterfFunction2(target: number, pname: number, param: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glTexParameterfv(target: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glTexParameterfvFunction(target: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

export function glTexParameterfvFunction2(target: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glTexParameteri(target: number, pname: number, param: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glTexParameteriFunction(target: number, pname: number, param: number): void;

export function glTexParameteriFunction2(target: number, pname: number, param: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glTexParameteriv(target: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glTexParameterivFunction(target: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

export function glTexParameterivFunction2(target: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glTexParameterx(target: number, pname: number, param: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glTexParameterxv(target: number, pname: number, params: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glTexStorage2D(target: number, levels: number, internalformat: number, width: number, height: number): void;

/**
 * @since 6.0
 * @deprecated 12.0
 */
export function glTexStorage2DEXT(target: number, levels: number, internalformat: number, width: number, height: number): void;

/**
 * @since 6.0
 * @deprecated 12.0
 */
export function glTexStorage2DEXTFunction(target: number, levels: number, internalformat: number, width: number, height: number): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glTexStorage3D(target: number, levels: number, internalformat: number, width: number, height: number, depth: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glTexSubImage2D(target: number, level: number, xoffset: number, yoffset: number, width: number, height: number, format: number, type: number, pixels: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glTexSubImage2DFunction(target: number, level: number, xoffset: number, yoffset: number, width: number, height: number, format: number, type: number, pixels: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function glTexSubImage2DFunction2(target: number, level: number, xoffset: number, yoffset: number, width: number, height: number, format: number, type: number, pixels: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glTexSubImage3D(target: number, level: number, xoffset: number, yoffset: number, zoffset: number, width: number, height: number, depth: number, format: number, type: number, pixels: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glTransformFeedbackVaryings(program: number, count: number, varyings: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, bufferMode: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glTranslatef(x: number, y: number, z: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glTranslatex(x: number, y: number, z: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glUniform1f(location: number, x: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glUniform1fFunction(location: number, x: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glUniform1fv(location: number, count: number, v: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glUniform1fvFunction(location: number, count: number, v: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glUniform1i(location: number, x: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glUniform1iFunction(location: number, x: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glUniform1iv(location: number, count: number, v: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glUniform1ivFunction(location: number, count: number, v: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glUniform1ui(location: number, v0: number): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glUniform1uiv(location: number, count: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glUniform2f(location: number, x: number, y: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glUniform2fFunction(location: number, x: number, y: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glUniform2fv(location: number, count: number, v: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glUniform2fvFunction(location: number, count: number, v: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glUniform2i(location: number, x: number, y: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glUniform2iFunction(location: number, x: number, y: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glUniform2iv(location: number, count: number, v: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glUniform2ivFunction(location: number, count: number, v: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glUniform2ui(location: number, v0: number, v1: number): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glUniform2uiv(location: number, count: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glUniform3f(location: number, x: number, y: number, z: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glUniform3fFunction(location: number, x: number, y: number, z: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glUniform3fv(location: number, count: number, v: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glUniform3fvFunction(location: number, count: number, v: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glUniform3i(location: number, x: number, y: number, z: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glUniform3iFunction(location: number, x: number, y: number, z: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glUniform3iv(location: number, count: number, v: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glUniform3ivFunction(location: number, count: number, v: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glUniform3ui(location: number, v0: number, v1: number, v2: number): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glUniform3uiv(location: number, count: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glUniform4f(location: number, x: number, y: number, z: number, w: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glUniform4fFunction(location: number, x: number, y: number, z: number, w: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glUniform4fv(location: number, count: number, v: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glUniform4fvFunction(location: number, count: number, v: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glUniform4i(location: number, x: number, y: number, z: number, w: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glUniform4iFunction(location: number, x: number, y: number, z: number, w: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glUniform4iv(location: number, count: number, v: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glUniform4ivFunction(location: number, count: number, v: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glUniform4ui(location: number, v0: number, v1: number, v2: number, v3: number): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glUniform4uiv(location: number, count: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glUniformBlockBinding(program: number, uniformBlockIndex: number, uniformBlockBinding: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glUniformMatrix2fv(location: number, count: number, transpose: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glUniformMatrix2fvFunction(location: number, count: number, transpose: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glUniformMatrix2x3fv(location: number, count: number, transpose: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glUniformMatrix2x4fv(location: number, count: number, transpose: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glUniformMatrix3fv(location: number, count: number, transpose: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glUniformMatrix3fvFunction(location: number, count: number, transpose: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glUniformMatrix3x2fv(location: number, count: number, transpose: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glUniformMatrix3x4fv(location: number, count: number, transpose: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glUniformMatrix4fv(location: number, count: number, transpose: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glUniformMatrix4fvFunction(location: number, count: number, transpose: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glUniformMatrix4x2fv(location: number, count: number, transpose: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glUniformMatrix4x3fv(location: number, count: number, transpose: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glUnmapBuffer(target: number): number;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glUnmapBufferOES(target: number): number;

export function glUnmapBufferOESFunction(target: number): number;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glUseProgram(program: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glUseProgramFunction(program: number): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glUseProgramStagesEXT(pipeline: number, stages: number, program: number): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glUseProgramStagesEXTFunction(pipeline: number, stages: number, program: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glValidateProgram(program: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glValidateProgramFunction(program: number): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glValidateProgramPipelineEXT(pipeline: number): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function glValidateProgramPipelineEXTFunction(pipeline: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glVertexAttrib1f(indx: number, x: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glVertexAttrib1fFunction(indx: number, x: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glVertexAttrib1fv(indx: number, values: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glVertexAttrib1fvFunction(indx: number, values: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glVertexAttrib2f(indx: number, x: number, y: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glVertexAttrib2fFunction(indx: number, x: number, y: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glVertexAttrib2fv(indx: number, values: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glVertexAttrib2fvFunction(indx: number, values: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glVertexAttrib3f(indx: number, x: number, y: number, z: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glVertexAttrib3fFunction(indx: number, x: number, y: number, z: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glVertexAttrib3fv(indx: number, values: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glVertexAttrib3fvFunction(indx: number, values: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glVertexAttrib4f(indx: number, x: number, y: number, z: number, w: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glVertexAttrib4fFunction(indx: number, x: number, y: number, z: number, w: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glVertexAttrib4fv(indx: number, values: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glVertexAttrib4fvFunction(indx: number, values: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glVertexAttribDivisor(index: number, divisor: number): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glVertexAttribDivisorEXT(index: number, divisor: number): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glVertexAttribI4i(index: number, x: number, y: number, z: number, w: number): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glVertexAttribI4iv(index: number, v: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glVertexAttribI4ui(index: number, x: number, y: number, z: number, w: number): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glVertexAttribI4uiv(index: number, v: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glVertexAttribIPointer(index: number, size: number, type: number, stride: number, pointer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glVertexAttribPointer(indx: number, size: number, type: number, normalized: number, stride: number, ptr: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glVertexAttribPointerFunction(indx: number, size: number, type: number, normalized: number, stride: number, ptr: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glVertexPointer(size: number, type: number, stride: number, pointer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glViewport(x: number, y: number, width: number, height: number): void;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export function glViewportFunction(x: number, y: number, width: number, height: number): void;

export function glViewportFunction2(x: number, y: number, width: number, height: number): void;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export function glWaitSync(sync: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, flags: number, timeout: number): void;

/**
 * @since 6.0
 * @deprecated 12.0
 */
export function glWaitSyncAPPLE(sync: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, flags: number, timeout: number): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export function glWeightPointerOES(size: number, type: number, stride: number, pointer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export var kEAGLColorFormatRGB565: string;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export var kEAGLColorFormatRGBA8: string;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export var kEAGLColorFormatSRGBA8: string;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export var kEAGLDrawablePropertyColorFormat: string;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export var kEAGLDrawablePropertyRetainedBacking: string;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/OpenGLES": typeof import("ns:native/ios/OpenGLES");
	}
}

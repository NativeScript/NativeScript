/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!MachO.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
/// <reference path="./ns!_DarwinFoundation3.d.ts" />
declare module "ns:native/ios/ObjectiveC" {
import type * as interop from "ns:interop";
import { NSInvocation, NSMethodSignature } from "ns:native/ios/Foundation";
import { mach_header } from "ns:native/ios/MachO";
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

/**
 * @since 2.0
 */
export class NSObject implements NSObjectProtocol {

	static alloc<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;

	static class(): typeof NSObject;

	static conformsToProtocol(protocol: any /* Protocol */): boolean;

	static copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	static debugDescription(): string;

	static description(): string;

	static hash(): number;

	static initialize(): void;

	static instanceMethodForSelector(aSelector: string): interop.FunctionReference<() => void>;

	static instanceMethodSignatureForSelector(aSelector: string): NSMethodSignature;

	static instancesRespondToSelector(aSelector: string): boolean;

	static isSubclassOfClass(aClass: typeof NSObject): boolean;

	static load(): void;

	static mutableCopyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	static new<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;

	/**
	 * @since 2.0
	 */
	static resolveClassMethod(sel: string): boolean;

	/**
	 * @since 2.0
	 */
	static resolveInstanceMethod(sel: string): boolean;

	static superclass(): typeof NSObject;

	readonly debugDescription: string; // inherited from NSObjectProtocol

	readonly description: string; // inherited from NSObjectProtocol

	readonly hash: number; // inherited from NSObjectProtocol

	readonly isProxy: boolean; // inherited from NSObjectProtocol

	readonly superclass: typeof NSObject; // inherited from NSObjectProtocol

	constructor();

	constructor(args: interop.Args<{}, NSObject.Initializers>);

	class(): typeof NSObject;

	conformsToProtocol(aProtocol: any /* Protocol */): boolean;

	copy(): any;

	dealloc(): void;

	doesNotRecognizeSelector(aSelector: string): void;

	finalize(): void;

	forwardInvocation(anInvocation: NSInvocation): void;

	/**
	 * @since 2.0
	 */
	forwardingTargetForSelector(aSelector: string): any;

	init(): this;

	isEqual(object: any): boolean;

	isKindOfClass(aClass: typeof NSObject): boolean;

	isMemberOfClass(aClass: typeof NSObject): boolean;

	methodForSelector(aSelector: string): interop.FunctionReference<() => void>;

	methodSignatureForSelector(aSelector: string): NSMethodSignature;

	mutableCopy(): any;

	performSelector(aSelector: string): any;

	performSelectorWithObject(aSelector: string, object: any): any;

	performSelectorWithObjectWithObject(aSelector: string, object1: any, object2: any): any;

	respondsToSelector(aSelector: string): boolean;

	retainCount(): number;

	self(): this;
}

export namespace NSObject {
	/** The initializer token objects NSObject answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export interface NSObjectProtocol {

	debugDescription?: string;

	description: string;

	hash: number;

	isProxy: boolean;

	superclass: typeof NSObject;

	

	class(): typeof NSObject;

	conformsToProtocol(aProtocol: any /* Protocol */): boolean;

	isEqual(object: any): boolean;

	isKindOfClass(aClass: typeof NSObject): boolean;

	isMemberOfClass(aClass: typeof NSObject): boolean;

	performSelector(aSelector: string): any;

	performSelectorWithObject(aSelector: string, object: any): any;

	performSelectorWithObjectWithObject(aSelector: string, object1: any, object2: any): any;

	respondsToSelector(aSelector: string): boolean;

	retainCount(): number;

	self(): NSObjectProtocol;
}
export var NSObjectProtocol: {

	prototype: NSObjectProtocol;
};

export const OBJC_CLEAR_RESIDENT_STACK: number;

export const OBJC_COLLECT_IF_NEEDED: number;

export const OBJC_EXHAUSTIVE_COLLECTION: number;

export const OBJC_FULL_COLLECTION: number;

export const OBJC_GENERATIONAL_COLLECTION: number;

export const OBJC_RATIO_COLLECTION: number;

export const OBJC_SYNC_NOT_OWNING_THREAD_ERROR: number;

export const OBJC_SYNC_SUCCESS: number;

export const OBJC_WAIT_UNTIL_DONE: number;

/**
 * @deprecated 2.0
 */
export function _objc_flush_caches(cls: typeof NSObject | null): void;

/**
 * @since 2.0
 */
export function _objc_msgForward(): void;

/**
 * @since 3.0
 */
export function _objc_msgForward_stret(): void;

/**
 * @since 12.2
 */
export function _objc_realizeClassFromSwift(cls: typeof NSObject | null, previously: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): typeof NSObject | null;

/**
 * @since 2.0
 */
export function class_addIvar(cls: typeof NSObject | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number, alignment: number, types: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null): boolean;

/**
 * @since 2.0
 */
export function class_addMethod(cls: typeof NSObject | null, name: string, imp: interop.FunctionReference<() => void>, types: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null): boolean;

/**
 * @since 4.3
 */
export function class_addProperty(cls: typeof NSObject | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, attributes: interop.Pointer | interop.Reference<objc_property_attribute_t> | ArrayBufferLike | ArrayBufferView | null, attributeCount: number): boolean;

/**
 * @since 2.0
 */
export function class_addProtocol(cls: typeof NSObject | null, protocol: any /* Protocol */): boolean;

/**
 * @since 2.0
 */
export function class_conformsToProtocol(cls: typeof NSObject | null, protocol: any /* Protocol */ | null): boolean;

/**
 * @since 2.0
 */
export function class_copyIvarList(cls: typeof NSObject | null, outCount: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null;

/**
 * @since 2.0
 */
export function class_copyMethodList(cls: typeof NSObject | null, outCount: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null;

/**
 * @since 2.0
 */
export function class_copyPropertyList(cls: typeof NSObject | null, outCount: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null;

/**
 * @since 2.0
 */
export function class_copyProtocolList(cls: typeof NSObject | null, outCount: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any /* Protocol */> | null;

/**
 * @since 2.0
 */
export function class_createInstance(cls: typeof NSObject | null, extraBytes: number): any | null;

/**
 * @since 2.0
 */
export function class_createInstanceFunction(cls: typeof NSObject | null, extraBytes: number): any | null;

/**
 * @since 2.0
 */
export function class_getClassMethod(cls: typeof NSObject | null, name: string): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 2.0
 */
export function class_getClassVariable(cls: typeof NSObject | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 2.0
 */
export function class_getImageName(cls: typeof NSObject | null): interop.Pointer | interop.Reference<any> | null | null;

/**
 * @since 2.0
 */
export function class_getInstanceMethod(cls: typeof NSObject | null, name: string): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 2.0
 */
export function class_getInstanceSize(cls: typeof NSObject | null): number;

/**
 * @since 2.0
 */
export function class_getInstanceVariable(cls: typeof NSObject | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 2.0
 */
export function class_getIvarLayout(cls: typeof NSObject | null): interop.Pointer | interop.Reference<any> | null | null;

/**
 * @since 2.0
 */
export function class_getMethodImplementation(cls: typeof NSObject | null, name: string): interop.FunctionReference<() => void> | null;

/**
 * @since 2.0
 */
export function class_getMethodImplementation_stret(cls: typeof NSObject | null, name: string): interop.FunctionReference<() => void> | null;

/**
 * @since 2.0
 */
export function class_getName(cls: typeof NSObject | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 2.0
 */
export function class_getProperty(cls: typeof NSObject | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 2.0
 */
export function class_getSuperclass(cls: typeof NSObject | null): typeof NSObject | null;

/**
 * @since 2.0
 */
export function class_getVersion(cls: typeof NSObject | null): number;

/**
 * @since 2.0
 */
export function class_getWeakIvarLayout(cls: typeof NSObject | null): interop.Pointer | interop.Reference<any> | null | null;

/**
 * @since 2.0
 */
export function class_isMetaClass(cls: typeof NSObject | null): boolean;

/**
 * @deprecated 2.0
 */
export function class_lookupMethod(cls: typeof NSObject | null, sel: string): interop.FunctionReference<() => void> | null;

/**
 * @since 2.0
 */
export function class_replaceMethod(cls: typeof NSObject | null, name: string, imp: interop.FunctionReference<() => void>, types: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null): interop.FunctionReference<() => void> | null;

/**
 * @since 4.3
 */
export function class_replaceProperty(cls: typeof NSObject | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, attributes: interop.Pointer | interop.Reference<objc_property_attribute_t> | ArrayBufferLike | ArrayBufferView | null, attributeCount: number): void;

/**
 * @deprecated 2.0
 */
export function class_respondsToMethod(cls: typeof NSObject | null, sel: string): boolean;

/**
 * @since 2.0
 */
export function class_respondsToSelector(cls: typeof NSObject | null, sel: string): boolean;

/**
 * @since 2.0
 */
export function class_setIvarLayout(cls: typeof NSObject | null, layout: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null): void;

/**
 * @deprecated 2.0
 */
export function class_setSuperclass(cls: typeof NSObject, newSuper: typeof NSObject): typeof NSObject;

/**
 * @since 2.0
 */
export function class_setVersion(cls: typeof NSObject | null, version: number): void;

/**
 * @since 2.0
 */
export function class_setWeakIvarLayout(cls: typeof NSObject | null, layout: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null): void;

/**
 * @since 4.3
 */
export function imp_getBlock(anImp: interop.FunctionReference<() => void>): any | null;

/**
 * @since 4.3
 */
export function imp_implementationWithBlock(block: any): interop.FunctionReference<() => void>;

/**
 * @since 4.3
 */
export function imp_removeBlock(anImp: interop.FunctionReference<() => void>): boolean;

/**
 * @since 2.0
 */
export function ivar_getName(v: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): interop.Pointer | interop.Reference<any> | null | null;

/**
 * @since 2.0
 */
export function ivar_getOffset(v: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function ivar_getTypeEncoding(v: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): interop.Pointer | interop.Reference<any> | null | null;

/**
 * @since 2.0
 */
export function method_copyArgumentType(m: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, index: number): interop.Pointer | interop.Reference<any> | null | null;

/**
 * @since 2.0
 */
export function method_copyReturnType(m: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 2.0
 */
export function method_exchangeImplementations(m1: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, m2: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): void;

/**
 * @since 2.0
 */
export function method_getArgumentType(m: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, index: number, dst: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null, dst_len: number): void;

/**
 * @since 2.0
 * @deprecated 15.0
 */
export function method_getDescription(m: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): interop.Pointer | interop.Reference<objc_method_description> | null;

/**
 * @since 2.0
 */
export function method_getImplementation(m: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): interop.FunctionReference<() => void>;

/**
 * @since 2.0
 */
export function method_getName(m: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): string;

/**
 * @since 2.0
 */
export function method_getNumberOfArguments(m: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 2.0
 */
export function method_getReturnType(m: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, dst: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, dst_len: number): void;

/**
 * @since 2.0
 */
export function method_getTypeEncoding(m: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): interop.Pointer | interop.Reference<any> | null | null;

/**
 * @since 2.0
 */
export function method_invoke(): void;

/**
 * @since 2.0
 */
export function method_invoke_stret(): void;

/**
 * @since 2.0
 */
export function method_setImplementation(m: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, imp: interop.FunctionReference<() => void>): interop.FunctionReference<() => void>;

export const enum objc_AssociationPolicy {

	OBJC_ASSOCIATION_ASSIGN = 0,

	OBJC_ASSOCIATION_RETAIN_NONATOMIC = 1,

	OBJC_ASSOCIATION_COPY_NONATOMIC = 3,

	OBJC_ASSOCIATION_RETAIN = 769,

	OBJC_ASSOCIATION_COPY = 771
}

/**
 * @since 13.0
 */
export function objc_addLoadImageFunc(func: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<mach_header> | null) => void>): void;

/**
 * @since 2.0
 */
export function objc_allocateClassPair(superclass: typeof NSObject | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, extraBytes: number): typeof NSObject | null;

/**
 * @since 4.3
 */
export function objc_allocateProtocol(name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any /* Protocol */ | null;

/**
 * @since 2.0
 */
export function objc_begin_catch(exc_buf: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): any;

/**
 * @since 3.0
 */
export function objc_constructInstance(cls: typeof NSObject | null, bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any | null;

/**
 * @since 3.1
 */
export function objc_copyClassList(outCount: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<typeof NSObject> | null;

/**
 * @since 2.0
 */
export function objc_copyClassNamesForImage(image: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, outCount: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null;

/**
 * @since 27.0
 */
export function objc_copyImageHeaders(outCount: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<mach_header> | null> | null;

/**
 * @since 2.0
 */
export function objc_copyImageNames(outCount: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null;

/**
 * @since 2.0
 */
export function objc_copyProtocolList(outCount: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any /* Protocol */> | null;

/**
 * @since 3.0
 */
export function objc_destructInstance(obj: any | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 2.0
 */
export function objc_disposeClassPair(cls: typeof NSObject): void;

/**
 * @since 2.0
 */
export function objc_duplicateClass(original: typeof NSObject, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, extraBytes: number): typeof NSObject;

/**
 * @since 2.0
 */
export function objc_end_catch(): void;

/**
 * @since 16.0
 */
export function objc_enumerateClasses(image: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, namePrefix: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null, conformingTo: any /* Protocol */ | null, subclassing: typeof NSObject | null, block: (p1: typeof NSObject, p2: interop.Pointer | interop.Reference<boolean> | null) => void): void;

/**
 * @since 2.0
 */
export function objc_enumerationMutation(obj: any): void;

/**
 * @since 2.0
 */
export function objc_exception_rethrow(): void;

/**
 * @since 2.0
 */
export function objc_exception_throw(exception: any): void;

/**
 * @since 3.1
 */
export function objc_getAssociatedObject(object: any, key: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): any | null;

/**
 * @since 2.0
 */
export function objc_getClass(name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

/**
 * @since 2.0
 */
export function objc_getClassList(buffer: interop.Pointer | interop.Reference<typeof NSObject> | ArrayBufferLike | ArrayBufferView | null, bufferCount: number): number;

/**
 * @since 2.0
 */
export function objc_getFutureClass(name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): typeof NSObject;

/**
 * @since 2.0
 */
export function objc_getMetaClass(name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

/**
 * @since 2.0
 */
export function objc_getProtocol(name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any /* Protocol */ | null;

/**
 * @since 2.0
 */
export function objc_getRequiredClass(name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): typeof NSObject;

/**
 * @since 5.0
 */
export function objc_loadWeak(location: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): any | null;

/**
 * @since 2.0
 */
export function objc_lookUpClass(name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): typeof NSObject | null;

export interface objc_method_description {
	name: string | null;
	types: interop.Pointer | interop.Reference<any> | null | null;
}
export var objc_method_description: interop.StructType<objc_method_description>;

/**
 * @since 2.0
 */
export function objc_msgSend(): void;

/**
 * @since 2.0
 */
export function objc_msgSendSuper(): void;

/**
 * @since 2.0
 */
export function objc_msgSendSuper_stret(): void;

/**
 * @since 2.0
 */
export function objc_msgSend_fp2ret(): void;

/**
 * @since 2.0
 */
export function objc_msgSend_fpret(): void;

/**
 * @since 2.0
 */
export function objc_msgSend_stret(): void;

export interface objc_object {
	isa: typeof NSObject;
}
export var objc_object: interop.StructType<objc_object>;

export interface objc_property_attribute_t {
	name: interop.Pointer | interop.Reference<any> | null;
	value: interop.Pointer | interop.Reference<any> | null;
}
export var objc_property_attribute_t: interop.StructType<objc_property_attribute_t>;

/**
 * @since 2.0
 */
export function objc_registerClassPair(cls: typeof NSObject): void;

/**
 * @since 4.3
 */
export function objc_registerProtocol(proto: any /* Protocol */): void;

/**
 * @since 3.1
 */
export function objc_removeAssociatedObjects(object: any): void;

/**
 * @since 3.1
 */
export function objc_setAssociatedObject(object: any, key: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, value: any | null, policy: objc_AssociationPolicy): void;

/**
 * @since 2.0
 */
export function objc_setEnumerationMutationHandler(handler: interop.FunctionReference<(p1: any) => void> | null): void;

/**
 * @since 2.0
 */
export function objc_setExceptionMatcher(fn: interop.FunctionReference<(p1: typeof NSObject, p2: any) => number>): interop.FunctionReference<(p1: typeof NSObject, p2: any) => number>;

/**
 * @since 2.0
 */
export function objc_setExceptionPreprocessor(fn: interop.FunctionReference<(p1: any) => any>): interop.FunctionReference<(p1: any) => any>;

/**
 * @since 2.0
 */
export function objc_setForwardHandler(fwd: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, fwd_stret: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): void;

/**
 * @since 12.2
 */
export function objc_setHook_getClass(newValue: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<typeof NSObject | null> | null) => boolean>, outOldValue: interop.Pointer | interop.Reference<interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<typeof NSObject | null> | null) => boolean> | null> | ArrayBufferLike | ArrayBufferView): void;

/**
 * @since 12.0
 */
export function objc_setHook_getImageName(newValue: interop.FunctionReference<(p1: typeof NSObject, p2: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null | null> | null) => boolean>, outOldValue: interop.Pointer | interop.Reference<interop.FunctionReference<(p1: typeof NSObject, p2: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null | null> | null) => boolean> | null> | ArrayBufferLike | ArrayBufferView): void;

/**
 * @since 14.0
 */
export function objc_setHook_lazyClassNamer(newValue: interop.FunctionReference<(p1: typeof NSObject) => interop.Pointer | interop.Reference<any> | null | null>, oldOutValue: interop.Pointer | interop.Reference<interop.FunctionReference<(p1: typeof NSObject) => interop.Pointer | interop.Reference<any> | null | null>> | ArrayBufferLike | ArrayBufferView): void;

/**
 * @since 2.0
 */
export function objc_setUncaughtExceptionHandler(fn: interop.FunctionReference<(p1: any) => void>): interop.FunctionReference<(p1: any) => void>;

/**
 * @since 5.0
 */
export function objc_storeWeak(location: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView, obj: any | null): any | null;

export interface objc_super {
	receiver: any;
	super_class: typeof NSObject;
}
export var objc_super: interop.StructType<objc_super>;

/**
 * @since 2.0
 */
export function objc_sync_enter(obj: any): number;

/**
 * @since 2.0
 */
export function objc_sync_exit(obj: any): number;

/**
 * @since 6.0
 */
export function objc_terminate(): void;

/**
 * @since 2.0
 */
export function object_copy(obj: any | null, size: number): any | null;

/**
 * @since 2.0
 */
export function object_dispose(obj: any | null): any | null;

/**
 * @since 2.0
 */
export function object_getClass(obj: any | null): typeof NSObject | null;

/**
 * @since 2.0
 */
export function object_getClassName(obj: any | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 2.0
 */
export function object_getIndexedIvars(obj: any | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 2.0
 */
export function object_getInstanceVariable(obj: any | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, outValue: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 2.0
 */
export function object_getIvar(obj: any | null, ivar: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): any | null;

/**
 * @since 8.0
 */
export function object_isClass(obj: any | null): boolean;

/**
 * @since 2.0
 */
export function object_setClass(obj: any | null, cls: typeof NSObject): typeof NSObject | null;

/**
 * @since 2.0
 */
export function object_setInstanceVariable(obj: any | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 10.0
 */
export function object_setInstanceVariableWithStrongDefault(obj: any | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 2.0
 */
export function object_setIvar(obj: any | null, ivar: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, value: any | null): void;

/**
 * @since 10.0
 */
export function object_setIvarWithStrongDefault(obj: any | null, ivar: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, value: any | null): void;

/**
 * @since 4.3
 */
export function property_copyAttributeList(property: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, outCount: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<objc_property_attribute_t> | null;

/**
 * @since 4.3
 */
export function property_copyAttributeValue(property: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, attributeName: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null | null;

/**
 * @since 2.0
 */
export function property_getAttributes(property: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): interop.Pointer | interop.Reference<any> | null | null;

/**
 * @since 2.0
 */
export function property_getName(property: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 4.3
 */
export function protocol_addMethodDescription(proto: any /* Protocol */, name: string, types: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null, isRequiredMethod: boolean, isInstanceMethod: boolean): void;

/**
 * @since 4.3
 */
export function protocol_addProperty(proto: any /* Protocol */, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, attributes: interop.Pointer | interop.Reference<objc_property_attribute_t> | ArrayBufferLike | ArrayBufferView | null, attributeCount: number, isRequiredProperty: boolean, isInstanceProperty: boolean): void;

/**
 * @since 4.3
 */
export function protocol_addProtocol(proto: any /* Protocol */, addition: any /* Protocol */): void;

/**
 * @since 2.0
 */
export function protocol_conformsToProtocol(proto: any /* Protocol */ | null, other: any /* Protocol */ | null): boolean;

/**
 * @since 2.0
 */
export function protocol_copyMethodDescriptionList(proto: any /* Protocol */, isRequiredMethod: boolean, isInstanceMethod: boolean, outCount: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<objc_method_description> | null;

/**
 * @since 2.0
 */
export function protocol_copyPropertyList(proto: any /* Protocol */, outCount: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null;

/**
 * @since 10.0
 */
export function protocol_copyPropertyList2(proto: any /* Protocol */, outCount: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, isRequiredProperty: boolean, isInstanceProperty: boolean): interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null;

/**
 * @since 2.0
 */
export function protocol_copyProtocolList(proto: any /* Protocol */, outCount: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any /* Protocol */> | null;

/**
 * @since 2.0
 */
export function protocol_getMethodDescription(proto: any /* Protocol */, aSel: string, isRequiredMethod: boolean, isInstanceMethod: boolean): objc_method_description;

/**
 * @since 2.0
 */
export function protocol_getName(proto: any /* Protocol */): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 2.0
 */
export function protocol_getProperty(proto: any /* Protocol */, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, isRequiredProperty: boolean, isInstanceProperty: boolean): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 2.0
 */
export function protocol_isEqual(proto: any /* Protocol */ | null, other: any /* Protocol */ | null): boolean;

/**
 * @since 2.0
 */
export function sel_getName(sel: string): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 2.0
 */
export function sel_getUid(str: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): string;

/**
 * @since 2.0
 */
export function sel_isEqual(lhs: string, rhs: string): boolean;

/**
 * @since 2.0
 */
export function sel_isMapped(sel: string): boolean;

/**
 * @since 2.0
 */
export function sel_registerName(str: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): string;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/ObjectiveC": typeof import("ns:native/ios/ObjectiveC");
	}
}

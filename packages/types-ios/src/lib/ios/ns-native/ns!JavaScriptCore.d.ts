/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!CoreGraphics.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/JavaScriptCore" {
import type * as interop from "ns:interop";
import { CGPoint, CGRect, CGSize } from "ns:native/ios/CoreFoundation";
import { NSArray, NSDictionary, NSRange, NSURL } from "ns:native/ios/Foundation";
import { NSObject } from "ns:native/ios/ObjectiveC";
export * from "ns:native/ios/CoreGraphics";
export * from "ns:native/ios/Foundation";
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
 * @since 18.0
 */
export function JSBigIntCreateWithDouble(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, value: number, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 18.0
 */
export function JSBigIntCreateWithInt64(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, integer: number, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 18.0
 */
export function JSBigIntCreateWithString(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, string: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 18.0
 */
export function JSBigIntCreateWithUInt64(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, integer: number, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function JSCheckScriptSyntax(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, script: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, sourceURL: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, startingLineNumber: number, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

export function JSClassCreate(definition: interop.Pointer | interop.Reference<JSClassDefinition> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export interface JSClassDefinition {
	version: number;
	attributes: number;
	className: interop.Pointer | interop.Reference<any> | null;
	parentClass: interop.Pointer | interop.Reference<any> | null;
	staticValues: interop.Pointer | interop.Reference<JSStaticValue> | null;
	staticFunctions: interop.Pointer | interop.Reference<JSStaticFunction> | null;
	initialize: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>;
	finalize: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>;
	hasProperty: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null) => boolean>;
	getProperty: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null, p4: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null) => interop.Pointer | interop.Reference<any> | null>;
	setProperty: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null, p4: interop.Pointer | interop.Reference<any> | null, p5: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null) => boolean>;
	deleteProperty: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null, p4: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null) => boolean>;
	getPropertyNames: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null) => void>;
	callAsFunction: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null, p4: number, p5: interop.Reference<interop.Pointer | interop.Reference<any> | null>, p6: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null) => interop.Pointer | interop.Reference<any> | null>;
	callAsConstructor: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number, p4: interop.Reference<interop.Pointer | interop.Reference<any> | null>, p5: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null) => interop.Pointer | interop.Reference<any> | null>;
	hasInstance: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null, p4: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null) => boolean>;
	convertToType: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: JSType, p4: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null) => interop.Pointer | interop.Reference<any> | null>;
}
export var JSClassDefinition: interop.StructType<JSClassDefinition>;

export function JSClassRelease(jsClass: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function JSClassRetain(jsClass: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 7.0
 */
export class JSContext extends NSObject {

	static contextWithJSGlobalContextRef(jsGlobalContextRef: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): JSContext;

	static currentArguments(): NSArray<any>;

	/**
	 * @since 8.0
	 */
	static currentCallee(): JSValue;

	static currentContext(): JSContext;

	static currentThis(): JSValue;

	readonly JSGlobalContextRef: interop.Pointer | interop.Reference<any> | null;

	exception: JSValue;

	exceptionHandler: (p1: JSContext, p2: JSValue) => void;

	readonly globalObject: JSValue;

	/**
	 * @since 16.4
	 */
	inspectable: boolean;

	/**
	 * @since 8.0
	 */
	name: string;

	readonly virtualMachine: JSVirtualMachine;

	constructor(); // inherited from NSObject

	constructor(o: { virtualMachine: JSVirtualMachine; });

	constructor(args: interop.Args<{}, JSContext.Initializers>);

	evaluateScript(script: string): JSValue;

	/**
	 * @since 8.0
	 */
	evaluateScriptWithSourceURL(script: string, sourceURL: NSURL): JSValue;

	initWithVirtualMachine(virtualMachine: JSVirtualMachine): this;

	objectForKeyedSubscript(key: any): JSValue;

	setObjectForKeyedSubscript(object: any, key: NSObject): void;
}

export namespace JSContext {
	/** The initializer token objects JSContext answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { virtualMachine: JSVirtualMachine; };
}

/**
 * @since 7.0
 */
export function JSContextGetGlobalContext(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function JSContextGetGlobalObject(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 7.0
 */
export function JSContextGetGroup(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 7.0
 */
export function JSContextGroupCreate(): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 7.0
 */
export function JSContextGroupRelease(group: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 */
export function JSContextGroupRetain(group: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function JSEvaluateScript(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, script: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, thisObject: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, sourceURL: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, startingLineNumber: number, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export interface JSExport {
}
export var JSExport: {

	prototype: JSExport;
};

export function JSGarbageCollect(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 8.0
 */
export function JSGlobalContextCopyName(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 7.0
 */
export function JSGlobalContextCreate(globalObjectClass: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 7.0
 */
export function JSGlobalContextCreateInGroup(group: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, globalObjectClass: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 16.4
 */
export function JSGlobalContextIsInspectable(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): boolean;

export function JSGlobalContextRelease(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function JSGlobalContextRetain(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 16.4
 */
export function JSGlobalContextSetInspectable(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, inspectable: boolean): void;

/**
 * @since 8.0
 */
export function JSGlobalContextSetName(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 */
export class JSManagedValue extends NSObject {

	static managedValueWithValue(value: JSValue): JSManagedValue;

	/**
	 * @since 8.0
	 */
	static managedValueWithValueAndOwner(value: JSValue, owner: any): JSManagedValue;

	readonly value: JSValue;

	constructor(); // inherited from NSObject

	constructor(o: { value: JSValue; });

	constructor(args: interop.Args<{}, JSManagedValue.Initializers>);

	initWithValue(value: JSValue): this;
}

export namespace JSManagedValue {
	/** The initializer token objects JSManagedValue answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { value: JSValue; };
}

export function JSObjectCallAsConstructor(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, object: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, argumentCount: number, _arguments: interop.Reference<interop.Pointer | interop.Reference<any> | null>, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function JSObjectCallAsFunction(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, object: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, thisObject: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, argumentCount: number, _arguments: interop.Reference<interop.Pointer | interop.Reference<any> | null>, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function JSObjectCopyPropertyNames(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, object: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function JSObjectDeleteProperty(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, object: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, propertyName: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 13.0
 */
export function JSObjectDeletePropertyForKey(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, object: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, propertyKey: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 10.0
 */
export function JSObjectGetArrayBufferByteLength(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, object: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 10.0
 */
export function JSObjectGetArrayBufferBytesPtr(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, object: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function JSObjectGetPrivate(object: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function JSObjectGetProperty(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, object: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, propertyName: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function JSObjectGetPropertyAtIndex(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, object: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, propertyIndex: number, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 13.0
 */
export function JSObjectGetPropertyForKey(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, object: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, propertyKey: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function JSObjectGetPrototype(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, object: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 10.0
 */
export function JSObjectGetTypedArrayBuffer(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, object: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 10.0
 */
export function JSObjectGetTypedArrayByteLength(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, object: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 10.0
 */
export function JSObjectGetTypedArrayByteOffset(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, object: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 10.0
 */
export function JSObjectGetTypedArrayBytesPtr(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, object: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 10.0
 */
export function JSObjectGetTypedArrayLength(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, object: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

export function JSObjectHasProperty(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, object: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, propertyName: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 13.0
 */
export function JSObjectHasPropertyForKey(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, object: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, propertyKey: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

export function JSObjectIsConstructor(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, object: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): boolean;

export function JSObjectIsFunction(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, object: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): boolean;

export function JSObjectMake(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, jsClass: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 7.0
 */
export function JSObjectMakeArray(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, argumentCount: number, _arguments: interop.Reference<interop.Pointer | interop.Reference<any> | null>, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 10.0
 */
export function JSObjectMakeArrayBufferWithBytesNoCopy(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, byteLength: number, bytesDeallocator: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>, deallocatorContext: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function JSObjectMakeConstructor(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, jsClass: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callAsConstructor: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number, p4: interop.Reference<interop.Pointer | interop.Reference<any> | null>, p5: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null) => interop.Pointer | interop.Reference<any> | null>): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 7.0
 */
export function JSObjectMakeDate(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, argumentCount: number, _arguments: interop.Reference<interop.Pointer | interop.Reference<any> | null>, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 13.0
 */
export function JSObjectMakeDeferredPromise(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, resolve: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, reject: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 7.0
 */
export function JSObjectMakeError(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, argumentCount: number, _arguments: interop.Reference<interop.Pointer | interop.Reference<any> | null>, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function JSObjectMakeFunction(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, parameterCount: number, parameterNames: interop.Reference<interop.Pointer | interop.Reference<any> | null>, body: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, sourceURL: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, startingLineNumber: number, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function JSObjectMakeFunctionWithCallback(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callAsFunction: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null, p4: number, p5: interop.Reference<interop.Pointer | interop.Reference<any> | null>, p6: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null) => interop.Pointer | interop.Reference<any> | null>): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 7.0
 */
export function JSObjectMakeRegExp(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, argumentCount: number, _arguments: interop.Reference<interop.Pointer | interop.Reference<any> | null>, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 10.0
 */
export function JSObjectMakeTypedArray(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, arrayType: JSTypedArrayType, length: number, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 10.0
 */
export function JSObjectMakeTypedArrayWithArrayBuffer(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, arrayType: JSTypedArrayType, buffer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 10.0
 */
export function JSObjectMakeTypedArrayWithArrayBufferAndOffset(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, arrayType: JSTypedArrayType, buffer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, byteOffset: number, length: number, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 10.0
 */
export function JSObjectMakeTypedArrayWithBytesNoCopy(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, arrayType: JSTypedArrayType, bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, byteLength: number, bytesDeallocator: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>, deallocatorContext: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function JSObjectSetPrivate(object: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): boolean;

export function JSObjectSetProperty(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, object: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, propertyName: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, attributes: number, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): void;

export function JSObjectSetPropertyAtIndex(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, object: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, propertyIndex: number, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 13.0
 */
export function JSObjectSetPropertyForKey(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, object: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, propertyKey: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, attributes: number, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): void;

export function JSObjectSetPrototype(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, object: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export var JSPropertyDescriptorConfigurableKey: string;

export var JSPropertyDescriptorEnumerableKey: string;

export var JSPropertyDescriptorGetKey: string;

export var JSPropertyDescriptorSetKey: string;

export var JSPropertyDescriptorValueKey: string;

export var JSPropertyDescriptorWritableKey: string;

export function JSPropertyNameAccumulatorAddName(accumulator: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, propertyName: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function JSPropertyNameArrayGetCount(array: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function JSPropertyNameArrayGetNameAtIndex(array: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, index: number): interop.Pointer | interop.Reference<any> | null;

export function JSPropertyNameArrayRelease(array: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function JSPropertyNameArrayRetain(array: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 18.0
 */
export const enum JSRelationCondition {

	kJSRelationConditionUndefined = 0,

	kJSRelationConditionEqual = 1,

	kJSRelationConditionGreaterThan = 2,

	kJSRelationConditionLessThan = 3
}

export interface JSStaticFunction {
	name: interop.Pointer | interop.Reference<any> | null;
	callAsFunction: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null, p4: number, p5: interop.Reference<interop.Pointer | interop.Reference<any> | null>, p6: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null) => interop.Pointer | interop.Reference<any> | null>;
	attributes: number;
}
export var JSStaticFunction: interop.StructType<JSStaticFunction>;

export interface JSStaticValue {
	name: interop.Pointer | interop.Reference<any> | null;
	getProperty: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null, p4: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null) => interop.Pointer | interop.Reference<any> | null>;
	setProperty: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null, p4: interop.Pointer | interop.Reference<any> | null, p5: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null) => boolean>;
	attributes: number;
}
export var JSStaticValue: interop.StructType<JSStaticValue>;

export function JSStringCopyCFString(alloc: any, string: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): string;

export function JSStringCreateWithCFString(string: string): interop.Pointer | interop.Reference<any> | null;

export function JSStringCreateWithCharacters(chars: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, numChars: number): interop.Pointer | interop.Reference<any> | null;

export function JSStringCreateWithUTF8CString(string: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function JSStringGetCharactersPtr(string: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<number> | null;

export function JSStringGetLength(string: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function JSStringGetMaximumUTF8CStringSize(string: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function JSStringGetUTF8CString(string: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, bufferSize: number): number;

export function JSStringIsEqual(a: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, b: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): boolean;

export function JSStringIsEqualToUTF8CString(a: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, b: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): boolean;

export function JSStringRelease(string: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function JSStringRetain(string: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export const enum JSType {

	kJSTypeUndefined = 0,

	kJSTypeNull = 1,

	kJSTypeBoolean = 2,

	kJSTypeNumber = 3,

	kJSTypeString = 4,

	kJSTypeObject = 5,

	kJSTypeSymbol = 6,

	kJSTypeBigInt = 7
}

export const enum JSTypedArrayType {

	kJSTypedArrayTypeInt8Array = 0,

	kJSTypedArrayTypeInt16Array = 1,

	kJSTypedArrayTypeInt32Array = 2,

	kJSTypedArrayTypeUint8Array = 3,

	kJSTypedArrayTypeUint8ClampedArray = 4,

	kJSTypedArrayTypeUint16Array = 5,

	kJSTypedArrayTypeUint32Array = 6,

	kJSTypedArrayTypeFloat32Array = 7,

	kJSTypedArrayTypeFloat64Array = 8,

	kJSTypedArrayTypeArrayBuffer = 9,

	kJSTypedArrayTypeNone = 10,

	kJSTypedArrayTypeBigInt64Array = 11,

	kJSTypedArrayTypeBigUint64Array = 12
}

/**
 * @since 7.0
 */
export class JSValue extends NSObject {

	static valueWithBoolInContext(value: boolean, context: JSContext): JSValue;

	static valueWithDoubleInContext(value: number, context: JSContext): JSValue;

	static valueWithInt32InContext(value: number, context: JSContext): JSValue;

	static valueWithJSValueRefInContext(value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, context: JSContext): JSValue;

	static valueWithNewArrayInContext(context: JSContext): JSValue;

	/**
	 * @since 18.0
	 */
	static valueWithNewBigIntFromDoubleInContext(value: number, context: JSContext): JSValue | null;

	/**
	 * @since 18.0
	 */
	static valueWithNewBigIntFromInt64InContext(int64: number, context: JSContext): JSValue | null;

	/**
	 * @since 18.0
	 */
	static valueWithNewBigIntFromStringInContext(string: string, context: JSContext): JSValue | null;

	/**
	 * @since 18.0
	 */
	static valueWithNewBigIntFromUInt64InContext(uint64: number, context: JSContext): JSValue | null;

	static valueWithNewErrorFromMessageInContext(message: string, context: JSContext): JSValue;

	static valueWithNewObjectInContext(context: JSContext): JSValue;

	/**
	 * @since 13.0
	 */
	static valueWithNewPromiseInContextFromExecutor(context: JSContext, callback: (p1: JSValue, p2: JSValue) => void): JSValue;

	/**
	 * @since 13.0
	 */
	static valueWithNewPromiseRejectedWithReasonInContext(reason: any, context: JSContext): JSValue;

	/**
	 * @since 13.0
	 */
	static valueWithNewPromiseResolvedWithResultInContext(result: any, context: JSContext): JSValue;

	static valueWithNewRegularExpressionFromPatternFlagsInContext(pattern: string, flags: string, context: JSContext): JSValue;

	/**
	 * @since 13.0
	 */
	static valueWithNewSymbolFromDescriptionInContext(description: string, context: JSContext): JSValue;

	static valueWithNullInContext(context: JSContext): JSValue;

	static valueWithObjectInContext(value: any, context: JSContext): JSValue;

	static valueWithPointInContext(point: CGPoint, context: JSContext): JSValue;

	static valueWithRangeInContext(range: NSRange, context: JSContext): JSValue;

	static valueWithRectInContext(rect: CGRect, context: JSContext): JSValue;

	static valueWithSizeInContext(size: CGSize, context: JSContext): JSValue;

	static valueWithUInt32InContext(value: number, context: JSContext): JSValue;

	static valueWithUndefinedInContext(context: JSContext): JSValue;

	readonly JSValueRef: interop.Pointer | interop.Reference<any> | null;

	readonly context: JSContext;

	/**
	 * @since 9.0
	 */
	readonly isArray: boolean;

	/**
	 * @since 18.0
	 */
	readonly isBigInt: boolean;

	readonly isBoolean: boolean;

	/**
	 * @since 9.0
	 */
	readonly isDate: boolean;

	readonly isNull: boolean;

	readonly isNumber: boolean;

	readonly isObject: boolean;

	readonly isString: boolean;

	/**
	 * @since 13.0
	 */
	readonly isSymbol: boolean;

	readonly isUndefined: boolean;
	[index: number]: JSValue;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, JSValue.Initializers>);

	callWithArguments(_arguments: NSArray<any> | any[]): JSValue;

	/**
	 * @since 18.0
	 */
	compareDouble(other: number): JSRelationCondition;

	/**
	 * @since 18.0
	 */
	compareInt64(other: number): JSRelationCondition;

	/**
	 * @since 18.0
	 */
	compareJSValue(other: JSValue): JSRelationCondition;

	/**
	 * @since 18.0
	 */
	compareUInt64(other: number): JSRelationCondition;

	constructWithArguments(_arguments: NSArray<any> | any[]): JSValue;

	definePropertyDescriptor(property: any, descriptor: any): void;

	deleteProperty(property: any): boolean;

	hasProperty(property: any): boolean;

	invokeMethodWithArguments(method: string, _arguments: NSArray<any> | any[]): JSValue;

	isEqualToObject(value: any): boolean;

	isEqualWithTypeCoercionToObject(value: any): boolean;

	isInstanceOf(value: any): boolean;

	objectAtIndexedSubscript(index: number): JSValue;

	objectForKeyedSubscript(key: any): JSValue;

	setObjectAtIndexedSubscript(object: any, index: number): void;

	setObjectForKeyedSubscript(object: any, key: any): void;

	setValueAtIndex(value: any, index: number): void;

	setValueForProperty(value: any, property: any): void;

	toArray(): NSArray<any>;

	toBool(): boolean;

	toDate(): Date;

	toDictionary(): NSDictionary<any, any>;

	toDouble(): number;

	toInt32(): number;

	/**
	 * @since 18.0
	 */
	toInt64(): number;

	toNumber(): number;

	toObject(): any;

	toObjectOfClass(expectedClass: typeof NSObject): any;

	toPoint(): CGPoint;

	toRange(): NSRange;

	toRect(): CGRect;

	toSize(): CGSize;

	toString(): string;

	toUInt32(): number;

	/**
	 * @since 18.0
	 */
	toUInt64(): number;

	valueAtIndex(index: number): JSValue;

	valueForProperty(property: any): JSValue;
}

export namespace JSValue {
	/** The initializer token objects JSValue answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 18.0
 */
export function JSValueCompare(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, left: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, right: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): JSRelationCondition;

/**
 * @since 18.0
 */
export function JSValueCompareDouble(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, left: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, right: number, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): JSRelationCondition;

/**
 * @since 18.0
 */
export function JSValueCompareInt64(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, left: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, right: number, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): JSRelationCondition;

/**
 * @since 18.0
 */
export function JSValueCompareUInt64(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, left: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, right: number, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): JSRelationCondition;

/**
 * @since 7.0
 */
export function JSValueCreateJSONString(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, indent: number, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function JSValueGetType(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): JSType;

/**
 * @since 10.0
 */
export function JSValueGetTypedArrayType(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): JSTypedArrayType;

/**
 * @since 9.0
 */
export function JSValueIsArray(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 18.0
 */
export function JSValueIsBigInt(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): boolean;

export function JSValueIsBoolean(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 9.0
 */
export function JSValueIsDate(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): boolean;

export function JSValueIsEqual(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, a: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, b: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

export function JSValueIsInstanceOfConstructor(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, constructor: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

export function JSValueIsNull(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): boolean;

export function JSValueIsNumber(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): boolean;

export function JSValueIsObject(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): boolean;

export function JSValueIsObjectOfClass(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, jsClass: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): boolean;

export function JSValueIsStrictEqual(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, a: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, b: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): boolean;

export function JSValueIsString(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 13.0
 */
export function JSValueIsSymbol(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): boolean;

export function JSValueIsUndefined(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): boolean;

export function JSValueMakeBoolean(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, boolean: boolean): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 7.0
 */
export function JSValueMakeFromJSONString(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, string: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function JSValueMakeNull(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function JSValueMakeNumber(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, number: number): interop.Pointer | interop.Reference<any> | null;

export function JSValueMakeString(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, string: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 13.0
 */
export function JSValueMakeSymbol(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, description: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function JSValueMakeUndefined(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function JSValueProtect(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function JSValueToBoolean(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 18.0
 */
export function JSValueToInt32(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 18.0
 */
export function JSValueToInt64(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

export function JSValueToNumber(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

export function JSValueToObject(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function JSValueToStringCopy(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 18.0
 */
export function JSValueToUInt32(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 18.0
 */
export function JSValueToUInt64(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

export function JSValueUnprotect(ctx: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 7.0
 */
export class JSVirtualMachine extends NSObject {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, JSVirtualMachine.Initializers>);

	addManagedReferenceWithOwner(object: any, owner: any): void;

	removeManagedReferenceWithOwner(object: any, owner: any): void;
}

export namespace JSVirtualMachine {
	/** The initializer token objects JSVirtualMachine answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const kJSClassAttributeNoAutomaticPrototype: number;

export const kJSClassAttributeNone: number;

export var kJSClassDefinitionEmpty: JSClassDefinition;

export const kJSPropertyAttributeDontDelete: number;

export const kJSPropertyAttributeDontEnum: number;

export const kJSPropertyAttributeNone: number;

export const kJSPropertyAttributeReadOnly: number;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/JavaScriptCore": typeof import("ns:native/ios/JavaScriptCore");
	}
}

/**
 * The global `interop`, kept so existing code keeps working. Each member is the
 * module's own object, from `ns:interop`, `ns:interop/ios` or `ns:runtime`, and
 * `types` is one object holding both interop modules' types. New code should
 * import from the modules.
 */
declare namespace interop {
	var Reference: typeof import('ns:interop').Reference;
	var Pointer: typeof import('ns:interop').Pointer;
	var FunctionReference: typeof import('ns:interop').FunctionReference;
	var stringFromCString: typeof import('ns:interop').stringFromCString;
	var handleof: typeof import('ns:interop').handleof;
	var alloc: typeof import('ns:interop').alloc;
	var free: typeof import('ns:interop').free;
	var sizeof: typeof import('ns:interop').sizeof;
	var initializer: typeof import('ns:interop').initializer;
	var adopt: typeof import('ns:interop/ios').adopt;
	var bufferFromData: typeof import('ns:interop/ios').bufferFromData;
	var escapeException: typeof import('ns:runtime').escapeException;
	var setExternalSize: typeof import('ns:runtime').setExternalSize;
	var getExternalSize: typeof import('ns:runtime').getExternalSize;
	var types: typeof import('ns:interop').types & typeof import('ns:interop/ios').types & PlatformTypes;

	/** The typings of a runtime with more types (`pointer` on Linux and HarmonyOS) add them here. */
	interface PlatformTypes {}

	// The modules' types, which the SDK typings' global form names through the global.
	type Pointer = import('ns:interop').Pointer;
	type AdoptedPointer = import('ns:interop').AdoptedPointer;
	type Type<T> = import('ns:interop').Type<T>;
	type StructType<T> = import('ns:interop').StructType<T>;
	type Unmanaged<T> = import('ns:interop').Unmanaged<T>;
	type Reference<T> = import('ns:interop').Reference<T>;
	type FunctionReference<T> = import('ns:interop').FunctionReference<T>;
	type Args<T extends object = {}, I = never> = import('ns:interop').Args<T, I>;
}

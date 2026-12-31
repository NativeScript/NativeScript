/**
 * Additions of the NativeScript Linux runtime (github.com/NativeScript/linux)
 * to the shared `interop` API. C declarations come from the c!*.d.ts files,
 * generated from the runtime's metadata.
 */
/** The Linux `interop.bufferFromData`; with the iOS typings loaded, their one-argument NSData form wins. */
type LinuxBufferFromData = (data: Pointer, length: number, free?: Function) => ArrayBuffer;

declare module interop {
	/**
	 * Zero-copy view of native memory. `free` (e.g. `g_free`) runs when the buffer is collected.
	 */
	function bufferFromData(data: Pointer, length: number, free?: Function): ArrayBuffer;

	/**
	 * C function pointer that calls `func`, cached until `release(func)`.
	 */
	function callback(func: Function, signature: { returns: Type<any>; args: Type<any>[] }): Pointer & FunctionReference<any>;

	/**
	 * NUL-terminated copy of `value`, garbage collected with the returned Pointer.
	 */
	function cstring(value: string): Pointer;

	/**
	 * Frees the C function pointers made for `func`; returns how many were freed.
	 */
	function release(func: Function): number;

	/** The C types this runtime adds to `interop.types`. */
	interface PlatformTypes {
		/** `void *`. */
		readonly pointer: Type<Pointer | null>;
		readonly long: Type<number>;
		readonly longdouble: Type<number>;
		/** A NUL-terminated `char *`. */
		readonly UTF8CString: Type<string | null>;
	}
}

declare module 'ns:interop' {
	interface Pointer {
		/** Whether `other` is the same address. */
		equals(other: Pointer | number | bigint): boolean;
	}
}

declare namespace nativescript {
	/** Keeps the event loop alive (e.g. while waiting on callbacks from other threads). */
	function ref(): void;
	function unref(): void;
}

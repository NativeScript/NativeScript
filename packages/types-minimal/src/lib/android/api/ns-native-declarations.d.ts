declare module "ns:interop" {
	/** The options a native subclass passes on to super() of a class with a no-argument constructor. The runtime's ns:interop typings add its keys. */
	interface ClassOptions { readonly "ns:interop.ClassOptions"?: never }
	/** The options a native subclass passes on to super() of a class without a no-argument constructor: only the ones Java passes when it creates the instance. The runtime's ns:interop typings add its keys. */
	interface NativeOptions { readonly "ns:interop.NativeOptions"?: never }
}

declare module "ns:interop/android" {
	/** A Java array: `ns:interop/android`'s `newJavaArray` creates one, and Java methods take and return them. */
	interface JavaArray<T> extends Record<number, T> { length: number; }
	global {
		namespace androidNative {
			/** @deprecated Use `JavaArray` from `ns:interop/android`. */
			interface Array<T> extends JavaArray<T> {}
		}
	}
}


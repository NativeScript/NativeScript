// Stands in for the global `interop` namespace of types-ios's hand-kept
// interop.d.ts, each member an alias of the ns:interop one.
declare namespace interop {
  type Pointer = import("ns:interop").Pointer;
  type Reference<T> = import("ns:interop").Reference<T>;
  type FunctionReference<T> = import("ns:interop").FunctionReference<T>;
  type StructType<T> = import("ns:interop").StructType<T>;
  type Unmanaged<T> = import("ns:interop").Unmanaged<T>;
  type Args<T extends object = {}, I = never> = import("ns:interop").Args<T, I>;
}

// The androidNative.Array forms older copies of android-declarations.d.ts declare: NativeScript
// core's, and this generator's.
declare module androidNative {	export class Array<T> {	constructor(); length: number; [index: number]: T; } }
declare namespace androidNative {	interface Array<T> extends Record<number, T> { length: number; } }

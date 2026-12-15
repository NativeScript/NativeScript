/// <reference path="./ns!os_object.d.ts" />
declare var OS_object: typeof import("ns:native/ios/os_object").OS_object;
type OS_object = import("ns:native/ios/os_object").OS_object;
declare namespace OS_object { type Initializers = import("ns:native/ios/os_object").OS_object.Initializers; }
declare function os_release(...args: Parameters<typeof import("ns:native/ios/os_object").os_release>): ReturnType<typeof import("ns:native/ios/os_object").os_release>;
declare function os_retain(...args: Parameters<typeof import("ns:native/ios/os_object").os_retain>): ReturnType<typeof import("ns:native/ios/os_object").os_retain>;

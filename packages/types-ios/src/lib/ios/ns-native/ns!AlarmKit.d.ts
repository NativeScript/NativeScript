declare module "ns:native/ios/AlarmKit" {
import type * as interop from "ns:interop";

export var AlarmKitVersionNumber: number;

export var AlarmKitVersionString: interop.Reference<number>;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/AlarmKit": typeof import("ns:native/ios/AlarmKit");
	}
}

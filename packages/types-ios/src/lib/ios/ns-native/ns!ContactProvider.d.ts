declare module "ns:native/ios/ContactProvider" {
import type * as interop from "ns:interop";

export var ContactProviderVersionNumber: number;

export var ContactProviderVersionString: interop.Reference<number>;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/ContactProvider": typeof import("ns:native/ios/ContactProvider");
	}
}

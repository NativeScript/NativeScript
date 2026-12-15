declare module "ns:native/ios/CoreTransferable" {
import type * as interop from "ns:interop";

export var CoreTransferableVersionNumber: number;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/CoreTransferable": typeof import("ns:native/ios/CoreTransferable");
	}
}

declare module "ns:native/ios/ProximityReader" {
import type * as interop from "ns:interop";

export var ProximityReaderVersionNumber: number;

export var ProximityReaderVersionString: interop.Reference<number>;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/ProximityReader": typeof import("ns:native/ios/ProximityReader");
	}
}

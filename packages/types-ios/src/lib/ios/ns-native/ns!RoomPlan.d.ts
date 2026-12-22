declare module "ns:native/ios/RoomPlan" {
import type * as interop from "ns:interop";

export var RoomPlanVersionNumber: number;

export var RoomPlanVersionString: interop.Reference<number>;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/RoomPlan": typeof import("ns:native/ios/RoomPlan");
	}
}

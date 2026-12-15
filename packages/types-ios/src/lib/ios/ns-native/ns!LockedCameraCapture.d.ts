declare module "ns:native/ios/LockedCameraCapture" {
import type * as interop from "ns:interop";

export var LockedCameraCaptureVersionNumber: number;

export var LockedCameraCaptureVersionString: interop.Reference<number>;

export var NSUserActivityTypeLockedCameraCapture: string;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/LockedCameraCapture": typeof import("ns:native/ios/LockedCameraCapture");
	}
}

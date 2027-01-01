declare module "ns:native/ios/Matter" {
import { NSObject } from "ns:native/ios/ObjectiveC";
export class MTRSetupPayload extends NSObject {
	setupPasscode: number;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/Matter": typeof import("ns:native/ios/Matter");
	}
}

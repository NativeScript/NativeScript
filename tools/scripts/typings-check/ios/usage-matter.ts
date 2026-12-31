import { HMAccessorySetupRequest } from "ns:native/ios/HomeKit";
import { MTRSetupPayload } from "ns:native/ios/Matter";

const request = HMAccessorySetupRequest.new();
request.matterPayload = MTRSetupPayload.new();
const passcode: number | undefined = request.matterPayload?.setupPasscode;

export { passcode };

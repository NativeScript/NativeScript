/// <reference path="./ns!DeviceCheck.d.ts" />
declare var DCAppAttestService: typeof import("ns:native/ios/DeviceCheck").DCAppAttestService;
type DCAppAttestService = import("ns:native/ios/DeviceCheck").DCAppAttestService;
declare namespace DCAppAttestService { type Initializers = import("ns:native/ios/DeviceCheck").DCAppAttestService.Initializers; }
declare var DCDevice: typeof import("ns:native/ios/DeviceCheck").DCDevice;
type DCDevice = import("ns:native/ios/DeviceCheck").DCDevice;
declare namespace DCDevice { type Initializers = import("ns:native/ios/DeviceCheck").DCDevice.Initializers; }
declare var DCError: typeof import("ns:native/ios/DeviceCheck").DCError;
type DCError = import("ns:native/ios/DeviceCheck").DCError;
declare namespace DCError { type UnknownSystemFailure = import("ns:native/ios/DeviceCheck").DCError.UnknownSystemFailure; type FeatureUnsupported = import("ns:native/ios/DeviceCheck").DCError.FeatureUnsupported; type InvalidInput = import("ns:native/ios/DeviceCheck").DCError.InvalidInput; type InvalidKey = import("ns:native/ios/DeviceCheck").DCError.InvalidKey; type ServerUnavailable = import("ns:native/ios/DeviceCheck").DCError.ServerUnavailable; }
declare var DCErrorDomain: typeof import("ns:native/ios/DeviceCheck").DCErrorDomain;

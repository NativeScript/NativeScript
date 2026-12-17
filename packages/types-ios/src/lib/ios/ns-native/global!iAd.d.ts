/// <reference path="./ns!iAd.d.ts" />
/// <reference path="./global!Foundation.d.ts" />
declare var ADClient: typeof import("ns:native/ios/iAd").ADClient;
type ADClient = import("ns:native/ios/iAd").ADClient;
declare namespace ADClient { type Initializers = import("ns:native/ios/iAd").ADClient.Initializers; }
declare var ADClientError: typeof import("ns:native/ios/iAd").ADClientError;
type ADClientError = import("ns:native/ios/iAd").ADClientError;
declare namespace ADClientError { type Unknown = import("ns:native/ios/iAd").ADClientError.Unknown; type TrackingRestrictedOrDenied = import("ns:native/ios/iAd").ADClientError.TrackingRestrictedOrDenied; type LimitAdTracking = import("ns:native/ios/iAd").ADClientError.LimitAdTracking; type MissingData = import("ns:native/ios/iAd").ADClientError.MissingData; type CorruptResponse = import("ns:native/ios/iAd").ADClientError.CorruptResponse; type RequestClientError = import("ns:native/ios/iAd").ADClientError.RequestClientError; type RequestServerError = import("ns:native/ios/iAd").ADClientError.RequestServerError; type RequestNetworkError = import("ns:native/ios/iAd").ADClientError.RequestNetworkError; type UnsupportedPlatform = import("ns:native/ios/iAd").ADClientError.UnsupportedPlatform; }
declare var ADClientErrorDomain: typeof import("ns:native/ios/iAd").ADClientErrorDomain;

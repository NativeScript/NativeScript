/// <reference path="./ns!DeviceDiscoveryExtension.d.ts" />
/// <reference path="./global!Network.d.ts" />
/// <reference path="./global!UniformTypeIdentifiers.d.ts" />
declare var DDDevice: typeof import("ns:native/ios/DeviceDiscoveryExtension").DDDevice;
type DDDevice = import("ns:native/ios/DeviceDiscoveryExtension").DDDevice;
declare namespace DDDevice { type Initializers = import("ns:native/ios/DeviceDiscoveryExtension").DDDevice.Initializers; }
declare var DDDeviceCategory: typeof import("ns:native/ios/DeviceDiscoveryExtension").DDDeviceCategory;
type DDDeviceCategory = import("ns:native/ios/DeviceDiscoveryExtension").DDDeviceCategory;
declare namespace DDDeviceCategory { type HiFiSpeaker = import("ns:native/ios/DeviceDiscoveryExtension").DDDeviceCategory.HiFiSpeaker; type HiFiSpeakerMultiple = import("ns:native/ios/DeviceDiscoveryExtension").DDDeviceCategory.HiFiSpeakerMultiple; type TVWithMediaBox = import("ns:native/ios/DeviceDiscoveryExtension").DDDeviceCategory.TVWithMediaBox; type TV = import("ns:native/ios/DeviceDiscoveryExtension").DDDeviceCategory.TV; type LaptopComputer = import("ns:native/ios/DeviceDiscoveryExtension").DDDeviceCategory.LaptopComputer; type DesktopComputer = import("ns:native/ios/DeviceDiscoveryExtension").DDDeviceCategory.DesktopComputer; type AccessorySetup = import("ns:native/ios/DeviceDiscoveryExtension").DDDeviceCategory.AccessorySetup; }
declare function DDDeviceCategoryToString(...args: Parameters<typeof import("ns:native/ios/DeviceDiscoveryExtension").DDDeviceCategoryToString>): ReturnType<typeof import("ns:native/ios/DeviceDiscoveryExtension").DDDeviceCategoryToString>;
declare var DDDeviceEvent: typeof import("ns:native/ios/DeviceDiscoveryExtension").DDDeviceEvent;
type DDDeviceEvent = import("ns:native/ios/DeviceDiscoveryExtension").DDDeviceEvent;
declare namespace DDDeviceEvent { type Initializers = import("ns:native/ios/DeviceDiscoveryExtension").DDDeviceEvent.Initializers; }
declare var DDDeviceMediaPlaybackState: typeof import("ns:native/ios/DeviceDiscoveryExtension").DDDeviceMediaPlaybackState;
type DDDeviceMediaPlaybackState = import("ns:native/ios/DeviceDiscoveryExtension").DDDeviceMediaPlaybackState;
declare namespace DDDeviceMediaPlaybackState { type NoContent = import("ns:native/ios/DeviceDiscoveryExtension").DDDeviceMediaPlaybackState.NoContent; type Paused = import("ns:native/ios/DeviceDiscoveryExtension").DDDeviceMediaPlaybackState.Paused; type Playing = import("ns:native/ios/DeviceDiscoveryExtension").DDDeviceMediaPlaybackState.Playing; }
declare function DDDeviceMediaPlaybackStateToString(...args: Parameters<typeof import("ns:native/ios/DeviceDiscoveryExtension").DDDeviceMediaPlaybackStateToString>): ReturnType<typeof import("ns:native/ios/DeviceDiscoveryExtension").DDDeviceMediaPlaybackStateToString>;
declare var DDDeviceProtocol: typeof import("ns:native/ios/DeviceDiscoveryExtension").DDDeviceProtocol;
type DDDeviceProtocol = import("ns:native/ios/DeviceDiscoveryExtension").DDDeviceProtocol;
declare namespace DDDeviceProtocol { type Invalid = import("ns:native/ios/DeviceDiscoveryExtension").DDDeviceProtocol.Invalid; type DIAL = import("ns:native/ios/DeviceDiscoveryExtension").DDDeviceProtocol.DIAL; }
declare var DDDeviceProtocolStringDIAL: typeof import("ns:native/ios/DeviceDiscoveryExtension").DDDeviceProtocolStringDIAL;
declare var DDDeviceProtocolStringInvalid: typeof import("ns:native/ios/DeviceDiscoveryExtension").DDDeviceProtocolStringInvalid;
declare function DDDeviceProtocolToString(...args: Parameters<typeof import("ns:native/ios/DeviceDiscoveryExtension").DDDeviceProtocolToString>): ReturnType<typeof import("ns:native/ios/DeviceDiscoveryExtension").DDDeviceProtocolToString>;
declare var DDDeviceState: typeof import("ns:native/ios/DeviceDiscoveryExtension").DDDeviceState;
type DDDeviceState = import("ns:native/ios/DeviceDiscoveryExtension").DDDeviceState;
declare namespace DDDeviceState { type Invalid = import("ns:native/ios/DeviceDiscoveryExtension").DDDeviceState.Invalid; type Activating = import("ns:native/ios/DeviceDiscoveryExtension").DDDeviceState.Activating; type Activated = import("ns:native/ios/DeviceDiscoveryExtension").DDDeviceState.Activated; type Authorized = import("ns:native/ios/DeviceDiscoveryExtension").DDDeviceState.Authorized; type Invalidating = import("ns:native/ios/DeviceDiscoveryExtension").DDDeviceState.Invalidating; }
declare function DDDeviceStateToString(...args: Parameters<typeof import("ns:native/ios/DeviceDiscoveryExtension").DDDeviceStateToString>): ReturnType<typeof import("ns:native/ios/DeviceDiscoveryExtension").DDDeviceStateToString>;
declare var DDDeviceSupports: typeof import("ns:native/ios/DeviceDiscoveryExtension").DDDeviceSupports;
type DDDeviceSupports = import("ns:native/ios/DeviceDiscoveryExtension").DDDeviceSupports;
declare namespace DDDeviceSupports { type BluetoothPairingLE = import("ns:native/ios/DeviceDiscoveryExtension").DDDeviceSupports.BluetoothPairingLE; type BluetoothTransportBridging = import("ns:native/ios/DeviceDiscoveryExtension").DDDeviceSupports.BluetoothTransportBridging; type BluetoothHID = import("ns:native/ios/DeviceDiscoveryExtension").DDDeviceSupports.BluetoothHID; }
declare var DDDeviceWiFiAwareServiceRole: typeof import("ns:native/ios/DeviceDiscoveryExtension").DDDeviceWiFiAwareServiceRole;
type DDDeviceWiFiAwareServiceRole = import("ns:native/ios/DeviceDiscoveryExtension").DDDeviceWiFiAwareServiceRole;
declare namespace DDDeviceWiFiAwareServiceRole { type Subscriber = import("ns:native/ios/DeviceDiscoveryExtension").DDDeviceWiFiAwareServiceRole.Subscriber; type Publisher = import("ns:native/ios/DeviceDiscoveryExtension").DDDeviceWiFiAwareServiceRole.Publisher; }
declare var DDDiscoverySession: typeof import("ns:native/ios/DeviceDiscoveryExtension").DDDiscoverySession;
type DDDiscoverySession = import("ns:native/ios/DeviceDiscoveryExtension").DDDiscoverySession;
declare namespace DDDiscoverySession { type Initializers = import("ns:native/ios/DeviceDiscoveryExtension").DDDiscoverySession.Initializers; }
declare var DDErrorCode: typeof import("ns:native/ios/DeviceDiscoveryExtension").DDErrorCode;
type DDErrorCode = import("ns:native/ios/DeviceDiscoveryExtension").DDErrorCode;
declare namespace DDErrorCode { type Success = import("ns:native/ios/DeviceDiscoveryExtension").DDErrorCode.Success; type Unknown = import("ns:native/ios/DeviceDiscoveryExtension").DDErrorCode.Unknown; type BadParameter = import("ns:native/ios/DeviceDiscoveryExtension").DDErrorCode.BadParameter; type Unsupported = import("ns:native/ios/DeviceDiscoveryExtension").DDErrorCode.Unsupported; type Timeout = import("ns:native/ios/DeviceDiscoveryExtension").DDErrorCode.Timeout; type Internal = import("ns:native/ios/DeviceDiscoveryExtension").DDErrorCode.Internal; type MissingEntitlement = import("ns:native/ios/DeviceDiscoveryExtension").DDErrorCode.MissingEntitlement; type Permission = import("ns:native/ios/DeviceDiscoveryExtension").DDErrorCode.Permission; type Next = import("ns:native/ios/DeviceDiscoveryExtension").DDErrorCode.Next; }
declare var DDErrorDomain: typeof import("ns:native/ios/DeviceDiscoveryExtension").DDErrorDomain;
declare var DDEventType: typeof import("ns:native/ios/DeviceDiscoveryExtension").DDEventType;
type DDEventType = import("ns:native/ios/DeviceDiscoveryExtension").DDEventType;
declare namespace DDEventType { type Unknown = import("ns:native/ios/DeviceDiscoveryExtension").DDEventType.Unknown; type DeviceFound = import("ns:native/ios/DeviceDiscoveryExtension").DDEventType.DeviceFound; type DeviceLost = import("ns:native/ios/DeviceDiscoveryExtension").DDEventType.DeviceLost; type DeviceChanged = import("ns:native/ios/DeviceDiscoveryExtension").DDEventType.DeviceChanged; }
declare function DDEventTypeToString(...args: Parameters<typeof import("ns:native/ios/DeviceDiscoveryExtension").DDEventTypeToString>): ReturnType<typeof import("ns:native/ios/DeviceDiscoveryExtension").DDEventTypeToString>;

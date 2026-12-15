/// <reference path="./ns!AccessorySetupKit.d.ts" />
/// <reference path="./global!UIKit.d.ts" />
declare var ASAccessory: typeof import("ns:native/ios/AccessorySetupKit").ASAccessory;
type ASAccessory = import("ns:native/ios/AccessorySetupKit").ASAccessory;
declare namespace ASAccessory { type Initializers = import("ns:native/ios/AccessorySetupKit").ASAccessory.Initializers; }
declare var ASAccessoryEvent: typeof import("ns:native/ios/AccessorySetupKit").ASAccessoryEvent;
type ASAccessoryEvent = import("ns:native/ios/AccessorySetupKit").ASAccessoryEvent;
declare namespace ASAccessoryEvent { type Initializers = import("ns:native/ios/AccessorySetupKit").ASAccessoryEvent.Initializers; }
declare var ASAccessoryEventType: typeof import("ns:native/ios/AccessorySetupKit").ASAccessoryEventType;
type ASAccessoryEventType = import("ns:native/ios/AccessorySetupKit").ASAccessoryEventType;
declare namespace ASAccessoryEventType { type Unknown = import("ns:native/ios/AccessorySetupKit").ASAccessoryEventType.Unknown; type Activated = import("ns:native/ios/AccessorySetupKit").ASAccessoryEventType.Activated; type Invalidated = import("ns:native/ios/AccessorySetupKit").ASAccessoryEventType.Invalidated; type MigrationComplete = import("ns:native/ios/AccessorySetupKit").ASAccessoryEventType.MigrationComplete; type AccessoryAdded = import("ns:native/ios/AccessorySetupKit").ASAccessoryEventType.AccessoryAdded; type AccessoryRemoved = import("ns:native/ios/AccessorySetupKit").ASAccessoryEventType.AccessoryRemoved; type AccessoryChanged = import("ns:native/ios/AccessorySetupKit").ASAccessoryEventType.AccessoryChanged; type AccessoryDiscovered = import("ns:native/ios/AccessorySetupKit").ASAccessoryEventType.AccessoryDiscovered; type PickerDidPresent = import("ns:native/ios/AccessorySetupKit").ASAccessoryEventType.PickerDidPresent; type PickerDidDismiss = import("ns:native/ios/AccessorySetupKit").ASAccessoryEventType.PickerDidDismiss; type PickerSetupBridging = import("ns:native/ios/AccessorySetupKit").ASAccessoryEventType.PickerSetupBridging; type PickerSetupFailed = import("ns:native/ios/AccessorySetupKit").ASAccessoryEventType.PickerSetupFailed; type PickerSetupPairing = import("ns:native/ios/AccessorySetupKit").ASAccessoryEventType.PickerSetupPairing; type PickerSetupRename = import("ns:native/ios/AccessorySetupKit").ASAccessoryEventType.PickerSetupRename; }
declare var ASAccessoryRenameOptions: typeof import("ns:native/ios/AccessorySetupKit").ASAccessoryRenameOptions;
type ASAccessoryRenameOptions = import("ns:native/ios/AccessorySetupKit").ASAccessoryRenameOptions;
declare namespace ASAccessoryRenameOptions { type SSID = import("ns:native/ios/AccessorySetupKit").ASAccessoryRenameOptions.SSID; }
declare var ASAccessorySession: typeof import("ns:native/ios/AccessorySetupKit").ASAccessorySession;
type ASAccessorySession = import("ns:native/ios/AccessorySetupKit").ASAccessorySession;
declare namespace ASAccessorySession { type Initializers = import("ns:native/ios/AccessorySetupKit").ASAccessorySession.Initializers; }
declare var ASAccessorySettings: typeof import("ns:native/ios/AccessorySetupKit").ASAccessorySettings;
type ASAccessorySettings = import("ns:native/ios/AccessorySetupKit").ASAccessorySettings;
declare namespace ASAccessorySettings { type Initializers = import("ns:native/ios/AccessorySetupKit").ASAccessorySettings.Initializers; }
declare var ASAccessoryState: typeof import("ns:native/ios/AccessorySetupKit").ASAccessoryState;
type ASAccessoryState = import("ns:native/ios/AccessorySetupKit").ASAccessoryState;
declare namespace ASAccessoryState { type Unauthorized = import("ns:native/ios/AccessorySetupKit").ASAccessoryState.Unauthorized; type AwaitingAuthorization = import("ns:native/ios/AccessorySetupKit").ASAccessoryState.AwaitingAuthorization; type Authorized = import("ns:native/ios/AccessorySetupKit").ASAccessoryState.Authorized; }
declare var ASAccessorySupportOptions: typeof import("ns:native/ios/AccessorySetupKit").ASAccessorySupportOptions;
type ASAccessorySupportOptions = import("ns:native/ios/AccessorySetupKit").ASAccessorySupportOptions;
declare namespace ASAccessorySupportOptions { type BluetoothPairingLE = import("ns:native/ios/AccessorySetupKit").ASAccessorySupportOptions.BluetoothPairingLE; type BluetoothTransportBridging = import("ns:native/ios/AccessorySetupKit").ASAccessorySupportOptions.BluetoothTransportBridging; type BluetoothHID = import("ns:native/ios/AccessorySetupKit").ASAccessorySupportOptions.BluetoothHID; }
declare var ASDiscoveredAccessory: typeof import("ns:native/ios/AccessorySetupKit").ASDiscoveredAccessory;
type ASDiscoveredAccessory = import("ns:native/ios/AccessorySetupKit").ASDiscoveredAccessory;
declare namespace ASDiscoveredAccessory { type Initializers = import("ns:native/ios/AccessorySetupKit").ASDiscoveredAccessory.Initializers; }
declare var ASDiscoveredDisplayItem: typeof import("ns:native/ios/AccessorySetupKit").ASDiscoveredDisplayItem;
type ASDiscoveredDisplayItem = import("ns:native/ios/AccessorySetupKit").ASDiscoveredDisplayItem;
declare namespace ASDiscoveredDisplayItem { type Initializers = import("ns:native/ios/AccessorySetupKit").ASDiscoveredDisplayItem.Initializers; }
declare var ASDiscoveryDescriptor: typeof import("ns:native/ios/AccessorySetupKit").ASDiscoveryDescriptor;
type ASDiscoveryDescriptor = import("ns:native/ios/AccessorySetupKit").ASDiscoveryDescriptor;
declare namespace ASDiscoveryDescriptor { type Initializers = import("ns:native/ios/AccessorySetupKit").ASDiscoveryDescriptor.Initializers; }
declare var ASDiscoveryDescriptorRange: typeof import("ns:native/ios/AccessorySetupKit").ASDiscoveryDescriptorRange;
type ASDiscoveryDescriptorRange = import("ns:native/ios/AccessorySetupKit").ASDiscoveryDescriptorRange;
declare namespace ASDiscoveryDescriptorRange { type Default = import("ns:native/ios/AccessorySetupKit").ASDiscoveryDescriptorRange.Default; type Immediate = import("ns:native/ios/AccessorySetupKit").ASDiscoveryDescriptorRange.Immediate; }
declare var ASDiscoveryDescriptorWiFiAwareServiceRole: typeof import("ns:native/ios/AccessorySetupKit").ASDiscoveryDescriptorWiFiAwareServiceRole;
type ASDiscoveryDescriptorWiFiAwareServiceRole = import("ns:native/ios/AccessorySetupKit").ASDiscoveryDescriptorWiFiAwareServiceRole;
declare namespace ASDiscoveryDescriptorWiFiAwareServiceRole { type Subscriber = import("ns:native/ios/AccessorySetupKit").ASDiscoveryDescriptorWiFiAwareServiceRole.Subscriber; type Publisher = import("ns:native/ios/AccessorySetupKit").ASDiscoveryDescriptorWiFiAwareServiceRole.Publisher; }
declare var ASErrorCode: typeof import("ns:native/ios/AccessorySetupKit").ASErrorCode;
type ASErrorCode = import("ns:native/ios/AccessorySetupKit").ASErrorCode;
declare namespace ASErrorCode { type Success = import("ns:native/ios/AccessorySetupKit").ASErrorCode.Success; type Unknown = import("ns:native/ios/AccessorySetupKit").ASErrorCode.Unknown; type ActivationFailed = import("ns:native/ios/AccessorySetupKit").ASErrorCode.ActivationFailed; type ConnectionFailed = import("ns:native/ios/AccessorySetupKit").ASErrorCode.ConnectionFailed; type DiscoveryTimeout = import("ns:native/ios/AccessorySetupKit").ASErrorCode.DiscoveryTimeout; type ExtensionNotFound = import("ns:native/ios/AccessorySetupKit").ASErrorCode.ExtensionNotFound; type Invalidated = import("ns:native/ios/AccessorySetupKit").ASErrorCode.Invalidated; type InvalidRequest = import("ns:native/ios/AccessorySetupKit").ASErrorCode.InvalidRequest; type PickerAlreadyActive = import("ns:native/ios/AccessorySetupKit").ASErrorCode.PickerAlreadyActive; type PickerRestricted = import("ns:native/ios/AccessorySetupKit").ASErrorCode.PickerRestricted; type UserCancelled = import("ns:native/ios/AccessorySetupKit").ASErrorCode.UserCancelled; type UserRestricted = import("ns:native/ios/AccessorySetupKit").ASErrorCode.UserRestricted; }
declare var ASErrorDomain: typeof import("ns:native/ios/AccessorySetupKit").ASErrorDomain;
declare var ASMigrationDisplayItem: typeof import("ns:native/ios/AccessorySetupKit").ASMigrationDisplayItem;
type ASMigrationDisplayItem = import("ns:native/ios/AccessorySetupKit").ASMigrationDisplayItem;
declare namespace ASMigrationDisplayItem { type Initializers = import("ns:native/ios/AccessorySetupKit").ASMigrationDisplayItem.Initializers; }
declare var ASPickerDisplayItem: typeof import("ns:native/ios/AccessorySetupKit").ASPickerDisplayItem;
type ASPickerDisplayItem = import("ns:native/ios/AccessorySetupKit").ASPickerDisplayItem;
declare namespace ASPickerDisplayItem { type Initializers = import("ns:native/ios/AccessorySetupKit").ASPickerDisplayItem.Initializers; }
declare var ASPickerDisplayItemSetupOptions: typeof import("ns:native/ios/AccessorySetupKit").ASPickerDisplayItemSetupOptions;
type ASPickerDisplayItemSetupOptions = import("ns:native/ios/AccessorySetupKit").ASPickerDisplayItemSetupOptions;
declare namespace ASPickerDisplayItemSetupOptions { type Rename = import("ns:native/ios/AccessorySetupKit").ASPickerDisplayItemSetupOptions.Rename; type ConfirmAuthorization = import("ns:native/ios/AccessorySetupKit").ASPickerDisplayItemSetupOptions.ConfirmAuthorization; type FinishInApp = import("ns:native/ios/AccessorySetupKit").ASPickerDisplayItemSetupOptions.FinishInApp; }
declare var ASPickerDisplaySettings: typeof import("ns:native/ios/AccessorySetupKit").ASPickerDisplaySettings;
type ASPickerDisplaySettings = import("ns:native/ios/AccessorySetupKit").ASPickerDisplaySettings;
declare namespace ASPickerDisplaySettings { type Initializers = import("ns:native/ios/AccessorySetupKit").ASPickerDisplaySettings.Initializers; }
declare var ASPickerDisplaySettingsDiscoveryTimeoutLong: typeof import("ns:native/ios/AccessorySetupKit").ASPickerDisplaySettingsDiscoveryTimeoutLong;
declare var ASPickerDisplaySettingsDiscoveryTimeoutMedium: typeof import("ns:native/ios/AccessorySetupKit").ASPickerDisplaySettingsDiscoveryTimeoutMedium;
declare var ASPickerDisplaySettingsDiscoveryTimeoutShort: typeof import("ns:native/ios/AccessorySetupKit").ASPickerDisplaySettingsDiscoveryTimeoutShort;
declare var ASPickerDisplaySettingsDiscoveryTimeoutUnbounded: typeof import("ns:native/ios/AccessorySetupKit").ASPickerDisplaySettingsDiscoveryTimeoutUnbounded;
declare var ASPickerDisplaySettingsOptions: typeof import("ns:native/ios/AccessorySetupKit").ASPickerDisplaySettingsOptions;
type ASPickerDisplaySettingsOptions = import("ns:native/ios/AccessorySetupKit").ASPickerDisplaySettingsOptions;
declare namespace ASPickerDisplaySettingsOptions { type FilterDiscoveryResults = import("ns:native/ios/AccessorySetupKit").ASPickerDisplaySettingsOptions.FilterDiscoveryResults; }
declare var ASPropertyCompareString: typeof import("ns:native/ios/AccessorySetupKit").ASPropertyCompareString;
type ASPropertyCompareString = import("ns:native/ios/AccessorySetupKit").ASPropertyCompareString;
declare namespace ASPropertyCompareString { type Initializers = import("ns:native/ios/AccessorySetupKit").ASPropertyCompareString.Initializers; }

/// <reference path="./ns!CoreBluetooth.d.ts" />
/// <reference path="./global!Foundation.d.ts" />
declare var CBATTError: typeof import("ns:native/ios/CoreBluetooth").CBATTError;
type CBATTError = import("ns:native/ios/CoreBluetooth").CBATTError;
declare namespace CBATTError { type Success = import("ns:native/ios/CoreBluetooth").CBATTError.Success; type InvalidHandle = import("ns:native/ios/CoreBluetooth").CBATTError.InvalidHandle; type ReadNotPermitted = import("ns:native/ios/CoreBluetooth").CBATTError.ReadNotPermitted; type WriteNotPermitted = import("ns:native/ios/CoreBluetooth").CBATTError.WriteNotPermitted; type InvalidPdu = import("ns:native/ios/CoreBluetooth").CBATTError.InvalidPdu; type InsufficientAuthentication = import("ns:native/ios/CoreBluetooth").CBATTError.InsufficientAuthentication; type RequestNotSupported = import("ns:native/ios/CoreBluetooth").CBATTError.RequestNotSupported; type InvalidOffset = import("ns:native/ios/CoreBluetooth").CBATTError.InvalidOffset; type InsufficientAuthorization = import("ns:native/ios/CoreBluetooth").CBATTError.InsufficientAuthorization; type PrepareQueueFull = import("ns:native/ios/CoreBluetooth").CBATTError.PrepareQueueFull; type AttributeNotFound = import("ns:native/ios/CoreBluetooth").CBATTError.AttributeNotFound; type AttributeNotLong = import("ns:native/ios/CoreBluetooth").CBATTError.AttributeNotLong; type InsufficientEncryptionKeySize = import("ns:native/ios/CoreBluetooth").CBATTError.InsufficientEncryptionKeySize; type InvalidAttributeValueLength = import("ns:native/ios/CoreBluetooth").CBATTError.InvalidAttributeValueLength; type UnlikelyError = import("ns:native/ios/CoreBluetooth").CBATTError.UnlikelyError; type InsufficientEncryption = import("ns:native/ios/CoreBluetooth").CBATTError.InsufficientEncryption; type UnsupportedGroupType = import("ns:native/ios/CoreBluetooth").CBATTError.UnsupportedGroupType; type InsufficientResources = import("ns:native/ios/CoreBluetooth").CBATTError.InsufficientResources; }
declare var CBATTErrorDomain: typeof import("ns:native/ios/CoreBluetooth").CBATTErrorDomain;
declare var CBATTRequest: typeof import("ns:native/ios/CoreBluetooth").CBATTRequest;
type CBATTRequest = import("ns:native/ios/CoreBluetooth").CBATTRequest;
declare namespace CBATTRequest { type Initializers = import("ns:native/ios/CoreBluetooth").CBATTRequest.Initializers; }
declare var CBAdvertisementDataIsConnectable: typeof import("ns:native/ios/CoreBluetooth").CBAdvertisementDataIsConnectable;
declare var CBAdvertisementDataLocalNameKey: typeof import("ns:native/ios/CoreBluetooth").CBAdvertisementDataLocalNameKey;
declare var CBAdvertisementDataManufacturerDataKey: typeof import("ns:native/ios/CoreBluetooth").CBAdvertisementDataManufacturerDataKey;
declare var CBAdvertisementDataOverflowServiceUUIDsKey: typeof import("ns:native/ios/CoreBluetooth").CBAdvertisementDataOverflowServiceUUIDsKey;
declare var CBAdvertisementDataServiceDataKey: typeof import("ns:native/ios/CoreBluetooth").CBAdvertisementDataServiceDataKey;
declare var CBAdvertisementDataServiceUUIDsKey: typeof import("ns:native/ios/CoreBluetooth").CBAdvertisementDataServiceUUIDsKey;
declare var CBAdvertisementDataSolicitedServiceUUIDsKey: typeof import("ns:native/ios/CoreBluetooth").CBAdvertisementDataSolicitedServiceUUIDsKey;
declare var CBAdvertisementDataTxPowerLevelKey: typeof import("ns:native/ios/CoreBluetooth").CBAdvertisementDataTxPowerLevelKey;
declare var CBAttribute: typeof import("ns:native/ios/CoreBluetooth").CBAttribute;
type CBAttribute = import("ns:native/ios/CoreBluetooth").CBAttribute;
declare namespace CBAttribute { type Initializers = import("ns:native/ios/CoreBluetooth").CBAttribute.Initializers; }
declare var CBAttributePermissions: typeof import("ns:native/ios/CoreBluetooth").CBAttributePermissions;
type CBAttributePermissions = import("ns:native/ios/CoreBluetooth").CBAttributePermissions;
declare namespace CBAttributePermissions { type Readable = import("ns:native/ios/CoreBluetooth").CBAttributePermissions.Readable; type Writeable = import("ns:native/ios/CoreBluetooth").CBAttributePermissions.Writeable; type ReadEncryptionRequired = import("ns:native/ios/CoreBluetooth").CBAttributePermissions.ReadEncryptionRequired; type WriteEncryptionRequired = import("ns:native/ios/CoreBluetooth").CBAttributePermissions.WriteEncryptionRequired; }
declare var CBCentral: typeof import("ns:native/ios/CoreBluetooth").CBCentral;
type CBCentral = import("ns:native/ios/CoreBluetooth").CBCentral;
declare namespace CBCentral { type Initializers = import("ns:native/ios/CoreBluetooth").CBCentral.Initializers; }
declare var CBCentralManager: typeof import("ns:native/ios/CoreBluetooth").CBCentralManager;
type CBCentralManager = import("ns:native/ios/CoreBluetooth").CBCentralManager;
declare namespace CBCentralManager { type Initializers = import("ns:native/ios/CoreBluetooth").CBCentralManager.Initializers; }
declare var CBCentralManagerDelegate: typeof import("ns:native/ios/CoreBluetooth").CBCentralManagerDelegate;
type CBCentralManagerDelegate = import("ns:native/ios/CoreBluetooth").CBCentralManagerDelegate;
declare var CBCentralManagerFeature: typeof import("ns:native/ios/CoreBluetooth").CBCentralManagerFeature;
type CBCentralManagerFeature = import("ns:native/ios/CoreBluetooth").CBCentralManagerFeature;
declare namespace CBCentralManagerFeature { type ExtendedScanAndConnect = import("ns:native/ios/CoreBluetooth").CBCentralManagerFeature.ExtendedScanAndConnect; type ChannelSounding = import("ns:native/ios/CoreBluetooth").CBCentralManagerFeature.ChannelSounding; }
declare var CBCentralManagerOptionDeviceAccessForMedia: typeof import("ns:native/ios/CoreBluetooth").CBCentralManagerOptionDeviceAccessForMedia;
declare var CBCentralManagerOptionRestoreIdentifierKey: typeof import("ns:native/ios/CoreBluetooth").CBCentralManagerOptionRestoreIdentifierKey;
declare var CBCentralManagerOptionShowPowerAlertKey: typeof import("ns:native/ios/CoreBluetooth").CBCentralManagerOptionShowPowerAlertKey;
declare var CBCentralManagerRestoredStatePeripheralsKey: typeof import("ns:native/ios/CoreBluetooth").CBCentralManagerRestoredStatePeripheralsKey;
declare var CBCentralManagerRestoredStateScanOptionsKey: typeof import("ns:native/ios/CoreBluetooth").CBCentralManagerRestoredStateScanOptionsKey;
declare var CBCentralManagerRestoredStateScanServicesKey: typeof import("ns:native/ios/CoreBluetooth").CBCentralManagerRestoredStateScanServicesKey;
declare var CBCentralManagerScanOptionAllowDuplicatesKey: typeof import("ns:native/ios/CoreBluetooth").CBCentralManagerScanOptionAllowDuplicatesKey;
declare var CBCentralManagerScanOptionSolicitedServiceUUIDsKey: typeof import("ns:native/ios/CoreBluetooth").CBCentralManagerScanOptionSolicitedServiceUUIDsKey;
declare var CBCentralManagerState: typeof import("ns:native/ios/CoreBluetooth").CBCentralManagerState;
type CBCentralManagerState = import("ns:native/ios/CoreBluetooth").CBCentralManagerState;
declare namespace CBCentralManagerState { type Unknown = import("ns:native/ios/CoreBluetooth").CBCentralManagerState.Unknown; type Resetting = import("ns:native/ios/CoreBluetooth").CBCentralManagerState.Resetting; type Unsupported = import("ns:native/ios/CoreBluetooth").CBCentralManagerState.Unsupported; type Unauthorized = import("ns:native/ios/CoreBluetooth").CBCentralManagerState.Unauthorized; type PoweredOff = import("ns:native/ios/CoreBluetooth").CBCentralManagerState.PoweredOff; type PoweredOn = import("ns:native/ios/CoreBluetooth").CBCentralManagerState.PoweredOn; }
declare var CBChannelSoundingProcedureResults: typeof import("ns:native/ios/CoreBluetooth").CBChannelSoundingProcedureResults;
type CBChannelSoundingProcedureResults = import("ns:native/ios/CoreBluetooth").CBChannelSoundingProcedureResults;
declare namespace CBChannelSoundingProcedureResults { type Initializers = import("ns:native/ios/CoreBluetooth").CBChannelSoundingProcedureResults.Initializers; }
declare var CBChannelSoundingSessionConfiguration: typeof import("ns:native/ios/CoreBluetooth").CBChannelSoundingSessionConfiguration;
type CBChannelSoundingSessionConfiguration = import("ns:native/ios/CoreBluetooth").CBChannelSoundingSessionConfiguration;
declare namespace CBChannelSoundingSessionConfiguration { type Initializers = import("ns:native/ios/CoreBluetooth").CBChannelSoundingSessionConfiguration.Initializers; }
declare var CBChannelSoundingSessionConfigurationRole: typeof import("ns:native/ios/CoreBluetooth").CBChannelSoundingSessionConfigurationRole;
type CBChannelSoundingSessionConfigurationRole = import("ns:native/ios/CoreBluetooth").CBChannelSoundingSessionConfigurationRole;
declare namespace CBChannelSoundingSessionConfigurationRole { type Initiator = import("ns:native/ios/CoreBluetooth").CBChannelSoundingSessionConfigurationRole.Initiator; }
declare var CBCharacteristic: typeof import("ns:native/ios/CoreBluetooth").CBCharacteristic;
type CBCharacteristic = import("ns:native/ios/CoreBluetooth").CBCharacteristic;
declare namespace CBCharacteristic { type Initializers = import("ns:native/ios/CoreBluetooth").CBCharacteristic.Initializers; }
declare var CBCharacteristicProperties: typeof import("ns:native/ios/CoreBluetooth").CBCharacteristicProperties;
type CBCharacteristicProperties = import("ns:native/ios/CoreBluetooth").CBCharacteristicProperties;
declare namespace CBCharacteristicProperties { type PropertyBroadcast = import("ns:native/ios/CoreBluetooth").CBCharacteristicProperties.PropertyBroadcast; type PropertyRead = import("ns:native/ios/CoreBluetooth").CBCharacteristicProperties.PropertyRead; type PropertyWriteWithoutResponse = import("ns:native/ios/CoreBluetooth").CBCharacteristicProperties.PropertyWriteWithoutResponse; type PropertyWrite = import("ns:native/ios/CoreBluetooth").CBCharacteristicProperties.PropertyWrite; type PropertyNotify = import("ns:native/ios/CoreBluetooth").CBCharacteristicProperties.PropertyNotify; type PropertyIndicate = import("ns:native/ios/CoreBluetooth").CBCharacteristicProperties.PropertyIndicate; type PropertyAuthenticatedSignedWrites = import("ns:native/ios/CoreBluetooth").CBCharacteristicProperties.PropertyAuthenticatedSignedWrites; type PropertyExtendedProperties = import("ns:native/ios/CoreBluetooth").CBCharacteristicProperties.PropertyExtendedProperties; type PropertyNotifyEncryptionRequired = import("ns:native/ios/CoreBluetooth").CBCharacteristicProperties.PropertyNotifyEncryptionRequired; type PropertyIndicateEncryptionRequired = import("ns:native/ios/CoreBluetooth").CBCharacteristicProperties.PropertyIndicateEncryptionRequired; }
declare var CBCharacteristicWriteType: typeof import("ns:native/ios/CoreBluetooth").CBCharacteristicWriteType;
type CBCharacteristicWriteType = import("ns:native/ios/CoreBluetooth").CBCharacteristicWriteType;
declare namespace CBCharacteristicWriteType { type WithResponse = import("ns:native/ios/CoreBluetooth").CBCharacteristicWriteType.WithResponse; type WithoutResponse = import("ns:native/ios/CoreBluetooth").CBCharacteristicWriteType.WithoutResponse; }
declare var CBConnectPeripheralOptionEnableAutoReconnect: typeof import("ns:native/ios/CoreBluetooth").CBConnectPeripheralOptionEnableAutoReconnect;
declare var CBConnectPeripheralOptionEnableTransportBridgingKey: typeof import("ns:native/ios/CoreBluetooth").CBConnectPeripheralOptionEnableTransportBridgingKey;
declare var CBConnectPeripheralOptionNotifyOnConnectionKey: typeof import("ns:native/ios/CoreBluetooth").CBConnectPeripheralOptionNotifyOnConnectionKey;
declare var CBConnectPeripheralOptionNotifyOnDisconnectionKey: typeof import("ns:native/ios/CoreBluetooth").CBConnectPeripheralOptionNotifyOnDisconnectionKey;
declare var CBConnectPeripheralOptionNotifyOnNotificationKey: typeof import("ns:native/ios/CoreBluetooth").CBConnectPeripheralOptionNotifyOnNotificationKey;
declare var CBConnectPeripheralOptionRequiresANCS: typeof import("ns:native/ios/CoreBluetooth").CBConnectPeripheralOptionRequiresANCS;
declare var CBConnectPeripheralOptionStartDelayKey: typeof import("ns:native/ios/CoreBluetooth").CBConnectPeripheralOptionStartDelayKey;
declare var CBConnectionEvent: typeof import("ns:native/ios/CoreBluetooth").CBConnectionEvent;
type CBConnectionEvent = import("ns:native/ios/CoreBluetooth").CBConnectionEvent;
declare namespace CBConnectionEvent { type PeerDisconnected = import("ns:native/ios/CoreBluetooth").CBConnectionEvent.PeerDisconnected; type PeerConnected = import("ns:native/ios/CoreBluetooth").CBConnectionEvent.PeerConnected; }
declare var CBConnectionEventMatchingOptionPeripheralUUIDs: typeof import("ns:native/ios/CoreBluetooth").CBConnectionEventMatchingOptionPeripheralUUIDs;
declare var CBConnectionEventMatchingOptionServiceUUIDs: typeof import("ns:native/ios/CoreBluetooth").CBConnectionEventMatchingOptionServiceUUIDs;
declare var CBDescriptor: typeof import("ns:native/ios/CoreBluetooth").CBDescriptor;
type CBDescriptor = import("ns:native/ios/CoreBluetooth").CBDescriptor;
declare namespace CBDescriptor { type Initializers = import("ns:native/ios/CoreBluetooth").CBDescriptor.Initializers; }
declare var CBError: typeof import("ns:native/ios/CoreBluetooth").CBError;
type CBError = import("ns:native/ios/CoreBluetooth").CBError;
declare namespace CBError { type Unknown = import("ns:native/ios/CoreBluetooth").CBError.Unknown; type InvalidParameters = import("ns:native/ios/CoreBluetooth").CBError.InvalidParameters; type InvalidHandle = import("ns:native/ios/CoreBluetooth").CBError.InvalidHandle; type NotConnected = import("ns:native/ios/CoreBluetooth").CBError.NotConnected; type OutOfSpace = import("ns:native/ios/CoreBluetooth").CBError.OutOfSpace; type OperationCancelled = import("ns:native/ios/CoreBluetooth").CBError.OperationCancelled; type ConnectionTimeout = import("ns:native/ios/CoreBluetooth").CBError.ConnectionTimeout; type PeripheralDisconnected = import("ns:native/ios/CoreBluetooth").CBError.PeripheralDisconnected; type UUIDNotAllowed = import("ns:native/ios/CoreBluetooth").CBError.UUIDNotAllowed; type AlreadyAdvertising = import("ns:native/ios/CoreBluetooth").CBError.AlreadyAdvertising; type ConnectionFailed = import("ns:native/ios/CoreBluetooth").CBError.ConnectionFailed; type ConnectionLimitReached = import("ns:native/ios/CoreBluetooth").CBError.ConnectionLimitReached; type UnkownDevice = import("ns:native/ios/CoreBluetooth").CBError.UnkownDevice; type UnknownDevice = import("ns:native/ios/CoreBluetooth").CBError.UnknownDevice; type OperationNotSupported = import("ns:native/ios/CoreBluetooth").CBError.OperationNotSupported; type PeerRemovedPairingInformation = import("ns:native/ios/CoreBluetooth").CBError.PeerRemovedPairingInformation; type EncryptionTimedOut = import("ns:native/ios/CoreBluetooth").CBError.EncryptionTimedOut; type TooManyLEPairedDevices = import("ns:native/ios/CoreBluetooth").CBError.TooManyLEPairedDevices; type LeGattExceededBackgroundNotificationLimit = import("ns:native/ios/CoreBluetooth").CBError.LeGattExceededBackgroundNotificationLimit; type LeGattNearBackgroundNotificationLimit = import("ns:native/ios/CoreBluetooth").CBError.LeGattNearBackgroundNotificationLimit; type ChannelSoundingConfigurationFailed = import("ns:native/ios/CoreBluetooth").CBError.ChannelSoundingConfigurationFailed; type ChannelSoundingProcedureFailed = import("ns:native/ios/CoreBluetooth").CBError.ChannelSoundingProcedureFailed; }
declare var CBErrorDomain: typeof import("ns:native/ios/CoreBluetooth").CBErrorDomain;
declare var CBL2CAPChannel: typeof import("ns:native/ios/CoreBluetooth").CBL2CAPChannel;
type CBL2CAPChannel = import("ns:native/ios/CoreBluetooth").CBL2CAPChannel;
declare namespace CBL2CAPChannel { type Initializers = import("ns:native/ios/CoreBluetooth").CBL2CAPChannel.Initializers; }
declare var CBManager: typeof import("ns:native/ios/CoreBluetooth").CBManager;
type CBManager = import("ns:native/ios/CoreBluetooth").CBManager;
declare namespace CBManager { type Initializers = import("ns:native/ios/CoreBluetooth").CBManager.Initializers; }
declare var CBManagerAuthorization: typeof import("ns:native/ios/CoreBluetooth").CBManagerAuthorization;
type CBManagerAuthorization = import("ns:native/ios/CoreBluetooth").CBManagerAuthorization;
declare namespace CBManagerAuthorization { type NotDetermined = import("ns:native/ios/CoreBluetooth").CBManagerAuthorization.NotDetermined; type Restricted = import("ns:native/ios/CoreBluetooth").CBManagerAuthorization.Restricted; type Denied = import("ns:native/ios/CoreBluetooth").CBManagerAuthorization.Denied; type AllowedAlways = import("ns:native/ios/CoreBluetooth").CBManagerAuthorization.AllowedAlways; }
declare var CBManagerState: typeof import("ns:native/ios/CoreBluetooth").CBManagerState;
type CBManagerState = import("ns:native/ios/CoreBluetooth").CBManagerState;
declare namespace CBManagerState { type Unknown = import("ns:native/ios/CoreBluetooth").CBManagerState.Unknown; type Resetting = import("ns:native/ios/CoreBluetooth").CBManagerState.Resetting; type Unsupported = import("ns:native/ios/CoreBluetooth").CBManagerState.Unsupported; type Unauthorized = import("ns:native/ios/CoreBluetooth").CBManagerState.Unauthorized; type PoweredOff = import("ns:native/ios/CoreBluetooth").CBManagerState.PoweredOff; type PoweredOn = import("ns:native/ios/CoreBluetooth").CBManagerState.PoweredOn; }
declare var CBMutableCharacteristic: typeof import("ns:native/ios/CoreBluetooth").CBMutableCharacteristic;
type CBMutableCharacteristic = import("ns:native/ios/CoreBluetooth").CBMutableCharacteristic;
declare namespace CBMutableCharacteristic { type Initializers = import("ns:native/ios/CoreBluetooth").CBMutableCharacteristic.Initializers; }
declare var CBMutableDescriptor: typeof import("ns:native/ios/CoreBluetooth").CBMutableDescriptor;
type CBMutableDescriptor = import("ns:native/ios/CoreBluetooth").CBMutableDescriptor;
declare namespace CBMutableDescriptor { type Initializers = import("ns:native/ios/CoreBluetooth").CBMutableDescriptor.Initializers; }
declare var CBMutableService: typeof import("ns:native/ios/CoreBluetooth").CBMutableService;
type CBMutableService = import("ns:native/ios/CoreBluetooth").CBMutableService;
declare namespace CBMutableService { type Initializers = import("ns:native/ios/CoreBluetooth").CBMutableService.Initializers; }
declare var CBPeer: typeof import("ns:native/ios/CoreBluetooth").CBPeer;
type CBPeer = import("ns:native/ios/CoreBluetooth").CBPeer;
declare namespace CBPeer { type Initializers = import("ns:native/ios/CoreBluetooth").CBPeer.Initializers; }
declare var CBPeripheral: typeof import("ns:native/ios/CoreBluetooth").CBPeripheral;
type CBPeripheral = import("ns:native/ios/CoreBluetooth").CBPeripheral;
declare namespace CBPeripheral { type Initializers = import("ns:native/ios/CoreBluetooth").CBPeripheral.Initializers; }
declare var CBPeripheralDelegate: typeof import("ns:native/ios/CoreBluetooth").CBPeripheralDelegate;
type CBPeripheralDelegate = import("ns:native/ios/CoreBluetooth").CBPeripheralDelegate;
declare var CBPeripheralManager: typeof import("ns:native/ios/CoreBluetooth").CBPeripheralManager;
type CBPeripheralManager = import("ns:native/ios/CoreBluetooth").CBPeripheralManager;
declare namespace CBPeripheralManager { type Initializers = import("ns:native/ios/CoreBluetooth").CBPeripheralManager.Initializers; }
declare var CBPeripheralManagerAuthorizationStatus: typeof import("ns:native/ios/CoreBluetooth").CBPeripheralManagerAuthorizationStatus;
type CBPeripheralManagerAuthorizationStatus = import("ns:native/ios/CoreBluetooth").CBPeripheralManagerAuthorizationStatus;
declare namespace CBPeripheralManagerAuthorizationStatus { type NotDetermined = import("ns:native/ios/CoreBluetooth").CBPeripheralManagerAuthorizationStatus.NotDetermined; type Restricted = import("ns:native/ios/CoreBluetooth").CBPeripheralManagerAuthorizationStatus.Restricted; type Denied = import("ns:native/ios/CoreBluetooth").CBPeripheralManagerAuthorizationStatus.Denied; type Authorized = import("ns:native/ios/CoreBluetooth").CBPeripheralManagerAuthorizationStatus.Authorized; }
declare var CBPeripheralManagerConnectionLatency: typeof import("ns:native/ios/CoreBluetooth").CBPeripheralManagerConnectionLatency;
type CBPeripheralManagerConnectionLatency = import("ns:native/ios/CoreBluetooth").CBPeripheralManagerConnectionLatency;
declare namespace CBPeripheralManagerConnectionLatency { type Low = import("ns:native/ios/CoreBluetooth").CBPeripheralManagerConnectionLatency.Low; type Medium = import("ns:native/ios/CoreBluetooth").CBPeripheralManagerConnectionLatency.Medium; type High = import("ns:native/ios/CoreBluetooth").CBPeripheralManagerConnectionLatency.High; }
declare var CBPeripheralManagerDelegate: typeof import("ns:native/ios/CoreBluetooth").CBPeripheralManagerDelegate;
type CBPeripheralManagerDelegate = import("ns:native/ios/CoreBluetooth").CBPeripheralManagerDelegate;
declare var CBPeripheralManagerOptionRestoreIdentifierKey: typeof import("ns:native/ios/CoreBluetooth").CBPeripheralManagerOptionRestoreIdentifierKey;
declare var CBPeripheralManagerOptionShowPowerAlertKey: typeof import("ns:native/ios/CoreBluetooth").CBPeripheralManagerOptionShowPowerAlertKey;
declare var CBPeripheralManagerRestoredStateAdvertisementDataKey: typeof import("ns:native/ios/CoreBluetooth").CBPeripheralManagerRestoredStateAdvertisementDataKey;
declare var CBPeripheralManagerRestoredStateServicesKey: typeof import("ns:native/ios/CoreBluetooth").CBPeripheralManagerRestoredStateServicesKey;
declare var CBPeripheralManagerState: typeof import("ns:native/ios/CoreBluetooth").CBPeripheralManagerState;
type CBPeripheralManagerState = import("ns:native/ios/CoreBluetooth").CBPeripheralManagerState;
declare namespace CBPeripheralManagerState { type Unknown = import("ns:native/ios/CoreBluetooth").CBPeripheralManagerState.Unknown; type Resetting = import("ns:native/ios/CoreBluetooth").CBPeripheralManagerState.Resetting; type Unsupported = import("ns:native/ios/CoreBluetooth").CBPeripheralManagerState.Unsupported; type Unauthorized = import("ns:native/ios/CoreBluetooth").CBPeripheralManagerState.Unauthorized; type PoweredOff = import("ns:native/ios/CoreBluetooth").CBPeripheralManagerState.PoweredOff; type PoweredOn = import("ns:native/ios/CoreBluetooth").CBPeripheralManagerState.PoweredOn; }
declare var CBPeripheralState: typeof import("ns:native/ios/CoreBluetooth").CBPeripheralState;
type CBPeripheralState = import("ns:native/ios/CoreBluetooth").CBPeripheralState;
declare namespace CBPeripheralState { type Disconnected = import("ns:native/ios/CoreBluetooth").CBPeripheralState.Disconnected; type Connecting = import("ns:native/ios/CoreBluetooth").CBPeripheralState.Connecting; type Connected = import("ns:native/ios/CoreBluetooth").CBPeripheralState.Connected; type Disconnecting = import("ns:native/ios/CoreBluetooth").CBPeripheralState.Disconnecting; }
declare var CBService: typeof import("ns:native/ios/CoreBluetooth").CBService;
type CBService = import("ns:native/ios/CoreBluetooth").CBService;
declare namespace CBService { type Initializers = import("ns:native/ios/CoreBluetooth").CBService.Initializers; }
declare var CBUUID: typeof import("ns:native/ios/CoreBluetooth").CBUUID;
type CBUUID = import("ns:native/ios/CoreBluetooth").CBUUID;
declare namespace CBUUID { type Initializers = import("ns:native/ios/CoreBluetooth").CBUUID.Initializers; }
declare var CBUUIDCharacteristicAggregateFormatString: typeof import("ns:native/ios/CoreBluetooth").CBUUIDCharacteristicAggregateFormatString;
declare var CBUUIDCharacteristicExtendedPropertiesString: typeof import("ns:native/ios/CoreBluetooth").CBUUIDCharacteristicExtendedPropertiesString;
declare var CBUUIDCharacteristicFormatString: typeof import("ns:native/ios/CoreBluetooth").CBUUIDCharacteristicFormatString;
declare var CBUUIDCharacteristicObservationScheduleString: typeof import("ns:native/ios/CoreBluetooth").CBUUIDCharacteristicObservationScheduleString;
declare var CBUUIDCharacteristicUserDescriptionString: typeof import("ns:native/ios/CoreBluetooth").CBUUIDCharacteristicUserDescriptionString;
declare var CBUUIDCharacteristicValidRangeString: typeof import("ns:native/ios/CoreBluetooth").CBUUIDCharacteristicValidRangeString;
declare var CBUUIDClientCharacteristicConfigurationString: typeof import("ns:native/ios/CoreBluetooth").CBUUIDClientCharacteristicConfigurationString;
declare var CBUUIDL2CAPPSMCharacteristicString: typeof import("ns:native/ios/CoreBluetooth").CBUUIDL2CAPPSMCharacteristicString;
declare var CBUUIDServerCharacteristicConfigurationString: typeof import("ns:native/ios/CoreBluetooth").CBUUIDServerCharacteristicConfigurationString;

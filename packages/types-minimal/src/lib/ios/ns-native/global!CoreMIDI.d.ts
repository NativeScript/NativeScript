/// <reference path="./ns!CoreMIDI.d.ts" />
/// <reference path="./global!Foundation.d.ts" />
declare var MIDI2DeviceInfo: typeof import("ns:native/ios/CoreMIDI").MIDI2DeviceInfo;
type MIDI2DeviceInfo = import("ns:native/ios/CoreMIDI").MIDI2DeviceInfo;
declare namespace MIDI2DeviceInfo { type Initializers = import("ns:native/ios/CoreMIDI").MIDI2DeviceInfo.Initializers; }
declare var MIDI2DeviceManufacturer: typeof import("ns:native/ios/CoreMIDI").MIDI2DeviceManufacturer;
type MIDI2DeviceManufacturer = import("ns:native/ios/CoreMIDI").MIDI2DeviceManufacturer;
declare var MIDI2DeviceRevisionLevel: typeof import("ns:native/ios/CoreMIDI").MIDI2DeviceRevisionLevel;
type MIDI2DeviceRevisionLevel = import("ns:native/ios/CoreMIDI").MIDI2DeviceRevisionLevel;
declare function MIDIBluetoothDriverActivateAllConnections(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIBluetoothDriverActivateAllConnections>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIBluetoothDriverActivateAllConnections>;
declare function MIDIBluetoothDriverDisconnect(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIBluetoothDriverDisconnect>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIBluetoothDriverDisconnect>;
declare var MIDICICategoryOptions: typeof import("ns:native/ios/CoreMIDI").MIDICICategoryOptions;
type MIDICICategoryOptions = import("ns:native/ios/CoreMIDI").MIDICICategoryOptions;
declare namespace MIDICICategoryOptions { type kMIDICICategoryOptionsProtocolNegotiation = import("ns:native/ios/CoreMIDI").MIDICICategoryOptions.kMIDICICategoryOptionsProtocolNegotiation; type kMIDICICategoryOptionsProfileConfigurationSupported = import("ns:native/ios/CoreMIDI").MIDICICategoryOptions.kMIDICICategoryOptionsProfileConfigurationSupported; type kMIDICICategoryOptionsPropertyExchangeSupported = import("ns:native/ios/CoreMIDI").MIDICICategoryOptions.kMIDICICategoryOptionsPropertyExchangeSupported; type kMIDICICategoryOptionsProcessInquirySupported = import("ns:native/ios/CoreMIDI").MIDICICategoryOptions.kMIDICICategoryOptionsProcessInquirySupported; }
declare var MIDICIDevice: typeof import("ns:native/ios/CoreMIDI").MIDICIDevice;
type MIDICIDevice = import("ns:native/ios/CoreMIDI").MIDICIDevice;
declare namespace MIDICIDevice { type Initializers = import("ns:native/ios/CoreMIDI").MIDICIDevice.Initializers; }
declare var MIDICIDeviceIdentification: typeof import("ns:native/ios/CoreMIDI").MIDICIDeviceIdentification;
type MIDICIDeviceIdentification = import("ns:native/ios/CoreMIDI").MIDICIDeviceIdentification;
declare var MIDICIDeviceInfo: typeof import("ns:native/ios/CoreMIDI").MIDICIDeviceInfo;
type MIDICIDeviceInfo = import("ns:native/ios/CoreMIDI").MIDICIDeviceInfo;
declare namespace MIDICIDeviceInfo { type Initializers = import("ns:native/ios/CoreMIDI").MIDICIDeviceInfo.Initializers; }
declare var MIDICIDeviceManager: typeof import("ns:native/ios/CoreMIDI").MIDICIDeviceManager;
type MIDICIDeviceManager = import("ns:native/ios/CoreMIDI").MIDICIDeviceManager;
declare namespace MIDICIDeviceManager { type Initializers = import("ns:native/ios/CoreMIDI").MIDICIDeviceManager.Initializers; }
declare var MIDICIDeviceObjectKey: typeof import("ns:native/ios/CoreMIDI").MIDICIDeviceObjectKey;
declare var MIDICIDeviceType: typeof import("ns:native/ios/CoreMIDI").MIDICIDeviceType;
type MIDICIDeviceType = import("ns:native/ios/CoreMIDI").MIDICIDeviceType;
declare namespace MIDICIDeviceType { type kMIDICIDeviceTypeUnknown = import("ns:native/ios/CoreMIDI").MIDICIDeviceType.kMIDICIDeviceTypeUnknown; type kMIDICIDeviceTypeLegacyMIDI1 = import("ns:native/ios/CoreMIDI").MIDICIDeviceType.kMIDICIDeviceTypeLegacyMIDI1; type kMIDICIDeviceTypeVirtual = import("ns:native/ios/CoreMIDI").MIDICIDeviceType.kMIDICIDeviceTypeVirtual; type kMIDICIDeviceTypeUSBMIDI = import("ns:native/ios/CoreMIDI").MIDICIDeviceType.kMIDICIDeviceTypeUSBMIDI; }
declare var MIDICIDeviceWasAddedNotification: typeof import("ns:native/ios/CoreMIDI").MIDICIDeviceWasAddedNotification;
declare var MIDICIDeviceWasRemovedNotification: typeof import("ns:native/ios/CoreMIDI").MIDICIDeviceWasRemovedNotification;
declare var MIDICIDiscoveredNode: typeof import("ns:native/ios/CoreMIDI").MIDICIDiscoveredNode;
type MIDICIDiscoveredNode = import("ns:native/ios/CoreMIDI").MIDICIDiscoveredNode;
declare namespace MIDICIDiscoveredNode { type Initializers = import("ns:native/ios/CoreMIDI").MIDICIDiscoveredNode.Initializers; }
declare var MIDICIDiscoveryManager: typeof import("ns:native/ios/CoreMIDI").MIDICIDiscoveryManager;
type MIDICIDiscoveryManager = import("ns:native/ios/CoreMIDI").MIDICIDiscoveryManager;
declare namespace MIDICIDiscoveryManager { type Initializers = import("ns:native/ios/CoreMIDI").MIDICIDiscoveryManager.Initializers; }
declare var MIDICIManagementMessageType: typeof import("ns:native/ios/CoreMIDI").MIDICIManagementMessageType;
type MIDICIManagementMessageType = import("ns:native/ios/CoreMIDI").MIDICIManagementMessageType;
declare namespace MIDICIManagementMessageType { type kMIDICIManagementMessageTypeDiscovery = import("ns:native/ios/CoreMIDI").MIDICIManagementMessageType.kMIDICIManagementMessageTypeDiscovery; type kMIDICIManagementMessageTypeReplyToDiscovery = import("ns:native/ios/CoreMIDI").MIDICIManagementMessageType.kMIDICIManagementMessageTypeReplyToDiscovery; type kMIDICIManagementMessageTypeInquiryEndpointInformation = import("ns:native/ios/CoreMIDI").MIDICIManagementMessageType.kMIDICIManagementMessageTypeInquiryEndpointInformation; type kMIDICIManagementMessageTypeReplyToEndpointInformation = import("ns:native/ios/CoreMIDI").MIDICIManagementMessageType.kMIDICIManagementMessageTypeReplyToEndpointInformation; type kMIDICIManagementMessageTypeMIDICIACK = import("ns:native/ios/CoreMIDI").MIDICIManagementMessageType.kMIDICIManagementMessageTypeMIDICIACK; type kMIDICIManagementMessageTypeInvalidateMUID = import("ns:native/ios/CoreMIDI").MIDICIManagementMessageType.kMIDICIManagementMessageTypeInvalidateMUID; type kMIDICIManagementMessageTypeMIDICINAK = import("ns:native/ios/CoreMIDI").MIDICIManagementMessageType.kMIDICIManagementMessageTypeMIDICINAK; }
declare var MIDICIProcessInquiryMessageType: typeof import("ns:native/ios/CoreMIDI").MIDICIProcessInquiryMessageType;
type MIDICIProcessInquiryMessageType = import("ns:native/ios/CoreMIDI").MIDICIProcessInquiryMessageType;
declare namespace MIDICIProcessInquiryMessageType { type kMIDICIProcessInquiryMessageTypeInquiryProcessInquiryCapabilities = import("ns:native/ios/CoreMIDI").MIDICIProcessInquiryMessageType.kMIDICIProcessInquiryMessageTypeInquiryProcessInquiryCapabilities; type kMIDICIProcessInquiryMessageTypeReplyToProcessInquiryCapabilities = import("ns:native/ios/CoreMIDI").MIDICIProcessInquiryMessageType.kMIDICIProcessInquiryMessageTypeReplyToProcessInquiryCapabilities; type kMIDICIProcessInquiryMessageTypeInquiryMIDIMessageReport = import("ns:native/ios/CoreMIDI").MIDICIProcessInquiryMessageType.kMIDICIProcessInquiryMessageTypeInquiryMIDIMessageReport; type kMIDICIProcessInquiryMessageTypeReplyToMIDIMessageReport = import("ns:native/ios/CoreMIDI").MIDICIProcessInquiryMessageType.kMIDICIProcessInquiryMessageTypeReplyToMIDIMessageReport; type kMIDICIProcessInquiryMessageTypeEndOfMIDIMessageReport = import("ns:native/ios/CoreMIDI").MIDICIProcessInquiryMessageType.kMIDICIProcessInquiryMessageTypeEndOfMIDIMessageReport; }
declare var MIDICIProfile: typeof import("ns:native/ios/CoreMIDI").MIDICIProfile;
type MIDICIProfile = import("ns:native/ios/CoreMIDI").MIDICIProfile;
declare namespace MIDICIProfile { type Initializers = import("ns:native/ios/CoreMIDI").MIDICIProfile.Initializers; }
declare var MIDICIProfileIDManufacturerSpecific: typeof import("ns:native/ios/CoreMIDI").MIDICIProfileIDManufacturerSpecific;
type MIDICIProfileIDManufacturerSpecific = import("ns:native/ios/CoreMIDI").MIDICIProfileIDManufacturerSpecific;
declare var MIDICIProfileIDStandard: typeof import("ns:native/ios/CoreMIDI").MIDICIProfileIDStandard;
type MIDICIProfileIDStandard = import("ns:native/ios/CoreMIDI").MIDICIProfileIDStandard;
declare var MIDICIProfileMessageType: typeof import("ns:native/ios/CoreMIDI").MIDICIProfileMessageType;
type MIDICIProfileMessageType = import("ns:native/ios/CoreMIDI").MIDICIProfileMessageType;
declare namespace MIDICIProfileMessageType { type kMIDICIProfileMessageTypeProfileInquiry = import("ns:native/ios/CoreMIDI").MIDICIProfileMessageType.kMIDICIProfileMessageTypeProfileInquiry; type kMIDICIProfileMessageTypeReplyToProfileInquiry = import("ns:native/ios/CoreMIDI").MIDICIProfileMessageType.kMIDICIProfileMessageTypeReplyToProfileInquiry; type kMIDICIProfileMessageTypeSetProfileOn = import("ns:native/ios/CoreMIDI").MIDICIProfileMessageType.kMIDICIProfileMessageTypeSetProfileOn; type kMIDICIProfileMessageTypeSetProfileOff = import("ns:native/ios/CoreMIDI").MIDICIProfileMessageType.kMIDICIProfileMessageTypeSetProfileOff; type kMIDICIProfileMessageTypeProfileEnabledReport = import("ns:native/ios/CoreMIDI").MIDICIProfileMessageType.kMIDICIProfileMessageTypeProfileEnabledReport; type kMIDICIProfileMessageTypeProfileDisabledReport = import("ns:native/ios/CoreMIDI").MIDICIProfileMessageType.kMIDICIProfileMessageTypeProfileDisabledReport; type kMIDICIProfileMessageTypeProfileAdded = import("ns:native/ios/CoreMIDI").MIDICIProfileMessageType.kMIDICIProfileMessageTypeProfileAdded; type kMIDICIProfileMessageTypeProfileRemoved = import("ns:native/ios/CoreMIDI").MIDICIProfileMessageType.kMIDICIProfileMessageTypeProfileRemoved; type kMIDICIProfileMessageTypeDetailsInquiry = import("ns:native/ios/CoreMIDI").MIDICIProfileMessageType.kMIDICIProfileMessageTypeDetailsInquiry; type kMIDICIProfileMessageTypeReplyToDetailsInquiry = import("ns:native/ios/CoreMIDI").MIDICIProfileMessageType.kMIDICIProfileMessageTypeReplyToDetailsInquiry; type kMIDICIProfileMessageTypeProfileSpecificData = import("ns:native/ios/CoreMIDI").MIDICIProfileMessageType.kMIDICIProfileMessageTypeProfileSpecificData; }
declare var MIDICIProfileObjectKey: typeof import("ns:native/ios/CoreMIDI").MIDICIProfileObjectKey;
declare var MIDICIProfileResponderDelegate: typeof import("ns:native/ios/CoreMIDI").MIDICIProfileResponderDelegate;
type MIDICIProfileResponderDelegate = import("ns:native/ios/CoreMIDI").MIDICIProfileResponderDelegate;
declare var MIDICIProfileState: typeof import("ns:native/ios/CoreMIDI").MIDICIProfileState;
type MIDICIProfileState = import("ns:native/ios/CoreMIDI").MIDICIProfileState;
declare namespace MIDICIProfileState { type Initializers = import("ns:native/ios/CoreMIDI").MIDICIProfileState.Initializers; }
declare var MIDICIProfileType: typeof import("ns:native/ios/CoreMIDI").MIDICIProfileType;
type MIDICIProfileType = import("ns:native/ios/CoreMIDI").MIDICIProfileType;
declare namespace MIDICIProfileType { type kMIDICIProfileTypeSingleChannel = import("ns:native/ios/CoreMIDI").MIDICIProfileType.kMIDICIProfileTypeSingleChannel; type kMIDICIProfileTypeGroup = import("ns:native/ios/CoreMIDI").MIDICIProfileType.kMIDICIProfileTypeGroup; type kMIDICIProfileTypeFunctionBlock = import("ns:native/ios/CoreMIDI").MIDICIProfileType.kMIDICIProfileTypeFunctionBlock; type kMIDICIProfileTypeMultichannel = import("ns:native/ios/CoreMIDI").MIDICIProfileType.kMIDICIProfileTypeMultichannel; }
declare var MIDICIProfileWasRemovedNotification: typeof import("ns:native/ios/CoreMIDI").MIDICIProfileWasRemovedNotification;
declare var MIDICIProfileWasUpdatedNotification: typeof import("ns:native/ios/CoreMIDI").MIDICIProfileWasUpdatedNotification;
declare var MIDICIPropertyExchangeMessageType: typeof import("ns:native/ios/CoreMIDI").MIDICIPropertyExchangeMessageType;
type MIDICIPropertyExchangeMessageType = import("ns:native/ios/CoreMIDI").MIDICIPropertyExchangeMessageType;
declare namespace MIDICIPropertyExchangeMessageType { type kMIDICIPropertyExchangeMessageTypeInquiryPropertyExchangeCapabilities = import("ns:native/ios/CoreMIDI").MIDICIPropertyExchangeMessageType.kMIDICIPropertyExchangeMessageTypeInquiryPropertyExchangeCapabilities; type kMIDICIPropertyExchangeMessageTypeReplyToPropertyExchangeCapabilities = import("ns:native/ios/CoreMIDI").MIDICIPropertyExchangeMessageType.kMIDICIPropertyExchangeMessageTypeReplyToPropertyExchangeCapabilities; type kMIDICIPropertyExchangeMessageTypeInquiryHasPropertyData_Reserved = import("ns:native/ios/CoreMIDI").MIDICIPropertyExchangeMessageType.kMIDICIPropertyExchangeMessageTypeInquiryHasPropertyData_Reserved; type kMIDICIPropertyExchangeMessageTypeInquiryReplyToHasPropertyData_Reserved = import("ns:native/ios/CoreMIDI").MIDICIPropertyExchangeMessageType.kMIDICIPropertyExchangeMessageTypeInquiryReplyToHasPropertyData_Reserved; type kMIDICIPropertyExchangeMessageTypeInquiryGetPropertyData = import("ns:native/ios/CoreMIDI").MIDICIPropertyExchangeMessageType.kMIDICIPropertyExchangeMessageTypeInquiryGetPropertyData; type kMIDICIPropertyExchangeMessageTypeReplyToGetProperty = import("ns:native/ios/CoreMIDI").MIDICIPropertyExchangeMessageType.kMIDICIPropertyExchangeMessageTypeReplyToGetProperty; type kMIDICIPropertyExchangeMessageTypeInquirySetPropertyData = import("ns:native/ios/CoreMIDI").MIDICIPropertyExchangeMessageType.kMIDICIPropertyExchangeMessageTypeInquirySetPropertyData; type kMIDICIPropertyExchangeMessageTypeReplyToSetPropertyData = import("ns:native/ios/CoreMIDI").MIDICIPropertyExchangeMessageType.kMIDICIPropertyExchangeMessageTypeReplyToSetPropertyData; type kMIDICIPropertyExchangeMessageTypeSubscription = import("ns:native/ios/CoreMIDI").MIDICIPropertyExchangeMessageType.kMIDICIPropertyExchangeMessageTypeSubscription; type kMIDICIPropertyExchangeMessageTypeReplyToSubscription = import("ns:native/ios/CoreMIDI").MIDICIPropertyExchangeMessageType.kMIDICIPropertyExchangeMessageTypeReplyToSubscription; type kMIDICIPropertyExchangeMessageTypeNotify = import("ns:native/ios/CoreMIDI").MIDICIPropertyExchangeMessageType.kMIDICIPropertyExchangeMessageTypeNotify; }
declare var MIDICIResponder: typeof import("ns:native/ios/CoreMIDI").MIDICIResponder;
type MIDICIResponder = import("ns:native/ios/CoreMIDI").MIDICIResponder;
declare namespace MIDICIResponder { type Initializers = import("ns:native/ios/CoreMIDI").MIDICIResponder.Initializers; }
declare var MIDICISession: typeof import("ns:native/ios/CoreMIDI").MIDICISession;
type MIDICISession = import("ns:native/ios/CoreMIDI").MIDICISession;
declare namespace MIDICISession { type Initializers = import("ns:native/ios/CoreMIDI").MIDICISession.Initializers; }
declare var MIDICVStatus: typeof import("ns:native/ios/CoreMIDI").MIDICVStatus;
type MIDICVStatus = import("ns:native/ios/CoreMIDI").MIDICVStatus;
declare namespace MIDICVStatus { type kMIDICVStatusNoteOff = import("ns:native/ios/CoreMIDI").MIDICVStatus.kMIDICVStatusNoteOff; type kMIDICVStatusNoteOn = import("ns:native/ios/CoreMIDI").MIDICVStatus.kMIDICVStatusNoteOn; type kMIDICVStatusPolyPressure = import("ns:native/ios/CoreMIDI").MIDICVStatus.kMIDICVStatusPolyPressure; type kMIDICVStatusControlChange = import("ns:native/ios/CoreMIDI").MIDICVStatus.kMIDICVStatusControlChange; type kMIDICVStatusProgramChange = import("ns:native/ios/CoreMIDI").MIDICVStatus.kMIDICVStatusProgramChange; type kMIDICVStatusChannelPressure = import("ns:native/ios/CoreMIDI").MIDICVStatus.kMIDICVStatusChannelPressure; type kMIDICVStatusPitchBend = import("ns:native/ios/CoreMIDI").MIDICVStatus.kMIDICVStatusPitchBend; type kMIDICVStatusRegisteredPNC = import("ns:native/ios/CoreMIDI").MIDICVStatus.kMIDICVStatusRegisteredPNC; type kMIDICVStatusAssignablePNC = import("ns:native/ios/CoreMIDI").MIDICVStatus.kMIDICVStatusAssignablePNC; type kMIDICVStatusRegisteredControl = import("ns:native/ios/CoreMIDI").MIDICVStatus.kMIDICVStatusRegisteredControl; type kMIDICVStatusAssignableControl = import("ns:native/ios/CoreMIDI").MIDICVStatus.kMIDICVStatusAssignableControl; type kMIDICVStatusRelRegisteredControl = import("ns:native/ios/CoreMIDI").MIDICVStatus.kMIDICVStatusRelRegisteredControl; type kMIDICVStatusRelAssignableControl = import("ns:native/ios/CoreMIDI").MIDICVStatus.kMIDICVStatusRelAssignableControl; type kMIDICVStatusPerNotePitchBend = import("ns:native/ios/CoreMIDI").MIDICVStatus.kMIDICVStatusPerNotePitchBend; type kMIDICVStatusPerNoteMgmt = import("ns:native/ios/CoreMIDI").MIDICVStatus.kMIDICVStatusPerNoteMgmt; }
declare var MIDIChannelsWholePort: typeof import("ns:native/ios/CoreMIDI").MIDIChannelsWholePort;
declare function MIDIClientCreate(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIClientCreate>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIClientCreate>;
declare function MIDIClientCreateWithBlock(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIClientCreateWithBlock>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIClientCreateWithBlock>;
declare function MIDIClientDispose(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIClientDispose>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIClientDispose>;
declare var MIDIControlTransform: typeof import("ns:native/ios/CoreMIDI").MIDIControlTransform;
type MIDIControlTransform = import("ns:native/ios/CoreMIDI").MIDIControlTransform;
declare function MIDIDestinationCreate(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIDestinationCreate>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIDestinationCreate>;
declare function MIDIDestinationCreateWithBlock(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIDestinationCreateWithBlock>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIDestinationCreateWithBlock>;
declare function MIDIDestinationCreateWithProtocol(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIDestinationCreateWithProtocol>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIDestinationCreateWithProtocol>;
declare function MIDIDeviceAddEntity(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIDeviceAddEntity>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIDeviceAddEntity>;
declare function MIDIDeviceCreate(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIDeviceCreate>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIDeviceCreate>;
declare function MIDIDeviceDispose(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIDeviceDispose>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIDeviceDispose>;
declare function MIDIDeviceGetEntity(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIDeviceGetEntity>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIDeviceGetEntity>;
declare function MIDIDeviceGetNumberOfEntities(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIDeviceGetNumberOfEntities>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIDeviceGetNumberOfEntities>;
declare function MIDIDeviceListAddDevice(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIDeviceListAddDevice>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIDeviceListAddDevice>;
declare function MIDIDeviceListDispose(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIDeviceListDispose>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIDeviceListDispose>;
declare function MIDIDeviceListGetDevice(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIDeviceListGetDevice>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIDeviceListGetDevice>;
declare function MIDIDeviceListGetNumberOfDevices(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIDeviceListGetNumberOfDevices>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIDeviceListGetNumberOfDevices>;
declare function MIDIDeviceNewEntity(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIDeviceNewEntity>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIDeviceNewEntity>;
declare function MIDIDeviceRemoveEntity(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIDeviceRemoveEntity>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIDeviceRemoveEntity>;
declare var MIDIDriverInterface: typeof import("ns:native/ios/CoreMIDI").MIDIDriverInterface;
type MIDIDriverInterface = import("ns:native/ios/CoreMIDI").MIDIDriverInterface;
declare function MIDIEndpointDispose(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIEndpointDispose>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIEndpointDispose>;
declare function MIDIEndpointGetEntity(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIEndpointGetEntity>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIEndpointGetEntity>;
declare function MIDIEndpointGetRefCons(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIEndpointGetRefCons>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIEndpointGetRefCons>;
declare function MIDIEndpointSetRefCons(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIEndpointSetRefCons>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIEndpointSetRefCons>;
declare function MIDIEntityAddOrRemoveEndpoints(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIEntityAddOrRemoveEndpoints>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIEntityAddOrRemoveEndpoints>;
declare function MIDIEntityGetDestination(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIEntityGetDestination>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIEntityGetDestination>;
declare function MIDIEntityGetDevice(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIEntityGetDevice>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIEntityGetDevice>;
declare function MIDIEntityGetNumberOfDestinations(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIEntityGetNumberOfDestinations>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIEntityGetNumberOfDestinations>;
declare function MIDIEntityGetNumberOfSources(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIEntityGetNumberOfSources>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIEntityGetNumberOfSources>;
declare function MIDIEntityGetSource(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIEntityGetSource>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIEntityGetSource>;
declare var MIDIEventList: typeof import("ns:native/ios/CoreMIDI").MIDIEventList;
type MIDIEventList = import("ns:native/ios/CoreMIDI").MIDIEventList;
declare function MIDIEventListAdd(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIEventListAdd>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIEventListAdd>;
declare function MIDIEventListInit(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIEventListInit>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIEventListInit>;
declare var MIDIEventPacket: typeof import("ns:native/ios/CoreMIDI").MIDIEventPacket;
type MIDIEventPacket = import("ns:native/ios/CoreMIDI").MIDIEventPacket;
declare function MIDIEventPacketSysexBytesForGroup(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIEventPacketSysexBytesForGroup>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIEventPacketSysexBytesForGroup>;
declare function MIDIExternalDeviceCreate(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIExternalDeviceCreate>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIExternalDeviceCreate>;
declare function MIDIFlushOutput(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIFlushOutput>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIFlushOutput>;
declare function MIDIGetDestination(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIGetDestination>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIGetDestination>;
declare function MIDIGetDevice(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIGetDevice>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIGetDevice>;
declare function MIDIGetDriverDeviceList(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIGetDriverDeviceList>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIGetDriverDeviceList>;
declare function MIDIGetDriverIORunLoop(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIGetDriverIORunLoop>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIGetDriverIORunLoop>;
declare function MIDIGetExternalDevice(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIGetExternalDevice>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIGetExternalDevice>;
declare function MIDIGetNumberOfDestinations(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIGetNumberOfDestinations>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIGetNumberOfDestinations>;
declare function MIDIGetNumberOfDevices(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIGetNumberOfDevices>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIGetNumberOfDevices>;
declare function MIDIGetNumberOfExternalDevices(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIGetNumberOfExternalDevices>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIGetNumberOfExternalDevices>;
declare function MIDIGetNumberOfSources(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIGetNumberOfSources>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIGetNumberOfSources>;
declare function MIDIGetSource(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIGetSource>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIGetSource>;
declare var MIDIIOErrorNotification: typeof import("ns:native/ios/CoreMIDI").MIDIIOErrorNotification;
type MIDIIOErrorNotification = import("ns:native/ios/CoreMIDI").MIDIIOErrorNotification;
declare function MIDIInputPortCreate(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIInputPortCreate>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIInputPortCreate>;
declare function MIDIInputPortCreateWithBlock(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIInputPortCreateWithBlock>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIInputPortCreateWithBlock>;
declare function MIDIInputPortCreateWithProtocol(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIInputPortCreateWithProtocol>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIInputPortCreateWithProtocol>;
declare var MIDIMessageType: typeof import("ns:native/ios/CoreMIDI").MIDIMessageType;
type MIDIMessageType = import("ns:native/ios/CoreMIDI").MIDIMessageType;
declare namespace MIDIMessageType { type kMIDIMessageTypeUtility = import("ns:native/ios/CoreMIDI").MIDIMessageType.kMIDIMessageTypeUtility; type kMIDIMessageTypeSystem = import("ns:native/ios/CoreMIDI").MIDIMessageType.kMIDIMessageTypeSystem; type kMIDIMessageTypeChannelVoice1 = import("ns:native/ios/CoreMIDI").MIDIMessageType.kMIDIMessageTypeChannelVoice1; type kMIDIMessageTypeSysEx = import("ns:native/ios/CoreMIDI").MIDIMessageType.kMIDIMessageTypeSysEx; type kMIDIMessageTypeChannelVoice2 = import("ns:native/ios/CoreMIDI").MIDIMessageType.kMIDIMessageTypeChannelVoice2; type kMIDIMessageTypeData128 = import("ns:native/ios/CoreMIDI").MIDIMessageType.kMIDIMessageTypeData128; type kMIDIMessageTypeFlexData = import("ns:native/ios/CoreMIDI").MIDIMessageType.kMIDIMessageTypeFlexData; type kMIDIMessageTypeUnknownF = import("ns:native/ios/CoreMIDI").MIDIMessageType.kMIDIMessageTypeUnknownF; type kMIDIMessageTypeStream = import("ns:native/ios/CoreMIDI").MIDIMessageType.kMIDIMessageTypeStream; type kMIDIMessageTypeInvalid = import("ns:native/ios/CoreMIDI").MIDIMessageType.kMIDIMessageTypeInvalid; }
declare var MIDIMessage_128: typeof import("ns:native/ios/CoreMIDI").MIDIMessage_128;
type MIDIMessage_128 = import("ns:native/ios/CoreMIDI").MIDIMessage_128;
declare var MIDIMessage_64: typeof import("ns:native/ios/CoreMIDI").MIDIMessage_64;
type MIDIMessage_64 = import("ns:native/ios/CoreMIDI").MIDIMessage_64;
declare var MIDIMessage_96: typeof import("ns:native/ios/CoreMIDI").MIDIMessage_96;
type MIDIMessage_96 = import("ns:native/ios/CoreMIDI").MIDIMessage_96;
declare var MIDINetworkBonjourServiceType: typeof import("ns:native/ios/CoreMIDI").MIDINetworkBonjourServiceType;
declare var MIDINetworkConnection: typeof import("ns:native/ios/CoreMIDI").MIDINetworkConnection;
type MIDINetworkConnection = import("ns:native/ios/CoreMIDI").MIDINetworkConnection;
declare namespace MIDINetworkConnection { type Initializers = import("ns:native/ios/CoreMIDI").MIDINetworkConnection.Initializers; }
declare var MIDINetworkConnectionPolicy: typeof import("ns:native/ios/CoreMIDI").MIDINetworkConnectionPolicy;
type MIDINetworkConnectionPolicy = import("ns:native/ios/CoreMIDI").MIDINetworkConnectionPolicy;
declare namespace MIDINetworkConnectionPolicy { type NoOne = import("ns:native/ios/CoreMIDI").MIDINetworkConnectionPolicy.NoOne; type HostsInContactList = import("ns:native/ios/CoreMIDI").MIDINetworkConnectionPolicy.HostsInContactList; type Anyone = import("ns:native/ios/CoreMIDI").MIDINetworkConnectionPolicy.Anyone; }
declare var MIDINetworkHost: typeof import("ns:native/ios/CoreMIDI").MIDINetworkHost;
type MIDINetworkHost = import("ns:native/ios/CoreMIDI").MIDINetworkHost;
declare namespace MIDINetworkHost { type Initializers = import("ns:native/ios/CoreMIDI").MIDINetworkHost.Initializers; }
declare var MIDINetworkNotificationContactsDidChange: typeof import("ns:native/ios/CoreMIDI").MIDINetworkNotificationContactsDidChange;
declare var MIDINetworkNotificationSessionDidChange: typeof import("ns:native/ios/CoreMIDI").MIDINetworkNotificationSessionDidChange;
declare var MIDINetworkSession: typeof import("ns:native/ios/CoreMIDI").MIDINetworkSession;
type MIDINetworkSession = import("ns:native/ios/CoreMIDI").MIDINetworkSession;
declare namespace MIDINetworkSession { type Initializers = import("ns:native/ios/CoreMIDI").MIDINetworkSession.Initializers; }
declare var MIDINoteAttribute: typeof import("ns:native/ios/CoreMIDI").MIDINoteAttribute;
type MIDINoteAttribute = import("ns:native/ios/CoreMIDI").MIDINoteAttribute;
declare namespace MIDINoteAttribute { type kMIDINoteAttributeNone = import("ns:native/ios/CoreMIDI").MIDINoteAttribute.kMIDINoteAttributeNone; type kMIDINoteAttributeManufacturerSpecific = import("ns:native/ios/CoreMIDI").MIDINoteAttribute.kMIDINoteAttributeManufacturerSpecific; type kMIDINoteAttributeProfileSpecific = import("ns:native/ios/CoreMIDI").MIDINoteAttribute.kMIDINoteAttributeProfileSpecific; type kMIDINoteAttributePitch = import("ns:native/ios/CoreMIDI").MIDINoteAttribute.kMIDINoteAttributePitch; }
declare var MIDINotification: typeof import("ns:native/ios/CoreMIDI").MIDINotification;
type MIDINotification = import("ns:native/ios/CoreMIDI").MIDINotification;
declare var MIDINotificationMessageID: typeof import("ns:native/ios/CoreMIDI").MIDINotificationMessageID;
type MIDINotificationMessageID = import("ns:native/ios/CoreMIDI").MIDINotificationMessageID;
declare namespace MIDINotificationMessageID { type kMIDIMsgSetupChanged = import("ns:native/ios/CoreMIDI").MIDINotificationMessageID.kMIDIMsgSetupChanged; type kMIDIMsgObjectAdded = import("ns:native/ios/CoreMIDI").MIDINotificationMessageID.kMIDIMsgObjectAdded; type kMIDIMsgObjectRemoved = import("ns:native/ios/CoreMIDI").MIDINotificationMessageID.kMIDIMsgObjectRemoved; type kMIDIMsgPropertyChanged = import("ns:native/ios/CoreMIDI").MIDINotificationMessageID.kMIDIMsgPropertyChanged; type kMIDIMsgThruConnectionsChanged = import("ns:native/ios/CoreMIDI").MIDINotificationMessageID.kMIDIMsgThruConnectionsChanged; type kMIDIMsgSerialPortOwnerChanged = import("ns:native/ios/CoreMIDI").MIDINotificationMessageID.kMIDIMsgSerialPortOwnerChanged; type kMIDIMsgIOError = import("ns:native/ios/CoreMIDI").MIDINotificationMessageID.kMIDIMsgIOError; type kMIDIMsgInternalStart = import("ns:native/ios/CoreMIDI").MIDINotificationMessageID.kMIDIMsgInternalStart; }
declare var MIDIObjectAddRemoveNotification: typeof import("ns:native/ios/CoreMIDI").MIDIObjectAddRemoveNotification;
type MIDIObjectAddRemoveNotification = import("ns:native/ios/CoreMIDI").MIDIObjectAddRemoveNotification;
declare function MIDIObjectFindByUniqueID(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIObjectFindByUniqueID>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIObjectFindByUniqueID>;
declare function MIDIObjectGetDataProperty(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIObjectGetDataProperty>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIObjectGetDataProperty>;
declare function MIDIObjectGetDictionaryProperty(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIObjectGetDictionaryProperty>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIObjectGetDictionaryProperty>;
declare function MIDIObjectGetIntegerProperty(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIObjectGetIntegerProperty>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIObjectGetIntegerProperty>;
declare function MIDIObjectGetProperties(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIObjectGetProperties>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIObjectGetProperties>;
declare function MIDIObjectGetStringProperty(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIObjectGetStringProperty>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIObjectGetStringProperty>;
declare var MIDIObjectPropertyChangeNotification: typeof import("ns:native/ios/CoreMIDI").MIDIObjectPropertyChangeNotification;
type MIDIObjectPropertyChangeNotification = import("ns:native/ios/CoreMIDI").MIDIObjectPropertyChangeNotification;
declare function MIDIObjectRemoveProperty(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIObjectRemoveProperty>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIObjectRemoveProperty>;
declare function MIDIObjectSetDataProperty(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIObjectSetDataProperty>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIObjectSetDataProperty>;
declare function MIDIObjectSetDictionaryProperty(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIObjectSetDictionaryProperty>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIObjectSetDictionaryProperty>;
declare function MIDIObjectSetIntegerProperty(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIObjectSetIntegerProperty>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIObjectSetIntegerProperty>;
declare function MIDIObjectSetStringProperty(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIObjectSetStringProperty>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIObjectSetStringProperty>;
declare var MIDIObjectType: typeof import("ns:native/ios/CoreMIDI").MIDIObjectType;
type MIDIObjectType = import("ns:native/ios/CoreMIDI").MIDIObjectType;
declare namespace MIDIObjectType { type kMIDIObjectType_Other = import("ns:native/ios/CoreMIDI").MIDIObjectType.kMIDIObjectType_Other; type kMIDIObjectType_Device = import("ns:native/ios/CoreMIDI").MIDIObjectType.kMIDIObjectType_Device; type kMIDIObjectType_Entity = import("ns:native/ios/CoreMIDI").MIDIObjectType.kMIDIObjectType_Entity; type kMIDIObjectType_Source = import("ns:native/ios/CoreMIDI").MIDIObjectType.kMIDIObjectType_Source; type kMIDIObjectType_Destination = import("ns:native/ios/CoreMIDI").MIDIObjectType.kMIDIObjectType_Destination; type kMIDIObjectType_ExternalDevice = import("ns:native/ios/CoreMIDI").MIDIObjectType.kMIDIObjectType_ExternalDevice; type kMIDIObjectType_ExternalEntity = import("ns:native/ios/CoreMIDI").MIDIObjectType.kMIDIObjectType_ExternalEntity; type kMIDIObjectType_ExternalSource = import("ns:native/ios/CoreMIDI").MIDIObjectType.kMIDIObjectType_ExternalSource; type kMIDIObjectType_ExternalDestination = import("ns:native/ios/CoreMIDI").MIDIObjectType.kMIDIObjectType_ExternalDestination; }
declare function MIDIOutputPortCreate(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIOutputPortCreate>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIOutputPortCreate>;
declare var MIDIPacket: typeof import("ns:native/ios/CoreMIDI").MIDIPacket;
type MIDIPacket = import("ns:native/ios/CoreMIDI").MIDIPacket;
declare var MIDIPacketList: typeof import("ns:native/ios/CoreMIDI").MIDIPacketList;
type MIDIPacketList = import("ns:native/ios/CoreMIDI").MIDIPacketList;
declare function MIDIPacketListAdd(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIPacketListAdd>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIPacketListAdd>;
declare function MIDIPacketListInit(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIPacketListInit>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIPacketListInit>;
declare var MIDIPerNoteManagementOptions: typeof import("ns:native/ios/CoreMIDI").MIDIPerNoteManagementOptions;
type MIDIPerNoteManagementOptions = import("ns:native/ios/CoreMIDI").MIDIPerNoteManagementOptions;
declare namespace MIDIPerNoteManagementOptions { type kMIDIPerNoteManagementReset = import("ns:native/ios/CoreMIDI").MIDIPerNoteManagementOptions.kMIDIPerNoteManagementReset; type kMIDIPerNoteManagementDetach = import("ns:native/ios/CoreMIDI").MIDIPerNoteManagementOptions.kMIDIPerNoteManagementDetach; }
declare function MIDIPortConnectSource(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIPortConnectSource>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIPortConnectSource>;
declare function MIDIPortDisconnectSource(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIPortDisconnectSource>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIPortDisconnectSource>;
declare function MIDIPortDispose(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIPortDispose>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIPortDispose>;
declare var MIDIProgramChangeOptions: typeof import("ns:native/ios/CoreMIDI").MIDIProgramChangeOptions;
type MIDIProgramChangeOptions = import("ns:native/ios/CoreMIDI").MIDIProgramChangeOptions;
declare namespace MIDIProgramChangeOptions { type kMIDIProgramChangeBankValid = import("ns:native/ios/CoreMIDI").MIDIProgramChangeOptions.kMIDIProgramChangeBankValid; }
declare var MIDIProtocolID: typeof import("ns:native/ios/CoreMIDI").MIDIProtocolID;
type MIDIProtocolID = import("ns:native/ios/CoreMIDI").MIDIProtocolID;
declare namespace MIDIProtocolID { type kMIDIProtocol_1_0 = import("ns:native/ios/CoreMIDI").MIDIProtocolID.kMIDIProtocol_1_0; type kMIDIProtocol_2_0 = import("ns:native/ios/CoreMIDI").MIDIProtocolID.kMIDIProtocol_2_0; }
declare function MIDIReceived(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIReceived>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIReceived>;
declare function MIDIReceivedEventList(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIReceivedEventList>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIReceivedEventList>;
declare function MIDIRestart(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIRestart>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIRestart>;
declare function MIDISend(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDISend>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDISend>;
declare function MIDISendEventList(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDISendEventList>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDISendEventList>;
declare function MIDISendSysex(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDISendSysex>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDISendSysex>;
declare function MIDISendUMPSysex(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDISendUMPSysex>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDISendUMPSysex>;
declare function MIDISendUMPSysex8(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDISendUMPSysex8>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDISendUMPSysex8>;
declare function MIDISetupAddDevice(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDISetupAddDevice>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDISetupAddDevice>;
declare function MIDISetupAddExternalDevice(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDISetupAddExternalDevice>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDISetupAddExternalDevice>;
declare function MIDISetupRemoveDevice(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDISetupRemoveDevice>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDISetupRemoveDevice>;
declare function MIDISetupRemoveExternalDevice(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDISetupRemoveExternalDevice>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDISetupRemoveExternalDevice>;
declare function MIDISourceCreate(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDISourceCreate>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDISourceCreate>;
declare function MIDISourceCreateWithProtocol(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDISourceCreateWithProtocol>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDISourceCreateWithProtocol>;
declare var MIDISysExStatus: typeof import("ns:native/ios/CoreMIDI").MIDISysExStatus;
type MIDISysExStatus = import("ns:native/ios/CoreMIDI").MIDISysExStatus;
declare namespace MIDISysExStatus { type kMIDISysExStatusComplete = import("ns:native/ios/CoreMIDI").MIDISysExStatus.kMIDISysExStatusComplete; type kMIDISysExStatusStart = import("ns:native/ios/CoreMIDI").MIDISysExStatus.kMIDISysExStatusStart; type kMIDISysExStatusContinue = import("ns:native/ios/CoreMIDI").MIDISysExStatus.kMIDISysExStatusContinue; type kMIDISysExStatusEnd = import("ns:native/ios/CoreMIDI").MIDISysExStatus.kMIDISysExStatusEnd; type kMIDISysExStatusMixedDataSetHeader = import("ns:native/ios/CoreMIDI").MIDISysExStatus.kMIDISysExStatusMixedDataSetHeader; type kMIDISysExStatusMixedDataSetPayload = import("ns:native/ios/CoreMIDI").MIDISysExStatus.kMIDISysExStatusMixedDataSetPayload; }
declare var MIDISysexSendRequest: typeof import("ns:native/ios/CoreMIDI").MIDISysexSendRequest;
type MIDISysexSendRequest = import("ns:native/ios/CoreMIDI").MIDISysexSendRequest;
declare var MIDISysexSendRequestUMP: typeof import("ns:native/ios/CoreMIDI").MIDISysexSendRequestUMP;
type MIDISysexSendRequestUMP = import("ns:native/ios/CoreMIDI").MIDISysexSendRequestUMP;
declare var MIDISystemStatus: typeof import("ns:native/ios/CoreMIDI").MIDISystemStatus;
type MIDISystemStatus = import("ns:native/ios/CoreMIDI").MIDISystemStatus;
declare namespace MIDISystemStatus { type kMIDIStatusStartOfExclusive = import("ns:native/ios/CoreMIDI").MIDISystemStatus.kMIDIStatusStartOfExclusive; type kMIDIStatusEndOfExclusive = import("ns:native/ios/CoreMIDI").MIDISystemStatus.kMIDIStatusEndOfExclusive; type kMIDIStatusMTC = import("ns:native/ios/CoreMIDI").MIDISystemStatus.kMIDIStatusMTC; type kMIDIStatusSongPosPointer = import("ns:native/ios/CoreMIDI").MIDISystemStatus.kMIDIStatusSongPosPointer; type kMIDIStatusSongSelect = import("ns:native/ios/CoreMIDI").MIDISystemStatus.kMIDIStatusSongSelect; type kMIDIStatusTuneRequest = import("ns:native/ios/CoreMIDI").MIDISystemStatus.kMIDIStatusTuneRequest; type kMIDIStatusTimingClock = import("ns:native/ios/CoreMIDI").MIDISystemStatus.kMIDIStatusTimingClock; type kMIDIStatusStart = import("ns:native/ios/CoreMIDI").MIDISystemStatus.kMIDIStatusStart; type kMIDIStatusContinue = import("ns:native/ios/CoreMIDI").MIDISystemStatus.kMIDIStatusContinue; type kMIDIStatusStop = import("ns:native/ios/CoreMIDI").MIDISystemStatus.kMIDIStatusStop; type kMIDIStatusActiveSending = import("ns:native/ios/CoreMIDI").MIDISystemStatus.kMIDIStatusActiveSending; type kMIDIStatusActiveSensing = import("ns:native/ios/CoreMIDI").MIDISystemStatus.kMIDIStatusActiveSensing; type kMIDIStatusSystemReset = import("ns:native/ios/CoreMIDI").MIDISystemStatus.kMIDIStatusSystemReset; }
declare function MIDIThruConnectionCreate(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIThruConnectionCreate>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIThruConnectionCreate>;
declare function MIDIThruConnectionDispose(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIThruConnectionDispose>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIThruConnectionDispose>;
declare var MIDIThruConnectionEndpoint: typeof import("ns:native/ios/CoreMIDI").MIDIThruConnectionEndpoint;
type MIDIThruConnectionEndpoint = import("ns:native/ios/CoreMIDI").MIDIThruConnectionEndpoint;
declare function MIDIThruConnectionFind(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIThruConnectionFind>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIThruConnectionFind>;
declare function MIDIThruConnectionGetParams(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIThruConnectionGetParams>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIThruConnectionGetParams>;
declare var MIDIThruConnectionParams: typeof import("ns:native/ios/CoreMIDI").MIDIThruConnectionParams;
type MIDIThruConnectionParams = import("ns:native/ios/CoreMIDI").MIDIThruConnectionParams;
declare function MIDIThruConnectionParamsInitialize(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIThruConnectionParamsInitialize>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIThruConnectionParamsInitialize>;
declare function MIDIThruConnectionSetParams(...args: Parameters<typeof import("ns:native/ios/CoreMIDI").MIDIThruConnectionSetParams>): ReturnType<typeof import("ns:native/ios/CoreMIDI").MIDIThruConnectionSetParams>;
declare var MIDITransform: typeof import("ns:native/ios/CoreMIDI").MIDITransform;
type MIDITransform = import("ns:native/ios/CoreMIDI").MIDITransform;
declare var MIDITransformControlType: typeof import("ns:native/ios/CoreMIDI").MIDITransformControlType;
type MIDITransformControlType = import("ns:native/ios/CoreMIDI").MIDITransformControlType;
declare namespace MIDITransformControlType { type kMIDIControlType_7Bit = import("ns:native/ios/CoreMIDI").MIDITransformControlType.kMIDIControlType_7Bit; type kMIDIControlType_14Bit = import("ns:native/ios/CoreMIDI").MIDITransformControlType.kMIDIControlType_14Bit; type kMIDIControlType_7BitRPN = import("ns:native/ios/CoreMIDI").MIDITransformControlType.kMIDIControlType_7BitRPN; type kMIDIControlType_14BitRPN = import("ns:native/ios/CoreMIDI").MIDITransformControlType.kMIDIControlType_14BitRPN; type kMIDIControlType_7BitNRPN = import("ns:native/ios/CoreMIDI").MIDITransformControlType.kMIDIControlType_7BitNRPN; type kMIDIControlType_14BitNRPN = import("ns:native/ios/CoreMIDI").MIDITransformControlType.kMIDIControlType_14BitNRPN; }
declare var MIDITransformType: typeof import("ns:native/ios/CoreMIDI").MIDITransformType;
type MIDITransformType = import("ns:native/ios/CoreMIDI").MIDITransformType;
declare namespace MIDITransformType { type kMIDITransform_None = import("ns:native/ios/CoreMIDI").MIDITransformType.kMIDITransform_None; type kMIDITransform_FilterOut = import("ns:native/ios/CoreMIDI").MIDITransformType.kMIDITransform_FilterOut; type kMIDITransform_MapControl = import("ns:native/ios/CoreMIDI").MIDITransformType.kMIDITransform_MapControl; type kMIDITransform_Add = import("ns:native/ios/CoreMIDI").MIDITransformType.kMIDITransform_Add; type kMIDITransform_Scale = import("ns:native/ios/CoreMIDI").MIDITransformType.kMIDITransform_Scale; type kMIDITransform_MinValue = import("ns:native/ios/CoreMIDI").MIDITransformType.kMIDITransform_MinValue; type kMIDITransform_MaxValue = import("ns:native/ios/CoreMIDI").MIDITransformType.kMIDITransform_MaxValue; type kMIDITransform_MapValue = import("ns:native/ios/CoreMIDI").MIDITransformType.kMIDITransform_MapValue; }
declare var MIDIUMPCIObjectBackingType: typeof import("ns:native/ios/CoreMIDI").MIDIUMPCIObjectBackingType;
type MIDIUMPCIObjectBackingType = import("ns:native/ios/CoreMIDI").MIDIUMPCIObjectBackingType;
declare namespace MIDIUMPCIObjectBackingType { type kMIDIUMPCIObjectBackingTypeUnknown = import("ns:native/ios/CoreMIDI").MIDIUMPCIObjectBackingType.kMIDIUMPCIObjectBackingTypeUnknown; type kMIDIUMPCIObjectBackingTypeVirtual = import("ns:native/ios/CoreMIDI").MIDIUMPCIObjectBackingType.kMIDIUMPCIObjectBackingTypeVirtual; type kMIDIUMPCIObjectBackingTypeDriverDevice = import("ns:native/ios/CoreMIDI").MIDIUMPCIObjectBackingType.kMIDIUMPCIObjectBackingTypeDriverDevice; type kMIDIUMPCIObjectBackingTypeUSBMIDI = import("ns:native/ios/CoreMIDI").MIDIUMPCIObjectBackingType.kMIDIUMPCIObjectBackingTypeUSBMIDI; }
declare var MIDIUMPCIProfile: typeof import("ns:native/ios/CoreMIDI").MIDIUMPCIProfile;
type MIDIUMPCIProfile = import("ns:native/ios/CoreMIDI").MIDIUMPCIProfile;
declare namespace MIDIUMPCIProfile { type Initializers = import("ns:native/ios/CoreMIDI").MIDIUMPCIProfile.Initializers; }
declare var MIDIUMPEndpoint: typeof import("ns:native/ios/CoreMIDI").MIDIUMPEndpoint;
type MIDIUMPEndpoint = import("ns:native/ios/CoreMIDI").MIDIUMPEndpoint;
declare namespace MIDIUMPEndpoint { type Initializers = import("ns:native/ios/CoreMIDI").MIDIUMPEndpoint.Initializers; }
declare var MIDIUMPEndpointManager: typeof import("ns:native/ios/CoreMIDI").MIDIUMPEndpointManager;
type MIDIUMPEndpointManager = import("ns:native/ios/CoreMIDI").MIDIUMPEndpointManager;
declare namespace MIDIUMPEndpointManager { type Initializers = import("ns:native/ios/CoreMIDI").MIDIUMPEndpointManager.Initializers; }
declare var MIDIUMPEndpointObjectKey: typeof import("ns:native/ios/CoreMIDI").MIDIUMPEndpointObjectKey;
declare var MIDIUMPEndpointWasAddedNotification: typeof import("ns:native/ios/CoreMIDI").MIDIUMPEndpointWasAddedNotification;
declare var MIDIUMPEndpointWasRemovedNotification: typeof import("ns:native/ios/CoreMIDI").MIDIUMPEndpointWasRemovedNotification;
declare var MIDIUMPEndpointWasUpdatedNotification: typeof import("ns:native/ios/CoreMIDI").MIDIUMPEndpointWasUpdatedNotification;
declare var MIDIUMPFunctionBlock: typeof import("ns:native/ios/CoreMIDI").MIDIUMPFunctionBlock;
type MIDIUMPFunctionBlock = import("ns:native/ios/CoreMIDI").MIDIUMPFunctionBlock;
declare namespace MIDIUMPFunctionBlock { type Initializers = import("ns:native/ios/CoreMIDI").MIDIUMPFunctionBlock.Initializers; }
declare var MIDIUMPFunctionBlockDirection: typeof import("ns:native/ios/CoreMIDI").MIDIUMPFunctionBlockDirection;
type MIDIUMPFunctionBlockDirection = import("ns:native/ios/CoreMIDI").MIDIUMPFunctionBlockDirection;
declare namespace MIDIUMPFunctionBlockDirection { type kMIDIUMPFunctionBlockDirectionUnknown = import("ns:native/ios/CoreMIDI").MIDIUMPFunctionBlockDirection.kMIDIUMPFunctionBlockDirectionUnknown; type kMIDIUMPFunctionBlockDirectionInput = import("ns:native/ios/CoreMIDI").MIDIUMPFunctionBlockDirection.kMIDIUMPFunctionBlockDirectionInput; type kMIDIUMPFunctionBlockDirectionOutput = import("ns:native/ios/CoreMIDI").MIDIUMPFunctionBlockDirection.kMIDIUMPFunctionBlockDirectionOutput; type kMIDIUMPFunctionBlockDirectionBidirectional = import("ns:native/ios/CoreMIDI").MIDIUMPFunctionBlockDirection.kMIDIUMPFunctionBlockDirectionBidirectional; }
declare var MIDIUMPFunctionBlockMIDI1Info: typeof import("ns:native/ios/CoreMIDI").MIDIUMPFunctionBlockMIDI1Info;
type MIDIUMPFunctionBlockMIDI1Info = import("ns:native/ios/CoreMIDI").MIDIUMPFunctionBlockMIDI1Info;
declare namespace MIDIUMPFunctionBlockMIDI1Info { type kMIDIUMPFunctionBlockMIDI1InfoNotMIDI1 = import("ns:native/ios/CoreMIDI").MIDIUMPFunctionBlockMIDI1Info.kMIDIUMPFunctionBlockMIDI1InfoNotMIDI1; type kMIDIUMPFunctionBlockMIDI1InfoUnrestrictedBandwidth = import("ns:native/ios/CoreMIDI").MIDIUMPFunctionBlockMIDI1Info.kMIDIUMPFunctionBlockMIDI1InfoUnrestrictedBandwidth; type kMIDIUMPFunctionBlockMIDI1InfoRestrictedBandwidth = import("ns:native/ios/CoreMIDI").MIDIUMPFunctionBlockMIDI1Info.kMIDIUMPFunctionBlockMIDI1InfoRestrictedBandwidth; }
declare var MIDIUMPFunctionBlockObjectKey: typeof import("ns:native/ios/CoreMIDI").MIDIUMPFunctionBlockObjectKey;
declare var MIDIUMPFunctionBlockUIHint: typeof import("ns:native/ios/CoreMIDI").MIDIUMPFunctionBlockUIHint;
type MIDIUMPFunctionBlockUIHint = import("ns:native/ios/CoreMIDI").MIDIUMPFunctionBlockUIHint;
declare namespace MIDIUMPFunctionBlockUIHint { type kMIDIUMPFunctionBlockUIHintUnknown = import("ns:native/ios/CoreMIDI").MIDIUMPFunctionBlockUIHint.kMIDIUMPFunctionBlockUIHintUnknown; type kMIDIUMPFunctionBlockUIHintReceiver = import("ns:native/ios/CoreMIDI").MIDIUMPFunctionBlockUIHint.kMIDIUMPFunctionBlockUIHintReceiver; type kMIDIUMPFunctionBlockUIHintSender = import("ns:native/ios/CoreMIDI").MIDIUMPFunctionBlockUIHint.kMIDIUMPFunctionBlockUIHintSender; type kMIDIUMPFunctionBlockUIHintSenderReceiver = import("ns:native/ios/CoreMIDI").MIDIUMPFunctionBlockUIHint.kMIDIUMPFunctionBlockUIHintSenderReceiver; }
declare var MIDIUMPFunctionBlockWasUpdatedNotification: typeof import("ns:native/ios/CoreMIDI").MIDIUMPFunctionBlockWasUpdatedNotification;
declare var MIDIUMPMutableEndpoint: typeof import("ns:native/ios/CoreMIDI").MIDIUMPMutableEndpoint;
type MIDIUMPMutableEndpoint = import("ns:native/ios/CoreMIDI").MIDIUMPMutableEndpoint;
declare namespace MIDIUMPMutableEndpoint { type Initializers = import("ns:native/ios/CoreMIDI").MIDIUMPMutableEndpoint.Initializers; }
declare var MIDIUMPMutableFunctionBlock: typeof import("ns:native/ios/CoreMIDI").MIDIUMPMutableFunctionBlock;
type MIDIUMPMutableFunctionBlock = import("ns:native/ios/CoreMIDI").MIDIUMPMutableFunctionBlock;
declare namespace MIDIUMPMutableFunctionBlock { type Initializers = import("ns:native/ios/CoreMIDI").MIDIUMPMutableFunctionBlock.Initializers; }
declare var MIDIUMPProtocolOptions: typeof import("ns:native/ios/CoreMIDI").MIDIUMPProtocolOptions;
type MIDIUMPProtocolOptions = import("ns:native/ios/CoreMIDI").MIDIUMPProtocolOptions;
declare namespace MIDIUMPProtocolOptions { type kMIDIUMPProtocolOptionsMIDI1 = import("ns:native/ios/CoreMIDI").MIDIUMPProtocolOptions.kMIDIUMPProtocolOptionsMIDI1; type kMIDIUMPProtocolOptionsMIDI2 = import("ns:native/ios/CoreMIDI").MIDIUMPProtocolOptions.kMIDIUMPProtocolOptionsMIDI2; }
declare var MIDIUtilityStatus: typeof import("ns:native/ios/CoreMIDI").MIDIUtilityStatus;
type MIDIUtilityStatus = import("ns:native/ios/CoreMIDI").MIDIUtilityStatus;
declare namespace MIDIUtilityStatus { type kMIDIUtilityStatusNOOP = import("ns:native/ios/CoreMIDI").MIDIUtilityStatus.kMIDIUtilityStatusNOOP; type kMIDIUtilityStatusJitterReductionClock = import("ns:native/ios/CoreMIDI").MIDIUtilityStatus.kMIDIUtilityStatusJitterReductionClock; type kMIDIUtilityStatusJitterReductionTimestamp = import("ns:native/ios/CoreMIDI").MIDIUtilityStatus.kMIDIUtilityStatusJitterReductionTimestamp; type kMIDIUtilityStatusDeltaClockstampTicksPerQuarterNote = import("ns:native/ios/CoreMIDI").MIDIUtilityStatus.kMIDIUtilityStatusDeltaClockstampTicksPerQuarterNote; type kMIDIUtilityStatusTicksSinceLastEvent = import("ns:native/ios/CoreMIDI").MIDIUtilityStatus.kMIDIUtilityStatusTicksSinceLastEvent; }
declare var MIDIValueMap: typeof import("ns:native/ios/CoreMIDI").MIDIValueMap;
type MIDIValueMap = import("ns:native/ios/CoreMIDI").MIDIValueMap;
declare var UMPStreamMessageFormat: typeof import("ns:native/ios/CoreMIDI").UMPStreamMessageFormat;
type UMPStreamMessageFormat = import("ns:native/ios/CoreMIDI").UMPStreamMessageFormat;
declare namespace UMPStreamMessageFormat { type kUMPStreamMessageFormatComplete = import("ns:native/ios/CoreMIDI").UMPStreamMessageFormat.kUMPStreamMessageFormatComplete; type kUMPStreamMessageFormatStart = import("ns:native/ios/CoreMIDI").UMPStreamMessageFormat.kUMPStreamMessageFormatStart; type kUMPStreamMessageFormatContinuing = import("ns:native/ios/CoreMIDI").UMPStreamMessageFormat.kUMPStreamMessageFormatContinuing; type kUMPStreamMessageFormatEnd = import("ns:native/ios/CoreMIDI").UMPStreamMessageFormat.kUMPStreamMessageFormatEnd; }
declare var UMPStreamMessageStatus: typeof import("ns:native/ios/CoreMIDI").UMPStreamMessageStatus;
type UMPStreamMessageStatus = import("ns:native/ios/CoreMIDI").UMPStreamMessageStatus;
declare namespace UMPStreamMessageStatus { type kUMPStreamMessageStatusEndpointDiscovery = import("ns:native/ios/CoreMIDI").UMPStreamMessageStatus.kUMPStreamMessageStatusEndpointDiscovery; type kUMPStreamMessageStatusEndpointInfoNotification = import("ns:native/ios/CoreMIDI").UMPStreamMessageStatus.kUMPStreamMessageStatusEndpointInfoNotification; type kUMPStreamMessageStatusDeviceIdentityNotification = import("ns:native/ios/CoreMIDI").UMPStreamMessageStatus.kUMPStreamMessageStatusDeviceIdentityNotification; type kUMPStreamMessageStatusEndpointNameNotification = import("ns:native/ios/CoreMIDI").UMPStreamMessageStatus.kUMPStreamMessageStatusEndpointNameNotification; type kUMPStreamMessageStatusProductInstanceIDNotification = import("ns:native/ios/CoreMIDI").UMPStreamMessageStatus.kUMPStreamMessageStatusProductInstanceIDNotification; type kUMPStreamMessageStatusStreamConfigurationRequest = import("ns:native/ios/CoreMIDI").UMPStreamMessageStatus.kUMPStreamMessageStatusStreamConfigurationRequest; type kUMPStreamMessageStatusStreamConfigurationNotification = import("ns:native/ios/CoreMIDI").UMPStreamMessageStatus.kUMPStreamMessageStatusStreamConfigurationNotification; type kUMPStreamMessageStatusFunctionBlockDiscovery = import("ns:native/ios/CoreMIDI").UMPStreamMessageStatus.kUMPStreamMessageStatusFunctionBlockDiscovery; type kUMPStreamMessageStatusFunctionBlockInfoNotification = import("ns:native/ios/CoreMIDI").UMPStreamMessageStatus.kUMPStreamMessageStatusFunctionBlockInfoNotification; type kUMPStreamMessageStatusFunctionBlockNameNotification = import("ns:native/ios/CoreMIDI").UMPStreamMessageStatus.kUMPStreamMessageStatusFunctionBlockNameNotification; type kUMPStreamMessageStatusStartOfClip = import("ns:native/ios/CoreMIDI").UMPStreamMessageStatus.kUMPStreamMessageStatusStartOfClip; type kUMPStreamMessageStatusEndOfClip = import("ns:native/ios/CoreMIDI").UMPStreamMessageStatus.kUMPStreamMessageStatusEndOfClip; }
declare var kMIDI1UPMaxSysexSize: typeof import("ns:native/ios/CoreMIDI").kMIDI1UPMaxSysexSize;
declare var kMIDICIPropertyExchangeBadRequestID: typeof import("ns:native/ios/CoreMIDI").kMIDICIPropertyExchangeBadRequestID;
declare var kMIDIDeviceIDFunctionBlock: typeof import("ns:native/ios/CoreMIDI").kMIDIDeviceIDFunctionBlock;
declare var kMIDIDeviceIDUMPGroup: typeof import("ns:native/ios/CoreMIDI").kMIDIDeviceIDUMPGroup;
declare var kMIDIIDNotUnique: typeof import("ns:native/ios/CoreMIDI").kMIDIIDNotUnique;
declare var kMIDIInvalidClient: typeof import("ns:native/ios/CoreMIDI").kMIDIInvalidClient;
declare var kMIDIInvalidPort: typeof import("ns:native/ios/CoreMIDI").kMIDIInvalidPort;
declare var kMIDIInvalidUniqueID: typeof import("ns:native/ios/CoreMIDI").kMIDIInvalidUniqueID;
declare var kMIDIMessageSendErr: typeof import("ns:native/ios/CoreMIDI").kMIDIMessageSendErr;
declare var kMIDINoConnection: typeof import("ns:native/ios/CoreMIDI").kMIDINoConnection;
declare var kMIDINoCurrentSetup: typeof import("ns:native/ios/CoreMIDI").kMIDINoCurrentSetup;
declare var kMIDINotPermitted: typeof import("ns:native/ios/CoreMIDI").kMIDINotPermitted;
declare var kMIDIObjectNotFound: typeof import("ns:native/ios/CoreMIDI").kMIDIObjectNotFound;
declare var kMIDIObjectType_ExternalMask: typeof import("ns:native/ios/CoreMIDI").kMIDIObjectType_ExternalMask;
declare var kMIDIPropertyAdvanceScheduleTimeMuSec: typeof import("ns:native/ios/CoreMIDI").kMIDIPropertyAdvanceScheduleTimeMuSec;
declare var kMIDIPropertyAssociatedEndpoint: typeof import("ns:native/ios/CoreMIDI").kMIDIPropertyAssociatedEndpoint;
declare var kMIDIPropertyCanRoute: typeof import("ns:native/ios/CoreMIDI").kMIDIPropertyCanRoute;
declare var kMIDIPropertyConnectionUniqueID: typeof import("ns:native/ios/CoreMIDI").kMIDIPropertyConnectionUniqueID;
declare var kMIDIPropertyDeviceID: typeof import("ns:native/ios/CoreMIDI").kMIDIPropertyDeviceID;
declare var kMIDIPropertyDisplayName: typeof import("ns:native/ios/CoreMIDI").kMIDIPropertyDisplayName;
declare var kMIDIPropertyDriverDeviceEditorApp: typeof import("ns:native/ios/CoreMIDI").kMIDIPropertyDriverDeviceEditorApp;
declare var kMIDIPropertyDriverOwner: typeof import("ns:native/ios/CoreMIDI").kMIDIPropertyDriverOwner;
declare var kMIDIPropertyDriverVersion: typeof import("ns:native/ios/CoreMIDI").kMIDIPropertyDriverVersion;
declare var kMIDIPropertyImage: typeof import("ns:native/ios/CoreMIDI").kMIDIPropertyImage;
declare var kMIDIPropertyIsBroadcast: typeof import("ns:native/ios/CoreMIDI").kMIDIPropertyIsBroadcast;
declare var kMIDIPropertyIsDrumMachine: typeof import("ns:native/ios/CoreMIDI").kMIDIPropertyIsDrumMachine;
declare var kMIDIPropertyIsEffectUnit: typeof import("ns:native/ios/CoreMIDI").kMIDIPropertyIsEffectUnit;
declare var kMIDIPropertyIsEmbeddedEntity: typeof import("ns:native/ios/CoreMIDI").kMIDIPropertyIsEmbeddedEntity;
declare var kMIDIPropertyIsMixer: typeof import("ns:native/ios/CoreMIDI").kMIDIPropertyIsMixer;
declare var kMIDIPropertyIsSampler: typeof import("ns:native/ios/CoreMIDI").kMIDIPropertyIsSampler;
declare var kMIDIPropertyManufacturer: typeof import("ns:native/ios/CoreMIDI").kMIDIPropertyManufacturer;
declare var kMIDIPropertyMaxReceiveChannels: typeof import("ns:native/ios/CoreMIDI").kMIDIPropertyMaxReceiveChannels;
declare var kMIDIPropertyMaxSysExSpeed: typeof import("ns:native/ios/CoreMIDI").kMIDIPropertyMaxSysExSpeed;
declare var kMIDIPropertyMaxTransmitChannels: typeof import("ns:native/ios/CoreMIDI").kMIDIPropertyMaxTransmitChannels;
declare var kMIDIPropertyModel: typeof import("ns:native/ios/CoreMIDI").kMIDIPropertyModel;
declare var kMIDIPropertyName: typeof import("ns:native/ios/CoreMIDI").kMIDIPropertyName;
declare var kMIDIPropertyNameConfiguration: typeof import("ns:native/ios/CoreMIDI").kMIDIPropertyNameConfiguration;
declare var kMIDIPropertyNameConfigurationDictionary: typeof import("ns:native/ios/CoreMIDI").kMIDIPropertyNameConfigurationDictionary;
declare var kMIDIPropertyOffline: typeof import("ns:native/ios/CoreMIDI").kMIDIPropertyOffline;
declare var kMIDIPropertyPanDisruptsStereo: typeof import("ns:native/ios/CoreMIDI").kMIDIPropertyPanDisruptsStereo;
declare var kMIDIPropertyPrivate: typeof import("ns:native/ios/CoreMIDI").kMIDIPropertyPrivate;
declare var kMIDIPropertyProtocolID: typeof import("ns:native/ios/CoreMIDI").kMIDIPropertyProtocolID;
declare var kMIDIPropertyReceiveChannels: typeof import("ns:native/ios/CoreMIDI").kMIDIPropertyReceiveChannels;
declare var kMIDIPropertyReceivesBankSelectLSB: typeof import("ns:native/ios/CoreMIDI").kMIDIPropertyReceivesBankSelectLSB;
declare var kMIDIPropertyReceivesBankSelectMSB: typeof import("ns:native/ios/CoreMIDI").kMIDIPropertyReceivesBankSelectMSB;
declare var kMIDIPropertyReceivesClock: typeof import("ns:native/ios/CoreMIDI").kMIDIPropertyReceivesClock;
declare var kMIDIPropertyReceivesMTC: typeof import("ns:native/ios/CoreMIDI").kMIDIPropertyReceivesMTC;
declare var kMIDIPropertyReceivesNotes: typeof import("ns:native/ios/CoreMIDI").kMIDIPropertyReceivesNotes;
declare var kMIDIPropertyReceivesProgramChanges: typeof import("ns:native/ios/CoreMIDI").kMIDIPropertyReceivesProgramChanges;
declare var kMIDIPropertySingleRealtimeEntity: typeof import("ns:native/ios/CoreMIDI").kMIDIPropertySingleRealtimeEntity;
declare var kMIDIPropertySupportsGeneralMIDI: typeof import("ns:native/ios/CoreMIDI").kMIDIPropertySupportsGeneralMIDI;
declare var kMIDIPropertySupportsMMC: typeof import("ns:native/ios/CoreMIDI").kMIDIPropertySupportsMMC;
declare var kMIDIPropertySupportsShowControl: typeof import("ns:native/ios/CoreMIDI").kMIDIPropertySupportsShowControl;
declare var kMIDIPropertyTransmitChannels: typeof import("ns:native/ios/CoreMIDI").kMIDIPropertyTransmitChannels;
declare var kMIDIPropertyTransmitsBankSelectLSB: typeof import("ns:native/ios/CoreMIDI").kMIDIPropertyTransmitsBankSelectLSB;
declare var kMIDIPropertyTransmitsBankSelectMSB: typeof import("ns:native/ios/CoreMIDI").kMIDIPropertyTransmitsBankSelectMSB;
declare var kMIDIPropertyTransmitsClock: typeof import("ns:native/ios/CoreMIDI").kMIDIPropertyTransmitsClock;
declare var kMIDIPropertyTransmitsMTC: typeof import("ns:native/ios/CoreMIDI").kMIDIPropertyTransmitsMTC;
declare var kMIDIPropertyTransmitsNotes: typeof import("ns:native/ios/CoreMIDI").kMIDIPropertyTransmitsNotes;
declare var kMIDIPropertyTransmitsProgramChanges: typeof import("ns:native/ios/CoreMIDI").kMIDIPropertyTransmitsProgramChanges;
declare var kMIDIPropertyUMPActiveGroupBitmap: typeof import("ns:native/ios/CoreMIDI").kMIDIPropertyUMPActiveGroupBitmap;
declare var kMIDIPropertyUMPCanTransmitGroupless: typeof import("ns:native/ios/CoreMIDI").kMIDIPropertyUMPCanTransmitGroupless;
declare var kMIDIPropertyUniqueID: typeof import("ns:native/ios/CoreMIDI").kMIDIPropertyUniqueID;
declare var kMIDIServerStartErr: typeof import("ns:native/ios/CoreMIDI").kMIDIServerStartErr;
declare var kMIDISetupFormatErr: typeof import("ns:native/ios/CoreMIDI").kMIDISetupFormatErr;
declare var kMIDIThruConnection_MaxEndpoints: typeof import("ns:native/ios/CoreMIDI").kMIDIThruConnection_MaxEndpoints;
declare var kMIDIUInteger14Max: typeof import("ns:native/ios/CoreMIDI").kMIDIUInteger14Max;
declare var kMIDIUInteger28Max: typeof import("ns:native/ios/CoreMIDI").kMIDIUInteger28Max;
declare var kMIDIUInteger2Max: typeof import("ns:native/ios/CoreMIDI").kMIDIUInteger2Max;
declare var kMIDIUInteger4Max: typeof import("ns:native/ios/CoreMIDI").kMIDIUInteger4Max;
declare var kMIDIUInteger7Max: typeof import("ns:native/ios/CoreMIDI").kMIDIUInteger7Max;
declare var kMIDIUnknownEndpoint: typeof import("ns:native/ios/CoreMIDI").kMIDIUnknownEndpoint;
declare var kMIDIUnknownError: typeof import("ns:native/ios/CoreMIDI").kMIDIUnknownError;
declare var kMIDIUnknownProperty: typeof import("ns:native/ios/CoreMIDI").kMIDIUnknownProperty;
declare var kMIDIWrongEndpointType: typeof import("ns:native/ios/CoreMIDI").kMIDIWrongEndpointType;
declare var kMIDIWrongPropertyType: typeof import("ns:native/ios/CoreMIDI").kMIDIWrongPropertyType;
declare var kMIDIWrongThread: typeof import("ns:native/ios/CoreMIDI").kMIDIWrongThread;

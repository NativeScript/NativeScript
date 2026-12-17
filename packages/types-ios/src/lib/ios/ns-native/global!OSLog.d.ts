/// <reference path="./ns!OSLog.d.ts" />
declare var OSLogEntry: typeof import("ns:native/ios/OSLog").OSLogEntry;
type OSLogEntry = import("ns:native/ios/OSLog").OSLogEntry;
declare namespace OSLogEntry { type Initializers = import("ns:native/ios/OSLog").OSLogEntry.Initializers; }
declare var OSLogEntryActivity: typeof import("ns:native/ios/OSLog").OSLogEntryActivity;
type OSLogEntryActivity = import("ns:native/ios/OSLog").OSLogEntryActivity;
declare namespace OSLogEntryActivity { type Initializers = import("ns:native/ios/OSLog").OSLogEntryActivity.Initializers; }
declare var OSLogEntryBoundary: typeof import("ns:native/ios/OSLog").OSLogEntryBoundary;
type OSLogEntryBoundary = import("ns:native/ios/OSLog").OSLogEntryBoundary;
declare namespace OSLogEntryBoundary { type Initializers = import("ns:native/ios/OSLog").OSLogEntryBoundary.Initializers; }
declare var OSLogEntryFromProcess: typeof import("ns:native/ios/OSLog").OSLogEntryFromProcess;
type OSLogEntryFromProcess = import("ns:native/ios/OSLog").OSLogEntryFromProcess;
declare var OSLogEntryLog: typeof import("ns:native/ios/OSLog").OSLogEntryLog;
type OSLogEntryLog = import("ns:native/ios/OSLog").OSLogEntryLog;
declare namespace OSLogEntryLog { type Initializers = import("ns:native/ios/OSLog").OSLogEntryLog.Initializers; }
declare var OSLogEntryLogLevel: typeof import("ns:native/ios/OSLog").OSLogEntryLogLevel;
type OSLogEntryLogLevel = import("ns:native/ios/OSLog").OSLogEntryLogLevel;
declare namespace OSLogEntryLogLevel { type Undefined = import("ns:native/ios/OSLog").OSLogEntryLogLevel.Undefined; type Debug = import("ns:native/ios/OSLog").OSLogEntryLogLevel.Debug; type Info = import("ns:native/ios/OSLog").OSLogEntryLogLevel.Info; type Notice = import("ns:native/ios/OSLog").OSLogEntryLogLevel.Notice; type Error = import("ns:native/ios/OSLog").OSLogEntryLogLevel.Error; type Fault = import("ns:native/ios/OSLog").OSLogEntryLogLevel.Fault; }
declare var OSLogEntrySignpost: typeof import("ns:native/ios/OSLog").OSLogEntrySignpost;
type OSLogEntrySignpost = import("ns:native/ios/OSLog").OSLogEntrySignpost;
declare namespace OSLogEntrySignpost { type Initializers = import("ns:native/ios/OSLog").OSLogEntrySignpost.Initializers; }
declare var OSLogEntrySignpostType: typeof import("ns:native/ios/OSLog").OSLogEntrySignpostType;
type OSLogEntrySignpostType = import("ns:native/ios/OSLog").OSLogEntrySignpostType;
declare namespace OSLogEntrySignpostType { type Undefined = import("ns:native/ios/OSLog").OSLogEntrySignpostType.Undefined; type IntervalBegin = import("ns:native/ios/OSLog").OSLogEntrySignpostType.IntervalBegin; type IntervalEnd = import("ns:native/ios/OSLog").OSLogEntrySignpostType.IntervalEnd; type Event = import("ns:native/ios/OSLog").OSLogEntrySignpostType.Event; }
declare var OSLogEntryStoreCategory: typeof import("ns:native/ios/OSLog").OSLogEntryStoreCategory;
type OSLogEntryStoreCategory = import("ns:native/ios/OSLog").OSLogEntryStoreCategory;
declare namespace OSLogEntryStoreCategory { type Undefined = import("ns:native/ios/OSLog").OSLogEntryStoreCategory.Undefined; type Metadata = import("ns:native/ios/OSLog").OSLogEntryStoreCategory.Metadata; type ShortTerm = import("ns:native/ios/OSLog").OSLogEntryStoreCategory.ShortTerm; type LongTermAuto = import("ns:native/ios/OSLog").OSLogEntryStoreCategory.LongTermAuto; type LongTerm1 = import("ns:native/ios/OSLog").OSLogEntryStoreCategory.LongTerm1; type LongTerm3 = import("ns:native/ios/OSLog").OSLogEntryStoreCategory.LongTerm3; type LongTerm7 = import("ns:native/ios/OSLog").OSLogEntryStoreCategory.LongTerm7; type LongTerm14 = import("ns:native/ios/OSLog").OSLogEntryStoreCategory.LongTerm14; type LongTerm30 = import("ns:native/ios/OSLog").OSLogEntryStoreCategory.LongTerm30; }
declare var OSLogEntryWithPayload: typeof import("ns:native/ios/OSLog").OSLogEntryWithPayload;
type OSLogEntryWithPayload = import("ns:native/ios/OSLog").OSLogEntryWithPayload;
declare var OSLogEnumerator: typeof import("ns:native/ios/OSLog").OSLogEnumerator;
type OSLogEnumerator = import("ns:native/ios/OSLog").OSLogEnumerator;
declare namespace OSLogEnumerator { type Initializers = import("ns:native/ios/OSLog").OSLogEnumerator.Initializers; }
declare var OSLogEnumeratorOptions: typeof import("ns:native/ios/OSLog").OSLogEnumeratorOptions;
type OSLogEnumeratorOptions = import("ns:native/ios/OSLog").OSLogEnumeratorOptions;
declare namespace OSLogEnumeratorOptions { type Reverse = import("ns:native/ios/OSLog").OSLogEnumeratorOptions.Reverse; }
declare var OSLogMessageComponent: typeof import("ns:native/ios/OSLog").OSLogMessageComponent;
type OSLogMessageComponent = import("ns:native/ios/OSLog").OSLogMessageComponent;
declare namespace OSLogMessageComponent { type Initializers = import("ns:native/ios/OSLog").OSLogMessageComponent.Initializers; }
declare var OSLogMessageComponentArgumentCategory: typeof import("ns:native/ios/OSLog").OSLogMessageComponentArgumentCategory;
type OSLogMessageComponentArgumentCategory = import("ns:native/ios/OSLog").OSLogMessageComponentArgumentCategory;
declare namespace OSLogMessageComponentArgumentCategory { type Undefined = import("ns:native/ios/OSLog").OSLogMessageComponentArgumentCategory.Undefined; type Data = import("ns:native/ios/OSLog").OSLogMessageComponentArgumentCategory.Data; type Double = import("ns:native/ios/OSLog").OSLogMessageComponentArgumentCategory.Double; type Int64 = import("ns:native/ios/OSLog").OSLogMessageComponentArgumentCategory.Int64; type String = import("ns:native/ios/OSLog").OSLogMessageComponentArgumentCategory.String; type UInt64 = import("ns:native/ios/OSLog").OSLogMessageComponentArgumentCategory.UInt64; }
declare var OSLogPosition: typeof import("ns:native/ios/OSLog").OSLogPosition;
type OSLogPosition = import("ns:native/ios/OSLog").OSLogPosition;
declare namespace OSLogPosition { type Initializers = import("ns:native/ios/OSLog").OSLogPosition.Initializers; }
declare var OSLogStore: typeof import("ns:native/ios/OSLog").OSLogStore;
type OSLogStore = import("ns:native/ios/OSLog").OSLogStore;
declare namespace OSLogStore { type Initializers = import("ns:native/ios/OSLog").OSLogStore.Initializers; }
declare var OSLogStoreScope: typeof import("ns:native/ios/OSLog").OSLogStoreScope;
type OSLogStoreScope = import("ns:native/ios/OSLog").OSLogStoreScope;
declare namespace OSLogStoreScope { type System = import("ns:native/ios/OSLog").OSLogStoreScope.System; type CurrentProcessIdentifier = import("ns:native/ios/OSLog").OSLogStoreScope.CurrentProcessIdentifier; }

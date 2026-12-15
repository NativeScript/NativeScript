/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./global!CFNetwork.d.ts" />
/// <reference path="./global!ObjectiveC.d.ts" />
/// <reference path="./global!Security.d.ts" />
/// <reference path="./global!XPC.d.ts" />
declare var NSASCIIStringEncoding: typeof import("ns:native/ios/Foundation").NSASCIIStringEncoding;
declare var NSActivityOptions: typeof import("ns:native/ios/Foundation").NSActivityOptions;
type NSActivityOptions = import("ns:native/ios/Foundation").NSActivityOptions;
declare namespace NSActivityOptions { type IdleDisplaySleepDisabled = import("ns:native/ios/Foundation").NSActivityOptions.IdleDisplaySleepDisabled; type IdleSystemSleepDisabled = import("ns:native/ios/Foundation").NSActivityOptions.IdleSystemSleepDisabled; type SuddenTerminationDisabled = import("ns:native/ios/Foundation").NSActivityOptions.SuddenTerminationDisabled; type AutomaticTerminationDisabled = import("ns:native/ios/Foundation").NSActivityOptions.AutomaticTerminationDisabled; type AnimationTrackingEnabled = import("ns:native/ios/Foundation").NSActivityOptions.AnimationTrackingEnabled; type TrackingEnabled = import("ns:native/ios/Foundation").NSActivityOptions.TrackingEnabled; type UserInitiated = import("ns:native/ios/Foundation").NSActivityOptions.UserInitiated; type UserInitiatedAllowingIdleSystemSleep = import("ns:native/ios/Foundation").NSActivityOptions.UserInitiatedAllowingIdleSystemSleep; type Background = import("ns:native/ios/Foundation").NSActivityOptions.Background; type LatencyCritical = import("ns:native/ios/Foundation").NSActivityOptions.LatencyCritical; type UserInteractive = import("ns:native/ios/Foundation").NSActivityOptions.UserInteractive; }
declare function NSAllHashTableObjects(...args: Parameters<typeof import("ns:native/ios/Foundation").NSAllHashTableObjects>): ReturnType<typeof import("ns:native/ios/Foundation").NSAllHashTableObjects>;
declare function NSAllMapTableKeys(...args: Parameters<typeof import("ns:native/ios/Foundation").NSAllMapTableKeys>): ReturnType<typeof import("ns:native/ios/Foundation").NSAllMapTableKeys>;
declare function NSAllMapTableValues(...args: Parameters<typeof import("ns:native/ios/Foundation").NSAllMapTableValues>): ReturnType<typeof import("ns:native/ios/Foundation").NSAllMapTableValues>;
declare function NSAllocateMemoryPages(...args: Parameters<typeof import("ns:native/ios/Foundation").NSAllocateMemoryPages>): ReturnType<typeof import("ns:native/ios/Foundation").NSAllocateMemoryPages>;
declare function NSAllocateObject(...args: Parameters<typeof import("ns:native/ios/Foundation").NSAllocateObject>): ReturnType<typeof import("ns:native/ios/Foundation").NSAllocateObject>;
declare var NSAlternateDescriptionAttributeName: typeof import("ns:native/ios/Foundation").NSAlternateDescriptionAttributeName;
declare var NSArgumentDomain: typeof import("ns:native/ios/Foundation").NSArgumentDomain;
declare var NSArray: typeof import("ns:native/ios/Foundation").NSArray;
type NSArray<ObjectType = any> = import("ns:native/ios/Foundation").NSArray<ObjectType>;
declare namespace NSArray { type Initializers<ObjectType = any> = import("ns:native/ios/Foundation").NSArray.Initializers<ObjectType>; }
declare var NSAssertionHandler: typeof import("ns:native/ios/Foundation").NSAssertionHandler;
type NSAssertionHandler = import("ns:native/ios/Foundation").NSAssertionHandler;
declare namespace NSAssertionHandler { type Initializers = import("ns:native/ios/Foundation").NSAssertionHandler.Initializers; }
declare var NSAssertionHandlerKey: typeof import("ns:native/ios/Foundation").NSAssertionHandlerKey;
declare var NSAttributedString: typeof import("ns:native/ios/Foundation").NSAttributedString;
type NSAttributedString = import("ns:native/ios/Foundation").NSAttributedString;
declare namespace NSAttributedString { type Initializers = import("ns:native/ios/Foundation").NSAttributedString.Initializers; }
declare var NSAttributedStringEnumerationOptions: typeof import("ns:native/ios/Foundation").NSAttributedStringEnumerationOptions;
type NSAttributedStringEnumerationOptions = import("ns:native/ios/Foundation").NSAttributedStringEnumerationOptions;
declare namespace NSAttributedStringEnumerationOptions { type Reverse = import("ns:native/ios/Foundation").NSAttributedStringEnumerationOptions.Reverse; type LongestEffectiveRangeNotRequired = import("ns:native/ios/Foundation").NSAttributedStringEnumerationOptions.LongestEffectiveRangeNotRequired; }
declare var NSAttributedStringFormattingOptions: typeof import("ns:native/ios/Foundation").NSAttributedStringFormattingOptions;
type NSAttributedStringFormattingOptions = import("ns:native/ios/Foundation").NSAttributedStringFormattingOptions;
declare namespace NSAttributedStringFormattingOptions { type InsertArgumentAttributesWithoutMerging = import("ns:native/ios/Foundation").NSAttributedStringFormattingOptions.InsertArgumentAttributesWithoutMerging; type ApplyReplacementIndexAttribute = import("ns:native/ios/Foundation").NSAttributedStringFormattingOptions.ApplyReplacementIndexAttribute; }
declare var NSAttributedStringMarkdownInterpretedSyntax: typeof import("ns:native/ios/Foundation").NSAttributedStringMarkdownInterpretedSyntax;
type NSAttributedStringMarkdownInterpretedSyntax = import("ns:native/ios/Foundation").NSAttributedStringMarkdownInterpretedSyntax;
declare namespace NSAttributedStringMarkdownInterpretedSyntax { type Full = import("ns:native/ios/Foundation").NSAttributedStringMarkdownInterpretedSyntax.Full; type InlineOnly = import("ns:native/ios/Foundation").NSAttributedStringMarkdownInterpretedSyntax.InlineOnly; type InlineOnlyPreservingWhitespace = import("ns:native/ios/Foundation").NSAttributedStringMarkdownInterpretedSyntax.InlineOnlyPreservingWhitespace; }
declare var NSAttributedStringMarkdownParsingFailurePolicy: typeof import("ns:native/ios/Foundation").NSAttributedStringMarkdownParsingFailurePolicy;
type NSAttributedStringMarkdownParsingFailurePolicy = import("ns:native/ios/Foundation").NSAttributedStringMarkdownParsingFailurePolicy;
declare namespace NSAttributedStringMarkdownParsingFailurePolicy { type ReturnError = import("ns:native/ios/Foundation").NSAttributedStringMarkdownParsingFailurePolicy.ReturnError; type ReturnPartiallyParsedIfPossible = import("ns:native/ios/Foundation").NSAttributedStringMarkdownParsingFailurePolicy.ReturnPartiallyParsedIfPossible; }
declare var NSAttributedStringMarkdownParsingOptions: typeof import("ns:native/ios/Foundation").NSAttributedStringMarkdownParsingOptions;
type NSAttributedStringMarkdownParsingOptions = import("ns:native/ios/Foundation").NSAttributedStringMarkdownParsingOptions;
declare namespace NSAttributedStringMarkdownParsingOptions { type Initializers = import("ns:native/ios/Foundation").NSAttributedStringMarkdownParsingOptions.Initializers; }
declare var NSAttributedStringMarkdownSourcePosition: typeof import("ns:native/ios/Foundation").NSAttributedStringMarkdownSourcePosition;
type NSAttributedStringMarkdownSourcePosition = import("ns:native/ios/Foundation").NSAttributedStringMarkdownSourcePosition;
declare namespace NSAttributedStringMarkdownSourcePosition { type Initializers = import("ns:native/ios/Foundation").NSAttributedStringMarkdownSourcePosition.Initializers; }
declare var NSAutoreleasePool: typeof import("ns:native/ios/Foundation").NSAutoreleasePool;
type NSAutoreleasePool = import("ns:native/ios/Foundation").NSAutoreleasePool;
declare namespace NSAutoreleasePool { type Initializers = import("ns:native/ios/Foundation").NSAutoreleasePool.Initializers; }
declare var NSAverageKeyValueOperator: typeof import("ns:native/ios/Foundation").NSAverageKeyValueOperator;
declare var NSBinarySearchingOptions: typeof import("ns:native/ios/Foundation").NSBinarySearchingOptions;
type NSBinarySearchingOptions = import("ns:native/ios/Foundation").NSBinarySearchingOptions;
declare namespace NSBinarySearchingOptions { type FirstEqual = import("ns:native/ios/Foundation").NSBinarySearchingOptions.FirstEqual; type LastEqual = import("ns:native/ios/Foundation").NSBinarySearchingOptions.LastEqual; type InsertionIndex = import("ns:native/ios/Foundation").NSBinarySearchingOptions.InsertionIndex; }
declare var NSBlockOperation: typeof import("ns:native/ios/Foundation").NSBlockOperation;
type NSBlockOperation = import("ns:native/ios/Foundation").NSBlockOperation;
declare namespace NSBlockOperation { type Initializers = import("ns:native/ios/Foundation").NSBlockOperation.Initializers; }
declare var NSBuddhistCalendar: typeof import("ns:native/ios/Foundation").NSBuddhistCalendar;
declare var NSBundle: typeof import("ns:native/ios/Foundation").NSBundle;
type NSBundle = import("ns:native/ios/Foundation").NSBundle;
declare namespace NSBundle { type Initializers = import("ns:native/ios/Foundation").NSBundle.Initializers; }
declare var NSBundleDidLoadNotification: typeof import("ns:native/ios/Foundation").NSBundleDidLoadNotification;
declare var NSBundleErrorMaximum: typeof import("ns:native/ios/Foundation").NSBundleErrorMaximum;
declare var NSBundleErrorMinimum: typeof import("ns:native/ios/Foundation").NSBundleErrorMinimum;
declare var NSBundleExecutableArchitectureARM64: typeof import("ns:native/ios/Foundation").NSBundleExecutableArchitectureARM64;
declare var NSBundleExecutableArchitectureI386: typeof import("ns:native/ios/Foundation").NSBundleExecutableArchitectureI386;
declare var NSBundleExecutableArchitecturePPC: typeof import("ns:native/ios/Foundation").NSBundleExecutableArchitecturePPC;
declare var NSBundleExecutableArchitecturePPC64: typeof import("ns:native/ios/Foundation").NSBundleExecutableArchitecturePPC64;
declare var NSBundleExecutableArchitectureX86_64: typeof import("ns:native/ios/Foundation").NSBundleExecutableArchitectureX86_64;
declare var NSBundleOnDemandResourceExceededMaximumSizeError: typeof import("ns:native/ios/Foundation").NSBundleOnDemandResourceExceededMaximumSizeError;
declare var NSBundleOnDemandResourceInvalidTagError: typeof import("ns:native/ios/Foundation").NSBundleOnDemandResourceInvalidTagError;
declare var NSBundleOnDemandResourceOutOfSpaceError: typeof import("ns:native/ios/Foundation").NSBundleOnDemandResourceOutOfSpaceError;
declare var NSBundleResourceRequest: typeof import("ns:native/ios/Foundation").NSBundleResourceRequest;
type NSBundleResourceRequest = import("ns:native/ios/Foundation").NSBundleResourceRequest;
declare namespace NSBundleResourceRequest { type Initializers = import("ns:native/ios/Foundation").NSBundleResourceRequest.Initializers; }
declare var NSBundleResourceRequestLoadingPriorityUrgent: typeof import("ns:native/ios/Foundation").NSBundleResourceRequestLoadingPriorityUrgent;
declare var NSBundleResourceRequestLowDiskSpaceNotification: typeof import("ns:native/ios/Foundation").NSBundleResourceRequestLowDiskSpaceNotification;
declare var NSByteCountFormatter: typeof import("ns:native/ios/Foundation").NSByteCountFormatter;
type NSByteCountFormatter = import("ns:native/ios/Foundation").NSByteCountFormatter;
declare namespace NSByteCountFormatter { type Initializers = import("ns:native/ios/Foundation").NSByteCountFormatter.Initializers; }
declare var NSByteCountFormatterCountStyle: typeof import("ns:native/ios/Foundation").NSByteCountFormatterCountStyle;
type NSByteCountFormatterCountStyle = import("ns:native/ios/Foundation").NSByteCountFormatterCountStyle;
declare namespace NSByteCountFormatterCountStyle { type File = import("ns:native/ios/Foundation").NSByteCountFormatterCountStyle.File; type Memory = import("ns:native/ios/Foundation").NSByteCountFormatterCountStyle.Memory; type Decimal = import("ns:native/ios/Foundation").NSByteCountFormatterCountStyle.Decimal; type Binary = import("ns:native/ios/Foundation").NSByteCountFormatterCountStyle.Binary; }
declare var NSByteCountFormatterUnits: typeof import("ns:native/ios/Foundation").NSByteCountFormatterUnits;
type NSByteCountFormatterUnits = import("ns:native/ios/Foundation").NSByteCountFormatterUnits;
declare namespace NSByteCountFormatterUnits { type UseDefault = import("ns:native/ios/Foundation").NSByteCountFormatterUnits.UseDefault; type UseBytes = import("ns:native/ios/Foundation").NSByteCountFormatterUnits.UseBytes; type UseKB = import("ns:native/ios/Foundation").NSByteCountFormatterUnits.UseKB; type UseMB = import("ns:native/ios/Foundation").NSByteCountFormatterUnits.UseMB; type UseGB = import("ns:native/ios/Foundation").NSByteCountFormatterUnits.UseGB; type UseTB = import("ns:native/ios/Foundation").NSByteCountFormatterUnits.UseTB; type UsePB = import("ns:native/ios/Foundation").NSByteCountFormatterUnits.UsePB; type UseEB = import("ns:native/ios/Foundation").NSByteCountFormatterUnits.UseEB; type UseZB = import("ns:native/ios/Foundation").NSByteCountFormatterUnits.UseZB; type UseYBOrHigher = import("ns:native/ios/Foundation").NSByteCountFormatterUnits.UseYBOrHigher; type UseAll = import("ns:native/ios/Foundation").NSByteCountFormatterUnits.UseAll; }
declare var NSCache: typeof import("ns:native/ios/Foundation").NSCache;
type NSCache<KeyType = any, ObjectType = any> = import("ns:native/ios/Foundation").NSCache<KeyType, ObjectType>;
declare namespace NSCache { type Initializers<KeyType = any, ObjectType = any> = import("ns:native/ios/Foundation").NSCache.Initializers<KeyType, ObjectType>; }
declare var NSCacheDelegate: typeof import("ns:native/ios/Foundation").NSCacheDelegate;
type NSCacheDelegate = import("ns:native/ios/Foundation").NSCacheDelegate;
declare var NSCachedURLResponse: typeof import("ns:native/ios/Foundation").NSCachedURLResponse;
type NSCachedURLResponse = import("ns:native/ios/Foundation").NSCachedURLResponse;
declare namespace NSCachedURLResponse { type Initializers = import("ns:native/ios/Foundation").NSCachedURLResponse.Initializers; }
declare var NSCalculationError: typeof import("ns:native/ios/Foundation").NSCalculationError;
type NSCalculationError = import("ns:native/ios/Foundation").NSCalculationError;
declare namespace NSCalculationError { type NoError = import("ns:native/ios/Foundation").NSCalculationError.NoError; type LossOfPrecision = import("ns:native/ios/Foundation").NSCalculationError.LossOfPrecision; type Underflow = import("ns:native/ios/Foundation").NSCalculationError.Underflow; type Overflow = import("ns:native/ios/Foundation").NSCalculationError.Overflow; type DivideByZero = import("ns:native/ios/Foundation").NSCalculationError.DivideByZero; }
declare var NSCalendar: typeof import("ns:native/ios/Foundation").NSCalendar;
type NSCalendar = import("ns:native/ios/Foundation").NSCalendar;
declare namespace NSCalendar { type Initializers = import("ns:native/ios/Foundation").NSCalendar.Initializers; }
declare var NSCalendarDayChangedNotification: typeof import("ns:native/ios/Foundation").NSCalendarDayChangedNotification;
declare var NSCalendarIdentifierBangla: typeof import("ns:native/ios/Foundation").NSCalendarIdentifierBangla;
declare var NSCalendarIdentifierBuddhist: typeof import("ns:native/ios/Foundation").NSCalendarIdentifierBuddhist;
declare var NSCalendarIdentifierChinese: typeof import("ns:native/ios/Foundation").NSCalendarIdentifierChinese;
declare var NSCalendarIdentifierCoptic: typeof import("ns:native/ios/Foundation").NSCalendarIdentifierCoptic;
declare var NSCalendarIdentifierDangi: typeof import("ns:native/ios/Foundation").NSCalendarIdentifierDangi;
declare var NSCalendarIdentifierEthiopicAmeteAlem: typeof import("ns:native/ios/Foundation").NSCalendarIdentifierEthiopicAmeteAlem;
declare var NSCalendarIdentifierEthiopicAmeteMihret: typeof import("ns:native/ios/Foundation").NSCalendarIdentifierEthiopicAmeteMihret;
declare var NSCalendarIdentifierGregorian: typeof import("ns:native/ios/Foundation").NSCalendarIdentifierGregorian;
declare var NSCalendarIdentifierGujarati: typeof import("ns:native/ios/Foundation").NSCalendarIdentifierGujarati;
declare var NSCalendarIdentifierHebrew: typeof import("ns:native/ios/Foundation").NSCalendarIdentifierHebrew;
declare var NSCalendarIdentifierISO8601: typeof import("ns:native/ios/Foundation").NSCalendarIdentifierISO8601;
declare var NSCalendarIdentifierIndian: typeof import("ns:native/ios/Foundation").NSCalendarIdentifierIndian;
declare var NSCalendarIdentifierIslamic: typeof import("ns:native/ios/Foundation").NSCalendarIdentifierIslamic;
declare var NSCalendarIdentifierIslamicCivil: typeof import("ns:native/ios/Foundation").NSCalendarIdentifierIslamicCivil;
declare var NSCalendarIdentifierIslamicTabular: typeof import("ns:native/ios/Foundation").NSCalendarIdentifierIslamicTabular;
declare var NSCalendarIdentifierIslamicUmmAlQura: typeof import("ns:native/ios/Foundation").NSCalendarIdentifierIslamicUmmAlQura;
declare var NSCalendarIdentifierJapanese: typeof import("ns:native/ios/Foundation").NSCalendarIdentifierJapanese;
declare var NSCalendarIdentifierKannada: typeof import("ns:native/ios/Foundation").NSCalendarIdentifierKannada;
declare var NSCalendarIdentifierMalayalam: typeof import("ns:native/ios/Foundation").NSCalendarIdentifierMalayalam;
declare var NSCalendarIdentifierMarathi: typeof import("ns:native/ios/Foundation").NSCalendarIdentifierMarathi;
declare var NSCalendarIdentifierOdia: typeof import("ns:native/ios/Foundation").NSCalendarIdentifierOdia;
declare var NSCalendarIdentifierPersian: typeof import("ns:native/ios/Foundation").NSCalendarIdentifierPersian;
declare var NSCalendarIdentifierRepublicOfChina: typeof import("ns:native/ios/Foundation").NSCalendarIdentifierRepublicOfChina;
declare var NSCalendarIdentifierTamil: typeof import("ns:native/ios/Foundation").NSCalendarIdentifierTamil;
declare var NSCalendarIdentifierTelugu: typeof import("ns:native/ios/Foundation").NSCalendarIdentifierTelugu;
declare var NSCalendarIdentifierVietnamese: typeof import("ns:native/ios/Foundation").NSCalendarIdentifierVietnamese;
declare var NSCalendarIdentifierVikram: typeof import("ns:native/ios/Foundation").NSCalendarIdentifierVikram;
declare var NSCalendarOptions: typeof import("ns:native/ios/Foundation").NSCalendarOptions;
type NSCalendarOptions = import("ns:native/ios/Foundation").NSCalendarOptions;
declare namespace NSCalendarOptions { type WrapComponents = import("ns:native/ios/Foundation").NSCalendarOptions.WrapComponents; type MatchStrictly = import("ns:native/ios/Foundation").NSCalendarOptions.MatchStrictly; type SearchBackwards = import("ns:native/ios/Foundation").NSCalendarOptions.SearchBackwards; type MatchPreviousTimePreservingSmallerUnits = import("ns:native/ios/Foundation").NSCalendarOptions.MatchPreviousTimePreservingSmallerUnits; type MatchNextTimePreservingSmallerUnits = import("ns:native/ios/Foundation").NSCalendarOptions.MatchNextTimePreservingSmallerUnits; type MatchNextTime = import("ns:native/ios/Foundation").NSCalendarOptions.MatchNextTime; type MatchFirst = import("ns:native/ios/Foundation").NSCalendarOptions.MatchFirst; type MatchLast = import("ns:native/ios/Foundation").NSCalendarOptions.MatchLast; }
declare var NSCalendarUnit: typeof import("ns:native/ios/Foundation").NSCalendarUnit;
type NSCalendarUnit = import("ns:native/ios/Foundation").NSCalendarUnit;
declare namespace NSCalendarUnit { type CalendarUnitEra = import("ns:native/ios/Foundation").NSCalendarUnit.CalendarUnitEra; type CalendarUnitYear = import("ns:native/ios/Foundation").NSCalendarUnit.CalendarUnitYear; type CalendarUnitMonth = import("ns:native/ios/Foundation").NSCalendarUnit.CalendarUnitMonth; type CalendarUnitDay = import("ns:native/ios/Foundation").NSCalendarUnit.CalendarUnitDay; type CalendarUnitHour = import("ns:native/ios/Foundation").NSCalendarUnit.CalendarUnitHour; type CalendarUnitMinute = import("ns:native/ios/Foundation").NSCalendarUnit.CalendarUnitMinute; type CalendarUnitSecond = import("ns:native/ios/Foundation").NSCalendarUnit.CalendarUnitSecond; type CalendarUnitWeekday = import("ns:native/ios/Foundation").NSCalendarUnit.CalendarUnitWeekday; type CalendarUnitWeekdayOrdinal = import("ns:native/ios/Foundation").NSCalendarUnit.CalendarUnitWeekdayOrdinal; type CalendarUnitQuarter = import("ns:native/ios/Foundation").NSCalendarUnit.CalendarUnitQuarter; type CalendarUnitWeekOfMonth = import("ns:native/ios/Foundation").NSCalendarUnit.CalendarUnitWeekOfMonth; type CalendarUnitWeekOfYear = import("ns:native/ios/Foundation").NSCalendarUnit.CalendarUnitWeekOfYear; type CalendarUnitYearForWeekOfYear = import("ns:native/ios/Foundation").NSCalendarUnit.CalendarUnitYearForWeekOfYear; type CalendarUnitNanosecond = import("ns:native/ios/Foundation").NSCalendarUnit.CalendarUnitNanosecond; type CalendarUnitDayOfYear = import("ns:native/ios/Foundation").NSCalendarUnit.CalendarUnitDayOfYear; type CalendarUnitCalendar = import("ns:native/ios/Foundation").NSCalendarUnit.CalendarUnitCalendar; type CalendarUnitTimeZone = import("ns:native/ios/Foundation").NSCalendarUnit.CalendarUnitTimeZone; type CalendarUnitIsLeapMonth = import("ns:native/ios/Foundation").NSCalendarUnit.CalendarUnitIsLeapMonth; type CalendarUnitIsRepeatedDay = import("ns:native/ios/Foundation").NSCalendarUnit.CalendarUnitIsRepeatedDay; type EraCalendarUnit = import("ns:native/ios/Foundation").NSCalendarUnit.EraCalendarUnit; type YearCalendarUnit = import("ns:native/ios/Foundation").NSCalendarUnit.YearCalendarUnit; type MonthCalendarUnit = import("ns:native/ios/Foundation").NSCalendarUnit.MonthCalendarUnit; type DayCalendarUnit = import("ns:native/ios/Foundation").NSCalendarUnit.DayCalendarUnit; type HourCalendarUnit = import("ns:native/ios/Foundation").NSCalendarUnit.HourCalendarUnit; type MinuteCalendarUnit = import("ns:native/ios/Foundation").NSCalendarUnit.MinuteCalendarUnit; type SecondCalendarUnit = import("ns:native/ios/Foundation").NSCalendarUnit.SecondCalendarUnit; type WeekCalendarUnit = import("ns:native/ios/Foundation").NSCalendarUnit.WeekCalendarUnit; type WeekdayCalendarUnit = import("ns:native/ios/Foundation").NSCalendarUnit.WeekdayCalendarUnit; type WeekdayOrdinalCalendarUnit = import("ns:native/ios/Foundation").NSCalendarUnit.WeekdayOrdinalCalendarUnit; type QuarterCalendarUnit = import("ns:native/ios/Foundation").NSCalendarUnit.QuarterCalendarUnit; type WeekOfMonthCalendarUnit = import("ns:native/ios/Foundation").NSCalendarUnit.WeekOfMonthCalendarUnit; type WeekOfYearCalendarUnit = import("ns:native/ios/Foundation").NSCalendarUnit.WeekOfYearCalendarUnit; type YearForWeekOfYearCalendarUnit = import("ns:native/ios/Foundation").NSCalendarUnit.YearForWeekOfYearCalendarUnit; type CalendarCalendarUnit = import("ns:native/ios/Foundation").NSCalendarUnit.CalendarCalendarUnit; type TimeZoneCalendarUnit = import("ns:native/ios/Foundation").NSCalendarUnit.TimeZoneCalendarUnit; }
declare var NSCharacterConversionException: typeof import("ns:native/ios/Foundation").NSCharacterConversionException;
declare var NSCharacterSet: typeof import("ns:native/ios/Foundation").NSCharacterSet;
type NSCharacterSet = import("ns:native/ios/Foundation").NSCharacterSet;
declare namespace NSCharacterSet { type Initializers = import("ns:native/ios/Foundation").NSCharacterSet.Initializers; }
declare var NSChineseCalendar: typeof import("ns:native/ios/Foundation").NSChineseCalendar;
declare function NSClassFromString(...args: Parameters<typeof import("ns:native/ios/Foundation").NSClassFromString>): ReturnType<typeof import("ns:native/ios/Foundation").NSClassFromString>;
declare var NSCloudSharingConflictError: typeof import("ns:native/ios/Foundation").NSCloudSharingConflictError;
declare var NSCloudSharingErrorMaximum: typeof import("ns:native/ios/Foundation").NSCloudSharingErrorMaximum;
declare var NSCloudSharingErrorMinimum: typeof import("ns:native/ios/Foundation").NSCloudSharingErrorMinimum;
declare var NSCloudSharingNetworkFailureError: typeof import("ns:native/ios/Foundation").NSCloudSharingNetworkFailureError;
declare var NSCloudSharingNoPermissionError: typeof import("ns:native/ios/Foundation").NSCloudSharingNoPermissionError;
declare var NSCloudSharingOtherError: typeof import("ns:native/ios/Foundation").NSCloudSharingOtherError;
declare var NSCloudSharingQuotaExceededError: typeof import("ns:native/ios/Foundation").NSCloudSharingQuotaExceededError;
declare var NSCloudSharingTooManyParticipantsError: typeof import("ns:native/ios/Foundation").NSCloudSharingTooManyParticipantsError;
declare var NSCocoaErrorDomain: typeof import("ns:native/ios/Foundation").NSCocoaErrorDomain;
declare var NSCoder: typeof import("ns:native/ios/Foundation").NSCoder;
type NSCoder = import("ns:native/ios/Foundation").NSCoder;
declare namespace NSCoder { type Initializers = import("ns:native/ios/Foundation").NSCoder.Initializers; }
declare var NSCoderErrorMaximum: typeof import("ns:native/ios/Foundation").NSCoderErrorMaximum;
declare var NSCoderErrorMinimum: typeof import("ns:native/ios/Foundation").NSCoderErrorMinimum;
declare var NSCoderInvalidValueError: typeof import("ns:native/ios/Foundation").NSCoderInvalidValueError;
declare var NSCoderReadCorruptError: typeof import("ns:native/ios/Foundation").NSCoderReadCorruptError;
declare var NSCoderValueNotFoundError: typeof import("ns:native/ios/Foundation").NSCoderValueNotFoundError;
declare var NSCoding: typeof import("ns:native/ios/Foundation").NSCoding;
type NSCoding = import("ns:native/ios/Foundation").NSCoding;
declare var NSCollectionChangeType: typeof import("ns:native/ios/Foundation").NSCollectionChangeType;
type NSCollectionChangeType = import("ns:native/ios/Foundation").NSCollectionChangeType;
declare namespace NSCollectionChangeType { type Insert = import("ns:native/ios/Foundation").NSCollectionChangeType.Insert; type Remove = import("ns:native/ios/Foundation").NSCollectionChangeType.Remove; }
declare function NSCompareHashTables(...args: Parameters<typeof import("ns:native/ios/Foundation").NSCompareHashTables>): ReturnType<typeof import("ns:native/ios/Foundation").NSCompareHashTables>;
declare function NSCompareMapTables(...args: Parameters<typeof import("ns:native/ios/Foundation").NSCompareMapTables>): ReturnType<typeof import("ns:native/ios/Foundation").NSCompareMapTables>;
declare var NSComparisonPredicate: typeof import("ns:native/ios/Foundation").NSComparisonPredicate;
type NSComparisonPredicate = import("ns:native/ios/Foundation").NSComparisonPredicate;
declare namespace NSComparisonPredicate { type Initializers = import("ns:native/ios/Foundation").NSComparisonPredicate.Initializers; }
declare var NSComparisonPredicateModifier: typeof import("ns:native/ios/Foundation").NSComparisonPredicateModifier;
type NSComparisonPredicateModifier = import("ns:native/ios/Foundation").NSComparisonPredicateModifier;
declare namespace NSComparisonPredicateModifier { type DirectPredicateModifier = import("ns:native/ios/Foundation").NSComparisonPredicateModifier.DirectPredicateModifier; type AllPredicateModifier = import("ns:native/ios/Foundation").NSComparisonPredicateModifier.AllPredicateModifier; type AnyPredicateModifier = import("ns:native/ios/Foundation").NSComparisonPredicateModifier.AnyPredicateModifier; }
declare var NSComparisonPredicateOptions: typeof import("ns:native/ios/Foundation").NSComparisonPredicateOptions;
type NSComparisonPredicateOptions = import("ns:native/ios/Foundation").NSComparisonPredicateOptions;
declare namespace NSComparisonPredicateOptions { type CaseInsensitivePredicateOption = import("ns:native/ios/Foundation").NSComparisonPredicateOptions.CaseInsensitivePredicateOption; type DiacriticInsensitivePredicateOption = import("ns:native/ios/Foundation").NSComparisonPredicateOptions.DiacriticInsensitivePredicateOption; type NormalizedPredicateOption = import("ns:native/ios/Foundation").NSComparisonPredicateOptions.NormalizedPredicateOption; }
declare var NSComparisonResult: typeof import("ns:native/ios/Foundation").NSComparisonResult;
type NSComparisonResult = import("ns:native/ios/Foundation").NSComparisonResult;
declare namespace NSComparisonResult { type OrderedAscending = import("ns:native/ios/Foundation").NSComparisonResult.OrderedAscending; type OrderedSame = import("ns:native/ios/Foundation").NSComparisonResult.OrderedSame; type OrderedDescending = import("ns:native/ios/Foundation").NSComparisonResult.OrderedDescending; }
declare var NSCompoundPredicate: typeof import("ns:native/ios/Foundation").NSCompoundPredicate;
type NSCompoundPredicate = import("ns:native/ios/Foundation").NSCompoundPredicate;
declare namespace NSCompoundPredicate { type Initializers = import("ns:native/ios/Foundation").NSCompoundPredicate.Initializers; }
declare var NSCompoundPredicateType: typeof import("ns:native/ios/Foundation").NSCompoundPredicateType;
type NSCompoundPredicateType = import("ns:native/ios/Foundation").NSCompoundPredicateType;
declare namespace NSCompoundPredicateType { type NotPredicateType = import("ns:native/ios/Foundation").NSCompoundPredicateType.NotPredicateType; type AndPredicateType = import("ns:native/ios/Foundation").NSCompoundPredicateType.AndPredicateType; type OrPredicateType = import("ns:native/ios/Foundation").NSCompoundPredicateType.OrPredicateType; }
declare var NSCompressionErrorMaximum: typeof import("ns:native/ios/Foundation").NSCompressionErrorMaximum;
declare var NSCompressionErrorMinimum: typeof import("ns:native/ios/Foundation").NSCompressionErrorMinimum;
declare var NSCompressionFailedError: typeof import("ns:native/ios/Foundation").NSCompressionFailedError;
declare var NSCondition: typeof import("ns:native/ios/Foundation").NSCondition;
type NSCondition = import("ns:native/ios/Foundation").NSCondition;
declare namespace NSCondition { type Initializers = import("ns:native/ios/Foundation").NSCondition.Initializers; }
declare var NSConditionLock: typeof import("ns:native/ios/Foundation").NSConditionLock;
type NSConditionLock = import("ns:native/ios/Foundation").NSConditionLock;
declare namespace NSConditionLock { type Initializers = import("ns:native/ios/Foundation").NSConditionLock.Initializers; }
declare var NSConstantString: typeof import("ns:native/ios/Foundation").NSConstantString;
type NSConstantString = import("ns:native/ios/Foundation").NSConstantString;
declare namespace NSConstantString { type Initializers = import("ns:native/ios/Foundation").NSConstantString.Initializers; }
declare function NSCopyHashTableWithZone(...args: Parameters<typeof import("ns:native/ios/Foundation").NSCopyHashTableWithZone>): ReturnType<typeof import("ns:native/ios/Foundation").NSCopyHashTableWithZone>;
declare function NSCopyMapTableWithZone(...args: Parameters<typeof import("ns:native/ios/Foundation").NSCopyMapTableWithZone>): ReturnType<typeof import("ns:native/ios/Foundation").NSCopyMapTableWithZone>;
declare function NSCopyMemoryPages(...args: Parameters<typeof import("ns:native/ios/Foundation").NSCopyMemoryPages>): ReturnType<typeof import("ns:native/ios/Foundation").NSCopyMemoryPages>;
declare function NSCopyObject(...args: Parameters<typeof import("ns:native/ios/Foundation").NSCopyObject>): ReturnType<typeof import("ns:native/ios/Foundation").NSCopyObject>;
declare var NSCopying: typeof import("ns:native/ios/Foundation").NSCopying;
type NSCopying = import("ns:native/ios/Foundation").NSCopying;
declare function NSCountHashTable(...args: Parameters<typeof import("ns:native/ios/Foundation").NSCountHashTable>): ReturnType<typeof import("ns:native/ios/Foundation").NSCountHashTable>;
declare var NSCountKeyValueOperator: typeof import("ns:native/ios/Foundation").NSCountKeyValueOperator;
declare function NSCountMapTable(...args: Parameters<typeof import("ns:native/ios/Foundation").NSCountMapTable>): ReturnType<typeof import("ns:native/ios/Foundation").NSCountMapTable>;
declare var NSCountedSet: typeof import("ns:native/ios/Foundation").NSCountedSet;
type NSCountedSet<ObjectType = any> = import("ns:native/ios/Foundation").NSCountedSet<ObjectType>;
declare namespace NSCountedSet { type Initializers<ObjectType = any> = import("ns:native/ios/Foundation").NSCountedSet.Initializers<ObjectType>; }
declare function NSCreateHashTable(...args: Parameters<typeof import("ns:native/ios/Foundation").NSCreateHashTable>): ReturnType<typeof import("ns:native/ios/Foundation").NSCreateHashTable>;
declare function NSCreateHashTableWithZone(...args: Parameters<typeof import("ns:native/ios/Foundation").NSCreateHashTableWithZone>): ReturnType<typeof import("ns:native/ios/Foundation").NSCreateHashTableWithZone>;
declare function NSCreateMapTable(...args: Parameters<typeof import("ns:native/ios/Foundation").NSCreateMapTable>): ReturnType<typeof import("ns:native/ios/Foundation").NSCreateMapTable>;
declare function NSCreateMapTableWithZone(...args: Parameters<typeof import("ns:native/ios/Foundation").NSCreateMapTableWithZone>): ReturnType<typeof import("ns:native/ios/Foundation").NSCreateMapTableWithZone>;
declare function NSCreateZone(...args: Parameters<typeof import("ns:native/ios/Foundation").NSCreateZone>): ReturnType<typeof import("ns:native/ios/Foundation").NSCreateZone>;
declare var NSCurrentLocaleDidChangeNotification: typeof import("ns:native/ios/Foundation").NSCurrentLocaleDidChangeNotification;
declare var NSData: typeof import("ns:native/ios/Foundation").NSData;
type NSData = import("ns:native/ios/Foundation").NSData;
declare namespace NSData { type Initializers = import("ns:native/ios/Foundation").NSData.Initializers; }
declare var NSDataBase64DecodingOptions: typeof import("ns:native/ios/Foundation").NSDataBase64DecodingOptions;
type NSDataBase64DecodingOptions = import("ns:native/ios/Foundation").NSDataBase64DecodingOptions;
declare namespace NSDataBase64DecodingOptions { type IgnoreUnknownCharacters = import("ns:native/ios/Foundation").NSDataBase64DecodingOptions.IgnoreUnknownCharacters; }
declare var NSDataBase64EncodingOptions: typeof import("ns:native/ios/Foundation").NSDataBase64EncodingOptions;
type NSDataBase64EncodingOptions = import("ns:native/ios/Foundation").NSDataBase64EncodingOptions;
declare namespace NSDataBase64EncodingOptions { type Encoding64CharacterLineLength = import("ns:native/ios/Foundation").NSDataBase64EncodingOptions.Encoding64CharacterLineLength; type Encoding76CharacterLineLength = import("ns:native/ios/Foundation").NSDataBase64EncodingOptions.Encoding76CharacterLineLength; type EncodingEndLineWithCarriageReturn = import("ns:native/ios/Foundation").NSDataBase64EncodingOptions.EncodingEndLineWithCarriageReturn; type EncodingEndLineWithLineFeed = import("ns:native/ios/Foundation").NSDataBase64EncodingOptions.EncodingEndLineWithLineFeed; }
declare var NSDataCompressionAlgorithm: typeof import("ns:native/ios/Foundation").NSDataCompressionAlgorithm;
type NSDataCompressionAlgorithm = import("ns:native/ios/Foundation").NSDataCompressionAlgorithm;
declare namespace NSDataCompressionAlgorithm { type LZFSE = import("ns:native/ios/Foundation").NSDataCompressionAlgorithm.LZFSE; type LZ4 = import("ns:native/ios/Foundation").NSDataCompressionAlgorithm.LZ4; type LZMA = import("ns:native/ios/Foundation").NSDataCompressionAlgorithm.LZMA; type Zlib = import("ns:native/ios/Foundation").NSDataCompressionAlgorithm.Zlib; }
declare var NSDataDetector: typeof import("ns:native/ios/Foundation").NSDataDetector;
type NSDataDetector = import("ns:native/ios/Foundation").NSDataDetector;
declare namespace NSDataDetector { type Initializers = import("ns:native/ios/Foundation").NSDataDetector.Initializers; }
declare var NSDataReadingOptions: typeof import("ns:native/ios/Foundation").NSDataReadingOptions;
type NSDataReadingOptions = import("ns:native/ios/Foundation").NSDataReadingOptions;
declare namespace NSDataReadingOptions { type DataReadingMappedIfSafe = import("ns:native/ios/Foundation").NSDataReadingOptions.DataReadingMappedIfSafe; type DataReadingUncached = import("ns:native/ios/Foundation").NSDataReadingOptions.DataReadingUncached; type DataReadingMappedAlways = import("ns:native/ios/Foundation").NSDataReadingOptions.DataReadingMappedAlways; type DataReadingMapped = import("ns:native/ios/Foundation").NSDataReadingOptions.DataReadingMapped; type MappedRead = import("ns:native/ios/Foundation").NSDataReadingOptions.MappedRead; type UncachedRead = import("ns:native/ios/Foundation").NSDataReadingOptions.UncachedRead; }
declare var NSDataSearchOptions: typeof import("ns:native/ios/Foundation").NSDataSearchOptions;
type NSDataSearchOptions = import("ns:native/ios/Foundation").NSDataSearchOptions;
declare namespace NSDataSearchOptions { type Backwards = import("ns:native/ios/Foundation").NSDataSearchOptions.Backwards; type Anchored = import("ns:native/ios/Foundation").NSDataSearchOptions.Anchored; }
declare var NSDataWritingOptions: typeof import("ns:native/ios/Foundation").NSDataWritingOptions;
type NSDataWritingOptions = import("ns:native/ios/Foundation").NSDataWritingOptions;
declare namespace NSDataWritingOptions { type DataWritingAtomic = import("ns:native/ios/Foundation").NSDataWritingOptions.DataWritingAtomic; type DataWritingWithoutOverwriting = import("ns:native/ios/Foundation").NSDataWritingOptions.DataWritingWithoutOverwriting; type DataWritingFileProtectionNone = import("ns:native/ios/Foundation").NSDataWritingOptions.DataWritingFileProtectionNone; type DataWritingFileProtectionComplete = import("ns:native/ios/Foundation").NSDataWritingOptions.DataWritingFileProtectionComplete; type DataWritingFileProtectionCompleteUnlessOpen = import("ns:native/ios/Foundation").NSDataWritingOptions.DataWritingFileProtectionCompleteUnlessOpen; type DataWritingFileProtectionCompleteUntilFirstUserAuthentication = import("ns:native/ios/Foundation").NSDataWritingOptions.DataWritingFileProtectionCompleteUntilFirstUserAuthentication; type DataWritingFileProtectionCompleteWhenUserInactive = import("ns:native/ios/Foundation").NSDataWritingOptions.DataWritingFileProtectionCompleteWhenUserInactive; type DataWritingFileProtectionMask = import("ns:native/ios/Foundation").NSDataWritingOptions.DataWritingFileProtectionMask; type AtomicWrite = import("ns:native/ios/Foundation").NSDataWritingOptions.AtomicWrite; }
declare var NSDate: typeof import("ns:native/ios/Foundation").NSDate;
type NSDate = import("ns:native/ios/Foundation").NSDate;
declare namespace NSDate { type Initializers = import("ns:native/ios/Foundation").NSDate.Initializers; }
declare var NSDateComponentUndefined: typeof import("ns:native/ios/Foundation").NSDateComponentUndefined;
declare var NSDateComponents: typeof import("ns:native/ios/Foundation").NSDateComponents;
type NSDateComponents = import("ns:native/ios/Foundation").NSDateComponents;
declare namespace NSDateComponents { type Initializers = import("ns:native/ios/Foundation").NSDateComponents.Initializers; }
declare var NSDateComponentsFormatter: typeof import("ns:native/ios/Foundation").NSDateComponentsFormatter;
type NSDateComponentsFormatter = import("ns:native/ios/Foundation").NSDateComponentsFormatter;
declare namespace NSDateComponentsFormatter { type Initializers = import("ns:native/ios/Foundation").NSDateComponentsFormatter.Initializers; }
declare var NSDateComponentsFormatterUnitsStyle: typeof import("ns:native/ios/Foundation").NSDateComponentsFormatterUnitsStyle;
type NSDateComponentsFormatterUnitsStyle = import("ns:native/ios/Foundation").NSDateComponentsFormatterUnitsStyle;
declare namespace NSDateComponentsFormatterUnitsStyle { type Positional = import("ns:native/ios/Foundation").NSDateComponentsFormatterUnitsStyle.Positional; type Abbreviated = import("ns:native/ios/Foundation").NSDateComponentsFormatterUnitsStyle.Abbreviated; type Short = import("ns:native/ios/Foundation").NSDateComponentsFormatterUnitsStyle.Short; type Full = import("ns:native/ios/Foundation").NSDateComponentsFormatterUnitsStyle.Full; type SpellOut = import("ns:native/ios/Foundation").NSDateComponentsFormatterUnitsStyle.SpellOut; type Brief = import("ns:native/ios/Foundation").NSDateComponentsFormatterUnitsStyle.Brief; }
declare var NSDateComponentsFormatterZeroFormattingBehavior: typeof import("ns:native/ios/Foundation").NSDateComponentsFormatterZeroFormattingBehavior;
type NSDateComponentsFormatterZeroFormattingBehavior = import("ns:native/ios/Foundation").NSDateComponentsFormatterZeroFormattingBehavior;
declare namespace NSDateComponentsFormatterZeroFormattingBehavior { type None = import("ns:native/ios/Foundation").NSDateComponentsFormatterZeroFormattingBehavior.None; type Default = import("ns:native/ios/Foundation").NSDateComponentsFormatterZeroFormattingBehavior.Default; type DropLeading = import("ns:native/ios/Foundation").NSDateComponentsFormatterZeroFormattingBehavior.DropLeading; type DropMiddle = import("ns:native/ios/Foundation").NSDateComponentsFormatterZeroFormattingBehavior.DropMiddle; type DropTrailing = import("ns:native/ios/Foundation").NSDateComponentsFormatterZeroFormattingBehavior.DropTrailing; type DropAll = import("ns:native/ios/Foundation").NSDateComponentsFormatterZeroFormattingBehavior.DropAll; type Pad = import("ns:native/ios/Foundation").NSDateComponentsFormatterZeroFormattingBehavior.Pad; }
declare var NSDateFormatter: typeof import("ns:native/ios/Foundation").NSDateFormatter;
type NSDateFormatter = import("ns:native/ios/Foundation").NSDateFormatter;
declare namespace NSDateFormatter { type Initializers = import("ns:native/ios/Foundation").NSDateFormatter.Initializers; }
declare var NSDateFormatterBehavior: typeof import("ns:native/ios/Foundation").NSDateFormatterBehavior;
type NSDateFormatterBehavior = import("ns:native/ios/Foundation").NSDateFormatterBehavior;
declare namespace NSDateFormatterBehavior { type BehaviorDefault = import("ns:native/ios/Foundation").NSDateFormatterBehavior.BehaviorDefault; type Behavior10_4 = import("ns:native/ios/Foundation").NSDateFormatterBehavior.Behavior10_4; }
declare var NSDateFormatterStyle: typeof import("ns:native/ios/Foundation").NSDateFormatterStyle;
type NSDateFormatterStyle = import("ns:native/ios/Foundation").NSDateFormatterStyle;
declare namespace NSDateFormatterStyle { type NoStyle = import("ns:native/ios/Foundation").NSDateFormatterStyle.NoStyle; type ShortStyle = import("ns:native/ios/Foundation").NSDateFormatterStyle.ShortStyle; type MediumStyle = import("ns:native/ios/Foundation").NSDateFormatterStyle.MediumStyle; type LongStyle = import("ns:native/ios/Foundation").NSDateFormatterStyle.LongStyle; type FullStyle = import("ns:native/ios/Foundation").NSDateFormatterStyle.FullStyle; }
declare var NSDateInterval: typeof import("ns:native/ios/Foundation").NSDateInterval;
type NSDateInterval = import("ns:native/ios/Foundation").NSDateInterval;
declare namespace NSDateInterval { type Initializers = import("ns:native/ios/Foundation").NSDateInterval.Initializers; }
declare var NSDateIntervalFormatter: typeof import("ns:native/ios/Foundation").NSDateIntervalFormatter;
type NSDateIntervalFormatter = import("ns:native/ios/Foundation").NSDateIntervalFormatter;
declare namespace NSDateIntervalFormatter { type Initializers = import("ns:native/ios/Foundation").NSDateIntervalFormatter.Initializers; }
declare var NSDateIntervalFormatterStyle: typeof import("ns:native/ios/Foundation").NSDateIntervalFormatterStyle;
type NSDateIntervalFormatterStyle = import("ns:native/ios/Foundation").NSDateIntervalFormatterStyle;
declare namespace NSDateIntervalFormatterStyle { type NoStyle = import("ns:native/ios/Foundation").NSDateIntervalFormatterStyle.NoStyle; type ShortStyle = import("ns:native/ios/Foundation").NSDateIntervalFormatterStyle.ShortStyle; type MediumStyle = import("ns:native/ios/Foundation").NSDateIntervalFormatterStyle.MediumStyle; type LongStyle = import("ns:native/ios/Foundation").NSDateIntervalFormatterStyle.LongStyle; type FullStyle = import("ns:native/ios/Foundation").NSDateIntervalFormatterStyle.FullStyle; }
declare function NSDeallocateMemoryPages(...args: Parameters<typeof import("ns:native/ios/Foundation").NSDeallocateMemoryPages>): ReturnType<typeof import("ns:native/ios/Foundation").NSDeallocateMemoryPages>;
declare function NSDeallocateObject(...args: Parameters<typeof import("ns:native/ios/Foundation").NSDeallocateObject>): ReturnType<typeof import("ns:native/ios/Foundation").NSDeallocateObject>;
declare var NSDebugDescriptionErrorKey: typeof import("ns:native/ios/Foundation").NSDebugDescriptionErrorKey;
declare var NSDecimal: typeof import("ns:native/ios/Foundation").NSDecimal;
type NSDecimal = import("ns:native/ios/Foundation").NSDecimal;
declare function NSDecimalAdd(...args: Parameters<typeof import("ns:native/ios/Foundation").NSDecimalAdd>): ReturnType<typeof import("ns:native/ios/Foundation").NSDecimalAdd>;
declare function NSDecimalCompact(...args: Parameters<typeof import("ns:native/ios/Foundation").NSDecimalCompact>): ReturnType<typeof import("ns:native/ios/Foundation").NSDecimalCompact>;
declare function NSDecimalCompare(...args: Parameters<typeof import("ns:native/ios/Foundation").NSDecimalCompare>): ReturnType<typeof import("ns:native/ios/Foundation").NSDecimalCompare>;
declare function NSDecimalCopy(...args: Parameters<typeof import("ns:native/ios/Foundation").NSDecimalCopy>): ReturnType<typeof import("ns:native/ios/Foundation").NSDecimalCopy>;
declare function NSDecimalDivide(...args: Parameters<typeof import("ns:native/ios/Foundation").NSDecimalDivide>): ReturnType<typeof import("ns:native/ios/Foundation").NSDecimalDivide>;
declare function NSDecimalMultiply(...args: Parameters<typeof import("ns:native/ios/Foundation").NSDecimalMultiply>): ReturnType<typeof import("ns:native/ios/Foundation").NSDecimalMultiply>;
declare function NSDecimalMultiplyByPowerOf10(...args: Parameters<typeof import("ns:native/ios/Foundation").NSDecimalMultiplyByPowerOf10>): ReturnType<typeof import("ns:native/ios/Foundation").NSDecimalMultiplyByPowerOf10>;
declare function NSDecimalNormalize(...args: Parameters<typeof import("ns:native/ios/Foundation").NSDecimalNormalize>): ReturnType<typeof import("ns:native/ios/Foundation").NSDecimalNormalize>;
declare var NSDecimalNumber: typeof import("ns:native/ios/Foundation").NSDecimalNumber;
type NSDecimalNumber = import("ns:native/ios/Foundation").NSDecimalNumber;
declare namespace NSDecimalNumber { type Initializers = import("ns:native/ios/Foundation").NSDecimalNumber.Initializers; }
declare var NSDecimalNumberBehaviors: typeof import("ns:native/ios/Foundation").NSDecimalNumberBehaviors;
type NSDecimalNumberBehaviors = import("ns:native/ios/Foundation").NSDecimalNumberBehaviors;
declare var NSDecimalNumberDivideByZeroException: typeof import("ns:native/ios/Foundation").NSDecimalNumberDivideByZeroException;
declare var NSDecimalNumberExactnessException: typeof import("ns:native/ios/Foundation").NSDecimalNumberExactnessException;
declare var NSDecimalNumberHandler: typeof import("ns:native/ios/Foundation").NSDecimalNumberHandler;
type NSDecimalNumberHandler = import("ns:native/ios/Foundation").NSDecimalNumberHandler;
declare namespace NSDecimalNumberHandler { type Initializers = import("ns:native/ios/Foundation").NSDecimalNumberHandler.Initializers; }
declare var NSDecimalNumberOverflowException: typeof import("ns:native/ios/Foundation").NSDecimalNumberOverflowException;
declare var NSDecimalNumberUnderflowException: typeof import("ns:native/ios/Foundation").NSDecimalNumberUnderflowException;
declare function NSDecimalPower(...args: Parameters<typeof import("ns:native/ios/Foundation").NSDecimalPower>): ReturnType<typeof import("ns:native/ios/Foundation").NSDecimalPower>;
declare function NSDecimalRound(...args: Parameters<typeof import("ns:native/ios/Foundation").NSDecimalRound>): ReturnType<typeof import("ns:native/ios/Foundation").NSDecimalRound>;
declare function NSDecimalString(...args: Parameters<typeof import("ns:native/ios/Foundation").NSDecimalString>): ReturnType<typeof import("ns:native/ios/Foundation").NSDecimalString>;
declare function NSDecimalSubtract(...args: Parameters<typeof import("ns:native/ios/Foundation").NSDecimalSubtract>): ReturnType<typeof import("ns:native/ios/Foundation").NSDecimalSubtract>;
declare var NSDecodingFailurePolicy: typeof import("ns:native/ios/Foundation").NSDecodingFailurePolicy;
type NSDecodingFailurePolicy = import("ns:native/ios/Foundation").NSDecodingFailurePolicy;
declare namespace NSDecodingFailurePolicy { type RaiseException = import("ns:native/ios/Foundation").NSDecodingFailurePolicy.RaiseException; type SetErrorAndReturn = import("ns:native/ios/Foundation").NSDecodingFailurePolicy.SetErrorAndReturn; }
declare var NSDecompressionFailedError: typeof import("ns:native/ios/Foundation").NSDecompressionFailedError;
declare function NSDecrementExtraRefCountWasZero(...args: Parameters<typeof import("ns:native/ios/Foundation").NSDecrementExtraRefCountWasZero>): ReturnType<typeof import("ns:native/ios/Foundation").NSDecrementExtraRefCountWasZero>;
declare function NSDefaultMallocZone(...args: Parameters<typeof import("ns:native/ios/Foundation").NSDefaultMallocZone>): ReturnType<typeof import("ns:native/ios/Foundation").NSDefaultMallocZone>;
declare var NSDefaultRunLoopMode: typeof import("ns:native/ios/Foundation").NSDefaultRunLoopMode;
declare var NSDestinationInvalidException: typeof import("ns:native/ios/Foundation").NSDestinationInvalidException;
declare var NSDictionary: typeof import("ns:native/ios/Foundation").NSDictionary;
type NSDictionary<KeyType = any, ObjectType = any> = import("ns:native/ios/Foundation").NSDictionary<KeyType, ObjectType>;
declare namespace NSDictionary { type Initializers<KeyType = any, ObjectType = any> = import("ns:native/ios/Foundation").NSDictionary.Initializers<KeyType, ObjectType>; }
declare var NSDidBecomeSingleThreadedNotification: typeof import("ns:native/ios/Foundation").NSDidBecomeSingleThreadedNotification;
declare var NSDimension: typeof import("ns:native/ios/Foundation").NSDimension;
type NSDimension = import("ns:native/ios/Foundation").NSDimension;
declare namespace NSDimension { type Initializers = import("ns:native/ios/Foundation").NSDimension.Initializers; }
declare var NSDirectoryEnumerationOptions: typeof import("ns:native/ios/Foundation").NSDirectoryEnumerationOptions;
type NSDirectoryEnumerationOptions = import("ns:native/ios/Foundation").NSDirectoryEnumerationOptions;
declare namespace NSDirectoryEnumerationOptions { type SkipsSubdirectoryDescendants = import("ns:native/ios/Foundation").NSDirectoryEnumerationOptions.SkipsSubdirectoryDescendants; type SkipsPackageDescendants = import("ns:native/ios/Foundation").NSDirectoryEnumerationOptions.SkipsPackageDescendants; type SkipsHiddenFiles = import("ns:native/ios/Foundation").NSDirectoryEnumerationOptions.SkipsHiddenFiles; type IncludesDirectoriesPostOrder = import("ns:native/ios/Foundation").NSDirectoryEnumerationOptions.IncludesDirectoriesPostOrder; type ProducesRelativePathURLs = import("ns:native/ios/Foundation").NSDirectoryEnumerationOptions.ProducesRelativePathURLs; }
declare var NSDirectoryEnumerator: typeof import("ns:native/ios/Foundation").NSDirectoryEnumerator;
type NSDirectoryEnumerator<ObjectType = any> = import("ns:native/ios/Foundation").NSDirectoryEnumerator<ObjectType>;
declare namespace NSDirectoryEnumerator { type Initializers<ObjectType = any> = import("ns:native/ios/Foundation").NSDirectoryEnumerator.Initializers<ObjectType>; }
declare var NSDiscardableContent: typeof import("ns:native/ios/Foundation").NSDiscardableContent;
type NSDiscardableContent = import("ns:native/ios/Foundation").NSDiscardableContent;
declare var NSDistinctUnionOfArraysKeyValueOperator: typeof import("ns:native/ios/Foundation").NSDistinctUnionOfArraysKeyValueOperator;
declare var NSDistinctUnionOfObjectsKeyValueOperator: typeof import("ns:native/ios/Foundation").NSDistinctUnionOfObjectsKeyValueOperator;
declare var NSDistinctUnionOfSetsKeyValueOperator: typeof import("ns:native/ios/Foundation").NSDistinctUnionOfSetsKeyValueOperator;
declare function NSEndHashTableEnumeration(...args: Parameters<typeof import("ns:native/ios/Foundation").NSEndHashTableEnumeration>): ReturnType<typeof import("ns:native/ios/Foundation").NSEndHashTableEnumeration>;
declare function NSEndMapTableEnumeration(...args: Parameters<typeof import("ns:native/ios/Foundation").NSEndMapTableEnumeration>): ReturnType<typeof import("ns:native/ios/Foundation").NSEndMapTableEnumeration>;
declare var NSEnergyFormatter: typeof import("ns:native/ios/Foundation").NSEnergyFormatter;
type NSEnergyFormatter = import("ns:native/ios/Foundation").NSEnergyFormatter;
declare namespace NSEnergyFormatter { type Initializers = import("ns:native/ios/Foundation").NSEnergyFormatter.Initializers; }
declare var NSEnergyFormatterUnit: typeof import("ns:native/ios/Foundation").NSEnergyFormatterUnit;
type NSEnergyFormatterUnit = import("ns:native/ios/Foundation").NSEnergyFormatterUnit;
declare namespace NSEnergyFormatterUnit { type Joule = import("ns:native/ios/Foundation").NSEnergyFormatterUnit.Joule; type Kilojoule = import("ns:native/ios/Foundation").NSEnergyFormatterUnit.Kilojoule; type Calorie = import("ns:native/ios/Foundation").NSEnergyFormatterUnit.Calorie; type Kilocalorie = import("ns:native/ios/Foundation").NSEnergyFormatterUnit.Kilocalorie; }
declare function NSEnumerateHashTable(...args: Parameters<typeof import("ns:native/ios/Foundation").NSEnumerateHashTable>): ReturnType<typeof import("ns:native/ios/Foundation").NSEnumerateHashTable>;
declare function NSEnumerateMapTable(...args: Parameters<typeof import("ns:native/ios/Foundation").NSEnumerateMapTable>): ReturnType<typeof import("ns:native/ios/Foundation").NSEnumerateMapTable>;
declare var NSEnumerationOptions: typeof import("ns:native/ios/Foundation").NSEnumerationOptions;
type NSEnumerationOptions = import("ns:native/ios/Foundation").NSEnumerationOptions;
declare namespace NSEnumerationOptions { type Concurrent = import("ns:native/ios/Foundation").NSEnumerationOptions.Concurrent; type Reverse = import("ns:native/ios/Foundation").NSEnumerationOptions.Reverse; }
declare var NSEnumerator: typeof import("ns:native/ios/Foundation").NSEnumerator;
type NSEnumerator<ObjectType = any> = import("ns:native/ios/Foundation").NSEnumerator<ObjectType>;
declare namespace NSEnumerator { type Initializers<ObjectType = any> = import("ns:native/ios/Foundation").NSEnumerator.Initializers<ObjectType>; }
declare var NSError: typeof import("ns:native/ios/Foundation").NSError;
type NSError = import("ns:native/ios/Foundation").NSError;
declare namespace NSError { type Initializers = import("ns:native/ios/Foundation").NSError.Initializers; }
declare var NSErrorFailingURLStringKey: typeof import("ns:native/ios/Foundation").NSErrorFailingURLStringKey;
declare var NSException: typeof import("ns:native/ios/Foundation").NSException;
type NSException = import("ns:native/ios/Foundation").NSException;
declare namespace NSException { type Initializers = import("ns:native/ios/Foundation").NSException.Initializers; }
declare var NSExecutableArchitectureMismatchError: typeof import("ns:native/ios/Foundation").NSExecutableArchitectureMismatchError;
declare var NSExecutableErrorMaximum: typeof import("ns:native/ios/Foundation").NSExecutableErrorMaximum;
declare var NSExecutableErrorMinimum: typeof import("ns:native/ios/Foundation").NSExecutableErrorMinimum;
declare var NSExecutableLinkError: typeof import("ns:native/ios/Foundation").NSExecutableLinkError;
declare var NSExecutableLoadError: typeof import("ns:native/ios/Foundation").NSExecutableLoadError;
declare var NSExecutableNotLoadableError: typeof import("ns:native/ios/Foundation").NSExecutableNotLoadableError;
declare var NSExecutableRuntimeMismatchError: typeof import("ns:native/ios/Foundation").NSExecutableRuntimeMismatchError;
declare var NSExpression: typeof import("ns:native/ios/Foundation").NSExpression;
type NSExpression = import("ns:native/ios/Foundation").NSExpression;
declare namespace NSExpression { type Initializers = import("ns:native/ios/Foundation").NSExpression.Initializers; }
declare var NSExpressionType: typeof import("ns:native/ios/Foundation").NSExpressionType;
type NSExpressionType = import("ns:native/ios/Foundation").NSExpressionType;
declare namespace NSExpressionType { type ConstantValueExpressionType = import("ns:native/ios/Foundation").NSExpressionType.ConstantValueExpressionType; type EvaluatedObjectExpressionType = import("ns:native/ios/Foundation").NSExpressionType.EvaluatedObjectExpressionType; type VariableExpressionType = import("ns:native/ios/Foundation").NSExpressionType.VariableExpressionType; type KeyPathExpressionType = import("ns:native/ios/Foundation").NSExpressionType.KeyPathExpressionType; type FunctionExpressionType = import("ns:native/ios/Foundation").NSExpressionType.FunctionExpressionType; type UnionSetExpressionType = import("ns:native/ios/Foundation").NSExpressionType.UnionSetExpressionType; type IntersectSetExpressionType = import("ns:native/ios/Foundation").NSExpressionType.IntersectSetExpressionType; type MinusSetExpressionType = import("ns:native/ios/Foundation").NSExpressionType.MinusSetExpressionType; type SubqueryExpressionType = import("ns:native/ios/Foundation").NSExpressionType.SubqueryExpressionType; type AggregateExpressionType = import("ns:native/ios/Foundation").NSExpressionType.AggregateExpressionType; type AnyKeyExpressionType = import("ns:native/ios/Foundation").NSExpressionType.AnyKeyExpressionType; type BlockExpressionType = import("ns:native/ios/Foundation").NSExpressionType.BlockExpressionType; type ConditionalExpressionType = import("ns:native/ios/Foundation").NSExpressionType.ConditionalExpressionType; }
declare var NSExtensionContext: typeof import("ns:native/ios/Foundation").NSExtensionContext;
type NSExtensionContext = import("ns:native/ios/Foundation").NSExtensionContext;
declare namespace NSExtensionContext { type Initializers = import("ns:native/ios/Foundation").NSExtensionContext.Initializers; }
declare var NSExtensionHostDidBecomeActiveNotification: typeof import("ns:native/ios/Foundation").NSExtensionHostDidBecomeActiveNotification;
declare var NSExtensionHostDidEnterBackgroundNotification: typeof import("ns:native/ios/Foundation").NSExtensionHostDidEnterBackgroundNotification;
declare var NSExtensionHostWillEnterForegroundNotification: typeof import("ns:native/ios/Foundation").NSExtensionHostWillEnterForegroundNotification;
declare var NSExtensionHostWillResignActiveNotification: typeof import("ns:native/ios/Foundation").NSExtensionHostWillResignActiveNotification;
declare var NSExtensionItem: typeof import("ns:native/ios/Foundation").NSExtensionItem;
type NSExtensionItem = import("ns:native/ios/Foundation").NSExtensionItem;
declare namespace NSExtensionItem { type Initializers = import("ns:native/ios/Foundation").NSExtensionItem.Initializers; }
declare var NSExtensionItemAttachmentsKey: typeof import("ns:native/ios/Foundation").NSExtensionItemAttachmentsKey;
declare var NSExtensionItemAttributedContentTextKey: typeof import("ns:native/ios/Foundation").NSExtensionItemAttributedContentTextKey;
declare var NSExtensionItemAttributedTitleKey: typeof import("ns:native/ios/Foundation").NSExtensionItemAttributedTitleKey;
declare var NSExtensionItemsAndErrorsKey: typeof import("ns:native/ios/Foundation").NSExtensionItemsAndErrorsKey;
declare var NSExtensionJavaScriptFinalizeArgumentKey: typeof import("ns:native/ios/Foundation").NSExtensionJavaScriptFinalizeArgumentKey;
declare var NSExtensionJavaScriptPreprocessingResultsKey: typeof import("ns:native/ios/Foundation").NSExtensionJavaScriptPreprocessingResultsKey;
declare var NSExtensionRequestHandling: typeof import("ns:native/ios/Foundation").NSExtensionRequestHandling;
type NSExtensionRequestHandling = import("ns:native/ios/Foundation").NSExtensionRequestHandling;
declare function NSExtraRefCount(...args: Parameters<typeof import("ns:native/ios/Foundation").NSExtraRefCount>): ReturnType<typeof import("ns:native/ios/Foundation").NSExtraRefCount>;
declare var NSFastEnumeration: typeof import("ns:native/ios/Foundation").NSFastEnumeration;
type NSFastEnumeration = import("ns:native/ios/Foundation").NSFastEnumeration;
declare var NSFastEnumerationState: typeof import("ns:native/ios/Foundation").NSFastEnumerationState;
type NSFastEnumerationState = import("ns:native/ios/Foundation").NSFastEnumerationState;
declare var NSFeatureUnsupportedError: typeof import("ns:native/ios/Foundation").NSFeatureUnsupportedError;
declare var NSFileAccessIntent: typeof import("ns:native/ios/Foundation").NSFileAccessIntent;
type NSFileAccessIntent = import("ns:native/ios/Foundation").NSFileAccessIntent;
declare namespace NSFileAccessIntent { type Initializers = import("ns:native/ios/Foundation").NSFileAccessIntent.Initializers; }
declare var NSFileAppendOnly: typeof import("ns:native/ios/Foundation").NSFileAppendOnly;
declare var NSFileBusy: typeof import("ns:native/ios/Foundation").NSFileBusy;
declare var NSFileCoordinator: typeof import("ns:native/ios/Foundation").NSFileCoordinator;
type NSFileCoordinator = import("ns:native/ios/Foundation").NSFileCoordinator;
declare namespace NSFileCoordinator { type Initializers = import("ns:native/ios/Foundation").NSFileCoordinator.Initializers; }
declare var NSFileCoordinatorReadingOptions: typeof import("ns:native/ios/Foundation").NSFileCoordinatorReadingOptions;
type NSFileCoordinatorReadingOptions = import("ns:native/ios/Foundation").NSFileCoordinatorReadingOptions;
declare namespace NSFileCoordinatorReadingOptions { type WithoutChanges = import("ns:native/ios/Foundation").NSFileCoordinatorReadingOptions.WithoutChanges; type ResolvesSymbolicLink = import("ns:native/ios/Foundation").NSFileCoordinatorReadingOptions.ResolvesSymbolicLink; type ImmediatelyAvailableMetadataOnly = import("ns:native/ios/Foundation").NSFileCoordinatorReadingOptions.ImmediatelyAvailableMetadataOnly; type ForUploading = import("ns:native/ios/Foundation").NSFileCoordinatorReadingOptions.ForUploading; }
declare var NSFileCoordinatorWritingOptions: typeof import("ns:native/ios/Foundation").NSFileCoordinatorWritingOptions;
type NSFileCoordinatorWritingOptions = import("ns:native/ios/Foundation").NSFileCoordinatorWritingOptions;
declare namespace NSFileCoordinatorWritingOptions { type ForDeleting = import("ns:native/ios/Foundation").NSFileCoordinatorWritingOptions.ForDeleting; type ForMoving = import("ns:native/ios/Foundation").NSFileCoordinatorWritingOptions.ForMoving; type ForMerging = import("ns:native/ios/Foundation").NSFileCoordinatorWritingOptions.ForMerging; type ForReplacing = import("ns:native/ios/Foundation").NSFileCoordinatorWritingOptions.ForReplacing; type ContentIndependentMetadataOnly = import("ns:native/ios/Foundation").NSFileCoordinatorWritingOptions.ContentIndependentMetadataOnly; }
declare var NSFileCreationDate: typeof import("ns:native/ios/Foundation").NSFileCreationDate;
declare var NSFileDeviceIdentifier: typeof import("ns:native/ios/Foundation").NSFileDeviceIdentifier;
declare var NSFileErrorMaximum: typeof import("ns:native/ios/Foundation").NSFileErrorMaximum;
declare var NSFileErrorMinimum: typeof import("ns:native/ios/Foundation").NSFileErrorMinimum;
declare var NSFileExtensionHidden: typeof import("ns:native/ios/Foundation").NSFileExtensionHidden;
declare var NSFileGroupOwnerAccountID: typeof import("ns:native/ios/Foundation").NSFileGroupOwnerAccountID;
declare var NSFileGroupOwnerAccountName: typeof import("ns:native/ios/Foundation").NSFileGroupOwnerAccountName;
declare var NSFileHFSCreatorCode: typeof import("ns:native/ios/Foundation").NSFileHFSCreatorCode;
declare var NSFileHFSTypeCode: typeof import("ns:native/ios/Foundation").NSFileHFSTypeCode;
declare var NSFileHandle: typeof import("ns:native/ios/Foundation").NSFileHandle;
type NSFileHandle = import("ns:native/ios/Foundation").NSFileHandle;
declare namespace NSFileHandle { type Initializers = import("ns:native/ios/Foundation").NSFileHandle.Initializers; }
declare var NSFileHandleConnectionAcceptedNotification: typeof import("ns:native/ios/Foundation").NSFileHandleConnectionAcceptedNotification;
declare var NSFileHandleDataAvailableNotification: typeof import("ns:native/ios/Foundation").NSFileHandleDataAvailableNotification;
declare var NSFileHandleNotificationDataItem: typeof import("ns:native/ios/Foundation").NSFileHandleNotificationDataItem;
declare var NSFileHandleNotificationFileHandleItem: typeof import("ns:native/ios/Foundation").NSFileHandleNotificationFileHandleItem;
declare var NSFileHandleNotificationMonitorModes: typeof import("ns:native/ios/Foundation").NSFileHandleNotificationMonitorModes;
declare var NSFileHandleOperationException: typeof import("ns:native/ios/Foundation").NSFileHandleOperationException;
declare var NSFileHandleReadCompletionNotification: typeof import("ns:native/ios/Foundation").NSFileHandleReadCompletionNotification;
declare var NSFileHandleReadToEndOfFileCompletionNotification: typeof import("ns:native/ios/Foundation").NSFileHandleReadToEndOfFileCompletionNotification;
declare var NSFileImmutable: typeof import("ns:native/ios/Foundation").NSFileImmutable;
declare var NSFileLockingError: typeof import("ns:native/ios/Foundation").NSFileLockingError;
declare var NSFileManager: typeof import("ns:native/ios/Foundation").NSFileManager;
type NSFileManager = import("ns:native/ios/Foundation").NSFileManager;
declare namespace NSFileManager { type Initializers = import("ns:native/ios/Foundation").NSFileManager.Initializers; }
declare var NSFileManagerDelegate: typeof import("ns:native/ios/Foundation").NSFileManagerDelegate;
type NSFileManagerDelegate = import("ns:native/ios/Foundation").NSFileManagerDelegate;
declare var NSFileManagerItemReplacementOptions: typeof import("ns:native/ios/Foundation").NSFileManagerItemReplacementOptions;
type NSFileManagerItemReplacementOptions = import("ns:native/ios/Foundation").NSFileManagerItemReplacementOptions;
declare namespace NSFileManagerItemReplacementOptions { type UsingNewMetadataOnly = import("ns:native/ios/Foundation").NSFileManagerItemReplacementOptions.UsingNewMetadataOnly; type WithoutDeletingBackupItem = import("ns:native/ios/Foundation").NSFileManagerItemReplacementOptions.WithoutDeletingBackupItem; }
declare var NSFileManagerResumeSyncBehavior: typeof import("ns:native/ios/Foundation").NSFileManagerResumeSyncBehavior;
type NSFileManagerResumeSyncBehavior = import("ns:native/ios/Foundation").NSFileManagerResumeSyncBehavior;
declare namespace NSFileManagerResumeSyncBehavior { type PreserveLocalChanges = import("ns:native/ios/Foundation").NSFileManagerResumeSyncBehavior.PreserveLocalChanges; type AfterUploadWithFailOnConflict = import("ns:native/ios/Foundation").NSFileManagerResumeSyncBehavior.AfterUploadWithFailOnConflict; type DropLocalChanges = import("ns:native/ios/Foundation").NSFileManagerResumeSyncBehavior.DropLocalChanges; }
declare var NSFileManagerSupportedSyncControls: typeof import("ns:native/ios/Foundation").NSFileManagerSupportedSyncControls;
type NSFileManagerSupportedSyncControls = import("ns:native/ios/Foundation").NSFileManagerSupportedSyncControls;
declare namespace NSFileManagerSupportedSyncControls { type PauseSync = import("ns:native/ios/Foundation").NSFileManagerSupportedSyncControls.PauseSync; type FailUploadOnConflict = import("ns:native/ios/Foundation").NSFileManagerSupportedSyncControls.FailUploadOnConflict; }
declare var NSFileManagerUploadLocalVersionConflictPolicy: typeof import("ns:native/ios/Foundation").NSFileManagerUploadLocalVersionConflictPolicy;
type NSFileManagerUploadLocalVersionConflictPolicy = import("ns:native/ios/Foundation").NSFileManagerUploadLocalVersionConflictPolicy;
declare namespace NSFileManagerUploadLocalVersionConflictPolicy { type ConflictPolicyDefault = import("ns:native/ios/Foundation").NSFileManagerUploadLocalVersionConflictPolicy.ConflictPolicyDefault; type ConflictPolicyFailOnConflict = import("ns:native/ios/Foundation").NSFileManagerUploadLocalVersionConflictPolicy.ConflictPolicyFailOnConflict; }
declare var NSFileModificationDate: typeof import("ns:native/ios/Foundation").NSFileModificationDate;
declare var NSFileNoSuchFileError: typeof import("ns:native/ios/Foundation").NSFileNoSuchFileError;
declare var NSFileOwnerAccountID: typeof import("ns:native/ios/Foundation").NSFileOwnerAccountID;
declare var NSFileOwnerAccountName: typeof import("ns:native/ios/Foundation").NSFileOwnerAccountName;
declare var NSFilePathErrorKey: typeof import("ns:native/ios/Foundation").NSFilePathErrorKey;
declare var NSFilePosixPermissions: typeof import("ns:native/ios/Foundation").NSFilePosixPermissions;
declare var NSFilePresenter: typeof import("ns:native/ios/Foundation").NSFilePresenter;
type NSFilePresenter = import("ns:native/ios/Foundation").NSFilePresenter;
declare var NSFileProtectionComplete: typeof import("ns:native/ios/Foundation").NSFileProtectionComplete;
declare var NSFileProtectionCompleteUnlessOpen: typeof import("ns:native/ios/Foundation").NSFileProtectionCompleteUnlessOpen;
declare var NSFileProtectionCompleteUntilFirstUserAuthentication: typeof import("ns:native/ios/Foundation").NSFileProtectionCompleteUntilFirstUserAuthentication;
declare var NSFileProtectionCompleteWhenUserInactive: typeof import("ns:native/ios/Foundation").NSFileProtectionCompleteWhenUserInactive;
declare var NSFileProtectionKey: typeof import("ns:native/ios/Foundation").NSFileProtectionKey;
declare var NSFileProtectionNone: typeof import("ns:native/ios/Foundation").NSFileProtectionNone;
declare var NSFileProviderService: typeof import("ns:native/ios/Foundation").NSFileProviderService;
type NSFileProviderService = import("ns:native/ios/Foundation").NSFileProviderService;
declare namespace NSFileProviderService { type Initializers = import("ns:native/ios/Foundation").NSFileProviderService.Initializers; }
declare var NSFileReadCorruptFileError: typeof import("ns:native/ios/Foundation").NSFileReadCorruptFileError;
declare var NSFileReadInapplicableStringEncodingError: typeof import("ns:native/ios/Foundation").NSFileReadInapplicableStringEncodingError;
declare var NSFileReadInvalidFileNameError: typeof import("ns:native/ios/Foundation").NSFileReadInvalidFileNameError;
declare var NSFileReadNoPermissionError: typeof import("ns:native/ios/Foundation").NSFileReadNoPermissionError;
declare var NSFileReadNoSuchFileError: typeof import("ns:native/ios/Foundation").NSFileReadNoSuchFileError;
declare var NSFileReadTooLargeError: typeof import("ns:native/ios/Foundation").NSFileReadTooLargeError;
declare var NSFileReadUnknownError: typeof import("ns:native/ios/Foundation").NSFileReadUnknownError;
declare var NSFileReadUnknownStringEncodingError: typeof import("ns:native/ios/Foundation").NSFileReadUnknownStringEncodingError;
declare var NSFileReadUnsupportedSchemeError: typeof import("ns:native/ios/Foundation").NSFileReadUnsupportedSchemeError;
declare var NSFileReferenceCount: typeof import("ns:native/ios/Foundation").NSFileReferenceCount;
declare var NSFileSecurity: typeof import("ns:native/ios/Foundation").NSFileSecurity;
type NSFileSecurity = import("ns:native/ios/Foundation").NSFileSecurity;
declare namespace NSFileSecurity { type Initializers = import("ns:native/ios/Foundation").NSFileSecurity.Initializers; }
declare var NSFileSize: typeof import("ns:native/ios/Foundation").NSFileSize;
declare var NSFileSystemFileNumber: typeof import("ns:native/ios/Foundation").NSFileSystemFileNumber;
declare var NSFileSystemFreeNodes: typeof import("ns:native/ios/Foundation").NSFileSystemFreeNodes;
declare var NSFileSystemFreeSize: typeof import("ns:native/ios/Foundation").NSFileSystemFreeSize;
declare var NSFileSystemNodes: typeof import("ns:native/ios/Foundation").NSFileSystemNodes;
declare var NSFileSystemNumber: typeof import("ns:native/ios/Foundation").NSFileSystemNumber;
declare var NSFileSystemSize: typeof import("ns:native/ios/Foundation").NSFileSystemSize;
declare var NSFileType: typeof import("ns:native/ios/Foundation").NSFileType;
declare var NSFileTypeBlockSpecial: typeof import("ns:native/ios/Foundation").NSFileTypeBlockSpecial;
declare var NSFileTypeCharacterSpecial: typeof import("ns:native/ios/Foundation").NSFileTypeCharacterSpecial;
declare var NSFileTypeDirectory: typeof import("ns:native/ios/Foundation").NSFileTypeDirectory;
declare var NSFileTypeRegular: typeof import("ns:native/ios/Foundation").NSFileTypeRegular;
declare var NSFileTypeSocket: typeof import("ns:native/ios/Foundation").NSFileTypeSocket;
declare var NSFileTypeSymbolicLink: typeof import("ns:native/ios/Foundation").NSFileTypeSymbolicLink;
declare var NSFileTypeUnknown: typeof import("ns:native/ios/Foundation").NSFileTypeUnknown;
declare var NSFileVersion: typeof import("ns:native/ios/Foundation").NSFileVersion;
type NSFileVersion = import("ns:native/ios/Foundation").NSFileVersion;
declare namespace NSFileVersion { type Initializers = import("ns:native/ios/Foundation").NSFileVersion.Initializers; }
declare var NSFileVersionAddingOptions: typeof import("ns:native/ios/Foundation").NSFileVersionAddingOptions;
type NSFileVersionAddingOptions = import("ns:native/ios/Foundation").NSFileVersionAddingOptions;
declare namespace NSFileVersionAddingOptions { type ByMoving = import("ns:native/ios/Foundation").NSFileVersionAddingOptions.ByMoving; }
declare var NSFileVersionReplacingOptions: typeof import("ns:native/ios/Foundation").NSFileVersionReplacingOptions;
type NSFileVersionReplacingOptions = import("ns:native/ios/Foundation").NSFileVersionReplacingOptions;
declare namespace NSFileVersionReplacingOptions { type ByMoving = import("ns:native/ios/Foundation").NSFileVersionReplacingOptions.ByMoving; }
declare var NSFileWrapper: typeof import("ns:native/ios/Foundation").NSFileWrapper;
type NSFileWrapper = import("ns:native/ios/Foundation").NSFileWrapper;
declare namespace NSFileWrapper { type Initializers = import("ns:native/ios/Foundation").NSFileWrapper.Initializers; }
declare var NSFileWrapperReadingOptions: typeof import("ns:native/ios/Foundation").NSFileWrapperReadingOptions;
type NSFileWrapperReadingOptions = import("ns:native/ios/Foundation").NSFileWrapperReadingOptions;
declare namespace NSFileWrapperReadingOptions { type Immediate = import("ns:native/ios/Foundation").NSFileWrapperReadingOptions.Immediate; type WithoutMapping = import("ns:native/ios/Foundation").NSFileWrapperReadingOptions.WithoutMapping; }
declare var NSFileWrapperWritingOptions: typeof import("ns:native/ios/Foundation").NSFileWrapperWritingOptions;
type NSFileWrapperWritingOptions = import("ns:native/ios/Foundation").NSFileWrapperWritingOptions;
declare namespace NSFileWrapperWritingOptions { type Atomic = import("ns:native/ios/Foundation").NSFileWrapperWritingOptions.Atomic; type WithNameUpdating = import("ns:native/ios/Foundation").NSFileWrapperWritingOptions.WithNameUpdating; }
declare var NSFileWriteFileExistsError: typeof import("ns:native/ios/Foundation").NSFileWriteFileExistsError;
declare var NSFileWriteInapplicableStringEncodingError: typeof import("ns:native/ios/Foundation").NSFileWriteInapplicableStringEncodingError;
declare var NSFileWriteInvalidFileNameError: typeof import("ns:native/ios/Foundation").NSFileWriteInvalidFileNameError;
declare var NSFileWriteNoPermissionError: typeof import("ns:native/ios/Foundation").NSFileWriteNoPermissionError;
declare var NSFileWriteOutOfSpaceError: typeof import("ns:native/ios/Foundation").NSFileWriteOutOfSpaceError;
declare var NSFileWriteUnknownError: typeof import("ns:native/ios/Foundation").NSFileWriteUnknownError;
declare var NSFileWriteUnsupportedSchemeError: typeof import("ns:native/ios/Foundation").NSFileWriteUnsupportedSchemeError;
declare var NSFileWriteVolumeReadOnlyError: typeof import("ns:native/ios/Foundation").NSFileWriteVolumeReadOnlyError;
declare var NSFormatter: typeof import("ns:native/ios/Foundation").NSFormatter;
type NSFormatter = import("ns:native/ios/Foundation").NSFormatter;
declare namespace NSFormatter { type Initializers = import("ns:native/ios/Foundation").NSFormatter.Initializers; }
declare var NSFormattingContext: typeof import("ns:native/ios/Foundation").NSFormattingContext;
type NSFormattingContext = import("ns:native/ios/Foundation").NSFormattingContext;
declare namespace NSFormattingContext { type Unknown = import("ns:native/ios/Foundation").NSFormattingContext.Unknown; type Dynamic = import("ns:native/ios/Foundation").NSFormattingContext.Dynamic; type Standalone = import("ns:native/ios/Foundation").NSFormattingContext.Standalone; type ListItem = import("ns:native/ios/Foundation").NSFormattingContext.ListItem; type BeginningOfSentence = import("ns:native/ios/Foundation").NSFormattingContext.BeginningOfSentence; type MiddleOfSentence = import("ns:native/ios/Foundation").NSFormattingContext.MiddleOfSentence; }
declare var NSFormattingError: typeof import("ns:native/ios/Foundation").NSFormattingError;
declare var NSFormattingErrorMaximum: typeof import("ns:native/ios/Foundation").NSFormattingErrorMaximum;
declare var NSFormattingErrorMinimum: typeof import("ns:native/ios/Foundation").NSFormattingErrorMinimum;
declare var NSFormattingUnitStyle: typeof import("ns:native/ios/Foundation").NSFormattingUnitStyle;
type NSFormattingUnitStyle = import("ns:native/ios/Foundation").NSFormattingUnitStyle;
declare namespace NSFormattingUnitStyle { type Short = import("ns:native/ios/Foundation").NSFormattingUnitStyle.Short; type Medium = import("ns:native/ios/Foundation").NSFormattingUnitStyle.Medium; type Long = import("ns:native/ios/Foundation").NSFormattingUnitStyle.Long; }
declare var NSFoundationVersionNumber: typeof import("ns:native/ios/Foundation").NSFoundationVersionNumber;
declare function NSFreeHashTable(...args: Parameters<typeof import("ns:native/ios/Foundation").NSFreeHashTable>): ReturnType<typeof import("ns:native/ios/Foundation").NSFreeHashTable>;
declare function NSFreeMapTable(...args: Parameters<typeof import("ns:native/ios/Foundation").NSFreeMapTable>): ReturnType<typeof import("ns:native/ios/Foundation").NSFreeMapTable>;
declare function NSFullUserName(...args: Parameters<typeof import("ns:native/ios/Foundation").NSFullUserName>): ReturnType<typeof import("ns:native/ios/Foundation").NSFullUserName>;
declare var NSGenericException: typeof import("ns:native/ios/Foundation").NSGenericException;
declare function NSGetSizeAndAlignment(...args: Parameters<typeof import("ns:native/ios/Foundation").NSGetSizeAndAlignment>): ReturnType<typeof import("ns:native/ios/Foundation").NSGetSizeAndAlignment>;
declare function NSGetUncaughtExceptionHandler(...args: Parameters<typeof import("ns:native/ios/Foundation").NSGetUncaughtExceptionHandler>): ReturnType<typeof import("ns:native/ios/Foundation").NSGetUncaughtExceptionHandler>;
declare var NSGlobalDomain: typeof import("ns:native/ios/Foundation").NSGlobalDomain;
declare var NSGrammaticalCase: typeof import("ns:native/ios/Foundation").NSGrammaticalCase;
type NSGrammaticalCase = import("ns:native/ios/Foundation").NSGrammaticalCase;
declare namespace NSGrammaticalCase { type NotSet = import("ns:native/ios/Foundation").NSGrammaticalCase.NotSet; type Nominative = import("ns:native/ios/Foundation").NSGrammaticalCase.Nominative; type Accusative = import("ns:native/ios/Foundation").NSGrammaticalCase.Accusative; type Dative = import("ns:native/ios/Foundation").NSGrammaticalCase.Dative; type Genitive = import("ns:native/ios/Foundation").NSGrammaticalCase.Genitive; type Prepositional = import("ns:native/ios/Foundation").NSGrammaticalCase.Prepositional; type Ablative = import("ns:native/ios/Foundation").NSGrammaticalCase.Ablative; type Adessive = import("ns:native/ios/Foundation").NSGrammaticalCase.Adessive; type Allative = import("ns:native/ios/Foundation").NSGrammaticalCase.Allative; type Elative = import("ns:native/ios/Foundation").NSGrammaticalCase.Elative; type Illative = import("ns:native/ios/Foundation").NSGrammaticalCase.Illative; type Essive = import("ns:native/ios/Foundation").NSGrammaticalCase.Essive; type Inessive = import("ns:native/ios/Foundation").NSGrammaticalCase.Inessive; type Locative = import("ns:native/ios/Foundation").NSGrammaticalCase.Locative; type Translative = import("ns:native/ios/Foundation").NSGrammaticalCase.Translative; }
declare var NSGrammaticalDefiniteness: typeof import("ns:native/ios/Foundation").NSGrammaticalDefiniteness;
type NSGrammaticalDefiniteness = import("ns:native/ios/Foundation").NSGrammaticalDefiniteness;
declare namespace NSGrammaticalDefiniteness { type NotSet = import("ns:native/ios/Foundation").NSGrammaticalDefiniteness.NotSet; type Indefinite = import("ns:native/ios/Foundation").NSGrammaticalDefiniteness.Indefinite; type Definite = import("ns:native/ios/Foundation").NSGrammaticalDefiniteness.Definite; }
declare var NSGrammaticalDetermination: typeof import("ns:native/ios/Foundation").NSGrammaticalDetermination;
type NSGrammaticalDetermination = import("ns:native/ios/Foundation").NSGrammaticalDetermination;
declare namespace NSGrammaticalDetermination { type NotSet = import("ns:native/ios/Foundation").NSGrammaticalDetermination.NotSet; type Independent = import("ns:native/ios/Foundation").NSGrammaticalDetermination.Independent; type Dependent = import("ns:native/ios/Foundation").NSGrammaticalDetermination.Dependent; }
declare var NSGrammaticalGender: typeof import("ns:native/ios/Foundation").NSGrammaticalGender;
type NSGrammaticalGender = import("ns:native/ios/Foundation").NSGrammaticalGender;
declare namespace NSGrammaticalGender { type NotSet = import("ns:native/ios/Foundation").NSGrammaticalGender.NotSet; type Feminine = import("ns:native/ios/Foundation").NSGrammaticalGender.Feminine; type Masculine = import("ns:native/ios/Foundation").NSGrammaticalGender.Masculine; type Neuter = import("ns:native/ios/Foundation").NSGrammaticalGender.Neuter; }
declare var NSGrammaticalNumber: typeof import("ns:native/ios/Foundation").NSGrammaticalNumber;
type NSGrammaticalNumber = import("ns:native/ios/Foundation").NSGrammaticalNumber;
declare namespace NSGrammaticalNumber { type NotSet = import("ns:native/ios/Foundation").NSGrammaticalNumber.NotSet; type Singular = import("ns:native/ios/Foundation").NSGrammaticalNumber.Singular; type Zero = import("ns:native/ios/Foundation").NSGrammaticalNumber.Zero; type Plural = import("ns:native/ios/Foundation").NSGrammaticalNumber.Plural; type PluralTwo = import("ns:native/ios/Foundation").NSGrammaticalNumber.PluralTwo; type PluralFew = import("ns:native/ios/Foundation").NSGrammaticalNumber.PluralFew; type PluralMany = import("ns:native/ios/Foundation").NSGrammaticalNumber.PluralMany; }
declare var NSGrammaticalPartOfSpeech: typeof import("ns:native/ios/Foundation").NSGrammaticalPartOfSpeech;
type NSGrammaticalPartOfSpeech = import("ns:native/ios/Foundation").NSGrammaticalPartOfSpeech;
declare namespace NSGrammaticalPartOfSpeech { type NotSet = import("ns:native/ios/Foundation").NSGrammaticalPartOfSpeech.NotSet; type Determiner = import("ns:native/ios/Foundation").NSGrammaticalPartOfSpeech.Determiner; type Pronoun = import("ns:native/ios/Foundation").NSGrammaticalPartOfSpeech.Pronoun; type Letter = import("ns:native/ios/Foundation").NSGrammaticalPartOfSpeech.Letter; type Adverb = import("ns:native/ios/Foundation").NSGrammaticalPartOfSpeech.Adverb; type Particle = import("ns:native/ios/Foundation").NSGrammaticalPartOfSpeech.Particle; type Adjective = import("ns:native/ios/Foundation").NSGrammaticalPartOfSpeech.Adjective; type Adposition = import("ns:native/ios/Foundation").NSGrammaticalPartOfSpeech.Adposition; type Verb = import("ns:native/ios/Foundation").NSGrammaticalPartOfSpeech.Verb; type Noun = import("ns:native/ios/Foundation").NSGrammaticalPartOfSpeech.Noun; type Conjunction = import("ns:native/ios/Foundation").NSGrammaticalPartOfSpeech.Conjunction; type Numeral = import("ns:native/ios/Foundation").NSGrammaticalPartOfSpeech.Numeral; type Interjection = import("ns:native/ios/Foundation").NSGrammaticalPartOfSpeech.Interjection; type Preposition = import("ns:native/ios/Foundation").NSGrammaticalPartOfSpeech.Preposition; type Abbreviation = import("ns:native/ios/Foundation").NSGrammaticalPartOfSpeech.Abbreviation; }
declare var NSGrammaticalPerson: typeof import("ns:native/ios/Foundation").NSGrammaticalPerson;
type NSGrammaticalPerson = import("ns:native/ios/Foundation").NSGrammaticalPerson;
declare namespace NSGrammaticalPerson { type NotSet = import("ns:native/ios/Foundation").NSGrammaticalPerson.NotSet; type First = import("ns:native/ios/Foundation").NSGrammaticalPerson.First; type Second = import("ns:native/ios/Foundation").NSGrammaticalPerson.Second; type Third = import("ns:native/ios/Foundation").NSGrammaticalPerson.Third; }
declare var NSGrammaticalPronounType: typeof import("ns:native/ios/Foundation").NSGrammaticalPronounType;
type NSGrammaticalPronounType = import("ns:native/ios/Foundation").NSGrammaticalPronounType;
declare namespace NSGrammaticalPronounType { type NotSet = import("ns:native/ios/Foundation").NSGrammaticalPronounType.NotSet; type Personal = import("ns:native/ios/Foundation").NSGrammaticalPronounType.Personal; type Reflexive = import("ns:native/ios/Foundation").NSGrammaticalPronounType.Reflexive; type Possessive = import("ns:native/ios/Foundation").NSGrammaticalPronounType.Possessive; }
declare var NSGregorianCalendar: typeof import("ns:native/ios/Foundation").NSGregorianCalendar;
declare var NSHPUXOperatingSystem: typeof import("ns:native/ios/Foundation").NSHPUXOperatingSystem;
declare var NSHTTPCookie: typeof import("ns:native/ios/Foundation").NSHTTPCookie;
type NSHTTPCookie = import("ns:native/ios/Foundation").NSHTTPCookie;
declare namespace NSHTTPCookie { type Initializers = import("ns:native/ios/Foundation").NSHTTPCookie.Initializers; }
declare var NSHTTPCookieAcceptPolicy: typeof import("ns:native/ios/Foundation").NSHTTPCookieAcceptPolicy;
type NSHTTPCookieAcceptPolicy = import("ns:native/ios/Foundation").NSHTTPCookieAcceptPolicy;
declare namespace NSHTTPCookieAcceptPolicy { type Always = import("ns:native/ios/Foundation").NSHTTPCookieAcceptPolicy.Always; type Never = import("ns:native/ios/Foundation").NSHTTPCookieAcceptPolicy.Never; type OnlyFromMainDocumentDomain = import("ns:native/ios/Foundation").NSHTTPCookieAcceptPolicy.OnlyFromMainDocumentDomain; }
declare var NSHTTPCookieComment: typeof import("ns:native/ios/Foundation").NSHTTPCookieComment;
declare var NSHTTPCookieCommentURL: typeof import("ns:native/ios/Foundation").NSHTTPCookieCommentURL;
declare var NSHTTPCookieDiscard: typeof import("ns:native/ios/Foundation").NSHTTPCookieDiscard;
declare var NSHTTPCookieDomain: typeof import("ns:native/ios/Foundation").NSHTTPCookieDomain;
declare var NSHTTPCookieExpires: typeof import("ns:native/ios/Foundation").NSHTTPCookieExpires;
declare var NSHTTPCookieManagerAcceptPolicyChangedNotification: typeof import("ns:native/ios/Foundation").NSHTTPCookieManagerAcceptPolicyChangedNotification;
declare var NSHTTPCookieManagerCookiesChangedNotification: typeof import("ns:native/ios/Foundation").NSHTTPCookieManagerCookiesChangedNotification;
declare var NSHTTPCookieMaximumAge: typeof import("ns:native/ios/Foundation").NSHTTPCookieMaximumAge;
declare var NSHTTPCookieName: typeof import("ns:native/ios/Foundation").NSHTTPCookieName;
declare var NSHTTPCookieOriginURL: typeof import("ns:native/ios/Foundation").NSHTTPCookieOriginURL;
declare var NSHTTPCookiePath: typeof import("ns:native/ios/Foundation").NSHTTPCookiePath;
declare var NSHTTPCookiePort: typeof import("ns:native/ios/Foundation").NSHTTPCookiePort;
declare var NSHTTPCookieSameSiteLax: typeof import("ns:native/ios/Foundation").NSHTTPCookieSameSiteLax;
declare var NSHTTPCookieSameSitePolicy: typeof import("ns:native/ios/Foundation").NSHTTPCookieSameSitePolicy;
declare var NSHTTPCookieSameSiteStrict: typeof import("ns:native/ios/Foundation").NSHTTPCookieSameSiteStrict;
declare var NSHTTPCookieSecure: typeof import("ns:native/ios/Foundation").NSHTTPCookieSecure;
declare var NSHTTPCookieSetByJavaScript: typeof import("ns:native/ios/Foundation").NSHTTPCookieSetByJavaScript;
declare var NSHTTPCookieStorage: typeof import("ns:native/ios/Foundation").NSHTTPCookieStorage;
type NSHTTPCookieStorage = import("ns:native/ios/Foundation").NSHTTPCookieStorage;
declare namespace NSHTTPCookieStorage { type Initializers = import("ns:native/ios/Foundation").NSHTTPCookieStorage.Initializers; }
declare var NSHTTPCookieValue: typeof import("ns:native/ios/Foundation").NSHTTPCookieValue;
declare var NSHTTPCookieVersion: typeof import("ns:native/ios/Foundation").NSHTTPCookieVersion;
declare var NSHTTPURLResponse: typeof import("ns:native/ios/Foundation").NSHTTPURLResponse;
type NSHTTPURLResponse = import("ns:native/ios/Foundation").NSHTTPURLResponse;
declare namespace NSHTTPURLResponse { type Initializers = import("ns:native/ios/Foundation").NSHTTPURLResponse.Initializers; }
declare var NSHashEnumerator: typeof import("ns:native/ios/Foundation").NSHashEnumerator;
type NSHashEnumerator = import("ns:native/ios/Foundation").NSHashEnumerator;
declare function NSHashGet(...args: Parameters<typeof import("ns:native/ios/Foundation").NSHashGet>): ReturnType<typeof import("ns:native/ios/Foundation").NSHashGet>;
declare function NSHashInsert(...args: Parameters<typeof import("ns:native/ios/Foundation").NSHashInsert>): ReturnType<typeof import("ns:native/ios/Foundation").NSHashInsert>;
declare function NSHashInsertIfAbsent(...args: Parameters<typeof import("ns:native/ios/Foundation").NSHashInsertIfAbsent>): ReturnType<typeof import("ns:native/ios/Foundation").NSHashInsertIfAbsent>;
declare function NSHashInsertKnownAbsent(...args: Parameters<typeof import("ns:native/ios/Foundation").NSHashInsertKnownAbsent>): ReturnType<typeof import("ns:native/ios/Foundation").NSHashInsertKnownAbsent>;
declare function NSHashRemove(...args: Parameters<typeof import("ns:native/ios/Foundation").NSHashRemove>): ReturnType<typeof import("ns:native/ios/Foundation").NSHashRemove>;
declare var NSHashTable: typeof import("ns:native/ios/Foundation").NSHashTable;
type NSHashTable<ObjectType = any> = import("ns:native/ios/Foundation").NSHashTable<ObjectType>;
declare namespace NSHashTable { type Initializers<ObjectType = any> = import("ns:native/ios/Foundation").NSHashTable.Initializers<ObjectType>; }
declare var NSHashTableCallBacks: typeof import("ns:native/ios/Foundation").NSHashTableCallBacks;
type NSHashTableCallBacks = import("ns:native/ios/Foundation").NSHashTableCallBacks;
declare var NSHashTableCopyIn: typeof import("ns:native/ios/Foundation").NSHashTableCopyIn;
declare var NSHashTableObjectPointerPersonality: typeof import("ns:native/ios/Foundation").NSHashTableObjectPointerPersonality;
declare var NSHashTableStrongMemory: typeof import("ns:native/ios/Foundation").NSHashTableStrongMemory;
declare var NSHashTableWeakMemory: typeof import("ns:native/ios/Foundation").NSHashTableWeakMemory;
declare var NSHebrewCalendar: typeof import("ns:native/ios/Foundation").NSHebrewCalendar;
declare var NSHelpAnchorErrorKey: typeof import("ns:native/ios/Foundation").NSHelpAnchorErrorKey;
declare function NSHomeDirectory(...args: Parameters<typeof import("ns:native/ios/Foundation").NSHomeDirectory>): ReturnType<typeof import("ns:native/ios/Foundation").NSHomeDirectory>;
declare function NSHomeDirectoryForUser(...args: Parameters<typeof import("ns:native/ios/Foundation").NSHomeDirectoryForUser>): ReturnType<typeof import("ns:native/ios/Foundation").NSHomeDirectoryForUser>;
declare var NSISO2022JPStringEncoding: typeof import("ns:native/ios/Foundation").NSISO2022JPStringEncoding;
declare var NSISO8601Calendar: typeof import("ns:native/ios/Foundation").NSISO8601Calendar;
declare var NSISO8601DateFormatOptions: typeof import("ns:native/ios/Foundation").NSISO8601DateFormatOptions;
type NSISO8601DateFormatOptions = import("ns:native/ios/Foundation").NSISO8601DateFormatOptions;
declare namespace NSISO8601DateFormatOptions { type WithYear = import("ns:native/ios/Foundation").NSISO8601DateFormatOptions.WithYear; type WithMonth = import("ns:native/ios/Foundation").NSISO8601DateFormatOptions.WithMonth; type WithWeekOfYear = import("ns:native/ios/Foundation").NSISO8601DateFormatOptions.WithWeekOfYear; type WithDay = import("ns:native/ios/Foundation").NSISO8601DateFormatOptions.WithDay; type WithTime = import("ns:native/ios/Foundation").NSISO8601DateFormatOptions.WithTime; type WithTimeZone = import("ns:native/ios/Foundation").NSISO8601DateFormatOptions.WithTimeZone; type WithSpaceBetweenDateAndTime = import("ns:native/ios/Foundation").NSISO8601DateFormatOptions.WithSpaceBetweenDateAndTime; type WithDashSeparatorInDate = import("ns:native/ios/Foundation").NSISO8601DateFormatOptions.WithDashSeparatorInDate; type WithColonSeparatorInTime = import("ns:native/ios/Foundation").NSISO8601DateFormatOptions.WithColonSeparatorInTime; type WithColonSeparatorInTimeZone = import("ns:native/ios/Foundation").NSISO8601DateFormatOptions.WithColonSeparatorInTimeZone; type WithFractionalSeconds = import("ns:native/ios/Foundation").NSISO8601DateFormatOptions.WithFractionalSeconds; type WithFullDate = import("ns:native/ios/Foundation").NSISO8601DateFormatOptions.WithFullDate; type WithFullTime = import("ns:native/ios/Foundation").NSISO8601DateFormatOptions.WithFullTime; type WithInternetDateTime = import("ns:native/ios/Foundation").NSISO8601DateFormatOptions.WithInternetDateTime; }
declare var NSISO8601DateFormatter: typeof import("ns:native/ios/Foundation").NSISO8601DateFormatter;
type NSISO8601DateFormatter = import("ns:native/ios/Foundation").NSISO8601DateFormatter;
declare namespace NSISO8601DateFormatter { type Initializers = import("ns:native/ios/Foundation").NSISO8601DateFormatter.Initializers; }
declare var NSISOLatin1StringEncoding: typeof import("ns:native/ios/Foundation").NSISOLatin1StringEncoding;
declare var NSISOLatin2StringEncoding: typeof import("ns:native/ios/Foundation").NSISOLatin2StringEncoding;
declare var NSImageURLAttributeName: typeof import("ns:native/ios/Foundation").NSImageURLAttributeName;
declare var NSInconsistentArchiveException: typeof import("ns:native/ios/Foundation").NSInconsistentArchiveException;
declare function NSIncrementExtraRefCount(...args: Parameters<typeof import("ns:native/ios/Foundation").NSIncrementExtraRefCount>): ReturnType<typeof import("ns:native/ios/Foundation").NSIncrementExtraRefCount>;
declare var NSIndexPath: typeof import("ns:native/ios/Foundation").NSIndexPath;
type NSIndexPath = import("ns:native/ios/Foundation").NSIndexPath;
declare namespace NSIndexPath { type Initializers = import("ns:native/ios/Foundation").NSIndexPath.Initializers; }
declare var NSIndexSet: typeof import("ns:native/ios/Foundation").NSIndexSet;
type NSIndexSet = import("ns:native/ios/Foundation").NSIndexSet;
declare namespace NSIndexSet { type Initializers = import("ns:native/ios/Foundation").NSIndexSet.Initializers; }
declare var NSIndianCalendar: typeof import("ns:native/ios/Foundation").NSIndianCalendar;
declare var NSInflectionAgreementArgumentAttributeName: typeof import("ns:native/ios/Foundation").NSInflectionAgreementArgumentAttributeName;
declare var NSInflectionAgreementConceptAttributeName: typeof import("ns:native/ios/Foundation").NSInflectionAgreementConceptAttributeName;
declare var NSInflectionAlternativeAttributeName: typeof import("ns:native/ios/Foundation").NSInflectionAlternativeAttributeName;
declare var NSInflectionConceptsKey: typeof import("ns:native/ios/Foundation").NSInflectionConceptsKey;
declare var NSInflectionReferentConceptAttributeName: typeof import("ns:native/ios/Foundation").NSInflectionReferentConceptAttributeName;
declare var NSInflectionRule: typeof import("ns:native/ios/Foundation").NSInflectionRule;
type NSInflectionRule = import("ns:native/ios/Foundation").NSInflectionRule;
declare namespace NSInflectionRule { type Initializers = import("ns:native/ios/Foundation").NSInflectionRule.Initializers; }
declare var NSInflectionRuleAttributeName: typeof import("ns:native/ios/Foundation").NSInflectionRuleAttributeName;
declare var NSInflectionRuleExplicit: typeof import("ns:native/ios/Foundation").NSInflectionRuleExplicit;
type NSInflectionRuleExplicit = import("ns:native/ios/Foundation").NSInflectionRuleExplicit;
declare namespace NSInflectionRuleExplicit { type Initializers = import("ns:native/ios/Foundation").NSInflectionRuleExplicit.Initializers; }
declare var NSInlinePresentationIntent: typeof import("ns:native/ios/Foundation").NSInlinePresentationIntent;
type NSInlinePresentationIntent = import("ns:native/ios/Foundation").NSInlinePresentationIntent;
declare namespace NSInlinePresentationIntent { type Emphasized = import("ns:native/ios/Foundation").NSInlinePresentationIntent.Emphasized; type StronglyEmphasized = import("ns:native/ios/Foundation").NSInlinePresentationIntent.StronglyEmphasized; type Code = import("ns:native/ios/Foundation").NSInlinePresentationIntent.Code; type Strikethrough = import("ns:native/ios/Foundation").NSInlinePresentationIntent.Strikethrough; type SoftBreak = import("ns:native/ios/Foundation").NSInlinePresentationIntent.SoftBreak; type LineBreak = import("ns:native/ios/Foundation").NSInlinePresentationIntent.LineBreak; type InlineHTML = import("ns:native/ios/Foundation").NSInlinePresentationIntent.InlineHTML; type BlockHTML = import("ns:native/ios/Foundation").NSInlinePresentationIntent.BlockHTML; }
declare var NSInlinePresentationIntentAttributeName: typeof import("ns:native/ios/Foundation").NSInlinePresentationIntentAttributeName;
declare var NSInputStream: typeof import("ns:native/ios/Foundation").NSInputStream;
type NSInputStream = import("ns:native/ios/Foundation").NSInputStream;
declare namespace NSInputStream { type Initializers = import("ns:native/ios/Foundation").NSInputStream.Initializers; }
declare var NSIntMapKeyCallBacks: typeof import("ns:native/ios/Foundation").NSIntMapKeyCallBacks;
declare var NSIntMapValueCallBacks: typeof import("ns:native/ios/Foundation").NSIntMapValueCallBacks;
declare var NSInternalInconsistencyException: typeof import("ns:native/ios/Foundation").NSInternalInconsistencyException;
declare function NSIntersectionRange(...args: Parameters<typeof import("ns:native/ios/Foundation").NSIntersectionRange>): ReturnType<typeof import("ns:native/ios/Foundation").NSIntersectionRange>;
declare var NSInvalidArchiveOperationException: typeof import("ns:native/ios/Foundation").NSInvalidArchiveOperationException;
declare var NSInvalidArgumentException: typeof import("ns:native/ios/Foundation").NSInvalidArgumentException;
declare var NSInvalidReceivePortException: typeof import("ns:native/ios/Foundation").NSInvalidReceivePortException;
declare var NSInvalidSendPortException: typeof import("ns:native/ios/Foundation").NSInvalidSendPortException;
declare var NSInvalidUnarchiveOperationException: typeof import("ns:native/ios/Foundation").NSInvalidUnarchiveOperationException;
declare var NSInvocation: typeof import("ns:native/ios/Foundation").NSInvocation;
type NSInvocation = import("ns:native/ios/Foundation").NSInvocation;
declare namespace NSInvocation { type Initializers = import("ns:native/ios/Foundation").NSInvocation.Initializers; }
declare var NSInvocationOperation: typeof import("ns:native/ios/Foundation").NSInvocationOperation;
type NSInvocationOperation = import("ns:native/ios/Foundation").NSInvocationOperation;
declare namespace NSInvocationOperation { type Initializers = import("ns:native/ios/Foundation").NSInvocationOperation.Initializers; }
declare var NSInvocationOperationCancelledException: typeof import("ns:native/ios/Foundation").NSInvocationOperationCancelledException;
declare var NSInvocationOperationVoidResultException: typeof import("ns:native/ios/Foundation").NSInvocationOperationVoidResultException;
declare var NSIsNilTransformerName: typeof import("ns:native/ios/Foundation").NSIsNilTransformerName;
declare var NSIsNotNilTransformerName: typeof import("ns:native/ios/Foundation").NSIsNotNilTransformerName;
declare var NSIslamicCalendar: typeof import("ns:native/ios/Foundation").NSIslamicCalendar;
declare var NSIslamicCivilCalendar: typeof import("ns:native/ios/Foundation").NSIslamicCivilCalendar;
declare var NSItemProvider: typeof import("ns:native/ios/Foundation").NSItemProvider;
type NSItemProvider = import("ns:native/ios/Foundation").NSItemProvider;
declare namespace NSItemProvider { type Initializers = import("ns:native/ios/Foundation").NSItemProvider.Initializers; }
declare var NSItemProviderErrorCode: typeof import("ns:native/ios/Foundation").NSItemProviderErrorCode;
type NSItemProviderErrorCode = import("ns:native/ios/Foundation").NSItemProviderErrorCode;
declare namespace NSItemProviderErrorCode { type UnknownError = import("ns:native/ios/Foundation").NSItemProviderErrorCode.UnknownError; type ItemUnavailableError = import("ns:native/ios/Foundation").NSItemProviderErrorCode.ItemUnavailableError; type UnexpectedValueClassError = import("ns:native/ios/Foundation").NSItemProviderErrorCode.UnexpectedValueClassError; type UnavailableCoercionError = import("ns:native/ios/Foundation").NSItemProviderErrorCode.UnavailableCoercionError; }
declare var NSItemProviderErrorDomain: typeof import("ns:native/ios/Foundation").NSItemProviderErrorDomain;
declare var NSItemProviderFileOptions: typeof import("ns:native/ios/Foundation").NSItemProviderFileOptions;
type NSItemProviderFileOptions = import("ns:native/ios/Foundation").NSItemProviderFileOptions;
declare namespace NSItemProviderFileOptions { type OpenInPlace = import("ns:native/ios/Foundation").NSItemProviderFileOptions.OpenInPlace; }
declare var NSItemProviderPreferredImageSizeKey: typeof import("ns:native/ios/Foundation").NSItemProviderPreferredImageSizeKey;
declare var NSItemProviderReading: typeof import("ns:native/ios/Foundation").NSItemProviderReading;
type NSItemProviderReading = import("ns:native/ios/Foundation").NSItemProviderReading;
declare var NSItemProviderRepresentationVisibility: typeof import("ns:native/ios/Foundation").NSItemProviderRepresentationVisibility;
type NSItemProviderRepresentationVisibility = import("ns:native/ios/Foundation").NSItemProviderRepresentationVisibility;
declare namespace NSItemProviderRepresentationVisibility { type All = import("ns:native/ios/Foundation").NSItemProviderRepresentationVisibility.All; type Team = import("ns:native/ios/Foundation").NSItemProviderRepresentationVisibility.Team; type Group = import("ns:native/ios/Foundation").NSItemProviderRepresentationVisibility.Group; type OwnProcess = import("ns:native/ios/Foundation").NSItemProviderRepresentationVisibility.OwnProcess; }
declare var NSItemProviderWriting: typeof import("ns:native/ios/Foundation").NSItemProviderWriting;
type NSItemProviderWriting = import("ns:native/ios/Foundation").NSItemProviderWriting;
declare var NSJSONReadingOptions: typeof import("ns:native/ios/Foundation").NSJSONReadingOptions;
type NSJSONReadingOptions = import("ns:native/ios/Foundation").NSJSONReadingOptions;
declare namespace NSJSONReadingOptions { type MutableContainers = import("ns:native/ios/Foundation").NSJSONReadingOptions.MutableContainers; type MutableLeaves = import("ns:native/ios/Foundation").NSJSONReadingOptions.MutableLeaves; type FragmentsAllowed = import("ns:native/ios/Foundation").NSJSONReadingOptions.FragmentsAllowed; type JSON5Allowed = import("ns:native/ios/Foundation").NSJSONReadingOptions.JSON5Allowed; type TopLevelDictionaryAssumed = import("ns:native/ios/Foundation").NSJSONReadingOptions.TopLevelDictionaryAssumed; type AllowFragments = import("ns:native/ios/Foundation").NSJSONReadingOptions.AllowFragments; }
declare var NSJSONSerialization: typeof import("ns:native/ios/Foundation").NSJSONSerialization;
type NSJSONSerialization = import("ns:native/ios/Foundation").NSJSONSerialization;
declare namespace NSJSONSerialization { type Initializers = import("ns:native/ios/Foundation").NSJSONSerialization.Initializers; }
declare var NSJSONWritingOptions: typeof import("ns:native/ios/Foundation").NSJSONWritingOptions;
type NSJSONWritingOptions = import("ns:native/ios/Foundation").NSJSONWritingOptions;
declare namespace NSJSONWritingOptions { type PrettyPrinted = import("ns:native/ios/Foundation").NSJSONWritingOptions.PrettyPrinted; type SortedKeys = import("ns:native/ios/Foundation").NSJSONWritingOptions.SortedKeys; type FragmentsAllowed = import("ns:native/ios/Foundation").NSJSONWritingOptions.FragmentsAllowed; type WithoutEscapingSlashes = import("ns:native/ios/Foundation").NSJSONWritingOptions.WithoutEscapingSlashes; }
declare var NSJapaneseCalendar: typeof import("ns:native/ios/Foundation").NSJapaneseCalendar;
declare var NSJapaneseEUCStringEncoding: typeof import("ns:native/ios/Foundation").NSJapaneseEUCStringEncoding;
declare var NSKeyValueChange: typeof import("ns:native/ios/Foundation").NSKeyValueChange;
type NSKeyValueChange = import("ns:native/ios/Foundation").NSKeyValueChange;
declare namespace NSKeyValueChange { type Setting = import("ns:native/ios/Foundation").NSKeyValueChange.Setting; type Insertion = import("ns:native/ios/Foundation").NSKeyValueChange.Insertion; type Removal = import("ns:native/ios/Foundation").NSKeyValueChange.Removal; type Replacement = import("ns:native/ios/Foundation").NSKeyValueChange.Replacement; }
declare var NSKeyValueChangeIndexesKey: typeof import("ns:native/ios/Foundation").NSKeyValueChangeIndexesKey;
declare var NSKeyValueChangeKindKey: typeof import("ns:native/ios/Foundation").NSKeyValueChangeKindKey;
declare var NSKeyValueChangeNewKey: typeof import("ns:native/ios/Foundation").NSKeyValueChangeNewKey;
declare var NSKeyValueChangeNotificationIsPriorKey: typeof import("ns:native/ios/Foundation").NSKeyValueChangeNotificationIsPriorKey;
declare var NSKeyValueChangeOldKey: typeof import("ns:native/ios/Foundation").NSKeyValueChangeOldKey;
declare var NSKeyValueObservingOptions: typeof import("ns:native/ios/Foundation").NSKeyValueObservingOptions;
type NSKeyValueObservingOptions = import("ns:native/ios/Foundation").NSKeyValueObservingOptions;
declare namespace NSKeyValueObservingOptions { type New = import("ns:native/ios/Foundation").NSKeyValueObservingOptions.New; type Old = import("ns:native/ios/Foundation").NSKeyValueObservingOptions.Old; type Initial = import("ns:native/ios/Foundation").NSKeyValueObservingOptions.Initial; type Prior = import("ns:native/ios/Foundation").NSKeyValueObservingOptions.Prior; }
declare var NSKeyValueSetMutationKind: typeof import("ns:native/ios/Foundation").NSKeyValueSetMutationKind;
type NSKeyValueSetMutationKind = import("ns:native/ios/Foundation").NSKeyValueSetMutationKind;
declare namespace NSKeyValueSetMutationKind { type UnionSetMutation = import("ns:native/ios/Foundation").NSKeyValueSetMutationKind.UnionSetMutation; type MinusSetMutation = import("ns:native/ios/Foundation").NSKeyValueSetMutationKind.MinusSetMutation; type IntersectSetMutation = import("ns:native/ios/Foundation").NSKeyValueSetMutationKind.IntersectSetMutation; type SetSetMutation = import("ns:native/ios/Foundation").NSKeyValueSetMutationKind.SetSetMutation; }
declare var NSKeyValueSharedObservers: typeof import("ns:native/ios/Foundation").NSKeyValueSharedObservers;
type NSKeyValueSharedObservers = import("ns:native/ios/Foundation").NSKeyValueSharedObservers;
declare namespace NSKeyValueSharedObservers { type Initializers = import("ns:native/ios/Foundation").NSKeyValueSharedObservers.Initializers; }
declare var NSKeyValueSharedObserversSnapshot: typeof import("ns:native/ios/Foundation").NSKeyValueSharedObserversSnapshot;
type NSKeyValueSharedObserversSnapshot = import("ns:native/ios/Foundation").NSKeyValueSharedObserversSnapshot;
declare namespace NSKeyValueSharedObserversSnapshot { type Initializers = import("ns:native/ios/Foundation").NSKeyValueSharedObserversSnapshot.Initializers; }
declare var NSKeyValueValidationError: typeof import("ns:native/ios/Foundation").NSKeyValueValidationError;
declare var NSKeyedArchiveRootObjectKey: typeof import("ns:native/ios/Foundation").NSKeyedArchiveRootObjectKey;
declare var NSKeyedArchiver: typeof import("ns:native/ios/Foundation").NSKeyedArchiver;
type NSKeyedArchiver = import("ns:native/ios/Foundation").NSKeyedArchiver;
declare namespace NSKeyedArchiver { type Initializers = import("ns:native/ios/Foundation").NSKeyedArchiver.Initializers; }
declare var NSKeyedArchiverDelegate: typeof import("ns:native/ios/Foundation").NSKeyedArchiverDelegate;
type NSKeyedArchiverDelegate = import("ns:native/ios/Foundation").NSKeyedArchiverDelegate;
declare var NSKeyedUnarchiveFromDataTransformerName: typeof import("ns:native/ios/Foundation").NSKeyedUnarchiveFromDataTransformerName;
declare var NSKeyedUnarchiver: typeof import("ns:native/ios/Foundation").NSKeyedUnarchiver;
type NSKeyedUnarchiver = import("ns:native/ios/Foundation").NSKeyedUnarchiver;
declare namespace NSKeyedUnarchiver { type Initializers = import("ns:native/ios/Foundation").NSKeyedUnarchiver.Initializers; }
declare var NSKeyedUnarchiverDelegate: typeof import("ns:native/ios/Foundation").NSKeyedUnarchiverDelegate;
type NSKeyedUnarchiverDelegate = import("ns:native/ios/Foundation").NSKeyedUnarchiverDelegate;
declare var NSLanguageIdentifierAttributeName: typeof import("ns:native/ios/Foundation").NSLanguageIdentifierAttributeName;
declare var NSLengthFormatter: typeof import("ns:native/ios/Foundation").NSLengthFormatter;
type NSLengthFormatter = import("ns:native/ios/Foundation").NSLengthFormatter;
declare namespace NSLengthFormatter { type Initializers = import("ns:native/ios/Foundation").NSLengthFormatter.Initializers; }
declare var NSLengthFormatterUnit: typeof import("ns:native/ios/Foundation").NSLengthFormatterUnit;
type NSLengthFormatterUnit = import("ns:native/ios/Foundation").NSLengthFormatterUnit;
declare namespace NSLengthFormatterUnit { type Millimeter = import("ns:native/ios/Foundation").NSLengthFormatterUnit.Millimeter; type Centimeter = import("ns:native/ios/Foundation").NSLengthFormatterUnit.Centimeter; type Meter = import("ns:native/ios/Foundation").NSLengthFormatterUnit.Meter; type Kilometer = import("ns:native/ios/Foundation").NSLengthFormatterUnit.Kilometer; type Inch = import("ns:native/ios/Foundation").NSLengthFormatterUnit.Inch; type Foot = import("ns:native/ios/Foundation").NSLengthFormatterUnit.Foot; type Yard = import("ns:native/ios/Foundation").NSLengthFormatterUnit.Yard; type Mile = import("ns:native/ios/Foundation").NSLengthFormatterUnit.Mile; }
declare var NSLinguisticTagAdjective: typeof import("ns:native/ios/Foundation").NSLinguisticTagAdjective;
declare var NSLinguisticTagAdverb: typeof import("ns:native/ios/Foundation").NSLinguisticTagAdverb;
declare var NSLinguisticTagClassifier: typeof import("ns:native/ios/Foundation").NSLinguisticTagClassifier;
declare var NSLinguisticTagCloseParenthesis: typeof import("ns:native/ios/Foundation").NSLinguisticTagCloseParenthesis;
declare var NSLinguisticTagCloseQuote: typeof import("ns:native/ios/Foundation").NSLinguisticTagCloseQuote;
declare var NSLinguisticTagConjunction: typeof import("ns:native/ios/Foundation").NSLinguisticTagConjunction;
declare var NSLinguisticTagDash: typeof import("ns:native/ios/Foundation").NSLinguisticTagDash;
declare var NSLinguisticTagDeterminer: typeof import("ns:native/ios/Foundation").NSLinguisticTagDeterminer;
declare var NSLinguisticTagIdiom: typeof import("ns:native/ios/Foundation").NSLinguisticTagIdiom;
declare var NSLinguisticTagInterjection: typeof import("ns:native/ios/Foundation").NSLinguisticTagInterjection;
declare var NSLinguisticTagNoun: typeof import("ns:native/ios/Foundation").NSLinguisticTagNoun;
declare var NSLinguisticTagNumber: typeof import("ns:native/ios/Foundation").NSLinguisticTagNumber;
declare var NSLinguisticTagOpenParenthesis: typeof import("ns:native/ios/Foundation").NSLinguisticTagOpenParenthesis;
declare var NSLinguisticTagOpenQuote: typeof import("ns:native/ios/Foundation").NSLinguisticTagOpenQuote;
declare var NSLinguisticTagOrganizationName: typeof import("ns:native/ios/Foundation").NSLinguisticTagOrganizationName;
declare var NSLinguisticTagOther: typeof import("ns:native/ios/Foundation").NSLinguisticTagOther;
declare var NSLinguisticTagOtherPunctuation: typeof import("ns:native/ios/Foundation").NSLinguisticTagOtherPunctuation;
declare var NSLinguisticTagOtherWhitespace: typeof import("ns:native/ios/Foundation").NSLinguisticTagOtherWhitespace;
declare var NSLinguisticTagOtherWord: typeof import("ns:native/ios/Foundation").NSLinguisticTagOtherWord;
declare var NSLinguisticTagParagraphBreak: typeof import("ns:native/ios/Foundation").NSLinguisticTagParagraphBreak;
declare var NSLinguisticTagParticle: typeof import("ns:native/ios/Foundation").NSLinguisticTagParticle;
declare var NSLinguisticTagPersonalName: typeof import("ns:native/ios/Foundation").NSLinguisticTagPersonalName;
declare var NSLinguisticTagPlaceName: typeof import("ns:native/ios/Foundation").NSLinguisticTagPlaceName;
declare var NSLinguisticTagPreposition: typeof import("ns:native/ios/Foundation").NSLinguisticTagPreposition;
declare var NSLinguisticTagPronoun: typeof import("ns:native/ios/Foundation").NSLinguisticTagPronoun;
declare var NSLinguisticTagPunctuation: typeof import("ns:native/ios/Foundation").NSLinguisticTagPunctuation;
declare var NSLinguisticTagSchemeLanguage: typeof import("ns:native/ios/Foundation").NSLinguisticTagSchemeLanguage;
declare var NSLinguisticTagSchemeLemma: typeof import("ns:native/ios/Foundation").NSLinguisticTagSchemeLemma;
declare var NSLinguisticTagSchemeLexicalClass: typeof import("ns:native/ios/Foundation").NSLinguisticTagSchemeLexicalClass;
declare var NSLinguisticTagSchemeNameType: typeof import("ns:native/ios/Foundation").NSLinguisticTagSchemeNameType;
declare var NSLinguisticTagSchemeNameTypeOrLexicalClass: typeof import("ns:native/ios/Foundation").NSLinguisticTagSchemeNameTypeOrLexicalClass;
declare var NSLinguisticTagSchemeScript: typeof import("ns:native/ios/Foundation").NSLinguisticTagSchemeScript;
declare var NSLinguisticTagSchemeTokenType: typeof import("ns:native/ios/Foundation").NSLinguisticTagSchemeTokenType;
declare var NSLinguisticTagSentenceTerminator: typeof import("ns:native/ios/Foundation").NSLinguisticTagSentenceTerminator;
declare var NSLinguisticTagVerb: typeof import("ns:native/ios/Foundation").NSLinguisticTagVerb;
declare var NSLinguisticTagWhitespace: typeof import("ns:native/ios/Foundation").NSLinguisticTagWhitespace;
declare var NSLinguisticTagWord: typeof import("ns:native/ios/Foundation").NSLinguisticTagWord;
declare var NSLinguisticTagWordJoiner: typeof import("ns:native/ios/Foundation").NSLinguisticTagWordJoiner;
declare var NSLinguisticTagger: typeof import("ns:native/ios/Foundation").NSLinguisticTagger;
type NSLinguisticTagger = import("ns:native/ios/Foundation").NSLinguisticTagger;
declare namespace NSLinguisticTagger { type Initializers = import("ns:native/ios/Foundation").NSLinguisticTagger.Initializers; }
declare var NSLinguisticTaggerOptions: typeof import("ns:native/ios/Foundation").NSLinguisticTaggerOptions;
type NSLinguisticTaggerOptions = import("ns:native/ios/Foundation").NSLinguisticTaggerOptions;
declare namespace NSLinguisticTaggerOptions { type OmitWords = import("ns:native/ios/Foundation").NSLinguisticTaggerOptions.OmitWords; type OmitPunctuation = import("ns:native/ios/Foundation").NSLinguisticTaggerOptions.OmitPunctuation; type OmitWhitespace = import("ns:native/ios/Foundation").NSLinguisticTaggerOptions.OmitWhitespace; type OmitOther = import("ns:native/ios/Foundation").NSLinguisticTaggerOptions.OmitOther; type JoinNames = import("ns:native/ios/Foundation").NSLinguisticTaggerOptions.JoinNames; }
declare var NSLinguisticTaggerUnit: typeof import("ns:native/ios/Foundation").NSLinguisticTaggerUnit;
type NSLinguisticTaggerUnit = import("ns:native/ios/Foundation").NSLinguisticTaggerUnit;
declare namespace NSLinguisticTaggerUnit { type Word = import("ns:native/ios/Foundation").NSLinguisticTaggerUnit.Word; type Sentence = import("ns:native/ios/Foundation").NSLinguisticTaggerUnit.Sentence; type Paragraph = import("ns:native/ios/Foundation").NSLinguisticTaggerUnit.Paragraph; type Document = import("ns:native/ios/Foundation").NSLinguisticTaggerUnit.Document; }
declare var NSListFormatter: typeof import("ns:native/ios/Foundation").NSListFormatter;
type NSListFormatter = import("ns:native/ios/Foundation").NSListFormatter;
declare namespace NSListFormatter { type Initializers = import("ns:native/ios/Foundation").NSListFormatter.Initializers; }
declare var NSListItemDelimiterAttributeName: typeof import("ns:native/ios/Foundation").NSListItemDelimiterAttributeName;
declare var NSLoadedClasses: typeof import("ns:native/ios/Foundation").NSLoadedClasses;
declare var NSLocale: typeof import("ns:native/ios/Foundation").NSLocale;
type NSLocale = import("ns:native/ios/Foundation").NSLocale;
declare namespace NSLocale { type Initializers = import("ns:native/ios/Foundation").NSLocale.Initializers; }
declare var NSLocaleAlternateQuotationBeginDelimiterKey: typeof import("ns:native/ios/Foundation").NSLocaleAlternateQuotationBeginDelimiterKey;
declare var NSLocaleAlternateQuotationEndDelimiterKey: typeof import("ns:native/ios/Foundation").NSLocaleAlternateQuotationEndDelimiterKey;
declare var NSLocaleCalendar: typeof import("ns:native/ios/Foundation").NSLocaleCalendar;
declare var NSLocaleCollationIdentifier: typeof import("ns:native/ios/Foundation").NSLocaleCollationIdentifier;
declare var NSLocaleCollatorIdentifier: typeof import("ns:native/ios/Foundation").NSLocaleCollatorIdentifier;
declare var NSLocaleCountryCode: typeof import("ns:native/ios/Foundation").NSLocaleCountryCode;
declare var NSLocaleCurrencyCode: typeof import("ns:native/ios/Foundation").NSLocaleCurrencyCode;
declare var NSLocaleCurrencySymbol: typeof import("ns:native/ios/Foundation").NSLocaleCurrencySymbol;
declare var NSLocaleDecimalSeparator: typeof import("ns:native/ios/Foundation").NSLocaleDecimalSeparator;
declare var NSLocaleExemplarCharacterSet: typeof import("ns:native/ios/Foundation").NSLocaleExemplarCharacterSet;
declare var NSLocaleGroupingSeparator: typeof import("ns:native/ios/Foundation").NSLocaleGroupingSeparator;
declare var NSLocaleIdentifier: typeof import("ns:native/ios/Foundation").NSLocaleIdentifier;
declare var NSLocaleLanguageCode: typeof import("ns:native/ios/Foundation").NSLocaleLanguageCode;
declare var NSLocaleLanguageDirection: typeof import("ns:native/ios/Foundation").NSLocaleLanguageDirection;
type NSLocaleLanguageDirection = import("ns:native/ios/Foundation").NSLocaleLanguageDirection;
declare namespace NSLocaleLanguageDirection { type Unknown = import("ns:native/ios/Foundation").NSLocaleLanguageDirection.Unknown; type LeftToRight = import("ns:native/ios/Foundation").NSLocaleLanguageDirection.LeftToRight; type RightToLeft = import("ns:native/ios/Foundation").NSLocaleLanguageDirection.RightToLeft; type TopToBottom = import("ns:native/ios/Foundation").NSLocaleLanguageDirection.TopToBottom; type BottomToTop = import("ns:native/ios/Foundation").NSLocaleLanguageDirection.BottomToTop; }
declare var NSLocaleMeasurementSystem: typeof import("ns:native/ios/Foundation").NSLocaleMeasurementSystem;
declare var NSLocaleQuotationBeginDelimiterKey: typeof import("ns:native/ios/Foundation").NSLocaleQuotationBeginDelimiterKey;
declare var NSLocaleQuotationEndDelimiterKey: typeof import("ns:native/ios/Foundation").NSLocaleQuotationEndDelimiterKey;
declare var NSLocaleScriptCode: typeof import("ns:native/ios/Foundation").NSLocaleScriptCode;
declare var NSLocaleUsesMetricSystem: typeof import("ns:native/ios/Foundation").NSLocaleUsesMetricSystem;
declare var NSLocaleVariantCode: typeof import("ns:native/ios/Foundation").NSLocaleVariantCode;
declare var NSLocalizedDescriptionKey: typeof import("ns:native/ios/Foundation").NSLocalizedDescriptionKey;
declare var NSLocalizedFailureErrorKey: typeof import("ns:native/ios/Foundation").NSLocalizedFailureErrorKey;
declare var NSLocalizedFailureReasonErrorKey: typeof import("ns:native/ios/Foundation").NSLocalizedFailureReasonErrorKey;
declare var NSLocalizedNumberFormatAttributeName: typeof import("ns:native/ios/Foundation").NSLocalizedNumberFormatAttributeName;
declare var NSLocalizedNumberFormatRule: typeof import("ns:native/ios/Foundation").NSLocalizedNumberFormatRule;
type NSLocalizedNumberFormatRule = import("ns:native/ios/Foundation").NSLocalizedNumberFormatRule;
declare namespace NSLocalizedNumberFormatRule { type Initializers = import("ns:native/ios/Foundation").NSLocalizedNumberFormatRule.Initializers; }
declare var NSLocalizedRecoveryOptionsErrorKey: typeof import("ns:native/ios/Foundation").NSLocalizedRecoveryOptionsErrorKey;
declare var NSLocalizedRecoverySuggestionErrorKey: typeof import("ns:native/ios/Foundation").NSLocalizedRecoverySuggestionErrorKey;
declare var NSLock: typeof import("ns:native/ios/Foundation").NSLock;
type NSLock = import("ns:native/ios/Foundation").NSLock;
declare namespace NSLock { type Initializers = import("ns:native/ios/Foundation").NSLock.Initializers; }
declare var NSLocking: typeof import("ns:native/ios/Foundation").NSLocking;
type NSLocking = import("ns:native/ios/Foundation").NSLocking;
declare function NSLogPageSize(...args: Parameters<typeof import("ns:native/ios/Foundation").NSLogPageSize>): ReturnType<typeof import("ns:native/ios/Foundation").NSLogPageSize>;
declare var NSMACHOperatingSystem: typeof import("ns:native/ios/Foundation").NSMACHOperatingSystem;
declare var NSMacOSRomanStringEncoding: typeof import("ns:native/ios/Foundation").NSMacOSRomanStringEncoding;
declare var NSMachErrorDomain: typeof import("ns:native/ios/Foundation").NSMachErrorDomain;
declare var NSMachPort: typeof import("ns:native/ios/Foundation").NSMachPort;
type NSMachPort = import("ns:native/ios/Foundation").NSMachPort;
declare namespace NSMachPort { type Initializers = import("ns:native/ios/Foundation").NSMachPort.Initializers; }
declare var NSMachPortDelegate: typeof import("ns:native/ios/Foundation").NSMachPortDelegate;
type NSMachPortDelegate = import("ns:native/ios/Foundation").NSMachPortDelegate;
declare var NSMachPortOptions: typeof import("ns:native/ios/Foundation").NSMachPortOptions;
type NSMachPortOptions = import("ns:native/ios/Foundation").NSMachPortOptions;
declare namespace NSMachPortOptions { type DeallocateNone = import("ns:native/ios/Foundation").NSMachPortOptions.DeallocateNone; type DeallocateSendRight = import("ns:native/ios/Foundation").NSMachPortOptions.DeallocateSendRight; type DeallocateReceiveRight = import("ns:native/ios/Foundation").NSMachPortOptions.DeallocateReceiveRight; }
declare function NSMakeCollectable(...args: Parameters<typeof import("ns:native/ios/Foundation").NSMakeCollectable>): ReturnType<typeof import("ns:native/ios/Foundation").NSMakeCollectable>;
declare var NSMallocException: typeof import("ns:native/ios/Foundation").NSMallocException;
declare var NSMapEnumerator: typeof import("ns:native/ios/Foundation").NSMapEnumerator;
type NSMapEnumerator = import("ns:native/ios/Foundation").NSMapEnumerator;
declare function NSMapGet(...args: Parameters<typeof import("ns:native/ios/Foundation").NSMapGet>): ReturnType<typeof import("ns:native/ios/Foundation").NSMapGet>;
declare function NSMapInsert(...args: Parameters<typeof import("ns:native/ios/Foundation").NSMapInsert>): ReturnType<typeof import("ns:native/ios/Foundation").NSMapInsert>;
declare function NSMapInsertIfAbsent(...args: Parameters<typeof import("ns:native/ios/Foundation").NSMapInsertIfAbsent>): ReturnType<typeof import("ns:native/ios/Foundation").NSMapInsertIfAbsent>;
declare function NSMapInsertKnownAbsent(...args: Parameters<typeof import("ns:native/ios/Foundation").NSMapInsertKnownAbsent>): ReturnType<typeof import("ns:native/ios/Foundation").NSMapInsertKnownAbsent>;
declare function NSMapMember(...args: Parameters<typeof import("ns:native/ios/Foundation").NSMapMember>): ReturnType<typeof import("ns:native/ios/Foundation").NSMapMember>;
declare function NSMapRemove(...args: Parameters<typeof import("ns:native/ios/Foundation").NSMapRemove>): ReturnType<typeof import("ns:native/ios/Foundation").NSMapRemove>;
declare var NSMapTable: typeof import("ns:native/ios/Foundation").NSMapTable;
type NSMapTable<KeyType = any, ObjectType = any> = import("ns:native/ios/Foundation").NSMapTable<KeyType, ObjectType>;
declare namespace NSMapTable { type Initializers<KeyType = any, ObjectType = any> = import("ns:native/ios/Foundation").NSMapTable.Initializers<KeyType, ObjectType>; }
declare var NSMapTableCopyIn: typeof import("ns:native/ios/Foundation").NSMapTableCopyIn;
declare var NSMapTableKeyCallBacks: typeof import("ns:native/ios/Foundation").NSMapTableKeyCallBacks;
type NSMapTableKeyCallBacks = import("ns:native/ios/Foundation").NSMapTableKeyCallBacks;
declare var NSMapTableObjectPointerPersonality: typeof import("ns:native/ios/Foundation").NSMapTableObjectPointerPersonality;
declare var NSMapTableStrongMemory: typeof import("ns:native/ios/Foundation").NSMapTableStrongMemory;
declare var NSMapTableValueCallBacks: typeof import("ns:native/ios/Foundation").NSMapTableValueCallBacks;
type NSMapTableValueCallBacks = import("ns:native/ios/Foundation").NSMapTableValueCallBacks;
declare var NSMapTableWeakMemory: typeof import("ns:native/ios/Foundation").NSMapTableWeakMemory;
declare var NSMarkdownSourcePositionAttributeName: typeof import("ns:native/ios/Foundation").NSMarkdownSourcePositionAttributeName;
declare var NSMassFormatter: typeof import("ns:native/ios/Foundation").NSMassFormatter;
type NSMassFormatter = import("ns:native/ios/Foundation").NSMassFormatter;
declare namespace NSMassFormatter { type Initializers = import("ns:native/ios/Foundation").NSMassFormatter.Initializers; }
declare var NSMassFormatterUnit: typeof import("ns:native/ios/Foundation").NSMassFormatterUnit;
type NSMassFormatterUnit = import("ns:native/ios/Foundation").NSMassFormatterUnit;
declare namespace NSMassFormatterUnit { type Gram = import("ns:native/ios/Foundation").NSMassFormatterUnit.Gram; type Kilogram = import("ns:native/ios/Foundation").NSMassFormatterUnit.Kilogram; type Ounce = import("ns:native/ios/Foundation").NSMassFormatterUnit.Ounce; type Pound = import("ns:native/ios/Foundation").NSMassFormatterUnit.Pound; type Stone = import("ns:native/ios/Foundation").NSMassFormatterUnit.Stone; }
declare var NSMatchingFlags: typeof import("ns:native/ios/Foundation").NSMatchingFlags;
type NSMatchingFlags = import("ns:native/ios/Foundation").NSMatchingFlags;
declare namespace NSMatchingFlags { type Progress = import("ns:native/ios/Foundation").NSMatchingFlags.Progress; type Completed = import("ns:native/ios/Foundation").NSMatchingFlags.Completed; type HitEnd = import("ns:native/ios/Foundation").NSMatchingFlags.HitEnd; type RequiredEnd = import("ns:native/ios/Foundation").NSMatchingFlags.RequiredEnd; type InternalError = import("ns:native/ios/Foundation").NSMatchingFlags.InternalError; }
declare var NSMatchingOptions: typeof import("ns:native/ios/Foundation").NSMatchingOptions;
type NSMatchingOptions = import("ns:native/ios/Foundation").NSMatchingOptions;
declare namespace NSMatchingOptions { type ReportProgress = import("ns:native/ios/Foundation").NSMatchingOptions.ReportProgress; type ReportCompletion = import("ns:native/ios/Foundation").NSMatchingOptions.ReportCompletion; type Anchored = import("ns:native/ios/Foundation").NSMatchingOptions.Anchored; type WithTransparentBounds = import("ns:native/ios/Foundation").NSMatchingOptions.WithTransparentBounds; type WithoutAnchoringBounds = import("ns:native/ios/Foundation").NSMatchingOptions.WithoutAnchoringBounds; }
declare var NSMaximumKeyValueOperator: typeof import("ns:native/ios/Foundation").NSMaximumKeyValueOperator;
declare var NSMeasurement: typeof import("ns:native/ios/Foundation").NSMeasurement;
type NSMeasurement<UnitType = any> = import("ns:native/ios/Foundation").NSMeasurement<UnitType>;
declare namespace NSMeasurement { type Initializers<UnitType = any> = import("ns:native/ios/Foundation").NSMeasurement.Initializers<UnitType>; }
declare var NSMeasurementFormatter: typeof import("ns:native/ios/Foundation").NSMeasurementFormatter;
type NSMeasurementFormatter = import("ns:native/ios/Foundation").NSMeasurementFormatter;
declare namespace NSMeasurementFormatter { type Initializers = import("ns:native/ios/Foundation").NSMeasurementFormatter.Initializers; }
declare var NSMeasurementFormatterUnitOptions: typeof import("ns:native/ios/Foundation").NSMeasurementFormatterUnitOptions;
type NSMeasurementFormatterUnitOptions = import("ns:native/ios/Foundation").NSMeasurementFormatterUnitOptions;
declare namespace NSMeasurementFormatterUnitOptions { type ProvidedUnit = import("ns:native/ios/Foundation").NSMeasurementFormatterUnitOptions.ProvidedUnit; type NaturalScale = import("ns:native/ios/Foundation").NSMeasurementFormatterUnitOptions.NaturalScale; type TemperatureWithoutUnit = import("ns:native/ios/Foundation").NSMeasurementFormatterUnitOptions.TemperatureWithoutUnit; }
declare var NSMessagePort: typeof import("ns:native/ios/Foundation").NSMessagePort;
type NSMessagePort = import("ns:native/ios/Foundation").NSMessagePort;
declare namespace NSMessagePort { type Initializers = import("ns:native/ios/Foundation").NSMessagePort.Initializers; }
declare var NSMetadataItem: typeof import("ns:native/ios/Foundation").NSMetadataItem;
type NSMetadataItem = import("ns:native/ios/Foundation").NSMetadataItem;
declare namespace NSMetadataItem { type Initializers = import("ns:native/ios/Foundation").NSMetadataItem.Initializers; }
declare var NSMetadataItemContentTypeKey: typeof import("ns:native/ios/Foundation").NSMetadataItemContentTypeKey;
declare var NSMetadataItemContentTypeTreeKey: typeof import("ns:native/ios/Foundation").NSMetadataItemContentTypeTreeKey;
declare var NSMetadataItemDisplayNameKey: typeof import("ns:native/ios/Foundation").NSMetadataItemDisplayNameKey;
declare var NSMetadataItemFSContentChangeDateKey: typeof import("ns:native/ios/Foundation").NSMetadataItemFSContentChangeDateKey;
declare var NSMetadataItemFSCreationDateKey: typeof import("ns:native/ios/Foundation").NSMetadataItemFSCreationDateKey;
declare var NSMetadataItemFSNameKey: typeof import("ns:native/ios/Foundation").NSMetadataItemFSNameKey;
declare var NSMetadataItemFSSizeKey: typeof import("ns:native/ios/Foundation").NSMetadataItemFSSizeKey;
declare var NSMetadataItemIsUbiquitousKey: typeof import("ns:native/ios/Foundation").NSMetadataItemIsUbiquitousKey;
declare var NSMetadataItemPathKey: typeof import("ns:native/ios/Foundation").NSMetadataItemPathKey;
declare var NSMetadataItemURLKey: typeof import("ns:native/ios/Foundation").NSMetadataItemURLKey;
declare var NSMetadataQuery: typeof import("ns:native/ios/Foundation").NSMetadataQuery;
type NSMetadataQuery = import("ns:native/ios/Foundation").NSMetadataQuery;
declare namespace NSMetadataQuery { type Initializers = import("ns:native/ios/Foundation").NSMetadataQuery.Initializers; }
declare var NSMetadataQueryAccessibleUbiquitousExternalDocumentsScope: typeof import("ns:native/ios/Foundation").NSMetadataQueryAccessibleUbiquitousExternalDocumentsScope;
declare var NSMetadataQueryAttributeValueTuple: typeof import("ns:native/ios/Foundation").NSMetadataQueryAttributeValueTuple;
type NSMetadataQueryAttributeValueTuple = import("ns:native/ios/Foundation").NSMetadataQueryAttributeValueTuple;
declare namespace NSMetadataQueryAttributeValueTuple { type Initializers = import("ns:native/ios/Foundation").NSMetadataQueryAttributeValueTuple.Initializers; }
declare var NSMetadataQueryDelegate: typeof import("ns:native/ios/Foundation").NSMetadataQueryDelegate;
type NSMetadataQueryDelegate = import("ns:native/ios/Foundation").NSMetadataQueryDelegate;
declare var NSMetadataQueryDidFinishGatheringNotification: typeof import("ns:native/ios/Foundation").NSMetadataQueryDidFinishGatheringNotification;
declare var NSMetadataQueryDidStartGatheringNotification: typeof import("ns:native/ios/Foundation").NSMetadataQueryDidStartGatheringNotification;
declare var NSMetadataQueryDidUpdateNotification: typeof import("ns:native/ios/Foundation").NSMetadataQueryDidUpdateNotification;
declare var NSMetadataQueryGatheringProgressNotification: typeof import("ns:native/ios/Foundation").NSMetadataQueryGatheringProgressNotification;
declare var NSMetadataQueryResultContentRelevanceAttribute: typeof import("ns:native/ios/Foundation").NSMetadataQueryResultContentRelevanceAttribute;
declare var NSMetadataQueryResultGroup: typeof import("ns:native/ios/Foundation").NSMetadataQueryResultGroup;
type NSMetadataQueryResultGroup = import("ns:native/ios/Foundation").NSMetadataQueryResultGroup;
declare namespace NSMetadataQueryResultGroup { type Initializers = import("ns:native/ios/Foundation").NSMetadataQueryResultGroup.Initializers; }
declare var NSMetadataQueryUbiquitousDataScope: typeof import("ns:native/ios/Foundation").NSMetadataQueryUbiquitousDataScope;
declare var NSMetadataQueryUbiquitousDocumentsScope: typeof import("ns:native/ios/Foundation").NSMetadataQueryUbiquitousDocumentsScope;
declare var NSMetadataQueryUpdateAddedItemsKey: typeof import("ns:native/ios/Foundation").NSMetadataQueryUpdateAddedItemsKey;
declare var NSMetadataQueryUpdateChangedItemsKey: typeof import("ns:native/ios/Foundation").NSMetadataQueryUpdateChangedItemsKey;
declare var NSMetadataQueryUpdateRemovedItemsKey: typeof import("ns:native/ios/Foundation").NSMetadataQueryUpdateRemovedItemsKey;
declare var NSMetadataUbiquitousItemContainerDisplayNameKey: typeof import("ns:native/ios/Foundation").NSMetadataUbiquitousItemContainerDisplayNameKey;
declare var NSMetadataUbiquitousItemDownloadRequestedKey: typeof import("ns:native/ios/Foundation").NSMetadataUbiquitousItemDownloadRequestedKey;
declare var NSMetadataUbiquitousItemDownloadingErrorKey: typeof import("ns:native/ios/Foundation").NSMetadataUbiquitousItemDownloadingErrorKey;
declare var NSMetadataUbiquitousItemDownloadingStatusCurrent: typeof import("ns:native/ios/Foundation").NSMetadataUbiquitousItemDownloadingStatusCurrent;
declare var NSMetadataUbiquitousItemDownloadingStatusDownloaded: typeof import("ns:native/ios/Foundation").NSMetadataUbiquitousItemDownloadingStatusDownloaded;
declare var NSMetadataUbiquitousItemDownloadingStatusKey: typeof import("ns:native/ios/Foundation").NSMetadataUbiquitousItemDownloadingStatusKey;
declare var NSMetadataUbiquitousItemDownloadingStatusNotDownloaded: typeof import("ns:native/ios/Foundation").NSMetadataUbiquitousItemDownloadingStatusNotDownloaded;
declare var NSMetadataUbiquitousItemHasUnresolvedConflictsKey: typeof import("ns:native/ios/Foundation").NSMetadataUbiquitousItemHasUnresolvedConflictsKey;
declare var NSMetadataUbiquitousItemIsDownloadedKey: typeof import("ns:native/ios/Foundation").NSMetadataUbiquitousItemIsDownloadedKey;
declare var NSMetadataUbiquitousItemIsDownloadingKey: typeof import("ns:native/ios/Foundation").NSMetadataUbiquitousItemIsDownloadingKey;
declare var NSMetadataUbiquitousItemIsExternalDocumentKey: typeof import("ns:native/ios/Foundation").NSMetadataUbiquitousItemIsExternalDocumentKey;
declare var NSMetadataUbiquitousItemIsSharedKey: typeof import("ns:native/ios/Foundation").NSMetadataUbiquitousItemIsSharedKey;
declare var NSMetadataUbiquitousItemIsUploadedKey: typeof import("ns:native/ios/Foundation").NSMetadataUbiquitousItemIsUploadedKey;
declare var NSMetadataUbiquitousItemIsUploadingKey: typeof import("ns:native/ios/Foundation").NSMetadataUbiquitousItemIsUploadingKey;
declare var NSMetadataUbiquitousItemPercentDownloadedKey: typeof import("ns:native/ios/Foundation").NSMetadataUbiquitousItemPercentDownloadedKey;
declare var NSMetadataUbiquitousItemPercentUploadedKey: typeof import("ns:native/ios/Foundation").NSMetadataUbiquitousItemPercentUploadedKey;
declare var NSMetadataUbiquitousItemURLInLocalContainerKey: typeof import("ns:native/ios/Foundation").NSMetadataUbiquitousItemURLInLocalContainerKey;
declare var NSMetadataUbiquitousItemUploadingErrorKey: typeof import("ns:native/ios/Foundation").NSMetadataUbiquitousItemUploadingErrorKey;
declare var NSMetadataUbiquitousSharedItemCurrentUserPermissionsKey: typeof import("ns:native/ios/Foundation").NSMetadataUbiquitousSharedItemCurrentUserPermissionsKey;
declare var NSMetadataUbiquitousSharedItemCurrentUserRoleKey: typeof import("ns:native/ios/Foundation").NSMetadataUbiquitousSharedItemCurrentUserRoleKey;
declare var NSMetadataUbiquitousSharedItemMostRecentEditorNameComponentsKey: typeof import("ns:native/ios/Foundation").NSMetadataUbiquitousSharedItemMostRecentEditorNameComponentsKey;
declare var NSMetadataUbiquitousSharedItemOwnerNameComponentsKey: typeof import("ns:native/ios/Foundation").NSMetadataUbiquitousSharedItemOwnerNameComponentsKey;
declare var NSMetadataUbiquitousSharedItemPermissionsReadOnly: typeof import("ns:native/ios/Foundation").NSMetadataUbiquitousSharedItemPermissionsReadOnly;
declare var NSMetadataUbiquitousSharedItemPermissionsReadWrite: typeof import("ns:native/ios/Foundation").NSMetadataUbiquitousSharedItemPermissionsReadWrite;
declare var NSMetadataUbiquitousSharedItemRoleOwner: typeof import("ns:native/ios/Foundation").NSMetadataUbiquitousSharedItemRoleOwner;
declare var NSMetadataUbiquitousSharedItemRoleParticipant: typeof import("ns:native/ios/Foundation").NSMetadataUbiquitousSharedItemRoleParticipant;
declare var NSMethodSignature: typeof import("ns:native/ios/Foundation").NSMethodSignature;
type NSMethodSignature = import("ns:native/ios/Foundation").NSMethodSignature;
declare namespace NSMethodSignature { type Initializers = import("ns:native/ios/Foundation").NSMethodSignature.Initializers; }
declare var NSMinimumKeyValueOperator: typeof import("ns:native/ios/Foundation").NSMinimumKeyValueOperator;
declare var NSMorphology: typeof import("ns:native/ios/Foundation").NSMorphology;
type NSMorphology = import("ns:native/ios/Foundation").NSMorphology;
declare namespace NSMorphology { type Initializers = import("ns:native/ios/Foundation").NSMorphology.Initializers; }
declare var NSMorphologyAttributeName: typeof import("ns:native/ios/Foundation").NSMorphologyAttributeName;
declare var NSMorphologyCustomPronoun: typeof import("ns:native/ios/Foundation").NSMorphologyCustomPronoun;
type NSMorphologyCustomPronoun = import("ns:native/ios/Foundation").NSMorphologyCustomPronoun;
declare namespace NSMorphologyCustomPronoun { type Initializers = import("ns:native/ios/Foundation").NSMorphologyCustomPronoun.Initializers; }
declare var NSMorphologyPronoun: typeof import("ns:native/ios/Foundation").NSMorphologyPronoun;
type NSMorphologyPronoun = import("ns:native/ios/Foundation").NSMorphologyPronoun;
declare namespace NSMorphologyPronoun { type Initializers = import("ns:native/ios/Foundation").NSMorphologyPronoun.Initializers; }
declare var NSMultipleUnderlyingErrorsKey: typeof import("ns:native/ios/Foundation").NSMultipleUnderlyingErrorsKey;
declare var NSMutableArray: typeof import("ns:native/ios/Foundation").NSMutableArray;
type NSMutableArray<ObjectType = any> = import("ns:native/ios/Foundation").NSMutableArray<ObjectType>;
declare namespace NSMutableArray { type Initializers<ObjectType = any> = import("ns:native/ios/Foundation").NSMutableArray.Initializers<ObjectType>; }
declare var NSMutableAttributedString: typeof import("ns:native/ios/Foundation").NSMutableAttributedString;
type NSMutableAttributedString = import("ns:native/ios/Foundation").NSMutableAttributedString;
declare namespace NSMutableAttributedString { type Initializers = import("ns:native/ios/Foundation").NSMutableAttributedString.Initializers; }
declare var NSMutableCharacterSet: typeof import("ns:native/ios/Foundation").NSMutableCharacterSet;
type NSMutableCharacterSet = import("ns:native/ios/Foundation").NSMutableCharacterSet;
declare namespace NSMutableCharacterSet { type Initializers = import("ns:native/ios/Foundation").NSMutableCharacterSet.Initializers; }
declare var NSMutableCopying: typeof import("ns:native/ios/Foundation").NSMutableCopying;
type NSMutableCopying = import("ns:native/ios/Foundation").NSMutableCopying;
declare var NSMutableData: typeof import("ns:native/ios/Foundation").NSMutableData;
type NSMutableData = import("ns:native/ios/Foundation").NSMutableData;
declare namespace NSMutableData { type Initializers = import("ns:native/ios/Foundation").NSMutableData.Initializers; }
declare var NSMutableDictionary: typeof import("ns:native/ios/Foundation").NSMutableDictionary;
type NSMutableDictionary<KeyType = any, ObjectType = any> = import("ns:native/ios/Foundation").NSMutableDictionary<KeyType, ObjectType>;
declare namespace NSMutableDictionary { type Initializers<KeyType = any, ObjectType = any> = import("ns:native/ios/Foundation").NSMutableDictionary.Initializers<KeyType, ObjectType>; }
declare var NSMutableIndexSet: typeof import("ns:native/ios/Foundation").NSMutableIndexSet;
type NSMutableIndexSet = import("ns:native/ios/Foundation").NSMutableIndexSet;
declare namespace NSMutableIndexSet { type Initializers = import("ns:native/ios/Foundation").NSMutableIndexSet.Initializers; }
declare var NSMutableOrderedSet: typeof import("ns:native/ios/Foundation").NSMutableOrderedSet;
type NSMutableOrderedSet<ObjectType = any> = import("ns:native/ios/Foundation").NSMutableOrderedSet<ObjectType>;
declare namespace NSMutableOrderedSet { type Initializers<ObjectType = any> = import("ns:native/ios/Foundation").NSMutableOrderedSet.Initializers<ObjectType>; }
declare var NSMutableSet: typeof import("ns:native/ios/Foundation").NSMutableSet;
type NSMutableSet<ObjectType = any> = import("ns:native/ios/Foundation").NSMutableSet<ObjectType>;
declare namespace NSMutableSet { type Initializers<ObjectType = any> = import("ns:native/ios/Foundation").NSMutableSet.Initializers<ObjectType>; }
declare var NSMutableString: typeof import("ns:native/ios/Foundation").NSMutableString;
type NSMutableString = import("ns:native/ios/Foundation").NSMutableString;
declare namespace NSMutableString { type Initializers = import("ns:native/ios/Foundation").NSMutableString.Initializers; }
declare var NSMutableURLRequest: typeof import("ns:native/ios/Foundation").NSMutableURLRequest;
type NSMutableURLRequest = import("ns:native/ios/Foundation").NSMutableURLRequest;
declare namespace NSMutableURLRequest { type Initializers = import("ns:native/ios/Foundation").NSMutableURLRequest.Initializers; }
declare var NSNEXTSTEPStringEncoding: typeof import("ns:native/ios/Foundation").NSNEXTSTEPStringEncoding;
declare var NSNegateBooleanTransformerName: typeof import("ns:native/ios/Foundation").NSNegateBooleanTransformerName;
declare var NSNetService: typeof import("ns:native/ios/Foundation").NSNetService;
type NSNetService = import("ns:native/ios/Foundation").NSNetService;
declare namespace NSNetService { type Initializers = import("ns:native/ios/Foundation").NSNetService.Initializers; }
declare var NSNetServiceBrowser: typeof import("ns:native/ios/Foundation").NSNetServiceBrowser;
type NSNetServiceBrowser = import("ns:native/ios/Foundation").NSNetServiceBrowser;
declare namespace NSNetServiceBrowser { type Initializers = import("ns:native/ios/Foundation").NSNetServiceBrowser.Initializers; }
declare var NSNetServiceBrowserDelegate: typeof import("ns:native/ios/Foundation").NSNetServiceBrowserDelegate;
type NSNetServiceBrowserDelegate = import("ns:native/ios/Foundation").NSNetServiceBrowserDelegate;
declare var NSNetServiceDelegate: typeof import("ns:native/ios/Foundation").NSNetServiceDelegate;
type NSNetServiceDelegate = import("ns:native/ios/Foundation").NSNetServiceDelegate;
declare var NSNetServiceOptions: typeof import("ns:native/ios/Foundation").NSNetServiceOptions;
type NSNetServiceOptions = import("ns:native/ios/Foundation").NSNetServiceOptions;
declare namespace NSNetServiceOptions { type NoAutoRename = import("ns:native/ios/Foundation").NSNetServiceOptions.NoAutoRename; type ListenForConnections = import("ns:native/ios/Foundation").NSNetServiceOptions.ListenForConnections; }
declare var NSNetServicesError: typeof import("ns:native/ios/Foundation").NSNetServicesError;
type NSNetServicesError = import("ns:native/ios/Foundation").NSNetServicesError;
declare namespace NSNetServicesError { type UnknownError = import("ns:native/ios/Foundation").NSNetServicesError.UnknownError; type CollisionError = import("ns:native/ios/Foundation").NSNetServicesError.CollisionError; type NotFoundError = import("ns:native/ios/Foundation").NSNetServicesError.NotFoundError; type ActivityInProgress = import("ns:native/ios/Foundation").NSNetServicesError.ActivityInProgress; type BadArgumentError = import("ns:native/ios/Foundation").NSNetServicesError.BadArgumentError; type CancelledError = import("ns:native/ios/Foundation").NSNetServicesError.CancelledError; type InvalidError = import("ns:native/ios/Foundation").NSNetServicesError.InvalidError; type TimeoutError = import("ns:native/ios/Foundation").NSNetServicesError.TimeoutError; type MissingRequiredConfigurationError = import("ns:native/ios/Foundation").NSNetServicesError.MissingRequiredConfigurationError; }
declare var NSNetServicesErrorCode: typeof import("ns:native/ios/Foundation").NSNetServicesErrorCode;
declare var NSNetServicesErrorDomain: typeof import("ns:native/ios/Foundation").NSNetServicesErrorDomain;
declare function NSNextHashEnumeratorItem(...args: Parameters<typeof import("ns:native/ios/Foundation").NSNextHashEnumeratorItem>): ReturnType<typeof import("ns:native/ios/Foundation").NSNextHashEnumeratorItem>;
declare function NSNextMapEnumeratorPair(...args: Parameters<typeof import("ns:native/ios/Foundation").NSNextMapEnumeratorPair>): ReturnType<typeof import("ns:native/ios/Foundation").NSNextMapEnumeratorPair>;
declare var NSNonLossyASCIIStringEncoding: typeof import("ns:native/ios/Foundation").NSNonLossyASCIIStringEncoding;
declare var NSNonOwnedPointerHashCallBacks: typeof import("ns:native/ios/Foundation").NSNonOwnedPointerHashCallBacks;
declare var NSNonOwnedPointerMapKeyCallBacks: typeof import("ns:native/ios/Foundation").NSNonOwnedPointerMapKeyCallBacks;
declare var NSNonOwnedPointerMapValueCallBacks: typeof import("ns:native/ios/Foundation").NSNonOwnedPointerMapValueCallBacks;
declare var NSNonOwnedPointerOrNullMapKeyCallBacks: typeof import("ns:native/ios/Foundation").NSNonOwnedPointerOrNullMapKeyCallBacks;
declare var NSNonRetainedObjectHashCallBacks: typeof import("ns:native/ios/Foundation").NSNonRetainedObjectHashCallBacks;
declare var NSNonRetainedObjectMapKeyCallBacks: typeof import("ns:native/ios/Foundation").NSNonRetainedObjectMapKeyCallBacks;
declare var NSNonRetainedObjectMapValueCallBacks: typeof import("ns:native/ios/Foundation").NSNonRetainedObjectMapValueCallBacks;
declare var NSNotFound: typeof import("ns:native/ios/Foundation").NSNotFound;
declare var NSNotification: typeof import("ns:native/ios/Foundation").NSNotification;
type NSNotification = import("ns:native/ios/Foundation").NSNotification;
declare namespace NSNotification { type Initializers = import("ns:native/ios/Foundation").NSNotification.Initializers; }
declare var NSNotificationCenter: typeof import("ns:native/ios/Foundation").NSNotificationCenter;
type NSNotificationCenter = import("ns:native/ios/Foundation").NSNotificationCenter;
declare namespace NSNotificationCenter { type Initializers = import("ns:native/ios/Foundation").NSNotificationCenter.Initializers; }
declare var NSNotificationCoalescing: typeof import("ns:native/ios/Foundation").NSNotificationCoalescing;
type NSNotificationCoalescing = import("ns:native/ios/Foundation").NSNotificationCoalescing;
declare namespace NSNotificationCoalescing { type NoCoalescing = import("ns:native/ios/Foundation").NSNotificationCoalescing.NoCoalescing; type CoalescingOnName = import("ns:native/ios/Foundation").NSNotificationCoalescing.CoalescingOnName; type CoalescingOnSender = import("ns:native/ios/Foundation").NSNotificationCoalescing.CoalescingOnSender; }
declare var NSNotificationQueue: typeof import("ns:native/ios/Foundation").NSNotificationQueue;
type NSNotificationQueue = import("ns:native/ios/Foundation").NSNotificationQueue;
declare namespace NSNotificationQueue { type Initializers = import("ns:native/ios/Foundation").NSNotificationQueue.Initializers; }
declare var NSNull: typeof import("ns:native/ios/Foundation").NSNull;
type NSNull = import("ns:native/ios/Foundation").NSNull;
declare namespace NSNull { type Initializers = import("ns:native/ios/Foundation").NSNull.Initializers; }
declare var NSNumber: typeof import("ns:native/ios/Foundation").NSNumber;
type NSNumber = import("ns:native/ios/Foundation").NSNumber;
declare namespace NSNumber { type Initializers = import("ns:native/ios/Foundation").NSNumber.Initializers; }
declare var NSNumberFormatter: typeof import("ns:native/ios/Foundation").NSNumberFormatter;
type NSNumberFormatter = import("ns:native/ios/Foundation").NSNumberFormatter;
declare namespace NSNumberFormatter { type Initializers = import("ns:native/ios/Foundation").NSNumberFormatter.Initializers; }
declare var NSNumberFormatterBehavior: typeof import("ns:native/ios/Foundation").NSNumberFormatterBehavior;
type NSNumberFormatterBehavior = import("ns:native/ios/Foundation").NSNumberFormatterBehavior;
declare namespace NSNumberFormatterBehavior { type BehaviorDefault = import("ns:native/ios/Foundation").NSNumberFormatterBehavior.BehaviorDefault; type Behavior10_4 = import("ns:native/ios/Foundation").NSNumberFormatterBehavior.Behavior10_4; }
declare var NSNumberFormatterPadPosition: typeof import("ns:native/ios/Foundation").NSNumberFormatterPadPosition;
type NSNumberFormatterPadPosition = import("ns:native/ios/Foundation").NSNumberFormatterPadPosition;
declare namespace NSNumberFormatterPadPosition { type BeforePrefix = import("ns:native/ios/Foundation").NSNumberFormatterPadPosition.BeforePrefix; type AfterPrefix = import("ns:native/ios/Foundation").NSNumberFormatterPadPosition.AfterPrefix; type BeforeSuffix = import("ns:native/ios/Foundation").NSNumberFormatterPadPosition.BeforeSuffix; type AfterSuffix = import("ns:native/ios/Foundation").NSNumberFormatterPadPosition.AfterSuffix; }
declare var NSNumberFormatterRoundingMode: typeof import("ns:native/ios/Foundation").NSNumberFormatterRoundingMode;
type NSNumberFormatterRoundingMode = import("ns:native/ios/Foundation").NSNumberFormatterRoundingMode;
declare namespace NSNumberFormatterRoundingMode { type Ceiling = import("ns:native/ios/Foundation").NSNumberFormatterRoundingMode.Ceiling; type Floor = import("ns:native/ios/Foundation").NSNumberFormatterRoundingMode.Floor; type Down = import("ns:native/ios/Foundation").NSNumberFormatterRoundingMode.Down; type Up = import("ns:native/ios/Foundation").NSNumberFormatterRoundingMode.Up; type HalfEven = import("ns:native/ios/Foundation").NSNumberFormatterRoundingMode.HalfEven; type HalfDown = import("ns:native/ios/Foundation").NSNumberFormatterRoundingMode.HalfDown; type HalfUp = import("ns:native/ios/Foundation").NSNumberFormatterRoundingMode.HalfUp; }
declare var NSNumberFormatterStyle: typeof import("ns:native/ios/Foundation").NSNumberFormatterStyle;
type NSNumberFormatterStyle = import("ns:native/ios/Foundation").NSNumberFormatterStyle;
declare namespace NSNumberFormatterStyle { type NoStyle = import("ns:native/ios/Foundation").NSNumberFormatterStyle.NoStyle; type DecimalStyle = import("ns:native/ios/Foundation").NSNumberFormatterStyle.DecimalStyle; type CurrencyStyle = import("ns:native/ios/Foundation").NSNumberFormatterStyle.CurrencyStyle; type PercentStyle = import("ns:native/ios/Foundation").NSNumberFormatterStyle.PercentStyle; type ScientificStyle = import("ns:native/ios/Foundation").NSNumberFormatterStyle.ScientificStyle; type SpellOutStyle = import("ns:native/ios/Foundation").NSNumberFormatterStyle.SpellOutStyle; type OrdinalStyle = import("ns:native/ios/Foundation").NSNumberFormatterStyle.OrdinalStyle; type CurrencyISOCodeStyle = import("ns:native/ios/Foundation").NSNumberFormatterStyle.CurrencyISOCodeStyle; type CurrencyPluralStyle = import("ns:native/ios/Foundation").NSNumberFormatterStyle.CurrencyPluralStyle; type CurrencyAccountingStyle = import("ns:native/ios/Foundation").NSNumberFormatterStyle.CurrencyAccountingStyle; }
declare var NSOSF1OperatingSystem: typeof import("ns:native/ios/Foundation").NSOSF1OperatingSystem;
declare var NSOSStatusErrorDomain: typeof import("ns:native/ios/Foundation").NSOSStatusErrorDomain;
declare var NSObjectHashCallBacks: typeof import("ns:native/ios/Foundation").NSObjectHashCallBacks;
declare var NSObjectInaccessibleException: typeof import("ns:native/ios/Foundation").NSObjectInaccessibleException;
declare var NSObjectMapKeyCallBacks: typeof import("ns:native/ios/Foundation").NSObjectMapKeyCallBacks;
declare var NSObjectMapValueCallBacks: typeof import("ns:native/ios/Foundation").NSObjectMapValueCallBacks;
declare var NSObjectNotAvailableException: typeof import("ns:native/ios/Foundation").NSObjectNotAvailableException;
declare var NSOldStyleException: typeof import("ns:native/ios/Foundation").NSOldStyleException;
declare function NSOpenStepRootDirectory(...args: Parameters<typeof import("ns:native/ios/Foundation").NSOpenStepRootDirectory>): ReturnType<typeof import("ns:native/ios/Foundation").NSOpenStepRootDirectory>;
declare var NSOpenStepUnicodeReservedBase: typeof import("ns:native/ios/Foundation").NSOpenStepUnicodeReservedBase;
declare var NSOperatingSystemVersion: typeof import("ns:native/ios/Foundation").NSOperatingSystemVersion;
type NSOperatingSystemVersion = import("ns:native/ios/Foundation").NSOperatingSystemVersion;
declare var NSOperation: typeof import("ns:native/ios/Foundation").NSOperation;
type NSOperation = import("ns:native/ios/Foundation").NSOperation;
declare namespace NSOperation { type Initializers = import("ns:native/ios/Foundation").NSOperation.Initializers; }
declare var NSOperationQueue: typeof import("ns:native/ios/Foundation").NSOperationQueue;
type NSOperationQueue = import("ns:native/ios/Foundation").NSOperationQueue;
declare namespace NSOperationQueue { type Initializers = import("ns:native/ios/Foundation").NSOperationQueue.Initializers; }
declare var NSOperationQueueDefaultMaxConcurrentOperationCount: typeof import("ns:native/ios/Foundation").NSOperationQueueDefaultMaxConcurrentOperationCount;
declare var NSOperationQueuePriority: typeof import("ns:native/ios/Foundation").NSOperationQueuePriority;
type NSOperationQueuePriority = import("ns:native/ios/Foundation").NSOperationQueuePriority;
declare namespace NSOperationQueuePriority { type VeryLow = import("ns:native/ios/Foundation").NSOperationQueuePriority.VeryLow; type Low = import("ns:native/ios/Foundation").NSOperationQueuePriority.Low; type Normal = import("ns:native/ios/Foundation").NSOperationQueuePriority.Normal; type High = import("ns:native/ios/Foundation").NSOperationQueuePriority.High; type VeryHigh = import("ns:native/ios/Foundation").NSOperationQueuePriority.VeryHigh; }
declare var NSOrderedCollectionChange: typeof import("ns:native/ios/Foundation").NSOrderedCollectionChange;
type NSOrderedCollectionChange<ObjectType = any> = import("ns:native/ios/Foundation").NSOrderedCollectionChange<ObjectType>;
declare namespace NSOrderedCollectionChange { type Initializers<ObjectType = any> = import("ns:native/ios/Foundation").NSOrderedCollectionChange.Initializers<ObjectType>; }
declare var NSOrderedCollectionDifference: typeof import("ns:native/ios/Foundation").NSOrderedCollectionDifference;
type NSOrderedCollectionDifference<ObjectType = any> = import("ns:native/ios/Foundation").NSOrderedCollectionDifference<ObjectType>;
declare namespace NSOrderedCollectionDifference { type Initializers<ObjectType = any> = import("ns:native/ios/Foundation").NSOrderedCollectionDifference.Initializers<ObjectType>; }
declare var NSOrderedCollectionDifferenceCalculationOptions: typeof import("ns:native/ios/Foundation").NSOrderedCollectionDifferenceCalculationOptions;
type NSOrderedCollectionDifferenceCalculationOptions = import("ns:native/ios/Foundation").NSOrderedCollectionDifferenceCalculationOptions;
declare namespace NSOrderedCollectionDifferenceCalculationOptions { type OmitInsertedObjects = import("ns:native/ios/Foundation").NSOrderedCollectionDifferenceCalculationOptions.OmitInsertedObjects; type OmitRemovedObjects = import("ns:native/ios/Foundation").NSOrderedCollectionDifferenceCalculationOptions.OmitRemovedObjects; type InferMoves = import("ns:native/ios/Foundation").NSOrderedCollectionDifferenceCalculationOptions.InferMoves; }
declare var NSOrderedSet: typeof import("ns:native/ios/Foundation").NSOrderedSet;
type NSOrderedSet<ObjectType = any> = import("ns:native/ios/Foundation").NSOrderedSet<ObjectType>;
declare namespace NSOrderedSet { type Initializers<ObjectType = any> = import("ns:native/ios/Foundation").NSOrderedSet.Initializers<ObjectType>; }
declare var NSOrthography: typeof import("ns:native/ios/Foundation").NSOrthography;
type NSOrthography = import("ns:native/ios/Foundation").NSOrthography;
declare namespace NSOrthography { type Initializers = import("ns:native/ios/Foundation").NSOrthography.Initializers; }
declare var NSOutputStream: typeof import("ns:native/ios/Foundation").NSOutputStream;
type NSOutputStream = import("ns:native/ios/Foundation").NSOutputStream;
declare namespace NSOutputStream { type Initializers = import("ns:native/ios/Foundation").NSOutputStream.Initializers; }
declare var NSOwnedObjectIdentityHashCallBacks: typeof import("ns:native/ios/Foundation").NSOwnedObjectIdentityHashCallBacks;
declare var NSOwnedPointerHashCallBacks: typeof import("ns:native/ios/Foundation").NSOwnedPointerHashCallBacks;
declare var NSOwnedPointerMapKeyCallBacks: typeof import("ns:native/ios/Foundation").NSOwnedPointerMapKeyCallBacks;
declare var NSOwnedPointerMapValueCallBacks: typeof import("ns:native/ios/Foundation").NSOwnedPointerMapValueCallBacks;
declare var NSPOSIXErrorDomain: typeof import("ns:native/ios/Foundation").NSPOSIXErrorDomain;
declare function NSPageSize(...args: Parameters<typeof import("ns:native/ios/Foundation").NSPageSize>): ReturnType<typeof import("ns:native/ios/Foundation").NSPageSize>;
declare var NSParseErrorException: typeof import("ns:native/ios/Foundation").NSParseErrorException;
declare var NSPersianCalendar: typeof import("ns:native/ios/Foundation").NSPersianCalendar;
declare var NSPersonNameComponentDelimiter: typeof import("ns:native/ios/Foundation").NSPersonNameComponentDelimiter;
declare var NSPersonNameComponentFamilyName: typeof import("ns:native/ios/Foundation").NSPersonNameComponentFamilyName;
declare var NSPersonNameComponentGivenName: typeof import("ns:native/ios/Foundation").NSPersonNameComponentGivenName;
declare var NSPersonNameComponentKey: typeof import("ns:native/ios/Foundation").NSPersonNameComponentKey;
declare var NSPersonNameComponentMiddleName: typeof import("ns:native/ios/Foundation").NSPersonNameComponentMiddleName;
declare var NSPersonNameComponentNickname: typeof import("ns:native/ios/Foundation").NSPersonNameComponentNickname;
declare var NSPersonNameComponentPrefix: typeof import("ns:native/ios/Foundation").NSPersonNameComponentPrefix;
declare var NSPersonNameComponentSuffix: typeof import("ns:native/ios/Foundation").NSPersonNameComponentSuffix;
declare var NSPersonNameComponents: typeof import("ns:native/ios/Foundation").NSPersonNameComponents;
type NSPersonNameComponents = import("ns:native/ios/Foundation").NSPersonNameComponents;
declare namespace NSPersonNameComponents { type Initializers = import("ns:native/ios/Foundation").NSPersonNameComponents.Initializers; }
declare var NSPersonNameComponentsFormatter: typeof import("ns:native/ios/Foundation").NSPersonNameComponentsFormatter;
type NSPersonNameComponentsFormatter = import("ns:native/ios/Foundation").NSPersonNameComponentsFormatter;
declare namespace NSPersonNameComponentsFormatter { type Initializers = import("ns:native/ios/Foundation").NSPersonNameComponentsFormatter.Initializers; }
declare var NSPersonNameComponentsFormatterOptions: typeof import("ns:native/ios/Foundation").NSPersonNameComponentsFormatterOptions;
type NSPersonNameComponentsFormatterOptions = import("ns:native/ios/Foundation").NSPersonNameComponentsFormatterOptions;
declare namespace NSPersonNameComponentsFormatterOptions { type Phonetic = import("ns:native/ios/Foundation").NSPersonNameComponentsFormatterOptions.Phonetic; }
declare var NSPersonNameComponentsFormatterStyle: typeof import("ns:native/ios/Foundation").NSPersonNameComponentsFormatterStyle;
type NSPersonNameComponentsFormatterStyle = import("ns:native/ios/Foundation").NSPersonNameComponentsFormatterStyle;
declare namespace NSPersonNameComponentsFormatterStyle { type Default = import("ns:native/ios/Foundation").NSPersonNameComponentsFormatterStyle.Default; type Short = import("ns:native/ios/Foundation").NSPersonNameComponentsFormatterStyle.Short; type Medium = import("ns:native/ios/Foundation").NSPersonNameComponentsFormatterStyle.Medium; type Long = import("ns:native/ios/Foundation").NSPersonNameComponentsFormatterStyle.Long; type Abbreviated = import("ns:native/ios/Foundation").NSPersonNameComponentsFormatterStyle.Abbreviated; }
declare var NSPipe: typeof import("ns:native/ios/Foundation").NSPipe;
type NSPipe = import("ns:native/ios/Foundation").NSPipe;
declare namespace NSPipe { type Initializers = import("ns:native/ios/Foundation").NSPipe.Initializers; }
declare var NSPointerArray: typeof import("ns:native/ios/Foundation").NSPointerArray;
type NSPointerArray = import("ns:native/ios/Foundation").NSPointerArray;
declare namespace NSPointerArray { type Initializers = import("ns:native/ios/Foundation").NSPointerArray.Initializers; }
declare var NSPointerFunctions: typeof import("ns:native/ios/Foundation").NSPointerFunctions;
type NSPointerFunctions = import("ns:native/ios/Foundation").NSPointerFunctions;
declare namespace NSPointerFunctions { type Initializers = import("ns:native/ios/Foundation").NSPointerFunctions.Initializers; }
declare var NSPointerFunctionsOptions: typeof import("ns:native/ios/Foundation").NSPointerFunctionsOptions;
type NSPointerFunctionsOptions = import("ns:native/ios/Foundation").NSPointerFunctionsOptions;
declare namespace NSPointerFunctionsOptions { type StrongMemory = import("ns:native/ios/Foundation").NSPointerFunctionsOptions.StrongMemory; type ZeroingWeakMemory = import("ns:native/ios/Foundation").NSPointerFunctionsOptions.ZeroingWeakMemory; type OpaqueMemory = import("ns:native/ios/Foundation").NSPointerFunctionsOptions.OpaqueMemory; type MallocMemory = import("ns:native/ios/Foundation").NSPointerFunctionsOptions.MallocMemory; type MachVirtualMemory = import("ns:native/ios/Foundation").NSPointerFunctionsOptions.MachVirtualMemory; type WeakMemory = import("ns:native/ios/Foundation").NSPointerFunctionsOptions.WeakMemory; type ObjectPersonality = import("ns:native/ios/Foundation").NSPointerFunctionsOptions.ObjectPersonality; type OpaquePersonality = import("ns:native/ios/Foundation").NSPointerFunctionsOptions.OpaquePersonality; type ObjectPointerPersonality = import("ns:native/ios/Foundation").NSPointerFunctionsOptions.ObjectPointerPersonality; type CStringPersonality = import("ns:native/ios/Foundation").NSPointerFunctionsOptions.CStringPersonality; type StructPersonality = import("ns:native/ios/Foundation").NSPointerFunctionsOptions.StructPersonality; type IntegerPersonality = import("ns:native/ios/Foundation").NSPointerFunctionsOptions.IntegerPersonality; type CopyIn = import("ns:native/ios/Foundation").NSPointerFunctionsOptions.CopyIn; }
declare var NSPointerToStructHashCallBacks: typeof import("ns:native/ios/Foundation").NSPointerToStructHashCallBacks;
declare var NSPort: typeof import("ns:native/ios/Foundation").NSPort;
type NSPort = import("ns:native/ios/Foundation").NSPort;
declare namespace NSPort { type Initializers = import("ns:native/ios/Foundation").NSPort.Initializers; }
declare var NSPortDelegate: typeof import("ns:native/ios/Foundation").NSPortDelegate;
type NSPortDelegate = import("ns:native/ios/Foundation").NSPortDelegate;
declare var NSPortDidBecomeInvalidNotification: typeof import("ns:native/ios/Foundation").NSPortDidBecomeInvalidNotification;
declare var NSPortReceiveException: typeof import("ns:native/ios/Foundation").NSPortReceiveException;
declare var NSPortSendException: typeof import("ns:native/ios/Foundation").NSPortSendException;
declare var NSPortTimeoutException: typeof import("ns:native/ios/Foundation").NSPortTimeoutException;
declare var NSPostingStyle: typeof import("ns:native/ios/Foundation").NSPostingStyle;
type NSPostingStyle = import("ns:native/ios/Foundation").NSPostingStyle;
declare namespace NSPostingStyle { type WhenIdle = import("ns:native/ios/Foundation").NSPostingStyle.WhenIdle; type ASAP = import("ns:native/ios/Foundation").NSPostingStyle.ASAP; type Now = import("ns:native/ios/Foundation").NSPostingStyle.Now; }
declare var NSPredicate: typeof import("ns:native/ios/Foundation").NSPredicate;
type NSPredicate = import("ns:native/ios/Foundation").NSPredicate;
declare namespace NSPredicate { type Initializers = import("ns:native/ios/Foundation").NSPredicate.Initializers; }
declare var NSPredicateOperatorType: typeof import("ns:native/ios/Foundation").NSPredicateOperatorType;
type NSPredicateOperatorType = import("ns:native/ios/Foundation").NSPredicateOperatorType;
declare namespace NSPredicateOperatorType { type LessThanPredicateOperatorType = import("ns:native/ios/Foundation").NSPredicateOperatorType.LessThanPredicateOperatorType; type LessThanOrEqualToPredicateOperatorType = import("ns:native/ios/Foundation").NSPredicateOperatorType.LessThanOrEqualToPredicateOperatorType; type GreaterThanPredicateOperatorType = import("ns:native/ios/Foundation").NSPredicateOperatorType.GreaterThanPredicateOperatorType; type GreaterThanOrEqualToPredicateOperatorType = import("ns:native/ios/Foundation").NSPredicateOperatorType.GreaterThanOrEqualToPredicateOperatorType; type EqualToPredicateOperatorType = import("ns:native/ios/Foundation").NSPredicateOperatorType.EqualToPredicateOperatorType; type NotEqualToPredicateOperatorType = import("ns:native/ios/Foundation").NSPredicateOperatorType.NotEqualToPredicateOperatorType; type MatchesPredicateOperatorType = import("ns:native/ios/Foundation").NSPredicateOperatorType.MatchesPredicateOperatorType; type LikePredicateOperatorType = import("ns:native/ios/Foundation").NSPredicateOperatorType.LikePredicateOperatorType; type BeginsWithPredicateOperatorType = import("ns:native/ios/Foundation").NSPredicateOperatorType.BeginsWithPredicateOperatorType; type EndsWithPredicateOperatorType = import("ns:native/ios/Foundation").NSPredicateOperatorType.EndsWithPredicateOperatorType; type InPredicateOperatorType = import("ns:native/ios/Foundation").NSPredicateOperatorType.InPredicateOperatorType; type CustomSelectorPredicateOperatorType = import("ns:native/ios/Foundation").NSPredicateOperatorType.CustomSelectorPredicateOperatorType; type ContainsPredicateOperatorType = import("ns:native/ios/Foundation").NSPredicateOperatorType.ContainsPredicateOperatorType; type BetweenPredicateOperatorType = import("ns:native/ios/Foundation").NSPredicateOperatorType.BetweenPredicateOperatorType; }
declare var NSPredicateValidating: typeof import("ns:native/ios/Foundation").NSPredicateValidating;
type NSPredicateValidating = import("ns:native/ios/Foundation").NSPredicateValidating;
declare var NSPresentationIntent: typeof import("ns:native/ios/Foundation").NSPresentationIntent;
type NSPresentationIntent = import("ns:native/ios/Foundation").NSPresentationIntent;
declare namespace NSPresentationIntent { type Initializers = import("ns:native/ios/Foundation").NSPresentationIntent.Initializers; }
declare var NSPresentationIntentAttributeName: typeof import("ns:native/ios/Foundation").NSPresentationIntentAttributeName;
declare var NSPresentationIntentKind: typeof import("ns:native/ios/Foundation").NSPresentationIntentKind;
type NSPresentationIntentKind = import("ns:native/ios/Foundation").NSPresentationIntentKind;
declare namespace NSPresentationIntentKind { type Paragraph = import("ns:native/ios/Foundation").NSPresentationIntentKind.Paragraph; type Header = import("ns:native/ios/Foundation").NSPresentationIntentKind.Header; type OrderedList = import("ns:native/ios/Foundation").NSPresentationIntentKind.OrderedList; type UnorderedList = import("ns:native/ios/Foundation").NSPresentationIntentKind.UnorderedList; type ListItem = import("ns:native/ios/Foundation").NSPresentationIntentKind.ListItem; type CodeBlock = import("ns:native/ios/Foundation").NSPresentationIntentKind.CodeBlock; type BlockQuote = import("ns:native/ios/Foundation").NSPresentationIntentKind.BlockQuote; type ThematicBreak = import("ns:native/ios/Foundation").NSPresentationIntentKind.ThematicBreak; type Table = import("ns:native/ios/Foundation").NSPresentationIntentKind.Table; type TableHeaderRow = import("ns:native/ios/Foundation").NSPresentationIntentKind.TableHeaderRow; type TableRow = import("ns:native/ios/Foundation").NSPresentationIntentKind.TableRow; type TableCell = import("ns:native/ios/Foundation").NSPresentationIntentKind.TableCell; }
declare var NSPresentationIntentTableColumnAlignment: typeof import("ns:native/ios/Foundation").NSPresentationIntentTableColumnAlignment;
type NSPresentationIntentTableColumnAlignment = import("ns:native/ios/Foundation").NSPresentationIntentTableColumnAlignment;
declare namespace NSPresentationIntentTableColumnAlignment { type Left = import("ns:native/ios/Foundation").NSPresentationIntentTableColumnAlignment.Left; type Center = import("ns:native/ios/Foundation").NSPresentationIntentTableColumnAlignment.Center; type Right = import("ns:native/ios/Foundation").NSPresentationIntentTableColumnAlignment.Right; }
declare var NSProcessInfo: typeof import("ns:native/ios/Foundation").NSProcessInfo;
type NSProcessInfo = import("ns:native/ios/Foundation").NSProcessInfo;
declare namespace NSProcessInfo { type Initializers = import("ns:native/ios/Foundation").NSProcessInfo.Initializers; }
declare var NSProcessInfoPowerStateDidChangeNotification: typeof import("ns:native/ios/Foundation").NSProcessInfoPowerStateDidChangeNotification;
declare var NSProcessInfoThermalState: typeof import("ns:native/ios/Foundation").NSProcessInfoThermalState;
type NSProcessInfoThermalState = import("ns:native/ios/Foundation").NSProcessInfoThermalState;
declare namespace NSProcessInfoThermalState { type Nominal = import("ns:native/ios/Foundation").NSProcessInfoThermalState.Nominal; type Fair = import("ns:native/ios/Foundation").NSProcessInfoThermalState.Fair; type Serious = import("ns:native/ios/Foundation").NSProcessInfoThermalState.Serious; type Critical = import("ns:native/ios/Foundation").NSProcessInfoThermalState.Critical; }
declare var NSProcessInfoThermalStateDidChangeNotification: typeof import("ns:native/ios/Foundation").NSProcessInfoThermalStateDidChangeNotification;
declare var NSProgress: typeof import("ns:native/ios/Foundation").NSProgress;
type NSProgress = import("ns:native/ios/Foundation").NSProgress;
declare namespace NSProgress { type Initializers = import("ns:native/ios/Foundation").NSProgress.Initializers; }
declare var NSProgressEstimatedTimeRemainingKey: typeof import("ns:native/ios/Foundation").NSProgressEstimatedTimeRemainingKey;
declare var NSProgressFileCompletedCountKey: typeof import("ns:native/ios/Foundation").NSProgressFileCompletedCountKey;
declare var NSProgressFileOperationKindCopying: typeof import("ns:native/ios/Foundation").NSProgressFileOperationKindCopying;
declare var NSProgressFileOperationKindDecompressingAfterDownloading: typeof import("ns:native/ios/Foundation").NSProgressFileOperationKindDecompressingAfterDownloading;
declare var NSProgressFileOperationKindDownloading: typeof import("ns:native/ios/Foundation").NSProgressFileOperationKindDownloading;
declare var NSProgressFileOperationKindDuplicating: typeof import("ns:native/ios/Foundation").NSProgressFileOperationKindDuplicating;
declare var NSProgressFileOperationKindKey: typeof import("ns:native/ios/Foundation").NSProgressFileOperationKindKey;
declare var NSProgressFileOperationKindReceiving: typeof import("ns:native/ios/Foundation").NSProgressFileOperationKindReceiving;
declare var NSProgressFileOperationKindUploading: typeof import("ns:native/ios/Foundation").NSProgressFileOperationKindUploading;
declare var NSProgressFileTotalCountKey: typeof import("ns:native/ios/Foundation").NSProgressFileTotalCountKey;
declare var NSProgressFileURLKey: typeof import("ns:native/ios/Foundation").NSProgressFileURLKey;
declare var NSProgressKindFile: typeof import("ns:native/ios/Foundation").NSProgressKindFile;
declare var NSProgressReporting: typeof import("ns:native/ios/Foundation").NSProgressReporting;
type NSProgressReporting = import("ns:native/ios/Foundation").NSProgressReporting;
declare var NSProgressThroughputKey: typeof import("ns:native/ios/Foundation").NSProgressThroughputKey;
declare var NSPropertyListErrorMaximum: typeof import("ns:native/ios/Foundation").NSPropertyListErrorMaximum;
declare var NSPropertyListErrorMinimum: typeof import("ns:native/ios/Foundation").NSPropertyListErrorMinimum;
declare var NSPropertyListFormat: typeof import("ns:native/ios/Foundation").NSPropertyListFormat;
type NSPropertyListFormat = import("ns:native/ios/Foundation").NSPropertyListFormat;
declare namespace NSPropertyListFormat { type OpenStepFormat = import("ns:native/ios/Foundation").NSPropertyListFormat.OpenStepFormat; type XMLFormat_v1_0 = import("ns:native/ios/Foundation").NSPropertyListFormat.XMLFormat_v1_0; type BinaryFormat_v1_0 = import("ns:native/ios/Foundation").NSPropertyListFormat.BinaryFormat_v1_0; }
declare var NSPropertyListMutabilityOptions: typeof import("ns:native/ios/Foundation").NSPropertyListMutabilityOptions;
type NSPropertyListMutabilityOptions = import("ns:native/ios/Foundation").NSPropertyListMutabilityOptions;
declare namespace NSPropertyListMutabilityOptions { type Immutable = import("ns:native/ios/Foundation").NSPropertyListMutabilityOptions.Immutable; type MutableContainers = import("ns:native/ios/Foundation").NSPropertyListMutabilityOptions.MutableContainers; type MutableContainersAndLeaves = import("ns:native/ios/Foundation").NSPropertyListMutabilityOptions.MutableContainersAndLeaves; }
declare var NSPropertyListReadCorruptError: typeof import("ns:native/ios/Foundation").NSPropertyListReadCorruptError;
declare var NSPropertyListReadStreamError: typeof import("ns:native/ios/Foundation").NSPropertyListReadStreamError;
declare var NSPropertyListReadUnknownVersionError: typeof import("ns:native/ios/Foundation").NSPropertyListReadUnknownVersionError;
declare var NSPropertyListSerialization: typeof import("ns:native/ios/Foundation").NSPropertyListSerialization;
type NSPropertyListSerialization = import("ns:native/ios/Foundation").NSPropertyListSerialization;
declare namespace NSPropertyListSerialization { type Initializers = import("ns:native/ios/Foundation").NSPropertyListSerialization.Initializers; }
declare var NSPropertyListWriteInvalidError: typeof import("ns:native/ios/Foundation").NSPropertyListWriteInvalidError;
declare var NSPropertyListWriteStreamError: typeof import("ns:native/ios/Foundation").NSPropertyListWriteStreamError;
declare var NSProprietaryStringEncoding: typeof import("ns:native/ios/Foundation").NSProprietaryStringEncoding;
declare function NSProtocolFromString(...args: Parameters<typeof import("ns:native/ios/Foundation").NSProtocolFromString>): ReturnType<typeof import("ns:native/ios/Foundation").NSProtocolFromString>;
declare var NSProxy: typeof import("ns:native/ios/Foundation").NSProxy;
type NSProxy = import("ns:native/ios/Foundation").NSProxy;
declare namespace NSProxy { type Initializers = import("ns:native/ios/Foundation").NSProxy.Initializers; }
declare var NSPurgeableData: typeof import("ns:native/ios/Foundation").NSPurgeableData;
type NSPurgeableData = import("ns:native/ios/Foundation").NSPurgeableData;
declare namespace NSPurgeableData { type Initializers = import("ns:native/ios/Foundation").NSPurgeableData.Initializers; }
declare var NSQualityOfService: typeof import("ns:native/ios/Foundation").NSQualityOfService;
type NSQualityOfService = import("ns:native/ios/Foundation").NSQualityOfService;
declare namespace NSQualityOfService { type UserInteractive = import("ns:native/ios/Foundation").NSQualityOfService.UserInteractive; type UserInitiated = import("ns:native/ios/Foundation").NSQualityOfService.UserInitiated; type Utility = import("ns:native/ios/Foundation").NSQualityOfService.Utility; type Background = import("ns:native/ios/Foundation").NSQualityOfService.Background; type Default = import("ns:native/ios/Foundation").NSQualityOfService.Default; }
declare var NSRange: typeof import("ns:native/ios/Foundation").NSRange;
type NSRange = import("ns:native/ios/Foundation").NSRange;
declare var NSRangeException: typeof import("ns:native/ios/Foundation").NSRangeException;
declare function NSRangeFromString(...args: Parameters<typeof import("ns:native/ios/Foundation").NSRangeFromString>): ReturnType<typeof import("ns:native/ios/Foundation").NSRangeFromString>;
declare function NSRealMemoryAvailable(...args: Parameters<typeof import("ns:native/ios/Foundation").NSRealMemoryAvailable>): ReturnType<typeof import("ns:native/ios/Foundation").NSRealMemoryAvailable>;
declare var NSRecoveryAttempterErrorKey: typeof import("ns:native/ios/Foundation").NSRecoveryAttempterErrorKey;
declare var NSRecursiveLock: typeof import("ns:native/ios/Foundation").NSRecursiveLock;
type NSRecursiveLock = import("ns:native/ios/Foundation").NSRecursiveLock;
declare namespace NSRecursiveLock { type Initializers = import("ns:native/ios/Foundation").NSRecursiveLock.Initializers; }
declare function NSRecycleZone(...args: Parameters<typeof import("ns:native/ios/Foundation").NSRecycleZone>): ReturnType<typeof import("ns:native/ios/Foundation").NSRecycleZone>;
declare var NSRegistrationDomain: typeof import("ns:native/ios/Foundation").NSRegistrationDomain;
declare var NSRegularExpression: typeof import("ns:native/ios/Foundation").NSRegularExpression;
type NSRegularExpression = import("ns:native/ios/Foundation").NSRegularExpression;
declare namespace NSRegularExpression { type Initializers = import("ns:native/ios/Foundation").NSRegularExpression.Initializers; }
declare var NSRegularExpressionOptions: typeof import("ns:native/ios/Foundation").NSRegularExpressionOptions;
type NSRegularExpressionOptions = import("ns:native/ios/Foundation").NSRegularExpressionOptions;
declare namespace NSRegularExpressionOptions { type CaseInsensitive = import("ns:native/ios/Foundation").NSRegularExpressionOptions.CaseInsensitive; type AllowCommentsAndWhitespace = import("ns:native/ios/Foundation").NSRegularExpressionOptions.AllowCommentsAndWhitespace; type IgnoreMetacharacters = import("ns:native/ios/Foundation").NSRegularExpressionOptions.IgnoreMetacharacters; type DotMatchesLineSeparators = import("ns:native/ios/Foundation").NSRegularExpressionOptions.DotMatchesLineSeparators; type AnchorsMatchLines = import("ns:native/ios/Foundation").NSRegularExpressionOptions.AnchorsMatchLines; type UseUnixLineSeparators = import("ns:native/ios/Foundation").NSRegularExpressionOptions.UseUnixLineSeparators; type UseUnicodeWordBoundaries = import("ns:native/ios/Foundation").NSRegularExpressionOptions.UseUnicodeWordBoundaries; }
declare var NSRelativeDateTimeFormatter: typeof import("ns:native/ios/Foundation").NSRelativeDateTimeFormatter;
type NSRelativeDateTimeFormatter = import("ns:native/ios/Foundation").NSRelativeDateTimeFormatter;
declare namespace NSRelativeDateTimeFormatter { type Initializers = import("ns:native/ios/Foundation").NSRelativeDateTimeFormatter.Initializers; }
declare var NSRelativeDateTimeFormatterStyle: typeof import("ns:native/ios/Foundation").NSRelativeDateTimeFormatterStyle;
type NSRelativeDateTimeFormatterStyle = import("ns:native/ios/Foundation").NSRelativeDateTimeFormatterStyle;
declare namespace NSRelativeDateTimeFormatterStyle { type Numeric = import("ns:native/ios/Foundation").NSRelativeDateTimeFormatterStyle.Numeric; type Named = import("ns:native/ios/Foundation").NSRelativeDateTimeFormatterStyle.Named; }
declare var NSRelativeDateTimeFormatterUnitsStyle: typeof import("ns:native/ios/Foundation").NSRelativeDateTimeFormatterUnitsStyle;
type NSRelativeDateTimeFormatterUnitsStyle = import("ns:native/ios/Foundation").NSRelativeDateTimeFormatterUnitsStyle;
declare namespace NSRelativeDateTimeFormatterUnitsStyle { type Full = import("ns:native/ios/Foundation").NSRelativeDateTimeFormatterUnitsStyle.Full; type SpellOut = import("ns:native/ios/Foundation").NSRelativeDateTimeFormatterUnitsStyle.SpellOut; type Short = import("ns:native/ios/Foundation").NSRelativeDateTimeFormatterUnitsStyle.Short; type Abbreviated = import("ns:native/ios/Foundation").NSRelativeDateTimeFormatterUnitsStyle.Abbreviated; }
declare var NSReplacementIndexAttributeName: typeof import("ns:native/ios/Foundation").NSReplacementIndexAttributeName;
declare var NSRepublicOfChinaCalendar: typeof import("ns:native/ios/Foundation").NSRepublicOfChinaCalendar;
declare function NSResetHashTable(...args: Parameters<typeof import("ns:native/ios/Foundation").NSResetHashTable>): ReturnType<typeof import("ns:native/ios/Foundation").NSResetHashTable>;
declare function NSResetMapTable(...args: Parameters<typeof import("ns:native/ios/Foundation").NSResetMapTable>): ReturnType<typeof import("ns:native/ios/Foundation").NSResetMapTable>;
declare function NSRoundDownToMultipleOfPageSize(...args: Parameters<typeof import("ns:native/ios/Foundation").NSRoundDownToMultipleOfPageSize>): ReturnType<typeof import("ns:native/ios/Foundation").NSRoundDownToMultipleOfPageSize>;
declare function NSRoundUpToMultipleOfPageSize(...args: Parameters<typeof import("ns:native/ios/Foundation").NSRoundUpToMultipleOfPageSize>): ReturnType<typeof import("ns:native/ios/Foundation").NSRoundUpToMultipleOfPageSize>;
declare var NSRoundingMode: typeof import("ns:native/ios/Foundation").NSRoundingMode;
type NSRoundingMode = import("ns:native/ios/Foundation").NSRoundingMode;
declare namespace NSRoundingMode { type Plain = import("ns:native/ios/Foundation").NSRoundingMode.Plain; type Down = import("ns:native/ios/Foundation").NSRoundingMode.Down; type Up = import("ns:native/ios/Foundation").NSRoundingMode.Up; type Bankers = import("ns:native/ios/Foundation").NSRoundingMode.Bankers; }
declare var NSRunLoop: typeof import("ns:native/ios/Foundation").NSRunLoop;
type NSRunLoop = import("ns:native/ios/Foundation").NSRunLoop;
declare namespace NSRunLoop { type Initializers = import("ns:native/ios/Foundation").NSRunLoop.Initializers; }
declare var NSRunLoopCommonModes: typeof import("ns:native/ios/Foundation").NSRunLoopCommonModes;
declare var NSScanner: typeof import("ns:native/ios/Foundation").NSScanner;
type NSScanner = import("ns:native/ios/Foundation").NSScanner;
declare namespace NSScanner { type Initializers = import("ns:native/ios/Foundation").NSScanner.Initializers; }
declare var NSSearchPathDirectory: typeof import("ns:native/ios/Foundation").NSSearchPathDirectory;
type NSSearchPathDirectory = import("ns:native/ios/Foundation").NSSearchPathDirectory;
declare namespace NSSearchPathDirectory { type ApplicationDirectory = import("ns:native/ios/Foundation").NSSearchPathDirectory.ApplicationDirectory; type DemoApplicationDirectory = import("ns:native/ios/Foundation").NSSearchPathDirectory.DemoApplicationDirectory; type DeveloperApplicationDirectory = import("ns:native/ios/Foundation").NSSearchPathDirectory.DeveloperApplicationDirectory; type AdminApplicationDirectory = import("ns:native/ios/Foundation").NSSearchPathDirectory.AdminApplicationDirectory; type LibraryDirectory = import("ns:native/ios/Foundation").NSSearchPathDirectory.LibraryDirectory; type DeveloperDirectory = import("ns:native/ios/Foundation").NSSearchPathDirectory.DeveloperDirectory; type UserDirectory = import("ns:native/ios/Foundation").NSSearchPathDirectory.UserDirectory; type DocumentationDirectory = import("ns:native/ios/Foundation").NSSearchPathDirectory.DocumentationDirectory; type DocumentDirectory = import("ns:native/ios/Foundation").NSSearchPathDirectory.DocumentDirectory; type CoreServiceDirectory = import("ns:native/ios/Foundation").NSSearchPathDirectory.CoreServiceDirectory; type AutosavedInformationDirectory = import("ns:native/ios/Foundation").NSSearchPathDirectory.AutosavedInformationDirectory; type DesktopDirectory = import("ns:native/ios/Foundation").NSSearchPathDirectory.DesktopDirectory; type CachesDirectory = import("ns:native/ios/Foundation").NSSearchPathDirectory.CachesDirectory; type ApplicationSupportDirectory = import("ns:native/ios/Foundation").NSSearchPathDirectory.ApplicationSupportDirectory; type DownloadsDirectory = import("ns:native/ios/Foundation").NSSearchPathDirectory.DownloadsDirectory; type InputMethodsDirectory = import("ns:native/ios/Foundation").NSSearchPathDirectory.InputMethodsDirectory; type MoviesDirectory = import("ns:native/ios/Foundation").NSSearchPathDirectory.MoviesDirectory; type MusicDirectory = import("ns:native/ios/Foundation").NSSearchPathDirectory.MusicDirectory; type PicturesDirectory = import("ns:native/ios/Foundation").NSSearchPathDirectory.PicturesDirectory; type PrinterDescriptionDirectory = import("ns:native/ios/Foundation").NSSearchPathDirectory.PrinterDescriptionDirectory; type SharedPublicDirectory = import("ns:native/ios/Foundation").NSSearchPathDirectory.SharedPublicDirectory; type PreferencePanesDirectory = import("ns:native/ios/Foundation").NSSearchPathDirectory.PreferencePanesDirectory; type ApplicationScriptsDirectory = import("ns:native/ios/Foundation").NSSearchPathDirectory.ApplicationScriptsDirectory; type ItemReplacementDirectory = import("ns:native/ios/Foundation").NSSearchPathDirectory.ItemReplacementDirectory; type AllApplicationsDirectory = import("ns:native/ios/Foundation").NSSearchPathDirectory.AllApplicationsDirectory; type AllLibrariesDirectory = import("ns:native/ios/Foundation").NSSearchPathDirectory.AllLibrariesDirectory; type TrashDirectory = import("ns:native/ios/Foundation").NSSearchPathDirectory.TrashDirectory; }
declare var NSSearchPathDomainMask: typeof import("ns:native/ios/Foundation").NSSearchPathDomainMask;
type NSSearchPathDomainMask = import("ns:native/ios/Foundation").NSSearchPathDomainMask;
declare namespace NSSearchPathDomainMask { type UserDomainMask = import("ns:native/ios/Foundation").NSSearchPathDomainMask.UserDomainMask; type LocalDomainMask = import("ns:native/ios/Foundation").NSSearchPathDomainMask.LocalDomainMask; type NetworkDomainMask = import("ns:native/ios/Foundation").NSSearchPathDomainMask.NetworkDomainMask; type SystemDomainMask = import("ns:native/ios/Foundation").NSSearchPathDomainMask.SystemDomainMask; type AllDomainsMask = import("ns:native/ios/Foundation").NSSearchPathDomainMask.AllDomainsMask; }
declare function NSSearchPathForDirectoriesInDomains(...args: Parameters<typeof import("ns:native/ios/Foundation").NSSearchPathForDirectoriesInDomains>): ReturnType<typeof import("ns:native/ios/Foundation").NSSearchPathForDirectoriesInDomains>;
declare var NSSecureCoding: typeof import("ns:native/ios/Foundation").NSSecureCoding;
type NSSecureCoding = import("ns:native/ios/Foundation").NSSecureCoding;
declare var NSSecureUnarchiveFromDataTransformer: typeof import("ns:native/ios/Foundation").NSSecureUnarchiveFromDataTransformer;
type NSSecureUnarchiveFromDataTransformer = import("ns:native/ios/Foundation").NSSecureUnarchiveFromDataTransformer;
declare namespace NSSecureUnarchiveFromDataTransformer { type Initializers = import("ns:native/ios/Foundation").NSSecureUnarchiveFromDataTransformer.Initializers; }
declare var NSSecureUnarchiveFromDataTransformerName: typeof import("ns:native/ios/Foundation").NSSecureUnarchiveFromDataTransformerName;
declare function NSSelectorFromString(...args: Parameters<typeof import("ns:native/ios/Foundation").NSSelectorFromString>): ReturnType<typeof import("ns:native/ios/Foundation").NSSelectorFromString>;
declare var NSSet: typeof import("ns:native/ios/Foundation").NSSet;
type NSSet<ObjectType = any> = import("ns:native/ios/Foundation").NSSet<ObjectType>;
declare namespace NSSet { type Initializers<ObjectType = any> = import("ns:native/ios/Foundation").NSSet.Initializers<ObjectType>; }
declare function NSSetUncaughtExceptionHandler(...args: Parameters<typeof import("ns:native/ios/Foundation").NSSetUncaughtExceptionHandler>): ReturnType<typeof import("ns:native/ios/Foundation").NSSetUncaughtExceptionHandler>;
declare function NSSetZoneName(...args: Parameters<typeof import("ns:native/ios/Foundation").NSSetZoneName>): ReturnType<typeof import("ns:native/ios/Foundation").NSSetZoneName>;
declare var NSShiftJISStringEncoding: typeof import("ns:native/ios/Foundation").NSShiftJISStringEncoding;
declare function NSShouldRetainWithZone(...args: Parameters<typeof import("ns:native/ios/Foundation").NSShouldRetainWithZone>): ReturnType<typeof import("ns:native/ios/Foundation").NSShouldRetainWithZone>;
declare var NSSimpleCString: typeof import("ns:native/ios/Foundation").NSSimpleCString;
type NSSimpleCString = import("ns:native/ios/Foundation").NSSimpleCString;
declare namespace NSSimpleCString { type Initializers = import("ns:native/ios/Foundation").NSSimpleCString.Initializers; }
declare var NSSocketPort: typeof import("ns:native/ios/Foundation").NSSocketPort;
type NSSocketPort = import("ns:native/ios/Foundation").NSSocketPort;
declare namespace NSSocketPort { type Initializers = import("ns:native/ios/Foundation").NSSocketPort.Initializers; }
declare var NSSolarisOperatingSystem: typeof import("ns:native/ios/Foundation").NSSolarisOperatingSystem;
declare var NSSortDescriptor: typeof import("ns:native/ios/Foundation").NSSortDescriptor;
type NSSortDescriptor = import("ns:native/ios/Foundation").NSSortDescriptor;
declare namespace NSSortDescriptor { type Initializers = import("ns:native/ios/Foundation").NSSortDescriptor.Initializers; }
declare var NSSortOptions: typeof import("ns:native/ios/Foundation").NSSortOptions;
type NSSortOptions = import("ns:native/ios/Foundation").NSSortOptions;
declare namespace NSSortOptions { type Concurrent = import("ns:native/ios/Foundation").NSSortOptions.Concurrent; type Stable = import("ns:native/ios/Foundation").NSSortOptions.Stable; }
declare var NSStream: typeof import("ns:native/ios/Foundation").NSStream;
type NSStream = import("ns:native/ios/Foundation").NSStream;
declare namespace NSStream { type Initializers = import("ns:native/ios/Foundation").NSStream.Initializers; }
declare var NSStreamDataWrittenToMemoryStreamKey: typeof import("ns:native/ios/Foundation").NSStreamDataWrittenToMemoryStreamKey;
declare var NSStreamDelegate: typeof import("ns:native/ios/Foundation").NSStreamDelegate;
type NSStreamDelegate = import("ns:native/ios/Foundation").NSStreamDelegate;
declare var NSStreamEvent: typeof import("ns:native/ios/Foundation").NSStreamEvent;
type NSStreamEvent = import("ns:native/ios/Foundation").NSStreamEvent;
declare namespace NSStreamEvent { type None = import("ns:native/ios/Foundation").NSStreamEvent.None; type OpenCompleted = import("ns:native/ios/Foundation").NSStreamEvent.OpenCompleted; type HasBytesAvailable = import("ns:native/ios/Foundation").NSStreamEvent.HasBytesAvailable; type HasSpaceAvailable = import("ns:native/ios/Foundation").NSStreamEvent.HasSpaceAvailable; type ErrorOccurred = import("ns:native/ios/Foundation").NSStreamEvent.ErrorOccurred; type EndEncountered = import("ns:native/ios/Foundation").NSStreamEvent.EndEncountered; }
declare var NSStreamFileCurrentOffsetKey: typeof import("ns:native/ios/Foundation").NSStreamFileCurrentOffsetKey;
declare var NSStreamNetworkServiceType: typeof import("ns:native/ios/Foundation").NSStreamNetworkServiceType;
declare var NSStreamNetworkServiceTypeBackground: typeof import("ns:native/ios/Foundation").NSStreamNetworkServiceTypeBackground;
declare var NSStreamNetworkServiceTypeCallSignaling: typeof import("ns:native/ios/Foundation").NSStreamNetworkServiceTypeCallSignaling;
declare var NSStreamNetworkServiceTypeVideo: typeof import("ns:native/ios/Foundation").NSStreamNetworkServiceTypeVideo;
declare var NSStreamNetworkServiceTypeVoIP: typeof import("ns:native/ios/Foundation").NSStreamNetworkServiceTypeVoIP;
declare var NSStreamNetworkServiceTypeVoice: typeof import("ns:native/ios/Foundation").NSStreamNetworkServiceTypeVoice;
declare var NSStreamSOCKSErrorDomain: typeof import("ns:native/ios/Foundation").NSStreamSOCKSErrorDomain;
declare var NSStreamSOCKSProxyConfigurationKey: typeof import("ns:native/ios/Foundation").NSStreamSOCKSProxyConfigurationKey;
declare var NSStreamSOCKSProxyHostKey: typeof import("ns:native/ios/Foundation").NSStreamSOCKSProxyHostKey;
declare var NSStreamSOCKSProxyPasswordKey: typeof import("ns:native/ios/Foundation").NSStreamSOCKSProxyPasswordKey;
declare var NSStreamSOCKSProxyPortKey: typeof import("ns:native/ios/Foundation").NSStreamSOCKSProxyPortKey;
declare var NSStreamSOCKSProxyUserKey: typeof import("ns:native/ios/Foundation").NSStreamSOCKSProxyUserKey;
declare var NSStreamSOCKSProxyVersion4: typeof import("ns:native/ios/Foundation").NSStreamSOCKSProxyVersion4;
declare var NSStreamSOCKSProxyVersion5: typeof import("ns:native/ios/Foundation").NSStreamSOCKSProxyVersion5;
declare var NSStreamSOCKSProxyVersionKey: typeof import("ns:native/ios/Foundation").NSStreamSOCKSProxyVersionKey;
declare var NSStreamSocketSSLErrorDomain: typeof import("ns:native/ios/Foundation").NSStreamSocketSSLErrorDomain;
declare var NSStreamSocketSecurityLevelKey: typeof import("ns:native/ios/Foundation").NSStreamSocketSecurityLevelKey;
declare var NSStreamSocketSecurityLevelNegotiatedSSL: typeof import("ns:native/ios/Foundation").NSStreamSocketSecurityLevelNegotiatedSSL;
declare var NSStreamSocketSecurityLevelNone: typeof import("ns:native/ios/Foundation").NSStreamSocketSecurityLevelNone;
declare var NSStreamSocketSecurityLevelSSLv2: typeof import("ns:native/ios/Foundation").NSStreamSocketSecurityLevelSSLv2;
declare var NSStreamSocketSecurityLevelSSLv3: typeof import("ns:native/ios/Foundation").NSStreamSocketSecurityLevelSSLv3;
declare var NSStreamSocketSecurityLevelTLSv1: typeof import("ns:native/ios/Foundation").NSStreamSocketSecurityLevelTLSv1;
declare var NSStreamStatus: typeof import("ns:native/ios/Foundation").NSStreamStatus;
type NSStreamStatus = import("ns:native/ios/Foundation").NSStreamStatus;
declare namespace NSStreamStatus { type NotOpen = import("ns:native/ios/Foundation").NSStreamStatus.NotOpen; type Opening = import("ns:native/ios/Foundation").NSStreamStatus.Opening; type Open = import("ns:native/ios/Foundation").NSStreamStatus.Open; type Reading = import("ns:native/ios/Foundation").NSStreamStatus.Reading; type Writing = import("ns:native/ios/Foundation").NSStreamStatus.Writing; type AtEnd = import("ns:native/ios/Foundation").NSStreamStatus.AtEnd; type Closed = import("ns:native/ios/Foundation").NSStreamStatus.Closed; type Error = import("ns:native/ios/Foundation").NSStreamStatus.Error; }
declare var NSString: typeof import("ns:native/ios/Foundation").NSString;
type NSString = import("ns:native/ios/Foundation").NSString;
declare namespace NSString { type Initializers = import("ns:native/ios/Foundation").NSString.Initializers; }
declare var NSStringCompareOptions: typeof import("ns:native/ios/Foundation").NSStringCompareOptions;
type NSStringCompareOptions = import("ns:native/ios/Foundation").NSStringCompareOptions;
declare namespace NSStringCompareOptions { type CaseInsensitiveSearch = import("ns:native/ios/Foundation").NSStringCompareOptions.CaseInsensitiveSearch; type LiteralSearch = import("ns:native/ios/Foundation").NSStringCompareOptions.LiteralSearch; type BackwardsSearch = import("ns:native/ios/Foundation").NSStringCompareOptions.BackwardsSearch; type AnchoredSearch = import("ns:native/ios/Foundation").NSStringCompareOptions.AnchoredSearch; type NumericSearch = import("ns:native/ios/Foundation").NSStringCompareOptions.NumericSearch; type DiacriticInsensitiveSearch = import("ns:native/ios/Foundation").NSStringCompareOptions.DiacriticInsensitiveSearch; type WidthInsensitiveSearch = import("ns:native/ios/Foundation").NSStringCompareOptions.WidthInsensitiveSearch; type ForcedOrderingSearch = import("ns:native/ios/Foundation").NSStringCompareOptions.ForcedOrderingSearch; type RegularExpressionSearch = import("ns:native/ios/Foundation").NSStringCompareOptions.RegularExpressionSearch; }
declare var NSStringEncodingConversionOptions: typeof import("ns:native/ios/Foundation").NSStringEncodingConversionOptions;
type NSStringEncodingConversionOptions = import("ns:native/ios/Foundation").NSStringEncodingConversionOptions;
declare namespace NSStringEncodingConversionOptions { type AllowLossy = import("ns:native/ios/Foundation").NSStringEncodingConversionOptions.AllowLossy; type ExternalRepresentation = import("ns:native/ios/Foundation").NSStringEncodingConversionOptions.ExternalRepresentation; }
declare var NSStringEncodingDetectionAllowLossyKey: typeof import("ns:native/ios/Foundation").NSStringEncodingDetectionAllowLossyKey;
declare var NSStringEncodingDetectionDisallowedEncodingsKey: typeof import("ns:native/ios/Foundation").NSStringEncodingDetectionDisallowedEncodingsKey;
declare var NSStringEncodingDetectionFromWindowsKey: typeof import("ns:native/ios/Foundation").NSStringEncodingDetectionFromWindowsKey;
declare var NSStringEncodingDetectionLikelyLanguageKey: typeof import("ns:native/ios/Foundation").NSStringEncodingDetectionLikelyLanguageKey;
declare var NSStringEncodingDetectionLossySubstitutionKey: typeof import("ns:native/ios/Foundation").NSStringEncodingDetectionLossySubstitutionKey;
declare var NSStringEncodingDetectionSuggestedEncodingsKey: typeof import("ns:native/ios/Foundation").NSStringEncodingDetectionSuggestedEncodingsKey;
declare var NSStringEncodingDetectionUseOnlySuggestedEncodingsKey: typeof import("ns:native/ios/Foundation").NSStringEncodingDetectionUseOnlySuggestedEncodingsKey;
declare var NSStringEncodingErrorKey: typeof import("ns:native/ios/Foundation").NSStringEncodingErrorKey;
declare var NSStringEnumerationOptions: typeof import("ns:native/ios/Foundation").NSStringEnumerationOptions;
type NSStringEnumerationOptions = import("ns:native/ios/Foundation").NSStringEnumerationOptions;
declare namespace NSStringEnumerationOptions { type ByLines = import("ns:native/ios/Foundation").NSStringEnumerationOptions.ByLines; type ByParagraphs = import("ns:native/ios/Foundation").NSStringEnumerationOptions.ByParagraphs; type ByComposedCharacterSequences = import("ns:native/ios/Foundation").NSStringEnumerationOptions.ByComposedCharacterSequences; type ByWords = import("ns:native/ios/Foundation").NSStringEnumerationOptions.ByWords; type BySentences = import("ns:native/ios/Foundation").NSStringEnumerationOptions.BySentences; type ByCaretPositions = import("ns:native/ios/Foundation").NSStringEnumerationOptions.ByCaretPositions; type ByDeletionClusters = import("ns:native/ios/Foundation").NSStringEnumerationOptions.ByDeletionClusters; type Reverse = import("ns:native/ios/Foundation").NSStringEnumerationOptions.Reverse; type SubstringNotRequired = import("ns:native/ios/Foundation").NSStringEnumerationOptions.SubstringNotRequired; type Localized = import("ns:native/ios/Foundation").NSStringEnumerationOptions.Localized; }
declare function NSStringFromClass(...args: Parameters<typeof import("ns:native/ios/Foundation").NSStringFromClass>): ReturnType<typeof import("ns:native/ios/Foundation").NSStringFromClass>;
declare function NSStringFromHashTable(...args: Parameters<typeof import("ns:native/ios/Foundation").NSStringFromHashTable>): ReturnType<typeof import("ns:native/ios/Foundation").NSStringFromHashTable>;
declare function NSStringFromMapTable(...args: Parameters<typeof import("ns:native/ios/Foundation").NSStringFromMapTable>): ReturnType<typeof import("ns:native/ios/Foundation").NSStringFromMapTable>;
declare function NSStringFromProtocol(...args: Parameters<typeof import("ns:native/ios/Foundation").NSStringFromProtocol>): ReturnType<typeof import("ns:native/ios/Foundation").NSStringFromProtocol>;
declare function NSStringFromRange(...args: Parameters<typeof import("ns:native/ios/Foundation").NSStringFromRange>): ReturnType<typeof import("ns:native/ios/Foundation").NSStringFromRange>;
declare function NSStringFromSelector(...args: Parameters<typeof import("ns:native/ios/Foundation").NSStringFromSelector>): ReturnType<typeof import("ns:native/ios/Foundation").NSStringFromSelector>;
declare var NSStringTransformFullwidthToHalfwidth: typeof import("ns:native/ios/Foundation").NSStringTransformFullwidthToHalfwidth;
declare var NSStringTransformHiraganaToKatakana: typeof import("ns:native/ios/Foundation").NSStringTransformHiraganaToKatakana;
declare var NSStringTransformLatinToArabic: typeof import("ns:native/ios/Foundation").NSStringTransformLatinToArabic;
declare var NSStringTransformLatinToCyrillic: typeof import("ns:native/ios/Foundation").NSStringTransformLatinToCyrillic;
declare var NSStringTransformLatinToGreek: typeof import("ns:native/ios/Foundation").NSStringTransformLatinToGreek;
declare var NSStringTransformLatinToHangul: typeof import("ns:native/ios/Foundation").NSStringTransformLatinToHangul;
declare var NSStringTransformLatinToHebrew: typeof import("ns:native/ios/Foundation").NSStringTransformLatinToHebrew;
declare var NSStringTransformLatinToHiragana: typeof import("ns:native/ios/Foundation").NSStringTransformLatinToHiragana;
declare var NSStringTransformLatinToKatakana: typeof import("ns:native/ios/Foundation").NSStringTransformLatinToKatakana;
declare var NSStringTransformLatinToThai: typeof import("ns:native/ios/Foundation").NSStringTransformLatinToThai;
declare var NSStringTransformMandarinToLatin: typeof import("ns:native/ios/Foundation").NSStringTransformMandarinToLatin;
declare var NSStringTransformStripCombiningMarks: typeof import("ns:native/ios/Foundation").NSStringTransformStripCombiningMarks;
declare var NSStringTransformStripDiacritics: typeof import("ns:native/ios/Foundation").NSStringTransformStripDiacritics;
declare var NSStringTransformToLatin: typeof import("ns:native/ios/Foundation").NSStringTransformToLatin;
declare var NSStringTransformToUnicodeName: typeof import("ns:native/ios/Foundation").NSStringTransformToUnicodeName;
declare var NSStringTransformToXMLHex: typeof import("ns:native/ios/Foundation").NSStringTransformToXMLHex;
declare var NSSumKeyValueOperator: typeof import("ns:native/ios/Foundation").NSSumKeyValueOperator;
declare var NSSunOSOperatingSystem: typeof import("ns:native/ios/Foundation").NSSunOSOperatingSystem;
declare var NSSwappedDouble: typeof import("ns:native/ios/Foundation").NSSwappedDouble;
type NSSwappedDouble = import("ns:native/ios/Foundation").NSSwappedDouble;
declare var NSSwappedFloat: typeof import("ns:native/ios/Foundation").NSSwappedFloat;
type NSSwappedFloat = import("ns:native/ios/Foundation").NSSwappedFloat;
declare var NSSymbolStringEncoding: typeof import("ns:native/ios/Foundation").NSSymbolStringEncoding;
declare var NSSystemClockDidChangeNotification: typeof import("ns:native/ios/Foundation").NSSystemClockDidChangeNotification;
declare var NSSystemTimeZoneDidChangeNotification: typeof import("ns:native/ios/Foundation").NSSystemTimeZoneDidChangeNotification;
declare function NSTemporaryDirectory(...args: Parameters<typeof import("ns:native/ios/Foundation").NSTemporaryDirectory>): ReturnType<typeof import("ns:native/ios/Foundation").NSTemporaryDirectory>;
declare var NSTermOfAddress: typeof import("ns:native/ios/Foundation").NSTermOfAddress;
type NSTermOfAddress = import("ns:native/ios/Foundation").NSTermOfAddress;
declare namespace NSTermOfAddress { type Initializers = import("ns:native/ios/Foundation").NSTermOfAddress.Initializers; }
declare var NSTextCheckingAirlineKey: typeof import("ns:native/ios/Foundation").NSTextCheckingAirlineKey;
declare var NSTextCheckingAllCustomTypes: typeof import("ns:native/ios/Foundation").NSTextCheckingAllCustomTypes;
declare var NSTextCheckingAllSystemTypes: typeof import("ns:native/ios/Foundation").NSTextCheckingAllSystemTypes;
declare var NSTextCheckingAllTypes: typeof import("ns:native/ios/Foundation").NSTextCheckingAllTypes;
declare var NSTextCheckingCityKey: typeof import("ns:native/ios/Foundation").NSTextCheckingCityKey;
declare var NSTextCheckingCountryKey: typeof import("ns:native/ios/Foundation").NSTextCheckingCountryKey;
declare var NSTextCheckingFlightKey: typeof import("ns:native/ios/Foundation").NSTextCheckingFlightKey;
declare var NSTextCheckingJobTitleKey: typeof import("ns:native/ios/Foundation").NSTextCheckingJobTitleKey;
declare var NSTextCheckingNameKey: typeof import("ns:native/ios/Foundation").NSTextCheckingNameKey;
declare var NSTextCheckingOrganizationKey: typeof import("ns:native/ios/Foundation").NSTextCheckingOrganizationKey;
declare var NSTextCheckingPhoneKey: typeof import("ns:native/ios/Foundation").NSTextCheckingPhoneKey;
declare var NSTextCheckingResult: typeof import("ns:native/ios/Foundation").NSTextCheckingResult;
type NSTextCheckingResult = import("ns:native/ios/Foundation").NSTextCheckingResult;
declare namespace NSTextCheckingResult { type Initializers = import("ns:native/ios/Foundation").NSTextCheckingResult.Initializers; }
declare var NSTextCheckingStateKey: typeof import("ns:native/ios/Foundation").NSTextCheckingStateKey;
declare var NSTextCheckingStreetKey: typeof import("ns:native/ios/Foundation").NSTextCheckingStreetKey;
declare var NSTextCheckingType: typeof import("ns:native/ios/Foundation").NSTextCheckingType;
type NSTextCheckingType = import("ns:native/ios/Foundation").NSTextCheckingType;
declare namespace NSTextCheckingType { type Orthography = import("ns:native/ios/Foundation").NSTextCheckingType.Orthography; type Spelling = import("ns:native/ios/Foundation").NSTextCheckingType.Spelling; type Grammar = import("ns:native/ios/Foundation").NSTextCheckingType.Grammar; type Date = import("ns:native/ios/Foundation").NSTextCheckingType.Date; type Address = import("ns:native/ios/Foundation").NSTextCheckingType.Address; type Link = import("ns:native/ios/Foundation").NSTextCheckingType.Link; type Quote = import("ns:native/ios/Foundation").NSTextCheckingType.Quote; type Dash = import("ns:native/ios/Foundation").NSTextCheckingType.Dash; type Replacement = import("ns:native/ios/Foundation").NSTextCheckingType.Replacement; type Correction = import("ns:native/ios/Foundation").NSTextCheckingType.Correction; type RegularExpression = import("ns:native/ios/Foundation").NSTextCheckingType.RegularExpression; type PhoneNumber = import("ns:native/ios/Foundation").NSTextCheckingType.PhoneNumber; type TransitInformation = import("ns:native/ios/Foundation").NSTextCheckingType.TransitInformation; }
declare var NSTextCheckingZIPKey: typeof import("ns:native/ios/Foundation").NSTextCheckingZIPKey;
declare var NSThread: typeof import("ns:native/ios/Foundation").NSThread;
type NSThread = import("ns:native/ios/Foundation").NSThread;
declare namespace NSThread { type Initializers = import("ns:native/ios/Foundation").NSThread.Initializers; }
declare var NSThreadWillExitNotification: typeof import("ns:native/ios/Foundation").NSThreadWillExitNotification;
declare var NSThumbnail1024x1024SizeKey: typeof import("ns:native/ios/Foundation").NSThumbnail1024x1024SizeKey;
declare var NSTimeZone: typeof import("ns:native/ios/Foundation").NSTimeZone;
type NSTimeZone = import("ns:native/ios/Foundation").NSTimeZone;
declare namespace NSTimeZone { type Initializers = import("ns:native/ios/Foundation").NSTimeZone.Initializers; }
declare var NSTimeZoneNameStyle: typeof import("ns:native/ios/Foundation").NSTimeZoneNameStyle;
type NSTimeZoneNameStyle = import("ns:native/ios/Foundation").NSTimeZoneNameStyle;
declare namespace NSTimeZoneNameStyle { type Standard = import("ns:native/ios/Foundation").NSTimeZoneNameStyle.Standard; type ShortStandard = import("ns:native/ios/Foundation").NSTimeZoneNameStyle.ShortStandard; type DaylightSaving = import("ns:native/ios/Foundation").NSTimeZoneNameStyle.DaylightSaving; type ShortDaylightSaving = import("ns:native/ios/Foundation").NSTimeZoneNameStyle.ShortDaylightSaving; type Generic = import("ns:native/ios/Foundation").NSTimeZoneNameStyle.Generic; type ShortGeneric = import("ns:native/ios/Foundation").NSTimeZoneNameStyle.ShortGeneric; }
declare var NSTimer: typeof import("ns:native/ios/Foundation").NSTimer;
type NSTimer = import("ns:native/ios/Foundation").NSTimer;
declare namespace NSTimer { type Initializers = import("ns:native/ios/Foundation").NSTimer.Initializers; }
declare var NSURL: typeof import("ns:native/ios/Foundation").NSURL;
type NSURL = import("ns:native/ios/Foundation").NSURL;
declare namespace NSURL { type Initializers = import("ns:native/ios/Foundation").NSURL.Initializers; }
declare var NSURLAddedToDirectoryDateKey: typeof import("ns:native/ios/Foundation").NSURLAddedToDirectoryDateKey;
declare var NSURLAttributeModificationDateKey: typeof import("ns:native/ios/Foundation").NSURLAttributeModificationDateKey;
declare var NSURLAuthenticationChallenge: typeof import("ns:native/ios/Foundation").NSURLAuthenticationChallenge;
type NSURLAuthenticationChallenge = import("ns:native/ios/Foundation").NSURLAuthenticationChallenge;
declare namespace NSURLAuthenticationChallenge { type Initializers = import("ns:native/ios/Foundation").NSURLAuthenticationChallenge.Initializers; }
declare var NSURLAuthenticationChallengeSender: typeof import("ns:native/ios/Foundation").NSURLAuthenticationChallengeSender;
type NSURLAuthenticationChallengeSender = import("ns:native/ios/Foundation").NSURLAuthenticationChallengeSender;
declare var NSURLAuthenticationMethodClientCertificate: typeof import("ns:native/ios/Foundation").NSURLAuthenticationMethodClientCertificate;
declare var NSURLAuthenticationMethodDefault: typeof import("ns:native/ios/Foundation").NSURLAuthenticationMethodDefault;
declare var NSURLAuthenticationMethodHTMLForm: typeof import("ns:native/ios/Foundation").NSURLAuthenticationMethodHTMLForm;
declare var NSURLAuthenticationMethodHTTPBasic: typeof import("ns:native/ios/Foundation").NSURLAuthenticationMethodHTTPBasic;
declare var NSURLAuthenticationMethodHTTPDigest: typeof import("ns:native/ios/Foundation").NSURLAuthenticationMethodHTTPDigest;
declare var NSURLAuthenticationMethodNTLM: typeof import("ns:native/ios/Foundation").NSURLAuthenticationMethodNTLM;
declare var NSURLAuthenticationMethodNegotiate: typeof import("ns:native/ios/Foundation").NSURLAuthenticationMethodNegotiate;
declare var NSURLAuthenticationMethodServerTrust: typeof import("ns:native/ios/Foundation").NSURLAuthenticationMethodServerTrust;
declare var NSURLBookmarkCreationOptions: typeof import("ns:native/ios/Foundation").NSURLBookmarkCreationOptions;
type NSURLBookmarkCreationOptions = import("ns:native/ios/Foundation").NSURLBookmarkCreationOptions;
declare namespace NSURLBookmarkCreationOptions { type PreferFileIDResolution = import("ns:native/ios/Foundation").NSURLBookmarkCreationOptions.PreferFileIDResolution; type MinimalBookmark = import("ns:native/ios/Foundation").NSURLBookmarkCreationOptions.MinimalBookmark; type SuitableForBookmarkFile = import("ns:native/ios/Foundation").NSURLBookmarkCreationOptions.SuitableForBookmarkFile; type WithSecurityScope = import("ns:native/ios/Foundation").NSURLBookmarkCreationOptions.WithSecurityScope; type SecurityScopeAllowOnlyReadAccess = import("ns:native/ios/Foundation").NSURLBookmarkCreationOptions.SecurityScopeAllowOnlyReadAccess; type WithoutImplicitSecurityScope = import("ns:native/ios/Foundation").NSURLBookmarkCreationOptions.WithoutImplicitSecurityScope; }
declare var NSURLBookmarkResolutionOptions: typeof import("ns:native/ios/Foundation").NSURLBookmarkResolutionOptions;
type NSURLBookmarkResolutionOptions = import("ns:native/ios/Foundation").NSURLBookmarkResolutionOptions;
declare namespace NSURLBookmarkResolutionOptions { type WithoutUI = import("ns:native/ios/Foundation").NSURLBookmarkResolutionOptions.WithoutUI; type WithoutMounting = import("ns:native/ios/Foundation").NSURLBookmarkResolutionOptions.WithoutMounting; type WithSecurityScope = import("ns:native/ios/Foundation").NSURLBookmarkResolutionOptions.WithSecurityScope; type WithoutImplicitStartAccessing = import("ns:native/ios/Foundation").NSURLBookmarkResolutionOptions.WithoutImplicitStartAccessing; }
declare var NSURLCache: typeof import("ns:native/ios/Foundation").NSURLCache;
type NSURLCache = import("ns:native/ios/Foundation").NSURLCache;
declare namespace NSURLCache { type Initializers = import("ns:native/ios/Foundation").NSURLCache.Initializers; }
declare var NSURLCacheStoragePolicy: typeof import("ns:native/ios/Foundation").NSURLCacheStoragePolicy;
type NSURLCacheStoragePolicy = import("ns:native/ios/Foundation").NSURLCacheStoragePolicy;
declare namespace NSURLCacheStoragePolicy { type Allowed = import("ns:native/ios/Foundation").NSURLCacheStoragePolicy.Allowed; type AllowedInMemoryOnly = import("ns:native/ios/Foundation").NSURLCacheStoragePolicy.AllowedInMemoryOnly; type NotAllowed = import("ns:native/ios/Foundation").NSURLCacheStoragePolicy.NotAllowed; }
declare var NSURLCanonicalPathKey: typeof import("ns:native/ios/Foundation").NSURLCanonicalPathKey;
declare var NSURLComponents: typeof import("ns:native/ios/Foundation").NSURLComponents;
type NSURLComponents = import("ns:native/ios/Foundation").NSURLComponents;
declare namespace NSURLComponents { type Initializers = import("ns:native/ios/Foundation").NSURLComponents.Initializers; }
declare var NSURLConnection: typeof import("ns:native/ios/Foundation").NSURLConnection;
type NSURLConnection = import("ns:native/ios/Foundation").NSURLConnection;
declare namespace NSURLConnection { type Initializers = import("ns:native/ios/Foundation").NSURLConnection.Initializers; }
declare var NSURLConnectionDataDelegate: typeof import("ns:native/ios/Foundation").NSURLConnectionDataDelegate;
type NSURLConnectionDataDelegate = import("ns:native/ios/Foundation").NSURLConnectionDataDelegate;
declare var NSURLConnectionDelegate: typeof import("ns:native/ios/Foundation").NSURLConnectionDelegate;
type NSURLConnectionDelegate = import("ns:native/ios/Foundation").NSURLConnectionDelegate;
declare var NSURLConnectionDownloadDelegate: typeof import("ns:native/ios/Foundation").NSURLConnectionDownloadDelegate;
type NSURLConnectionDownloadDelegate = import("ns:native/ios/Foundation").NSURLConnectionDownloadDelegate;
declare var NSURLContentAccessDateKey: typeof import("ns:native/ios/Foundation").NSURLContentAccessDateKey;
declare var NSURLContentModificationDateKey: typeof import("ns:native/ios/Foundation").NSURLContentModificationDateKey;
declare var NSURLContentTypeKey: typeof import("ns:native/ios/Foundation").NSURLContentTypeKey;
declare var NSURLCreationDateKey: typeof import("ns:native/ios/Foundation").NSURLCreationDateKey;
declare var NSURLCredential: typeof import("ns:native/ios/Foundation").NSURLCredential;
type NSURLCredential = import("ns:native/ios/Foundation").NSURLCredential;
declare namespace NSURLCredential { type Initializers = import("ns:native/ios/Foundation").NSURLCredential.Initializers; }
declare var NSURLCredentialPersistence: typeof import("ns:native/ios/Foundation").NSURLCredentialPersistence;
type NSURLCredentialPersistence = import("ns:native/ios/Foundation").NSURLCredentialPersistence;
declare namespace NSURLCredentialPersistence { type None = import("ns:native/ios/Foundation").NSURLCredentialPersistence.None; type ForSession = import("ns:native/ios/Foundation").NSURLCredentialPersistence.ForSession; type Permanent = import("ns:native/ios/Foundation").NSURLCredentialPersistence.Permanent; type Synchronizable = import("ns:native/ios/Foundation").NSURLCredentialPersistence.Synchronizable; }
declare var NSURLCredentialStorage: typeof import("ns:native/ios/Foundation").NSURLCredentialStorage;
type NSURLCredentialStorage = import("ns:native/ios/Foundation").NSURLCredentialStorage;
declare namespace NSURLCredentialStorage { type Initializers = import("ns:native/ios/Foundation").NSURLCredentialStorage.Initializers; }
declare var NSURLCredentialStorageChangedNotification: typeof import("ns:native/ios/Foundation").NSURLCredentialStorageChangedNotification;
declare var NSURLCredentialStorageRemoveSynchronizableCredentials: typeof import("ns:native/ios/Foundation").NSURLCredentialStorageRemoveSynchronizableCredentials;
declare var NSURLCustomIconKey: typeof import("ns:native/ios/Foundation").NSURLCustomIconKey;
declare var NSURLDirectoryEntryCountKey: typeof import("ns:native/ios/Foundation").NSURLDirectoryEntryCountKey;
declare var NSURLDocumentIdentifierKey: typeof import("ns:native/ios/Foundation").NSURLDocumentIdentifierKey;
declare var NSURLEffectiveIconKey: typeof import("ns:native/ios/Foundation").NSURLEffectiveIconKey;
declare var NSURLErrorAppTransportSecurityRequiresSecureConnection: typeof import("ns:native/ios/Foundation").NSURLErrorAppTransportSecurityRequiresSecureConnection;
declare var NSURLErrorBackgroundSessionInUseByAnotherProcess: typeof import("ns:native/ios/Foundation").NSURLErrorBackgroundSessionInUseByAnotherProcess;
declare var NSURLErrorBackgroundSessionRequiresSharedContainer: typeof import("ns:native/ios/Foundation").NSURLErrorBackgroundSessionRequiresSharedContainer;
declare var NSURLErrorBackgroundSessionWasDisconnected: typeof import("ns:native/ios/Foundation").NSURLErrorBackgroundSessionWasDisconnected;
declare var NSURLErrorBackgroundTaskCancelledReasonKey: typeof import("ns:native/ios/Foundation").NSURLErrorBackgroundTaskCancelledReasonKey;
declare var NSURLErrorBadServerResponse: typeof import("ns:native/ios/Foundation").NSURLErrorBadServerResponse;
declare var NSURLErrorBadURL: typeof import("ns:native/ios/Foundation").NSURLErrorBadURL;
declare var NSURLErrorCallIsActive: typeof import("ns:native/ios/Foundation").NSURLErrorCallIsActive;
declare var NSURLErrorCancelled: typeof import("ns:native/ios/Foundation").NSURLErrorCancelled;
declare var NSURLErrorCancelledReasonBackgroundUpdatesDisabled: typeof import("ns:native/ios/Foundation").NSURLErrorCancelledReasonBackgroundUpdatesDisabled;
declare var NSURLErrorCancelledReasonInsufficientSystemResources: typeof import("ns:native/ios/Foundation").NSURLErrorCancelledReasonInsufficientSystemResources;
declare var NSURLErrorCancelledReasonUserForceQuitApplication: typeof import("ns:native/ios/Foundation").NSURLErrorCancelledReasonUserForceQuitApplication;
declare var NSURLErrorCannotCloseFile: typeof import("ns:native/ios/Foundation").NSURLErrorCannotCloseFile;
declare var NSURLErrorCannotConnectToHost: typeof import("ns:native/ios/Foundation").NSURLErrorCannotConnectToHost;
declare var NSURLErrorCannotCreateFile: typeof import("ns:native/ios/Foundation").NSURLErrorCannotCreateFile;
declare var NSURLErrorCannotDecodeContentData: typeof import("ns:native/ios/Foundation").NSURLErrorCannotDecodeContentData;
declare var NSURLErrorCannotDecodeRawData: typeof import("ns:native/ios/Foundation").NSURLErrorCannotDecodeRawData;
declare var NSURLErrorCannotFindHost: typeof import("ns:native/ios/Foundation").NSURLErrorCannotFindHost;
declare var NSURLErrorCannotLoadFromNetwork: typeof import("ns:native/ios/Foundation").NSURLErrorCannotLoadFromNetwork;
declare var NSURLErrorCannotMoveFile: typeof import("ns:native/ios/Foundation").NSURLErrorCannotMoveFile;
declare var NSURLErrorCannotOpenFile: typeof import("ns:native/ios/Foundation").NSURLErrorCannotOpenFile;
declare var NSURLErrorCannotParseResponse: typeof import("ns:native/ios/Foundation").NSURLErrorCannotParseResponse;
declare var NSURLErrorCannotRemoveFile: typeof import("ns:native/ios/Foundation").NSURLErrorCannotRemoveFile;
declare var NSURLErrorCannotWriteToFile: typeof import("ns:native/ios/Foundation").NSURLErrorCannotWriteToFile;
declare var NSURLErrorClientCertificateRejected: typeof import("ns:native/ios/Foundation").NSURLErrorClientCertificateRejected;
declare var NSURLErrorClientCertificateRequired: typeof import("ns:native/ios/Foundation").NSURLErrorClientCertificateRequired;
declare var NSURLErrorDNSLookupFailed: typeof import("ns:native/ios/Foundation").NSURLErrorDNSLookupFailed;
declare var NSURLErrorDataLengthExceedsMaximum: typeof import("ns:native/ios/Foundation").NSURLErrorDataLengthExceedsMaximum;
declare var NSURLErrorDataNotAllowed: typeof import("ns:native/ios/Foundation").NSURLErrorDataNotAllowed;
declare var NSURLErrorDomain: typeof import("ns:native/ios/Foundation").NSURLErrorDomain;
declare var NSURLErrorDownloadDecodingFailedMidStream: typeof import("ns:native/ios/Foundation").NSURLErrorDownloadDecodingFailedMidStream;
declare var NSURLErrorDownloadDecodingFailedToComplete: typeof import("ns:native/ios/Foundation").NSURLErrorDownloadDecodingFailedToComplete;
declare var NSURLErrorFailingURLErrorKey: typeof import("ns:native/ios/Foundation").NSURLErrorFailingURLErrorKey;
declare var NSURLErrorFailingURLPeerTrustErrorKey: typeof import("ns:native/ios/Foundation").NSURLErrorFailingURLPeerTrustErrorKey;
declare var NSURLErrorFailingURLStringErrorKey: typeof import("ns:native/ios/Foundation").NSURLErrorFailingURLStringErrorKey;
declare var NSURLErrorFileDoesNotExist: typeof import("ns:native/ios/Foundation").NSURLErrorFileDoesNotExist;
declare var NSURLErrorFileIsDirectory: typeof import("ns:native/ios/Foundation").NSURLErrorFileIsDirectory;
declare var NSURLErrorFileOutsideSafeArea: typeof import("ns:native/ios/Foundation").NSURLErrorFileOutsideSafeArea;
declare var NSURLErrorHTTPTooManyRedirects: typeof import("ns:native/ios/Foundation").NSURLErrorHTTPTooManyRedirects;
declare var NSURLErrorInternationalRoamingOff: typeof import("ns:native/ios/Foundation").NSURLErrorInternationalRoamingOff;
declare var NSURLErrorKey: typeof import("ns:native/ios/Foundation").NSURLErrorKey;
declare var NSURLErrorNetworkConnectionLost: typeof import("ns:native/ios/Foundation").NSURLErrorNetworkConnectionLost;
declare var NSURLErrorNetworkUnavailableReason: typeof import("ns:native/ios/Foundation").NSURLErrorNetworkUnavailableReason;
type NSURLErrorNetworkUnavailableReason = import("ns:native/ios/Foundation").NSURLErrorNetworkUnavailableReason;
declare namespace NSURLErrorNetworkUnavailableReason { type Cellular = import("ns:native/ios/Foundation").NSURLErrorNetworkUnavailableReason.Cellular; type Expensive = import("ns:native/ios/Foundation").NSURLErrorNetworkUnavailableReason.Expensive; type Constrained = import("ns:native/ios/Foundation").NSURLErrorNetworkUnavailableReason.Constrained; type UltraConstrained = import("ns:native/ios/Foundation").NSURLErrorNetworkUnavailableReason.UltraConstrained; }
declare var NSURLErrorNetworkUnavailableReasonKey: typeof import("ns:native/ios/Foundation").NSURLErrorNetworkUnavailableReasonKey;
declare var NSURLErrorNoPermissionsToReadFile: typeof import("ns:native/ios/Foundation").NSURLErrorNoPermissionsToReadFile;
declare var NSURLErrorNotConnectedToInternet: typeof import("ns:native/ios/Foundation").NSURLErrorNotConnectedToInternet;
declare var NSURLErrorRedirectToNonExistentLocation: typeof import("ns:native/ios/Foundation").NSURLErrorRedirectToNonExistentLocation;
declare var NSURLErrorRequestBodyStreamExhausted: typeof import("ns:native/ios/Foundation").NSURLErrorRequestBodyStreamExhausted;
declare var NSURLErrorResourceUnavailable: typeof import("ns:native/ios/Foundation").NSURLErrorResourceUnavailable;
declare var NSURLErrorSecureConnectionFailed: typeof import("ns:native/ios/Foundation").NSURLErrorSecureConnectionFailed;
declare var NSURLErrorServerCertificateHasBadDate: typeof import("ns:native/ios/Foundation").NSURLErrorServerCertificateHasBadDate;
declare var NSURLErrorServerCertificateHasUnknownRoot: typeof import("ns:native/ios/Foundation").NSURLErrorServerCertificateHasUnknownRoot;
declare var NSURLErrorServerCertificateNotYetValid: typeof import("ns:native/ios/Foundation").NSURLErrorServerCertificateNotYetValid;
declare var NSURLErrorServerCertificateUntrusted: typeof import("ns:native/ios/Foundation").NSURLErrorServerCertificateUntrusted;
declare var NSURLErrorTimedOut: typeof import("ns:native/ios/Foundation").NSURLErrorTimedOut;
declare var NSURLErrorUnknown: typeof import("ns:native/ios/Foundation").NSURLErrorUnknown;
declare var NSURLErrorUnsupportedURL: typeof import("ns:native/ios/Foundation").NSURLErrorUnsupportedURL;
declare var NSURLErrorUserAuthenticationRequired: typeof import("ns:native/ios/Foundation").NSURLErrorUserAuthenticationRequired;
declare var NSURLErrorUserCancelledAuthentication: typeof import("ns:native/ios/Foundation").NSURLErrorUserCancelledAuthentication;
declare var NSURLErrorZeroByteResource: typeof import("ns:native/ios/Foundation").NSURLErrorZeroByteResource;
declare var NSURLFileAllocatedSizeKey: typeof import("ns:native/ios/Foundation").NSURLFileAllocatedSizeKey;
declare var NSURLFileContentIdentifierKey: typeof import("ns:native/ios/Foundation").NSURLFileContentIdentifierKey;
declare var NSURLFileIdentifierKey: typeof import("ns:native/ios/Foundation").NSURLFileIdentifierKey;
declare var NSURLFileProtectionComplete: typeof import("ns:native/ios/Foundation").NSURLFileProtectionComplete;
declare var NSURLFileProtectionCompleteUnlessOpen: typeof import("ns:native/ios/Foundation").NSURLFileProtectionCompleteUnlessOpen;
declare var NSURLFileProtectionCompleteUntilFirstUserAuthentication: typeof import("ns:native/ios/Foundation").NSURLFileProtectionCompleteUntilFirstUserAuthentication;
declare var NSURLFileProtectionCompleteWhenUserInactive: typeof import("ns:native/ios/Foundation").NSURLFileProtectionCompleteWhenUserInactive;
declare var NSURLFileProtectionKey: typeof import("ns:native/ios/Foundation").NSURLFileProtectionKey;
declare var NSURLFileProtectionNone: typeof import("ns:native/ios/Foundation").NSURLFileProtectionNone;
declare var NSURLFileResourceIdentifierKey: typeof import("ns:native/ios/Foundation").NSURLFileResourceIdentifierKey;
declare var NSURLFileResourceTypeBlockSpecial: typeof import("ns:native/ios/Foundation").NSURLFileResourceTypeBlockSpecial;
declare var NSURLFileResourceTypeCharacterSpecial: typeof import("ns:native/ios/Foundation").NSURLFileResourceTypeCharacterSpecial;
declare var NSURLFileResourceTypeDirectory: typeof import("ns:native/ios/Foundation").NSURLFileResourceTypeDirectory;
declare var NSURLFileResourceTypeKey: typeof import("ns:native/ios/Foundation").NSURLFileResourceTypeKey;
declare var NSURLFileResourceTypeNamedPipe: typeof import("ns:native/ios/Foundation").NSURLFileResourceTypeNamedPipe;
declare var NSURLFileResourceTypeRegular: typeof import("ns:native/ios/Foundation").NSURLFileResourceTypeRegular;
declare var NSURLFileResourceTypeSocket: typeof import("ns:native/ios/Foundation").NSURLFileResourceTypeSocket;
declare var NSURLFileResourceTypeSymbolicLink: typeof import("ns:native/ios/Foundation").NSURLFileResourceTypeSymbolicLink;
declare var NSURLFileResourceTypeUnknown: typeof import("ns:native/ios/Foundation").NSURLFileResourceTypeUnknown;
declare var NSURLFileScheme: typeof import("ns:native/ios/Foundation").NSURLFileScheme;
declare var NSURLFileSecurityKey: typeof import("ns:native/ios/Foundation").NSURLFileSecurityKey;
declare var NSURLFileSizeKey: typeof import("ns:native/ios/Foundation").NSURLFileSizeKey;
declare var NSURLGenerationIdentifierKey: typeof import("ns:native/ios/Foundation").NSURLGenerationIdentifierKey;
declare var NSURLHasHiddenExtensionKey: typeof import("ns:native/ios/Foundation").NSURLHasHiddenExtensionKey;
declare var NSURLIsAliasFileKey: typeof import("ns:native/ios/Foundation").NSURLIsAliasFileKey;
declare var NSURLIsApplicationKey: typeof import("ns:native/ios/Foundation").NSURLIsApplicationKey;
declare var NSURLIsDirectoryKey: typeof import("ns:native/ios/Foundation").NSURLIsDirectoryKey;
declare var NSURLIsExcludedFromBackupKey: typeof import("ns:native/ios/Foundation").NSURLIsExcludedFromBackupKey;
declare var NSURLIsExecutableKey: typeof import("ns:native/ios/Foundation").NSURLIsExecutableKey;
declare var NSURLIsHiddenKey: typeof import("ns:native/ios/Foundation").NSURLIsHiddenKey;
declare var NSURLIsMountTriggerKey: typeof import("ns:native/ios/Foundation").NSURLIsMountTriggerKey;
declare var NSURLIsPackageKey: typeof import("ns:native/ios/Foundation").NSURLIsPackageKey;
declare var NSURLIsPurgeableKey: typeof import("ns:native/ios/Foundation").NSURLIsPurgeableKey;
declare var NSURLIsReadableKey: typeof import("ns:native/ios/Foundation").NSURLIsReadableKey;
declare var NSURLIsRegularFileKey: typeof import("ns:native/ios/Foundation").NSURLIsRegularFileKey;
declare var NSURLIsSparseKey: typeof import("ns:native/ios/Foundation").NSURLIsSparseKey;
declare var NSURLIsSymbolicLinkKey: typeof import("ns:native/ios/Foundation").NSURLIsSymbolicLinkKey;
declare var NSURLIsSystemImmutableKey: typeof import("ns:native/ios/Foundation").NSURLIsSystemImmutableKey;
declare var NSURLIsUbiquitousItemKey: typeof import("ns:native/ios/Foundation").NSURLIsUbiquitousItemKey;
declare var NSURLIsUserImmutableKey: typeof import("ns:native/ios/Foundation").NSURLIsUserImmutableKey;
declare var NSURLIsVolumeKey: typeof import("ns:native/ios/Foundation").NSURLIsVolumeKey;
declare var NSURLIsWritableKey: typeof import("ns:native/ios/Foundation").NSURLIsWritableKey;
declare var NSURLKeysOfUnsetValuesKey: typeof import("ns:native/ios/Foundation").NSURLKeysOfUnsetValuesKey;
declare var NSURLLabelColorKey: typeof import("ns:native/ios/Foundation").NSURLLabelColorKey;
declare var NSURLLabelNumberKey: typeof import("ns:native/ios/Foundation").NSURLLabelNumberKey;
declare var NSURLLinkCountKey: typeof import("ns:native/ios/Foundation").NSURLLinkCountKey;
declare var NSURLLocalizedLabelKey: typeof import("ns:native/ios/Foundation").NSURLLocalizedLabelKey;
declare var NSURLLocalizedNameKey: typeof import("ns:native/ios/Foundation").NSURLLocalizedNameKey;
declare var NSURLLocalizedTypeDescriptionKey: typeof import("ns:native/ios/Foundation").NSURLLocalizedTypeDescriptionKey;
declare var NSURLMayHaveExtendedAttributesKey: typeof import("ns:native/ios/Foundation").NSURLMayHaveExtendedAttributesKey;
declare var NSURLMayShareFileContentKey: typeof import("ns:native/ios/Foundation").NSURLMayShareFileContentKey;
declare var NSURLNameKey: typeof import("ns:native/ios/Foundation").NSURLNameKey;
declare var NSURLParentDirectoryURLKey: typeof import("ns:native/ios/Foundation").NSURLParentDirectoryURLKey;
declare var NSURLPathKey: typeof import("ns:native/ios/Foundation").NSURLPathKey;
declare var NSURLPreferredIOBlockSizeKey: typeof import("ns:native/ios/Foundation").NSURLPreferredIOBlockSizeKey;
declare var NSURLProtectionSpace: typeof import("ns:native/ios/Foundation").NSURLProtectionSpace;
type NSURLProtectionSpace = import("ns:native/ios/Foundation").NSURLProtectionSpace;
declare namespace NSURLProtectionSpace { type Initializers = import("ns:native/ios/Foundation").NSURLProtectionSpace.Initializers; }
declare var NSURLProtectionSpaceFTP: typeof import("ns:native/ios/Foundation").NSURLProtectionSpaceFTP;
declare var NSURLProtectionSpaceFTPProxy: typeof import("ns:native/ios/Foundation").NSURLProtectionSpaceFTPProxy;
declare var NSURLProtectionSpaceHTTP: typeof import("ns:native/ios/Foundation").NSURLProtectionSpaceHTTP;
declare var NSURLProtectionSpaceHTTPProxy: typeof import("ns:native/ios/Foundation").NSURLProtectionSpaceHTTPProxy;
declare var NSURLProtectionSpaceHTTPS: typeof import("ns:native/ios/Foundation").NSURLProtectionSpaceHTTPS;
declare var NSURLProtectionSpaceHTTPSProxy: typeof import("ns:native/ios/Foundation").NSURLProtectionSpaceHTTPSProxy;
declare var NSURLProtectionSpaceSOCKSProxy: typeof import("ns:native/ios/Foundation").NSURLProtectionSpaceSOCKSProxy;
declare var NSURLProtocol: typeof import("ns:native/ios/Foundation").NSURLProtocol;
type NSURLProtocol = import("ns:native/ios/Foundation").NSURLProtocol;
declare namespace NSURLProtocol { type Initializers = import("ns:native/ios/Foundation").NSURLProtocol.Initializers; }
declare var NSURLProtocolClient: typeof import("ns:native/ios/Foundation").NSURLProtocolClient;
type NSURLProtocolClient = import("ns:native/ios/Foundation").NSURLProtocolClient;
declare var NSURLQueryItem: typeof import("ns:native/ios/Foundation").NSURLQueryItem;
type NSURLQueryItem = import("ns:native/ios/Foundation").NSURLQueryItem;
declare namespace NSURLQueryItem { type Initializers = import("ns:native/ios/Foundation").NSURLQueryItem.Initializers; }
declare var NSURLRelationship: typeof import("ns:native/ios/Foundation").NSURLRelationship;
type NSURLRelationship = import("ns:native/ios/Foundation").NSURLRelationship;
declare namespace NSURLRelationship { type Contains = import("ns:native/ios/Foundation").NSURLRelationship.Contains; type Same = import("ns:native/ios/Foundation").NSURLRelationship.Same; type Other = import("ns:native/ios/Foundation").NSURLRelationship.Other; }
declare var NSURLRequest: typeof import("ns:native/ios/Foundation").NSURLRequest;
type NSURLRequest = import("ns:native/ios/Foundation").NSURLRequest;
declare namespace NSURLRequest { type Initializers = import("ns:native/ios/Foundation").NSURLRequest.Initializers; }
declare var NSURLRequestAttribution: typeof import("ns:native/ios/Foundation").NSURLRequestAttribution;
type NSURLRequestAttribution = import("ns:native/ios/Foundation").NSURLRequestAttribution;
declare namespace NSURLRequestAttribution { type Developer = import("ns:native/ios/Foundation").NSURLRequestAttribution.Developer; type User = import("ns:native/ios/Foundation").NSURLRequestAttribution.User; }
declare var NSURLRequestCachePolicy: typeof import("ns:native/ios/Foundation").NSURLRequestCachePolicy;
type NSURLRequestCachePolicy = import("ns:native/ios/Foundation").NSURLRequestCachePolicy;
declare namespace NSURLRequestCachePolicy { type UseProtocolCachePolicy = import("ns:native/ios/Foundation").NSURLRequestCachePolicy.UseProtocolCachePolicy; type ReloadIgnoringLocalCacheData = import("ns:native/ios/Foundation").NSURLRequestCachePolicy.ReloadIgnoringLocalCacheData; type ReloadIgnoringLocalAndRemoteCacheData = import("ns:native/ios/Foundation").NSURLRequestCachePolicy.ReloadIgnoringLocalAndRemoteCacheData; type ReloadIgnoringCacheData = import("ns:native/ios/Foundation").NSURLRequestCachePolicy.ReloadIgnoringCacheData; type ReturnCacheDataElseLoad = import("ns:native/ios/Foundation").NSURLRequestCachePolicy.ReturnCacheDataElseLoad; type ReturnCacheDataDontLoad = import("ns:native/ios/Foundation").NSURLRequestCachePolicy.ReturnCacheDataDontLoad; type ReloadRevalidatingCacheData = import("ns:native/ios/Foundation").NSURLRequestCachePolicy.ReloadRevalidatingCacheData; }
declare var NSURLRequestNetworkServiceType: typeof import("ns:native/ios/Foundation").NSURLRequestNetworkServiceType;
type NSURLRequestNetworkServiceType = import("ns:native/ios/Foundation").NSURLRequestNetworkServiceType;
declare namespace NSURLRequestNetworkServiceType { type NetworkServiceTypeDefault = import("ns:native/ios/Foundation").NSURLRequestNetworkServiceType.NetworkServiceTypeDefault; type NetworkServiceTypeVoIP = import("ns:native/ios/Foundation").NSURLRequestNetworkServiceType.NetworkServiceTypeVoIP; type NetworkServiceTypeVideo = import("ns:native/ios/Foundation").NSURLRequestNetworkServiceType.NetworkServiceTypeVideo; type NetworkServiceTypeBackground = import("ns:native/ios/Foundation").NSURLRequestNetworkServiceType.NetworkServiceTypeBackground; type NetworkServiceTypeVoice = import("ns:native/ios/Foundation").NSURLRequestNetworkServiceType.NetworkServiceTypeVoice; type NetworkServiceTypeResponsiveData = import("ns:native/ios/Foundation").NSURLRequestNetworkServiceType.NetworkServiceTypeResponsiveData; type NetworkServiceTypeAVStreaming = import("ns:native/ios/Foundation").NSURLRequestNetworkServiceType.NetworkServiceTypeAVStreaming; type NetworkServiceTypeResponsiveAV = import("ns:native/ios/Foundation").NSURLRequestNetworkServiceType.NetworkServiceTypeResponsiveAV; type NetworkServiceTypeCallSignaling = import("ns:native/ios/Foundation").NSURLRequestNetworkServiceType.NetworkServiceTypeCallSignaling; }
declare var NSURLResponse: typeof import("ns:native/ios/Foundation").NSURLResponse;
type NSURLResponse = import("ns:native/ios/Foundation").NSURLResponse;
declare namespace NSURLResponse { type Initializers = import("ns:native/ios/Foundation").NSURLResponse.Initializers; }
declare var NSURLSession: typeof import("ns:native/ios/Foundation").NSURLSession;
type NSURLSession = import("ns:native/ios/Foundation").NSURLSession;
declare namespace NSURLSession { type Initializers = import("ns:native/ios/Foundation").NSURLSession.Initializers; }
declare var NSURLSessionAuthChallengeDisposition: typeof import("ns:native/ios/Foundation").NSURLSessionAuthChallengeDisposition;
type NSURLSessionAuthChallengeDisposition = import("ns:native/ios/Foundation").NSURLSessionAuthChallengeDisposition;
declare namespace NSURLSessionAuthChallengeDisposition { type UseCredential = import("ns:native/ios/Foundation").NSURLSessionAuthChallengeDisposition.UseCredential; type PerformDefaultHandling = import("ns:native/ios/Foundation").NSURLSessionAuthChallengeDisposition.PerformDefaultHandling; type CancelAuthenticationChallenge = import("ns:native/ios/Foundation").NSURLSessionAuthChallengeDisposition.CancelAuthenticationChallenge; type RejectProtectionSpace = import("ns:native/ios/Foundation").NSURLSessionAuthChallengeDisposition.RejectProtectionSpace; }
declare var NSURLSessionConfiguration: typeof import("ns:native/ios/Foundation").NSURLSessionConfiguration;
type NSURLSessionConfiguration = import("ns:native/ios/Foundation").NSURLSessionConfiguration;
declare namespace NSURLSessionConfiguration { type Initializers = import("ns:native/ios/Foundation").NSURLSessionConfiguration.Initializers; }
declare var NSURLSessionDataDelegate: typeof import("ns:native/ios/Foundation").NSURLSessionDataDelegate;
type NSURLSessionDataDelegate = import("ns:native/ios/Foundation").NSURLSessionDataDelegate;
declare var NSURLSessionDataTask: typeof import("ns:native/ios/Foundation").NSURLSessionDataTask;
type NSURLSessionDataTask = import("ns:native/ios/Foundation").NSURLSessionDataTask;
declare namespace NSURLSessionDataTask { type Initializers = import("ns:native/ios/Foundation").NSURLSessionDataTask.Initializers; }
declare var NSURLSessionDelayedRequestDisposition: typeof import("ns:native/ios/Foundation").NSURLSessionDelayedRequestDisposition;
type NSURLSessionDelayedRequestDisposition = import("ns:native/ios/Foundation").NSURLSessionDelayedRequestDisposition;
declare namespace NSURLSessionDelayedRequestDisposition { type ContinueLoading = import("ns:native/ios/Foundation").NSURLSessionDelayedRequestDisposition.ContinueLoading; type UseNewRequest = import("ns:native/ios/Foundation").NSURLSessionDelayedRequestDisposition.UseNewRequest; type Cancel = import("ns:native/ios/Foundation").NSURLSessionDelayedRequestDisposition.Cancel; }
declare var NSURLSessionDelegate: typeof import("ns:native/ios/Foundation").NSURLSessionDelegate;
type NSURLSessionDelegate = import("ns:native/ios/Foundation").NSURLSessionDelegate;
declare var NSURLSessionDownloadDelegate: typeof import("ns:native/ios/Foundation").NSURLSessionDownloadDelegate;
type NSURLSessionDownloadDelegate = import("ns:native/ios/Foundation").NSURLSessionDownloadDelegate;
declare var NSURLSessionDownloadTask: typeof import("ns:native/ios/Foundation").NSURLSessionDownloadTask;
type NSURLSessionDownloadTask = import("ns:native/ios/Foundation").NSURLSessionDownloadTask;
declare namespace NSURLSessionDownloadTask { type Initializers = import("ns:native/ios/Foundation").NSURLSessionDownloadTask.Initializers; }
declare var NSURLSessionDownloadTaskResumeData: typeof import("ns:native/ios/Foundation").NSURLSessionDownloadTaskResumeData;
declare var NSURLSessionMultipathServiceType: typeof import("ns:native/ios/Foundation").NSURLSessionMultipathServiceType;
type NSURLSessionMultipathServiceType = import("ns:native/ios/Foundation").NSURLSessionMultipathServiceType;
declare namespace NSURLSessionMultipathServiceType { type None = import("ns:native/ios/Foundation").NSURLSessionMultipathServiceType.None; type Handover = import("ns:native/ios/Foundation").NSURLSessionMultipathServiceType.Handover; type Interactive = import("ns:native/ios/Foundation").NSURLSessionMultipathServiceType.Interactive; type Aggregate = import("ns:native/ios/Foundation").NSURLSessionMultipathServiceType.Aggregate; }
declare var NSURLSessionResponseDisposition: typeof import("ns:native/ios/Foundation").NSURLSessionResponseDisposition;
type NSURLSessionResponseDisposition = import("ns:native/ios/Foundation").NSURLSessionResponseDisposition;
declare namespace NSURLSessionResponseDisposition { type Cancel = import("ns:native/ios/Foundation").NSURLSessionResponseDisposition.Cancel; type Allow = import("ns:native/ios/Foundation").NSURLSessionResponseDisposition.Allow; type BecomeDownload = import("ns:native/ios/Foundation").NSURLSessionResponseDisposition.BecomeDownload; type BecomeStream = import("ns:native/ios/Foundation").NSURLSessionResponseDisposition.BecomeStream; }
declare var NSURLSessionStreamDelegate: typeof import("ns:native/ios/Foundation").NSURLSessionStreamDelegate;
type NSURLSessionStreamDelegate = import("ns:native/ios/Foundation").NSURLSessionStreamDelegate;
declare var NSURLSessionStreamTask: typeof import("ns:native/ios/Foundation").NSURLSessionStreamTask;
type NSURLSessionStreamTask = import("ns:native/ios/Foundation").NSURLSessionStreamTask;
declare namespace NSURLSessionStreamTask { type Initializers = import("ns:native/ios/Foundation").NSURLSessionStreamTask.Initializers; }
declare var NSURLSessionTask: typeof import("ns:native/ios/Foundation").NSURLSessionTask;
type NSURLSessionTask = import("ns:native/ios/Foundation").NSURLSessionTask;
declare namespace NSURLSessionTask { type Initializers = import("ns:native/ios/Foundation").NSURLSessionTask.Initializers; }
declare var NSURLSessionTaskDelegate: typeof import("ns:native/ios/Foundation").NSURLSessionTaskDelegate;
type NSURLSessionTaskDelegate = import("ns:native/ios/Foundation").NSURLSessionTaskDelegate;
declare var NSURLSessionTaskMetrics: typeof import("ns:native/ios/Foundation").NSURLSessionTaskMetrics;
type NSURLSessionTaskMetrics = import("ns:native/ios/Foundation").NSURLSessionTaskMetrics;
declare namespace NSURLSessionTaskMetrics { type Initializers = import("ns:native/ios/Foundation").NSURLSessionTaskMetrics.Initializers; }
declare var NSURLSessionTaskMetricsDomainResolutionProtocol: typeof import("ns:native/ios/Foundation").NSURLSessionTaskMetricsDomainResolutionProtocol;
type NSURLSessionTaskMetricsDomainResolutionProtocol = import("ns:native/ios/Foundation").NSURLSessionTaskMetricsDomainResolutionProtocol;
declare namespace NSURLSessionTaskMetricsDomainResolutionProtocol { type Unknown = import("ns:native/ios/Foundation").NSURLSessionTaskMetricsDomainResolutionProtocol.Unknown; type UDP = import("ns:native/ios/Foundation").NSURLSessionTaskMetricsDomainResolutionProtocol.UDP; type TCP = import("ns:native/ios/Foundation").NSURLSessionTaskMetricsDomainResolutionProtocol.TCP; type TLS = import("ns:native/ios/Foundation").NSURLSessionTaskMetricsDomainResolutionProtocol.TLS; type HTTPS = import("ns:native/ios/Foundation").NSURLSessionTaskMetricsDomainResolutionProtocol.HTTPS; }
declare var NSURLSessionTaskMetricsResourceFetchType: typeof import("ns:native/ios/Foundation").NSURLSessionTaskMetricsResourceFetchType;
type NSURLSessionTaskMetricsResourceFetchType = import("ns:native/ios/Foundation").NSURLSessionTaskMetricsResourceFetchType;
declare namespace NSURLSessionTaskMetricsResourceFetchType { type Unknown = import("ns:native/ios/Foundation").NSURLSessionTaskMetricsResourceFetchType.Unknown; type NetworkLoad = import("ns:native/ios/Foundation").NSURLSessionTaskMetricsResourceFetchType.NetworkLoad; type ServerPush = import("ns:native/ios/Foundation").NSURLSessionTaskMetricsResourceFetchType.ServerPush; type LocalCache = import("ns:native/ios/Foundation").NSURLSessionTaskMetricsResourceFetchType.LocalCache; }
declare var NSURLSessionTaskPriorityDefault: typeof import("ns:native/ios/Foundation").NSURLSessionTaskPriorityDefault;
declare var NSURLSessionTaskPriorityHigh: typeof import("ns:native/ios/Foundation").NSURLSessionTaskPriorityHigh;
declare var NSURLSessionTaskPriorityLow: typeof import("ns:native/ios/Foundation").NSURLSessionTaskPriorityLow;
declare var NSURLSessionTaskState: typeof import("ns:native/ios/Foundation").NSURLSessionTaskState;
type NSURLSessionTaskState = import("ns:native/ios/Foundation").NSURLSessionTaskState;
declare namespace NSURLSessionTaskState { type Running = import("ns:native/ios/Foundation").NSURLSessionTaskState.Running; type Suspended = import("ns:native/ios/Foundation").NSURLSessionTaskState.Suspended; type Canceling = import("ns:native/ios/Foundation").NSURLSessionTaskState.Canceling; type Completed = import("ns:native/ios/Foundation").NSURLSessionTaskState.Completed; }
declare var NSURLSessionTaskTransactionMetrics: typeof import("ns:native/ios/Foundation").NSURLSessionTaskTransactionMetrics;
type NSURLSessionTaskTransactionMetrics = import("ns:native/ios/Foundation").NSURLSessionTaskTransactionMetrics;
declare namespace NSURLSessionTaskTransactionMetrics { type Initializers = import("ns:native/ios/Foundation").NSURLSessionTaskTransactionMetrics.Initializers; }
declare var NSURLSessionTransferSizeUnknown: typeof import("ns:native/ios/Foundation").NSURLSessionTransferSizeUnknown;
declare var NSURLSessionUploadTask: typeof import("ns:native/ios/Foundation").NSURLSessionUploadTask;
type NSURLSessionUploadTask = import("ns:native/ios/Foundation").NSURLSessionUploadTask;
declare namespace NSURLSessionUploadTask { type Initializers = import("ns:native/ios/Foundation").NSURLSessionUploadTask.Initializers; }
declare var NSURLSessionUploadTaskResumeData: typeof import("ns:native/ios/Foundation").NSURLSessionUploadTaskResumeData;
declare var NSURLSessionWebSocketCloseCode: typeof import("ns:native/ios/Foundation").NSURLSessionWebSocketCloseCode;
type NSURLSessionWebSocketCloseCode = import("ns:native/ios/Foundation").NSURLSessionWebSocketCloseCode;
declare namespace NSURLSessionWebSocketCloseCode { type Invalid = import("ns:native/ios/Foundation").NSURLSessionWebSocketCloseCode.Invalid; type NormalClosure = import("ns:native/ios/Foundation").NSURLSessionWebSocketCloseCode.NormalClosure; type GoingAway = import("ns:native/ios/Foundation").NSURLSessionWebSocketCloseCode.GoingAway; type ProtocolError = import("ns:native/ios/Foundation").NSURLSessionWebSocketCloseCode.ProtocolError; type UnsupportedData = import("ns:native/ios/Foundation").NSURLSessionWebSocketCloseCode.UnsupportedData; type NoStatusReceived = import("ns:native/ios/Foundation").NSURLSessionWebSocketCloseCode.NoStatusReceived; type AbnormalClosure = import("ns:native/ios/Foundation").NSURLSessionWebSocketCloseCode.AbnormalClosure; type InvalidFramePayloadData = import("ns:native/ios/Foundation").NSURLSessionWebSocketCloseCode.InvalidFramePayloadData; type PolicyViolation = import("ns:native/ios/Foundation").NSURLSessionWebSocketCloseCode.PolicyViolation; type MessageTooBig = import("ns:native/ios/Foundation").NSURLSessionWebSocketCloseCode.MessageTooBig; type MandatoryExtensionMissing = import("ns:native/ios/Foundation").NSURLSessionWebSocketCloseCode.MandatoryExtensionMissing; type InternalServerError = import("ns:native/ios/Foundation").NSURLSessionWebSocketCloseCode.InternalServerError; type TLSHandshakeFailure = import("ns:native/ios/Foundation").NSURLSessionWebSocketCloseCode.TLSHandshakeFailure; }
declare var NSURLSessionWebSocketDelegate: typeof import("ns:native/ios/Foundation").NSURLSessionWebSocketDelegate;
type NSURLSessionWebSocketDelegate = import("ns:native/ios/Foundation").NSURLSessionWebSocketDelegate;
declare var NSURLSessionWebSocketMessage: typeof import("ns:native/ios/Foundation").NSURLSessionWebSocketMessage;
type NSURLSessionWebSocketMessage = import("ns:native/ios/Foundation").NSURLSessionWebSocketMessage;
declare namespace NSURLSessionWebSocketMessage { type Initializers = import("ns:native/ios/Foundation").NSURLSessionWebSocketMessage.Initializers; }
declare var NSURLSessionWebSocketMessageType: typeof import("ns:native/ios/Foundation").NSURLSessionWebSocketMessageType;
type NSURLSessionWebSocketMessageType = import("ns:native/ios/Foundation").NSURLSessionWebSocketMessageType;
declare namespace NSURLSessionWebSocketMessageType { type Data = import("ns:native/ios/Foundation").NSURLSessionWebSocketMessageType.Data; type String = import("ns:native/ios/Foundation").NSURLSessionWebSocketMessageType.String; }
declare var NSURLSessionWebSocketTask: typeof import("ns:native/ios/Foundation").NSURLSessionWebSocketTask;
type NSURLSessionWebSocketTask = import("ns:native/ios/Foundation").NSURLSessionWebSocketTask;
declare namespace NSURLSessionWebSocketTask { type Initializers = import("ns:native/ios/Foundation").NSURLSessionWebSocketTask.Initializers; }
declare var NSURLThumbnailDictionaryKey: typeof import("ns:native/ios/Foundation").NSURLThumbnailDictionaryKey;
declare var NSURLTotalFileAllocatedSizeKey: typeof import("ns:native/ios/Foundation").NSURLTotalFileAllocatedSizeKey;
declare var NSURLTotalFileSizeKey: typeof import("ns:native/ios/Foundation").NSURLTotalFileSizeKey;
declare var NSURLTypeIdentifierKey: typeof import("ns:native/ios/Foundation").NSURLTypeIdentifierKey;
declare var NSURLUbiquitousItemContainerDisplayNameKey: typeof import("ns:native/ios/Foundation").NSURLUbiquitousItemContainerDisplayNameKey;
declare var NSURLUbiquitousItemDownloadRequestedKey: typeof import("ns:native/ios/Foundation").NSURLUbiquitousItemDownloadRequestedKey;
declare var NSURLUbiquitousItemDownloadingErrorKey: typeof import("ns:native/ios/Foundation").NSURLUbiquitousItemDownloadingErrorKey;
declare var NSURLUbiquitousItemDownloadingStatusCurrent: typeof import("ns:native/ios/Foundation").NSURLUbiquitousItemDownloadingStatusCurrent;
declare var NSURLUbiquitousItemDownloadingStatusDownloaded: typeof import("ns:native/ios/Foundation").NSURLUbiquitousItemDownloadingStatusDownloaded;
declare var NSURLUbiquitousItemDownloadingStatusKey: typeof import("ns:native/ios/Foundation").NSURLUbiquitousItemDownloadingStatusKey;
declare var NSURLUbiquitousItemDownloadingStatusNotDownloaded: typeof import("ns:native/ios/Foundation").NSURLUbiquitousItemDownloadingStatusNotDownloaded;
declare var NSURLUbiquitousItemHasUnresolvedConflictsKey: typeof import("ns:native/ios/Foundation").NSURLUbiquitousItemHasUnresolvedConflictsKey;
declare var NSURLUbiquitousItemIsDownloadedKey: typeof import("ns:native/ios/Foundation").NSURLUbiquitousItemIsDownloadedKey;
declare var NSURLUbiquitousItemIsDownloadingKey: typeof import("ns:native/ios/Foundation").NSURLUbiquitousItemIsDownloadingKey;
declare var NSURLUbiquitousItemIsExcludedFromSyncKey: typeof import("ns:native/ios/Foundation").NSURLUbiquitousItemIsExcludedFromSyncKey;
declare var NSURLUbiquitousItemIsSharedKey: typeof import("ns:native/ios/Foundation").NSURLUbiquitousItemIsSharedKey;
declare var NSURLUbiquitousItemIsSyncPausedKey: typeof import("ns:native/ios/Foundation").NSURLUbiquitousItemIsSyncPausedKey;
declare var NSURLUbiquitousItemIsUploadedKey: typeof import("ns:native/ios/Foundation").NSURLUbiquitousItemIsUploadedKey;
declare var NSURLUbiquitousItemIsUploadingKey: typeof import("ns:native/ios/Foundation").NSURLUbiquitousItemIsUploadingKey;
declare var NSURLUbiquitousItemPercentDownloadedKey: typeof import("ns:native/ios/Foundation").NSURLUbiquitousItemPercentDownloadedKey;
declare var NSURLUbiquitousItemPercentUploadedKey: typeof import("ns:native/ios/Foundation").NSURLUbiquitousItemPercentUploadedKey;
declare var NSURLUbiquitousItemSupportedSyncControlsKey: typeof import("ns:native/ios/Foundation").NSURLUbiquitousItemSupportedSyncControlsKey;
declare var NSURLUbiquitousItemUploadingErrorKey: typeof import("ns:native/ios/Foundation").NSURLUbiquitousItemUploadingErrorKey;
declare var NSURLUbiquitousSharedItemCurrentUserPermissionsKey: typeof import("ns:native/ios/Foundation").NSURLUbiquitousSharedItemCurrentUserPermissionsKey;
declare var NSURLUbiquitousSharedItemCurrentUserRoleKey: typeof import("ns:native/ios/Foundation").NSURLUbiquitousSharedItemCurrentUserRoleKey;
declare var NSURLUbiquitousSharedItemMostRecentEditorNameComponentsKey: typeof import("ns:native/ios/Foundation").NSURLUbiquitousSharedItemMostRecentEditorNameComponentsKey;
declare var NSURLUbiquitousSharedItemOwnerNameComponentsKey: typeof import("ns:native/ios/Foundation").NSURLUbiquitousSharedItemOwnerNameComponentsKey;
declare var NSURLUbiquitousSharedItemPermissionsReadOnly: typeof import("ns:native/ios/Foundation").NSURLUbiquitousSharedItemPermissionsReadOnly;
declare var NSURLUbiquitousSharedItemPermissionsReadWrite: typeof import("ns:native/ios/Foundation").NSURLUbiquitousSharedItemPermissionsReadWrite;
declare var NSURLUbiquitousSharedItemRoleOwner: typeof import("ns:native/ios/Foundation").NSURLUbiquitousSharedItemRoleOwner;
declare var NSURLUbiquitousSharedItemRoleParticipant: typeof import("ns:native/ios/Foundation").NSURLUbiquitousSharedItemRoleParticipant;
declare var NSURLVolumeAvailableCapacityForImportantUsageKey: typeof import("ns:native/ios/Foundation").NSURLVolumeAvailableCapacityForImportantUsageKey;
declare var NSURLVolumeAvailableCapacityForOpportunisticUsageKey: typeof import("ns:native/ios/Foundation").NSURLVolumeAvailableCapacityForOpportunisticUsageKey;
declare var NSURLVolumeAvailableCapacityKey: typeof import("ns:native/ios/Foundation").NSURLVolumeAvailableCapacityKey;
declare var NSURLVolumeCreationDateKey: typeof import("ns:native/ios/Foundation").NSURLVolumeCreationDateKey;
declare var NSURLVolumeIdentifierKey: typeof import("ns:native/ios/Foundation").NSURLVolumeIdentifierKey;
declare var NSURLVolumeIsAutomountedKey: typeof import("ns:native/ios/Foundation").NSURLVolumeIsAutomountedKey;
declare var NSURLVolumeIsBrowsableKey: typeof import("ns:native/ios/Foundation").NSURLVolumeIsBrowsableKey;
declare var NSURLVolumeIsEjectableKey: typeof import("ns:native/ios/Foundation").NSURLVolumeIsEjectableKey;
declare var NSURLVolumeIsEncryptedKey: typeof import("ns:native/ios/Foundation").NSURLVolumeIsEncryptedKey;
declare var NSURLVolumeIsInternalKey: typeof import("ns:native/ios/Foundation").NSURLVolumeIsInternalKey;
declare var NSURLVolumeIsJournalingKey: typeof import("ns:native/ios/Foundation").NSURLVolumeIsJournalingKey;
declare var NSURLVolumeIsLocalKey: typeof import("ns:native/ios/Foundation").NSURLVolumeIsLocalKey;
declare var NSURLVolumeIsReadOnlyKey: typeof import("ns:native/ios/Foundation").NSURLVolumeIsReadOnlyKey;
declare var NSURLVolumeIsRemovableKey: typeof import("ns:native/ios/Foundation").NSURLVolumeIsRemovableKey;
declare var NSURLVolumeIsRootFileSystemKey: typeof import("ns:native/ios/Foundation").NSURLVolumeIsRootFileSystemKey;
declare var NSURLVolumeLocalizedFormatDescriptionKey: typeof import("ns:native/ios/Foundation").NSURLVolumeLocalizedFormatDescriptionKey;
declare var NSURLVolumeLocalizedNameKey: typeof import("ns:native/ios/Foundation").NSURLVolumeLocalizedNameKey;
declare var NSURLVolumeMaximumFileSizeKey: typeof import("ns:native/ios/Foundation").NSURLVolumeMaximumFileSizeKey;
declare var NSURLVolumeMountFromLocationKey: typeof import("ns:native/ios/Foundation").NSURLVolumeMountFromLocationKey;
declare var NSURLVolumeNameKey: typeof import("ns:native/ios/Foundation").NSURLVolumeNameKey;
declare var NSURLVolumeResourceCountKey: typeof import("ns:native/ios/Foundation").NSURLVolumeResourceCountKey;
declare var NSURLVolumeSubtypeKey: typeof import("ns:native/ios/Foundation").NSURLVolumeSubtypeKey;
declare var NSURLVolumeSupportsAccessPermissionsKey: typeof import("ns:native/ios/Foundation").NSURLVolumeSupportsAccessPermissionsKey;
declare var NSURLVolumeSupportsAdvisoryFileLockingKey: typeof import("ns:native/ios/Foundation").NSURLVolumeSupportsAdvisoryFileLockingKey;
declare var NSURLVolumeSupportsCasePreservedNamesKey: typeof import("ns:native/ios/Foundation").NSURLVolumeSupportsCasePreservedNamesKey;
declare var NSURLVolumeSupportsCaseSensitiveNamesKey: typeof import("ns:native/ios/Foundation").NSURLVolumeSupportsCaseSensitiveNamesKey;
declare var NSURLVolumeSupportsCompressionKey: typeof import("ns:native/ios/Foundation").NSURLVolumeSupportsCompressionKey;
declare var NSURLVolumeSupportsExclusiveRenamingKey: typeof import("ns:native/ios/Foundation").NSURLVolumeSupportsExclusiveRenamingKey;
declare var NSURLVolumeSupportsExtendedSecurityKey: typeof import("ns:native/ios/Foundation").NSURLVolumeSupportsExtendedSecurityKey;
declare var NSURLVolumeSupportsFileCloningKey: typeof import("ns:native/ios/Foundation").NSURLVolumeSupportsFileCloningKey;
declare var NSURLVolumeSupportsFileProtectionKey: typeof import("ns:native/ios/Foundation").NSURLVolumeSupportsFileProtectionKey;
declare var NSURLVolumeSupportsHardLinksKey: typeof import("ns:native/ios/Foundation").NSURLVolumeSupportsHardLinksKey;
declare var NSURLVolumeSupportsImmutableFilesKey: typeof import("ns:native/ios/Foundation").NSURLVolumeSupportsImmutableFilesKey;
declare var NSURLVolumeSupportsJournalingKey: typeof import("ns:native/ios/Foundation").NSURLVolumeSupportsJournalingKey;
declare var NSURLVolumeSupportsPersistentIDsKey: typeof import("ns:native/ios/Foundation").NSURLVolumeSupportsPersistentIDsKey;
declare var NSURLVolumeSupportsRenamingKey: typeof import("ns:native/ios/Foundation").NSURLVolumeSupportsRenamingKey;
declare var NSURLVolumeSupportsRootDirectoryDatesKey: typeof import("ns:native/ios/Foundation").NSURLVolumeSupportsRootDirectoryDatesKey;
declare var NSURLVolumeSupportsSparseFilesKey: typeof import("ns:native/ios/Foundation").NSURLVolumeSupportsSparseFilesKey;
declare var NSURLVolumeSupportsSwapRenamingKey: typeof import("ns:native/ios/Foundation").NSURLVolumeSupportsSwapRenamingKey;
declare var NSURLVolumeSupportsSymbolicLinksKey: typeof import("ns:native/ios/Foundation").NSURLVolumeSupportsSymbolicLinksKey;
declare var NSURLVolumeSupportsVolumeSizesKey: typeof import("ns:native/ios/Foundation").NSURLVolumeSupportsVolumeSizesKey;
declare var NSURLVolumeSupportsZeroRunsKey: typeof import("ns:native/ios/Foundation").NSURLVolumeSupportsZeroRunsKey;
declare var NSURLVolumeTotalCapacityKey: typeof import("ns:native/ios/Foundation").NSURLVolumeTotalCapacityKey;
declare var NSURLVolumeTypeNameKey: typeof import("ns:native/ios/Foundation").NSURLVolumeTypeNameKey;
declare var NSURLVolumeURLForRemountingKey: typeof import("ns:native/ios/Foundation").NSURLVolumeURLForRemountingKey;
declare var NSURLVolumeURLKey: typeof import("ns:native/ios/Foundation").NSURLVolumeURLKey;
declare var NSURLVolumeUUIDStringKey: typeof import("ns:native/ios/Foundation").NSURLVolumeUUIDStringKey;
declare var NSUTF16BigEndianStringEncoding: typeof import("ns:native/ios/Foundation").NSUTF16BigEndianStringEncoding;
declare var NSUTF16LittleEndianStringEncoding: typeof import("ns:native/ios/Foundation").NSUTF16LittleEndianStringEncoding;
declare var NSUTF16StringEncoding: typeof import("ns:native/ios/Foundation").NSUTF16StringEncoding;
declare var NSUTF32BigEndianStringEncoding: typeof import("ns:native/ios/Foundation").NSUTF32BigEndianStringEncoding;
declare var NSUTF32LittleEndianStringEncoding: typeof import("ns:native/ios/Foundation").NSUTF32LittleEndianStringEncoding;
declare var NSUTF32StringEncoding: typeof import("ns:native/ios/Foundation").NSUTF32StringEncoding;
declare var NSUTF8StringEncoding: typeof import("ns:native/ios/Foundation").NSUTF8StringEncoding;
declare var NSUUID: typeof import("ns:native/ios/Foundation").NSUUID;
type NSUUID = import("ns:native/ios/Foundation").NSUUID;
declare namespace NSUUID { type Initializers = import("ns:native/ios/Foundation").NSUUID.Initializers; }
declare var NSUbiquitousFileErrorMaximum: typeof import("ns:native/ios/Foundation").NSUbiquitousFileErrorMaximum;
declare var NSUbiquitousFileErrorMinimum: typeof import("ns:native/ios/Foundation").NSUbiquitousFileErrorMinimum;
declare var NSUbiquitousFileNotUploadedDueToQuotaError: typeof import("ns:native/ios/Foundation").NSUbiquitousFileNotUploadedDueToQuotaError;
declare var NSUbiquitousFileUbiquityServerNotAvailable: typeof import("ns:native/ios/Foundation").NSUbiquitousFileUbiquityServerNotAvailable;
declare var NSUbiquitousFileUnavailableError: typeof import("ns:native/ios/Foundation").NSUbiquitousFileUnavailableError;
declare var NSUbiquitousKeyValueStore: typeof import("ns:native/ios/Foundation").NSUbiquitousKeyValueStore;
type NSUbiquitousKeyValueStore = import("ns:native/ios/Foundation").NSUbiquitousKeyValueStore;
declare namespace NSUbiquitousKeyValueStore { type Initializers = import("ns:native/ios/Foundation").NSUbiquitousKeyValueStore.Initializers; }
declare var NSUbiquitousKeyValueStoreAccountChange: typeof import("ns:native/ios/Foundation").NSUbiquitousKeyValueStoreAccountChange;
declare var NSUbiquitousKeyValueStoreChangeReasonKey: typeof import("ns:native/ios/Foundation").NSUbiquitousKeyValueStoreChangeReasonKey;
declare var NSUbiquitousKeyValueStoreChangedKeysKey: typeof import("ns:native/ios/Foundation").NSUbiquitousKeyValueStoreChangedKeysKey;
declare var NSUbiquitousKeyValueStoreDidChangeExternallyNotification: typeof import("ns:native/ios/Foundation").NSUbiquitousKeyValueStoreDidChangeExternallyNotification;
declare var NSUbiquitousKeyValueStoreInitialSyncChange: typeof import("ns:native/ios/Foundation").NSUbiquitousKeyValueStoreInitialSyncChange;
declare var NSUbiquitousKeyValueStoreQuotaViolationChange: typeof import("ns:native/ios/Foundation").NSUbiquitousKeyValueStoreQuotaViolationChange;
declare var NSUbiquitousKeyValueStoreServerChange: typeof import("ns:native/ios/Foundation").NSUbiquitousKeyValueStoreServerChange;
declare var NSUbiquitousUserDefaultsCompletedInitialSyncNotification: typeof import("ns:native/ios/Foundation").NSUbiquitousUserDefaultsCompletedInitialSyncNotification;
declare var NSUbiquitousUserDefaultsDidChangeAccountsNotification: typeof import("ns:native/ios/Foundation").NSUbiquitousUserDefaultsDidChangeAccountsNotification;
declare var NSUbiquitousUserDefaultsNoCloudAccountNotification: typeof import("ns:native/ios/Foundation").NSUbiquitousUserDefaultsNoCloudAccountNotification;
declare var NSUbiquityIdentityDidChangeNotification: typeof import("ns:native/ios/Foundation").NSUbiquityIdentityDidChangeNotification;
declare var NSUnarchiveFromDataTransformerName: typeof import("ns:native/ios/Foundation").NSUnarchiveFromDataTransformerName;
declare var NSUndefinedDateComponent: typeof import("ns:native/ios/Foundation").NSUndefinedDateComponent;
declare var NSUndefinedKeyException: typeof import("ns:native/ios/Foundation").NSUndefinedKeyException;
declare var NSUnderlyingErrorKey: typeof import("ns:native/ios/Foundation").NSUnderlyingErrorKey;
declare var NSUndoCloseGroupingRunLoopOrdering: typeof import("ns:native/ios/Foundation").NSUndoCloseGroupingRunLoopOrdering;
declare var NSUndoManager: typeof import("ns:native/ios/Foundation").NSUndoManager;
type NSUndoManager = import("ns:native/ios/Foundation").NSUndoManager;
declare namespace NSUndoManager { type Initializers = import("ns:native/ios/Foundation").NSUndoManager.Initializers; }
declare var NSUndoManagerCheckpointNotification: typeof import("ns:native/ios/Foundation").NSUndoManagerCheckpointNotification;
declare var NSUndoManagerDidCloseUndoGroupNotification: typeof import("ns:native/ios/Foundation").NSUndoManagerDidCloseUndoGroupNotification;
declare var NSUndoManagerDidOpenUndoGroupNotification: typeof import("ns:native/ios/Foundation").NSUndoManagerDidOpenUndoGroupNotification;
declare var NSUndoManagerDidRedoChangeNotification: typeof import("ns:native/ios/Foundation").NSUndoManagerDidRedoChangeNotification;
declare var NSUndoManagerDidUndoChangeNotification: typeof import("ns:native/ios/Foundation").NSUndoManagerDidUndoChangeNotification;
declare var NSUndoManagerGroupIsDiscardableKey: typeof import("ns:native/ios/Foundation").NSUndoManagerGroupIsDiscardableKey;
declare var NSUndoManagerWillCloseUndoGroupNotification: typeof import("ns:native/ios/Foundation").NSUndoManagerWillCloseUndoGroupNotification;
declare var NSUndoManagerWillRedoChangeNotification: typeof import("ns:native/ios/Foundation").NSUndoManagerWillRedoChangeNotification;
declare var NSUndoManagerWillUndoChangeNotification: typeof import("ns:native/ios/Foundation").NSUndoManagerWillUndoChangeNotification;
declare var NSUnicodeStringEncoding: typeof import("ns:native/ios/Foundation").NSUnicodeStringEncoding;
declare var NSUnionOfArraysKeyValueOperator: typeof import("ns:native/ios/Foundation").NSUnionOfArraysKeyValueOperator;
declare var NSUnionOfObjectsKeyValueOperator: typeof import("ns:native/ios/Foundation").NSUnionOfObjectsKeyValueOperator;
declare var NSUnionOfSetsKeyValueOperator: typeof import("ns:native/ios/Foundation").NSUnionOfSetsKeyValueOperator;
declare function NSUnionRange(...args: Parameters<typeof import("ns:native/ios/Foundation").NSUnionRange>): ReturnType<typeof import("ns:native/ios/Foundation").NSUnionRange>;
declare var NSUnit: typeof import("ns:native/ios/Foundation").NSUnit;
type NSUnit = import("ns:native/ios/Foundation").NSUnit;
declare namespace NSUnit { type Initializers = import("ns:native/ios/Foundation").NSUnit.Initializers; }
declare var NSUnitAcceleration: typeof import("ns:native/ios/Foundation").NSUnitAcceleration;
type NSUnitAcceleration = import("ns:native/ios/Foundation").NSUnitAcceleration;
declare namespace NSUnitAcceleration { type Initializers = import("ns:native/ios/Foundation").NSUnitAcceleration.Initializers; }
declare var NSUnitAngle: typeof import("ns:native/ios/Foundation").NSUnitAngle;
type NSUnitAngle = import("ns:native/ios/Foundation").NSUnitAngle;
declare namespace NSUnitAngle { type Initializers = import("ns:native/ios/Foundation").NSUnitAngle.Initializers; }
declare var NSUnitArea: typeof import("ns:native/ios/Foundation").NSUnitArea;
type NSUnitArea = import("ns:native/ios/Foundation").NSUnitArea;
declare namespace NSUnitArea { type Initializers = import("ns:native/ios/Foundation").NSUnitArea.Initializers; }
declare var NSUnitConcentrationMass: typeof import("ns:native/ios/Foundation").NSUnitConcentrationMass;
type NSUnitConcentrationMass = import("ns:native/ios/Foundation").NSUnitConcentrationMass;
declare namespace NSUnitConcentrationMass { type Initializers = import("ns:native/ios/Foundation").NSUnitConcentrationMass.Initializers; }
declare var NSUnitConverter: typeof import("ns:native/ios/Foundation").NSUnitConverter;
type NSUnitConverter = import("ns:native/ios/Foundation").NSUnitConverter;
declare namespace NSUnitConverter { type Initializers = import("ns:native/ios/Foundation").NSUnitConverter.Initializers; }
declare var NSUnitConverterLinear: typeof import("ns:native/ios/Foundation").NSUnitConverterLinear;
type NSUnitConverterLinear = import("ns:native/ios/Foundation").NSUnitConverterLinear;
declare namespace NSUnitConverterLinear { type Initializers = import("ns:native/ios/Foundation").NSUnitConverterLinear.Initializers; }
declare var NSUnitDispersion: typeof import("ns:native/ios/Foundation").NSUnitDispersion;
type NSUnitDispersion = import("ns:native/ios/Foundation").NSUnitDispersion;
declare namespace NSUnitDispersion { type Initializers = import("ns:native/ios/Foundation").NSUnitDispersion.Initializers; }
declare var NSUnitDuration: typeof import("ns:native/ios/Foundation").NSUnitDuration;
type NSUnitDuration = import("ns:native/ios/Foundation").NSUnitDuration;
declare namespace NSUnitDuration { type Initializers = import("ns:native/ios/Foundation").NSUnitDuration.Initializers; }
declare var NSUnitElectricCharge: typeof import("ns:native/ios/Foundation").NSUnitElectricCharge;
type NSUnitElectricCharge = import("ns:native/ios/Foundation").NSUnitElectricCharge;
declare namespace NSUnitElectricCharge { type Initializers = import("ns:native/ios/Foundation").NSUnitElectricCharge.Initializers; }
declare var NSUnitElectricCurrent: typeof import("ns:native/ios/Foundation").NSUnitElectricCurrent;
type NSUnitElectricCurrent = import("ns:native/ios/Foundation").NSUnitElectricCurrent;
declare namespace NSUnitElectricCurrent { type Initializers = import("ns:native/ios/Foundation").NSUnitElectricCurrent.Initializers; }
declare var NSUnitElectricPotentialDifference: typeof import("ns:native/ios/Foundation").NSUnitElectricPotentialDifference;
type NSUnitElectricPotentialDifference = import("ns:native/ios/Foundation").NSUnitElectricPotentialDifference;
declare namespace NSUnitElectricPotentialDifference { type Initializers = import("ns:native/ios/Foundation").NSUnitElectricPotentialDifference.Initializers; }
declare var NSUnitElectricResistance: typeof import("ns:native/ios/Foundation").NSUnitElectricResistance;
type NSUnitElectricResistance = import("ns:native/ios/Foundation").NSUnitElectricResistance;
declare namespace NSUnitElectricResistance { type Initializers = import("ns:native/ios/Foundation").NSUnitElectricResistance.Initializers; }
declare var NSUnitEnergy: typeof import("ns:native/ios/Foundation").NSUnitEnergy;
type NSUnitEnergy = import("ns:native/ios/Foundation").NSUnitEnergy;
declare namespace NSUnitEnergy { type Initializers = import("ns:native/ios/Foundation").NSUnitEnergy.Initializers; }
declare var NSUnitFrequency: typeof import("ns:native/ios/Foundation").NSUnitFrequency;
type NSUnitFrequency = import("ns:native/ios/Foundation").NSUnitFrequency;
declare namespace NSUnitFrequency { type Initializers = import("ns:native/ios/Foundation").NSUnitFrequency.Initializers; }
declare var NSUnitFuelEfficiency: typeof import("ns:native/ios/Foundation").NSUnitFuelEfficiency;
type NSUnitFuelEfficiency = import("ns:native/ios/Foundation").NSUnitFuelEfficiency;
declare namespace NSUnitFuelEfficiency { type Initializers = import("ns:native/ios/Foundation").NSUnitFuelEfficiency.Initializers; }
declare var NSUnitIlluminance: typeof import("ns:native/ios/Foundation").NSUnitIlluminance;
type NSUnitIlluminance = import("ns:native/ios/Foundation").NSUnitIlluminance;
declare namespace NSUnitIlluminance { type Initializers = import("ns:native/ios/Foundation").NSUnitIlluminance.Initializers; }
declare var NSUnitInformationStorage: typeof import("ns:native/ios/Foundation").NSUnitInformationStorage;
type NSUnitInformationStorage = import("ns:native/ios/Foundation").NSUnitInformationStorage;
declare namespace NSUnitInformationStorage { type Initializers = import("ns:native/ios/Foundation").NSUnitInformationStorage.Initializers; }
declare var NSUnitLength: typeof import("ns:native/ios/Foundation").NSUnitLength;
type NSUnitLength = import("ns:native/ios/Foundation").NSUnitLength;
declare namespace NSUnitLength { type Initializers = import("ns:native/ios/Foundation").NSUnitLength.Initializers; }
declare var NSUnitMass: typeof import("ns:native/ios/Foundation").NSUnitMass;
type NSUnitMass = import("ns:native/ios/Foundation").NSUnitMass;
declare namespace NSUnitMass { type Initializers = import("ns:native/ios/Foundation").NSUnitMass.Initializers; }
declare var NSUnitPower: typeof import("ns:native/ios/Foundation").NSUnitPower;
type NSUnitPower = import("ns:native/ios/Foundation").NSUnitPower;
declare namespace NSUnitPower { type Initializers = import("ns:native/ios/Foundation").NSUnitPower.Initializers; }
declare var NSUnitPressure: typeof import("ns:native/ios/Foundation").NSUnitPressure;
type NSUnitPressure = import("ns:native/ios/Foundation").NSUnitPressure;
declare namespace NSUnitPressure { type Initializers = import("ns:native/ios/Foundation").NSUnitPressure.Initializers; }
declare var NSUnitSpeed: typeof import("ns:native/ios/Foundation").NSUnitSpeed;
type NSUnitSpeed = import("ns:native/ios/Foundation").NSUnitSpeed;
declare namespace NSUnitSpeed { type Initializers = import("ns:native/ios/Foundation").NSUnitSpeed.Initializers; }
declare var NSUnitTemperature: typeof import("ns:native/ios/Foundation").NSUnitTemperature;
type NSUnitTemperature = import("ns:native/ios/Foundation").NSUnitTemperature;
declare namespace NSUnitTemperature { type Initializers = import("ns:native/ios/Foundation").NSUnitTemperature.Initializers; }
declare var NSUnitVolume: typeof import("ns:native/ios/Foundation").NSUnitVolume;
type NSUnitVolume = import("ns:native/ios/Foundation").NSUnitVolume;
declare namespace NSUnitVolume { type Initializers = import("ns:native/ios/Foundation").NSUnitVolume.Initializers; }
declare var NSUserActivity: typeof import("ns:native/ios/Foundation").NSUserActivity;
type NSUserActivity = import("ns:native/ios/Foundation").NSUserActivity;
declare namespace NSUserActivity { type Initializers = import("ns:native/ios/Foundation").NSUserActivity.Initializers; }
declare var NSUserActivityConnectionUnavailableError: typeof import("ns:native/ios/Foundation").NSUserActivityConnectionUnavailableError;
declare var NSUserActivityDelegate: typeof import("ns:native/ios/Foundation").NSUserActivityDelegate;
type NSUserActivityDelegate = import("ns:native/ios/Foundation").NSUserActivityDelegate;
declare var NSUserActivityErrorMaximum: typeof import("ns:native/ios/Foundation").NSUserActivityErrorMaximum;
declare var NSUserActivityErrorMinimum: typeof import("ns:native/ios/Foundation").NSUserActivityErrorMinimum;
declare var NSUserActivityHandoffFailedError: typeof import("ns:native/ios/Foundation").NSUserActivityHandoffFailedError;
declare var NSUserActivityHandoffUserInfoTooLargeError: typeof import("ns:native/ios/Foundation").NSUserActivityHandoffUserInfoTooLargeError;
declare var NSUserActivityRemoteApplicationTimedOutError: typeof import("ns:native/ios/Foundation").NSUserActivityRemoteApplicationTimedOutError;
declare var NSUserActivityTypeBrowsingWeb: typeof import("ns:native/ios/Foundation").NSUserActivityTypeBrowsingWeb;
declare var NSUserCancelledError: typeof import("ns:native/ios/Foundation").NSUserCancelledError;
declare var NSUserDefaults: typeof import("ns:native/ios/Foundation").NSUserDefaults;
type NSUserDefaults = import("ns:native/ios/Foundation").NSUserDefaults;
declare namespace NSUserDefaults { type Initializers = import("ns:native/ios/Foundation").NSUserDefaults.Initializers; }
declare var NSUserDefaultsDidChangeNotification: typeof import("ns:native/ios/Foundation").NSUserDefaultsDidChangeNotification;
declare var NSUserDefaultsSizeLimitExceededNotification: typeof import("ns:native/ios/Foundation").NSUserDefaultsSizeLimitExceededNotification;
declare function NSUserName(...args: Parameters<typeof import("ns:native/ios/Foundation").NSUserName>): ReturnType<typeof import("ns:native/ios/Foundation").NSUserName>;
declare var NSValidationErrorMaximum: typeof import("ns:native/ios/Foundation").NSValidationErrorMaximum;
declare var NSValidationErrorMinimum: typeof import("ns:native/ios/Foundation").NSValidationErrorMinimum;
declare var NSValue: typeof import("ns:native/ios/Foundation").NSValue;
type NSValue = import("ns:native/ios/Foundation").NSValue;
declare namespace NSValue { type Initializers = import("ns:native/ios/Foundation").NSValue.Initializers; }
declare var NSValueTransformer: typeof import("ns:native/ios/Foundation").NSValueTransformer;
type NSValueTransformer = import("ns:native/ios/Foundation").NSValueTransformer;
declare namespace NSValueTransformer { type Initializers = import("ns:native/ios/Foundation").NSValueTransformer.Initializers; }
declare var NSVolumeEnumerationOptions: typeof import("ns:native/ios/Foundation").NSVolumeEnumerationOptions;
type NSVolumeEnumerationOptions = import("ns:native/ios/Foundation").NSVolumeEnumerationOptions;
declare namespace NSVolumeEnumerationOptions { type SkipHiddenVolumes = import("ns:native/ios/Foundation").NSVolumeEnumerationOptions.SkipHiddenVolumes; type ProduceFileReferenceURLs = import("ns:native/ios/Foundation").NSVolumeEnumerationOptions.ProduceFileReferenceURLs; }
declare var NSWillBecomeMultiThreadedNotification: typeof import("ns:native/ios/Foundation").NSWillBecomeMultiThreadedNotification;
declare var NSWindows95OperatingSystem: typeof import("ns:native/ios/Foundation").NSWindows95OperatingSystem;
declare var NSWindowsCP1250StringEncoding: typeof import("ns:native/ios/Foundation").NSWindowsCP1250StringEncoding;
declare var NSWindowsCP1251StringEncoding: typeof import("ns:native/ios/Foundation").NSWindowsCP1251StringEncoding;
declare var NSWindowsCP1252StringEncoding: typeof import("ns:native/ios/Foundation").NSWindowsCP1252StringEncoding;
declare var NSWindowsCP1253StringEncoding: typeof import("ns:native/ios/Foundation").NSWindowsCP1253StringEncoding;
declare var NSWindowsCP1254StringEncoding: typeof import("ns:native/ios/Foundation").NSWindowsCP1254StringEncoding;
declare var NSWindowsNTOperatingSystem: typeof import("ns:native/ios/Foundation").NSWindowsNTOperatingSystem;
declare var NSWrapCalendarComponents: typeof import("ns:native/ios/Foundation").NSWrapCalendarComponents;
declare var NSXMLParser: typeof import("ns:native/ios/Foundation").NSXMLParser;
type NSXMLParser = import("ns:native/ios/Foundation").NSXMLParser;
declare namespace NSXMLParser { type Initializers = import("ns:native/ios/Foundation").NSXMLParser.Initializers; }
declare var NSXMLParserDelegate: typeof import("ns:native/ios/Foundation").NSXMLParserDelegate;
type NSXMLParserDelegate = import("ns:native/ios/Foundation").NSXMLParserDelegate;
declare var NSXMLParserError: typeof import("ns:native/ios/Foundation").NSXMLParserError;
type NSXMLParserError = import("ns:native/ios/Foundation").NSXMLParserError;
declare namespace NSXMLParserError { type InternalError = import("ns:native/ios/Foundation").NSXMLParserError.InternalError; type OutOfMemoryError = import("ns:native/ios/Foundation").NSXMLParserError.OutOfMemoryError; type DocumentStartError = import("ns:native/ios/Foundation").NSXMLParserError.DocumentStartError; type EmptyDocumentError = import("ns:native/ios/Foundation").NSXMLParserError.EmptyDocumentError; type PrematureDocumentEndError = import("ns:native/ios/Foundation").NSXMLParserError.PrematureDocumentEndError; type InvalidHexCharacterRefError = import("ns:native/ios/Foundation").NSXMLParserError.InvalidHexCharacterRefError; type InvalidDecimalCharacterRefError = import("ns:native/ios/Foundation").NSXMLParserError.InvalidDecimalCharacterRefError; type InvalidCharacterRefError = import("ns:native/ios/Foundation").NSXMLParserError.InvalidCharacterRefError; type InvalidCharacterError = import("ns:native/ios/Foundation").NSXMLParserError.InvalidCharacterError; type CharacterRefAtEOFError = import("ns:native/ios/Foundation").NSXMLParserError.CharacterRefAtEOFError; type CharacterRefInPrologError = import("ns:native/ios/Foundation").NSXMLParserError.CharacterRefInPrologError; type CharacterRefInEpilogError = import("ns:native/ios/Foundation").NSXMLParserError.CharacterRefInEpilogError; type CharacterRefInDTDError = import("ns:native/ios/Foundation").NSXMLParserError.CharacterRefInDTDError; type EntityRefAtEOFError = import("ns:native/ios/Foundation").NSXMLParserError.EntityRefAtEOFError; type EntityRefInPrologError = import("ns:native/ios/Foundation").NSXMLParserError.EntityRefInPrologError; type EntityRefInEpilogError = import("ns:native/ios/Foundation").NSXMLParserError.EntityRefInEpilogError; type EntityRefInDTDError = import("ns:native/ios/Foundation").NSXMLParserError.EntityRefInDTDError; type ParsedEntityRefAtEOFError = import("ns:native/ios/Foundation").NSXMLParserError.ParsedEntityRefAtEOFError; type ParsedEntityRefInPrologError = import("ns:native/ios/Foundation").NSXMLParserError.ParsedEntityRefInPrologError; type ParsedEntityRefInEpilogError = import("ns:native/ios/Foundation").NSXMLParserError.ParsedEntityRefInEpilogError; type ParsedEntityRefInInternalSubsetError = import("ns:native/ios/Foundation").NSXMLParserError.ParsedEntityRefInInternalSubsetError; type EntityReferenceWithoutNameError = import("ns:native/ios/Foundation").NSXMLParserError.EntityReferenceWithoutNameError; type EntityReferenceMissingSemiError = import("ns:native/ios/Foundation").NSXMLParserError.EntityReferenceMissingSemiError; type ParsedEntityRefNoNameError = import("ns:native/ios/Foundation").NSXMLParserError.ParsedEntityRefNoNameError; type ParsedEntityRefMissingSemiError = import("ns:native/ios/Foundation").NSXMLParserError.ParsedEntityRefMissingSemiError; type UndeclaredEntityError = import("ns:native/ios/Foundation").NSXMLParserError.UndeclaredEntityError; type UnparsedEntityError = import("ns:native/ios/Foundation").NSXMLParserError.UnparsedEntityError; type EntityIsExternalError = import("ns:native/ios/Foundation").NSXMLParserError.EntityIsExternalError; type EntityIsParameterError = import("ns:native/ios/Foundation").NSXMLParserError.EntityIsParameterError; type UnknownEncodingError = import("ns:native/ios/Foundation").NSXMLParserError.UnknownEncodingError; type EncodingNotSupportedError = import("ns:native/ios/Foundation").NSXMLParserError.EncodingNotSupportedError; type StringNotStartedError = import("ns:native/ios/Foundation").NSXMLParserError.StringNotStartedError; type StringNotClosedError = import("ns:native/ios/Foundation").NSXMLParserError.StringNotClosedError; type NamespaceDeclarationError = import("ns:native/ios/Foundation").NSXMLParserError.NamespaceDeclarationError; type EntityNotStartedError = import("ns:native/ios/Foundation").NSXMLParserError.EntityNotStartedError; type EntityNotFinishedError = import("ns:native/ios/Foundation").NSXMLParserError.EntityNotFinishedError; type LessThanSymbolInAttributeError = import("ns:native/ios/Foundation").NSXMLParserError.LessThanSymbolInAttributeError; type AttributeNotStartedError = import("ns:native/ios/Foundation").NSXMLParserError.AttributeNotStartedError; type AttributeNotFinishedError = import("ns:native/ios/Foundation").NSXMLParserError.AttributeNotFinishedError; type AttributeHasNoValueError = import("ns:native/ios/Foundation").NSXMLParserError.AttributeHasNoValueError; type AttributeRedefinedError = import("ns:native/ios/Foundation").NSXMLParserError.AttributeRedefinedError; type LiteralNotStartedError = import("ns:native/ios/Foundation").NSXMLParserError.LiteralNotStartedError; type LiteralNotFinishedError = import("ns:native/ios/Foundation").NSXMLParserError.LiteralNotFinishedError; type CommentNotFinishedError = import("ns:native/ios/Foundation").NSXMLParserError.CommentNotFinishedError; type ProcessingInstructionNotStartedError = import("ns:native/ios/Foundation").NSXMLParserError.ProcessingInstructionNotStartedError; type ProcessingInstructionNotFinishedError = import("ns:native/ios/Foundation").NSXMLParserError.ProcessingInstructionNotFinishedError; type NotationNotStartedError = import("ns:native/ios/Foundation").NSXMLParserError.NotationNotStartedError; type NotationNotFinishedError = import("ns:native/ios/Foundation").NSXMLParserError.NotationNotFinishedError; type AttributeListNotStartedError = import("ns:native/ios/Foundation").NSXMLParserError.AttributeListNotStartedError; type AttributeListNotFinishedError = import("ns:native/ios/Foundation").NSXMLParserError.AttributeListNotFinishedError; type MixedContentDeclNotStartedError = import("ns:native/ios/Foundation").NSXMLParserError.MixedContentDeclNotStartedError; type MixedContentDeclNotFinishedError = import("ns:native/ios/Foundation").NSXMLParserError.MixedContentDeclNotFinishedError; type ElementContentDeclNotStartedError = import("ns:native/ios/Foundation").NSXMLParserError.ElementContentDeclNotStartedError; type ElementContentDeclNotFinishedError = import("ns:native/ios/Foundation").NSXMLParserError.ElementContentDeclNotFinishedError; type XMLDeclNotStartedError = import("ns:native/ios/Foundation").NSXMLParserError.XMLDeclNotStartedError; type XMLDeclNotFinishedError = import("ns:native/ios/Foundation").NSXMLParserError.XMLDeclNotFinishedError; type ConditionalSectionNotStartedError = import("ns:native/ios/Foundation").NSXMLParserError.ConditionalSectionNotStartedError; type ConditionalSectionNotFinishedError = import("ns:native/ios/Foundation").NSXMLParserError.ConditionalSectionNotFinishedError; type ExternalSubsetNotFinishedError = import("ns:native/ios/Foundation").NSXMLParserError.ExternalSubsetNotFinishedError; type DOCTYPEDeclNotFinishedError = import("ns:native/ios/Foundation").NSXMLParserError.DOCTYPEDeclNotFinishedError; type MisplacedCDATAEndStringError = import("ns:native/ios/Foundation").NSXMLParserError.MisplacedCDATAEndStringError; type CDATANotFinishedError = import("ns:native/ios/Foundation").NSXMLParserError.CDATANotFinishedError; type MisplacedXMLDeclarationError = import("ns:native/ios/Foundation").NSXMLParserError.MisplacedXMLDeclarationError; type SpaceRequiredError = import("ns:native/ios/Foundation").NSXMLParserError.SpaceRequiredError; type SeparatorRequiredError = import("ns:native/ios/Foundation").NSXMLParserError.SeparatorRequiredError; type NMTOKENRequiredError = import("ns:native/ios/Foundation").NSXMLParserError.NMTOKENRequiredError; type NAMERequiredError = import("ns:native/ios/Foundation").NSXMLParserError.NAMERequiredError; type PCDATARequiredError = import("ns:native/ios/Foundation").NSXMLParserError.PCDATARequiredError; type URIRequiredError = import("ns:native/ios/Foundation").NSXMLParserError.URIRequiredError; type PublicIdentifierRequiredError = import("ns:native/ios/Foundation").NSXMLParserError.PublicIdentifierRequiredError; type LTRequiredError = import("ns:native/ios/Foundation").NSXMLParserError.LTRequiredError; type GTRequiredError = import("ns:native/ios/Foundation").NSXMLParserError.GTRequiredError; type LTSlashRequiredError = import("ns:native/ios/Foundation").NSXMLParserError.LTSlashRequiredError; type EqualExpectedError = import("ns:native/ios/Foundation").NSXMLParserError.EqualExpectedError; type TagNameMismatchError = import("ns:native/ios/Foundation").NSXMLParserError.TagNameMismatchError; type UnfinishedTagError = import("ns:native/ios/Foundation").NSXMLParserError.UnfinishedTagError; type StandaloneValueError = import("ns:native/ios/Foundation").NSXMLParserError.StandaloneValueError; type InvalidEncodingNameError = import("ns:native/ios/Foundation").NSXMLParserError.InvalidEncodingNameError; type CommentContainsDoubleHyphenError = import("ns:native/ios/Foundation").NSXMLParserError.CommentContainsDoubleHyphenError; type InvalidEncodingError = import("ns:native/ios/Foundation").NSXMLParserError.InvalidEncodingError; type ExternalStandaloneEntityError = import("ns:native/ios/Foundation").NSXMLParserError.ExternalStandaloneEntityError; type InvalidConditionalSectionError = import("ns:native/ios/Foundation").NSXMLParserError.InvalidConditionalSectionError; type EntityValueRequiredError = import("ns:native/ios/Foundation").NSXMLParserError.EntityValueRequiredError; type NotWellBalancedError = import("ns:native/ios/Foundation").NSXMLParserError.NotWellBalancedError; type ExtraContentError = import("ns:native/ios/Foundation").NSXMLParserError.ExtraContentError; type InvalidCharacterInEntityError = import("ns:native/ios/Foundation").NSXMLParserError.InvalidCharacterInEntityError; type ParsedEntityRefInInternalError = import("ns:native/ios/Foundation").NSXMLParserError.ParsedEntityRefInInternalError; type EntityRefLoopError = import("ns:native/ios/Foundation").NSXMLParserError.EntityRefLoopError; type EntityBoundaryError = import("ns:native/ios/Foundation").NSXMLParserError.EntityBoundaryError; type InvalidURIError = import("ns:native/ios/Foundation").NSXMLParserError.InvalidURIError; type URIFragmentError = import("ns:native/ios/Foundation").NSXMLParserError.URIFragmentError; type NoDTDError = import("ns:native/ios/Foundation").NSXMLParserError.NoDTDError; type DelegateAbortedParseError = import("ns:native/ios/Foundation").NSXMLParserError.DelegateAbortedParseError; }
declare var NSXMLParserErrorDomain: typeof import("ns:native/ios/Foundation").NSXMLParserErrorDomain;
declare var NSXMLParserExternalEntityResolvingPolicy: typeof import("ns:native/ios/Foundation").NSXMLParserExternalEntityResolvingPolicy;
type NSXMLParserExternalEntityResolvingPolicy = import("ns:native/ios/Foundation").NSXMLParserExternalEntityResolvingPolicy;
declare namespace NSXMLParserExternalEntityResolvingPolicy { type ResolveExternalEntitiesNever = import("ns:native/ios/Foundation").NSXMLParserExternalEntityResolvingPolicy.ResolveExternalEntitiesNever; type ResolveExternalEntitiesNoNetwork = import("ns:native/ios/Foundation").NSXMLParserExternalEntityResolvingPolicy.ResolveExternalEntitiesNoNetwork; type ResolveExternalEntitiesSameOriginOnly = import("ns:native/ios/Foundation").NSXMLParserExternalEntityResolvingPolicy.ResolveExternalEntitiesSameOriginOnly; type ResolveExternalEntitiesAlways = import("ns:native/ios/Foundation").NSXMLParserExternalEntityResolvingPolicy.ResolveExternalEntitiesAlways; }
declare var NSXPCCoder: typeof import("ns:native/ios/Foundation").NSXPCCoder;
type NSXPCCoder = import("ns:native/ios/Foundation").NSXPCCoder;
declare namespace NSXPCCoder { type Initializers = import("ns:native/ios/Foundation").NSXPCCoder.Initializers; }
declare var NSXPCConnection: typeof import("ns:native/ios/Foundation").NSXPCConnection;
type NSXPCConnection = import("ns:native/ios/Foundation").NSXPCConnection;
declare namespace NSXPCConnection { type Initializers = import("ns:native/ios/Foundation").NSXPCConnection.Initializers; }
declare var NSXPCConnectionCodeSigningRequirementFailure: typeof import("ns:native/ios/Foundation").NSXPCConnectionCodeSigningRequirementFailure;
declare var NSXPCConnectionErrorMaximum: typeof import("ns:native/ios/Foundation").NSXPCConnectionErrorMaximum;
declare var NSXPCConnectionErrorMinimum: typeof import("ns:native/ios/Foundation").NSXPCConnectionErrorMinimum;
declare var NSXPCConnectionInterrupted: typeof import("ns:native/ios/Foundation").NSXPCConnectionInterrupted;
declare var NSXPCConnectionInvalid: typeof import("ns:native/ios/Foundation").NSXPCConnectionInvalid;
declare var NSXPCConnectionOptions: typeof import("ns:native/ios/Foundation").NSXPCConnectionOptions;
type NSXPCConnectionOptions = import("ns:native/ios/Foundation").NSXPCConnectionOptions;
declare namespace NSXPCConnectionOptions { type Privileged = import("ns:native/ios/Foundation").NSXPCConnectionOptions.Privileged; }
declare var NSXPCConnectionReplyInvalid: typeof import("ns:native/ios/Foundation").NSXPCConnectionReplyInvalid;
declare var NSXPCInterface: typeof import("ns:native/ios/Foundation").NSXPCInterface;
type NSXPCInterface = import("ns:native/ios/Foundation").NSXPCInterface;
declare namespace NSXPCInterface { type Initializers = import("ns:native/ios/Foundation").NSXPCInterface.Initializers; }
declare var NSXPCListener: typeof import("ns:native/ios/Foundation").NSXPCListener;
type NSXPCListener = import("ns:native/ios/Foundation").NSXPCListener;
declare namespace NSXPCListener { type Initializers = import("ns:native/ios/Foundation").NSXPCListener.Initializers; }
declare var NSXPCListenerDelegate: typeof import("ns:native/ios/Foundation").NSXPCListenerDelegate;
type NSXPCListenerDelegate = import("ns:native/ios/Foundation").NSXPCListenerDelegate;
declare var NSXPCListenerEndpoint: typeof import("ns:native/ios/Foundation").NSXPCListenerEndpoint;
type NSXPCListenerEndpoint = import("ns:native/ios/Foundation").NSXPCListenerEndpoint;
declare namespace NSXPCListenerEndpoint { type Initializers = import("ns:native/ios/Foundation").NSXPCListenerEndpoint.Initializers; }
declare var NSXPCProxyCreating: typeof import("ns:native/ios/Foundation").NSXPCProxyCreating;
type NSXPCProxyCreating = import("ns:native/ios/Foundation").NSXPCProxyCreating;
declare function NSZoneCalloc(...args: Parameters<typeof import("ns:native/ios/Foundation").NSZoneCalloc>): ReturnType<typeof import("ns:native/ios/Foundation").NSZoneCalloc>;
declare function NSZoneFree(...args: Parameters<typeof import("ns:native/ios/Foundation").NSZoneFree>): ReturnType<typeof import("ns:native/ios/Foundation").NSZoneFree>;
declare function NSZoneFromPointer(...args: Parameters<typeof import("ns:native/ios/Foundation").NSZoneFromPointer>): ReturnType<typeof import("ns:native/ios/Foundation").NSZoneFromPointer>;
declare function NSZoneMalloc(...args: Parameters<typeof import("ns:native/ios/Foundation").NSZoneMalloc>): ReturnType<typeof import("ns:native/ios/Foundation").NSZoneMalloc>;
declare function NSZoneName(...args: Parameters<typeof import("ns:native/ios/Foundation").NSZoneName>): ReturnType<typeof import("ns:native/ios/Foundation").NSZoneName>;
declare function NSZoneRealloc(...args: Parameters<typeof import("ns:native/ios/Foundation").NSZoneRealloc>): ReturnType<typeof import("ns:native/ios/Foundation").NSZoneRealloc>;
declare var NS_BigEndian: typeof import("ns:native/ios/Foundation").NS_BigEndian;
declare var NS_LittleEndian: typeof import("ns:native/ios/Foundation").NS_LittleEndian;
declare var NS_UnknownByteOrder: typeof import("ns:native/ios/Foundation").NS_UnknownByteOrder;
declare var _expressionFlags: typeof import("ns:native/ios/Foundation")._expressionFlags;
type _expressionFlags = import("ns:native/ios/Foundation")._expressionFlags;
declare var _predicateFlags: typeof import("ns:native/ios/Foundation")._predicateFlags;
type _predicateFlags = import("ns:native/ios/Foundation")._predicateFlags;

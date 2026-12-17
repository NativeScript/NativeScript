/// <reference path="./ns!CoreAudioTypes.d.ts" />
/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!CoreVideo.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Dispatch.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/CoreMedia" {
import type * as interop from "ns:interop";
import { AudioBufferList, AudioChannelLayout, AudioFormatListItem, AudioStreamBasicDescription, AudioStreamPacketDescription } from "ns:native/ios/CoreAudioTypes";
import { CFComparisonResult, CFRange, CGRect, CGSize } from "ns:native/ios/CoreFoundation";
import { OS_dispatch_source } from "ns:native/ios/Dispatch";
import { NSArray, NSData, NSDictionary, NSTimer } from "ns:native/ios/Foundation";
import { NSObject } from "ns:native/ios/ObjectiveC";
export * from "ns:native/ios/CoreVideo";
export { getopt } from "ns:native/ios/Darwin";
export { mknod } from "ns:native/ios/Darwin";
export { optarg } from "ns:native/ios/Darwin";
export { opterr } from "ns:native/ios/Darwin";
export { optind } from "ns:native/ios/Darwin";
export { optopt } from "ns:native/ios/Darwin";
export { optreset } from "ns:native/ios/Darwin";
export { swab } from "ns:native/ios/_DarwinFoundation2";
export { timezone } from "ns:native/ios/Darwin";

/**
 * @since 6.0
 */
export function CMAudioClockCreate(allocator: any | null, clockOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 8.0
 */
export function CMAudioFormatDescriptionCopyAsBigEndianSoundDescriptionBlockBuffer(allocator: any | null, audioFormatDescription: any, flavor: string | null, blockBufferOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 4.0
 */
export function CMAudioFormatDescriptionCreate(allocator: any | null, asbd: interop.Pointer | interop.Reference<AudioStreamBasicDescription> | ArrayBufferLike | ArrayBufferView, layoutSize: number, layout: interop.Pointer | interop.Reference<AudioChannelLayout> | ArrayBufferLike | ArrayBufferView | null, magicCookieSize: number, magicCookie: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, extensions: NSDictionary<any, any> | null, formatDescriptionOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 8.0
 */
export function CMAudioFormatDescriptionCreateFromBigEndianSoundDescriptionBlockBuffer(allocator: any | null, soundDescriptionBlockBuffer: any, flavor: string | null, formatDescriptionOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 8.0
 */
export function CMAudioFormatDescriptionCreateFromBigEndianSoundDescriptionData(allocator: any | null, soundDescriptionData: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number, flavor: string | null, formatDescriptionOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 4.0
 */
export function CMAudioFormatDescriptionCreateSummary(allocator: any | null, formatDescriptionArray: NSArray<any> | any[], flags: number, formatDescriptionOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 4.0
 */
export function CMAudioFormatDescriptionEqual(formatDescription: any, otherFormatDescription: any, equalityMask: number, equalityMaskOut: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 4.0
 */
export function CMAudioFormatDescriptionGetChannelLayout(desc: any, sizeOut: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<AudioChannelLayout> | null;

/**
 * @since 4.0
 */
export function CMAudioFormatDescriptionGetFormatList(desc: any, sizeOut: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<AudioFormatListItem> | null;

/**
 * @since 4.0
 */
export function CMAudioFormatDescriptionGetMagicCookie(desc: any, sizeOut: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 4.0
 */
export function CMAudioFormatDescriptionGetMostCompatibleFormat(desc: any): interop.Pointer | interop.Reference<AudioFormatListItem> | null;

/**
 * @since 4.0
 */
export function CMAudioFormatDescriptionGetRichestDecodableFormat(desc: any): interop.Pointer | interop.Reference<AudioFormatListItem> | null;

/**
 * @since 4.0
 */
export function CMAudioFormatDescriptionGetStreamBasicDescription(desc: any): interop.Pointer | interop.Reference<AudioStreamBasicDescription> | null;

/**
 * @since 8.0
 */
export function CMAudioSampleBufferCreateReadyWithPacketDescriptions(allocator: any | null, dataBuffer: any, formatDescription: any, numSamples: number, presentationTimeStamp: CMTime, packetDescriptions: interop.Pointer | interop.Reference<AudioStreamPacketDescription> | ArrayBufferLike | ArrayBufferView | null, sampleBufferOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 4.0
 */
export function CMAudioSampleBufferCreateWithPacketDescriptions(allocator: any | null, dataBuffer: any | null, dataReady: boolean, makeDataReadyCallback: interop.FunctionReference<(p1: any, p2: interop.Pointer | interop.Reference<any> | null) => number> | null, makeDataReadyRefcon: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, formatDescription: any, numSamples: number, presentationTimeStamp: CMTime, packetDescriptions: interop.Pointer | interop.Reference<AudioStreamPacketDescription> | ArrayBufferLike | ArrayBufferView | null, sampleBufferOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 12.2
 */
export function CMAudioSampleBufferCreateWithPacketDescriptionsAndMakeDataReadyHandler(allocator: any | null, dataBuffer: any | null, dataReady: boolean, formatDescription: any, numSamples: number, presentationTimeStamp: CMTime, packetDescriptions: interop.Pointer | interop.Reference<AudioStreamPacketDescription> | ArrayBufferLike | ArrayBufferView | null, sampleBufferOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView, makeDataReadyHandler: (p1: any) => number | null): number;

/**
 * @since 4.0
 */
export function CMBlockBufferAccessDataBytes(theBuffer: any, offset: number, length: number, temporaryBlock: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, returnedPointerOut: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 4.0
 */
export function CMBlockBufferAppendBufferReference(theBuffer: any, targetBBuf: any, offsetToData: number, dataLength: number, flags: number): number;

/**
 * @since 4.0
 */
export function CMBlockBufferAppendMemoryBlock(theBuffer: any, memoryBlock: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, blockLength: number, blockAllocator: any | null, customBlockSource: interop.Pointer | interop.Reference<CMBlockBufferCustomBlockSource> | ArrayBufferLike | ArrayBufferView | null, offsetToData: number, dataLength: number, flags: number): number;

/**
 * @since 4.0
 */
export function CMBlockBufferAssureBlockMemory(theBuffer: any): number;

/**
 * @since 4.0
 */
export function CMBlockBufferCopyDataBytes(theSourceBuffer: any, offsetToData: number, dataLength: number, destination: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 4.0
 */
export function CMBlockBufferCreateContiguous(structureAllocator: any | null, sourceBuffer: any, blockAllocator: any | null, customBlockSource: interop.Pointer | interop.Reference<CMBlockBufferCustomBlockSource> | ArrayBufferLike | ArrayBufferView | null, offsetToData: number, dataLength: number, flags: number, blockBufferOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 4.0
 */
export function CMBlockBufferCreateEmpty(structureAllocator: any | null, subBlockCapacity: number, flags: number, blockBufferOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 4.0
 */
export function CMBlockBufferCreateWithBufferReference(structureAllocator: any | null, bufferReference: any, offsetToData: number, dataLength: number, flags: number, blockBufferOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 4.0
 */
export function CMBlockBufferCreateWithMemoryBlock(structureAllocator: any | null, memoryBlock: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, blockLength: number, blockAllocator: any | null, customBlockSource: interop.Pointer | interop.Reference<CMBlockBufferCustomBlockSource> | ArrayBufferLike | ArrayBufferView | null, offsetToData: number, dataLength: number, flags: number, blockBufferOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

export interface CMBlockBufferCustomBlockSource {
	version: number;
	AllocateBlock: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: number) => interop.Pointer | interop.Reference<any> | null> | null;
	FreeBlock: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number) => void> | null;
	refCon: interop.Pointer | interop.Reference<any> | null;
}
export var CMBlockBufferCustomBlockSource: interop.StructType<CMBlockBufferCustomBlockSource>;

/**
 * @since 4.0
 */
export function CMBlockBufferFillDataBytes(fillByte: number, destinationBuffer: any, offsetIntoDestination: number, dataLength: number): number;

/**
 * @since 4.0
 */
export function CMBlockBufferGetDataLength(theBuffer: any): number;

/**
 * @since 4.0
 */
export function CMBlockBufferGetDataPointer(theBuffer: any, offset: number, lengthAtOffsetOut: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, totalLengthOut: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, dataPointerOut: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null | null> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 4.0
 */
export function CMBlockBufferGetTypeID(): number;

/**
 * @since 4.0
 */
export function CMBlockBufferIsEmpty(theBuffer: any): boolean;

/**
 * @since 4.0
 */
export function CMBlockBufferIsRangeContiguous(theBuffer: any, offset: number, length: number): boolean;

/**
 * @since 4.0
 */
export function CMBlockBufferReplaceDataBytes(sourceBytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, destinationBuffer: any, offsetIntoDestination: number, dataLength: number): number;

export interface CMBufferCallbacks {
	version: number;
	refcon: interop.Pointer | interop.Reference<any> | null;
	getDecodeTimeStamp: interop.FunctionReference<(p1: any, p2: interop.Pointer | interop.Reference<any> | null) => CMTime> | null;
	getPresentationTimeStamp: interop.FunctionReference<(p1: any, p2: interop.Pointer | interop.Reference<any> | null) => CMTime> | null;
	getDuration: interop.FunctionReference<(p1: any, p2: interop.Pointer | interop.Reference<any> | null) => CMTime>;
	isDataReady: interop.FunctionReference<(p1: any, p2: interop.Pointer | interop.Reference<any> | null) => boolean> | null;
	compare: interop.FunctionReference<(p1: any, p2: any, p3: interop.Pointer | interop.Reference<any> | null) => CFComparisonResult> | null;
	dataBecameReadyNotification: string | null;
	getSize: interop.FunctionReference<(p1: any, p2: interop.Pointer | interop.Reference<any> | null) => number> | null;
}
export var CMBufferCallbacks: interop.StructType<CMBufferCallbacks>;

export interface CMBufferHandlers {
	version: number;
	getDecodeTimeStamp: (p1: any) => CMTime | null;
	getPresentationTimeStamp: (p1: any) => CMTime | null;
	getDuration: (p1: any) => CMTime;
	isDataReady: (p1: any) => boolean | null;
	compare: (p1: any, p2: any) => CFComparisonResult | null;
	dataBecameReadyNotification: string | null;
	getSize: (p1: any) => number | null;
}
export var CMBufferHandlers: interop.StructType<CMBufferHandlers>;

/**
 * @since 4.0
 */
export function CMBufferQueueCallForEachBuffer(queue: any, callback: interop.FunctionReference<(p1: any, p2: interop.Pointer | interop.Reference<any> | null) => number>, refcon: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 4.0
 */
export function CMBufferQueueContainsEndOfData(queue: any): boolean;

/**
 * @since 17.0
 */
export function CMBufferQueueCopyHead(queue: any): any | null;

/**
 * @since 4.0
 */
export function CMBufferQueueCreate(allocator: any | null, capacity: number, callbacks: interop.Pointer | interop.Reference<CMBufferCallbacks> | ArrayBufferLike | ArrayBufferView, queueOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 12.2
 */
export function CMBufferQueueCreateWithHandlers(allocator: any | null, capacity: number, handlers: interop.Pointer | interop.Reference<CMBufferHandlers> | ArrayBufferLike | ArrayBufferView, queueOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 4.0
 */
export function CMBufferQueueDequeueAndRetain(queue: any): any | null;

/**
 * @since 4.0
 */
export function CMBufferQueueDequeueIfDataReadyAndRetain(queue: any): any | null;

/**
 * @since 4.0
 */
export function CMBufferQueueEnqueue(queue: any, buf: any): number;

/**
 * @since 4.0
 */
export function CMBufferQueueGetBufferCount(queue: any): number;

/**
 * @since 4.3
 */
export function CMBufferQueueGetCallbacksForSampleBuffersSortedByOutputPTS(): interop.Pointer | interop.Reference<CMBufferCallbacks> | null;

/**
 * @since 4.0
 */
export function CMBufferQueueGetCallbacksForUnsortedSampleBuffers(): interop.Pointer | interop.Reference<CMBufferCallbacks> | null;

/**
 * @since 4.0
 */
export function CMBufferQueueGetDuration(queue: any): CMTime;

/**
 * @since 4.0
 */
export function CMBufferQueueGetEndPresentationTimeStamp(queue: any): CMTime;

/**
 * @since 4.0
 */
export function CMBufferQueueGetFirstDecodeTimeStamp(queue: any): CMTime;

/**
 * @since 4.0
 */
export function CMBufferQueueGetFirstPresentationTimeStamp(queue: any): CMTime;

/**
 * @since 4.0
 * @deprecated 18.0
 */
export function CMBufferQueueGetHead(queue: any): any | null;

/**
 * @since 4.0
 */
export function CMBufferQueueGetMaxPresentationTimeStamp(queue: any): CMTime;

/**
 * @since 4.0
 */
export function CMBufferQueueGetMinDecodeTimeStamp(queue: any): CMTime;

/**
 * @since 4.0
 */
export function CMBufferQueueGetMinPresentationTimeStamp(queue: any): CMTime;

/**
 * @since 7.1
 */
export function CMBufferQueueGetTotalSize(queue: any): number;

/**
 * @since 4.0
 */
export function CMBufferQueueGetTypeID(): number;

/**
 * @since 4.0
 */
export function CMBufferQueueInstallTrigger(queue: any, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void> | null, refcon: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, condition: number, time: CMTime, triggerTokenOut: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 12.2
 */
export function CMBufferQueueInstallTriggerHandler(queue: any, condition: number, time: CMTime, triggerTokenOut: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, handler: (p1: interop.Pointer | interop.Reference<any> | null) => void | null): number;

/**
 * @since 12.2
 */
export function CMBufferQueueInstallTriggerHandlerWithIntegerThreshold(queue: any, condition: number, threshold: number, triggerTokenOut: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, handler: (p1: interop.Pointer | interop.Reference<any> | null) => void | null): number;

/**
 * @since 4.0
 */
export function CMBufferQueueInstallTriggerWithIntegerThreshold(queue: any, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void> | null, refcon: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, condition: number, threshold: number, triggerTokenOut: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 4.0
 */
export function CMBufferQueueIsAtEndOfData(queue: any): boolean;

/**
 * @since 4.0
 */
export function CMBufferQueueIsEmpty(queue: any): boolean;

/**
 * @since 4.0
 */
export function CMBufferQueueMarkEndOfData(queue: any): number;

/**
 * @since 4.0
 */
export function CMBufferQueueRemoveTrigger(queue: any, triggerToken: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 4.0
 */
export function CMBufferQueueReset(queue: any): number;

/**
 * @since 4.0
 */
export function CMBufferQueueResetWithCallback(queue: any, callback: interop.FunctionReference<(p1: any, p2: interop.Pointer | interop.Reference<any> | null) => void>, refcon: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 4.0
 */
export function CMBufferQueueSetValidationCallback(queue: any, callback: interop.FunctionReference<(p1: any, p2: any, p3: interop.Pointer | interop.Reference<any> | null) => number>, refcon: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 12.2
 */
export function CMBufferQueueSetValidationHandler(queue: any, handler: (p1: any, p2: any) => number): number;

/**
 * @since 4.0
 */
export function CMBufferQueueTestTrigger(queue: any, triggerToken: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): boolean;

/**
 * @since 6.0
 */
export function CMClockConvertHostTimeToSystemUnits(hostTime: CMTime): number;

/**
 * @since 6.0
 */
export function CMClockGetAnchorTime(clock: any, clockTimeOut: interop.Pointer | interop.Reference<CMTime> | ArrayBufferLike | ArrayBufferView, referenceClockTimeOut: interop.Pointer | interop.Reference<CMTime> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 6.0
 */
export function CMClockGetHostTimeClock(): any;

/**
 * @since 27.0
 */
export function CMClockGetPreferredStartTimePattern(clock: any, outClockStartTime: interop.Pointer | interop.Reference<CMTime> | ArrayBufferLike | ArrayBufferView | null, outHostClockStartTime: interop.Pointer | interop.Reference<CMTime> | ArrayBufferLike | ArrayBufferView | null, outDeltaBetweenPreferredStartTimes: interop.Pointer | interop.Reference<CMTime> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 6.0
 */
export function CMClockGetTime(clock: any): CMTime;

/**
 * @since 6.0
 */
export function CMClockGetTypeID(): number;

/**
 * @since 27.0
 */
export function CMClockImplementsGetPreferredStartTimePattern(clock: any): boolean;

/**
 * @since 6.0
 */
export function CMClockInvalidate(clock: any): void;

/**
 * @since 6.0
 */
export function CMClockMakeHostTimeFromSystemUnits(hostTime: number): CMTime;

/**
 * @since 6.0
 */
export function CMClockMightDrift(clock: any, otherClock: any): boolean;

/**
 * @since 8.0
 */
export function CMClosedCaptionFormatDescriptionCopyAsBigEndianClosedCaptionDescriptionBlockBuffer(allocator: any | null, closedCaptionFormatDescription: any, flavor: string | null, blockBufferOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 8.0
 */
export function CMClosedCaptionFormatDescriptionCreateFromBigEndianClosedCaptionDescriptionBlockBuffer(allocator: any | null, closedCaptionDescriptionBlockBuffer: any, flavor: string | null, formatDescriptionOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 8.0
 */
export function CMClosedCaptionFormatDescriptionCreateFromBigEndianClosedCaptionDescriptionData(allocator: any | null, closedCaptionDescriptionData: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number, flavor: string | null, formatDescriptionOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 4.0
 */
export function CMCopyDictionaryOfAttachments(allocator: any | null, target: any, attachmentMode: number): NSDictionary<any, any> | null;

/**
 * @since 8.0
 */
export function CMDoesBigEndianSoundDescriptionRequireLegacyCBRSampleTableLayout(soundDescriptionBlockBuffer: any, flavor: string | null): boolean;

/**
 * @since 4.0
 */
export function CMFormatDescriptionCreate(allocator: any | null, mediaType: number, mediaSubType: number, extensions: NSDictionary<any, any> | null, formatDescriptionOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 4.0
 */
export function CMFormatDescriptionEqual(formatDescription: any | null, otherFormatDescription: any | null): boolean;

/**
 * @since 4.3
 */
export function CMFormatDescriptionEqualIgnoringExtensionKeys(formatDescription: any | null, otherFormatDescription: any | null, formatDescriptionExtensionKeysToIgnore: any | null, sampleDescriptionExtensionAtomKeysToIgnore: any | null): boolean;

/**
 * @since 4.0
 */
export function CMFormatDescriptionGetExtension(desc: any, extensionKey: string): any | null;

/**
 * @since 4.0
 */
export function CMFormatDescriptionGetExtensions(desc: any): NSDictionary<any, any> | null;

/**
 * @since 4.0
 */
export function CMFormatDescriptionGetMediaSubType(desc: any): number;

/**
 * @since 4.0
 */
export function CMFormatDescriptionGetMediaType(desc: any): number;

/**
 * @since 4.0
 */
export function CMFormatDescriptionGetTypeID(): number;

/**
 * @since 4.0
 */
export function CMGetAttachment(target: any, key: string, attachmentModeOut: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): any | null;

/**
 * @since 6.0
 */
export function CMMemoryPoolCreate(options: NSDictionary<any, any> | null): any;

/**
 * @since 6.0
 */
export function CMMemoryPoolFlush(pool: any): void;

/**
 * @since 6.0
 */
export function CMMemoryPoolGetAllocator(pool: any): any;

/**
 * @since 6.0
 */
export function CMMemoryPoolGetTypeID(): number;

/**
 * @since 6.0
 */
export function CMMemoryPoolInvalidate(pool: any): void;

/**
 * @since 8.0
 */
export function CMMetadataCreateIdentifierForKeyAndKeySpace(allocator: any | null, key: any, keySpace: string, identifierOut: interop.Pointer | interop.Reference<string | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 8.0
 */
export function CMMetadataCreateKeyFromIdentifier(allocator: any | null, identifier: string, keyOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 8.0
 */
export function CMMetadataCreateKeyFromIdentifierAsCFData(allocator: any | null, identifier: string, keyOut: interop.Pointer | interop.Reference<NSData | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 8.0
 */
export function CMMetadataCreateKeySpaceFromIdentifier(allocator: any | null, identifier: string, keySpaceOut: interop.Pointer | interop.Reference<string | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 8.0
 */
export function CMMetadataDataTypeRegistryDataTypeConformsToDataType(dataType: string, conformsToDataType: string): boolean;

/**
 * @since 8.0
 */
export function CMMetadataDataTypeRegistryDataTypeIsBaseDataType(dataType: string): boolean;

/**
 * @since 8.0
 */
export function CMMetadataDataTypeRegistryDataTypeIsRegistered(dataType: string): boolean;

/**
 * @since 8.0
 */
export function CMMetadataDataTypeRegistryGetBaseDataTypeForConformingDataType(dataType: string): string;

/**
 * @since 8.0
 */
export function CMMetadataDataTypeRegistryGetBaseDataTypes(): NSArray<any> | null;

/**
 * @since 8.0
 */
export function CMMetadataDataTypeRegistryGetConformingDataTypes(dataType: string): NSArray<any>;

/**
 * @since 8.0
 */
export function CMMetadataDataTypeRegistryGetDataTypeDescription(dataType: string): string;

/**
 * @since 8.0
 */
export function CMMetadataDataTypeRegistryRegisterDataType(dataType: string, description: string, conformingDataTypes: NSArray<any> | any[]): number;

/**
 * @since 8.0
 */
export function CMMetadataFormatDescriptionCopyAsBigEndianMetadataDescriptionBlockBuffer(allocator: any | null, metadataFormatDescription: any, flavor: string | null, blockBufferOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 8.0
 */
export function CMMetadataFormatDescriptionCreateByMergingMetadataFormatDescriptions(allocator: any | null, sourceDescription: any, otherSourceDescription: any, formatDescriptionOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 8.0
 */
export function CMMetadataFormatDescriptionCreateFromBigEndianMetadataDescriptionBlockBuffer(allocator: any | null, metadataDescriptionBlockBuffer: any, flavor: string | null, formatDescriptionOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 8.0
 */
export function CMMetadataFormatDescriptionCreateFromBigEndianMetadataDescriptionData(allocator: any | null, metadataDescriptionData: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number, flavor: string | null, formatDescriptionOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 4.0
 */
export function CMMetadataFormatDescriptionCreateWithKeys(allocator: any | null, metadataType: number, keys: NSArray<any> | any[] | null, formatDescriptionOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 8.0
 */
export function CMMetadataFormatDescriptionCreateWithMetadataFormatDescriptionAndMetadataSpecifications(allocator: any | null, sourceDescription: any, metadataSpecifications: NSArray<any> | any[], formatDescriptionOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 8.0
 */
export function CMMetadataFormatDescriptionCreateWithMetadataSpecifications(allocator: any | null, metadataType: number, metadataSpecifications: NSArray<any> | any[], formatDescriptionOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 8.0
 */
export function CMMetadataFormatDescriptionGetIdentifiers(desc: any): NSArray<any> | null;

/**
 * @since 4.0
 */
export function CMMetadataFormatDescriptionGetKeyWithLocalID(desc: any, localKeyID: number): NSDictionary<any, any> | null;

/**
 * @since 4.0
 */
export function CMMuxedFormatDescriptionCreate(allocator: any | null, muxType: number, extensions: NSDictionary<any, any> | null, formatDescriptionOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 17.0
 */
export const enum CMPackingType {

	kCMPackingType_None = 1852796517,

	kCMPackingType_SideBySide = 1936286821,

	kCMPackingType_OverUnder = 1870030194
}

/**
 * @since 17.0
 */
export const enum CMProjectionType {

	kCMProjectionType_Rectangular = 1919247220,

	kCMProjectionType_Equirectangular = 1701934441,

	kCMProjectionType_HalfEquirectangular = 1751478645,

	kCMProjectionType_Fisheye = 1718186856,

	kCMProjectionType_ParametricImmersive = 1886546285
}

/**
 * @since 4.0
 */
export function CMPropagateAttachments(source: any, destination: any): void;

/**
 * @since 4.0
 */
export function CMRemoveAllAttachments(target: any): void;

/**
 * @since 4.0
 */
export function CMRemoveAttachment(target: any, key: string): void;

/**
 * @since 8.0
 */
export function CMSampleBufferCallBlockForEachSample(sbuf: any, handler: (p1: any, p2: number) => number): number;

/**
 * @since 4.0
 */
export function CMSampleBufferCallForEachSample(sbuf: any, callback: interop.FunctionReference<(p1: any, p2: number, p3: interop.Pointer | interop.Reference<any> | null) => number>, refcon: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 7.0
 */
export function CMSampleBufferCopyPCMDataIntoAudioBufferList(sbuf: any, frameOffset: number, numFrames: number, bufferList: interop.Pointer | interop.Reference<AudioBufferList> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 4.0
 */
export function CMSampleBufferCopySampleBufferForRange(allocator: any | null, sbuf: any, sampleRange: CFRange, sampleBufferOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 4.0
 */
export function CMSampleBufferCreate(allocator: any | null, dataBuffer: any | null, dataReady: boolean, makeDataReadyCallback: interop.FunctionReference<(p1: any, p2: interop.Pointer | interop.Reference<any> | null) => number> | null, makeDataReadyRefcon: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, formatDescription: any | null, numSamples: number, numSampleTimingEntries: number, sampleTimingArray: interop.Pointer | interop.Reference<CMSampleTimingInfo> | ArrayBufferLike | ArrayBufferView | null, numSampleSizeEntries: number, sampleSizeArray: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, sampleBufferOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 4.0
 */
export function CMSampleBufferCreateCopy(allocator: any | null, sbuf: any, sampleBufferOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 4.0
 */
export function CMSampleBufferCreateCopyWithNewTiming(allocator: any | null, originalSBuf: any, numSampleTimingEntries: number, sampleTimingArray: interop.Pointer | interop.Reference<CMSampleTimingInfo> | ArrayBufferLike | ArrayBufferView | null, sampleBufferOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 4.0
 */
export function CMSampleBufferCreateForImageBuffer(allocator: any | null, imageBuffer: any, dataReady: boolean, makeDataReadyCallback: interop.FunctionReference<(p1: any, p2: interop.Pointer | interop.Reference<any> | null) => number> | null, makeDataReadyRefcon: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, formatDescription: any, sampleTiming: interop.Pointer | interop.Reference<CMSampleTimingInfo> | ArrayBufferLike | ArrayBufferView, sampleBufferOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 12.2
 */
export function CMSampleBufferCreateForImageBufferWithMakeDataReadyHandler(allocator: any | null, imageBuffer: any, dataReady: boolean, formatDescription: any, sampleTiming: interop.Pointer | interop.Reference<CMSampleTimingInfo> | ArrayBufferLike | ArrayBufferView, sampleBufferOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView, makeDataReadyHandler: (p1: any) => number | null): number;

/**
 * @since 17.0
 */
export function CMSampleBufferCreateForTaggedBufferGroup(allocator: any | null, taggedBufferGroup: any, sbufPTS: CMTime, sbufDuration: CMTime, formatDescription: any, sBufOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 8.0
 */
export function CMSampleBufferCreateReady(allocator: any | null, dataBuffer: any | null, formatDescription: any | null, numSamples: number, numSampleTimingEntries: number, sampleTimingArray: interop.Pointer | interop.Reference<CMSampleTimingInfo> | ArrayBufferLike | ArrayBufferView | null, numSampleSizeEntries: number, sampleSizeArray: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, sampleBufferOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 8.0
 */
export function CMSampleBufferCreateReadyWithImageBuffer(allocator: any | null, imageBuffer: any, formatDescription: any, sampleTiming: interop.Pointer | interop.Reference<CMSampleTimingInfo> | ArrayBufferLike | ArrayBufferView, sampleBufferOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 12.2
 */
export function CMSampleBufferCreateWithMakeDataReadyHandler(allocator: any | null, dataBuffer: any | null, dataReady: boolean, formatDescription: any | null, numSamples: number, numSampleTimingEntries: number, sampleTimingArray: interop.Pointer | interop.Reference<CMSampleTimingInfo> | ArrayBufferLike | ArrayBufferView | null, numSampleSizeEntries: number, sampleSizeArray: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, sampleBufferOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView, makeDataReadyHandler: (p1: any) => number | null): number;

/**
 * @since 4.0
 */
export function CMSampleBufferDataIsReady(sbuf: any): boolean;

/**
 * @since 4.0
 */
export function CMSampleBufferGetAudioBufferListWithRetainedBlockBuffer(sbuf: any, bufferListSizeNeededOut: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, bufferListOut: interop.Pointer | interop.Reference<AudioBufferList> | ArrayBufferLike | ArrayBufferView | null, bufferListSize: number, blockBufferStructureAllocator: any | null, blockBufferBlockAllocator: any | null, flags: number, blockBufferOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 4.0
 */
export function CMSampleBufferGetAudioStreamPacketDescriptions(sbuf: any, packetDescriptionsSize: number, packetDescriptionsOut: interop.Pointer | interop.Reference<AudioStreamPacketDescription> | ArrayBufferLike | ArrayBufferView | null, packetDescriptionsSizeNeededOut: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 4.0
 */
export function CMSampleBufferGetAudioStreamPacketDescriptionsPtr(sbuf: any, packetDescriptionsPointerOut: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<AudioStreamPacketDescription> | null> | ArrayBufferLike | ArrayBufferView | null, packetDescriptionsSizeOut: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 4.0
 */
export function CMSampleBufferGetDataBuffer(sbuf: any): any | null;

/**
 * @since 4.0
 */
export function CMSampleBufferGetDecodeTimeStamp(sbuf: any): CMTime;

/**
 * @since 4.0
 */
export function CMSampleBufferGetDuration(sbuf: any): CMTime;

/**
 * @since 4.0
 */
export function CMSampleBufferGetFormatDescription(sbuf: any): any | null;

/**
 * @since 4.0
 */
export function CMSampleBufferGetImageBuffer(sbuf: any): any | null;

/**
 * @since 4.0
 */
export function CMSampleBufferGetNumSamples(sbuf: any): number;

/**
 * @since 4.0
 */
export function CMSampleBufferGetOutputDecodeTimeStamp(sbuf: any): CMTime;

/**
 * @since 4.0
 */
export function CMSampleBufferGetOutputDuration(sbuf: any): CMTime;

/**
 * @since 4.0
 */
export function CMSampleBufferGetOutputPresentationTimeStamp(sbuf: any): CMTime;

/**
 * @since 4.0
 */
export function CMSampleBufferGetOutputSampleTimingInfoArray(sbuf: any, timingArrayEntries: number, timingArrayOut: interop.Pointer | interop.Reference<CMSampleTimingInfo> | ArrayBufferLike | ArrayBufferView | null, timingArrayEntriesNeededOut: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 4.0
 */
export function CMSampleBufferGetPresentationTimeStamp(sbuf: any): CMTime;

/**
 * @since 4.0
 */
export function CMSampleBufferGetSampleAttachmentsArray(sbuf: any, createIfNecessary: boolean): NSArray<any> | null;

/**
 * @since 4.0
 */
export function CMSampleBufferGetSampleSize(sbuf: any, sampleIndex: number): number;

/**
 * @since 4.0
 */
export function CMSampleBufferGetSampleSizeArray(sbuf: any, sizeArrayEntries: number, sizeArrayOut: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, sizeArrayEntriesNeededOut: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 4.0
 */
export function CMSampleBufferGetSampleTimingInfo(sbuf: any, sampleIndex: number, timingInfoOut: interop.Pointer | interop.Reference<CMSampleTimingInfo> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 4.0
 */
export function CMSampleBufferGetSampleTimingInfoArray(sbuf: any, numSampleTimingEntries: number, timingArrayOut: interop.Pointer | interop.Reference<CMSampleTimingInfo> | ArrayBufferLike | ArrayBufferView | null, timingArrayEntriesNeededOut: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 17.0
 */
export function CMSampleBufferGetTaggedBufferGroup(sbuf: any): any | null;

/**
 * @since 4.0
 */
export function CMSampleBufferGetTotalSampleSize(sbuf: any): number;

/**
 * @since 4.0
 */
export function CMSampleBufferGetTypeID(): number;

/**
 * @since 8.0
 */
export function CMSampleBufferHasDataFailed(sbuf: any, statusOut: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 4.0
 */
export function CMSampleBufferInvalidate(sbuf: any): number;

/**
 * @since 4.0
 */
export function CMSampleBufferIsValid(sbuf: any): boolean;

/**
 * @since 4.0
 */
export function CMSampleBufferMakeDataReady(sbuf: any): number;

/**
 * @since 4.0
 */
export function CMSampleBufferSetDataBuffer(sbuf: any, dataBuffer: any): number;

/**
 * @since 4.0
 */
export function CMSampleBufferSetDataBufferFromAudioBufferList(sbuf: any, blockBufferStructureAllocator: any | null, blockBufferBlockAllocator: any | null, flags: number, bufferList: interop.Pointer | interop.Reference<AudioBufferList> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 8.0
 */
export function CMSampleBufferSetDataFailed(sbuf: any, status: number): number;

/**
 * @since 4.0
 */
export function CMSampleBufferSetDataReady(sbuf: any): number;

/**
 * @since 4.0
 */
export function CMSampleBufferSetInvalidateCallback(sbuf: any, invalidateCallback: interop.FunctionReference<(p1: any, p2: number) => void>, invalidateRefCon: number): number;

/**
 * @since 8.0
 */
export function CMSampleBufferSetInvalidateHandler(sbuf: any, invalidateHandler: (p1: any) => void): number;

/**
 * @since 4.0
 */
export function CMSampleBufferSetOutputPresentationTimeStamp(sbuf: any, outputPresentationTimeStamp: CMTime): number;

/**
 * @since 4.0
 */
export function CMSampleBufferTrackDataReadiness(sbuf: any, sampleBufferToTrack: any): number;

export interface CMSampleTimingInfo {
	duration: CMTime;
	presentationTimeStamp: CMTime;
	decodeTimeStamp: CMTime;
}
export var CMSampleTimingInfo: interop.StructType<CMSampleTimingInfo>;

/**
 * @since 4.0
 */
export function CMSetAttachment(target: any, key: string, value: any | null, attachmentMode: number): void;

/**
 * @since 4.0
 */
export function CMSetAttachments(target: any, theAttachments: NSDictionary<any, any>, attachmentMode: number): void;

/**
 * @since 5.0
 */
export function CMSimpleQueueCreate(allocator: any | null, capacity: number, queueOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 */
export function CMSimpleQueueDequeue(queue: any): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 5.0
 */
export function CMSimpleQueueEnqueue(queue: any, element: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 */
export function CMSimpleQueueGetCapacity(queue: any): number;

/**
 * @since 5.0
 */
export function CMSimpleQueueGetCount(queue: any): number;

/**
 * @since 5.0
 */
export function CMSimpleQueueGetHead(queue: any): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 5.0
 */
export function CMSimpleQueueGetTypeID(): number;

/**
 * @since 5.0
 */
export function CMSimpleQueueReset(queue: any): number;

/**
 * @since 17.0
 */
export const enum CMStereoViewComponents {

	kCMStereoView_None = 0,

	kCMStereoView_LeftEye = 1,

	kCMStereoView_RightEye = 2
}

/**
 * @since 17.0
 */
export const enum CMStereoViewInterpretationOptions {

	kCMStereoViewInterpretation_Default = 0,

	kCMStereoViewInterpretation_StereoOrderReversed = 1,

	kCMStereoViewInterpretation_AdditionalViews = 2
}

/**
 * @since 8.0
 */
export function CMSwapBigEndianClosedCaptionDescriptionToHost(closedCaptionDescriptionData: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, closedCaptionDescriptionSize: number): number;

/**
 * @since 8.0
 */
export function CMSwapBigEndianImageDescriptionToHost(imageDescriptionData: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, imageDescriptionSize: number): number;

/**
 * @since 8.0
 */
export function CMSwapBigEndianMetadataDescriptionToHost(metadataDescriptionData: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, metadataDescriptionSize: number): number;

/**
 * @since 8.0
 */
export function CMSwapBigEndianSoundDescriptionToHost(soundDescriptionData: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, soundDescriptionSize: number): number;

/**
 * @since 8.0
 */
export function CMSwapBigEndianTextDescriptionToHost(textDescriptionData: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, textDescriptionSize: number): number;

/**
 * @since 8.0
 */
export function CMSwapBigEndianTimeCodeDescriptionToHost(timeCodeDescriptionData: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, timeCodeDescriptionSize: number): number;

/**
 * @since 8.0
 */
export function CMSwapHostEndianClosedCaptionDescriptionToBig(closedCaptionDescriptionData: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, closedCaptionDescriptionSize: number): number;

/**
 * @since 8.0
 */
export function CMSwapHostEndianImageDescriptionToBig(imageDescriptionData: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, imageDescriptionSize: number): number;

/**
 * @since 8.0
 */
export function CMSwapHostEndianMetadataDescriptionToBig(metadataDescriptionData: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, metadataDescriptionSize: number): number;

/**
 * @since 8.0
 */
export function CMSwapHostEndianSoundDescriptionToBig(soundDescriptionData: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, soundDescriptionSize: number): number;

/**
 * @since 8.0
 */
export function CMSwapHostEndianTextDescriptionToBig(textDescriptionData: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, textDescriptionSize: number): number;

/**
 * @since 8.0
 */
export function CMSwapHostEndianTimeCodeDescriptionToBig(timeCodeDescriptionData: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, timeCodeDescriptionSize: number): number;

/**
 * @since 6.0
 */
export function CMSyncConvertTime(time: CMTime, fromClockOrTimebase: any, toClockOrTimebase: any): CMTime;

/**
 * @since 6.0
 */
export function CMSyncGetRelativeRate(ofClockOrTimebase: any, relativeToClockOrTimebase: any): number;

/**
 * @since 6.0
 */
export function CMSyncGetRelativeRateAndAnchorTime(ofClockOrTimebase: any, relativeToClockOrTimebase: any, outRelativeRate: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, outOfClockOrTimebaseAnchorTime: interop.Pointer | interop.Reference<CMTime> | ArrayBufferLike | ArrayBufferView | null, outRelativeToClockOrTimebaseAnchorTime: interop.Pointer | interop.Reference<CMTime> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 6.0
 */
export function CMSyncGetTime(clockOrTimebase: any): CMTime;

/**
 * @since 6.0
 */
export function CMSyncMightDrift(clockOrTimebase1: any, clockOrTimebase2: any): boolean;

/**
 * @since 17.0
 */
export interface CMTag {
	category: CMTagCategory;
	dataType: CMTagDataType;
	value: number;
}
export var CMTag: interop.StructType<CMTag>;

/**
 * @since 17.0
 */
export const enum CMTagCategory {

	kCMTagCategory_Undefined = 0,

	kCMTagCategory_MediaType = 1835297121,

	kCMTagCategory_MediaSubType = 1836283234,

	kCMTagCategory_TrackID = 1953653099,

	kCMTagCategory_ChannelID = 1986226286,

	kCMTagCategory_VideoLayerID = 1986814329,

	kCMTagCategory_PixelFormat = 1885960294,

	kCMTagCategory_PackingType = 1885430635,

	kCMTagCategory_ProjectionType = 1886547818,

	kCMTagCategory_StereoView = 1702454643,

	kCMTagCategory_StereoViewInterpretation = 1702455664
}

/**
 * @since 17.0
 */
export function CMTagCategoryEqualToTagCategory(tag1: CMTag, tag2: CMTag): boolean;

/**
 * @since 17.0
 */
export function CMTagCategoryValueEqualToValue(tag1: CMTag, tag2: CMTag): boolean;

/**
 * @since 17.0
 */
export function CMTagCollectionAddTag(tagCollection: any, tagToAdd: CMTag): number;

/**
 * @since 17.0
 */
export function CMTagCollectionAddTagsFromArray(tagCollection: any, tags: interop.Pointer | interop.Reference<CMTag> | ArrayBufferLike | ArrayBufferView, tagCount: number): number;

/**
 * @since 17.0
 */
export function CMTagCollectionAddTagsFromCollection(tagCollection: any, collectionWithTagsToAdd: any): number;

/**
 * @since 17.0
 */
export function CMTagCollectionApply(tagCollection: any, applier: interop.FunctionReference<(p1: CMTag, p2: interop.Pointer | interop.Reference<any> | null) => void>, context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 17.0
 */
export function CMTagCollectionApplyUntil(tagCollection: any, applier: interop.FunctionReference<(p1: CMTag, p2: interop.Pointer | interop.Reference<any> | null) => boolean>, context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): CMTag;

/**
 * @since 17.0
 */
export function CMTagCollectionContainsCategory(tagCollection: any, category: CMTagCategory): boolean;

/**
 * @since 17.0
 */
export function CMTagCollectionContainsSpecifiedTags(tagCollection: any, containedTags: interop.Pointer | interop.Reference<CMTag> | ArrayBufferLike | ArrayBufferView, containedTagCount: number): boolean;

/**
 * @since 17.0
 */
export function CMTagCollectionContainsTag(tagCollection: any, tag: CMTag): boolean;

/**
 * @since 17.0
 */
export function CMTagCollectionContainsTagsOfCollection(tagCollection: any, containedTagCollection: any): boolean;

/**
 * @since 17.0
 */
export function CMTagCollectionCopyAsData(tagCollection: any, allocator: any | null): NSData | null;

/**
 * @since 17.0
 */
export function CMTagCollectionCopyAsDictionary(tagCollection: any, allocator: any | null): NSDictionary<any, any> | null;

/**
 * @since 17.0
 */
export function CMTagCollectionCopyDescription(allocator: any | null, tagCollection: any | null): string | null;

/**
 * @since 17.0
 */
export function CMTagCollectionCopyTagsOfCategories(allocator: any | null, tagCollection: any, categories: interop.Pointer | interop.Reference<CMTagCategory> | ArrayBufferLike | ArrayBufferView, categoriesCount: number, collectionWithTagsOfCategories: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 17.0
 */
export function CMTagCollectionCountTagsWithFilterFunction(tagCollection: any, filterApplier: interop.FunctionReference<(p1: CMTag, p2: interop.Pointer | interop.Reference<any> | null) => boolean>, context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 17.0
 */
export function CMTagCollectionCreate(allocator: any | null, tags: interop.Pointer | interop.Reference<CMTag> | ArrayBufferLike | ArrayBufferView | null, tagCount: number, newCollectionOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 17.0
 */
export function CMTagCollectionCreateCopy(tagCollection: any, allocator: any | null, newCollectionCopyOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 17.0
 */
export function CMTagCollectionCreateDifference(tagCollectionMinuend: any | null, tagCollectionSubtrahend: any | null, tagCollectionOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 17.0
 */
export function CMTagCollectionCreateExclusiveOr(tagCollection1: any | null, tagCollection2: any | null, tagCollectionOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 17.0
 */
export function CMTagCollectionCreateFromData(data: NSData, allocator: any | null, newCollectionOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 17.0
 */
export function CMTagCollectionCreateFromDictionary(dict: NSDictionary<any, any>, allocator: any | null, newCollectionOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 17.0
 */
export function CMTagCollectionCreateIntersection(tagCollection1: any | null, tagCollection2: any | null, tagCollectionOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 17.0
 */
export function CMTagCollectionCreateMutable(allocator: any | null, capacity: number, newMutableCollectionOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 17.0
 */
export function CMTagCollectionCreateMutableCopy(tagCollection: any, allocator: any | null, newMutableCollectionCopyOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 17.0
 */
export function CMTagCollectionCreateUnion(tagCollection1: any | null, tagCollection2: any | null, tagCollectionOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 17.0
 */
export const enum CMTagCollectionError {

	kCMTagCollectionError_ParamErr = -15740,

	kCMTagCollectionError_AllocationFailed = -15741,

	kCMTagCollectionError_InternalError = -15742,

	kCMTagCollectionError_InvalidTag = -15743,

	kCMTagCollectionError_InvalidTagCollectionDictionary = -15744,

	kCMTagCollectionError_InvalidTagCollectionData = -15745,

	kCMTagCollectionError_TagNotFound = -15746,

	kCMTagCollectionError_InvalidTagCollectionDataVersion = -15747,

	kCMTagCollectionError_ExhaustedBufferSize = -15748,

	kCMTagCollectionError_NotYetImplemented = -15749
}

/**
 * @since 17.0
 */
export function CMTagCollectionGetCount(tagCollection: any): number;

/**
 * @since 17.0
 */
export function CMTagCollectionGetCountOfCategory(tagCollection: any, category: CMTagCategory): number;

/**
 * @since 17.0
 */
export function CMTagCollectionGetTags(tagCollection: any, tagBuffer: interop.Pointer | interop.Reference<CMTag> | ArrayBufferLike | ArrayBufferView, tagBufferCount: number, numberOfTagsCopied: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 17.0
 */
export function CMTagCollectionGetTagsWithCategory(tagCollection: any, category: CMTagCategory, tagBuffer: interop.Pointer | interop.Reference<CMTag> | ArrayBufferLike | ArrayBufferView, tagBufferCount: number, numberOfTagsCopied: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 17.0
 */
export function CMTagCollectionGetTagsWithFilterFunction(tagCollection: any, tagBuffer: interop.Pointer | interop.Reference<CMTag> | ArrayBufferLike | ArrayBufferView, tagBufferCount: number, numberOfTagsCopied: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, filter: interop.FunctionReference<(p1: CMTag, p2: interop.Pointer | interop.Reference<any> | null) => boolean>, context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 17.0
 */
export function CMTagCollectionGetTypeID(): number;

/**
 * @since 17.0
 */
export function CMTagCollectionIsEmpty(tagCollection: any): boolean;

/**
 * @since 17.0
 */
export function CMTagCollectionRemoveAllTags(tagCollection: any): number;

/**
 * @since 17.0
 */
export function CMTagCollectionRemoveAllTagsOfCategory(tagCollection: any, category: CMTagCategory): number;

/**
 * @since 17.0
 */
export function CMTagCollectionRemoveTag(tagCollection: any, tagToRemove: CMTag): number;

/**
 * @since 17.0
 */
export function CMTagCompare(tag1: CMTag, tag2: CMTag): CFComparisonResult;

/**
 * @since 17.0
 */
export function CMTagCopyAsDictionary(tag: CMTag, allocator: any | null): NSDictionary<any, any> | null;

/**
 * @since 17.0
 */
export function CMTagCopyDescription(allocator: any | null, tag: CMTag): string | null;

/**
 * @since 17.0
 */
export const enum CMTagDataType {

	kCMTagDataType_Invalid = 0,

	kCMTagDataType_SInt64 = 2,

	kCMTagDataType_Float64 = 3,

	kCMTagDataType_OSType = 5,

	kCMTagDataType_Flags = 7
}

/**
 * @since 17.0
 */
export function CMTagEqualToTag(tag1: CMTag, tag2: CMTag): boolean;

/**
 * @since 17.0
 */
export const enum CMTagError {

	kCMTagError_ParamErr = -15730,

	kCMTagError_AllocationFailed = -15731
}

/**
 * @since 17.0
 */
export function CMTagGetCategory(tag: CMTag): CMTagCategory;

/**
 * @since 17.0
 */
export function CMTagGetFlagsValue(tag: CMTag): number;

/**
 * @since 17.0
 */
export function CMTagGetFloat64Value(tag: CMTag): number;

/**
 * @since 17.0
 */
export function CMTagGetOSTypeValue(tag: CMTag): number;

/**
 * @since 17.0
 */
export function CMTagGetSInt64Value(tag: CMTag): number;

/**
 * @since 17.0
 */
export function CMTagGetValue(tag: CMTag): number;

/**
 * @since 17.0
 */
export function CMTagGetValueDataType(tag: CMTag): CMTagDataType;

/**
 * @since 17.0
 */
export function CMTagHasCategory(tag: CMTag, category: CMTagCategory): boolean;

/**
 * @since 17.0
 */
export function CMTagHasFlagsValue(tag: CMTag): boolean;

/**
 * @since 17.0
 */
export function CMTagHasFloat64Value(tag: CMTag): boolean;

/**
 * @since 17.0
 */
export function CMTagHasOSTypeValue(tag: CMTag): boolean;

/**
 * @since 17.0
 */
export function CMTagHasSInt64Value(tag: CMTag): boolean;

/**
 * @since 17.0
 */
export function CMTagHash(tag: CMTag): number;

/**
 * @since 17.0
 */
export function CMTagIsValid(tag: CMTag): boolean;

/**
 * @since 17.0
 */
export function CMTagMakeFromDictionary(dict: NSDictionary<any, any>): CMTag;

/**
 * @since 17.0
 */
export function CMTagMakeWithFlagsValue(category: CMTagCategory, flagsForTag: number): CMTag;

/**
 * @since 17.0
 */
export function CMTagMakeWithFloat64Value(category: CMTagCategory, value: number): CMTag;

/**
 * @since 17.0
 */
export function CMTagMakeWithOSTypeValue(category: CMTagCategory, value: number): CMTag;

/**
 * @since 17.0
 */
export function CMTagMakeWithSInt64Value(category: CMTagCategory, value: number): CMTag;

/**
 * @since 17.0
 */
export function CMTaggedBufferGroupCreate(allocator: any | null, tagCollections: NSArray<any> | any[], buffers: NSArray<any> | any[], groupOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 17.0
 */
export function CMTaggedBufferGroupCreateCombined(allocator: any | null, taggedBufferGroups: NSArray<any> | any[], groupOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 17.0
 */
export const enum CMTaggedBufferGroupError {

	kCMTaggedBufferGroupError_ParamErr = -15780,

	kCMTaggedBufferGroupError_AllocationFailed = -15781,

	kCMTaggedBufferGroupError_InternalError = -15782
}

/**
 * @since 17.0
 */
export function CMTaggedBufferGroupFormatDescriptionCreateForTaggedBufferGroup(allocator: any | null, taggedBufferGroup: any, formatDescriptionOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 26.0
 */
export function CMTaggedBufferGroupFormatDescriptionCreateForTaggedBufferGroupWithExtensions(allocator: any | null, taggedBufferGroup: any, extensions: NSDictionary<any, any> | null, formatDescriptionOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 17.0
 */
export function CMTaggedBufferGroupFormatDescriptionMatchesTaggedBufferGroup(desc: any, taggedBufferGroup: any): boolean;

/**
 * @since 17.0
 */
export function CMTaggedBufferGroupGetCMSampleBufferAtIndex(group: any, index: number): any | null;

/**
 * @since 17.0
 */
export function CMTaggedBufferGroupGetCMSampleBufferForTag(group: any, tag: CMTag, indexOut: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): any | null;

/**
 * @since 17.0
 */
export function CMTaggedBufferGroupGetCMSampleBufferForTagCollection(group: any, tagCollection: any, indexOut: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): any | null;

/**
 * @since 17.0
 */
export function CMTaggedBufferGroupGetCVPixelBufferAtIndex(group: any, index: number): any | null;

/**
 * @since 17.0
 */
export function CMTaggedBufferGroupGetCVPixelBufferForTag(group: any, tag: CMTag, indexOut: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): any | null;

/**
 * @since 17.0
 */
export function CMTaggedBufferGroupGetCVPixelBufferForTagCollection(group: any, tagCollection: any, indexOut: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): any | null;

/**
 * @since 17.0
 */
export function CMTaggedBufferGroupGetCount(group: any): number;

/**
 * @since 17.0
 */
export function CMTaggedBufferGroupGetNumberOfMatchesForTagCollection(group: any, tagCollection: any): number;

/**
 * @since 17.0
 */
export function CMTaggedBufferGroupGetTagCollectionAtIndex(group: any, index: number): any | null;

/**
 * @since 17.0
 */
export function CMTaggedBufferGroupGetTypeID(): number;

/**
 * @since 8.0
 */
export function CMTextFormatDescriptionCopyAsBigEndianTextDescriptionBlockBuffer(allocator: any | null, textFormatDescription: any, flavor: string | null, blockBufferOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 8.0
 */
export function CMTextFormatDescriptionCreateFromBigEndianTextDescriptionBlockBuffer(allocator: any | null, textDescriptionBlockBuffer: any, flavor: string | null, mediaType: number, formatDescriptionOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 8.0
 */
export function CMTextFormatDescriptionCreateFromBigEndianTextDescriptionData(allocator: any | null, textDescriptionData: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number, flavor: string | null, mediaType: number, formatDescriptionOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 4.0
 */
export function CMTextFormatDescriptionGetDefaultStyle(desc: any, localFontIDOut: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, boldOut: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null, italicOut: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null, underlineOut: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null, fontSizeOut: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, colorComponentsOut: interop.Reference<number> | null): number;

/**
 * @since 4.0
 */
export function CMTextFormatDescriptionGetDefaultTextBox(desc: any, originIsAtTopLeft: boolean, heightOfTextTrack: number, defaultTextBoxOut: interop.Pointer | interop.Reference<CGRect> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 4.0
 */
export function CMTextFormatDescriptionGetDisplayFlags(desc: any, displayFlagsOut: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 4.0
 */
export function CMTextFormatDescriptionGetFontName(desc: any, localFontID: number, fontNameOut: interop.Pointer | interop.Reference<string | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 4.0
 */
export function CMTextFormatDescriptionGetJustification(desc: any, horizontaJustificationlOut: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, verticalJustificationOut: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export interface CMTime {
	value: number;
	timescale: number;
	flags: CMTimeFlags;
	epoch: number;
}
export var CMTime: interop.StructType<CMTime>;

/**
 * @since 4.0
 */
export function CMTimeAbsoluteValue(time: CMTime): CMTime;

/**
 * @since 4.0
 */
export function CMTimeAdd(lhs: CMTime, rhs: CMTime): CMTime;

/**
 * @since 4.0
 */
export function CMTimeClampToRange(time: CMTime, range: CMTimeRange): CMTime;

/**
 * @since 8.0
 */
export function CMTimeCodeFormatDescriptionCopyAsBigEndianTimeCodeDescriptionBlockBuffer(allocator: any | null, timeCodeFormatDescription: any, flavor: string | null, blockBufferOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 4.0
 */
export function CMTimeCodeFormatDescriptionCreate(allocator: any | null, timeCodeFormatType: number, frameDuration: CMTime, frameQuanta: number, flags: number, extensions: NSDictionary<any, any> | null, formatDescriptionOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 8.0
 */
export function CMTimeCodeFormatDescriptionCreateFromBigEndianTimeCodeDescriptionBlockBuffer(allocator: any | null, timeCodeDescriptionBlockBuffer: any, flavor: string | null, formatDescriptionOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 8.0
 */
export function CMTimeCodeFormatDescriptionCreateFromBigEndianTimeCodeDescriptionData(allocator: any | null, timeCodeDescriptionData: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number, flavor: string | null, formatDescriptionOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 4.0
 */
export function CMTimeCodeFormatDescriptionGetFrameDuration(timeCodeFormatDescription: any): CMTime;

/**
 * @since 4.0
 */
export function CMTimeCodeFormatDescriptionGetFrameQuanta(timeCodeFormatDescription: any): number;

/**
 * @since 4.0
 */
export function CMTimeCodeFormatDescriptionGetTimeCodeFlags(desc: any): number;

/**
 * @since 4.0
 */
export function CMTimeCompare(time1: CMTime, time2: CMTime): number;

/**
 * @since 4.0
 */
export function CMTimeConvertScale(time: CMTime, newTimescale: number, method: CMTimeRoundingMethod): CMTime;

/**
 * @since 4.0
 */
export function CMTimeCopyAsDictionary(time: CMTime, allocator: any | null): NSDictionary<any, any> | null;

/**
 * @since 4.0
 */
export function CMTimeCopyDescription(allocator: any | null, time: CMTime): string | null;

/**
 * @since 4.0
 */
export const enum CMTimeFlags {

	kCMTimeFlags_Valid = 1,

	kCMTimeFlags_HasBeenRounded = 2,

	kCMTimeFlags_PositiveInfinity = 4,

	kCMTimeFlags_NegativeInfinity = 8,

	kCMTimeFlags_Indefinite = 16,

	kCMTimeFlags_ImpliedValueFlagsMask = 28
}

/**
 * @since 12.0
 */
export function CMTimeFoldIntoRange(time: CMTime, foldRange: CMTimeRange): CMTime;

/**
 * @since 4.0
 */
export function CMTimeGetSeconds(time: CMTime): number;

/**
 * @since 4.0
 */
export function CMTimeMake(value: number, timescale: number): CMTime;

/**
 * @since 4.0
 */
export function CMTimeMakeFromDictionary(dictionaryRepresentation: NSDictionary<any, any> | null): CMTime;

/**
 * @since 4.0
 */
export function CMTimeMakeWithEpoch(value: number, timescale: number, epoch: number): CMTime;

/**
 * @since 4.0
 */
export function CMTimeMakeWithSeconds(seconds: number, preferredTimescale: number): CMTime;

/**
 * @since 4.0
 */
export function CMTimeMapDurationFromRangeToRange(dur: CMTime, fromRange: CMTimeRange, toRange: CMTimeRange): CMTime;

/**
 * @since 4.0
 */
export function CMTimeMapTimeFromRangeToRange(t: CMTime, fromRange: CMTimeRange, toRange: CMTimeRange): CMTime;

export interface CMTimeMapping {
	source: CMTimeRange;
	target: CMTimeRange;
}
export var CMTimeMapping: interop.StructType<CMTimeMapping>;

/**
 * @since 9.0
 */
export function CMTimeMappingCopyAsDictionary(mapping: CMTimeMapping, allocator: any | null): NSDictionary<any, any> | null;

/**
 * @since 9.0
 */
export function CMTimeMappingCopyDescription(allocator: any | null, mapping: CMTimeMapping): string | null;

/**
 * @since 9.0
 */
export function CMTimeMappingMake(source: CMTimeRange, target: CMTimeRange): CMTimeMapping;

/**
 * @since 9.0
 */
export function CMTimeMappingMakeEmpty(target: CMTimeRange): CMTimeMapping;

/**
 * @since 9.0
 */
export function CMTimeMappingMakeFromDictionary(dictionaryRepresentation: NSDictionary<any, any>): CMTimeMapping;

/**
 * @since 9.0
 */
export function CMTimeMappingShow(mapping: CMTimeMapping): void;

/**
 * @since 4.0
 */
export function CMTimeMaximum(time1: CMTime, time2: CMTime): CMTime;

/**
 * @since 4.0
 */
export function CMTimeMinimum(time1: CMTime, time2: CMTime): CMTime;

/**
 * @since 4.0
 */
export function CMTimeMultiply(time: CMTime, multiplier: number): CMTime;

/**
 * @since 4.0
 */
export function CMTimeMultiplyByFloat64(time: CMTime, multiplier: number): CMTime;

/**
 * @since 7.1
 */
export function CMTimeMultiplyByRatio(time: CMTime, multiplier: number, divisor: number): CMTime;

export interface CMTimeRange {
	start: CMTime;
	duration: CMTime;
}
export var CMTimeRange: interop.StructType<CMTimeRange>;

/**
 * @since 4.0
 */
export function CMTimeRangeContainsTime(range: CMTimeRange, time: CMTime): boolean;

/**
 * @since 4.0
 */
export function CMTimeRangeContainsTimeRange(range: CMTimeRange, otherRange: CMTimeRange): boolean;

/**
 * @since 4.0
 */
export function CMTimeRangeCopyAsDictionary(range: CMTimeRange, allocator: any | null): NSDictionary<any, any> | null;

/**
 * @since 4.0
 */
export function CMTimeRangeCopyDescription(allocator: any | null, range: CMTimeRange): string | null;

/**
 * @since 4.0
 */
export function CMTimeRangeEqual(range1: CMTimeRange, range2: CMTimeRange): boolean;

/**
 * @since 4.0
 */
export function CMTimeRangeFromTimeToTime(start: CMTime, end: CMTime): CMTimeRange;

/**
 * @since 4.0
 */
export function CMTimeRangeGetEnd(range: CMTimeRange): CMTime;

/**
 * @since 4.0
 */
export function CMTimeRangeGetIntersection(range: CMTimeRange, otherRange: CMTimeRange): CMTimeRange;

/**
 * @since 4.0
 */
export function CMTimeRangeGetUnion(range: CMTimeRange, otherRange: CMTimeRange): CMTimeRange;

/**
 * @since 4.0
 */
export function CMTimeRangeMake(start: CMTime, duration: CMTime): CMTimeRange;

/**
 * @since 4.0
 */
export function CMTimeRangeMakeFromDictionary(dictionaryRepresentation: NSDictionary<any, any>): CMTimeRange;

/**
 * @since 4.0
 */
export function CMTimeRangeShow(range: CMTimeRange): void;

/**
 * @since 4.0
 */
export const enum CMTimeRoundingMethod {

	kCMTimeRoundingMethod_RoundHalfAwayFromZero = 1,

	kCMTimeRoundingMethod_RoundTowardZero = 2,

	kCMTimeRoundingMethod_RoundAwayFromZero = 3,

	kCMTimeRoundingMethod_QuickTime = 4,

	kCMTimeRoundingMethod_RoundTowardPositiveInfinity = 5,

	kCMTimeRoundingMethod_RoundTowardNegativeInfinity = 6,

	kCMTimeRoundingMethod_Default = 1
}

/**
 * @since 4.0
 */
export function CMTimeShow(time: CMTime): void;

/**
 * @since 4.0
 */
export function CMTimeSubtract(lhs: CMTime, rhs: CMTime): CMTime;

/**
 * @since 6.0
 */
export function CMTimebaseAddTimer(timebase: any, timer: NSTimer, runloop: any): number;

/**
 * @since 6.0
 */
export function CMTimebaseAddTimerDispatchSource(timebase: any, timerSource: NSObject & OS_dispatch_source): number;

/**
 * @since 9.0
 */
export function CMTimebaseCopySource(timebase: any): any;

/**
 * @since 9.0
 */
export function CMTimebaseCopySourceClock(timebase: any): any | null;

/**
 * @since 9.0
 */
export function CMTimebaseCopySourceTimebase(timebase: any): any | null;

/**
 * @since 9.0
 */
export function CMTimebaseCopyUltimateSourceClock(timebase: any): any;

/**
 * @since 6.0
 */
export function CMTimebaseCreateWithSourceClock(allocator: any | null, sourceClock: any, timebaseOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 6.0
 */
export function CMTimebaseCreateWithSourceTimebase(allocator: any | null, sourceTimebase: any, timebaseOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 6.0
 */
export function CMTimebaseGetEffectiveRate(timebase: any): number;

/**
 * @since 6.0
 * @deprecated 9.0
 */
export function CMTimebaseGetMaster(timebase: any): any | null;

/**
 * @since 6.0
 * @deprecated 9.0
 */
export function CMTimebaseGetMasterClock(timebase: any): any | null;

/**
 * @since 6.0
 * @deprecated 9.0
 */
export function CMTimebaseGetMasterTimebase(timebase: any): any | null;

/**
 * @since 6.0
 */
export function CMTimebaseGetRate(timebase: any): number;

/**
 * @since 6.0
 */
export function CMTimebaseGetTime(timebase: any): CMTime;

/**
 * @since 6.0
 */
export function CMTimebaseGetTimeAndRate(timebase: any, timeOut: interop.Pointer | interop.Reference<CMTime> | ArrayBufferLike | ArrayBufferView | null, rateOut: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 6.0
 */
export function CMTimebaseGetTimeWithTimeScale(timebase: any, timescale: number, method: CMTimeRoundingMethod): CMTime;

/**
 * @since 6.0
 */
export function CMTimebaseGetTypeID(): number;

/**
 * @since 6.0
 * @deprecated 9.0
 */
export function CMTimebaseGetUltimateMasterClock(timebase: any): any | null;

/**
 * @since 6.0
 */
export function CMTimebaseNotificationBarrier(timebase: any): number;

/**
 * @since 6.0
 */
export function CMTimebaseRemoveTimer(timebase: any, timer: NSTimer): number;

/**
 * @since 6.0
 */
export function CMTimebaseRemoveTimerDispatchSource(timebase: any, timerSource: NSObject & OS_dispatch_source): number;

/**
 * @since 6.0
 */
export function CMTimebaseSetAnchorTime(timebase: any, timebaseTime: CMTime, immediateSourceTime: CMTime): number;

/**
 * @since 6.0
 */
export function CMTimebaseSetRate(timebase: any, rate: number): number;

/**
 * @since 6.0
 */
export function CMTimebaseSetRateAndAnchorTime(timebase: any, rate: number, timebaseTime: CMTime, immediateSourceTime: CMTime): number;

/**
 * @since 6.0
 */
export function CMTimebaseSetSourceClock(timebase: any, newSourceClock: any): number;

/**
 * @since 6.0
 */
export function CMTimebaseSetSourceTimebase(timebase: any, newSourceTimebase: any): number;

/**
 * @since 6.0
 */
export function CMTimebaseSetTime(timebase: any, time: CMTime): number;

/**
 * @since 6.0
 */
export function CMTimebaseSetTimerDispatchSourceNextFireTime(timebase: any, timerSource: NSObject & OS_dispatch_source, fireTime: CMTime, flags: number): number;

/**
 * @since 6.0
 */
export function CMTimebaseSetTimerDispatchSourceToFireImmediately(timebase: any, timerSource: NSObject & OS_dispatch_source): number;

/**
 * @since 6.0
 */
export function CMTimebaseSetTimerNextFireTime(timebase: any, timer: NSTimer, fireTime: CMTime, flags: number): number;

/**
 * @since 6.0
 */
export function CMTimebaseSetTimerToFireImmediately(timebase: any, timer: NSTimer): number;

export interface CMVideoDimensions {
	width: number;
	height: number;
}
export var CMVideoDimensions: interop.StructType<CMVideoDimensions>;

/**
 * @since 8.0
 */
export function CMVideoFormatDescriptionCopyAsBigEndianImageDescriptionBlockBuffer(allocator: any | null, videoFormatDescription: any, stringEncoding: number, flavor: string | null, blockBufferOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 17.0
 */
export function CMVideoFormatDescriptionCopyTagCollectionArray(formatDescription: any, tagCollectionsOut: interop.Pointer | interop.Reference<NSArray<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 4.0
 */
export function CMVideoFormatDescriptionCreate(allocator: any | null, codecType: number, width: number, height: number, extensions: NSDictionary<any, any> | null, formatDescriptionOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 4.0
 */
export function CMVideoFormatDescriptionCreateForImageBuffer(allocator: any | null, imageBuffer: any, formatDescriptionOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 8.0
 */
export function CMVideoFormatDescriptionCreateFromBigEndianImageDescriptionBlockBuffer(allocator: any | null, imageDescriptionBlockBuffer: any, stringEncoding: number, flavor: string | null, formatDescriptionOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 8.0
 */
export function CMVideoFormatDescriptionCreateFromBigEndianImageDescriptionData(allocator: any | null, imageDescriptionData: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number, stringEncoding: number, flavor: string | null, formatDescriptionOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 7.0
 */
export function CMVideoFormatDescriptionCreateFromH264ParameterSets(allocator: any | null, parameterSetCount: number, parameterSetPointers: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView, parameterSetSizes: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, NALUnitHeaderLength: number, formatDescriptionOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 11.0
 */
export function CMVideoFormatDescriptionCreateFromHEVCParameterSets(allocator: any | null, parameterSetCount: number, parameterSetPointers: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView, parameterSetSizes: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, NALUnitHeaderLength: number, extensions: NSDictionary<any, any> | null, formatDescriptionOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 4.0
 */
export function CMVideoFormatDescriptionGetCleanAperture(videoDesc: any, originIsAtTopLeft: boolean): CGRect;

/**
 * @since 4.0
 */
export function CMVideoFormatDescriptionGetDimensions(videoDesc: any): CMVideoDimensions;

/**
 * @since 4.0
 */
export function CMVideoFormatDescriptionGetExtensionKeysCommonWithImageBuffers(): NSArray<any>;

/**
 * @since 7.0
 */
export function CMVideoFormatDescriptionGetH264ParameterSetAtIndex(videoDesc: any, parameterSetIndex: number, parameterSetPointerOut: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null | null> | ArrayBufferLike | ArrayBufferView | null, parameterSetSizeOut: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, parameterSetCountOut: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, NALUnitHeaderLengthOut: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 11.0
 */
export function CMVideoFormatDescriptionGetHEVCParameterSetAtIndex(videoDesc: any, parameterSetIndex: number, parameterSetPointerOut: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null | null> | ArrayBufferLike | ArrayBufferView | null, parameterSetSizeOut: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, parameterSetCountOut: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, NALUnitHeaderLengthOut: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 4.0
 */
export function CMVideoFormatDescriptionGetPresentationDimensions(videoDesc: any, usePixelAspectRatio: boolean, useCleanAperture: boolean): CGSize;

/**
 * @since 4.0
 */
export function CMVideoFormatDescriptionMatchesImageBuffer(desc: any, imageBuffer: any): boolean;

export const kCMAttachmentMode_ShouldNotPropagate: number;

export const kCMAttachmentMode_ShouldPropagate: number;

export const kCMAudioCodecType_AAC_AudibleProtected: number;

export const kCMAudioCodecType_AAC_LCProtected: number;

export const kCMAudioFormatDescriptionMask_All: number;

export const kCMAudioFormatDescriptionMask_ChannelLayout: number;

export const kCMAudioFormatDescriptionMask_Extensions: number;

export const kCMAudioFormatDescriptionMask_MagicCookie: number;

export const kCMAudioFormatDescriptionMask_StreamBasicDescription: number;

export const kCMBlockBufferAlwaysCopyDataFlag: number;

export const kCMBlockBufferAssureMemoryNowFlag: number;

export const kCMBlockBufferBadCustomBlockSourceErr: number;

export const kCMBlockBufferBadLengthParameterErr: number;

export const kCMBlockBufferBadOffsetParameterErr: number;

export const kCMBlockBufferBadPointerParameterErr: number;

export const kCMBlockBufferBlockAllocationFailedErr: number;

export const kCMBlockBufferCustomBlockSourceVersion: number;

export const kCMBlockBufferDontOptimizeDepthFlag: number;

export const kCMBlockBufferEmptyBBufErr: number;

export const kCMBlockBufferInsufficientSpaceErr: number;

export const kCMBlockBufferNoErr: number;

export const kCMBlockBufferPermitEmptyReferenceFlag: number;

export const kCMBlockBufferStructureAllocationFailedErr: number;

export const kCMBlockBufferUnallocatedBlockErr: number;

export const kCMBufferQueueError_AllocationFailed: number;

export const kCMBufferQueueError_BadTriggerDuration: number;

export const kCMBufferQueueError_CannotModifyQueueFromTriggerCallback: number;

export const kCMBufferQueueError_EnqueueAfterEndOfData: number;

export const kCMBufferQueueError_InvalidBuffer: number;

export const kCMBufferQueueError_InvalidCMBufferCallbacksStruct: number;

export const kCMBufferQueueError_InvalidTriggerCondition: number;

export const kCMBufferQueueError_InvalidTriggerToken: number;

export const kCMBufferQueueError_QueueIsFull: number;

export const kCMBufferQueueError_RequiredParameterMissing: number;

export const kCMBufferQueueTrigger_WhenBufferCountBecomesGreaterThan: number;

export const kCMBufferQueueTrigger_WhenBufferCountBecomesLessThan: number;

export const kCMBufferQueueTrigger_WhenDataBecomesReady: number;

export const kCMBufferQueueTrigger_WhenDurationBecomesGreaterThan: number;

export const kCMBufferQueueTrigger_WhenDurationBecomesGreaterThanOrEqualTo: number;

export const kCMBufferQueueTrigger_WhenDurationBecomesGreaterThanOrEqualToAndBufferCountBecomesGreaterThan: number;

export const kCMBufferQueueTrigger_WhenDurationBecomesLessThan: number;

export const kCMBufferQueueTrigger_WhenDurationBecomesLessThanOrEqualTo: number;

export const kCMBufferQueueTrigger_WhenEndOfDataReached: number;

export const kCMBufferQueueTrigger_WhenMaxPresentationTimeStampChanges: number;

export const kCMBufferQueueTrigger_WhenMinPresentationTimeStampChanges: number;

export const kCMBufferQueueTrigger_WhenReset: number;

export const kCMClockError_AllocationFailed: number;

export const kCMClockError_InvalidParameter: number;

export const kCMClockError_MissingRequiredParameter: number;

export const kCMClockError_PreferredStartTimeNotAvailable: number;

export const kCMClockError_UnsupportedOperation: number;

export const kCMClosedCaptionFormatType_ATSC: number;

export const kCMClosedCaptionFormatType_CEA608: number;

export const kCMClosedCaptionFormatType_CEA708: number;

/**
 * @since 13.0
 */
export var kCMFormatDescriptionAlphaChannelMode_PremultipliedAlpha: string;

/**
 * @since 13.0
 */
export var kCMFormatDescriptionAlphaChannelMode_StraightAlpha: string;

export const kCMFormatDescriptionBridgeError_AllocationFailed: number;

export const kCMFormatDescriptionBridgeError_IncompatibleFormatDescription: number;

export const kCMFormatDescriptionBridgeError_InvalidFormatDescription: number;

export const kCMFormatDescriptionBridgeError_InvalidParameter: number;

export const kCMFormatDescriptionBridgeError_InvalidSerializedSampleDescription: number;

export const kCMFormatDescriptionBridgeError_InvalidSlice: number;

export const kCMFormatDescriptionBridgeError_UnsupportedSampleDescriptionFlavor: number;

/**
 * @since 26.0
 */
export var kCMFormatDescriptionCameraCalibrationExtrinsicOriginSource_StereoCameraSystemBaseline: string;

/**
 * @since 26.0
 */
export var kCMFormatDescriptionCameraCalibrationLensAlgorithmKind_ParametricLens: string;

/**
 * @since 26.0
 */
export var kCMFormatDescriptionCameraCalibrationLensDomain_Color: string;

/**
 * @since 26.0
 */
export var kCMFormatDescriptionCameraCalibrationLensRole_Left: string;

/**
 * @since 26.0
 */
export var kCMFormatDescriptionCameraCalibrationLensRole_Mono: string;

/**
 * @since 26.0
 */
export var kCMFormatDescriptionCameraCalibrationLensRole_Right: string;

/**
 * @since 26.0
 */
export var kCMFormatDescriptionCameraCalibration_ExtrinsicOrientationQuaternion: string;

/**
 * @since 26.0
 */
export var kCMFormatDescriptionCameraCalibration_ExtrinsicOriginSource: string;

/**
 * @since 26.0
 */
export var kCMFormatDescriptionCameraCalibration_IntrinsicMatrix: string;

/**
 * @since 26.0
 */
export var kCMFormatDescriptionCameraCalibration_IntrinsicMatrixProjectionOffset: string;

/**
 * @since 26.0
 */
export var kCMFormatDescriptionCameraCalibration_IntrinsicMatrixReferenceDimensions: string;

/**
 * @since 26.0
 */
export var kCMFormatDescriptionCameraCalibration_LensAlgorithmKind: string;

/**
 * @since 26.0
 */
export var kCMFormatDescriptionCameraCalibration_LensDistortions: string;

/**
 * @since 26.0
 */
export var kCMFormatDescriptionCameraCalibration_LensDomain: string;

/**
 * @since 26.0
 */
export var kCMFormatDescriptionCameraCalibration_LensFrameAdjustmentsPolynomialX: string;

/**
 * @since 26.0
 */
export var kCMFormatDescriptionCameraCalibration_LensFrameAdjustmentsPolynomialY: string;

/**
 * @since 26.0
 */
export var kCMFormatDescriptionCameraCalibration_LensIdentifier: string;

/**
 * @since 26.0
 */
export var kCMFormatDescriptionCameraCalibration_LensRole: string;

/**
 * @since 26.0
 */
export var kCMFormatDescriptionCameraCalibration_RadialAngleLimit: string;

/**
 * @since 9.0
 */
export var kCMFormatDescriptionChromaLocation_Bottom: string;

/**
 * @since 9.0
 */
export var kCMFormatDescriptionChromaLocation_BottomLeft: string;

/**
 * @since 9.0
 */
export var kCMFormatDescriptionChromaLocation_Center: string;

/**
 * @since 9.0
 */
export var kCMFormatDescriptionChromaLocation_DV420: string;

/**
 * @since 9.0
 */
export var kCMFormatDescriptionChromaLocation_Left: string;

/**
 * @since 9.0
 */
export var kCMFormatDescriptionChromaLocation_Top: string;

/**
 * @since 9.0
 */
export var kCMFormatDescriptionChromaLocation_TopLeft: string;

/**
 * @since 9.0
 */
export var kCMFormatDescriptionColorPrimaries_DCI_P3: string;

/**
 * @since 9.0
 */
export var kCMFormatDescriptionColorPrimaries_EBU_3213: string;

/**
 * @since 9.0
 */
export var kCMFormatDescriptionColorPrimaries_ITU_R_2020: string;

/**
 * @since 9.0
 */
export var kCMFormatDescriptionColorPrimaries_ITU_R_709_2: string;

/**
 * @since 6.0
 */
export var kCMFormatDescriptionColorPrimaries_P22: string;

/**
 * @since 9.0
 */
export var kCMFormatDescriptionColorPrimaries_P3_D65: string;

/**
 * @since 9.0
 */
export var kCMFormatDescriptionColorPrimaries_SMPTE_C: string;

/**
 * @since 4.0
 */
export var kCMFormatDescriptionConformsToMPEG2VideoProfile: string;

export const kCMFormatDescriptionError_AllocationFailed: number;

export const kCMFormatDescriptionError_InvalidParameter: number;

export const kCMFormatDescriptionError_ValueNotAvailable: number;

/**
 * @since 4.0
 */
export var kCMFormatDescriptionExtensionKey_MetadataKeyTable: string;

/**
 * @since 13.0
 */
export var kCMFormatDescriptionExtension_AlphaChannelMode: string;

/**
 * @since 12.0
 */
export var kCMFormatDescriptionExtension_AlternativeTransferCharacteristics: string;

/**
 * @since 15.0
 */
export var kCMFormatDescriptionExtension_AmbientViewingEnvironment: string;

/**
 * @since 13.0
 */
export var kCMFormatDescriptionExtension_AuxiliaryTypeInfo: string;

/**
 * @since 15.0
 */
export var kCMFormatDescriptionExtension_BitsPerComponent: string;

/**
 * @since 4.0
 */
export var kCMFormatDescriptionExtension_BytesPerRow: string;

/**
 * @since 26.0
 */
export var kCMFormatDescriptionExtension_CameraCalibrationDataLensCollection: string;

/**
 * @since 9.0
 */
export var kCMFormatDescriptionExtension_ChromaLocationBottomField: string;

/**
 * @since 9.0
 */
export var kCMFormatDescriptionExtension_ChromaLocationTopField: string;

/**
 * @since 9.0
 */
export var kCMFormatDescriptionExtension_CleanAperture: string;

/**
 * @since 9.0
 */
export var kCMFormatDescriptionExtension_ColorPrimaries: string;

/**
 * @since 13.0
 */
export var kCMFormatDescriptionExtension_ContainsAlphaChannel: string;

/**
 * @since 17.0
 */
export var kCMFormatDescriptionExtension_ContentColorVolume: string;

/**
 * @since 11.0
 */
export var kCMFormatDescriptionExtension_ContentLightLevelInfo: string;

/**
 * @since 26.0
 */
export var kCMFormatDescriptionExtension_ConvertedFromExternalSphericalTags: string;

/**
 * @since 4.0
 */
export var kCMFormatDescriptionExtension_Depth: string;

/**
 * @since 9.0
 */
export var kCMFormatDescriptionExtension_FieldCount: string;

/**
 * @since 9.0
 */
export var kCMFormatDescriptionExtension_FieldDetail: string;

/**
 * @since 4.0
 */
export var kCMFormatDescriptionExtension_FormatName: string;

/**
 * @since 4.3
 */
export var kCMFormatDescriptionExtension_FullRangeVideo: string;

/**
 * @since 9.0
 */
export var kCMFormatDescriptionExtension_GammaLevel: string;

/**
 * @since 17.0
 */
export var kCMFormatDescriptionExtension_HasAdditionalViews: string;

/**
 * @since 17.0
 */
export var kCMFormatDescriptionExtension_HasLeftStereoEyeView: string;

/**
 * @since 17.0
 */
export var kCMFormatDescriptionExtension_HasRightStereoEyeView: string;

/**
 * @since 17.0
 */
export var kCMFormatDescriptionExtension_HeroEye: string;

/**
 * @since 17.0
 */
export var kCMFormatDescriptionExtension_HorizontalDisparityAdjustment: string;

/**
 * @since 15.0
 */
export var kCMFormatDescriptionExtension_HorizontalFieldOfView: string;

/**
 * @since 4.0
 */
export var kCMFormatDescriptionExtension_ICCProfile: string;

/**
 * @since 17.2
 */
export var kCMFormatDescriptionExtension_LogTransferFunction: string;

/**
 * @since 11.0
 */
export var kCMFormatDescriptionExtension_MasteringDisplayColorVolume: string;

/**
 * @since 4.0
 */
export var kCMFormatDescriptionExtension_OriginalCompressionSettings: string;

/**
 * @since 9.0
 */
export var kCMFormatDescriptionExtension_PixelAspectRatio: string;

/**
 * @since 18.0
 */
export var kCMFormatDescriptionExtension_ProjectionKind: string;

/**
 * @since 14.0
 */
export var kCMFormatDescriptionExtension_ProtectedContentOriginalFormat: string;

/**
 * @since 4.0
 */
export var kCMFormatDescriptionExtension_RevisionLevel: string;

/**
 * @since 4.0
 */
export var kCMFormatDescriptionExtension_SampleDescriptionExtensionAtoms: string;

/**
 * @since 4.0
 */
export var kCMFormatDescriptionExtension_SpatialQuality: string;

/**
 * @since 17.0
 */
export var kCMFormatDescriptionExtension_StereoCameraBaseline: string;

/**
 * @since 4.0
 */
export var kCMFormatDescriptionExtension_TemporalQuality: string;

/**
 * @since 9.0
 */
export var kCMFormatDescriptionExtension_TransferFunction: string;

/**
 * @since 4.0
 */
export var kCMFormatDescriptionExtension_Vendor: string;

/**
 * @since 4.0
 */
export var kCMFormatDescriptionExtension_VerbatimISOSampleEntry: string;

/**
 * @since 9.0
 */
export var kCMFormatDescriptionExtension_VerbatimImageDescription: string;

/**
 * @since 4.0
 */
export var kCMFormatDescriptionExtension_VerbatimSampleDescription: string;

/**
 * @since 4.0
 */
export var kCMFormatDescriptionExtension_Version: string;

/**
 * @since 18.0
 */
export var kCMFormatDescriptionExtension_ViewPackingKind: string;

/**
 * @since 9.0
 */
export var kCMFormatDescriptionExtension_YCbCrMatrix: string;

/**
 * @since 9.0
 */
export var kCMFormatDescriptionFieldDetail_SpatialFirstLineEarly: string;

/**
 * @since 9.0
 */
export var kCMFormatDescriptionFieldDetail_SpatialFirstLineLate: string;

/**
 * @since 9.0
 */
export var kCMFormatDescriptionFieldDetail_TemporalBottomFirst: string;

/**
 * @since 9.0
 */
export var kCMFormatDescriptionFieldDetail_TemporalTopFirst: string;

/**
 * @since 17.0
 */
export var kCMFormatDescriptionHeroEye_Left: string;

/**
 * @since 17.0
 */
export var kCMFormatDescriptionHeroEye_Right: string;

/**
 * @since 9.0
 */
export var kCMFormatDescriptionKey_CleanApertureHeight: string;

/**
 * @since 4.0
 */
export var kCMFormatDescriptionKey_CleanApertureHeightRational: string;

/**
 * @since 9.0
 */
export var kCMFormatDescriptionKey_CleanApertureHorizontalOffset: string;

/**
 * @since 4.0
 */
export var kCMFormatDescriptionKey_CleanApertureHorizontalOffsetRational: string;

/**
 * @since 9.0
 */
export var kCMFormatDescriptionKey_CleanApertureVerticalOffset: string;

/**
 * @since 4.0
 */
export var kCMFormatDescriptionKey_CleanApertureVerticalOffsetRational: string;

/**
 * @since 9.0
 */
export var kCMFormatDescriptionKey_CleanApertureWidth: string;

/**
 * @since 4.0
 */
export var kCMFormatDescriptionKey_CleanApertureWidthRational: string;

/**
 * @since 9.0
 */
export var kCMFormatDescriptionKey_PixelAspectRatioHorizontalSpacing: string;

/**
 * @since 9.0
 */
export var kCMFormatDescriptionKey_PixelAspectRatioVerticalSpacing: string;

/**
 * @since 17.2
 */
export var kCMFormatDescriptionLogTransferFunction_AppleLog: string;

/**
 * @since 27
 */
export var kCMFormatDescriptionLogTransferFunction_AppleLog2: string;

/**
 * @since 26.0
 */
export var kCMFormatDescriptionProjectionKind_AppleImmersiveVideo: string;

/**
 * @since 18.0
 */
export var kCMFormatDescriptionProjectionKind_Equirectangular: string;

/**
 * @since 18.0
 */
export var kCMFormatDescriptionProjectionKind_HalfEquirectangular: string;

/**
 * @since 26.0
 */
export var kCMFormatDescriptionProjectionKind_ParametricImmersive: string;

/**
 * @since 18.0
 */
export var kCMFormatDescriptionProjectionKind_Rectilinear: string;

/**
 * @since 9.0
 */
export var kCMFormatDescriptionTransferFunction_ITU_R_2020: string;

/**
 * @since 11.0
 */
export var kCMFormatDescriptionTransferFunction_ITU_R_2100_HLG: string;

/**
 * @since 9.0
 */
export var kCMFormatDescriptionTransferFunction_ITU_R_709_2: string;

/**
 * @since 12.0
 */
export var kCMFormatDescriptionTransferFunction_Linear: string;

/**
 * @since 9.0
 */
export var kCMFormatDescriptionTransferFunction_SMPTE_240M_1995: string;

/**
 * @since 11.0
 */
export var kCMFormatDescriptionTransferFunction_SMPTE_ST_2084_PQ: string;

/**
 * @since 10.0
 */
export var kCMFormatDescriptionTransferFunction_SMPTE_ST_428_1: string;

/**
 * @since 9.0
 */
export var kCMFormatDescriptionTransferFunction_UseGamma: string;

/**
 * @since 13.0
 */
export var kCMFormatDescriptionTransferFunction_sRGB: string;

/**
 * @since 4.0
 */
export var kCMFormatDescriptionVendor_Apple: string;

/**
 * @since 18.0
 */
export var kCMFormatDescriptionViewPackingKind_OverUnder: string;

/**
 * @since 18.0
 */
export var kCMFormatDescriptionViewPackingKind_SideBySide: string;

/**
 * @since 9.0
 */
export var kCMFormatDescriptionYCbCrMatrix_ITU_R_2020: string;

/**
 * @since 9.0
 */
export var kCMFormatDescriptionYCbCrMatrix_ITU_R_601_4: string;

/**
 * @since 9.0
 */
export var kCMFormatDescriptionYCbCrMatrix_ITU_R_709_2: string;

/**
 * @since 9.0
 */
export var kCMFormatDescriptionYCbCrMatrix_SMPTE_240M_1995: string;

/**
 * @since 11.0
 */
export var kCMHEVCTemporalLevelInfoKey_ConstraintIndicatorFlags: string;

/**
 * @since 11.0
 */
export var kCMHEVCTemporalLevelInfoKey_LevelIndex: string;

/**
 * @since 11.0
 */
export var kCMHEVCTemporalLevelInfoKey_ProfileCompatibilityFlags: string;

/**
 * @since 11.0
 */
export var kCMHEVCTemporalLevelInfoKey_ProfileIndex: string;

/**
 * @since 11.0
 */
export var kCMHEVCTemporalLevelInfoKey_ProfileSpace: string;

/**
 * @since 11.0
 */
export var kCMHEVCTemporalLevelInfoKey_TemporalLevel: string;

/**
 * @since 11.0
 */
export var kCMHEVCTemporalLevelInfoKey_TierFlag: string;

/**
 * @since 8.0
 */
export var kCMImageDescriptionFlavor_3GPFamily: string;

/**
 * @since 8.0
 */
export var kCMImageDescriptionFlavor_ISOFamily: string;

/**
 * @since 16.0
 */
export var kCMImageDescriptionFlavor_ISOFamilyWithAppleExtensions: string;

/**
 * @since 8.0
 */
export var kCMImageDescriptionFlavor_QuickTimeMovie: string;

export const kCMMPEG2VideoProfile_HDV_1080i50: number;

export const kCMMPEG2VideoProfile_HDV_1080i60: number;

export const kCMMPEG2VideoProfile_HDV_1080p24: number;

export const kCMMPEG2VideoProfile_HDV_1080p25: number;

export const kCMMPEG2VideoProfile_HDV_1080p30: number;

export const kCMMPEG2VideoProfile_HDV_720p24: number;

export const kCMMPEG2VideoProfile_HDV_720p25: number;

export const kCMMPEG2VideoProfile_HDV_720p30: number;

export const kCMMPEG2VideoProfile_HDV_720p50: number;

export const kCMMPEG2VideoProfile_HDV_720p60: number;

export const kCMMPEG2VideoProfile_XDCAM_EX_1080i50_VBR35: number;

export const kCMMPEG2VideoProfile_XDCAM_EX_1080i60_VBR35: number;

export const kCMMPEG2VideoProfile_XDCAM_EX_1080p24_VBR35: number;

export const kCMMPEG2VideoProfile_XDCAM_EX_1080p25_VBR35: number;

export const kCMMPEG2VideoProfile_XDCAM_EX_1080p30_VBR35: number;

export const kCMMPEG2VideoProfile_XDCAM_EX_720p24_VBR35: number;

export const kCMMPEG2VideoProfile_XDCAM_EX_720p25_VBR35: number;

export const kCMMPEG2VideoProfile_XDCAM_EX_720p30_VBR35: number;

export const kCMMPEG2VideoProfile_XDCAM_EX_720p50_VBR35: number;

export const kCMMPEG2VideoProfile_XDCAM_EX_720p60_VBR35: number;

export const kCMMPEG2VideoProfile_XDCAM_HD422_1080i50_CBR50: number;

export const kCMMPEG2VideoProfile_XDCAM_HD422_1080i60_CBR50: number;

export const kCMMPEG2VideoProfile_XDCAM_HD422_1080p24_CBR50: number;

export const kCMMPEG2VideoProfile_XDCAM_HD422_1080p25_CBR50: number;

export const kCMMPEG2VideoProfile_XDCAM_HD422_1080p30_CBR50: number;

export const kCMMPEG2VideoProfile_XDCAM_HD422_540p: number;

export const kCMMPEG2VideoProfile_XDCAM_HD422_720p24_CBR50: number;

export const kCMMPEG2VideoProfile_XDCAM_HD422_720p25_CBR50: number;

export const kCMMPEG2VideoProfile_XDCAM_HD422_720p30_CBR50: number;

export const kCMMPEG2VideoProfile_XDCAM_HD422_720p50_CBR50: number;

export const kCMMPEG2VideoProfile_XDCAM_HD422_720p60_CBR50: number;

export const kCMMPEG2VideoProfile_XDCAM_HD_1080i50_VBR35: number;

export const kCMMPEG2VideoProfile_XDCAM_HD_1080i60_VBR35: number;

export const kCMMPEG2VideoProfile_XDCAM_HD_1080p24_VBR35: number;

export const kCMMPEG2VideoProfile_XDCAM_HD_1080p25_VBR35: number;

export const kCMMPEG2VideoProfile_XDCAM_HD_1080p30_VBR35: number;

export const kCMMPEG2VideoProfile_XDCAM_HD_540p: number;

export const kCMMPEG2VideoProfile_XF: number;

export const kCMMediaType_Audio: number;

export const kCMMediaType_AuxiliaryPicture: number;

export const kCMMediaType_ClosedCaption: number;

export const kCMMediaType_Metadata: number;

export const kCMMediaType_Muxed: number;

export const kCMMediaType_Subtitle: number;

export const kCMMediaType_TaggedBufferGroup: number;

export const kCMMediaType_Text: number;

export const kCMMediaType_TimeCode: number;

export const kCMMediaType_Video: number;

export const kCMMemoryPoolError_AllocationFailed: number;

export const kCMMemoryPoolError_InvalidParameter: number;

/**
 * @since 6.0
 */
export var kCMMemoryPoolOption_AgeOutPeriod: string;

/**
 * @since 8.0
 */
export var kCMMetadataBaseDataType_AffineTransformF64: string;

/**
 * @since 8.0
 */
export var kCMMetadataBaseDataType_BMP: string;

/**
 * @since 8.0
 */
export var kCMMetadataBaseDataType_DimensionsF32: string;

/**
 * @since 26.0
 */
export var kCMMetadataBaseDataType_ExtendedRasterRectangleValue: string;

/**
 * @since 8.0
 */
export var kCMMetadataBaseDataType_Float32: string;

/**
 * @since 8.0
 */
export var kCMMetadataBaseDataType_Float64: string;

/**
 * @since 8.0
 */
export var kCMMetadataBaseDataType_GIF: string;

/**
 * @since 27.0
 */
export var kCMMetadataBaseDataType_ISOLatin1: string;

/**
 * @since 8.0
 */
export var kCMMetadataBaseDataType_JPEG: string;

/**
 * @since 9.0
 */
export var kCMMetadataBaseDataType_JSON: string;

/**
 * @since 27.0
 */
export var kCMMetadataBaseDataType_MacRoman: string;

/**
 * @since 8.0
 */
export var kCMMetadataBaseDataType_PNG: string;

/**
 * @since 13.0
 */
export var kCMMetadataBaseDataType_PerspectiveTransformF64: string;

/**
 * @since 8.0
 */
export var kCMMetadataBaseDataType_PointF32: string;

/**
 * @since 9.0
 */
export var kCMMetadataBaseDataType_PolygonF32: string;

/**
 * @since 9.0
 */
export var kCMMetadataBaseDataType_PolylineF32: string;

/**
 * @since 26.0
 */
export var kCMMetadataBaseDataType_RasterRectangleValue: string;

/**
 * @since 8.0
 */
export var kCMMetadataBaseDataType_RawData: string;

/**
 * @since 8.0
 */
export var kCMMetadataBaseDataType_RectF32: string;

/**
 * @since 8.0
 */
export var kCMMetadataBaseDataType_SInt16: string;

/**
 * @since 8.0
 */
export var kCMMetadataBaseDataType_SInt32: string;

/**
 * @since 8.0
 */
export var kCMMetadataBaseDataType_SInt64: string;

/**
 * @since 8.0
 */
export var kCMMetadataBaseDataType_SInt8: string;

/**
 * @since 8.0
 */
export var kCMMetadataBaseDataType_UInt16: string;

/**
 * @since 8.0
 */
export var kCMMetadataBaseDataType_UInt32: string;

/**
 * @since 8.0
 */
export var kCMMetadataBaseDataType_UInt64: string;

/**
 * @since 8.0
 */
export var kCMMetadataBaseDataType_UInt8: string;

/**
 * @since 8.0
 */
export var kCMMetadataBaseDataType_UTF16: string;

/**
 * @since 8.0
 */
export var kCMMetadataBaseDataType_UTF8: string;

export const kCMMetadataDataTypeRegistryError_AllocationFailed: number;

export const kCMMetadataDataTypeRegistryError_BadDataTypeIdentifier: number;

export const kCMMetadataDataTypeRegistryError_DataTypeAlreadyRegistered: number;

export const kCMMetadataDataTypeRegistryError_MultipleConformingBaseTypes: number;

export const kCMMetadataDataTypeRegistryError_RequiredParameterMissing: number;

export const kCMMetadataDataTypeRegistryError_RequiresConformingBaseType: number;

/**
 * @since 8.0
 */
export var kCMMetadataDataType_QuickTimeMetadataDirection: string;

/**
 * @since 8.0
 */
export var kCMMetadataDataType_QuickTimeMetadataLocation_ISO6709: string;

/**
 * @since 18.0
 */
export var kCMMetadataDataType_QuickTimeMetadataMilliLux: string;

/**
 * @since 27.0
 */
export var kCMMetadataDataType_QuickTimeMetadataSMPTE2094_50: string;

/**
 * @since 18.0
 */
export var kCMMetadataDataType_QuickTimeMetadataUUID: string;

/**
 * @since 8.0
 */
export var kCMMetadataFormatDescriptionKey_ConformingDataTypes: string;

/**
 * @since 8.0
 */
export var kCMMetadataFormatDescriptionKey_DataType: string;

/**
 * @since 8.0
 */
export var kCMMetadataFormatDescriptionKey_DataTypeNamespace: string;

/**
 * @since 27.0
 */
export var kCMMetadataFormatDescriptionKey_HumanReadableString: string;

/**
 * @since 8.0
 */
export var kCMMetadataFormatDescriptionKey_LanguageTag: string;

/**
 * @since 4.0
 */
export var kCMMetadataFormatDescriptionKey_LocalID: string;

/**
 * @since 4.0
 */
export var kCMMetadataFormatDescriptionKey_Namespace: string;

/**
 * @since 9.0
 */
export var kCMMetadataFormatDescriptionKey_SetupData: string;

/**
 * @since 9.0
 */
export var kCMMetadataFormatDescriptionKey_StructuralDependency: string;

/**
 * @since 4.0
 */
export var kCMMetadataFormatDescriptionKey_Value: string;

/**
 * @since 8.0
 */
export var kCMMetadataFormatDescriptionMetadataSpecificationKey_DataType: string;

/**
 * @since 8.0
 */
export var kCMMetadataFormatDescriptionMetadataSpecificationKey_ExtendedLanguageTag: string;

/**
 * @since 27.0
 */
export var kCMMetadataFormatDescriptionMetadataSpecificationKey_HumanReadableString: string;

/**
 * @since 8.0
 */
export var kCMMetadataFormatDescriptionMetadataSpecificationKey_Identifier: string;

/**
 * @since 9.0
 */
export var kCMMetadataFormatDescriptionMetadataSpecificationKey_SetupData: string;

/**
 * @since 9.0
 */
export var kCMMetadataFormatDescriptionMetadataSpecificationKey_StructuralDependency: string;

/**
 * @since 9.0
 */
export var kCMMetadataFormatDescription_StructuralDependencyKey_DependencyIsInvalidFlag: string;

export const kCMMetadataFormatType_Boxed: number;

export const kCMMetadataFormatType_EMSG: number;

export const kCMMetadataFormatType_ICY: number;

export const kCMMetadataFormatType_ID3: number;

export const kCMMetadataIdentifierError_AllocationFailed: number;

export const kCMMetadataIdentifierError_BadIdentifier: number;

export const kCMMetadataIdentifierError_BadKey: number;

export const kCMMetadataIdentifierError_BadKeyLength: number;

export const kCMMetadataIdentifierError_BadKeySpace: number;

export const kCMMetadataIdentifierError_BadKeyType: number;

export const kCMMetadataIdentifierError_BadNumberKey: number;

export const kCMMetadataIdentifierError_NoKeyValueAvailable: number;

export const kCMMetadataIdentifierError_RequiredParameterMissing: number;

/**
 * @since 27.0
 */
export var kCMMetadataIdentifier_ITUT_T35MetadataSMPTE2094_50: string;

/**
 * @since 8.0
 */
export var kCMMetadataIdentifier_QuickTimeMetadataDirection_Facing: string;

/**
 * @since 26.0
 */
export var kCMMetadataIdentifier_QuickTimeMetadataDisplayMaskRectangleMono: string;

/**
 * @since 26.0
 */
export var kCMMetadataIdentifier_QuickTimeMetadataDisplayMaskRectangleStereoLeft: string;

/**
 * @since 26.0
 */
export var kCMMetadataIdentifier_QuickTimeMetadataDisplayMaskRectangleStereoRight: string;

/**
 * @since 13.0
 */
export var kCMMetadataIdentifier_QuickTimeMetadataLivePhotoStillImageTransform: string;

/**
 * @since 13.2
 */
export var kCMMetadataIdentifier_QuickTimeMetadataLivePhotoStillImageTransformReferenceDimensions: string;

/**
 * @since 8.0
 */
export var kCMMetadataIdentifier_QuickTimeMetadataLocation_ISO6709: string;

/**
 * @since 8.0
 */
export var kCMMetadataIdentifier_QuickTimeMetadataPreferredAffineTransform: string;

/**
 * @since 26.0
 */
export var kCMMetadataIdentifier_QuickTimeMetadataPresentationImmersiveMedia: string;

/**
 * @since 18.0
 */
export var kCMMetadataIdentifier_QuickTimeMetadataSceneIlluminance: string;

/**
 * @since 18.0
 */
export var kCMMetadataIdentifier_QuickTimeMetadataSegmentIdentifier: string;

/**
 * @since 26.0
 */
export var kCMMetadataIdentifier_QuickTimeMetadataSpatialAudioMix: string;

/**
 * @since 9.0
 */
export var kCMMetadataIdentifier_QuickTimeMetadataVideoOrientation: string;

/**
 * @since 9.3
 */
export var kCMMetadataKeySpace_HLSDateRange: string;

/**
 * @since 8.0
 */
export var kCMMetadataKeySpace_ID3: string;

/**
 * @since 8.0
 */
export var kCMMetadataKeySpace_ISOUserData: string;

/**
 * @since 8.0
 */
export var kCMMetadataKeySpace_Icy: string;

/**
 * @since 8.0
 */
export var kCMMetadataKeySpace_QuickTimeMetadata: string;

/**
 * @since 8.0
 */
export var kCMMetadataKeySpace_QuickTimeUserData: string;

/**
 * @since 8.0
 */
export var kCMMetadataKeySpace_iTunes: string;

export const kCMMuxedStreamType_DV: number;

export const kCMMuxedStreamType_EmbeddedDeviceScreenRecording: number;

export const kCMMuxedStreamType_MPEG1System: number;

export const kCMMuxedStreamType_MPEG2Program: number;

export const kCMMuxedStreamType_MPEG2Transport: number;

export const kCMPersistentTrackID_Invalid: number;

export const kCMPixelFormat_16BE555: number;

export const kCMPixelFormat_16BE565: number;

export const kCMPixelFormat_16LE555: number;

export const kCMPixelFormat_16LE5551: number;

export const kCMPixelFormat_16LE565: number;

export const kCMPixelFormat_24RGB: number;

export const kCMPixelFormat_32ARGB: number;

export const kCMPixelFormat_32BGRA: number;

export const kCMPixelFormat_422YpCbCr10: number;

export const kCMPixelFormat_422YpCbCr16: number;

export const kCMPixelFormat_422YpCbCr8: number;

export const kCMPixelFormat_422YpCbCr8_yuvs: number;

export const kCMPixelFormat_4444YpCbCrA8: number;

export const kCMPixelFormat_444YpCbCr10: number;

export const kCMPixelFormat_444YpCbCr8: number;

export const kCMPixelFormat_8IndexedGray_WhiteIsZero: number;

/**
 * @since 13.0
 */
export var kCMSampleAttachmentKey_AudioIndependentSampleDecoderRefreshCount: string;

/**
 * @since 15.0
 */
export var kCMSampleAttachmentKey_CryptorSubsampleAuxiliaryData: string;

/**
 * @since 4.0
 */
export var kCMSampleAttachmentKey_DependsOnOthers: string;

/**
 * @since 4.0
 */
export var kCMSampleAttachmentKey_DisplayImmediately: string;

/**
 * @since 4.0
 */
export var kCMSampleAttachmentKey_DoNotDisplay: string;

/**
 * @since 4.0
 */
export var kCMSampleAttachmentKey_EarlierDisplayTimesAllowed: string;

/**
 * @since 16.0
 */
export var kCMSampleAttachmentKey_HDR10PlusPerFrameData: string;

/**
 * @since 11.0
 */
export var kCMSampleAttachmentKey_HEVCStepwiseTemporalSubLayerAccess: string;

/**
 * @since 11.0
 */
export var kCMSampleAttachmentKey_HEVCSyncSampleNALUnitType: string;

/**
 * @since 11.0
 */
export var kCMSampleAttachmentKey_HEVCTemporalLevelInfo: string;

/**
 * @since 11.0
 */
export var kCMSampleAttachmentKey_HEVCTemporalSubLayerAccess: string;

/**
 * @since 4.0
 */
export var kCMSampleAttachmentKey_HasRedundantCoding: string;

/**
 * @since 4.0
 */
export var kCMSampleAttachmentKey_IsDependedOnByOthers: string;

/**
 * @since 4.0
 */
export var kCMSampleAttachmentKey_NotSync: string;

/**
 * @since 4.0
 */
export var kCMSampleAttachmentKey_PartialSync: string;

/**
 * @since 11.0
 */
export var kCMSampleBufferAttachmentKey_CameraIntrinsicMatrix: string;

/**
 * @since 4.0
 */
export var kCMSampleBufferAttachmentKey_DisplayEmptyMediaImmediately: string;

/**
 * @since 4.0
 */
export var kCMSampleBufferAttachmentKey_DrainAfterDecoding: string;

/**
 * @since 6.0
 */
export var kCMSampleBufferAttachmentKey_DroppedFrameReason: string;

/**
 * @since 7.0
 */
export var kCMSampleBufferAttachmentKey_DroppedFrameReasonInfo: string;

/**
 * @since 4.0
 */
export var kCMSampleBufferAttachmentKey_EmptyMedia: string;

/**
 * @since 4.0
 */
export var kCMSampleBufferAttachmentKey_EndsPreviousSampleDuration: string;

/**
 * @since 4.0
 */
export var kCMSampleBufferAttachmentKey_FillDiscontinuitiesWithSilence: string;

/**
 * @since 8.0
 */
export var kCMSampleBufferAttachmentKey_ForceKeyFrame: string;

/**
 * @since 4.3
 */
export var kCMSampleBufferAttachmentKey_GradualDecoderRefresh: string;

/**
 * @since 4.0
 */
export var kCMSampleBufferAttachmentKey_PermanentEmptyMedia: string;

/**
 * @since 4.0
 */
export var kCMSampleBufferAttachmentKey_PostNotificationWhenConsumed: string;

/**
 * @since 4.0
 */
export var kCMSampleBufferAttachmentKey_ResetDecoderBeforeDecoding: string;

/**
 * @since 4.0
 */
export var kCMSampleBufferAttachmentKey_ResumeOutput: string;

/**
 * @since 4.0
 */
export var kCMSampleBufferAttachmentKey_Reverse: string;

/**
 * @since 4.0
 */
export var kCMSampleBufferAttachmentKey_SampleReferenceByteOffset: string;

/**
 * @since 4.0
 */
export var kCMSampleBufferAttachmentKey_SampleReferenceURL: string;

/**
 * @since 4.0
 */
export var kCMSampleBufferAttachmentKey_SpeedMultiplier: string;

/**
 * @since 9.0
 */
export var kCMSampleBufferAttachmentKey_StillImageLensStabilizationInfo: string;

/**
 * @since 4.0
 */
export var kCMSampleBufferAttachmentKey_TransitionID: string;

/**
 * @since 4.0
 */
export var kCMSampleBufferAttachmentKey_TrimDurationAtEnd: string;

/**
 * @since 4.0
 */
export var kCMSampleBufferAttachmentKey_TrimDurationAtStart: string;

/**
 * @since 5.0
 */
export var kCMSampleBufferConduitNotificationParameter_MaxUpcomingOutputPTS: string;

/**
 * @since 4.3
 */
export var kCMSampleBufferConduitNotificationParameter_MinUpcomingOutputPTS: string;

/**
 * @since 4.0
 */
export var kCMSampleBufferConduitNotificationParameter_ResumeTag: string;

/**
 * @since 4.3
 */
export var kCMSampleBufferConduitNotificationParameter_UpcomingOutputPTSRangeMayOverlapQueuedOutputPTSRange: string;

/**
 * @since 4.0
 */
export var kCMSampleBufferConduitNotification_InhibitOutputUntil: string;

/**
 * @since 4.0
 */
export var kCMSampleBufferConduitNotification_ResetOutput: string;

/**
 * @since 4.3
 */
export var kCMSampleBufferConduitNotification_UpcomingOutputPTSRangeChanged: string;

/**
 * @since 4.0
 */
export var kCMSampleBufferConsumerNotification_BufferConsumed: string;

/**
 * @since 7.0
 */
export var kCMSampleBufferDroppedFrameReasonInfo_CameraModeSwitch: string;

/**
 * @since 6.0
 */
export var kCMSampleBufferDroppedFrameReason_Discontinuity: string;

/**
 * @since 6.0
 */
export var kCMSampleBufferDroppedFrameReason_FrameWasLate: string;

/**
 * @since 6.0
 */
export var kCMSampleBufferDroppedFrameReason_OutOfBuffers: string;

export const kCMSampleBufferError_AllocationFailed: number;

export const kCMSampleBufferError_AlreadyHasDataBuffer: number;

export const kCMSampleBufferError_ArrayTooSmall: number;

export const kCMSampleBufferError_BufferHasNoSampleSizes: number;

export const kCMSampleBufferError_BufferHasNoSampleTimingInfo: number;

export const kCMSampleBufferError_BufferNotReady: number;

export const kCMSampleBufferError_CannotSubdivide: number;

export const kCMSampleBufferError_DataCanceled: number;

export const kCMSampleBufferError_DataFailed: number;

export const kCMSampleBufferError_InvalidEntryCount: number;

export const kCMSampleBufferError_InvalidMediaFormat: number;

export const kCMSampleBufferError_InvalidMediaTypeForOperation: number;

export const kCMSampleBufferError_InvalidSampleData: number;

export const kCMSampleBufferError_Invalidated: number;

export const kCMSampleBufferError_RequiredParameterMissing: number;

export const kCMSampleBufferError_SampleIndexOutOfRange: number;

export const kCMSampleBufferError_SampleTimingInfoInvalid: number;

export const kCMSampleBufferFlag_AudioBufferList_Assure16ByteAlignment: number;

/**
 * @since 9.0
 */
export var kCMSampleBufferLensStabilizationInfo_Active: string;

/**
 * @since 9.0
 */
export var kCMSampleBufferLensStabilizationInfo_Off: string;

/**
 * @since 9.0
 */
export var kCMSampleBufferLensStabilizationInfo_OutOfRange: string;

/**
 * @since 9.0
 */
export var kCMSampleBufferLensStabilizationInfo_Unavailable: string;

/**
 * @since 8.0
 */
export var kCMSampleBufferNotificationParameter_OSStatus: string;

/**
 * @since 4.0
 */
export var kCMSampleBufferNotification_DataBecameReady: string;

/**
 * @since 8.0
 */
export var kCMSampleBufferNotification_DataFailed: string;

export const kCMSimpleQueueError_AllocationFailed: number;

export const kCMSimpleQueueError_ParameterOutOfRange: number;

export const kCMSimpleQueueError_QueueIsFull: number;

export const kCMSimpleQueueError_RequiredParameterMissing: number;

/**
 * @since 8.0
 */
export var kCMSoundDescriptionFlavor_3GPFamily: string;

/**
 * @since 8.0
 */
export var kCMSoundDescriptionFlavor_ISOFamily: string;

/**
 * @since 8.0
 */
export var kCMSoundDescriptionFlavor_QuickTimeMovie: string;

/**
 * @since 8.0
 */
export var kCMSoundDescriptionFlavor_QuickTimeMovieV2: string;

export const kCMSubtitleFormatType_3GText: number;

export const kCMSubtitleFormatType_WebVTT: number;

export const kCMSyncError_AllocationFailed: number;

export const kCMSyncError_InvalidParameter: number;

export const kCMSyncError_MissingRequiredParameter: number;

export const kCMSyncError_RateMustBeNonZero: number;

/**
 * @since 17.0
 */
export var kCMTagCategoryKey: string;

/**
 * @since 17.0
 */
export var kCMTagCollectionTagsArrayKey: string;

/**
 * @since 17.0
 */
export var kCMTagDataTypeKey: string;

/**
 * @since 17.0
 */
export var kCMTagInvalid: CMTag;

/**
 * @since 17.0
 */
export var kCMTagMediaSubTypeMebx: CMTag;

/**
 * @since 17.0
 */
export var kCMTagMediaTypeAudio: CMTag;

/**
 * @since 17.0
 */
export var kCMTagMediaTypeMetadata: CMTag;

/**
 * @since 17.0
 */
export var kCMTagMediaTypeVideo: CMTag;

/**
 * @since 17.0
 */
export var kCMTagPackingTypeNone: CMTag;

/**
 * @since 17.0
 */
export var kCMTagPackingTypeOverUnder: CMTag;

/**
 * @since 17.0
 */
export var kCMTagPackingTypeSideBySide: CMTag;

/**
 * @since 17.0
 */
export var kCMTagProjectionTypeEquirectangular: CMTag;

/**
 * @since 17.0
 */
export var kCMTagProjectionTypeFisheye: CMTag;

/**
 * @since 18.0
 */
export var kCMTagProjectionTypeHalfEquirectangular: CMTag;

/**
 * @since 26.0
 */
export var kCMTagProjectionTypeParametricImmersive: CMTag;

/**
 * @since 17.0
 */
export var kCMTagProjectionTypeRectangular: CMTag;

/**
 * @since 17.0
 */
export var kCMTagStereoInterpretationOrderReversed: CMTag;

/**
 * @since 17.0
 */
export var kCMTagStereoLeftAndRightEye: CMTag;

/**
 * @since 17.0
 */
export var kCMTagStereoLeftEye: CMTag;

/**
 * @since 17.0
 */
export var kCMTagStereoNone: CMTag;

/**
 * @since 17.0
 */
export var kCMTagStereoRightEye: CMTag;

/**
 * @since 17.0
 */
export var kCMTagValueKey: string;

export const kCMTaggedBufferGroupFormatType_TaggedBufferGroup: number;

export const kCMTextDisplayFlag_allSubtitlesForced: number;

export const kCMTextDisplayFlag_continuousKaraoke: number;

export const kCMTextDisplayFlag_fillTextRegion: number;

export const kCMTextDisplayFlag_forcedSubtitlesPresent: number;

export const kCMTextDisplayFlag_obeySubtitleFormatting: number;

export const kCMTextDisplayFlag_scrollDirectionMask: number;

export const kCMTextDisplayFlag_scrollDirection_bottomToTop: number;

export const kCMTextDisplayFlag_scrollDirection_leftToRight: number;

export const kCMTextDisplayFlag_scrollDirection_rightToLeft: number;

export const kCMTextDisplayFlag_scrollDirection_topToBottom: number;

export const kCMTextDisplayFlag_scrollIn: number;

export const kCMTextDisplayFlag_scrollOut: number;

export const kCMTextDisplayFlag_writeTextVertically: number;

/**
 * @since 4.0
 */
export var kCMTextFormatDescriptionColor_Alpha: string;

/**
 * @since 4.0
 */
export var kCMTextFormatDescriptionColor_Blue: string;

/**
 * @since 4.0
 */
export var kCMTextFormatDescriptionColor_Green: string;

/**
 * @since 4.0
 */
export var kCMTextFormatDescriptionColor_Red: string;

/**
 * @since 4.0
 */
export var kCMTextFormatDescriptionExtension_BackgroundColor: string;

/**
 * @since 4.0
 */
export var kCMTextFormatDescriptionExtension_DefaultFontName: string;

/**
 * @since 4.0
 */
export var kCMTextFormatDescriptionExtension_DefaultStyle: string;

/**
 * @since 4.0
 */
export var kCMTextFormatDescriptionExtension_DefaultTextBox: string;

/**
 * @since 4.0
 */
export var kCMTextFormatDescriptionExtension_DisplayFlags: string;

/**
 * @since 4.0
 */
export var kCMTextFormatDescriptionExtension_FontTable: string;

/**
 * @since 4.0
 */
export var kCMTextFormatDescriptionExtension_HorizontalJustification: string;

/**
 * @since 4.0
 */
export var kCMTextFormatDescriptionExtension_TextJustification: string;

/**
 * @since 4.0
 */
export var kCMTextFormatDescriptionExtension_VerticalJustification: string;

/**
 * @since 4.0
 */
export var kCMTextFormatDescriptionRect_Bottom: string;

/**
 * @since 4.0
 */
export var kCMTextFormatDescriptionRect_Left: string;

/**
 * @since 4.0
 */
export var kCMTextFormatDescriptionRect_Right: string;

/**
 * @since 4.0
 */
export var kCMTextFormatDescriptionRect_Top: string;

/**
 * @since 4.0
 */
export var kCMTextFormatDescriptionStyle_Ascent: string;

/**
 * @since 4.0
 */
export var kCMTextFormatDescriptionStyle_EndChar: string;

/**
 * @since 4.0
 */
export var kCMTextFormatDescriptionStyle_Font: string;

/**
 * @since 4.0
 */
export var kCMTextFormatDescriptionStyle_FontFace: string;

/**
 * @since 4.0
 */
export var kCMTextFormatDescriptionStyle_FontSize: string;

/**
 * @since 4.0
 */
export var kCMTextFormatDescriptionStyle_ForegroundColor: string;

/**
 * @since 4.0
 */
export var kCMTextFormatDescriptionStyle_Height: string;

/**
 * @since 4.0
 */
export var kCMTextFormatDescriptionStyle_StartChar: string;

export const kCMTextFormatType_3GText: number;

export const kCMTextFormatType_QTText: number;

export const kCMTextJustification_bottom_right: number;

export const kCMTextJustification_centered: number;

export const kCMTextJustification_left_top: number;

/**
 * @since 7.0
 */
export var kCMTextMarkupAlignmentType_End: string;

/**
 * @since 7.0
 */
export var kCMTextMarkupAlignmentType_Left: string;

/**
 * @since 7.0
 */
export var kCMTextMarkupAlignmentType_Middle: string;

/**
 * @since 7.0
 */
export var kCMTextMarkupAlignmentType_Right: string;

/**
 * @since 7.0
 */
export var kCMTextMarkupAlignmentType_Start: string;

/**
 * @since 7.0
 */
export var kCMTextMarkupAttribute_Alignment: string;

/**
 * @since 6.0
 */
export var kCMTextMarkupAttribute_BackgroundColorARGB: string;

/**
 * @since 7.0
 */
export var kCMTextMarkupAttribute_BaseFontSizePercentageRelativeToVideoHeight: string;

/**
 * @since 6.0
 */
export var kCMTextMarkupAttribute_BoldStyle: string;

/**
 * @since 7.0
 */
export var kCMTextMarkupAttribute_CharacterBackgroundColorARGB: string;

/**
 * @since 7.0
 */
export var kCMTextMarkupAttribute_CharacterEdgeStyle: string;

/**
 * @since 6.0
 */
export var kCMTextMarkupAttribute_FontFamilyName: string;

/**
 * @since 16.0
 */
export var kCMTextMarkupAttribute_FontFamilyNameList: string;

/**
 * @since 6.0
 */
export var kCMTextMarkupAttribute_ForegroundColorARGB: string;

/**
 * @since 7.0
 */
export var kCMTextMarkupAttribute_GenericFontFamilyName: string;

/**
 * @since 6.0
 */
export var kCMTextMarkupAttribute_ItalicStyle: string;

/**
 * @since 7.0
 */
export var kCMTextMarkupAttribute_OrthogonalLinePositionPercentageRelativeToWritingDirection: string;

/**
 * @since 6.0
 */
export var kCMTextMarkupAttribute_RelativeFontSize: string;

/**
 * @since 7.0
 */
export var kCMTextMarkupAttribute_TextPositionPercentageRelativeToWritingDirection: string;

/**
 * @since 6.0
 */
export var kCMTextMarkupAttribute_UnderlineStyle: string;

/**
 * @since 7.0
 */
export var kCMTextMarkupAttribute_VerticalLayout: string;

/**
 * @since 7.0
 */
export var kCMTextMarkupAttribute_WritingDirectionSizePercentage: string;

/**
 * @since 7.0
 */
export var kCMTextMarkupCharacterEdgeStyle_Depressed: string;

/**
 * @since 7.0
 */
export var kCMTextMarkupCharacterEdgeStyle_DropShadow: string;

/**
 * @since 7.0
 */
export var kCMTextMarkupCharacterEdgeStyle_None: string;

/**
 * @since 7.0
 */
export var kCMTextMarkupCharacterEdgeStyle_Raised: string;

/**
 * @since 7.0
 */
export var kCMTextMarkupCharacterEdgeStyle_Uniform: string;

/**
 * @since 7.0
 */
export var kCMTextMarkupGenericFontName_Casual: string;

/**
 * @since 7.0
 */
export var kCMTextMarkupGenericFontName_Cursive: string;

/**
 * @since 7.0
 */
export var kCMTextMarkupGenericFontName_Default: string;

/**
 * @since 7.0
 */
export var kCMTextMarkupGenericFontName_Fantasy: string;

/**
 * @since 7.0
 */
export var kCMTextMarkupGenericFontName_Monospace: string;

/**
 * @since 7.0
 */
export var kCMTextMarkupGenericFontName_MonospaceSansSerif: string;

/**
 * @since 7.0
 */
export var kCMTextMarkupGenericFontName_MonospaceSerif: string;

/**
 * @since 7.0
 */
export var kCMTextMarkupGenericFontName_ProportionalSansSerif: string;

/**
 * @since 7.0
 */
export var kCMTextMarkupGenericFontName_ProportionalSerif: string;

/**
 * @since 7.0
 */
export var kCMTextMarkupGenericFontName_SansSerif: string;

/**
 * @since 7.0
 */
export var kCMTextMarkupGenericFontName_Serif: string;

/**
 * @since 7.0
 */
export var kCMTextMarkupGenericFontName_SmallCapital: string;

/**
 * @since 7.0
 */
export var kCMTextVerticalLayout_LeftToRight: string;

/**
 * @since 7.0
 */
export var kCMTextVerticalLayout_RightToLeft: string;

export const kCMTimeCodeFlag_24HourMax: number;

export const kCMTimeCodeFlag_DropFrame: number;

export const kCMTimeCodeFlag_NegTimesOK: number;

/**
 * @since 4.0
 */
export var kCMTimeCodeFormatDescriptionExtension_SourceReferenceName: string;

/**
 * @since 4.0
 */
export var kCMTimeCodeFormatDescriptionKey_LangCode: string;

/**
 * @since 4.0
 */
export var kCMTimeCodeFormatDescriptionKey_Value: string;

export const kCMTimeCodeFormatType_Counter32: number;

export const kCMTimeCodeFormatType_Counter64: number;

export const kCMTimeCodeFormatType_TimeCode32: number;

export const kCMTimeCodeFormatType_TimeCode64: number;

/**
 * @since 4.0
 */
export var kCMTimeEpochKey: string;

/**
 * @since 4.0
 */
export var kCMTimeFlagsKey: string;

/**
 * @since 4.0
 */
export var kCMTimeIndefinite: CMTime;

/**
 * @since 4.0
 */
export var kCMTimeInvalid: CMTime;

/**
 * @since 9.0
 */
export var kCMTimeMappingInvalid: CMTimeMapping;

/**
 * @since 9.0
 */
export var kCMTimeMappingSourceKey: string;

/**
 * @since 9.0
 */
export var kCMTimeMappingTargetKey: string;

/**
 * @since 4.0
 */
export var kCMTimeNegativeInfinity: CMTime;

/**
 * @since 4.0
 */
export var kCMTimePositiveInfinity: CMTime;

/**
 * @since 4.0
 */
export var kCMTimeRangeDurationKey: string;

/**
 * @since 4.0
 */
export var kCMTimeRangeInvalid: CMTimeRange;

/**
 * @since 4.0
 */
export var kCMTimeRangeStartKey: string;

/**
 * @since 4.0
 */
export var kCMTimeRangeZero: CMTimeRange;

/**
 * @since 4.0
 */
export var kCMTimeScaleKey: string;

/**
 * @since 4.0
 */
export var kCMTimeValueKey: string;

/**
 * @since 4.0
 */
export var kCMTimeZero: CMTime;

export const kCMTimebaseError_AllocationFailed: number;

export const kCMTimebaseError_InvalidParameter: number;

export const kCMTimebaseError_MissingRequiredParameter: number;

export const kCMTimebaseError_ReadOnly: number;

export const kCMTimebaseError_TimerIntervalTooShort: number;

/**
 * @since 7.0
 */
export var kCMTimebaseNotificationKey_EventTime: string;

/**
 * @since 6.0
 */
export var kCMTimebaseNotification_EffectiveRateChanged: string;

/**
 * @since 6.0
 */
export var kCMTimebaseNotification_TimeJumped: string;

/**
 * @since 4.0
 */
export var kCMTimingInfoInvalid: CMSampleTimingInfo;

export const kCMVideoCodecType_422YpCbCr8: number;

export const kCMVideoCodecType_AV1: number;

export const kCMVideoCodecType_Animation: number;

export const kCMVideoCodecType_AppleProRes422: number;

export const kCMVideoCodecType_AppleProRes422HQ: number;

export const kCMVideoCodecType_AppleProRes422LT: number;

export const kCMVideoCodecType_AppleProRes422Proxy: number;

export const kCMVideoCodecType_AppleProRes4444: number;

export const kCMVideoCodecType_AppleProRes4444XQ: number;

export const kCMVideoCodecType_AppleProResRAW: number;

export const kCMVideoCodecType_AppleProResRAWHQ: number;

export const kCMVideoCodecType_Cinepak: number;

export const kCMVideoCodecType_DVCNTSC: number;

export const kCMVideoCodecType_DVCPAL: number;

export const kCMVideoCodecType_DVCPROHD1080i50: number;

export const kCMVideoCodecType_DVCPROHD1080i60: number;

export const kCMVideoCodecType_DVCPROHD1080p25: number;

export const kCMVideoCodecType_DVCPROHD1080p30: number;

export const kCMVideoCodecType_DVCPROHD720p50: number;

export const kCMVideoCodecType_DVCPROHD720p60: number;

export const kCMVideoCodecType_DVCPro50NTSC: number;

export const kCMVideoCodecType_DVCPro50PAL: number;

export const kCMVideoCodecType_DVCProPAL: number;

export const kCMVideoCodecType_DepthHEVC: number;

export const kCMVideoCodecType_DisparityHEVC: number;

export const kCMVideoCodecType_DolbyVisionHEVC: number;

export const kCMVideoCodecType_H263: number;

export const kCMVideoCodecType_H264: number;

export const kCMVideoCodecType_HEVC: number;

export const kCMVideoCodecType_HEVCWithAlpha: number;

export const kCMVideoCodecType_JPEG: number;

export const kCMVideoCodecType_JPEG_OpenDML: number;

export const kCMVideoCodecType_JPEG_XL: number;

export const kCMVideoCodecType_MPEG1Video: number;

export const kCMVideoCodecType_MPEG2Video: number;

export const kCMVideoCodecType_MPEG4Video: number;

export const kCMVideoCodecType_SorensonVideo: number;

export const kCMVideoCodecType_SorensonVideo3: number;

export const kCMVideoCodecType_VP9: number;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/CoreMedia": typeof import("ns:native/ios/CoreMedia");
	}
}

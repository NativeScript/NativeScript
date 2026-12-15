/// <reference path="./ns!MediaToolbox.d.ts" />
/// <reference path="./global!AudioToolbox.d.ts" />
/// <reference path="./global!CoreMedia.d.ts" />
declare var MTAudioProcessingTapCallbacks: typeof import("ns:native/ios/MediaToolbox").MTAudioProcessingTapCallbacks;
type MTAudioProcessingTapCallbacks = import("ns:native/ios/MediaToolbox").MTAudioProcessingTapCallbacks;
declare function MTAudioProcessingTapCreate(...args: Parameters<typeof import("ns:native/ios/MediaToolbox").MTAudioProcessingTapCreate>): ReturnType<typeof import("ns:native/ios/MediaToolbox").MTAudioProcessingTapCreate>;
declare function MTAudioProcessingTapCreateWithPreferredFormat(...args: Parameters<typeof import("ns:native/ios/MediaToolbox").MTAudioProcessingTapCreateWithPreferredFormat>): ReturnType<typeof import("ns:native/ios/MediaToolbox").MTAudioProcessingTapCreateWithPreferredFormat>;
declare function MTAudioProcessingTapGetSourceAudio(...args: Parameters<typeof import("ns:native/ios/MediaToolbox").MTAudioProcessingTapGetSourceAudio>): ReturnType<typeof import("ns:native/ios/MediaToolbox").MTAudioProcessingTapGetSourceAudio>;
declare function MTAudioProcessingTapGetStorage(...args: Parameters<typeof import("ns:native/ios/MediaToolbox").MTAudioProcessingTapGetStorage>): ReturnType<typeof import("ns:native/ios/MediaToolbox").MTAudioProcessingTapGetStorage>;
declare function MTAudioProcessingTapGetTypeID(...args: Parameters<typeof import("ns:native/ios/MediaToolbox").MTAudioProcessingTapGetTypeID>): ReturnType<typeof import("ns:native/ios/MediaToolbox").MTAudioProcessingTapGetTypeID>;
declare function MTCopyLocalizedNameForMediaSubType(...args: Parameters<typeof import("ns:native/ios/MediaToolbox").MTCopyLocalizedNameForMediaSubType>): ReturnType<typeof import("ns:native/ios/MediaToolbox").MTCopyLocalizedNameForMediaSubType>;
declare function MTCopyLocalizedNameForMediaType(...args: Parameters<typeof import("ns:native/ios/MediaToolbox").MTCopyLocalizedNameForMediaType>): ReturnType<typeof import("ns:native/ios/MediaToolbox").MTCopyLocalizedNameForMediaType>;
declare var kMTAudioProcessingTapCallbacksVersion_0: typeof import("ns:native/ios/MediaToolbox").kMTAudioProcessingTapCallbacksVersion_0;
declare var kMTAudioProcessingTapCreationFlag_PostEffects: typeof import("ns:native/ios/MediaToolbox").kMTAudioProcessingTapCreationFlag_PostEffects;
declare var kMTAudioProcessingTapCreationFlag_PreEffects: typeof import("ns:native/ios/MediaToolbox").kMTAudioProcessingTapCreationFlag_PreEffects;
declare var kMTAudioProcessingTapFlag_EndOfStream: typeof import("ns:native/ios/MediaToolbox").kMTAudioProcessingTapFlag_EndOfStream;
declare var kMTAudioProcessingTapFlag_StartOfStream: typeof import("ns:native/ios/MediaToolbox").kMTAudioProcessingTapFlag_StartOfStream;

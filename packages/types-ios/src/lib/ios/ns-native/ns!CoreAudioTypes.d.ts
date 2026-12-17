/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/CoreAudioTypes" {
import type * as interop from "ns:interop";
export * from "ns:native/ios/CoreFoundation";
export { getopt } from "ns:native/ios/Darwin";
export { mknod } from "ns:native/ios/Darwin";
export { optarg } from "ns:native/ios/Darwin";
export { opterr } from "ns:native/ios/Darwin";
export { optind } from "ns:native/ios/Darwin";
export { optopt } from "ns:native/ios/Darwin";
export { optreset } from "ns:native/ios/Darwin";
export { swab } from "ns:native/ios/_DarwinFoundation2";
export { timezone } from "ns:native/ios/Darwin";

export const enum AVAudioSessionErrorCode {

	None = 0,

	MediaServicesFailed = 1836282486,

	IsBusy = 560030580,

	IncompatibleCategory = 560161140,

	CannotInterruptOthers = 560557684,

	MissingEntitlement = 1701737535,

	SiriIsRecording = 1936290409,

	CannotStartPlaying = 561015905,

	CannotStartRecording = 561145187,

	BadParam = -50,

	InsufficientPriority = 561017449,

	ResourceNotAvailable = 561145203,

	Unspecified = 2003329396,

	ExpiredSession = 561210739,

	SessionNotActive = 1768841571
}

export const AVAudioSessionErrorInsufficientPriority: number;

export interface AudioBuffer {
	mNumberChannels: number;
	mDataByteSize: number;
	mData: interop.Pointer | interop.Reference<any> | null;
}
export var AudioBuffer: interop.StructType<AudioBuffer>;

export interface AudioBufferList {
	mNumberBuffers: number;
	mBuffers: interop.Reference<AudioBuffer>;
}
export var AudioBufferList: interop.StructType<AudioBufferList>;

export const enum AudioChannelBitmap {

	kAudioChannelBit_Left = 1,

	kAudioChannelBit_Right = 2,

	kAudioChannelBit_Center = 4,

	kAudioChannelBit_LFEScreen = 8,

	kAudioChannelBit_LeftSurround = 16,

	kAudioChannelBit_RightSurround = 32,

	kAudioChannelBit_LeftCenter = 64,

	kAudioChannelBit_RightCenter = 128,

	kAudioChannelBit_CenterSurround = 256,

	kAudioChannelBit_LeftSurroundDirect = 512,

	kAudioChannelBit_RightSurroundDirect = 1024,

	kAudioChannelBit_TopCenterSurround = 2048,

	kAudioChannelBit_VerticalHeightLeft = 4096,

	kAudioChannelBit_VerticalHeightCenter = 8192,

	kAudioChannelBit_VerticalHeightRight = 16384,

	kAudioChannelBit_TopBackLeft = 32768,

	kAudioChannelBit_TopBackCenter = 65536,

	kAudioChannelBit_TopBackRight = 131072,

	kAudioChannelBit_LeftTopFront = 4096,

	kAudioChannelBit_CenterTopFront = 8192,

	kAudioChannelBit_RightTopFront = 16384,

	kAudioChannelBit_LeftTopMiddle = 2097152,

	kAudioChannelBit_CenterTopMiddle = 2048,

	kAudioChannelBit_RightTopMiddle = 8388608,

	kAudioChannelBit_LeftTopRear = 16777216,

	kAudioChannelBit_CenterTopRear = 33554432,

	kAudioChannelBit_RightTopRear = 67108864
}

export const enum AudioChannelCoordinateIndex {

	kAudioChannelCoordinates_LeftRight = 0,

	kAudioChannelCoordinates_BackFront = 1,

	kAudioChannelCoordinates_DownUp = 2,

	kAudioChannelCoordinates_Azimuth = 0,

	kAudioChannelCoordinates_Elevation = 1,

	kAudioChannelCoordinates_Distance = 2
}

export interface AudioChannelDescription {
	mChannelLabel: number;
	mChannelFlags: AudioChannelFlags;
	mCoordinates: interop.Reference<number>;
}
export var AudioChannelDescription: interop.StructType<AudioChannelDescription>;

export const enum AudioChannelFlags {

	kAudioChannelFlags_AllOff = 0,

	kAudioChannelFlags_RectangularCoordinates = 1,

	kAudioChannelFlags_SphericalCoordinates = 2,

	kAudioChannelFlags_Meters = 4
}

export interface AudioChannelLayout {
	mChannelLayoutTag: number;
	mChannelBitmap: AudioChannelBitmap;
	mNumberChannelDescriptions: number;
	mChannelDescriptions: interop.Reference<AudioChannelDescription>;
}
export var AudioChannelLayout: interop.StructType<AudioChannelLayout>;

export interface AudioClassDescription {
	mType: number;
	mSubType: number;
	mManufacturer: number;
}
export var AudioClassDescription: interop.StructType<AudioClassDescription>;

export interface AudioFormatListItem {
	mASBD: AudioStreamBasicDescription;
	mChannelLayoutTag: number;
}
export var AudioFormatListItem: interop.StructType<AudioFormatListItem>;

export interface AudioStreamBasicDescription {
	mSampleRate: number;
	mFormatID: number;
	mFormatFlags: number;
	mBytesPerPacket: number;
	mFramesPerPacket: number;
	mBytesPerFrame: number;
	mChannelsPerFrame: number;
	mBitsPerChannel: number;
	mReserved: number;
}
export var AudioStreamBasicDescription: interop.StructType<AudioStreamBasicDescription>;

export interface AudioStreamPacketDependencyDescription {
	mIsIndependentlyDecodable: number;
	mPreRollCount: number;
	mFlags: number;
	mReserved: number;
}
export var AudioStreamPacketDependencyDescription: interop.StructType<AudioStreamPacketDependencyDescription>;

export interface AudioStreamPacketDescription {
	mStartOffset: number;
	mVariableFramesInPacket: number;
	mDataByteSize: number;
}
export var AudioStreamPacketDescription: interop.StructType<AudioStreamPacketDescription>;

export interface AudioTimeStamp {
	mSampleTime: number;
	mHostTime: number;
	mRateScalar: number;
	mWordClockTime: number;
	mSMPTETime: SMPTETime;
	mFlags: AudioTimeStampFlags;
	mReserved: number;
}
export var AudioTimeStamp: interop.StructType<AudioTimeStamp>;

export const enum AudioTimeStampFlags {

	kAudioTimeStampNothingValid = 0,

	kAudioTimeStampSampleTimeValid = 1,

	kAudioTimeStampHostTimeValid = 2,

	kAudioTimeStampRateScalarValid = 4,

	kAudioTimeStampWordClockTimeValid = 8,

	kAudioTimeStampSMPTETimeValid = 16,

	kAudioTimeStampSampleHostTimeValid = 3
}

export interface AudioValueRange {
	mMinimum: number;
	mMaximum: number;
}
export var AudioValueRange: interop.StructType<AudioValueRange>;

export interface AudioValueTranslation {
	mInputData: interop.Pointer | interop.Reference<any> | null;
	mInputDataSize: number;
	mOutputData: interop.Pointer | interop.Reference<any> | null;
	mOutputDataSize: number;
}
export var AudioValueTranslation: interop.StructType<AudioValueTranslation>;

export const enum MPEG4ObjectID {

	kMPEG4Object_AAC_Main = 1,

	kMPEG4Object_AAC_LC = 2,

	kMPEG4Object_AAC_SSR = 3,

	kMPEG4Object_AAC_LTP = 4,

	kMPEG4Object_AAC_SBR = 5,

	kMPEG4Object_AAC_Scalable = 6,

	kMPEG4Object_TwinVQ = 7,

	kMPEG4Object_CELP = 8,

	kMPEG4Object_HVXC = 9
}

export interface SMPTETime {
	mSubframes: number;
	mSubframeDivisor: number;
	mCounter: number;
	mType: SMPTETimeType;
	mFlags: SMPTETimeFlags;
	mHours: number;
	mMinutes: number;
	mSeconds: number;
	mFrames: number;
}
export var SMPTETime: interop.StructType<SMPTETime>;

export const enum SMPTETimeFlags {

	kSMPTETimeUnknown = 0,

	kSMPTETimeValid = 1,

	kSMPTETimeRunning = 2
}

export const enum SMPTETimeType {

	kSMPTETimeType24 = 0,

	kSMPTETimeType25 = 1,

	kSMPTETimeType30Drop = 2,

	kSMPTETimeType30 = 3,

	kSMPTETimeType2997 = 4,

	kSMPTETimeType2997Drop = 5,

	kSMPTETimeType60 = 6,

	kSMPTETimeType5994 = 7,

	kSMPTETimeType60Drop = 8,

	kSMPTETimeType5994Drop = 9,

	kSMPTETimeType50 = 10,

	kSMPTETimeType2398 = 11
}

export const kAppleLosslessFormatFlag_16BitSourceData: number;

export const kAppleLosslessFormatFlag_20BitSourceData: number;

export const kAppleLosslessFormatFlag_24BitSourceData: number;

export const kAppleLosslessFormatFlag_32BitSourceData: number;

export const kAudioChannelLabel_Ambisonic_W: number;

export const kAudioChannelLabel_Ambisonic_X: number;

export const kAudioChannelLabel_Ambisonic_Y: number;

export const kAudioChannelLabel_Ambisonic_Z: number;

export const kAudioChannelLabel_BeginReserved: number;

export const kAudioChannelLabel_BinauralLeft: number;

export const kAudioChannelLabel_BinauralRight: number;

export const kAudioChannelLabel_Center: number;

export const kAudioChannelLabel_CenterBottom: number;

export const kAudioChannelLabel_CenterSurround: number;

export const kAudioChannelLabel_CenterSurroundDirect: number;

export const kAudioChannelLabel_CenterTopFront: number;

export const kAudioChannelLabel_CenterTopMiddle: number;

export const kAudioChannelLabel_CenterTopRear: number;

export const kAudioChannelLabel_ClickTrack: number;

export const kAudioChannelLabel_DialogCentricMix: number;

export const kAudioChannelLabel_Discrete: number;

export const kAudioChannelLabel_Discrete_0: number;

export const kAudioChannelLabel_Discrete_1: number;

export const kAudioChannelLabel_Discrete_10: number;

export const kAudioChannelLabel_Discrete_11: number;

export const kAudioChannelLabel_Discrete_12: number;

export const kAudioChannelLabel_Discrete_13: number;

export const kAudioChannelLabel_Discrete_14: number;

export const kAudioChannelLabel_Discrete_15: number;

export const kAudioChannelLabel_Discrete_2: number;

export const kAudioChannelLabel_Discrete_3: number;

export const kAudioChannelLabel_Discrete_4: number;

export const kAudioChannelLabel_Discrete_5: number;

export const kAudioChannelLabel_Discrete_6: number;

export const kAudioChannelLabel_Discrete_65535: number;

export const kAudioChannelLabel_Discrete_7: number;

export const kAudioChannelLabel_Discrete_8: number;

export const kAudioChannelLabel_Discrete_9: number;

export const kAudioChannelLabel_EndReserved: number;

export const kAudioChannelLabel_ForeignLanguage: number;

export const kAudioChannelLabel_HOA_ACN: number;

export const kAudioChannelLabel_HOA_ACN_0: number;

export const kAudioChannelLabel_HOA_ACN_1: number;

export const kAudioChannelLabel_HOA_ACN_10: number;

export const kAudioChannelLabel_HOA_ACN_11: number;

export const kAudioChannelLabel_HOA_ACN_12: number;

export const kAudioChannelLabel_HOA_ACN_13: number;

export const kAudioChannelLabel_HOA_ACN_14: number;

export const kAudioChannelLabel_HOA_ACN_15: number;

export const kAudioChannelLabel_HOA_ACN_2: number;

export const kAudioChannelLabel_HOA_ACN_3: number;

export const kAudioChannelLabel_HOA_ACN_4: number;

export const kAudioChannelLabel_HOA_ACN_5: number;

export const kAudioChannelLabel_HOA_ACN_6: number;

export const kAudioChannelLabel_HOA_ACN_65024: number;

export const kAudioChannelLabel_HOA_ACN_7: number;

export const kAudioChannelLabel_HOA_ACN_8: number;

export const kAudioChannelLabel_HOA_ACN_9: number;

export const kAudioChannelLabel_HOA_N3D: number;

export const kAudioChannelLabel_HOA_SN3D: number;

export const kAudioChannelLabel_Haptic: number;

export const kAudioChannelLabel_HeadphonesLeft: number;

export const kAudioChannelLabel_HeadphonesRight: number;

export const kAudioChannelLabel_HearingImpaired: number;

export const kAudioChannelLabel_LFE2: number;

export const kAudioChannelLabel_LFE3: number;

export const kAudioChannelLabel_LFEScreen: number;

export const kAudioChannelLabel_Left: number;

export const kAudioChannelLabel_LeftBackSurround: number;

export const kAudioChannelLabel_LeftBottom: number;

export const kAudioChannelLabel_LeftCenter: number;

export const kAudioChannelLabel_LeftEdgeOfScreen: number;

export const kAudioChannelLabel_LeftSideSurround: number;

export const kAudioChannelLabel_LeftSurround: number;

export const kAudioChannelLabel_LeftSurroundDirect: number;

export const kAudioChannelLabel_LeftTopFront: number;

export const kAudioChannelLabel_LeftTopMiddle: number;

export const kAudioChannelLabel_LeftTopRear: number;

export const kAudioChannelLabel_LeftTopSurround: number;

export const kAudioChannelLabel_LeftTotal: number;

export const kAudioChannelLabel_LeftWide: number;

export const kAudioChannelLabel_MS_Mid: number;

export const kAudioChannelLabel_MS_Side: number;

export const kAudioChannelLabel_Mono: number;

export const kAudioChannelLabel_Narration: number;

export const kAudioChannelLabel_Object: number;

export const kAudioChannelLabel_RearSurroundLeft: number;

export const kAudioChannelLabel_RearSurroundRight: number;

export const kAudioChannelLabel_Right: number;

export const kAudioChannelLabel_RightBackSurround: number;

export const kAudioChannelLabel_RightBottom: number;

export const kAudioChannelLabel_RightCenter: number;

export const kAudioChannelLabel_RightEdgeOfScreen: number;

export const kAudioChannelLabel_RightSideSurround: number;

export const kAudioChannelLabel_RightSurround: number;

export const kAudioChannelLabel_RightSurroundDirect: number;

export const kAudioChannelLabel_RightTopFront: number;

export const kAudioChannelLabel_RightTopMiddle: number;

export const kAudioChannelLabel_RightTopRear: number;

export const kAudioChannelLabel_RightTopSurround: number;

export const kAudioChannelLabel_RightTotal: number;

export const kAudioChannelLabel_RightWide: number;

export const kAudioChannelLabel_TopBackCenter: number;

export const kAudioChannelLabel_TopBackLeft: number;

export const kAudioChannelLabel_TopBackRight: number;

export const kAudioChannelLabel_TopCenterSurround: number;

export const kAudioChannelLabel_Unknown: number;

export const kAudioChannelLabel_Unused: number;

export const kAudioChannelLabel_UseCoordinates: number;

export const kAudioChannelLabel_VerticalHeightCenter: number;

export const kAudioChannelLabel_VerticalHeightLeft: number;

export const kAudioChannelLabel_VerticalHeightRight: number;

export const kAudioChannelLabel_XY_X: number;

export const kAudioChannelLabel_XY_Y: number;

export const kAudioChannelLayoutTag_AAC_3_0: number;

export const kAudioChannelLayoutTag_AAC_4_0: number;

export const kAudioChannelLayoutTag_AAC_5_0: number;

export const kAudioChannelLayoutTag_AAC_5_1: number;

export const kAudioChannelLayoutTag_AAC_6_0: number;

export const kAudioChannelLayoutTag_AAC_6_1: number;

export const kAudioChannelLayoutTag_AAC_7_0: number;

export const kAudioChannelLayoutTag_AAC_7_1: number;

export const kAudioChannelLayoutTag_AAC_7_1_B: number;

export const kAudioChannelLayoutTag_AAC_7_1_C: number;

export const kAudioChannelLayoutTag_AAC_Octagonal: number;

export const kAudioChannelLayoutTag_AAC_Quadraphonic: number;

export const kAudioChannelLayoutTag_AC3_1_0_1: number;

export const kAudioChannelLayoutTag_AC3_2_1_1: number;

export const kAudioChannelLayoutTag_AC3_3_0: number;

export const kAudioChannelLayoutTag_AC3_3_0_1: number;

export const kAudioChannelLayoutTag_AC3_3_1: number;

export const kAudioChannelLayoutTag_AC3_3_1_1: number;

export const kAudioChannelLayoutTag_Ambisonic_B_Format: number;

export const kAudioChannelLayoutTag_Atmos_5_1_2: number;

export const kAudioChannelLayoutTag_Atmos_5_1_4: number;

export const kAudioChannelLayoutTag_Atmos_7_1_2: number;

export const kAudioChannelLayoutTag_Atmos_7_1_4: number;

export const kAudioChannelLayoutTag_Atmos_9_1_6: number;

export const kAudioChannelLayoutTag_AudioUnit_4: number;

export const kAudioChannelLayoutTag_AudioUnit_5: number;

export const kAudioChannelLayoutTag_AudioUnit_5_0: number;

export const kAudioChannelLayoutTag_AudioUnit_5_1: number;

export const kAudioChannelLayoutTag_AudioUnit_6: number;

export const kAudioChannelLayoutTag_AudioUnit_6_0: number;

export const kAudioChannelLayoutTag_AudioUnit_6_1: number;

export const kAudioChannelLayoutTag_AudioUnit_7_0: number;

export const kAudioChannelLayoutTag_AudioUnit_7_0_Front: number;

export const kAudioChannelLayoutTag_AudioUnit_7_1: number;

export const kAudioChannelLayoutTag_AudioUnit_7_1_Front: number;

export const kAudioChannelLayoutTag_AudioUnit_8: number;

export const kAudioChannelLayoutTag_BeginReserved: number;

export const kAudioChannelLayoutTag_Binaural: number;

export const kAudioChannelLayoutTag_CICP_1: number;

export const kAudioChannelLayoutTag_CICP_10: number;

export const kAudioChannelLayoutTag_CICP_11: number;

export const kAudioChannelLayoutTag_CICP_12: number;

export const kAudioChannelLayoutTag_CICP_13: number;

export const kAudioChannelLayoutTag_CICP_14: number;

export const kAudioChannelLayoutTag_CICP_15: number;

export const kAudioChannelLayoutTag_CICP_16: number;

export const kAudioChannelLayoutTag_CICP_17: number;

export const kAudioChannelLayoutTag_CICP_18: number;

export const kAudioChannelLayoutTag_CICP_19: number;

export const kAudioChannelLayoutTag_CICP_2: number;

export const kAudioChannelLayoutTag_CICP_20: number;

export const kAudioChannelLayoutTag_CICP_3: number;

export const kAudioChannelLayoutTag_CICP_4: number;

export const kAudioChannelLayoutTag_CICP_5: number;

export const kAudioChannelLayoutTag_CICP_6: number;

export const kAudioChannelLayoutTag_CICP_7: number;

export const kAudioChannelLayoutTag_CICP_9: number;

export const kAudioChannelLayoutTag_Cube: number;

export const kAudioChannelLayoutTag_DTS_3_1: number;

export const kAudioChannelLayoutTag_DTS_4_1: number;

export const kAudioChannelLayoutTag_DTS_6_0_A: number;

export const kAudioChannelLayoutTag_DTS_6_0_B: number;

export const kAudioChannelLayoutTag_DTS_6_0_C: number;

export const kAudioChannelLayoutTag_DTS_6_1_A: number;

export const kAudioChannelLayoutTag_DTS_6_1_B: number;

export const kAudioChannelLayoutTag_DTS_6_1_C: number;

export const kAudioChannelLayoutTag_DTS_6_1_D: number;

export const kAudioChannelLayoutTag_DTS_7_0: number;

export const kAudioChannelLayoutTag_DTS_7_1: number;

export const kAudioChannelLayoutTag_DTS_8_0_A: number;

export const kAudioChannelLayoutTag_DTS_8_0_B: number;

export const kAudioChannelLayoutTag_DTS_8_1_A: number;

export const kAudioChannelLayoutTag_DTS_8_1_B: number;

export const kAudioChannelLayoutTag_DVD_0: number;

export const kAudioChannelLayoutTag_DVD_1: number;

export const kAudioChannelLayoutTag_DVD_10: number;

export const kAudioChannelLayoutTag_DVD_11: number;

export const kAudioChannelLayoutTag_DVD_12: number;

export const kAudioChannelLayoutTag_DVD_13: number;

export const kAudioChannelLayoutTag_DVD_14: number;

export const kAudioChannelLayoutTag_DVD_15: number;

export const kAudioChannelLayoutTag_DVD_16: number;

export const kAudioChannelLayoutTag_DVD_17: number;

export const kAudioChannelLayoutTag_DVD_18: number;

export const kAudioChannelLayoutTag_DVD_19: number;

export const kAudioChannelLayoutTag_DVD_2: number;

export const kAudioChannelLayoutTag_DVD_20: number;

export const kAudioChannelLayoutTag_DVD_3: number;

export const kAudioChannelLayoutTag_DVD_4: number;

export const kAudioChannelLayoutTag_DVD_5: number;

export const kAudioChannelLayoutTag_DVD_6: number;

export const kAudioChannelLayoutTag_DVD_7: number;

export const kAudioChannelLayoutTag_DVD_8: number;

export const kAudioChannelLayoutTag_DVD_9: number;

export const kAudioChannelLayoutTag_DiscreteInOrder: number;

export const kAudioChannelLayoutTag_EAC3_6_1_A: number;

export const kAudioChannelLayoutTag_EAC3_6_1_B: number;

export const kAudioChannelLayoutTag_EAC3_6_1_C: number;

export const kAudioChannelLayoutTag_EAC3_7_1_A: number;

export const kAudioChannelLayoutTag_EAC3_7_1_B: number;

export const kAudioChannelLayoutTag_EAC3_7_1_C: number;

export const kAudioChannelLayoutTag_EAC3_7_1_D: number;

export const kAudioChannelLayoutTag_EAC3_7_1_E: number;

export const kAudioChannelLayoutTag_EAC3_7_1_F: number;

export const kAudioChannelLayoutTag_EAC3_7_1_G: number;

export const kAudioChannelLayoutTag_EAC3_7_1_H: number;

export const kAudioChannelLayoutTag_EAC_6_0_A: number;

export const kAudioChannelLayoutTag_EAC_7_0_A: number;

export const kAudioChannelLayoutTag_Emagic_Default_7_1: number;

export const kAudioChannelLayoutTag_EndReserved: number;

export const kAudioChannelLayoutTag_HOA_ACN_N3D: number;

export const kAudioChannelLayoutTag_HOA_ACN_SN3D: number;

export const kAudioChannelLayoutTag_Hexagonal: number;

export const kAudioChannelLayoutTag_ITU_1_0: number;

export const kAudioChannelLayoutTag_ITU_2_0: number;

export const kAudioChannelLayoutTag_ITU_2_1: number;

export const kAudioChannelLayoutTag_ITU_2_2: number;

export const kAudioChannelLayoutTag_ITU_3_0: number;

export const kAudioChannelLayoutTag_ITU_3_1: number;

export const kAudioChannelLayoutTag_ITU_3_2: number;

export const kAudioChannelLayoutTag_ITU_3_2_1: number;

export const kAudioChannelLayoutTag_ITU_3_4_1: number;

export const kAudioChannelLayoutTag_Logic_4_0_A: number;

export const kAudioChannelLayoutTag_Logic_4_0_B: number;

export const kAudioChannelLayoutTag_Logic_4_0_C: number;

export const kAudioChannelLayoutTag_Logic_5_0_A: number;

export const kAudioChannelLayoutTag_Logic_5_0_B: number;

export const kAudioChannelLayoutTag_Logic_5_0_C: number;

export const kAudioChannelLayoutTag_Logic_5_0_D: number;

export const kAudioChannelLayoutTag_Logic_5_1_A: number;

export const kAudioChannelLayoutTag_Logic_5_1_B: number;

export const kAudioChannelLayoutTag_Logic_5_1_C: number;

export const kAudioChannelLayoutTag_Logic_5_1_D: number;

export const kAudioChannelLayoutTag_Logic_6_0_A: number;

export const kAudioChannelLayoutTag_Logic_6_0_B: number;

export const kAudioChannelLayoutTag_Logic_6_0_C: number;

export const kAudioChannelLayoutTag_Logic_6_1_A: number;

export const kAudioChannelLayoutTag_Logic_6_1_B: number;

export const kAudioChannelLayoutTag_Logic_6_1_C: number;

export const kAudioChannelLayoutTag_Logic_6_1_D: number;

export const kAudioChannelLayoutTag_Logic_7_1_A: number;

export const kAudioChannelLayoutTag_Logic_7_1_B: number;

export const kAudioChannelLayoutTag_Logic_7_1_C: number;

export const kAudioChannelLayoutTag_Logic_7_1_SDDS_A: number;

export const kAudioChannelLayoutTag_Logic_7_1_SDDS_B: number;

export const kAudioChannelLayoutTag_Logic_7_1_SDDS_C: number;

export const kAudioChannelLayoutTag_Logic_Atmos_5_1_2: number;

export const kAudioChannelLayoutTag_Logic_Atmos_5_1_4: number;

export const kAudioChannelLayoutTag_Logic_Atmos_7_1_2: number;

export const kAudioChannelLayoutTag_Logic_Atmos_7_1_4_A: number;

export const kAudioChannelLayoutTag_Logic_Atmos_7_1_4_B: number;

export const kAudioChannelLayoutTag_Logic_Atmos_7_1_6: number;

export const kAudioChannelLayoutTag_Logic_Mono: number;

export const kAudioChannelLayoutTag_Logic_Quadraphonic: number;

export const kAudioChannelLayoutTag_Logic_Stereo: number;

export const kAudioChannelLayoutTag_MPEG_1_0: number;

export const kAudioChannelLayoutTag_MPEG_2_0: number;

export const kAudioChannelLayoutTag_MPEG_3_0_A: number;

export const kAudioChannelLayoutTag_MPEG_3_0_B: number;

export const kAudioChannelLayoutTag_MPEG_4_0_A: number;

export const kAudioChannelLayoutTag_MPEG_4_0_B: number;

export const kAudioChannelLayoutTag_MPEG_5_0_A: number;

export const kAudioChannelLayoutTag_MPEG_5_0_B: number;

export const kAudioChannelLayoutTag_MPEG_5_0_C: number;

export const kAudioChannelLayoutTag_MPEG_5_0_D: number;

export const kAudioChannelLayoutTag_MPEG_5_0_E: number;

export const kAudioChannelLayoutTag_MPEG_5_1_A: number;

export const kAudioChannelLayoutTag_MPEG_5_1_B: number;

export const kAudioChannelLayoutTag_MPEG_5_1_C: number;

export const kAudioChannelLayoutTag_MPEG_5_1_D: number;

export const kAudioChannelLayoutTag_MPEG_5_1_E: number;

export const kAudioChannelLayoutTag_MPEG_6_1_A: number;

export const kAudioChannelLayoutTag_MPEG_6_1_B: number;

export const kAudioChannelLayoutTag_MPEG_7_1_A: number;

export const kAudioChannelLayoutTag_MPEG_7_1_B: number;

export const kAudioChannelLayoutTag_MPEG_7_1_C: number;

export const kAudioChannelLayoutTag_MPEG_7_1_D: number;

export const kAudioChannelLayoutTag_MatrixStereo: number;

export const kAudioChannelLayoutTag_MidSide: number;

export const kAudioChannelLayoutTag_Mono: number;

export const kAudioChannelLayoutTag_Octagonal: number;

export const kAudioChannelLayoutTag_Ogg_3_0: number;

export const kAudioChannelLayoutTag_Ogg_4_0: number;

export const kAudioChannelLayoutTag_Ogg_5_0: number;

export const kAudioChannelLayoutTag_Ogg_5_1: number;

export const kAudioChannelLayoutTag_Ogg_6_1: number;

export const kAudioChannelLayoutTag_Ogg_7_1: number;

export const kAudioChannelLayoutTag_Pentagonal: number;

export const kAudioChannelLayoutTag_Quadraphonic: number;

export const kAudioChannelLayoutTag_SMPTE_DTV: number;

export const kAudioChannelLayoutTag_Stereo: number;

export const kAudioChannelLayoutTag_StereoHeadphones: number;

export const kAudioChannelLayoutTag_TMH_10_2_full: number;

export const kAudioChannelLayoutTag_TMH_10_2_std: number;

export const kAudioChannelLayoutTag_Unknown: number;

export const kAudioChannelLayoutTag_UseChannelBitmap: number;

export const kAudioChannelLayoutTag_UseChannelDescriptions: number;

export const kAudioChannelLayoutTag_WAVE_2_1: number;

export const kAudioChannelLayoutTag_WAVE_3_0: number;

export const kAudioChannelLayoutTag_WAVE_4_0_A: number;

export const kAudioChannelLayoutTag_WAVE_4_0_B: number;

export const kAudioChannelLayoutTag_WAVE_5_0_A: number;

export const kAudioChannelLayoutTag_WAVE_5_0_B: number;

export const kAudioChannelLayoutTag_WAVE_5_1_A: number;

export const kAudioChannelLayoutTag_WAVE_5_1_B: number;

export const kAudioChannelLayoutTag_WAVE_6_1: number;

export const kAudioChannelLayoutTag_WAVE_7_1: number;

export const kAudioChannelLayoutTag_XY: number;

export const kAudioFormat60958AC3: number;

export const kAudioFormatAC3: number;

export const kAudioFormatAES3: number;

export const kAudioFormatALaw: number;

export const kAudioFormatAMR: number;

export const kAudioFormatAMR_WB: number;

export const kAudioFormatAPAC: number;

export const kAudioFormatAppleIMA4: number;

export const kAudioFormatAppleLossless: number;

export const kAudioFormatAudible: number;

export const kAudioFormatDVIIntelIMA: number;

export const kAudioFormatEnhancedAC3: number;

export const kAudioFormatFLAC: number;

export const kAudioFormatFlagIsAlignedHigh: number;

export const kAudioFormatFlagIsBigEndian: number;

export const kAudioFormatFlagIsFloat: number;

export const kAudioFormatFlagIsNonInterleaved: number;

export const kAudioFormatFlagIsNonMixable: number;

export const kAudioFormatFlagIsPacked: number;

export const kAudioFormatFlagIsSignedInteger: number;

export const kAudioFormatFlagsAreAllClear: number;

export const kAudioFormatFlagsAudioUnitCanonical: number;

export const kAudioFormatFlagsCanonical: number;

export const kAudioFormatFlagsNativeEndian: number;

export const kAudioFormatFlagsNativeFloatPacked: number;

export const kAudioFormatLinearPCM: number;

export const kAudioFormatMACE3: number;

export const kAudioFormatMACE6: number;

export const kAudioFormatMIDIStream: number;

export const kAudioFormatMPEG4AAC: number;

export const kAudioFormatMPEG4AAC_ELD: number;

export const kAudioFormatMPEG4AAC_ELD_SBR: number;

export const kAudioFormatMPEG4AAC_ELD_V2: number;

export const kAudioFormatMPEG4AAC_HE: number;

export const kAudioFormatMPEG4AAC_HE_V2: number;

export const kAudioFormatMPEG4AAC_LD: number;

export const kAudioFormatMPEG4AAC_Spatial: number;

export const kAudioFormatMPEG4CELP: number;

export const kAudioFormatMPEG4HVXC: number;

export const kAudioFormatMPEG4TwinVQ: number;

export const kAudioFormatMPEGD_USAC: number;

export const kAudioFormatMPEGLayer1: number;

export const kAudioFormatMPEGLayer2: number;

export const kAudioFormatMPEGLayer3: number;

export const kAudioFormatMicrosoftGSM: number;

export const kAudioFormatOpus: number;

export const kAudioFormatParameterValueStream: number;

export const kAudioFormatQDesign: number;

export const kAudioFormatQDesign2: number;

export const kAudioFormatQUALCOMM: number;

export const kAudioFormatTimeCode: number;

export const kAudioFormatULaw: number;

export const kAudioFormatiLBC: number;

export var kAudioStreamAnyRate: number;

export const kAudio_BadFilePathError: number;

export const kAudio_FileNotFoundError: number;

export const kAudio_FilePermissionError: number;

export const kAudio_MemFullError: number;

export const kAudio_NoError: number;

export const kAudio_ParamError: number;

export const kAudio_TooManyFilesOpenError: number;

export const kAudio_UnimplementedError: number;

export const kLinearPCMFormatFlagIsAlignedHigh: number;

export const kLinearPCMFormatFlagIsBigEndian: number;

export const kLinearPCMFormatFlagIsFloat: number;

export const kLinearPCMFormatFlagIsNonInterleaved: number;

export const kLinearPCMFormatFlagIsNonMixable: number;

export const kLinearPCMFormatFlagIsPacked: number;

export const kLinearPCMFormatFlagIsSignedInteger: number;

export const kLinearPCMFormatFlagsAreAllClear: number;

export const kLinearPCMFormatFlagsSampleFractionMask: number;

export const kLinearPCMFormatFlagsSampleFractionShift: number;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/CoreAudioTypes": typeof import("ns:native/ios/CoreAudioTypes");
	}
}

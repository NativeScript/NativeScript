/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!_DarwinFoundation1.d.ts" />
declare module "ns:native/ios/CoreServices" {
import type * as interop from "ns:interop";
import { NSArray, NSDictionary, NSURL } from "ns:native/ios/Foundation";
export * from "ns:native/ios/_DarwinFoundation1";

/**
 * @since 3.0
 * @deprecated 15.0
 */
export function UTTypeConformsTo(inUTI: string, inConformsToUTI: string): boolean;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export function UTTypeCopyAllTagsWithClass(inUTI: string, inTagClass: string): interop.Unmanaged<NSArray<any> | null>;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export function UTTypeCopyDeclaration(inUTI: string): interop.Unmanaged<NSDictionary<any, any> | null>;

/**
 * @since 3.0
 * @deprecated 14.0
 */
export function UTTypeCopyDeclaringBundleURL(inUTI: string): interop.Unmanaged<NSURL | null>;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export function UTTypeCopyDescription(inUTI: string): interop.Unmanaged<string | null>;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export function UTTypeCopyPreferredTagWithClass(inUTI: string, inTagClass: string): interop.Unmanaged<string | null>;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export function UTTypeCreateAllIdentifiersForTag(inTagClass: string, inTag: string, inConformingToUTI: string | null): interop.Unmanaged<NSArray<any> | null>;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export function UTTypeCreatePreferredIdentifierForTag(inTagClass: string, inTag: string, inConformingToUTI: string | null): interop.Unmanaged<string | null>;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export function UTTypeEqual(inUTI1: string, inUTI2: string): boolean;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export function UTTypeIsDeclared(inUTI: string): boolean;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export function UTTypeIsDynamic(inUTI: string): boolean;

/**
 * @since 3.0
 */
export var kUTExportedTypeDeclarationsKey: string;

/**
 * @since 3.0
 */
export var kUTImportedTypeDeclarationsKey: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTagClassFilenameExtension: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTagClassMIMEType: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTType3DContent: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypeAVIMovie: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeAliasFile: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeAliasRecord: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeAppleICNS: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeAppleProtectedMPEG4Audio: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypeAppleProtectedMPEG4Video: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypeAppleScript: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeApplication: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeApplicationBundle: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeApplicationFile: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeArchive: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypeAssemblyLanguageSource: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeAudio: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypeAudioInterchangeFileFormat: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeAudiovisualContent: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeBMP: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypeBinaryPropertyList: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypeBookmark: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeBundle: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypeBzip2Archive: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeCHeader: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeCPlusPlusHeader: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeCPlusPlusSource: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeCSource: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypeCalendarEvent: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypeCommaSeparatedText: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeCompositeContent: string;

/**
 * @since 3.0
 */
export var kUTTypeConformsToKey: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeContact: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeContent: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeData: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypeDatabase: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypeDelimitedText: string;

/**
 * @since 3.0
 */
export var kUTTypeDescriptionKey: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeDirectory: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeDiskImage: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypeElectronicPublication: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypeEmailMessage: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypeExecutable: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeFileURL: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeFlatRTFD: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeFolder: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypeFont: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeFramework: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeGIF: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypeGNUZipArchive: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeHTML: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeICO: string;

/**
 * @since 3.0
 */
export var kUTTypeIconFileKey: string;

/**
 * @since 3.0
 */
export var kUTTypeIdentifierKey: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeImage: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeInkText: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypeInternetLocation: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeItem: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeJPEG: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeJPEG2000: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypeJSON: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypeJavaArchive: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypeJavaClass: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypeJavaScript: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeJavaSource: string;

/**
 * @since 9.1
 * @deprecated 15.0
 */
export var kUTTypeLivePhoto: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypeLog: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypeM3UPlaylist: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypeMIDIAudio: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeMP3: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeMPEG: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypeMPEG2TransportStream: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypeMPEG2Video: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeMPEG4: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeMPEG4Audio: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeMessage: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeMountPoint: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeMovie: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypeOSAScript: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypeOSAScriptBundle: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeObjectiveCPlusPlusSource: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeObjectiveCSource: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypePDF: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypePHPScript: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypePICT: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypePKCS12: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypePNG: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypePackage: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypePerlScript: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypePlainText: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypePlaylist: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypePluginBundle: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypePresentation: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypePropertyList: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypePythonScript: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypeQuickLookGenerator: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeQuickTimeImage: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeQuickTimeMovie: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeRTF: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeRTFD: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypeRawImage: string;

/**
 * @since 3.0
 */
export var kUTTypeReferenceURLKey: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeResolvable: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypeRubyScript: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypeScalableVectorGraphics: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypeScript: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypeShellScript: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeSourceCode: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypeSpotlightImporter: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypeSpreadsheet: string;

/**
 * @since 9.0
 * @deprecated 15.0
 */
export var kUTTypeSwiftSource: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeSymLink: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypeSystemPreferencesPane: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeTIFF: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeTXNTextAndMultimediaData: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypeTabSeparatedText: string;

/**
 * @since 3.0
 */
export var kUTTypeTagSpecificationKey: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeText: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypeToDoItem: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeURL: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypeURLBookmarkData: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeUTF16ExternalPlainText: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeUTF16PlainText: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeUTF8PlainText: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypeUTF8TabSeparatedText: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypeUnixExecutable: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeVCard: string;

/**
 * @since 3.0
 */
export var kUTTypeVersionKey: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeVideo: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeVolume: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypeWaveformAudio: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeWebArchive: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypeWindowsExecutable: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypeX509Certificate: string;

/**
 * @since 3.0
 * @deprecated 15.0
 */
export var kUTTypeXML: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypeXMLPropertyList: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypeXPCService: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var kUTTypeZipArchive: string;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/CoreServices": typeof import("ns:native/ios/CoreServices");
	}
}

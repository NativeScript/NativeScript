/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/UniformTypeIdentifiers" {
import type * as interop from "ns:interop";
import { NSArray, NSCoder, NSCopying, NSDictionary, NSSecureCoding, NSSet, NSURL } from "ns:native/ios/Foundation";
import { NSObject } from "ns:native/ios/ObjectiveC";
export * from "ns:native/ios/Foundation";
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
 * @since 14.0
 */
export var UTTagClassFilenameExtension: string;

/**
 * @since 14.0
 */
export var UTTagClassMIMEType: string;

/**
 * @since 14.0
 */
export class UTType extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 14.0
	 */
	static exportedTypeWithIdentifier(identifier: string): UTType;

	/**
	 * @since 14.0
	 */
	static exportedTypeWithIdentifierConformingToType(identifier: string, parentType: UTType): UTType;

	/**
	 * @since 14.0
	 */
	static importedTypeWithIdentifier(identifier: string): UTType;

	/**
	 * @since 14.0
	 */
	static importedTypeWithIdentifierConformingToType(identifier: string, parentType: UTType): UTType;

	/**
	 * @since 14.0
	 */
	static typeWithFilenameExtension(filenameExtension: string): UTType;

	/**
	 * @since 14.0
	 */
	static typeWithFilenameExtensionConformingToType(filenameExtension: string, supertype: UTType): UTType;

	/**
	 * @since 14.0
	 */
	static typeWithIdentifier(identifier: string): UTType;

	/**
	 * @since 27.0
	 */
	static typeWithIdentifierAllowUndeclared(identifier: string, allowUndeclared: boolean): UTType;

	/**
	 * @since 14.0
	 */
	static typeWithMIMEType(mimeType: string): UTType;

	/**
	 * @since 14.0
	 */
	static typeWithMIMETypeConformingToType(mimeType: string, supertype: UTType): UTType;

	/**
	 * @since 14.0
	 */
	static typeWithTagTagClassConformingToType(tag: string, tagClass: string, supertype: UTType | null): UTType;

	/**
	 * @since 14.0
	 */
	static typesWithTagTagClassConformingToType(tag: string, tagClass: string, supertype: UTType | null): NSArray<UTType>;

	/**
	 * @since 14.0
	 */
	readonly declared: boolean;

	/**
	 * @since 14.0
	 */
	readonly dynamic: boolean;

	/**
	 * @since 14.0
	 */
	readonly identifier: string;

	/**
	 * @since 14.0
	 */
	readonly localizedDescription: string | null;

	/**
	 * @since 14.0
	 */
	readonly preferredFilenameExtension: string | null;

	/**
	 * @since 14.0
	 */
	readonly preferredMIMEType: string | null;

	/**
	 * @since 14.0
	 */
	readonly publicType: boolean;

	/**
	 * @since 14.0
	 */
	readonly referenceURL: NSURL | null;

	/**
	 * @since 14.0
	 */
	readonly supertypes: NSSet<UTType>;

	/**
	 * @since 14.0
	 */
	readonly tags: NSDictionary<string, NSArray<string>>;

	/**
	 * @since 14.0
	 */
	readonly version: number | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, UTType.Initializers>);

	/**
	 * @since 14.0
	 */
	conformsToType(type: UTType): boolean;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 14.0
	 */
	isSubtypeOfType(type: UTType): boolean;

	/**
	 * @since 14.0
	 */
	isSupertypeOfType(type: UTType): boolean;
}

export namespace UTType {
	/** The initializer token objects UTType answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 14.0
 */
export var UTType3DContent: UTType;

/**
 * @since 17.0
 */
export var UTTypeAHAP: UTType;

/**
 * @since 14.0
 */
export var UTTypeAIFF: UTType;

/**
 * @since 14.0
 */
export var UTTypeARReferenceObject: UTType;

/**
 * @since 14.0
 */
export var UTTypeAVI: UTType;

/**
 * @since 14.0
 */
export var UTTypeAliasFile: UTType;

/**
 * @since 14.0
 */
export var UTTypeAppleArchive: UTType;

/**
 * @since 14.0
 */
export var UTTypeAppleProtectedMPEG4Audio: UTType;

/**
 * @since 14.0
 */
export var UTTypeAppleProtectedMPEG4Video: UTType;

/**
 * @since 14.0
 */
export var UTTypeAppleScript: UTType;

/**
 * @since 14.0
 */
export var UTTypeApplication: UTType;

/**
 * @since 14.0
 */
export var UTTypeApplicationBundle: UTType;

/**
 * @since 14.0
 */
export var UTTypeApplicationExtension: UTType;

/**
 * @since 14.0
 */
export var UTTypeArchive: UTType;

/**
 * @since 14.0
 */
export var UTTypeAssemblyLanguageSource: UTType;

/**
 * @since 14.0
 */
export var UTTypeAudio: UTType;

/**
 * @since 14.0
 */
export var UTTypeAudiovisualContent: UTType;

/**
 * @since 14.0
 */
export var UTTypeBMP: UTType;

/**
 * @since 14.0
 */
export var UTTypeBZ2: UTType;

/**
 * @since 14.0
 */
export var UTTypeBinaryPropertyList: UTType;

/**
 * @since 14.0
 */
export var UTTypeBookmark: UTType;

/**
 * @since 14.0
 */
export var UTTypeBundle: UTType;

/**
 * @since 14.0
 */
export var UTTypeCHeader: UTType;

/**
 * @since 14.0
 */
export var UTTypeCPlusPlusHeader: UTType;

/**
 * @since 14.0
 */
export var UTTypeCPlusPlusSource: UTType;

/**
 * @since 18.0
 */
export var UTTypeCSS: UTType;

/**
 * @since 14.0
 */
export var UTTypeCSource: UTType;

/**
 * @since 14.0
 */
export var UTTypeCalendarEvent: UTType;

/**
 * @since 14.0
 */
export var UTTypeCommaSeparatedText: UTType;

/**
 * @since 14.0
 */
export var UTTypeCompositeContent: UTType;

/**
 * @since 14.0
 */
export var UTTypeContact: UTType;

/**
 * @since 14.0
 */
export var UTTypeContent: UTType;

/**
 * @since 18.0
 */
export var UTTypeDNG: UTType;

/**
 * @since 14.0
 */
export var UTTypeData: UTType;

/**
 * @since 14.0
 */
export var UTTypeDatabase: UTType;

/**
 * @since 14.0
 */
export var UTTypeDelimitedText: UTType;

/**
 * @since 14.0
 */
export var UTTypeDirectory: UTType;

/**
 * @since 14.0
 */
export var UTTypeDiskImage: UTType;

/**
 * @since 14.0
 */
export var UTTypeEPUB: UTType;

/**
 * @since 14.0
 */
export var UTTypeEXE: UTType;

/**
 * @since 18.0
 */
export var UTTypeEXR: UTType;

/**
 * @since 14.0
 */
export var UTTypeEmailMessage: UTType;

/**
 * @since 14.0
 */
export var UTTypeExecutable: UTType;

/**
 * @since 14.0
 */
export var UTTypeFileURL: UTType;

/**
 * @since 14.0
 */
export var UTTypeFlatRTFD: UTType;

/**
 * @since 14.0
 */
export var UTTypeFolder: UTType;

/**
 * @since 14.0
 */
export var UTTypeFont: UTType;

/**
 * @since 14.0
 */
export var UTTypeFramework: UTType;

/**
 * @since 14.0
 */
export var UTTypeGIF: UTType;

/**
 * @since 14.0
 */
export var UTTypeGZIP: UTType;

/**
 * @since 18.0
 */
export var UTTypeGeoJSON: UTType;

/**
 * @since 14.0
 */
export var UTTypeHEIC: UTType;

/**
 * @since 18.0
 */
export var UTTypeHEICS: UTType;

/**
 * @since 14.0
 */
export var UTTypeHEIF: UTType;

/**
 * @since 14.0
 */
export var UTTypeHTML: UTType;

/**
 * @since 14.0
 */
export var UTTypeICNS: UTType;

/**
 * @since 14.0
 */
export var UTTypeICO: UTType;

/**
 * @since 14.0
 */
export var UTTypeImage: UTType;

/**
 * @since 14.0
 */
export var UTTypeInternetLocation: UTType;

/**
 * @since 14.0
 */
export var UTTypeInternetShortcut: UTType;

/**
 * @since 14.0
 */
export var UTTypeItem: UTType;

/**
 * @since 14.0
 */
export var UTTypeJPEG: UTType;

/**
 * @since 18.2
 */
export var UTTypeJPEGXL: UTType;

/**
 * @since 14.0
 */
export var UTTypeJSON: UTType;

/**
 * @since 14.0
 */
export var UTTypeJavaScript: UTType;

/**
 * @since 18.0
 */
export var UTTypeLinkPresentationMetadata: UTType;

/**
 * @since 14.0
 */
export var UTTypeLivePhoto: UTType;

/**
 * @since 14.0
 */
export var UTTypeLog: UTType;

/**
 * @since 14.0
 */
export var UTTypeM3UPlaylist: UTType;

/**
 * @since 14.0
 */
export var UTTypeMIDI: UTType;

/**
 * @since 14.0
 */
export var UTTypeMP3: UTType;

/**
 * @since 14.0
 */
export var UTTypeMPEG: UTType;

/**
 * @since 14.0
 */
export var UTTypeMPEG2TransportStream: UTType;

/**
 * @since 14.0
 */
export var UTTypeMPEG2Video: UTType;

/**
 * @since 14.0
 */
export var UTTypeMPEG4Audio: UTType;

/**
 * @since 14.0
 */
export var UTTypeMPEG4Movie: UTType;

/**
 * @since 15.0
 */
export var UTTypeMakefile: UTType;

/**
 * @since 27.0
 */
export var UTTypeMarkdown: UTType;

/**
 * @since 14.0
 */
export var UTTypeMessage: UTType;

/**
 * @since 14.0
 */
export var UTTypeMountPoint: UTType;

/**
 * @since 14.0
 */
export var UTTypeMovie: UTType;

/**
 * @since 14.0
 */
export var UTTypeOSAScript: UTType;

/**
 * @since 14.0
 */
export var UTTypeOSAScriptBundle: UTType;

/**
 * @since 14.0
 */
export var UTTypeObjectiveCPlusPlusSource: UTType;

/**
 * @since 14.0
 */
export var UTTypeObjectiveCSource: UTType;

/**
 * @since 14.0
 */
export var UTTypePDF: UTType;

/**
 * @since 14.0
 */
export var UTTypePHPScript: UTType;

/**
 * @since 14.0
 */
export var UTTypePKCS12: UTType;

/**
 * @since 14.0
 */
export var UTTypePNG: UTType;

/**
 * @since 14.0
 */
export var UTTypePackage: UTType;

/**
 * @since 14.0
 */
export var UTTypePerlScript: UTType;

/**
 * @since 14.0
 */
export var UTTypePlainText: UTType;

/**
 * @since 14.0
 */
export var UTTypePlaylist: UTType;

/**
 * @since 14.0
 */
export var UTTypePluginBundle: UTType;

/**
 * @since 14.0
 */
export var UTTypePresentation: UTType;

/**
 * @since 14.0
 */
export var UTTypePropertyList: UTType;

/**
 * @since 14.0
 */
export var UTTypePythonScript: UTType;

/**
 * @since 14.0
 */
export var UTTypeQuickLookGenerator: UTType;

/**
 * @since 14.0
 */
export var UTTypeQuickTimeMovie: UTType;

/**
 * @since 14.0
 */
export var UTTypeRAWImage: UTType;

/**
 * @since 14.0
 */
export var UTTypeRTF: UTType;

/**
 * @since 14.0
 */
export var UTTypeRTFD: UTType;

/**
 * @since 14.0
 */
export var UTTypeRealityFile: UTType;

/**
 * @since 14.0
 */
export var UTTypeResolvable: UTType;

/**
 * @since 14.0
 */
export var UTTypeRubyScript: UTType;

/**
 * @since 14.0
 */
export var UTTypeSVG: UTType;

/**
 * @since 14.0
 */
export var UTTypeSceneKitScene: UTType;

/**
 * @since 14.0
 */
export var UTTypeScript: UTType;

/**
 * @since 14.0
 */
export var UTTypeShellScript: UTType;

/**
 * @since 14.0
 */
export var UTTypeSourceCode: UTType;

/**
 * @since 14.0
 */
export var UTTypeSpotlightImporter: UTType;

/**
 * @since 14.0
 */
export var UTTypeSpreadsheet: UTType;

/**
 * @since 14.0
 */
export var UTTypeSwiftSource: UTType;

/**
 * @since 14.0
 */
export var UTTypeSymbolicLink: UTType;

/**
 * @since 14.0
 */
export var UTTypeSystemPreferencesPane: UTType;

/**
 * @since 14.0
 */
export var UTTypeTIFF: UTType;

/**
 * @since 14.0
 */
export var UTTypeTabSeparatedText: UTType;

/**
 * @since 18.0
 */
export var UTTypeTarArchive: UTType;

/**
 * @since 14.0
 */
export var UTTypeText: UTType;

/**
 * @since 14.0
 */
export var UTTypeToDoItem: UTType;

/**
 * @since 14.0
 */
export var UTTypeURL: UTType;

/**
 * @since 14.0
 */
export var UTTypeURLBookmarkData: UTType;

/**
 * @since 14.0
 */
export var UTTypeUSD: UTType;

/**
 * @since 14.0
 */
export var UTTypeUSDZ: UTType;

/**
 * @since 14.0
 */
export var UTTypeUTF16ExternalPlainText: UTType;

/**
 * @since 14.0
 */
export var UTTypeUTF16PlainText: UTType;

/**
 * @since 14.0
 */
export var UTTypeUTF8PlainText: UTType;

/**
 * @since 14.0
 */
export var UTTypeUTF8TabSeparatedText: UTType;

/**
 * @since 14.0
 */
export var UTTypeUnixExecutable: UTType;

/**
 * @since 14.0
 */
export var UTTypeVCard: UTType;

/**
 * @since 14.0
 */
export var UTTypeVideo: UTType;

/**
 * @since 14.0
 */
export var UTTypeVolume: UTType;

/**
 * @since 14.0
 */
export var UTTypeWAV: UTType;

/**
 * @since 14.0
 */
export var UTTypeWebArchive: UTType;

/**
 * @since 14.0
 */
export var UTTypeWebP: UTType;

/**
 * @since 14.0
 */
export var UTTypeX509Certificate: UTType;

/**
 * @since 14.0
 */
export var UTTypeXML: UTType;

/**
 * @since 14.0
 */
export var UTTypeXMLPropertyList: UTType;

/**
 * @since 14.0
 */
export var UTTypeXPCService: UTType;

/**
 * @since 14.0
 */
export var UTTypeYAML: UTType;

/**
 * @since 14.0
 */
export var UTTypeZIP: UTType;
}

declare module "ns:native/ios/Foundation" {
import type * as interop from "ns:interop";
import { UTType } from "ns:native/ios/UniformTypeIdentifiers";

export interface NSItemProvider {

	/**
	 * @since 16.0
	 */
	readonly registeredContentTypes: NSArray<UTType>;

	/**
	 * @since 16.0
	 */
	readonly registeredContentTypesForOpenInPlace: NSArray<UTType>;

	/**
	 * @since 16.0
	 */
	initWithContentsOfURLContentTypeOpenInPlaceCoordinatedVisibility(fileURL: NSURL, contentType: UTType | null, openInPlace: boolean, coordinated: boolean, visibility: NSItemProviderRepresentationVisibility): this;

	/**
	 * @since 16.0
	 */
	loadDataRepresentationForContentTypeCompletionHandler(contentType: UTType, completionHandler: (p1: NSData | null, p2: NSError | null) => void): NSProgress;

	/**
	 * @since 16.0
	 */
	loadFileRepresentationForContentTypeOpenInPlaceCompletionHandler(contentType: UTType, openInPlace: boolean, completionHandler: (p1: NSURL | null, p2: boolean, p3: NSError | null) => void): NSProgress;

	/**
	 * @since 16.0
	 */
	registerDataRepresentationForContentTypeVisibilityLoadHandler(contentType: UTType, visibility: NSItemProviderRepresentationVisibility, loadHandler: (p1: (p1: NSData | null, p2: NSError | null) => void) => NSProgress | null): void;

	/**
	 * @since 16.0
	 */
	registerFileRepresentationForContentTypeVisibilityOpenInPlaceLoadHandler(contentType: UTType, visibility: NSItemProviderRepresentationVisibility, openInPlace: boolean, loadHandler: (p1: (p1: NSURL | null, p2: boolean, p3: NSError | null) => void) => NSProgress | null): void;

	/**
	 * @since 16.0
	 */
	registeredContentTypesConformingToContentType(contentType: UTType): NSArray<UTType>;
}

export interface NSString {

	/**
	 * @since 14.0
	 */
	stringByAppendingPathComponentConformingToType(partialName: string, contentType: UTType): string;

	/**
	 * @since 14.0
	 */
	stringByAppendingPathExtensionForType(contentType: UTType): string;
}

export interface NSURL {

	/**
	 * @since 14.0
	 */
	URLByAppendingPathComponentConformingToType(partialName: string, contentType: UTType): NSURL;

	/**
	 * @since 14.0
	 */
	URLByAppendingPathExtensionForType(contentType: UTType): NSURL;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/UniformTypeIdentifiers": typeof import("ns:native/ios/UniformTypeIdentifiers");
	}
}

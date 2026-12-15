/// <reference path="./ns!CoreML.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/NaturalLanguage" {
import type * as interop from "ns:interop";
import { MLModel } from "ns:native/ios/CoreML";
import { NSArray, NSCoder, NSCopying, NSData, NSDictionary, NSError, NSIndexSet, NSOrthography, NSRange, NSSecureCoding, NSURL, NSValue } from "ns:native/ios/Foundation";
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
 * @since 17.0
 */
export class NLContextualEmbedding extends NSObject {

	static contextualEmbeddingWithLanguage(language: string): NLContextualEmbedding | null;

	static contextualEmbeddingWithModelIdentifier(modelIdentifier: string): NLContextualEmbedding;

	static contextualEmbeddingWithScript(script: string): NLContextualEmbedding | null;

	static contextualEmbeddingsForValues(valuesDictionary: NSDictionary<string, any>): NSArray<NLContextualEmbedding>;

	readonly dimension: number;

	readonly hasAvailableAssets: boolean;

	readonly languages: NSArray<string>;

	readonly maximumSequenceLength: number;

	readonly modelIdentifier: string;

	readonly revision: number;

	readonly scripts: NSArray<string>;

	embeddingResultForStringLanguageError(string: string, language: string | null, error?: interop.Reference<NSError>): NLContextualEmbeddingResult | null;

	loadWithError(error?: interop.Reference<NSError>): boolean;

	requestEmbeddingAssetsWithCompletionHandler(completionHandler: (p1: NLContextualEmbeddingAssetsResult, p2: NSError | null) => void): void;

	unload(): void;
}

export namespace NLContextualEmbedding {
	/** The initializer token objects NLContextualEmbedding answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

export const enum NLContextualEmbeddingAssetsResult {

	Available = 0,

	NotAvailable = 1,

	Error = 2
}

export var NLContextualEmbeddingKeyLanguages: string;

export var NLContextualEmbeddingKeyRevision: string;

export var NLContextualEmbeddingKeyScripts: string;

/**
 * @since 17.0
 */
export class NLContextualEmbeddingResult extends NSObject {

	readonly language: string;

	readonly sequenceLength: number;

	readonly string: string;

	enumerateTokenVectorsInRangeUsingBlock(range: NSRange, block: (p1: NSArray<number>, p2: NSRange, p3: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	tokenVectorAtIndexTokenRange(characterIndex: number, tokenRange: interop.Pointer | interop.Reference<NSRange> | ArrayBufferLike | ArrayBufferView | null): NSArray<number> | null;
}

export namespace NLContextualEmbeddingResult {
	/** The initializer token objects NLContextualEmbeddingResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

export const enum NLDistanceType {

	Cosine = 0
}

/**
 * @since 13.0
 */
export class NLEmbedding extends NSObject {

	/**
	 * @since 13.0
	 */
	static currentRevisionForLanguage(language: string): number;

	/**
	 * @since 14.0
	 */
	static currentSentenceEmbeddingRevisionForLanguage(language: string): number;

	/**
	 * @since 13.0
	 */
	static embeddingWithContentsOfURLError(url: NSURL, error?: interop.Reference<NSError>): NLEmbedding;

	/**
	 * @since 14.0
	 */
	static sentenceEmbeddingForLanguage(language: string): NLEmbedding | null;

	/**
	 * @since 14.0
	 */
	static sentenceEmbeddingForLanguageRevision(language: string, revision: number): NLEmbedding | null;

	/**
	 * @since 13.0
	 */
	static supportedRevisionsForLanguage(language: string): NSIndexSet;

	/**
	 * @since 14.0
	 */
	static supportedSentenceEmbeddingRevisionsForLanguage(language: string): NSIndexSet;

	/**
	 * @since 13.0
	 */
	static wordEmbeddingForLanguage(language: string): NLEmbedding | null;

	/**
	 * @since 13.0
	 */
	static wordEmbeddingForLanguageRevision(language: string, revision: number): NLEmbedding | null;

	/**
	 * @since 13.0
	 */
	static writeEmbeddingForDictionaryLanguageRevisionToURLError(dictionary: NSDictionary<string, NSArray<number>>, language: string | null, revision: number, url: NSURL, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 13.0
	 */
	readonly dimension: number;

	/**
	 * @since 13.0
	 */
	readonly language: string | null;

	/**
	 * @since 13.0
	 */
	readonly revision: number;

	/**
	 * @since 13.0
	 */
	readonly vocabularySize: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NLEmbedding.Initializers>);

	/**
	 * @since 13.0
	 */
	containsString(string: string): boolean;

	/**
	 * @since 13.0
	 */
	distanceBetweenStringAndStringDistanceType(firstString: string, secondString: string, distanceType: NLDistanceType): number;

	/**
	 * @since 13.0
	 */
	enumerateNeighborsForStringMaximumCountDistanceTypeUsingBlock(string: string, maxCount: number, distanceType: NLDistanceType, block: (p1: string, p2: number, p3: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	/**
	 * @since 13.0
	 */
	enumerateNeighborsForStringMaximumCountMaximumDistanceDistanceTypeUsingBlock(string: string, maxCount: number, maxDistance: number, distanceType: NLDistanceType, block: (p1: string, p2: number, p3: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	/**
	 * @since 13.0
	 */
	enumerateNeighborsForVectorMaximumCountDistanceTypeUsingBlock(vector: NSArray<number> | number[], maxCount: number, distanceType: NLDistanceType, block: (p1: string, p2: number, p3: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	/**
	 * @since 13.0
	 */
	enumerateNeighborsForVectorMaximumCountMaximumDistanceDistanceTypeUsingBlock(vector: NSArray<number> | number[], maxCount: number, maxDistance: number, distanceType: NLDistanceType, block: (p1: string, p2: number, p3: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	/**
	 * @since 13.0
	 */
	getVectorForString(vector: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, string: string): boolean;

	/**
	 * @since 13.0
	 */
	neighborsForStringMaximumCountDistanceType(string: string, maxCount: number, distanceType: NLDistanceType): NSArray<string> | null;

	/**
	 * @since 13.0
	 */
	neighborsForStringMaximumCountMaximumDistanceDistanceType(string: string, maxCount: number, maxDistance: number, distanceType: NLDistanceType): NSArray<string> | null;

	/**
	 * @since 13.0
	 */
	neighborsForVectorMaximumCountDistanceType(vector: NSArray<number> | number[], maxCount: number, distanceType: NLDistanceType): NSArray<string>;

	/**
	 * @since 13.0
	 */
	neighborsForVectorMaximumCountMaximumDistanceDistanceType(vector: NSArray<number> | number[], maxCount: number, maxDistance: number, distanceType: NLDistanceType): NSArray<string>;

	/**
	 * @since 13.0
	 */
	vectorForString(string: string): NSArray<number> | null;
}

export namespace NLEmbedding {
	/** The initializer token objects NLEmbedding answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 13.0
 */
export class NLGazetteer extends NSObject {

	/**
	 * @since 13.0
	 */
	static gazetteerWithContentsOfURLError(url: NSURL, error?: interop.Reference<NSError>): NLGazetteer;

	/**
	 * @since 13.0
	 */
	static writeGazetteerForDictionaryLanguageToURLError(dictionary: NSDictionary<string, NSArray<string>>, language: string | null, url: NSURL, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 13.0
	 */
	readonly data: NSData;

	/**
	 * @since 13.0
	 */
	readonly language: string | null;

	constructor(); // inherited from NSObject

	/**
	 * @since 13.0
	 */
	constructor(o: { contentsOfURL: NSURL; });

	/**
	 * @since 13.0
	 */
	constructor(o: { data: NSData; });

	/**
	 * @since 13.0
	 */
	constructor(o: { dictionary: NSDictionary<string, NSArray<string>>; language: string | null; });

	constructor(args: interop.Args<{}, NLGazetteer.Initializers>);

	/**
	 * @since 13.0
	 */
	initWithContentsOfURLError(url: NSURL, error?: interop.Reference<NSError>): this;

	/**
	 * @since 13.0
	 */
	initWithDataError(data: NSData, error?: interop.Reference<NSError>): this;

	/**
	 * @since 13.0
	 */
	initWithDictionaryLanguageError(dictionary: NSDictionary<string, NSArray<string>>, language: string | null, error?: interop.Reference<NSError>): this;

	/**
	 * @since 13.0
	 */
	labelForString(string: string): string | null;
}

export namespace NLGazetteer {
	/** The initializer token objects NLGazetteer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { contentsOfURL: NSURL; } | { data: NSData; } | { dictionary: NSDictionary<string, NSArray<string>>; language: string | null; };
}

/**
 * @since 12.0
 */
export var NLLanguageAmharic: string;

/**
 * @since 12.0
 */
export var NLLanguageArabic: string;

/**
 * @since 12.0
 */
export var NLLanguageArmenian: string;

/**
 * @since 12.0
 */
export var NLLanguageBengali: string;

/**
 * @since 12.0
 */
export var NLLanguageBulgarian: string;

/**
 * @since 12.0
 */
export var NLLanguageBurmese: string;

/**
 * @since 12.0
 */
export var NLLanguageCatalan: string;

/**
 * @since 12.0
 */
export var NLLanguageCherokee: string;

/**
 * @since 12.0
 */
export var NLLanguageCroatian: string;

/**
 * @since 12.0
 */
export var NLLanguageCzech: string;

/**
 * @since 12.0
 */
export var NLLanguageDanish: string;

/**
 * @since 12.0
 */
export var NLLanguageDutch: string;

/**
 * @since 12.0
 */
export var NLLanguageEnglish: string;

/**
 * @since 12.0
 */
export var NLLanguageFinnish: string;

/**
 * @since 12.0
 */
export var NLLanguageFrench: string;

/**
 * @since 12.0
 */
export var NLLanguageGeorgian: string;

/**
 * @since 12.0
 */
export var NLLanguageGerman: string;

/**
 * @since 12.0
 */
export var NLLanguageGreek: string;

/**
 * @since 12.0
 */
export var NLLanguageGujarati: string;

/**
 * @since 12.0
 */
export var NLLanguageHebrew: string;

/**
 * @since 12.0
 */
export var NLLanguageHindi: string;

/**
 * @since 12.0
 */
export var NLLanguageHungarian: string;

/**
 * @since 12.0
 */
export var NLLanguageIcelandic: string;

/**
 * @since 12.0
 */
export var NLLanguageIndonesian: string;

/**
 * @since 12.0
 */
export var NLLanguageItalian: string;

/**
 * @since 12.0
 */
export var NLLanguageJapanese: string;

/**
 * @since 12.0
 */
export var NLLanguageKannada: string;

/**
 * @since 16.0
 */
export var NLLanguageKazakh: string;

/**
 * @since 12.0
 */
export var NLLanguageKhmer: string;

/**
 * @since 12.0
 */
export var NLLanguageKorean: string;

/**
 * @since 12.0
 */
export var NLLanguageLao: string;

/**
 * @since 12.0
 */
export var NLLanguageMalay: string;

/**
 * @since 12.0
 */
export var NLLanguageMalayalam: string;

/**
 * @since 12.0
 */
export var NLLanguageMarathi: string;

/**
 * @since 12.0
 */
export var NLLanguageMongolian: string;

/**
 * @since 12.0
 */
export var NLLanguageNorwegian: string;

/**
 * @since 12.0
 */
export var NLLanguageOriya: string;

/**
 * @since 12.0
 */
export var NLLanguagePersian: string;

/**
 * @since 12.0
 */
export var NLLanguagePolish: string;

/**
 * @since 12.0
 */
export var NLLanguagePortuguese: string;

/**
 * @since 12.0
 */
export var NLLanguagePunjabi: string;

/**
 * @since 12.0
 */
export class NLLanguageRecognizer extends NSObject {

	/**
	 * @since 12.0
	 */
	static dominantLanguageForString(string: string): string | null;

	/**
	 * @since 12.0
	 */
	readonly dominantLanguage: string | null;

	/**
	 * @since 12.0
	 */
	languageConstraints: NSArray<string>;

	/**
	 * @since 12.0
	 */
	languageHints: NSDictionary<string, number>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NLLanguageRecognizer.Initializers>);

	/**
	 * @since 12.0
	 */
	languageHypothesesWithMaximum(maxHypotheses: number): NSDictionary<string, number>;

	/**
	 * @since 12.0
	 */
	processString(string: string): void;

	/**
	 * @since 12.0
	 */
	reset(): void;
}

export namespace NLLanguageRecognizer {
	/** The initializer token objects NLLanguageRecognizer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 12.0
 */
export var NLLanguageRomanian: string;

/**
 * @since 12.0
 */
export var NLLanguageRussian: string;

/**
 * @since 12.0
 */
export var NLLanguageSimplifiedChinese: string;

/**
 * @since 12.0
 */
export var NLLanguageSinhalese: string;

/**
 * @since 12.0
 */
export var NLLanguageSlovak: string;

/**
 * @since 12.0
 */
export var NLLanguageSpanish: string;

/**
 * @since 12.0
 */
export var NLLanguageSwedish: string;

/**
 * @since 12.0
 */
export var NLLanguageTamil: string;

/**
 * @since 12.0
 */
export var NLLanguageTelugu: string;

/**
 * @since 12.0
 */
export var NLLanguageThai: string;

/**
 * @since 12.0
 */
export var NLLanguageTibetan: string;

/**
 * @since 12.0
 */
export var NLLanguageTraditionalChinese: string;

/**
 * @since 12.0
 */
export var NLLanguageTurkish: string;

/**
 * @since 12.0
 */
export var NLLanguageUkrainian: string;

/**
 * @since 12.0
 */
export var NLLanguageUndetermined: string;

/**
 * @since 12.0
 */
export var NLLanguageUrdu: string;

/**
 * @since 12.0
 */
export var NLLanguageVietnamese: string;

/**
 * @since 12.0
 */
export class NLModel extends NSObject {

	/**
	 * @since 12.0
	 */
	static modelWithContentsOfURLError(url: NSURL, error?: interop.Reference<NSError>): NLModel;

	/**
	 * @since 12.0
	 */
	static modelWithMLModelError(mlModel: MLModel, error?: interop.Reference<NSError>): NLModel;

	/**
	 * @since 12.0
	 */
	readonly configuration: NLModelConfiguration;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NLModel.Initializers>);

	/**
	 * @since 12.0
	 */
	predictedLabelForString(string: string): string | null;

	/**
	 * @since 14.0
	 */
	predictedLabelHypothesesForStringMaximumCount(string: string, maximumCount: number): NSDictionary<string, number>;

	/**
	 * @since 14.0
	 */
	predictedLabelHypothesesForTokensMaximumCount(tokens: NSArray<string> | string[], maximumCount: number): NSArray<NSDictionary<string, number>>;

	/**
	 * @since 12.0
	 */
	predictedLabelsForTokens(tokens: NSArray<string> | string[]): NSArray<string>;
}

export namespace NLModel {
	/** The initializer token objects NLModel answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 12.0
 */
export class NLModelConfiguration extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 12.0
	 */
	static currentRevisionForType(type: NLModelType): number;

	/**
	 * @since 12.0
	 */
	static supportedRevisionsForType(type: NLModelType): NSIndexSet;

	/**
	 * @since 12.0
	 */
	readonly language: string | null;

	/**
	 * @since 12.0
	 */
	readonly revision: number;

	/**
	 * @since 12.0
	 */
	readonly type: NLModelType;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NLModelConfiguration.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace NLModelConfiguration {
	/** The initializer token objects NLModelConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export const enum NLModelType {

	Classifier = 0,

	Sequence = 1
}

/**
 * @since 17.0
 */
export var NLScriptArabic: string;

/**
 * @since 17.0
 */
export var NLScriptArmenian: string;

/**
 * @since 17.0
 */
export var NLScriptBengali: string;

/**
 * @since 17.0
 */
export var NLScriptCanadianAboriginalSyllabics: string;

/**
 * @since 17.0
 */
export var NLScriptCherokee: string;

/**
 * @since 17.0
 */
export var NLScriptCyrillic: string;

/**
 * @since 17.0
 */
export var NLScriptDevanagari: string;

/**
 * @since 17.0
 */
export var NLScriptEthiopic: string;

/**
 * @since 17.0
 */
export var NLScriptGeorgian: string;

/**
 * @since 17.0
 */
export var NLScriptGreek: string;

/**
 * @since 17.0
 */
export var NLScriptGujarati: string;

/**
 * @since 17.0
 */
export var NLScriptGurmukhi: string;

/**
 * @since 17.0
 */
export var NLScriptHebrew: string;

/**
 * @since 17.0
 */
export var NLScriptJapanese: string;

/**
 * @since 17.0
 */
export var NLScriptKannada: string;

/**
 * @since 17.0
 */
export var NLScriptKhmer: string;

/**
 * @since 17.0
 */
export var NLScriptKorean: string;

/**
 * @since 17.0
 */
export var NLScriptLao: string;

/**
 * @since 17.0
 */
export var NLScriptLatin: string;

/**
 * @since 17.0
 */
export var NLScriptMalayalam: string;

/**
 * @since 17.0
 */
export var NLScriptMongolian: string;

/**
 * @since 17.0
 */
export var NLScriptMyanmar: string;

/**
 * @since 17.0
 */
export var NLScriptOriya: string;

/**
 * @since 17.0
 */
export var NLScriptSimplifiedChinese: string;

/**
 * @since 17.0
 */
export var NLScriptSinhala: string;

/**
 * @since 17.0
 */
export var NLScriptTamil: string;

/**
 * @since 17.0
 */
export var NLScriptTelugu: string;

/**
 * @since 17.0
 */
export var NLScriptThai: string;

/**
 * @since 17.0
 */
export var NLScriptTibetan: string;

/**
 * @since 17.0
 */
export var NLScriptTraditionalChinese: string;

/**
 * @since 17.0
 */
export var NLScriptUndetermined: string;

/**
 * @since 12.0
 */
export var NLTagAdjective: string;

/**
 * @since 12.0
 */
export var NLTagAdverb: string;

/**
 * @since 12.0
 */
export var NLTagClassifier: string;

/**
 * @since 12.0
 */
export var NLTagCloseParenthesis: string;

/**
 * @since 12.0
 */
export var NLTagCloseQuote: string;

/**
 * @since 12.0
 */
export var NLTagConjunction: string;

/**
 * @since 12.0
 */
export var NLTagDash: string;

/**
 * @since 12.0
 */
export var NLTagDeterminer: string;

/**
 * @since 12.0
 */
export var NLTagIdiom: string;

/**
 * @since 12.0
 */
export var NLTagInterjection: string;

/**
 * @since 12.0
 */
export var NLTagNoun: string;

/**
 * @since 12.0
 */
export var NLTagNumber: string;

/**
 * @since 12.0
 */
export var NLTagOpenParenthesis: string;

/**
 * @since 12.0
 */
export var NLTagOpenQuote: string;

/**
 * @since 12.0
 */
export var NLTagOrganizationName: string;

/**
 * @since 12.0
 */
export var NLTagOther: string;

/**
 * @since 12.0
 */
export var NLTagOtherPunctuation: string;

/**
 * @since 12.0
 */
export var NLTagOtherWhitespace: string;

/**
 * @since 12.0
 */
export var NLTagOtherWord: string;

/**
 * @since 12.0
 */
export var NLTagParagraphBreak: string;

/**
 * @since 12.0
 */
export var NLTagParticle: string;

/**
 * @since 12.0
 */
export var NLTagPersonalName: string;

/**
 * @since 12.0
 */
export var NLTagPlaceName: string;

/**
 * @since 12.0
 */
export var NLTagPreposition: string;

/**
 * @since 12.0
 */
export var NLTagPronoun: string;

/**
 * @since 12.0
 */
export var NLTagPunctuation: string;

/**
 * @since 12.0
 */
export var NLTagSchemeLanguage: string;

/**
 * @since 12.0
 */
export var NLTagSchemeLemma: string;

/**
 * @since 12.0
 */
export var NLTagSchemeLexicalClass: string;

/**
 * @since 12.0
 */
export var NLTagSchemeNameType: string;

/**
 * @since 12.0
 */
export var NLTagSchemeNameTypeOrLexicalClass: string;

/**
 * @since 12.0
 */
export var NLTagSchemeScript: string;

/**
 * @since 13.0
 */
export var NLTagSchemeSentimentScore: string;

/**
 * @since 12.0
 */
export var NLTagSchemeTokenType: string;

/**
 * @since 12.0
 */
export var NLTagSentenceTerminator: string;

/**
 * @since 12.0
 */
export var NLTagVerb: string;

/**
 * @since 12.0
 */
export var NLTagWhitespace: string;

/**
 * @since 12.0
 */
export var NLTagWord: string;

/**
 * @since 12.0
 */
export var NLTagWordJoiner: string;

/**
 * @since 12.0
 */
export class NLTagger extends NSObject {

	/**
	 * @since 12.0
	 */
	static availableTagSchemesForUnitLanguage(unit: NLTokenUnit, language: string): NSArray<string>;

	/**
	 * @since 13.0
	 */
	static requestAssetsForLanguageTagSchemeCompletionHandler(language: string, tagScheme: string, completionHandler: (p1: NLTaggerAssetsResult, p2: NSError | null) => void): void;

	/**
	 * @since 12.0
	 */
	readonly dominantLanguage: string | null;

	/**
	 * @since 12.0
	 */
	string: string | null;

	/**
	 * @since 12.0
	 */
	readonly tagSchemes: NSArray<string>;

	constructor(); // inherited from NSObject

	/**
	 * @since 12.0
	 */
	constructor(o: { tagSchemes: NSArray<string> | string[]; });

	constructor(args: interop.Args<{}, NLTagger.Initializers>);

	/**
	 * @since 12.0
	 */
	enumerateTagsInRangeUnitSchemeOptionsUsingBlock(range: NSRange, unit: NLTokenUnit, scheme: string, options: NLTaggerOptions, block: (p1: string | null, p2: NSRange, p3: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	/**
	 * @since 13.0
	 */
	gazetteersForTagScheme(tagScheme: string): NSArray<NLGazetteer>;

	/**
	 * @since 12.0
	 */
	initWithTagSchemes(tagSchemes: NSArray<string> | string[]): this;

	/**
	 * @since 12.0
	 */
	modelsForTagScheme(tagScheme: string): NSArray<NLModel>;

	/**
	 * @since 13.0
	 */
	setGazetteersForTagScheme(gazetteers: NSArray<NLGazetteer> | NLGazetteer[], tagScheme: string): void;

	/**
	 * @since 12.0
	 */
	setLanguageRange(language: string, range: NSRange): void;

	/**
	 * @since 12.0
	 */
	setModelsForTagScheme(models: NSArray<NLModel> | NLModel[], tagScheme: string): void;

	/**
	 * @since 12.0
	 */
	setOrthographyRange(orthography: NSOrthography, range: NSRange): void;

	/**
	 * @since 12.0
	 */
	tagAtIndexUnitSchemeTokenRange(characterIndex: number, unit: NLTokenUnit, scheme: string, tokenRange: interop.Pointer | interop.Reference<NSRange> | ArrayBufferLike | ArrayBufferView | null): string | null;

	/**
	 * @since 14.0
	 */
	tagHypothesesAtIndexUnitSchemeMaximumCountTokenRange(characterIndex: number, unit: NLTokenUnit, scheme: string, maximumCount: number, tokenRange: interop.Pointer | interop.Reference<NSRange> | ArrayBufferLike | ArrayBufferView | null): NSDictionary<string, number>;

	/**
	 * @since 12.0
	 */
	tagsInRangeUnitSchemeOptionsTokenRanges(range: NSRange, unit: NLTokenUnit, scheme: string, options: NLTaggerOptions, tokenRanges: interop.Pointer | interop.Reference<NSArray<NSValue> | null> | ArrayBufferLike | ArrayBufferView | null): NSArray<string>;

	/**
	 * @since 12.0
	 */
	tokenRangeAtIndexUnit(characterIndex: number, unit: NLTokenUnit): NSRange;

	/**
	 * @since 14.0
	 */
	tokenRangeForRangeUnit(range: NSRange, unit: NLTokenUnit): NSRange;
}

export namespace NLTagger {
	/** The initializer token objects NLTagger answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { tagSchemes: NSArray<string> | string[]; };
}

export const enum NLTaggerAssetsResult {

	Available = 0,

	NotAvailable = 1,

	Error = 2
}

export const enum NLTaggerOptions {

	OmitWords = 1,

	OmitPunctuation = 2,

	OmitWhitespace = 4,

	OmitOther = 8,

	JoinNames = 16,

	JoinContractions = 32
}

export const enum NLTokenUnit {

	Word = 0,

	Sentence = 1,

	Paragraph = 2,

	Document = 3
}

/**
 * @since 12.0
 */
export class NLTokenizer extends NSObject {

	/**
	 * @since 12.0
	 */
	string: string | null;

	/**
	 * @since 12.0
	 */
	readonly unit: NLTokenUnit;

	constructor(); // inherited from NSObject

	/**
	 * @since 12.0
	 */
	constructor(o: { unit: NLTokenUnit; });

	constructor(args: interop.Args<{}, NLTokenizer.Initializers>);

	/**
	 * @since 12.0
	 */
	enumerateTokensInRangeUsingBlock(range: NSRange, block: (p1: NSRange, p2: NLTokenizerAttributes, p3: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	/**
	 * @since 12.0
	 */
	initWithUnit(unit: NLTokenUnit): this;

	/**
	 * @since 12.0
	 */
	setLanguage(language: string): void;

	/**
	 * @since 12.0
	 */
	tokenRangeAtIndex(characterIndex: number): NSRange;

	/**
	 * @since 14.0
	 */
	tokenRangeForRange(range: NSRange): NSRange;

	/**
	 * @since 12.0
	 */
	tokensForRange(range: NSRange): NSArray<NSValue>;
}

export namespace NLTokenizer {
	/** The initializer token objects NLTokenizer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { unit: NLTokenUnit; };
}

export const enum NLTokenizerAttributes {

	Numeric = 1,

	Symbolic = 2,

	Emoji = 4
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/NaturalLanguage": typeof import("ns:native/ios/NaturalLanguage");
	}
}

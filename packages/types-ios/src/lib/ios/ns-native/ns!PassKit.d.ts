/// <reference path="./ns!AddressBook.d.ts" />
/// <reference path="./ns!Contacts.d.ts" />
/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/PassKit" {
import type * as interop from "ns:interop";
import { CNContact, CNPhoneNumber, CNPostalAddress } from "ns:native/ios/Contacts";
import { CGRect } from "ns:native/ios/CoreFoundation";
import { NSArray, NSBundle, NSCalendarUnit, NSCoder, NSCopying, NSData, NSDateComponents, NSDateInterval, NSDecimalNumber, NSDictionary, NSError, NSPersonNameComponents, NSSecureCoding, NSSet, NSTimeZone, NSURL } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { UIAction, UIButton, UIButtonConfiguration, UIButtonType, UIControl, UIImage, UITraitCollection, UIView, UIViewController, UIWindow } from "ns:native/ios/UIKit";
export * from "ns:native/ios/AddressBook";
export * from "ns:native/ios/Contacts";
export * from "ns:native/ios/UIKit";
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
 * @since 13.4
 */
export class PKAddCarKeyPassConfiguration extends PKAddSecureElementPassConfiguration {

	/**
	 * @since 16.0
	 */
	manufacturerIdentifier: string | null;

	password: string;

	/**
	 * @since 26.4
	 */
	productPlanIdentifier: string | null;

	/**
	 * @since 16.0
	 */
	provisioningTemplateIdentifier: string | null;

	/**
	 * @since 14.5
	 */
	supportedRadioTechnologies: PKRadioTechnology;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PKAddCarKeyPassConfiguration.Initializers>);
}

export namespace PKAddCarKeyPassConfiguration {
	/** The initializer token objects PKAddCarKeyPassConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 18.0
 */
export class PKAddIdentityDocumentConfiguration extends PKAddSecureElementPassConfiguration {

	static configurationForMetadataCompletion(metadata: PKIdentityDocumentMetadata, completion: (p1: PKAddIdentityDocumentConfiguration | null, p2: NSError | null) => void): void;

	readonly metadata: PKIdentityDocumentMetadata;
}

export namespace PKAddIdentityDocumentConfiguration {
	/** The initializer token objects PKAddIdentityDocumentConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 26.0
 */
export class PKAddIdentityDocumentMetadata extends PKIdentityDocumentMetadata {

	readonly preview: PKAddPassMetadataPreview;

	constructor(o: { provisioningCredentialIdentifier: string; sharingInstanceIdentifier: string; cardTemplateIdentifier: string; issuingCountryCode: string; documentType: PKAddIdentityDocumentType; preview: PKAddPassMetadataPreview; });

	constructor(args: interop.Args<{}, PKAddIdentityDocumentMetadata.Initializers>);

	initWithProvisioningCredentialIdentifierSharingInstanceIdentifierCardTemplateIdentifierIssuingCountryCodeDocumentTypePreview(credentialIdentifier: string, sharingInstanceIdentifier: string, templateIdentifier: string, issuingCountryCode: string, documentType: PKAddIdentityDocumentType, preview: PKAddPassMetadataPreview): this;
}

export namespace PKAddIdentityDocumentMetadata {
	/** The initializer token objects PKAddIdentityDocumentMetadata answers to, for [interop.initializer.args]. */
	type Initializers = { provisioningCredentialIdentifier: string; sharingInstanceIdentifier: string; cardTemplateIdentifier: string; issuingCountryCode: string; documentType: PKAddIdentityDocumentType; preview: PKAddPassMetadataPreview; };
}

export const enum PKAddIdentityDocumentType {

	IDCard = 0,

	MDL = 1,

	PhotoID = 2
}

/**
 * @since 9.0
 */
export class PKAddPassButton extends UIButton {

	static addPassButtonWithStyle(addPassButtonStyle: PKAddPassButtonStyle): PKAddPassButton;

	static appearance(): PKAddPassButton; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	static appearanceForTraitCollection(trait: UITraitCollection): PKAddPassButton; // inherited from UIAppearance

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static appearanceForTraitCollectionWhenContainedIn(trait: UITraitCollection, ContainerClass: typeof NSObject | null): PKAddPassButton; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceForTraitCollectionWhenContainedInInstancesOfClasses(trait: UITraitCollection, containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): PKAddPassButton; // inherited from UIAppearance

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static appearanceWhenContainedIn(ContainerClass: typeof NSObject | null): PKAddPassButton; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceWhenContainedInInstancesOfClasses(containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): PKAddPassButton; // inherited from UIAppearance

	/**
	 * @since 15.0
	 */
	static buttonWithConfigurationPrimaryAction(configuration: UIButtonConfiguration, primaryAction: UIAction | null): PKAddPassButton; // inherited from UIButton

	static buttonWithType(buttonType: UIButtonType): PKAddPassButton; // inherited from UIButton

	/**
	 * @since 14.0
	 */
	static buttonWithTypePrimaryAction(buttonType: UIButtonType, primaryAction: UIAction | null): PKAddPassButton; // inherited from UIButton

	/**
	 * @since 13.0
	 */
	static systemButtonWithImageTargetAction(image: UIImage, target: any | null, action: string | null): PKAddPassButton; // inherited from UIButton

	/**
	 * @since 14.0
	 */
	static systemButtonWithPrimaryAction(primaryAction: UIAction | null): PKAddPassButton; // inherited from UIButton

	addPassButtonStyle: PKAddPassButtonStyle;

	constructor(); // inherited from NSObject

	constructor(o: { addPassButtonStyle: PKAddPassButtonStyle; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { frame: CGRect; }); // inherited from UIView

	/**
	 * @since 14.0
	 */
	constructor(o: { frame: CGRect; primaryAction: UIAction | null; }); // inherited from UIControl

	constructor(args: interop.Args<{}, PKAddPassButton.Initializers>);

	initWithAddPassButtonStyle(style: PKAddPassButtonStyle): this;
}

export namespace PKAddPassButton {
	/** The initializer token objects PKAddPassButton answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { addPassButtonStyle: PKAddPassButtonStyle; } | { coder: NSCoder; } | { frame: CGRect; } | { frame: CGRect; primaryAction: UIAction | null; };
}

/**
 * @since 9.0
 */
export const enum PKAddPassButtonStyle {

	Black = 0,

	BlackOutline = 1
}

/**
 * @since 18.0
 */
export class PKAddPassMetadataPreview extends NSObject {

	static previewWithPassThumbnailLocalizedDescription(passThumbnail: any, description: string): PKAddPassMetadataPreview;

	readonly localizedDescription: string | null;

	readonly passThumbnailImage: any | null;

	constructor(o: { passThumbnail: any; localizedDescription: string; });

	constructor(args: interop.Args<{}, PKAddPassMetadataPreview.Initializers>);

	initWithPassThumbnailLocalizedDescription(passThumbnail: any, description: string): this;
}

export namespace PKAddPassMetadataPreview {
	/** The initializer token objects PKAddPassMetadataPreview answers to, for [interop.initializer.args]. */
	type Initializers = { passThumbnail: any; localizedDescription: string; };
}

/**
 * @since 6.0
 */
export class PKAddPassesViewController extends UIViewController {

	/**
	 * @since 8.0
	 */
	static canAddPasses(): boolean;

	delegate: PKAddPassesViewControllerDelegate | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 16.4
	 */
	constructor(o: { issuerData: NSData; signature: NSData; });

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(o: { pass: PKPass; });

	/**
	 * @since 7.0
	 */
	constructor(o: { passes: NSArray<PKPass> | PKPass[]; });

	/**
	 * @since 27.0
	 */
	constructor(o: { passesArchiveAtFileURL: NSURL; });

	/**
	 * @since 27.0
	 */
	constructor(o: { passesArchiveData: NSData; });

	/**
	 * @since 27.0
	 */
	constructor(o: { passesData: NSArray<NSData> | NSData[]; });

	constructor(args: interop.Args<{}, PKAddPassesViewController.Initializers>);

	/**
	 * @since 16.4
	 */
	initWithIssuerDataSignatureError(issuerData: NSData, signature: NSData, error?: interop.Reference<NSError>): this;

	initWithPass(pass: PKPass): this;

	/**
	 * @since 7.0
	 */
	initWithPasses(passes: NSArray<PKPass> | PKPass[]): this;

	/**
	 * @since 27.0
	 */
	initWithPassesArchiveAtFileURL(passesArchiveFileURL: NSURL): this;

	/**
	 * @since 27.0
	 */
	initWithPassesArchiveData(passesArchiveData: NSData): this;

	/**
	 * @since 27.0
	 */
	initWithPassesData(passesData: NSArray<NSData> | NSData[]): this;
}

export namespace PKAddPassesViewController {
	/** The initializer token objects PKAddPassesViewController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { issuerData: NSData; signature: NSData; } | { nibName: string | null; bundle: NSBundle | null; } | { pass: PKPass; } | { passes: NSArray<PKPass> | PKPass[]; } | { passesArchiveAtFileURL: NSURL; } | { passesArchiveData: NSData; } | { passesData: NSArray<NSData> | NSData[]; };
}

export interface PKAddPassesViewControllerDelegate extends NSObjectProtocol {

	addPassesViewControllerDidFinish?(controller: PKAddPassesViewController): void;
}
export var PKAddPassesViewControllerDelegate: {

	prototype: PKAddPassesViewControllerDelegate;
};

/**
 * @since 9.0
 */
export const enum PKAddPaymentPassError {

	Unsupported = 0,

	UserCancelled = 1,

	SystemCancelled = 2
}

/**
 * @since 9.0
 */
export class PKAddPaymentPassRequest extends NSObject {

	activationData: NSData | null;

	encryptedPassData: NSData | null;

	ephemeralPublicKey: NSData | null;

	wrappedKey: NSData | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PKAddPaymentPassRequest.Initializers>);
}

export namespace PKAddPaymentPassRequest {
	/** The initializer token objects PKAddPaymentPassRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class PKAddPaymentPassRequestConfiguration extends NSObject {

	/**
	 * @since 10.1
	 */
	cardDetails: NSArray<PKLabeledValue>;

	cardholderName: string | null;

	readonly encryptionScheme: string;

	localizedDescription: string | null;

	paymentNetwork: string | null;

	primaryAccountIdentifier: string | null;

	primaryAccountSuffix: string | null;

	/**
	 * @since 12.3
	 */
	productIdentifiers: NSSet<string>;

	/**
	 * @since 10.1
	 */
	requiresFelicaSecureElement: boolean;

	/**
	 * @since 12.0
	 */
	style: PKAddPaymentPassStyle;

	constructor(); // inherited from NSObject

	constructor(o: { encryptionScheme: string; });

	constructor(args: interop.Args<{}, PKAddPaymentPassRequestConfiguration.Initializers>);

	initWithEncryptionScheme(encryptionScheme: string): this;
}

export namespace PKAddPaymentPassRequestConfiguration {
	/** The initializer token objects PKAddPaymentPassRequestConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { encryptionScheme: string; };
}

/**
 * @since 12.0
 */
export const enum PKAddPaymentPassStyle {

	Payment = 0,

	Access = 1
}

/**
 * @since 9.0
 */
export class PKAddPaymentPassViewController extends UIViewController {

	static canAddPaymentPass(): boolean;

	delegate: PKAddPaymentPassViewControllerDelegate | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(o: { requestConfiguration: PKAddPaymentPassRequestConfiguration; delegate: PKAddPaymentPassViewControllerDelegate | null; });

	constructor(args: interop.Args<{}, PKAddPaymentPassViewController.Initializers>);

	initWithRequestConfigurationDelegate(configuration: PKAddPaymentPassRequestConfiguration, delegate: PKAddPaymentPassViewControllerDelegate | null): this;
}

export namespace PKAddPaymentPassViewController {
	/** The initializer token objects PKAddPaymentPassViewController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { nibName: string | null; bundle: NSBundle | null; } | { requestConfiguration: PKAddPaymentPassRequestConfiguration; delegate: PKAddPaymentPassViewControllerDelegate | null; };
}

/**
 * @since 9.0
 */
export interface PKAddPaymentPassViewControllerDelegate extends NSObjectProtocol {

	addPaymentPassViewControllerDidFinishAddingPaymentPassError(controller: PKAddPaymentPassViewController, pass: PKPaymentPass | null, error: NSError | null): void;

	addPaymentPassViewControllerGenerateRequestWithCertificateChainNonceNonceSignatureCompletionHandler(controller: PKAddPaymentPassViewController, certificates: NSArray<NSData> | NSData[], nonce: NSData, nonceSignature: NSData, handler: (p1: PKAddPaymentPassRequest) => void): void;
}
export var PKAddPaymentPassViewControllerDelegate: {

	prototype: PKAddPaymentPassViewControllerDelegate;
};

/**
 * @since 13.4
 */
export class PKAddSecureElementPassConfiguration extends NSObject {

	issuerIdentifier: string | null;

	localizedDescription: string | null;
}

export namespace PKAddSecureElementPassConfiguration {
	/** The initializer token objects PKAddSecureElementPassConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 13.4
 */
export const enum PKAddSecureElementPassErrorCode {

	GenericError = 0,

	UnknownError = 0,

	UserCanceledError = 1,

	UnavailableError = 2,

	InvalidConfigurationError = 3,

	DeviceNotSupportedError = 4,

	DeviceNotReadyError = 5,

	OSVersionNotSupportedError = 6
}

/**
 * @since 13.4
 */
export var PKAddSecureElementPassErrorDomain: string;

/**
 * @since 13.4
 */
export class PKAddSecureElementPassViewController extends UIViewController {

	static canAddSecureElementPassWithConfiguration(configuration: PKAddSecureElementPassConfiguration): boolean;

	delegate: PKAddSecureElementPassViewControllerDelegate | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { configuration: PKAddSecureElementPassConfiguration; delegate: PKAddSecureElementPassViewControllerDelegate | null; });

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(args: interop.Args<{}, PKAddSecureElementPassViewController.Initializers>);

	initWithConfigurationDelegate(configuration: PKAddSecureElementPassConfiguration, delegate: PKAddSecureElementPassViewControllerDelegate | null): this;
}

export namespace PKAddSecureElementPassViewController {
	/** The initializer token objects PKAddSecureElementPassViewController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { configuration: PKAddSecureElementPassConfiguration; delegate: PKAddSecureElementPassViewControllerDelegate | null; } | { nibName: string | null; bundle: NSBundle | null; };
}

/**
 * @since 13.4
 */
export interface PKAddSecureElementPassViewControllerDelegate extends NSObjectProtocol {

	/**
	 * @since 13.4
	 * @deprecated 14.0
	 */
	addSecureElementPassViewControllerDidFinishAddingSecureElementPassError?(controller: PKAddSecureElementPassViewController, pass: PKSecureElementPass | null, error: NSError | null): void;

	addSecureElementPassViewControllerDidFinishAddingSecureElementPassesError(controller: PKAddSecureElementPassViewController, passes: NSArray<PKSecureElementPass> | PKSecureElementPass[] | null, error: NSError | null): void;
}
export var PKAddSecureElementPassViewControllerDelegate: {

	prototype: PKAddSecureElementPassViewControllerDelegate;
};

/**
 * @since 14.0
 */
export class PKAddShareablePassConfiguration extends PKAddSecureElementPassConfiguration {

	/**
	 * @since 16.0
	 */
	static configurationForPassMetadataPrimaryActionCompletion(passMetadata: NSArray<PKShareablePassMetadata> | PKShareablePassMetadata[], action: PKAddShareablePassConfigurationPrimaryAction, completion: (p1: PKAddShareablePassConfiguration | null, p2: NSError | null) => void): void;

	/**
	 * @since 14.0
	 * @deprecated 16.0
	 */
	static configurationForPassMetadataProvisioningPolicyIdentifierPrimaryActionCompletion(passMetadata: NSArray<PKShareablePassMetadata> | PKShareablePassMetadata[], provisioningPolicyIdentifier: string, action: PKAddShareablePassConfigurationPrimaryAction, completion: (p1: PKAddShareablePassConfiguration | null, p2: NSError | null) => void): void;

	readonly credentialsMetadata: NSArray<PKShareablePassMetadata>;

	readonly primaryAction: PKAddShareablePassConfigurationPrimaryAction;

	/**
	 * @since 14.0
	 * @deprecated 16.0
	 */
	readonly provisioningPolicyIdentifier: string;
}

export namespace PKAddShareablePassConfiguration {
	/** The initializer token objects PKAddShareablePassConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 14.0
 */
export const enum PKAddShareablePassConfigurationPrimaryAction {

	Add = 0,

	Share = 1
}

/**
 * @since 8.0
 * @deprecated 11.0
 */
export const enum PKAddressField {

	None = 0,

	PostalAddress = 1,

	Phone = 2,

	Email = 4,

	Name = 8,

	All = 15
}

/**
 * @since 17.0
 */
export const enum PKApplePayLaterAvailability {

	Available = 0,

	UnavailableItemIneligible = 1,

	UnavailableRecurringTransaction = 2
}

/**
 * @since 9.0
 */
export const enum PKAutomaticPassPresentationSuppressionResult {

	NotSupported = 0,

	AlreadyPresenting = 1,

	Denied = 2,

	Cancelled = 3,

	Success = 4
}

/**
 * @since 16.0
 */
export class PKAutomaticReloadPaymentRequest extends NSObject {

	automaticReloadBilling: PKAutomaticReloadPaymentSummaryItem;

	billingAgreement: string | null;

	managementURL: NSURL;

	paymentDescription: string;

	tokenNotificationURL: NSURL | null;

	constructor(o: { paymentDescription: string; automaticReloadBilling: PKAutomaticReloadPaymentSummaryItem; managementURL: NSURL; });

	constructor(args: interop.Args<{}, PKAutomaticReloadPaymentRequest.Initializers>);

	initWithPaymentDescriptionAutomaticReloadBillingManagementURL(paymentDescription: string, automaticReloadBilling: PKAutomaticReloadPaymentSummaryItem, managementURL: NSURL): this;
}

export namespace PKAutomaticReloadPaymentRequest {
	/** The initializer token objects PKAutomaticReloadPaymentRequest answers to, for [interop.initializer.args]. */
	type Initializers = { paymentDescription: string; automaticReloadBilling: PKAutomaticReloadPaymentSummaryItem; managementURL: NSURL; };
}

/**
 * @since 16.0
 */
export class PKAutomaticReloadPaymentSummaryItem extends PKPaymentSummaryItem {

	static summaryItemWithLabelAmount(label: string, amount: NSDecimalNumber): PKAutomaticReloadPaymentSummaryItem; // inherited from PKPaymentSummaryItem

	/**
	 * @since 9.0
	 */
	static summaryItemWithLabelAmountType(label: string, amount: NSDecimalNumber, type: PKPaymentSummaryItemType): PKAutomaticReloadPaymentSummaryItem; // inherited from PKPaymentSummaryItem

	thresholdAmount: NSDecimalNumber;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PKAutomaticReloadPaymentSummaryItem.Initializers>);
}

export namespace PKAutomaticReloadPaymentSummaryItem {
	/** The initializer token objects PKAutomaticReloadPaymentSummaryItem answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export const enum PKBarcodeEventConfigurationDataType {

	Unknown = 0,

	SigningKeyMaterial = 1,

	SigningCertificate = 2
}

/**
 * @since 14.0
 */
export class PKBarcodeEventConfigurationRequest extends NSObject {

	readonly configurationData: NSData;

	readonly configurationDataType: PKBarcodeEventConfigurationDataType;

	readonly deviceAccountIdentifier: string;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PKBarcodeEventConfigurationRequest.Initializers>);
}

export namespace PKBarcodeEventConfigurationRequest {
	/** The initializer token objects PKBarcodeEventConfigurationRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export class PKBarcodeEventMetadataRequest extends NSObject {

	readonly deviceAccountIdentifier: string;

	readonly lastUsedBarcodeIdentifier: string;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PKBarcodeEventMetadataRequest.Initializers>);
}

export namespace PKBarcodeEventMetadataRequest {
	/** The initializer token objects PKBarcodeEventMetadataRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export class PKBarcodeEventMetadataResponse extends NSObject {

	paymentInformation: NSData;

	constructor(); // inherited from NSObject

	constructor(o: { paymentInformation: NSData; });

	constructor(args: interop.Args<{}, PKBarcodeEventMetadataResponse.Initializers>);

	initWithPaymentInformation(paymentInformation: NSData): this;
}

export namespace PKBarcodeEventMetadataResponse {
	/** The initializer token objects PKBarcodeEventMetadataResponse answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { paymentInformation: NSData; };
}

/**
 * @since 14.0
 */
export class PKBarcodeEventSignatureRequest extends NSObject {

	readonly amount: number;

	readonly barcodeIdentifier: string;

	readonly currencyCode: string;

	readonly deviceAccountIdentifier: string;

	readonly merchantName: string;

	readonly partialSignature: NSData;

	readonly rawMerchantName: string;

	readonly transactionDate: Date;

	readonly transactionIdentifier: string;

	readonly transactionStatus: string;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PKBarcodeEventSignatureRequest.Initializers>);
}

export namespace PKBarcodeEventSignatureRequest {
	/** The initializer token objects PKBarcodeEventSignatureRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export class PKBarcodeEventSignatureResponse extends NSObject {

	signedData: NSData;

	constructor(); // inherited from NSObject

	constructor(o: { signedData: NSData; });

	constructor(args: interop.Args<{}, PKBarcodeEventSignatureResponse.Initializers>);

	initWithSignedData(signedData: NSData): this;
}

export namespace PKBarcodeEventSignatureResponse {
	/** The initializer token objects PKBarcodeEventSignatureResponse answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { signedData: NSData; };
}

/**
 * @since 9.0
 */
export class PKContact extends NSObject {

	emailAddress: string | null;

	name: NSPersonNameComponents | null;

	phoneNumber: CNPhoneNumber | null;

	postalAddress: CNPostalAddress | null;

	/**
	 * @since 9.2
	 * @deprecated 10.3
	 */
	supplementarySubLocality: string | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PKContact.Initializers>);
}

export namespace PKContact {
	/** The initializer token objects PKContact answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export var PKContactFieldEmailAddress: string;

/**
 * @since 11.0
 */
export var PKContactFieldName: string;

/**
 * @since 11.0
 */
export var PKContactFieldPhoneNumber: string;

/**
 * @since 11.0
 */
export var PKContactFieldPhoneticName: string;

/**
 * @since 11.0
 */
export var PKContactFieldPostalAddress: string;

/**
 * @since 15.0
 */
export class PKDateComponentsRange extends NSObject implements NSCopying, NSSecureCoding {

	readonly endDateComponents: NSDateComponents;

	readonly startDateComponents: NSDateComponents;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { startDateComponents: NSDateComponents; endDateComponents: NSDateComponents; });

	constructor(args: interop.Args<{}, PKDateComponentsRange.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithStartDateComponentsEndDateComponents(startDateComponents: NSDateComponents, endDateComponents: NSDateComponents): this;
}

export namespace PKDateComponentsRange {
	/** The initializer token objects PKDateComponentsRange answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { startDateComponents: NSDateComponents; endDateComponents: NSDateComponents; };
}

/**
 * @since 16.4
 */
export class PKDeferredPaymentRequest extends NSObject {

	billingAgreement: string | null;

	deferredBilling: PKDeferredPaymentSummaryItem;

	freeCancellationDate: Date | null;

	freeCancellationDateTimeZone: NSTimeZone | null;

	managementURL: NSURL;

	paymentDescription: string;

	tokenNotificationURL: NSURL | null;

	constructor(o: { paymentDescription: string; deferredBilling: PKDeferredPaymentSummaryItem; managementURL: NSURL; });

	constructor(args: interop.Args<{}, PKDeferredPaymentRequest.Initializers>);

	initWithPaymentDescriptionDeferredBillingManagementURL(paymentDescription: string, deferredBilling: PKDeferredPaymentSummaryItem, managementURL: NSURL): this;
}

export namespace PKDeferredPaymentRequest {
	/** The initializer token objects PKDeferredPaymentRequest answers to, for [interop.initializer.args]. */
	type Initializers = { paymentDescription: string; deferredBilling: PKDeferredPaymentSummaryItem; managementURL: NSURL; };
}

/**
 * @since 15.0
 */
export class PKDeferredPaymentSummaryItem extends PKPaymentSummaryItem {

	static summaryItemWithLabelAmount(label: string, amount: NSDecimalNumber): PKDeferredPaymentSummaryItem; // inherited from PKPaymentSummaryItem

	/**
	 * @since 9.0
	 */
	static summaryItemWithLabelAmountType(label: string, amount: NSDecimalNumber, type: PKPaymentSummaryItemType): PKDeferredPaymentSummaryItem; // inherited from PKPaymentSummaryItem

	deferredDate: Date;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PKDeferredPaymentSummaryItem.Initializers>);
}

export namespace PKDeferredPaymentSummaryItem {
	/** The initializer token objects PKDeferredPaymentSummaryItem answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 17.0
 */
export const enum PKDisbursementErrorCode {

	UnknownError = -1,

	UnsupportedCardError = 1,

	RecipientContactInvalidError = 2
}

/**
 * @since 17.0
 */
export var PKDisbursementErrorContactFieldUserInfoKey: string;

/**
 * @since 17.0
 */
export var PKDisbursementErrorDomain: string;

/**
 * @since 17.0
 */
export class PKDisbursementRequest extends NSObject {

	static disbursementCardUnsupportedError(): NSError;

	static disbursementContactInvalidErrorWithContactFieldLocalizedDescription(field: string, localizedDescription: string | null): NSError;

	applicationData: NSData | null;

	currencyCode: string;

	/**
	 * @since 26.4
	 */
	isDelegatedRequest: boolean;

	merchantCapabilities: PKMerchantCapability;

	merchantIdentifier: string;

	recipientContact: PKContact | null;

	regionCode: string;

	requiredRecipientContactFields: NSArray<string>;

	summaryItems: NSArray<PKPaymentSummaryItem>;

	supportedNetworks: NSArray<string>;

	supportedRegions: NSArray<string> | null;

	/**
	 * @since 27.0
	 */
	unsupportedPrimaryAccountIdentifiers: NSArray<string>;

	constructor(); // inherited from NSObject

	constructor(o: { merchantIdentifier: string; currencyCode: string; regionCode: string; supportedNetworks: NSArray<string> | string[]; merchantCapabilities: PKMerchantCapability; summaryItems: NSArray<PKPaymentSummaryItem> | PKPaymentSummaryItem[]; });

	constructor(args: interop.Args<{}, PKDisbursementRequest.Initializers>);

	initWithMerchantIdentifierCurrencyCodeRegionCodeSupportedNetworksMerchantCapabilitiesSummaryItems(merchantIdentifier: string, currencyCode: string, regionCode: string, supportedNetworks: NSArray<string> | string[], merchantCapabilities: PKMerchantCapability, summaryItems: NSArray<PKPaymentSummaryItem> | PKPaymentSummaryItem[]): this;
}

export namespace PKDisbursementRequest {
	/** The initializer token objects PKDisbursementRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { merchantIdentifier: string; currencyCode: string; regionCode: string; supportedNetworks: NSArray<string> | string[]; merchantCapabilities: PKMerchantCapability; summaryItems: NSArray<PKPaymentSummaryItem> | PKPaymentSummaryItem[]; };
}

/**
 * @since 17.0
 */
export class PKDisbursementSummaryItem extends PKPaymentSummaryItem {

	static summaryItemWithLabelAmount(label: string, amount: NSDecimalNumber): PKDisbursementSummaryItem; // inherited from PKPaymentSummaryItem

	/**
	 * @since 9.0
	 */
	static summaryItemWithLabelAmountType(label: string, amount: NSDecimalNumber, type: PKPaymentSummaryItemType): PKDisbursementSummaryItem; // inherited from PKPaymentSummaryItem

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PKDisbursementSummaryItem.Initializers>);
}

export namespace PKDisbursementSummaryItem {
	/** The initializer token objects PKDisbursementSummaryItem answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export var PKEncryptionSchemeECC_V2: string;

/**
 * @since 10.0
 */
export var PKEncryptionSchemeRSA_V2: string;

/**
 * @since 26.0
 */
export class PKIdentityAnyOfDescriptor extends NSObject implements PKIdentityDocumentDescriptor {

	readonly descriptors: NSArray<PKIdentityDocumentDescriptor>;

	readonly elements: NSArray<PKIdentityElement>; // inherited from PKIdentityDocumentDescriptor

	/**
	 * @since 27.0
	 */
	issuerIdentifiers: NSArray<NSData>; // inherited from PKIdentityDocumentDescriptor

	constructor(o: { descriptors: NSArray<PKIdentityDocumentDescriptor> | PKIdentityDocumentDescriptor[]; });

	constructor(args: interop.Args<{}, PKIdentityAnyOfDescriptor.Initializers>);

	addElementsWithIntentToStore(elements: NSArray<PKIdentityElement> | PKIdentityElement[], intentToStore: PKIdentityIntentToStore): void;

	initWithDescriptors(descriptors: NSArray<PKIdentityDocumentDescriptor> | PKIdentityDocumentDescriptor[]): this;

	intentToStoreForElement(element: PKIdentityElement): PKIdentityIntentToStore | null;
}

export namespace PKIdentityAnyOfDescriptor {
	/** The initializer token objects PKIdentityAnyOfDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = { descriptors: NSArray<PKIdentityDocumentDescriptor> | PKIdentityDocumentDescriptor[]; };
}

/**
 * @since 16.0
 */
export class PKIdentityAuthorizationController extends NSObject {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PKIdentityAuthorizationController.Initializers>);

	cancelRequest(): void;

	checkCanRequestDocumentCompletion(descriptor: PKIdentityDocumentDescriptor, completion: (p1: boolean) => void): void;

	requestDocumentCompletion(request: PKIdentityRequest, completion: (p1: PKIdentityDocument | null, p2: NSError | null) => void): void;
}

export namespace PKIdentityAuthorizationController {
	/** The initializer token objects PKIdentityAuthorizationController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 16.0
 */
export class PKIdentityButton extends UIControl {

	static appearance(): PKIdentityButton; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	static appearanceForTraitCollection(trait: UITraitCollection): PKIdentityButton; // inherited from UIAppearance

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static appearanceForTraitCollectionWhenContainedIn(trait: UITraitCollection, ContainerClass: typeof NSObject | null): PKIdentityButton; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceForTraitCollectionWhenContainedInInstancesOfClasses(trait: UITraitCollection, containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): PKIdentityButton; // inherited from UIAppearance

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static appearanceWhenContainedIn(ContainerClass: typeof NSObject | null): PKIdentityButton; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceWhenContainedInInstancesOfClasses(containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): PKIdentityButton; // inherited from UIAppearance

	static buttonWithLabelStyle(label: PKIdentityButtonLabel, style: PKIdentityButtonStyle): PKIdentityButton;

	cornerRadius: number;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { label: PKIdentityButtonLabel; style: PKIdentityButtonStyle; });

	constructor(args: interop.Args<{}, PKIdentityButton.Initializers>);

	initWithLabelStyle(label: PKIdentityButtonLabel, style: PKIdentityButtonStyle): this;
}

export namespace PKIdentityButton {
	/** The initializer token objects PKIdentityButton answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { label: PKIdentityButtonLabel; style: PKIdentityButtonStyle; };
}

/**
 * @since 16.0
 */
export const enum PKIdentityButtonLabel {

	VerifyIdentity = 0,

	Verify = 1,

	VerifyAge = 2,

	Continue = 3
}

/**
 * @since 16.0
 */
export const enum PKIdentityButtonStyle {

	Black = 0,

	BlackOutline = 1
}

/**
 * @since 16.0
 */
export class PKIdentityDocument extends NSObject {

	readonly encryptedData: NSData;
}

export namespace PKIdentityDocument {
	/** The initializer token objects PKIdentityDocument answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 16.0
 */
export interface PKIdentityDocumentDescriptor extends NSObjectProtocol {

	elements: NSArray<PKIdentityElement>;

	/**
	 * @since 27.0
	 */
	issuerIdentifiers: NSArray<NSData>;

	addElementsWithIntentToStore(elements: NSArray<PKIdentityElement> | PKIdentityElement[], intentToStore: PKIdentityIntentToStore): void;

	intentToStoreForElement(element: PKIdentityElement): PKIdentityIntentToStore | null;
}
export var PKIdentityDocumentDescriptor: {

	prototype: PKIdentityDocumentDescriptor;
};

/**
 * @since 18.0
 */
export class PKIdentityDocumentMetadata extends NSObject {

	readonly cardConfigurationIdentifier: string;

	readonly cardTemplateIdentifier: string;

	readonly credentialIdentifier: string;

	/**
	 * @since 26.0
	 */
	readonly documentType: PKAddIdentityDocumentType;

	/**
	 * @since 26.0
	 */
	readonly issuingCountryCode: string;

	serverEnvironmentIdentifier: string;

	readonly sharingInstanceIdentifier: string;
}

export namespace PKIdentityDocumentMetadata {
	/** The initializer token objects PKIdentityDocumentMetadata answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 16.0
 */
export class PKIdentityDriversLicenseDescriptor extends NSObject implements PKIdentityDocumentDescriptor {

	readonly elements: NSArray<PKIdentityElement>; // inherited from PKIdentityDocumentDescriptor

	/**
	 * @since 27.0
	 */
	issuerIdentifiers: NSArray<NSData>; // inherited from PKIdentityDocumentDescriptor

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PKIdentityDriversLicenseDescriptor.Initializers>);

	addElementsWithIntentToStore(elements: NSArray<PKIdentityElement> | PKIdentityElement[], intentToStore: PKIdentityIntentToStore): void;

	intentToStoreForElement(element: PKIdentityElement): PKIdentityIntentToStore | null;
}

export namespace PKIdentityDriversLicenseDescriptor {
	/** The initializer token objects PKIdentityDriversLicenseDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 16.0
 */
export class PKIdentityElement extends NSObject implements NSCopying {

	static ageThresholdElementWithAge(age: number): PKIdentityElement;

	static readonly addressElement: PKIdentityElement;

	static readonly ageElement: PKIdentityElement;

	static readonly dateOfBirthElement: PKIdentityElement;

	/**
	 * @since 26.4
	 */
	static readonly dhsTemporaryLawfulStatusElement: PKIdentityElement;

	/**
	 * @since 17.2
	 */
	static readonly documentDHSComplianceStatusElement: PKIdentityElement;

	static readonly documentExpirationDateElement: PKIdentityElement;

	static readonly documentIssueDateElement: PKIdentityElement;

	static readonly documentNumberElement: PKIdentityElement;

	static readonly drivingPrivilegesElement: PKIdentityElement;

	/**
	 * @since 26.0
	 */
	static readonly eyeColorElement: PKIdentityElement;

	static readonly familyNameElement: PKIdentityElement;

	static readonly givenNameElement: PKIdentityElement;

	/**
	 * @since 26.0
	 */
	static readonly hairColorElement: PKIdentityElement;

	/**
	 * @since 26.0
	 */
	static readonly heightElement: PKIdentityElement;

	static readonly issuingAuthorityElement: PKIdentityElement;

	/**
	 * @since 27.0
	 */
	static readonly nameElement: PKIdentityElement;

	/**
	 * @since 26.4
	 */
	static readonly nationalityElement: PKIdentityElement;

	/**
	 * @since 26.0
	 */
	static readonly organDonorStatusElement: PKIdentityElement;

	/**
	 * @since 26.4
	 */
	static readonly placeOfBirthElement: PKIdentityElement;

	static readonly portraitElement: PKIdentityElement;

	/**
	 * @since 17.2
	 */
	static readonly sexElement: PKIdentityElement;

	/**
	 * @since 26.4
	 */
	static readonly signatureUsualMarkElement: PKIdentityElement;

	/**
	 * @since 26.0
	 */
	static readonly veteranStatusElement: PKIdentityElement;

	/**
	 * @since 26.0
	 */
	static readonly weightElement: PKIdentityElement;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace PKIdentityElement {
	/** The initializer token objects PKIdentityElement answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 16.0
 */
export const enum PKIdentityError {

	Unknown = 0,

	NotSupported = 1,

	Cancelled = 2,

	NetworkUnavailable = 3,

	NoElementsRequested = 4,

	RequestAlreadyInProgress = 5,

	InvalidNonce = 6,

	InvalidElement = 7,

	RegionNotSupported = 8
}

/**
 * @since 16.0
 */
export var PKIdentityErrorDomain: string;

/**
 * @since 16.0
 */
export class PKIdentityIntentToStore extends NSObject implements NSCopying {

	static mayStoreIntentForDays(days: number): PKIdentityIntentToStore;

	static readonly mayStoreIntent: PKIdentityIntentToStore;

	static readonly willNotStoreIntent: PKIdentityIntentToStore;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace PKIdentityIntentToStore {
	/** The initializer token objects PKIdentityIntentToStore answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 18.0
 */
export class PKIdentityNationalIDCardDescriptor extends NSObject implements PKIdentityDocumentDescriptor {

	regionCode: string | null;

	readonly elements: NSArray<PKIdentityElement>; // inherited from PKIdentityDocumentDescriptor

	/**
	 * @since 27.0
	 */
	issuerIdentifiers: NSArray<NSData>; // inherited from PKIdentityDocumentDescriptor

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PKIdentityNationalIDCardDescriptor.Initializers>);

	addElementsWithIntentToStore(elements: NSArray<PKIdentityElement> | PKIdentityElement[], intentToStore: PKIdentityIntentToStore): void;

	intentToStoreForElement(element: PKIdentityElement): PKIdentityIntentToStore | null;
}

export namespace PKIdentityNationalIDCardDescriptor {
	/** The initializer token objects PKIdentityNationalIDCardDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 26.0
 */
export class PKIdentityPhotoIDDescriptor extends NSObject implements PKIdentityDocumentDescriptor {

	readonly elements: NSArray<PKIdentityElement>; // inherited from PKIdentityDocumentDescriptor

	/**
	 * @since 27.0
	 */
	issuerIdentifiers: NSArray<NSData>; // inherited from PKIdentityDocumentDescriptor

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PKIdentityPhotoIDDescriptor.Initializers>);

	addElementsWithIntentToStore(elements: NSArray<PKIdentityElement> | PKIdentityElement[], intentToStore: PKIdentityIntentToStore): void;

	intentToStoreForElement(element: PKIdentityElement): PKIdentityIntentToStore | null;
}

export namespace PKIdentityPhotoIDDescriptor {
	/** The initializer token objects PKIdentityPhotoIDDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 16.0
 */
export class PKIdentityRequest extends NSObject {

	descriptor: PKIdentityDocumentDescriptor | null;

	merchantIdentifier: string | null;

	nonce: NSData | null;

	/**
	 * @since 26.2
	 */
	usageDescriptionKey: string | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PKIdentityRequest.Initializers>);
}

export namespace PKIdentityRequest {
	/** The initializer token objects PKIdentityRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 17.0
 */
export class PKInstantFundsOutFeeSummaryItem extends PKPaymentSummaryItem {

	static summaryItemWithLabelAmount(label: string, amount: NSDecimalNumber): PKInstantFundsOutFeeSummaryItem; // inherited from PKPaymentSummaryItem

	/**
	 * @since 9.0
	 */
	static summaryItemWithLabelAmountType(label: string, amount: NSDecimalNumber, type: PKPaymentSummaryItemType): PKInstantFundsOutFeeSummaryItem; // inherited from PKPaymentSummaryItem

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PKInstantFundsOutFeeSummaryItem.Initializers>);
}

export namespace PKInstantFundsOutFeeSummaryItem {
	/** The initializer token objects PKInstantFundsOutFeeSummaryItem answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export interface PKIssuerProvisioningExtensionAuthorizationProviding extends NSObjectProtocol {

	completionHandler: (p1: PKIssuerProvisioningExtensionAuthorizationResult) => void | null;
}
export var PKIssuerProvisioningExtensionAuthorizationProviding: {

	prototype: PKIssuerProvisioningExtensionAuthorizationProviding;
};

/**
 * @since 14.0
 */
export const enum PKIssuerProvisioningExtensionAuthorizationResult {

	Canceled = 0,

	Authorized = 1
}

/**
 * @since 14.0
 */
export class PKIssuerProvisioningExtensionHandler extends NSObject {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PKIssuerProvisioningExtensionHandler.Initializers>);

	generateAddPaymentPassRequestForPassEntryWithIdentifierConfigurationCertificateChainNonceNonceSignatureCompletionHandler(identifier: string, configuration: PKAddPaymentPassRequestConfiguration, certificates: NSArray<NSData> | NSData[], nonce: NSData, nonceSignature: NSData, completion: (p1: PKAddPaymentPassRequest | null) => void): void;

	passEntriesWithCompletion(completion: (p1: NSArray<PKIssuerProvisioningExtensionPassEntry>) => void): void;

	remotePassEntriesWithCompletion(completion: (p1: NSArray<PKIssuerProvisioningExtensionPassEntry>) => void): void;

	statusWithCompletion(completion: (p1: PKIssuerProvisioningExtensionStatus) => void): void;
}

export namespace PKIssuerProvisioningExtensionHandler {
	/** The initializer token objects PKIssuerProvisioningExtensionHandler answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export class PKIssuerProvisioningExtensionPassEntry extends NSObject {

	readonly art: any;

	readonly identifier: string;

	readonly title: string;
}

export namespace PKIssuerProvisioningExtensionPassEntry {
	/** The initializer token objects PKIssuerProvisioningExtensionPassEntry answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 14.0
 */
export class PKIssuerProvisioningExtensionPaymentPassEntry extends PKIssuerProvisioningExtensionPassEntry {

	readonly addRequestConfiguration: PKAddPaymentPassRequestConfiguration;

	constructor(o: { identifier: string; title: string; art: any; addRequestConfiguration: PKAddPaymentPassRequestConfiguration; });

	constructor(args: interop.Args<{}, PKIssuerProvisioningExtensionPaymentPassEntry.Initializers>);

	initWithIdentifierTitleArtAddRequestConfiguration(identifier: string, title: string, art: any, configuration: PKAddPaymentPassRequestConfiguration): this;
}

export namespace PKIssuerProvisioningExtensionPaymentPassEntry {
	/** The initializer token objects PKIssuerProvisioningExtensionPaymentPassEntry answers to, for [interop.initializer.args]. */
	type Initializers = { identifier: string; title: string; art: any; addRequestConfiguration: PKAddPaymentPassRequestConfiguration; };
}

/**
 * @since 14.0
 */
export class PKIssuerProvisioningExtensionStatus extends NSObject {

	passEntriesAvailable: boolean;

	remotePassEntriesAvailable: boolean;

	requiresAuthentication: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PKIssuerProvisioningExtensionStatus.Initializers>);
}

export namespace PKIssuerProvisioningExtensionStatus {
	/** The initializer token objects PKIssuerProvisioningExtensionStatus answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 18.0
 */
export class PKJapanIndividualNumberCardMetadata extends PKIdentityDocumentMetadata {

	authenticationPassword: string | null;

	preview: PKAddPassMetadataPreview;

	signingPassword: string | null;

	constructor(o: { provisioningCredentialIdentifier: string; sharingInstanceIdentifier: string; cardConfigurationIdentifier: string; preview: PKAddPassMetadataPreview; });

	constructor(o: { provisioningCredentialIdentifier: string; sharingInstanceIdentifier: string; cardTemplateIdentifier: string; preview: PKAddPassMetadataPreview; });

	constructor(args: interop.Args<{}, PKJapanIndividualNumberCardMetadata.Initializers>);

	initWithProvisioningCredentialIdentifierSharingInstanceIdentifierCardConfigurationIdentifierPreview(credentialIdentifier: string, sharingInstanceIdentifier: string, cardConfigurationIdentifier: string, preview: PKAddPassMetadataPreview): this;

	initWithProvisioningCredentialIdentifierSharingInstanceIdentifierCardTemplateIdentifierPreview(credentialIdentifier: string, sharingInstanceIdentifier: string, templateIdentifier: string, preview: PKAddPassMetadataPreview): this;
}

export namespace PKJapanIndividualNumberCardMetadata {
	/** The initializer token objects PKJapanIndividualNumberCardMetadata answers to, for [interop.initializer.args]. */
	type Initializers = { provisioningCredentialIdentifier: string; sharingInstanceIdentifier: string; cardConfigurationIdentifier: string; preview: PKAddPassMetadataPreview; } | { provisioningCredentialIdentifier: string; sharingInstanceIdentifier: string; cardTemplateIdentifier: string; preview: PKAddPassMetadataPreview; };
}

/**
 * @since 10.1
 */
export class PKLabeledValue extends NSObject {

	readonly label: string;

	readonly value: string;

	constructor(); // inherited from NSObject

	constructor(o: { label: string; value: string; });

	constructor(args: interop.Args<{}, PKLabeledValue.Initializers>);

	initWithLabelValue(label: string, value: string): this;
}

export namespace PKLabeledValue {
	/** The initializer token objects PKLabeledValue answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { label: string; value: string; };
}

/**
 * @since 8.0
 */
export const enum PKMerchantCapability {

	Capability3DS = 1,

	CapabilityEMV = 2,

	CapabilityCredit = 4,

	CapabilityDebit = 8,

	CapabilityInstantFundsOut = 128
}

/**
 * @since 18.0
 */
export var PKMerchantCategoryCodeNone: number;

export class PKObject extends NSObject {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PKObject.Initializers>);
}

export namespace PKObject {
	/** The initializer token objects PKObject answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export class PKPass extends PKObject {

	readonly authenticationToken: string | null;

	/**
	 * @since 9.0
	 */
	readonly deviceName: string;

	readonly icon: UIImage;

	readonly localizedDescription: string;

	readonly localizedName: string;

	readonly organizationName: string;

	/**
	 * @since 8.0
	 */
	readonly passType: PKPassType;

	readonly passTypeIdentifier: string;

	readonly passURL: NSURL | null;

	/**
	 * @since 8.0
	 * @deprecated 100000
	 */
	readonly paymentPass: PKPaymentPass | null;

	/**
	 * @since 6.0
	 * @deprecated 18.0
	 */
	readonly relevantDate: Date | null;

	/**
	 * @since 18.0
	 */
	readonly relevantDates: NSArray<PKPassRelevantDate>;

	/**
	 * @since 9.0
	 */
	readonly remotePass: boolean;

	/**
	 * @since 13.4
	 */
	readonly secureElementPass: PKSecureElementPass | null;

	readonly serialNumber: string;

	/**
	 * @since 7.0
	 */
	readonly userInfo: NSDictionary<any, any> | null;

	readonly webServiceURL: NSURL | null;

	constructor(); // inherited from NSObject

	constructor(o: { data: NSData; });

	constructor(args: interop.Args<{}, PKPass.Initializers>);

	initWithDataError(data: NSData, error?: interop.Reference<NSError>): this;

	localizedValueForFieldKey(key: string): any | null;
}

export namespace PKPass {
	/** The initializer token objects PKPass answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { data: NSData; };
}

/**
 * @since 6.0
 */
export const enum PKPassKitErrorCode {

	UnknownError = -1,

	InvalidDataError = 1,

	UnsupportedVersionError = 2,

	InvalidSignature = 3,

	NotEntitledError = 4
}

/**
 * @since 6.0
 */
export var PKPassKitErrorDomain: string;

/**
 * @since 6.0
 */
export class PKPassLibrary extends NSObject {

	/**
	 * @since 9.0
	 */
	static endAutomaticPassPresentationSuppressionWithRequestToken(requestToken: number): void;

	/**
	 * @since 6.0
	 */
	static isPassLibraryAvailable(): boolean;

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static isPaymentPassActivationAvailable(): boolean;

	/**
	 * @since 9.0
	 */
	static isSuppressingAutomaticPassPresentation(): boolean;

	/**
	 * @since 9.0
	 */
	static requestAutomaticPassPresentationSuppressionWithResponseHandler(responseHandler: (p1: PKAutomaticPassPresentationSuppressionResult) => void): number;

	/**
	 * @since 13.4
	 */
	readonly remoteSecureElementPasses: NSArray<PKSecureElementPass>;

	/**
	 * @since 13.4
	 */
	readonly secureElementPassActivationAvailable: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PKPassLibrary.Initializers>);

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	activatePaymentPassWithActivationCodeCompletion(paymentPass: PKPaymentPass, activationCode: string, completion: (p1: boolean, p2: NSError) => void | null): void;

	/**
	 * @since 8.0
	 * @deprecated 100000
	 */
	activatePaymentPassWithActivationDataCompletion(paymentPass: PKPaymentPass, activationData: NSData, completion: (p1: boolean, p2: NSError) => void | null): void;

	/**
	 * @since 13.4
	 */
	activateSecureElementPassWithActivationDataCompletion(secureElementPass: PKSecureElementPass, activationData: NSData, completion: (p1: boolean, p2: NSError | null) => void | null): void;

	/**
	 * @since 27.0
	 */
	addPassesFromArchiveAtFileURLCompletionHandler(passesArchiveFileURL: NSURL, completionHandler: (p1: PKPassLibraryAddPassesStatus) => void): void;

	/**
	 * @since 27.0
	 */
	addPassesFromArchiveWithDataCompletionHandler(passesArchiveData: NSData, completionHandler: (p1: PKPassLibraryAddPassesStatus) => void): void;

	/**
	 * @since 7.0
	 */
	addPassesWithCompletionHandler(passes: NSArray<PKPass> | PKPass[], completion: (p1: PKPassLibraryAddPassesStatus) => void | null): void;

	/**
	 * @since 27.0
	 */
	addPassesWithDataCompletionHandler(passesData: NSArray<NSData> | NSData[], completionHandler: (p1: PKPassLibraryAddPassesStatus) => void): void;

	/**
	 * @since 26.0
	 */
	authorizationStatusForCapability(capability: PKPassLibraryCapability): PKPassLibraryAuthorizationStatus;

	/**
	 * @since 10.1
	 */
	canAddFelicaPass(): boolean;

	/**
	 * @since 9.0
	 * @deprecated 100000
	 */
	canAddPaymentPassWithPrimaryAccountIdentifier(primaryAccountIdentifier: string): boolean;

	/**
	 * @since 13.4
	 */
	canAddSecureElementPassWithPrimaryAccountIdentifier(primaryAccountIdentifier: string): boolean;

	containsPass(pass: PKPass): boolean;

	/**
	 * @since 16.0
	 */
	encryptedServiceProviderDataForSecureElementPassCompletion(secureElementPass: PKSecureElementPass, completion: (p1: NSDictionary<any, any> | null, p2: NSError | null) => void): void;

	/**
	 * @since 9.0
	 * @deprecated 100000
	 */
	isPaymentPassActivationAvailable(): boolean;

	/**
	 * @since 8.3
	 */
	openPaymentSetup(): void;

	/**
	 * @since 26.4
	 */
	openPaymentSetupWithMerchantIdentifier(merchantIdentifier: string): void;

	passWithPassTypeIdentifierSerialNumber(identifier: string, serialNumber: string): PKPass | null;

	passes(): NSArray<PKPass>;

	/**
	 * @since 8.0
	 */
	passesOfType(passType: PKPassType): NSArray<PKPass>;

	passesWithReaderIdentifier(readerIdentifier: string): NSSet<PKSecureElementPass>;

	/**
	 * @since 10.0
	 * @deprecated 100000
	 */
	presentPaymentPass(pass: PKPaymentPass): void;

	/**
	 * @since 13.4
	 */
	presentSecureElementPass(pass: PKSecureElementPass): void;

	/**
	 * @since 9.0
	 * @deprecated 100000
	 */
	remotePaymentPasses(): NSArray<PKPaymentPass>;

	removePass(pass: PKPass): void;

	replacePassWithPass(pass: PKPass): boolean;

	/**
	 * @since 26.0
	 */
	requestAuthorizationForCapabilityCompletion(capability: PKPassLibraryCapability, completion: (p1: PKPassLibraryAuthorizationStatus) => void): void;

	/**
	 * @since 15.0
	 */
	serviceProviderDataForSecureElementPassCompletion(secureElementPass: PKSecureElementPass, completion: (p1: NSData | null, p2: NSError | null) => void): void;

	/**
	 * @since 13.4
	 * @deprecated 26.0
	 */
	signDataWithSecureElementPassCompletion(signData: NSData, secureElementPass: PKSecureElementPass, completion: (p1: NSData | null, p2: NSData | null, p3: NSError | null) => void): void;
}

export namespace PKPassLibrary {
	/** The initializer token objects PKPassLibrary answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 7.0
 */
export const enum PKPassLibraryAddPassesStatus {

	DidAddPasses = 0,

	ShouldReviewPasses = 1,

	DidCancelAddPasses = 2
}

/**
 * @since 6.0
 */
export var PKPassLibraryAddedPassesUserInfoKey: string;

/**
 * @since 26.0
 */
export const enum PKPassLibraryAuthorizationStatus {

	NotDetermined = -1,

	Denied = 0,

	Authorized = 1,

	Restricted = 2
}

/**
 * @since 26.0
 */
export const enum PKPassLibraryCapability {

	BackgroundAddPasses = 0
}

/**
 * @since 6.0
 */
export var PKPassLibraryDidChangeNotification: string;

/**
 * @since 6.0
 */
export var PKPassLibraryPassTypeIdentifierUserInfoKey: string;

/**
 * @since 15.0
 */
export var PKPassLibraryRecoveredPassesUserInfoKey: string;

/**
 * @since 9.0
 */
export var PKPassLibraryRemotePaymentPassesDidChangeNotification: string;

/**
 * @since 6.0
 */
export var PKPassLibraryRemovedPassInfosUserInfoKey: string;

/**
 * @since 6.0
 */
export var PKPassLibraryReplacementPassesUserInfoKey: string;

/**
 * @since 6.0
 */
export var PKPassLibrarySerialNumberUserInfoKey: string;

export class PKPassRelevantDate extends NSObject {

	readonly date: Date | null;

	readonly interval: NSDateInterval | null;
}

export namespace PKPassRelevantDate {
	/** The initializer token objects PKPassRelevantDate answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 8.0
 */
export const enum PKPassType {

	Barcode = 0,

	SecureElement = 1,

	Payment = 1,

	Any = -1
}

/**
 * @since 17.0
 */
export const enum PKPayLaterAction {

	LearnMore = 0,

	Calculator = 1
}

/**
 * @since 17.0
 */
export const enum PKPayLaterDisplayStyle {

	Standard = 0,

	Badge = 1,

	Checkout = 2,

	Price = 3
}

/**
 * @since 17.0
 */
export function PKPayLaterValidateAmount(amount: NSDecimalNumber, currencyCode: string, completion: (p1: boolean) => void): void;

/**
 * @since 17.0
 */
export class PKPayLaterView extends UIView {

	static appearance(): PKPayLaterView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	static appearanceForTraitCollection(trait: UITraitCollection): PKPayLaterView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static appearanceForTraitCollectionWhenContainedIn(trait: UITraitCollection, ContainerClass: typeof NSObject | null): PKPayLaterView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceForTraitCollectionWhenContainedInInstancesOfClasses(trait: UITraitCollection, containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): PKPayLaterView; // inherited from UIAppearance

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static appearanceWhenContainedIn(ContainerClass: typeof NSObject | null): PKPayLaterView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceWhenContainedInInstancesOfClasses(containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): PKPayLaterView; // inherited from UIAppearance

	action: PKPayLaterAction;

	amount: NSDecimalNumber;

	currencyCode: string;

	delegate: PKPayLaterViewDelegate;

	displayStyle: PKPayLaterDisplayStyle;

	constructor(o: { amount: NSDecimalNumber; currencyCode: string; });

	constructor(args: interop.Args<{}, PKPayLaterView.Initializers>);

	initWithAmountCurrencyCode(amount: NSDecimalNumber, currencyCode: string): this;
}

export namespace PKPayLaterView {
	/** The initializer token objects PKPayLaterView answers to, for [interop.initializer.args]. */
	type Initializers = { amount: NSDecimalNumber; currencyCode: string; };
}

/**
 * @since 17.0
 */
export interface PKPayLaterViewDelegate extends NSObjectProtocol {

	payLaterViewDidUpdateHeight(view: PKPayLaterView): void;
}
export var PKPayLaterViewDelegate: {

	prototype: PKPayLaterViewDelegate;
};

/**
 * @since 8.0
 */
export class PKPayment extends NSObject {

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	readonly billingAddress: any | null;

	/**
	 * @since 9.0
	 */
	readonly billingContact: PKContact | null;

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	readonly shippingAddress: any | null;

	/**
	 * @since 9.0
	 */
	readonly shippingContact: PKContact | null;

	readonly shippingMethod: PKShippingMethod | null;

	readonly token: PKPaymentToken;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PKPayment.Initializers>);
}

export namespace PKPayment {
	/** The initializer token objects PKPayment answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 */
export class PKPaymentAuthorizationController extends NSObject {

	static canMakePayments(): boolean;

	static canMakePaymentsUsingNetworks(supportedNetworks: NSArray<string> | string[]): boolean;

	static canMakePaymentsUsingNetworksCapabilities(supportedNetworks: NSArray<string> | string[], capabilties: PKMerchantCapability): boolean;

	/**
	 * @since 17.0
	 */
	static supportsDisbursements(): boolean;

	/**
	 * @since 17.0
	 */
	static supportsDisbursementsUsingNetworks(supportedNetworks: NSArray<string> | string[]): boolean;

	/**
	 * @since 17.0
	 */
	static supportsDisbursementsUsingNetworksCapabilities(supportedNetworks: NSArray<string> | string[], capabilties: PKMerchantCapability): boolean;

	delegate: PKPaymentAuthorizationControllerDelegate | null;

	constructor(); // inherited from NSObject

	/**
	 * @since 17.0
	 */
	constructor(o: { disbursementRequest: PKDisbursementRequest; });

	constructor(o: { paymentRequest: PKPaymentRequest; });

	constructor(args: interop.Args<{}, PKPaymentAuthorizationController.Initializers>);

	dismissWithCompletion(completion: () => void | null): void;

	/**
	 * @since 17.0
	 */
	initWithDisbursementRequest(request: PKDisbursementRequest): this;

	initWithPaymentRequest(request: PKPaymentRequest): this;

	presentWithCompletion(completion: (p1: boolean) => void | null): void;
}

export namespace PKPaymentAuthorizationController {
	/** The initializer token objects PKPaymentAuthorizationController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { disbursementRequest: PKDisbursementRequest; } | { paymentRequest: PKPaymentRequest; };
}

export interface PKPaymentAuthorizationControllerDelegate extends NSObjectProtocol {

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	paymentAuthorizationControllerDidAuthorizePaymentCompletion?(controller: PKPaymentAuthorizationController, payment: PKPayment, completion: (p1: PKPaymentAuthorizationStatus) => void): void;

	/**
	 * @since 11.0
	 */
	paymentAuthorizationControllerDidAuthorizePaymentHandler?(controller: PKPaymentAuthorizationController, payment: PKPayment, completion: (p1: PKPaymentAuthorizationResult) => void): void;

	/**
	 * @since 15.0
	 */
	paymentAuthorizationControllerDidChangeCouponCodeHandler?(controller: PKPaymentAuthorizationController, couponCode: string, completion: (p1: PKPaymentRequestCouponCodeUpdate) => void): void;

	paymentAuthorizationControllerDidFinish(controller: PKPaymentAuthorizationController): void;

	/**
	 * @since 14.0
	 */
	paymentAuthorizationControllerDidRequestMerchantSessionUpdate?(controller: PKPaymentAuthorizationController, handler: (p1: PKPaymentRequestMerchantSessionUpdate) => void): void;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	paymentAuthorizationControllerDidSelectPaymentMethodCompletion?(controller: PKPaymentAuthorizationController, paymentMethod: PKPaymentMethod, completion: (p1: NSArray<PKPaymentSummaryItem>) => void): void;

	/**
	 * @since 11.0
	 */
	paymentAuthorizationControllerDidSelectPaymentMethodHandler?(controller: PKPaymentAuthorizationController, paymentMethod: PKPaymentMethod, completion: (p1: PKPaymentRequestPaymentMethodUpdate) => void): void;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	paymentAuthorizationControllerDidSelectShippingContactCompletion?(controller: PKPaymentAuthorizationController, contact: PKContact, completion: (p1: PKPaymentAuthorizationStatus, p2: NSArray<PKShippingMethod>, p3: NSArray<PKPaymentSummaryItem>) => void): void;

	/**
	 * @since 11.0
	 */
	paymentAuthorizationControllerDidSelectShippingContactHandler?(controller: PKPaymentAuthorizationController, contact: PKContact, completion: (p1: PKPaymentRequestShippingContactUpdate) => void): void;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	paymentAuthorizationControllerDidSelectShippingMethodCompletion?(controller: PKPaymentAuthorizationController, shippingMethod: PKShippingMethod, completion: (p1: PKPaymentAuthorizationStatus, p2: NSArray<PKPaymentSummaryItem>) => void): void;

	/**
	 * @since 11.0
	 */
	paymentAuthorizationControllerDidSelectShippingMethodHandler?(controller: PKPaymentAuthorizationController, shippingMethod: PKShippingMethod, completion: (p1: PKPaymentRequestShippingMethodUpdate) => void): void;

	paymentAuthorizationControllerWillAuthorizePayment?(controller: PKPaymentAuthorizationController): void;

	/**
	 * @since 14.0
	 */
	presentationWindowForPaymentAuthorizationController?(controller: PKPaymentAuthorizationController): UIWindow | null;
}
export var PKPaymentAuthorizationControllerDelegate: {

	prototype: PKPaymentAuthorizationControllerDelegate;
};

/**
 * @since 11.0
 */
export class PKPaymentAuthorizationResult extends NSObject {

	errors: NSArray<NSError>;

	/**
	 * @since 16.0
	 */
	orderDetails: PKPaymentOrderDetails | null;

	status: PKPaymentAuthorizationStatus;

	constructor(); // inherited from NSObject

	constructor(o: { status: PKPaymentAuthorizationStatus; errors: NSArray<NSError> | NSError[] | null; });

	constructor(args: interop.Args<{}, PKPaymentAuthorizationResult.Initializers>);

	initWithStatusErrors(status: PKPaymentAuthorizationStatus, errors: NSArray<NSError> | NSError[] | null): this;
}

export namespace PKPaymentAuthorizationResult {
	/** The initializer token objects PKPaymentAuthorizationResult answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { status: PKPaymentAuthorizationStatus; errors: NSArray<NSError> | NSError[] | null; };
}

/**
 * @since 8.0
 */
export const enum PKPaymentAuthorizationStatus {

	Success = 0,

	Failure = 1,

	InvalidBillingPostalAddress = 2,

	InvalidShippingPostalAddress = 3,

	InvalidShippingContact = 4,

	PINRequired = 5,

	PINIncorrect = 6,

	PINLockout = 7
}

/**
 * @since 8.0
 */
export class PKPaymentAuthorizationViewController extends UIViewController {

	static canMakePayments(): boolean;

	static canMakePaymentsUsingNetworks(supportedNetworks: NSArray<string> | string[]): boolean;

	/**
	 * @since 9.0
	 */
	static canMakePaymentsUsingNetworksCapabilities(supportedNetworks: NSArray<string> | string[], capabilties: PKMerchantCapability): boolean;

	/**
	 * @since 17.0
	 */
	static supportsDisbursements(): boolean;

	/**
	 * @since 17.0
	 */
	static supportsDisbursementsUsingNetworks(supportedNetworks: NSArray<string> | string[]): boolean;

	/**
	 * @since 17.0
	 */
	static supportsDisbursementsUsingNetworksCapabilities(supportedNetworks: NSArray<string> | string[], capabilities: PKMerchantCapability): boolean;

	delegate: PKPaymentAuthorizationViewControllerDelegate | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 17.0
	 */
	constructor(o: { disbursementRequest: PKDisbursementRequest; });

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(o: { paymentRequest: PKPaymentRequest; });

	constructor(args: interop.Args<{}, PKPaymentAuthorizationViewController.Initializers>);

	/**
	 * @since 17.0
	 */
	initWithDisbursementRequest(request: PKDisbursementRequest): this;

	initWithPaymentRequest(request: PKPaymentRequest): this;
}

export namespace PKPaymentAuthorizationViewController {
	/** The initializer token objects PKPaymentAuthorizationViewController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { disbursementRequest: PKDisbursementRequest; } | { nibName: string | null; bundle: NSBundle | null; } | { paymentRequest: PKPaymentRequest; };
}

export interface PKPaymentAuthorizationViewControllerDelegate extends NSObjectProtocol {

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	paymentAuthorizationViewControllerDidAuthorizePaymentCompletion?(controller: PKPaymentAuthorizationViewController, payment: PKPayment, completion: (p1: PKPaymentAuthorizationStatus) => void): void;

	/**
	 * @since 11.0
	 */
	paymentAuthorizationViewControllerDidAuthorizePaymentHandler?(controller: PKPaymentAuthorizationViewController, payment: PKPayment, completion: (p1: PKPaymentAuthorizationResult) => void): void;

	/**
	 * @since 15.0
	 */
	paymentAuthorizationViewControllerDidChangeCouponCodeHandler?(controller: PKPaymentAuthorizationViewController, couponCode: string, completion: (p1: PKPaymentRequestCouponCodeUpdate) => void): void;

	paymentAuthorizationViewControllerDidFinish(controller: PKPaymentAuthorizationViewController): void;

	/**
	 * @since 14.0
	 */
	paymentAuthorizationViewControllerDidRequestMerchantSessionUpdate?(controller: PKPaymentAuthorizationViewController, handler: (p1: PKPaymentRequestMerchantSessionUpdate) => void): void;

	/**
	 * @since 9.0
	 * @deprecated 11.0
	 */
	paymentAuthorizationViewControllerDidSelectPaymentMethodCompletion?(controller: PKPaymentAuthorizationViewController, paymentMethod: PKPaymentMethod, completion: (p1: NSArray<PKPaymentSummaryItem>) => void): void;

	/**
	 * @since 11.0
	 */
	paymentAuthorizationViewControllerDidSelectPaymentMethodHandler?(controller: PKPaymentAuthorizationViewController, paymentMethod: PKPaymentMethod, completion: (p1: PKPaymentRequestPaymentMethodUpdate) => void): void;

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	paymentAuthorizationViewControllerDidSelectShippingAddressCompletion?(controller: PKPaymentAuthorizationViewController, address: any, completion: (p1: PKPaymentAuthorizationStatus, p2: NSArray<PKShippingMethod>, p3: NSArray<PKPaymentSummaryItem>) => void): void;

	/**
	 * @since 9.0
	 * @deprecated 11.0
	 */
	paymentAuthorizationViewControllerDidSelectShippingContactCompletion?(controller: PKPaymentAuthorizationViewController, contact: PKContact, completion: (p1: PKPaymentAuthorizationStatus, p2: NSArray<PKShippingMethod>, p3: NSArray<PKPaymentSummaryItem>) => void): void;

	/**
	 * @since 11.0
	 */
	paymentAuthorizationViewControllerDidSelectShippingContactHandler?(controller: PKPaymentAuthorizationViewController, contact: PKContact, completion: (p1: PKPaymentRequestShippingContactUpdate) => void): void;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	paymentAuthorizationViewControllerDidSelectShippingMethodCompletion?(controller: PKPaymentAuthorizationViewController, shippingMethod: PKShippingMethod, completion: (p1: PKPaymentAuthorizationStatus, p2: NSArray<PKPaymentSummaryItem>) => void): void;

	/**
	 * @since 11.0
	 */
	paymentAuthorizationViewControllerDidSelectShippingMethodHandler?(controller: PKPaymentAuthorizationViewController, shippingMethod: PKShippingMethod, completion: (p1: PKPaymentRequestShippingMethodUpdate) => void): void;

	/**
	 * @since 8.3
	 */
	paymentAuthorizationViewControllerWillAuthorizePayment?(controller: PKPaymentAuthorizationViewController): void;
}
export var PKPaymentAuthorizationViewControllerDelegate: {

	prototype: PKPaymentAuthorizationViewControllerDelegate;
};

/**
 * @since 8.3
 */
export class PKPaymentButton extends UIButton {

	static appearance(): PKPaymentButton; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	static appearanceForTraitCollection(trait: UITraitCollection): PKPaymentButton; // inherited from UIAppearance

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static appearanceForTraitCollectionWhenContainedIn(trait: UITraitCollection, ContainerClass: typeof NSObject | null): PKPaymentButton; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceForTraitCollectionWhenContainedInInstancesOfClasses(trait: UITraitCollection, containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): PKPaymentButton; // inherited from UIAppearance

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static appearanceWhenContainedIn(ContainerClass: typeof NSObject | null): PKPaymentButton; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceWhenContainedInInstancesOfClasses(containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): PKPaymentButton; // inherited from UIAppearance

	/**
	 * @since 15.0
	 */
	static buttonWithConfigurationPrimaryAction(configuration: UIButtonConfiguration, primaryAction: UIAction | null): PKPaymentButton; // inherited from UIButton

	static buttonWithType(buttonType: UIButtonType): PKPaymentButton; // inherited from UIButton

	/**
	 * @since 14.0
	 */
	static buttonWithTypePrimaryAction(buttonType: UIButtonType, primaryAction: UIAction | null): PKPaymentButton; // inherited from UIButton

	static buttonWithTypeStyle(buttonType: PKPaymentButtonType, buttonStyle: PKPaymentButtonStyle): PKPaymentButton;

	/**
	 * @since 26.0
	 */
	static buttonWithTypeStyleDisableCardArt(buttonType: PKPaymentButtonType, buttonStyle: PKPaymentButtonStyle, disableCardArt: boolean): PKPaymentButton;

	/**
	 * @since 13.0
	 */
	static systemButtonWithImageTargetAction(image: UIImage, target: any | null, action: string | null): PKPaymentButton; // inherited from UIButton

	/**
	 * @since 14.0
	 */
	static systemButtonWithPrimaryAction(primaryAction: UIAction | null): PKPaymentButton; // inherited from UIButton

	/**
	 * @since 12.0
	 */
	cornerRadius: number;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { frame: CGRect; }); // inherited from UIView

	/**
	 * @since 14.0
	 */
	constructor(o: { frame: CGRect; primaryAction: UIAction | null; }); // inherited from UIControl

	/**
	 * @since 9.0
	 */
	constructor(o: { paymentButtonType: PKPaymentButtonType; paymentButtonStyle: PKPaymentButtonStyle; });

	/**
	 * @since 26.0
	 */
	constructor(o: { paymentButtonType: PKPaymentButtonType; paymentButtonStyle: PKPaymentButtonStyle; disableCardArt: boolean; });

	constructor(args: interop.Args<{}, PKPaymentButton.Initializers>);

	/**
	 * @since 9.0
	 */
	initWithPaymentButtonTypePaymentButtonStyle(type: PKPaymentButtonType, style: PKPaymentButtonStyle): this;

	/**
	 * @since 26.0
	 */
	initWithPaymentButtonTypePaymentButtonStyleDisableCardArt(type: PKPaymentButtonType, style: PKPaymentButtonStyle, disableCardArt: boolean): this;
}

export namespace PKPaymentButton {
	/** The initializer token objects PKPaymentButton answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { frame: CGRect; } | { frame: CGRect; primaryAction: UIAction | null; } | { paymentButtonType: PKPaymentButtonType; paymentButtonStyle: PKPaymentButtonStyle; } | { paymentButtonType: PKPaymentButtonType; paymentButtonStyle: PKPaymentButtonStyle; disableCardArt: boolean; };
}

/**
 * @since 8.3
 */
export const enum PKPaymentButtonStyle {

	White = 0,

	WhiteOutline = 1,

	Black = 2,

	Automatic = 3
}

/**
 * @since 8.3
 */
export const enum PKPaymentButtonType {

	Plain = 0,

	Buy = 1,

	SetUp = 2,

	InStore = 3,

	Donate = 4,

	Checkout = 5,

	Book = 6,

	Subscribe = 7,

	Reload = 8,

	AddMoney = 9,

	TopUp = 10,

	Order = 11,

	Rent = 12,

	Support = 13,

	Contribute = 14,

	Tip = 15,

	Continue = 16
}

/**
 * @since 11.0
 */
export const enum PKPaymentErrorCode {

	UnknownError = -1,

	ShippingContactInvalidError = 1,

	BillingContactInvalidError = 2,

	ShippingAddressUnserviceableError = 3,

	CouponCodeInvalidError = 4,

	CouponCodeExpiredError = 5
}

/**
 * @since 11.0
 */
export var PKPaymentErrorContactFieldUserInfoKey: string;

/**
 * @since 11.0
 */
export var PKPaymentErrorDomain: string;

/**
 * @since 11.0
 */
export var PKPaymentErrorPostalAddressUserInfoKey: string;

/**
 * @since 14.0
 */
export class PKPaymentInformationEventExtension extends NSObject {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PKPaymentInformationEventExtension.Initializers>);
}

export namespace PKPaymentInformationEventExtension {
	/** The initializer token objects PKPaymentInformationEventExtension answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export interface PKPaymentInformationRequestHandling {

	handleConfigurationRequestCompletion(configurationRequest: PKBarcodeEventConfigurationRequest, completion: () => void): void;

	handleInformationRequestCompletion(infoRequest: PKBarcodeEventMetadataRequest, completion: (p1: PKBarcodeEventMetadataResponse) => void): void;

	handleSignatureRequestCompletion(signatureRequest: PKBarcodeEventSignatureRequest, completion: (p1: PKBarcodeEventSignatureResponse) => void): void;
}
export var PKPaymentInformationRequestHandling: {

	prototype: PKPaymentInformationRequestHandling;
};

/**
 * @since 14.0
 */
export class PKPaymentMerchantSession extends NSObject {

	constructor(); // inherited from NSObject

	constructor(o: { dictionary: NSDictionary<any, any>; });

	constructor(args: interop.Args<{}, PKPaymentMerchantSession.Initializers>);

	initWithDictionary(dictionary: NSDictionary<any, any>): this;
}

export namespace PKPaymentMerchantSession {
	/** The initializer token objects PKPaymentMerchantSession answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { dictionary: NSDictionary<any, any>; };
}

/**
 * @since 9.0
 */
export class PKPaymentMethod extends NSObject {

	/**
	 * @since 13.0
	 */
	readonly billingAddress: CNContact | null;

	readonly displayName: string | null;

	readonly network: string | null;

	/**
	 * @since 8.0
	 * @deprecated 100000
	 */
	readonly paymentPass: PKPaymentPass | null;

	/**
	 * @since 13.4
	 */
	readonly secureElementPass: PKSecureElementPass | null;

	readonly type: PKPaymentMethodType;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PKPaymentMethod.Initializers>);
}

export namespace PKPaymentMethod {
	/** The initializer token objects PKPaymentMethod answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export const enum PKPaymentMethodType {

	Unknown = 0,

	Debit = 1,

	Credit = 2,

	Prepaid = 3,

	Store = 4,

	EMoney = 5
}

/**
 * @since 8.0
 */
export var PKPaymentNetworkAmex: string;

/**
 * @since 16.0
 * @deprecated 17.0
 */
export var PKPaymentNetworkBancomat: string;

/**
 * @since 16.0
 */
export var PKPaymentNetworkBancontact: string;

/**
 * @since 17.5
 */
export var PKPaymentNetworkBankAxept: string;

/**
 * @since 14.0
 */
export var PKPaymentNetworkBarcode: string;

/**
 * @since 10.3
 * @deprecated 11.0
 */
export var PKPaymentNetworkCarteBancaire: string;

/**
 * @since 11.0
 * @deprecated 11.2
 */
export var PKPaymentNetworkCarteBancaires: string;

/**
 * @since 11.2
 */
export var PKPaymentNetworkCartesBancaires: string;

/**
 * @since 9.2
 */
export var PKPaymentNetworkChinaUnionPay: string;

/**
 * @since 26.2
 */
export var PKPaymentNetworkConecs: string;

/**
 * @since 15.1
 */
export var PKPaymentNetworkDankort: string;

/**
 * @since 9.0
 */
export var PKPaymentNetworkDiscover: string;

/**
 * @since 12.0
 */
export var PKPaymentNetworkEftpos: string;

/**
 * @since 26.4
 */
export var PKPaymentNetworkElCorteIngles: string;

/**
 * @since 27.0
 */
export var PKPaymentNetworkElcard: string;

/**
 * @since 12.0
 */
export var PKPaymentNetworkElectron: string;

/**
 * @since 12.1.1
 */
export var PKPaymentNetworkElo: string;

/**
 * @since 14.0
 */
export var PKPaymentNetworkGirocard: string;

/**
 * @since 18.4
 */
export var PKPaymentNetworkHimyan: string;

/**
 * @since 27.0
 */
export var PKPaymentNetworkHumo: string;

/**
 * @since 10.3
 */
export var PKPaymentNetworkIDCredit: string;

/**
 * @since 9.2
 */
export var PKPaymentNetworkInterac: string;

/**
 * @since 10.1
 */
export var PKPaymentNetworkJCB: string;

/**
 * @since 18.4
 */
export var PKPaymentNetworkJaywan: string;

/**
 * @since 27.0
 */
export var PKPaymentNetworkMaal: string;

/**
 * @since 12.1.1
 */
export var PKPaymentNetworkMada: string;

/**
 * @since 12.0
 */
export var PKPaymentNetworkMaestro: string;

/**
 * @since 8.0
 */
export var PKPaymentNetworkMasterCard: string;

/**
 * @since 17.4
 */
export var PKPaymentNetworkMeeza: string;

/**
 * @since 14.5
 */
export var PKPaymentNetworkMir: string;

/**
 * @since 26.0
 */
export var PKPaymentNetworkMyDebit: string;

/**
 * @since 17.5
 */
export var PKPaymentNetworkNAPAS: string;

/**
 * @since 15.0
 */
export var PKPaymentNetworkNanaco: string;

/**
 * @since 17.0
 */
export var PKPaymentNetworkPagoBancomat: string;

/**
 * @since 27.0
 */
export var PKPaymentNetworkPayPak: string;

/**
 * @since 16.4
 */
export var PKPaymentNetworkPostFinance: string;

/**
 * @since 9.0
 */
export var PKPaymentNetworkPrivateLabel: string;

/**
 * @since 10.3
 */
export var PKPaymentNetworkQuicPay: string;

/**
 * @since 27.0
 */
export var PKPaymentNetworkRuPay: string;

/**
 * @since 10.1
 */
export var PKPaymentNetworkSuica: string;

/**
 * @since 17.0
 */
export var PKPaymentNetworkTmoney: string;

/**
 * @since 27.0
 */
export var PKPaymentNetworkUzCard: string;

/**
 * @since 12.0
 */
export var PKPaymentNetworkVPay: string;

/**
 * @since 27.0
 */
export var PKPaymentNetworkVerve: string;

/**
 * @since 8.0
 */
export var PKPaymentNetworkVisa: string;

/**
 * @since 15.0
 */
export var PKPaymentNetworkWaon: string;

/**
 * @since 16.0
 */
export class PKPaymentOrderDetails extends NSObject {

	authenticationToken: string;

	orderIdentifier: string;

	orderTypeIdentifier: string;

	webServiceURL: NSURL;

	constructor(o: { orderTypeIdentifier: string; orderIdentifier: string; webServiceURL: NSURL; authenticationToken: string; });

	constructor(args: interop.Args<{}, PKPaymentOrderDetails.Initializers>);

	initWithOrderTypeIdentifierOrderIdentifierWebServiceURLAuthenticationToken(orderTypeIdentifier: string, orderIdentifier: string, webServiceURL: NSURL, authenticationToken: string): this;
}

export namespace PKPaymentOrderDetails {
	/** The initializer token objects PKPaymentOrderDetails answers to, for [interop.initializer.args]. */
	type Initializers = { orderTypeIdentifier: string; orderIdentifier: string; webServiceURL: NSURL; authenticationToken: string; };
}

/**
 * @since 8.0
 */
export class PKPaymentPass extends PKSecureElementPass {

	/**
	 * @since 8.0
	 * @deprecated 100000
	 */
	readonly activationState: PKPaymentPassActivationState;

	constructor(); // inherited from NSObject

	constructor(o: { data: NSData; }); // inherited from PKPass

	constructor(args: interop.Args<{}, PKPaymentPass.Initializers>);
}

export namespace PKPaymentPass {
	/** The initializer token objects PKPaymentPass answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { data: NSData; };
}

/**
 * @since 8.0
 * @deprecated 100000
 */
export const enum PKPaymentPassActivationState {

	Activated = 0,

	RequiresActivation = 1,

	Activating = 2,

	Suspended = 3,

	Deactivated = 4
}

/**
 * @since 8.0
 */
export class PKPaymentRequest extends NSObject {

	/**
	 * @since 10.0
	 */
	static availableNetworks(): NSArray<string>;

	/**
	 * @since 11.0
	 */
	static paymentBillingAddressInvalidErrorWithKeyLocalizedDescription(postalAddressKey: string, localizedDescription: string | null): NSError;

	/**
	 * @since 11.0
	 */
	static paymentContactInvalidErrorWithContactFieldLocalizedDescription(field: string, localizedDescription: string | null): NSError;

	/**
	 * @since 15.0
	 */
	static paymentCouponCodeExpiredErrorWithLocalizedDescription(localizedDescription: string | null): NSError;

	/**
	 * @since 15.0
	 */
	static paymentCouponCodeInvalidErrorWithLocalizedDescription(localizedDescription: string | null): NSError;

	/**
	 * @since 11.0
	 */
	static paymentShippingAddressInvalidErrorWithKeyLocalizedDescription(postalAddressKey: string, localizedDescription: string | null): NSError;

	/**
	 * @since 11.0
	 */
	static paymentShippingAddressUnserviceableErrorWithLocalizedDescription(localizedDescription: string | null): NSError;

	/**
	 * @since 17.0
	 */
	applePayLaterAvailability: PKApplePayLaterAvailability;

	applicationData: NSData | null;

	/**
	 * @since 26.0
	 */
	attributionIdentifier: string | null;

	/**
	 * @since 16.0
	 */
	automaticReloadPaymentRequest: PKAutomaticReloadPaymentRequest | null;

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	billingAddress: any | null;

	/**
	 * @since 9.0
	 */
	billingContact: PKContact | null;

	countryCode: string;

	/**
	 * @since 15.0
	 */
	couponCode: string | null;

	currencyCode: string;

	/**
	 * @since 16.4
	 */
	deferredPaymentRequest: PKDeferredPaymentRequest | null;

	/**
	 * @since 26.4
	 */
	isDelegatedRequest: boolean;

	merchantCapabilities: PKMerchantCapability;

	/**
	 * @since 18.0
	 */
	merchantCategoryCode: number;

	merchantIdentifier: string;

	/**
	 * @since 16.0
	 */
	multiTokenContexts: NSArray<PKPaymentTokenContext>;

	paymentSummaryItems: NSArray<PKPaymentSummaryItem>;

	/**
	 * @since 16.0
	 */
	recurringPaymentRequest: PKRecurringPaymentRequest | null;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	requiredBillingAddressFields: PKAddressField;

	/**
	 * @since 11.0
	 */
	requiredBillingContactFields: NSSet<string>;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	requiredShippingAddressFields: PKAddressField;

	/**
	 * @since 11.0
	 */
	requiredShippingContactFields: NSSet<string>;

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	shippingAddress: any | null;

	/**
	 * @since 9.0
	 */
	shippingContact: PKContact | null;

	/**
	 * @since 15.0
	 */
	shippingContactEditingMode: PKShippingContactEditingMode;

	shippingMethods: NSArray<PKShippingMethod> | null;

	/**
	 * @since 8.3
	 */
	shippingType: PKShippingType;

	/**
	 * @since 11.0
	 */
	supportedCountries: NSSet<string> | null;

	supportedNetworks: NSArray<string>;

	/**
	 * @since 15.0
	 */
	supportsCouponCode: boolean;

	/**
	 * @since 27.0
	 */
	unsupportedPrimaryAccountIdentifiers: NSArray<string>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PKPaymentRequest.Initializers>);
}

export namespace PKPaymentRequest {
	/** The initializer token objects PKPaymentRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 15.0
 */
export class PKPaymentRequestCouponCodeUpdate extends PKPaymentRequestUpdate {

	errors: NSArray<NSError>;

	constructor(); // inherited from NSObject

	constructor(o: { errors: NSArray<NSError> | NSError[] | null; paymentSummaryItems: NSArray<PKPaymentSummaryItem> | PKPaymentSummaryItem[]; shippingMethods: NSArray<PKShippingMethod> | PKShippingMethod[]; });

	constructor(o: { paymentSummaryItems: NSArray<PKPaymentSummaryItem> | PKPaymentSummaryItem[]; }); // inherited from PKPaymentRequestUpdate

	constructor(args: interop.Args<{}, PKPaymentRequestCouponCodeUpdate.Initializers>);

	initWithErrorsPaymentSummaryItemsShippingMethods(errors: NSArray<NSError> | NSError[] | null, paymentSummaryItems: NSArray<PKPaymentSummaryItem> | PKPaymentSummaryItem[], shippingMethods: NSArray<PKShippingMethod> | PKShippingMethod[]): this;
}

export namespace PKPaymentRequestCouponCodeUpdate {
	/** The initializer token objects PKPaymentRequestCouponCodeUpdate answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { errors: NSArray<NSError> | NSError[] | null; paymentSummaryItems: NSArray<PKPaymentSummaryItem> | PKPaymentSummaryItem[]; shippingMethods: NSArray<PKShippingMethod> | PKShippingMethod[]; } | { paymentSummaryItems: NSArray<PKPaymentSummaryItem> | PKPaymentSummaryItem[]; };
}

/**
 * @since 14.0
 */
export class PKPaymentRequestMerchantSessionUpdate extends NSObject {

	session: PKPaymentMerchantSession | null;

	status: PKPaymentAuthorizationStatus;

	constructor(); // inherited from NSObject

	constructor(o: { status: PKPaymentAuthorizationStatus; merchantSession: PKPaymentMerchantSession | null; });

	constructor(args: interop.Args<{}, PKPaymentRequestMerchantSessionUpdate.Initializers>);

	initWithStatusMerchantSession(status: PKPaymentAuthorizationStatus, session: PKPaymentMerchantSession | null): this;
}

export namespace PKPaymentRequestMerchantSessionUpdate {
	/** The initializer token objects PKPaymentRequestMerchantSessionUpdate answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { status: PKPaymentAuthorizationStatus; merchantSession: PKPaymentMerchantSession | null; };
}

/**
 * @since 11.0
 */
export class PKPaymentRequestPaymentMethodUpdate extends PKPaymentRequestUpdate {

	errors: NSArray<NSError>;

	constructor(); // inherited from NSObject

	constructor(o: { errors: NSArray<NSError> | NSError[] | null; paymentSummaryItems: NSArray<PKPaymentSummaryItem> | PKPaymentSummaryItem[]; });

	constructor(o: { paymentSummaryItems: NSArray<PKPaymentSummaryItem> | PKPaymentSummaryItem[]; }); // inherited from PKPaymentRequestUpdate

	constructor(args: interop.Args<{}, PKPaymentRequestPaymentMethodUpdate.Initializers>);

	initWithErrorsPaymentSummaryItems(errors: NSArray<NSError> | NSError[] | null, paymentSummaryItems: NSArray<PKPaymentSummaryItem> | PKPaymentSummaryItem[]): this;
}

export namespace PKPaymentRequestPaymentMethodUpdate {
	/** The initializer token objects PKPaymentRequestPaymentMethodUpdate answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { errors: NSArray<NSError> | NSError[] | null; paymentSummaryItems: NSArray<PKPaymentSummaryItem> | PKPaymentSummaryItem[]; } | { paymentSummaryItems: NSArray<PKPaymentSummaryItem> | PKPaymentSummaryItem[]; };
}

/**
 * @since 11.0
 */
export class PKPaymentRequestShippingContactUpdate extends PKPaymentRequestUpdate {

	errors: NSArray<NSError>;

	constructor(); // inherited from NSObject

	constructor(o: { errors: NSArray<NSError> | NSError[] | null; paymentSummaryItems: NSArray<PKPaymentSummaryItem> | PKPaymentSummaryItem[]; shippingMethods: NSArray<PKShippingMethod> | PKShippingMethod[]; });

	constructor(o: { paymentSummaryItems: NSArray<PKPaymentSummaryItem> | PKPaymentSummaryItem[]; }); // inherited from PKPaymentRequestUpdate

	constructor(args: interop.Args<{}, PKPaymentRequestShippingContactUpdate.Initializers>);

	initWithErrorsPaymentSummaryItemsShippingMethods(errors: NSArray<NSError> | NSError[] | null, paymentSummaryItems: NSArray<PKPaymentSummaryItem> | PKPaymentSummaryItem[], shippingMethods: NSArray<PKShippingMethod> | PKShippingMethod[]): this;
}

export namespace PKPaymentRequestShippingContactUpdate {
	/** The initializer token objects PKPaymentRequestShippingContactUpdate answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { errors: NSArray<NSError> | NSError[] | null; paymentSummaryItems: NSArray<PKPaymentSummaryItem> | PKPaymentSummaryItem[]; shippingMethods: NSArray<PKShippingMethod> | PKShippingMethod[]; } | { paymentSummaryItems: NSArray<PKPaymentSummaryItem> | PKPaymentSummaryItem[]; };
}

/**
 * @since 11.0
 */
export class PKPaymentRequestShippingMethodUpdate extends PKPaymentRequestUpdate {

	constructor(); // inherited from NSObject

	constructor(o: { paymentSummaryItems: NSArray<PKPaymentSummaryItem> | PKPaymentSummaryItem[]; }); // inherited from PKPaymentRequestUpdate

	constructor(args: interop.Args<{}, PKPaymentRequestShippingMethodUpdate.Initializers>);
}

export namespace PKPaymentRequestShippingMethodUpdate {
	/** The initializer token objects PKPaymentRequestShippingMethodUpdate answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { paymentSummaryItems: NSArray<PKPaymentSummaryItem> | PKPaymentSummaryItem[]; };
}

/**
 * @since 11.0
 */
export class PKPaymentRequestUpdate extends NSObject {

	/**
	 * @since 16.0
	 */
	automaticReloadPaymentRequest: PKAutomaticReloadPaymentRequest | null;

	/**
	 * @since 16.4
	 */
	deferredPaymentRequest: PKDeferredPaymentRequest | null;

	/**
	 * @since 16.0
	 */
	multiTokenContexts: NSArray<PKPaymentTokenContext> | null;

	paymentSummaryItems: NSArray<PKPaymentSummaryItem>;

	/**
	 * @since 16.0
	 */
	recurringPaymentRequest: PKRecurringPaymentRequest | null;

	/**
	 * @since 15.0
	 */
	shippingMethods: NSArray<PKShippingMethod>;

	status: PKPaymentAuthorizationStatus;

	constructor(); // inherited from NSObject

	constructor(o: { paymentSummaryItems: NSArray<PKPaymentSummaryItem> | PKPaymentSummaryItem[]; });

	constructor(args: interop.Args<{}, PKPaymentRequestUpdate.Initializers>);

	initWithPaymentSummaryItems(paymentSummaryItems: NSArray<PKPaymentSummaryItem> | PKPaymentSummaryItem[]): this;
}

export namespace PKPaymentRequestUpdate {
	/** The initializer token objects PKPaymentRequestUpdate answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { paymentSummaryItems: NSArray<PKPaymentSummaryItem> | PKPaymentSummaryItem[]; };
}

/**
 * @since 8.0
 */
export class PKPaymentSummaryItem extends NSObject {

	static summaryItemWithLabelAmount(label: string, amount: NSDecimalNumber): PKPaymentSummaryItem;

	/**
	 * @since 9.0
	 */
	static summaryItemWithLabelAmountType(label: string, amount: NSDecimalNumber, type: PKPaymentSummaryItemType): PKPaymentSummaryItem;

	amount: NSDecimalNumber;

	label: string;

	/**
	 * @since 9.0
	 */
	type: PKPaymentSummaryItemType;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PKPaymentSummaryItem.Initializers>);
}

export namespace PKPaymentSummaryItem {
	/** The initializer token objects PKPaymentSummaryItem answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export const enum PKPaymentSummaryItemType {

	Final = 0,

	Pending = 1
}

/**
 * @since 8.0
 */
export class PKPaymentToken extends NSObject {

	readonly paymentData: NSData;

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	readonly paymentInstrumentName: string;

	/**
	 * @since 9.0
	 */
	readonly paymentMethod: PKPaymentMethod;

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	readonly paymentNetwork: string;

	readonly transactionIdentifier: string;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PKPaymentToken.Initializers>);
}

export namespace PKPaymentToken {
	/** The initializer token objects PKPaymentToken answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 16.0
 */
export class PKPaymentTokenContext extends NSObject {

	amount: NSDecimalNumber;

	externalIdentifier: string;

	merchantDomain: string | null;

	merchantIdentifier: string;

	merchantName: string;

	constructor(o: { merchantIdentifier: string; externalIdentifier: string; merchantName: string; merchantDomain: string | null; amount: NSDecimalNumber; });

	constructor(args: interop.Args<{}, PKPaymentTokenContext.Initializers>);

	initWithMerchantIdentifierExternalIdentifierMerchantNameMerchantDomainAmount(merchantIdentifier: string, externalIdentifier: string, merchantName: string, merchantDomain: string | null, amount: NSDecimalNumber): this;
}

export namespace PKPaymentTokenContext {
	/** The initializer token objects PKPaymentTokenContext answers to, for [interop.initializer.args]. */
	type Initializers = { merchantIdentifier: string; externalIdentifier: string; merchantName: string; merchantDomain: string | null; amount: NSDecimalNumber; };
}

/**
 * @since 14.5
 */
export const enum PKRadioTechnology {

	None = 0,

	NFC = 1,

	Bluetooth = 2
}

/**
 * @since 16.0
 */
export class PKRecurringPaymentRequest extends NSObject {

	billingAgreement: string | null;

	managementURL: NSURL;

	paymentDescription: string;

	regularBilling: PKRecurringPaymentSummaryItem;

	tokenNotificationURL: NSURL | null;

	trialBilling: PKRecurringPaymentSummaryItem | null;

	constructor(o: { paymentDescription: string; regularBilling: PKRecurringPaymentSummaryItem; managementURL: NSURL; });

	constructor(args: interop.Args<{}, PKRecurringPaymentRequest.Initializers>);

	initWithPaymentDescriptionRegularBillingManagementURL(paymentDescription: string, regularBilling: PKRecurringPaymentSummaryItem, managementURL: NSURL): this;
}

export namespace PKRecurringPaymentRequest {
	/** The initializer token objects PKRecurringPaymentRequest answers to, for [interop.initializer.args]. */
	type Initializers = { paymentDescription: string; regularBilling: PKRecurringPaymentSummaryItem; managementURL: NSURL; };
}

/**
 * @since 15.0
 */
export class PKRecurringPaymentSummaryItem extends PKPaymentSummaryItem {

	static summaryItemWithLabelAmount(label: string, amount: NSDecimalNumber): PKRecurringPaymentSummaryItem; // inherited from PKPaymentSummaryItem

	/**
	 * @since 9.0
	 */
	static summaryItemWithLabelAmountType(label: string, amount: NSDecimalNumber, type: PKPaymentSummaryItemType): PKRecurringPaymentSummaryItem; // inherited from PKPaymentSummaryItem

	endDate: Date | null;

	intervalCount: number;

	intervalUnit: NSCalendarUnit;

	startDate: Date | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PKRecurringPaymentSummaryItem.Initializers>);
}

export namespace PKRecurringPaymentSummaryItem {
	/** The initializer token objects PKRecurringPaymentSummaryItem answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 13.4
 */
export class PKSecureElementPass extends PKPass {

	readonly deviceAccountIdentifier: string;

	readonly deviceAccountNumberSuffix: string;

	readonly devicePassIdentifier: string | null;

	readonly pairedTerminalIdentifier: string | null;

	readonly passActivationState: PKSecureElementPassActivationState;

	readonly primaryAccountIdentifier: string;

	readonly primaryAccountNumberSuffix: string;

	/**
	 * @since 27.0
	 */
	readonly provisioningAvailable: boolean;

	constructor(); // inherited from NSObject

	constructor(o: { data: NSData; }); // inherited from PKPass

	constructor(args: interop.Args<{}, PKSecureElementPass.Initializers>);
}

export namespace PKSecureElementPass {
	/** The initializer token objects PKSecureElementPass answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { data: NSData; };
}

/**
 * @since 13.4
 */
export const enum PKSecureElementPassActivationState {

	Activated = 0,

	RequiresActivation = 1,

	Activating = 2,

	Suspended = 3,

	Deactivated = 4
}

/**
 * @since 16.0
 */
export const enum PKShareSecureElementPassErrorCode {

	UnknownError = 0,

	SetupError = 1
}

/**
 * @since 16.0
 */
export var PKShareSecureElementPassErrorDomain: string;

/**
 * @since 16.0
 */
export const enum PKShareSecureElementPassResult {

	Canceled = 0,

	Shared = 1,

	Failed = 2
}

/**
 * @since 16.0
 */
export class PKShareSecureElementPassViewController extends UIViewController {

	delegate: PKShareSecureElementPassViewControllerDelegate | null;

	promptToShareURL: boolean;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(o: { secureElementPass: PKSecureElementPass; delegate: PKShareSecureElementPassViewControllerDelegate | null; });

	constructor(args: interop.Args<{}, PKShareSecureElementPassViewController.Initializers>);

	initWithSecureElementPassDelegate(pass: PKSecureElementPass, delegate: PKShareSecureElementPassViewControllerDelegate | null): this;
}

export namespace PKShareSecureElementPassViewController {
	/** The initializer token objects PKShareSecureElementPassViewController answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { nibName: string | null; bundle: NSBundle | null; } | { secureElementPass: PKSecureElementPass; delegate: PKShareSecureElementPassViewControllerDelegate | null; };
}

/**
 * @since 16.0
 */
export interface PKShareSecureElementPassViewControllerDelegate extends NSObjectProtocol {

	shareSecureElementPassViewControllerDidCreateShareURLActivationCode?(controller: PKShareSecureElementPassViewController, universalShareURL: NSURL | null, activationCode: string | null): void;

	shareSecureElementPassViewControllerDidFinishWithResult(controller: PKShareSecureElementPassViewController, result: PKShareSecureElementPassResult): void;
}
export var PKShareSecureElementPassViewControllerDelegate: {

	prototype: PKShareSecureElementPassViewControllerDelegate;
};

/**
 * @since 14.0
 */
export class PKShareablePassMetadata extends NSObject {

	/**
	 * @since 15.0
	 */
	accountHash: string;

	readonly cardConfigurationIdentifier: string;

	/**
	 * @since 16.0
	 */
	readonly cardTemplateIdentifier: string;

	readonly credentialIdentifier: string;

	/**
	 * @since 14.0
	 * @deprecated 16.0
	 */
	readonly localizedDescription: string;

	/**
	 * @since 14.0
	 * @deprecated 16.0
	 */
	readonly ownerDisplayName: string;

	/**
	 * @since 14.0
	 * @deprecated 16.0
	 */
	readonly passThumbnailImage: any;

	/**
	 * @since 16.0
	 */
	readonly preview: PKShareablePassMetadataPreview;

	/**
	 * @since 15.0
	 */
	relyingPartyIdentifier: string;

	/**
	 * @since 15.0
	 */
	requiresUnifiedAccessCapableDevice: boolean;

	/**
	 * @since 16.0
	 */
	serverEnvironmentIdentifier: string;

	readonly sharingInstanceIdentifier: string;

	/**
	 * @since 15.0
	 * @deprecated 16.0
	 */
	readonly templateIdentifier: string;

	constructor(); // inherited from NSObject

	/**
	 * @since 14.0
	 * @deprecated 16.0
	 */
	constructor(o: { provisioningCredentialIdentifier: string; cardConfigurationIdentifier: string; sharingInstanceIdentifier: string; passThumbnailImage: any; ownerDisplayName: string; localizedDescription: string; });

	/**
	 * @since 16.0
	 */
	constructor(o: { provisioningCredentialIdentifier: string; sharingInstanceIdentifier: string; cardConfigurationIdentifier: string; preview: PKShareablePassMetadataPreview; });

	/**
	 * @since 16.0
	 */
	constructor(o: { provisioningCredentialIdentifier: string; sharingInstanceIdentifier: string; cardTemplateIdentifier: string; preview: PKShareablePassMetadataPreview; });

	/**
	 * @since 15.0
	 * @deprecated 16.0
	 */
	constructor(o: { provisioningCredentialIdentifier: string; sharingInstanceIdentifier: string; passThumbnailImage: any; ownerDisplayName: string; localizedDescription: string; accountHash: string; templateIdentifier: string; relyingPartyIdentifier: string; requiresUnifiedAccessCapableDevice: boolean; });

	constructor(args: interop.Args<{}, PKShareablePassMetadata.Initializers>);

	/**
	 * @since 14.0
	 * @deprecated 16.0
	 */
	initWithProvisioningCredentialIdentifierCardConfigurationIdentifierSharingInstanceIdentifierPassThumbnailImageOwnerDisplayNameLocalizedDescription(credentialIdentifier: string, cardConfigurationIdentifier: string, sharingInstanceIdentifier: string, passThumbnailImage: any, ownerDisplayName: string, localizedDescription: string): this;

	/**
	 * @since 16.0
	 */
	initWithProvisioningCredentialIdentifierSharingInstanceIdentifierCardConfigurationIdentifierPreview(credentialIdentifier: string, sharingInstanceIdentifier: string, templateIdentifier: string, preview: PKShareablePassMetadataPreview): this;

	/**
	 * @since 16.0
	 */
	initWithProvisioningCredentialIdentifierSharingInstanceIdentifierCardTemplateIdentifierPreview(credentialIdentifier: string, sharingInstanceIdentifier: string, templateIdentifier: string, preview: PKShareablePassMetadataPreview): this;

	/**
	 * @since 15.0
	 * @deprecated 16.0
	 */
	initWithProvisioningCredentialIdentifierSharingInstanceIdentifierPassThumbnailImageOwnerDisplayNameLocalizedDescriptionAccountHashTemplateIdentifierRelyingPartyIdentifierRequiresUnifiedAccessCapableDevice(credentialIdentifier: string, sharingInstanceIdentifier: string, passThumbnailImage: any, ownerDisplayName: string, localizedDescription: string, accountHash: string, templateIdentifier: string, relyingPartyIdentifier: string, requiresUnifiedAccessCapableDevice: boolean): this;
}

export namespace PKShareablePassMetadata {
	/** The initializer token objects PKShareablePassMetadata answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { provisioningCredentialIdentifier: string; cardConfigurationIdentifier: string; sharingInstanceIdentifier: string; passThumbnailImage: any; ownerDisplayName: string; localizedDescription: string; } | { provisioningCredentialIdentifier: string; sharingInstanceIdentifier: string; cardConfigurationIdentifier: string; preview: PKShareablePassMetadataPreview; } | { provisioningCredentialIdentifier: string; sharingInstanceIdentifier: string; cardTemplateIdentifier: string; preview: PKShareablePassMetadataPreview; } | { provisioningCredentialIdentifier: string; sharingInstanceIdentifier: string; passThumbnailImage: any; ownerDisplayName: string; localizedDescription: string; accountHash: string; templateIdentifier: string; relyingPartyIdentifier: string; requiresUnifiedAccessCapableDevice: boolean; };
}

/**
 * @since 16.0
 */
export class PKShareablePassMetadataPreview extends PKAddPassMetadataPreview {

	static previewWithPassThumbnailLocalizedDescription(passThumbnail: any, description: string): PKShareablePassMetadataPreview; // inherited from PKAddPassMetadataPreview

	static previewWithTemplateIdentifier(templateIdentifier: string): PKShareablePassMetadataPreview;

	ownerDisplayName: string | null;

	readonly provisioningTemplateIdentifier: string | null;

	constructor(o: { passThumbnail: any; localizedDescription: string; }); // inherited from PKAddPassMetadataPreview

	constructor(o: { templateIdentifier: string; });

	constructor(args: interop.Args<{}, PKShareablePassMetadataPreview.Initializers>);

	initWithTemplateIdentifier(templateIdentifier: string): this;
}

export namespace PKShareablePassMetadataPreview {
	/** The initializer token objects PKShareablePassMetadataPreview answers to, for [interop.initializer.args]. */
	type Initializers = { passThumbnail: any; localizedDescription: string; } | { templateIdentifier: string; };
}

/**
 * @since 15.0
 */
export const enum PKShippingContactEditingMode {

	Available = 1,

	StorePickup = 2,

	Enabled = 1
}

/**
 * @since 8.0
 */
export class PKShippingMethod extends PKPaymentSummaryItem {

	static summaryItemWithLabelAmount(label: string, amount: NSDecimalNumber): PKShippingMethod; // inherited from PKPaymentSummaryItem

	/**
	 * @since 9.0
	 */
	static summaryItemWithLabelAmountType(label: string, amount: NSDecimalNumber, type: PKPaymentSummaryItemType): PKShippingMethod; // inherited from PKPaymentSummaryItem

	/**
	 * @since 15.0
	 */
	dateComponentsRange: PKDateComponentsRange | null;

	detail: string | null;

	identifier: string | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PKShippingMethod.Initializers>);
}

export namespace PKShippingMethod {
	/** The initializer token objects PKShippingMethod answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.3
 */
export const enum PKShippingType {

	Shipping = 0,

	Delivery = 1,

	StorePickup = 2,

	ServicePickup = 3
}

/**
 * @since 15.0
 */
export class PKStoredValuePassBalance extends NSObject {

	readonly amount: NSDecimalNumber;

	readonly balanceType: string;

	readonly currencyCode: string | null;

	readonly expiryDate: Date | null;

	isEqualToBalance(balance: PKStoredValuePassBalance): boolean;
}

export namespace PKStoredValuePassBalance {
	/** The initializer token objects PKStoredValuePassBalance answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 15.0
 */
export var PKStoredValuePassBalanceTypeCash: string;

/**
 * @since 15.0
 */
export var PKStoredValuePassBalanceTypeLoyaltyPoints: string;

/**
 * @since 15.0
 */
export class PKStoredValuePassProperties extends NSObject {

	static passPropertiesForPass(pass: PKPass): PKStoredValuePassProperties;

	readonly balances: NSArray<PKStoredValuePassBalance>;

	/**
	 * @since 15.0
	 * @deprecated 15.0
	 */
	readonly blacklisted: boolean;

	/**
	 * @since 15.0
	 */
	readonly blocked: boolean;

	readonly expirationDate: Date | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PKStoredValuePassProperties.Initializers>);
}

export namespace PKStoredValuePassProperties {
	/** The initializer token objects PKStoredValuePassProperties answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.1
 */
export class PKSuicaPassProperties extends PKTransitPassProperties {

	static passPropertiesForPass(pass: PKPass): PKSuicaPassProperties; // inherited from PKStoredValuePassProperties

	/**
	 * @since 11.3
	 */
	readonly balanceAllowedForCommute: boolean;

	readonly greenCarTicketUsed: boolean;

	readonly inShinkansenStation: boolean;

	/**
	 * @since 11.3
	 */
	readonly lowBalanceGateNotificationEnabled: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PKSuicaPassProperties.Initializers>);
}

export namespace PKSuicaPassProperties {
	/** The initializer token objects PKSuicaPassProperties answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.3
 */
export class PKTransitPassProperties extends PKStoredValuePassProperties {

	static passPropertiesForPass(pass: PKPass): PKTransitPassProperties; // inherited from PKStoredValuePassProperties

	readonly inStation: boolean;

	/**
	 * @since 11.3
	 * @deprecated 15.0
	 */
	readonly transitBalance: NSDecimalNumber;

	/**
	 * @since 11.3
	 * @deprecated 15.0
	 */
	readonly transitBalanceCurrencyCode: string;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PKTransitPassProperties.Initializers>);
}

export namespace PKTransitPassProperties {
	/** The initializer token objects PKTransitPassProperties answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 15.4
 */
export interface PKVehicleConnectionDelegate extends NSObjectProtocol {

	sessionDidChangeConnectionState(newState: PKVehicleConnectionSessionConnectionState): void;

	sessionDidReceiveData(data: NSData): void;
}
export var PKVehicleConnectionDelegate: {

	prototype: PKVehicleConnectionDelegate;
};

export const enum PKVehicleConnectionErrorCode {

	Unknown = 0,

	SessionUnableToStart = 1,

	SessionNotActive = 2
}

/**
 * @since 15.4
 */
export class PKVehicleConnectionSession extends NSObject {

	static sessionForPassDelegateCompletion(pass: PKSecureElementPass, delegate: PKVehicleConnectionDelegate, completion: (p1: PKVehicleConnectionSession | null, p2: NSError | null) => void): void;

	readonly connectionStatus: PKVehicleConnectionSessionConnectionState;

	readonly delegate: PKVehicleConnectionDelegate | null;

	invalidate(): void;

	sendDataError(message: NSData, error?: interop.Reference<NSError>): boolean;
}

export namespace PKVehicleConnectionSession {
	/** The initializer token objects PKVehicleConnectionSession answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

export const enum PKVehicleConnectionSessionConnectionState {

	Disconnected = 0,

	Connected = 1,

	Connecting = 2,

	FailedToConnect = 3
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/PassKit": typeof import("ns:native/ios/PassKit");
	}
}

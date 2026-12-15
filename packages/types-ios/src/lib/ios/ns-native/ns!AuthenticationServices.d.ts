/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/AuthenticationServices" {
import type * as interop from "ns:interop";
import { CGRect } from "ns:native/ios/CoreFoundation";
import { NSArray, NSBundle, NSCoder, NSCopying, NSData, NSDictionary, NSError, NSExtensionContext, NSHTTPURLResponse, NSPersonNameComponents, NSSecureCoding, NSURL, NSURLQueryItem } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { UIAction, UIControl, UITraitCollection, UIViewController, UIWindow } from "ns:native/ios/UIKit";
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
 * @since 14.0
 */
export class ASAccountAuthenticationModificationController extends NSObject {

	delegate: ASAccountAuthenticationModificationControllerDelegate | null;

	presentationContextProvider: ASAccountAuthenticationModificationControllerPresentationContextProviding | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ASAccountAuthenticationModificationController.Initializers>);

	performRequest(request: ASAccountAuthenticationModificationRequest): void;
}

export namespace ASAccountAuthenticationModificationController {
	/** The initializer token objects ASAccountAuthenticationModificationController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export interface ASAccountAuthenticationModificationControllerDelegate extends NSObjectProtocol {

	accountAuthenticationModificationControllerDidFailRequestWithError?(controller: ASAccountAuthenticationModificationController, request: ASAccountAuthenticationModificationRequest, error: NSError): void;

	accountAuthenticationModificationControllerDidSuccessfullyCompleteRequestWithUserInfo?(controller: ASAccountAuthenticationModificationController, request: ASAccountAuthenticationModificationRequest, userInfo: NSDictionary<any, any> | null): void;
}
export var ASAccountAuthenticationModificationControllerDelegate: {

	prototype: ASAccountAuthenticationModificationControllerDelegate;
};

/**
 * @since 14.0
 */
export interface ASAccountAuthenticationModificationControllerPresentationContextProviding extends NSObjectProtocol {

	presentationAnchorForAccountAuthenticationModificationController(controller: ASAccountAuthenticationModificationController): UIWindow;
}
export var ASAccountAuthenticationModificationControllerPresentationContextProviding: {

	prototype: ASAccountAuthenticationModificationControllerPresentationContextProviding;
};

/**
 * @since 14.0
 */
export class ASAccountAuthenticationModificationExtensionContext extends NSExtensionContext {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ASAccountAuthenticationModificationExtensionContext.Initializers>);

	completeChangePasswordRequestWithUpdatedCredentialUserInfo(updatedCredential: ASPasswordCredential, userInfo: NSDictionary<any, any> | null): void;

	completeUpgradeToSignInWithAppleWithUserInfo(userInfo: NSDictionary<any, any> | null): void;

	getSignInWithAppleUpgradeAuthorizationWithStateNonceCompletionHandler(state: string | null, nonce: string | null, completionHandler: (p1: ASAuthorizationAppleIDCredential | null, p2: NSError | null) => void): void;
}

export namespace ASAccountAuthenticationModificationExtensionContext {
	/** The initializer token objects ASAccountAuthenticationModificationExtensionContext answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export class ASAccountAuthenticationModificationReplacePasswordWithSignInWithAppleRequest extends ASAccountAuthenticationModificationRequest {

	readonly serviceIdentifier: ASCredentialServiceIdentifier;

	readonly user: string;

	readonly userInfo: NSDictionary<any, any> | null;

	constructor(); // inherited from NSObject

	constructor(o: { user: string; serviceIdentifier: ASCredentialServiceIdentifier; userInfo: NSDictionary<any, any> | null; });

	constructor(args: interop.Args<{}, ASAccountAuthenticationModificationReplacePasswordWithSignInWithAppleRequest.Initializers>);

	initWithUserServiceIdentifierUserInfo(user: string, serviceIdentifier: ASCredentialServiceIdentifier, userInfo: NSDictionary<any, any> | null): this;
}

export namespace ASAccountAuthenticationModificationReplacePasswordWithSignInWithAppleRequest {
	/** The initializer token objects ASAccountAuthenticationModificationReplacePasswordWithSignInWithAppleRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { user: string; serviceIdentifier: ASCredentialServiceIdentifier; userInfo: NSDictionary<any, any> | null; };
}

/**
 * @since 14.0
 */
export class ASAccountAuthenticationModificationRequest extends NSObject {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ASAccountAuthenticationModificationRequest.Initializers>);
}

export namespace ASAccountAuthenticationModificationRequest {
	/** The initializer token objects ASAccountAuthenticationModificationRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export class ASAccountAuthenticationModificationUpgradePasswordToStrongPasswordRequest extends ASAccountAuthenticationModificationRequest {

	readonly serviceIdentifier: ASCredentialServiceIdentifier;

	readonly user: string;

	readonly userInfo: NSDictionary<any, any> | null;

	constructor(); // inherited from NSObject

	constructor(o: { user: string; serviceIdentifier: ASCredentialServiceIdentifier; userInfo: NSDictionary<any, any> | null; });

	constructor(args: interop.Args<{}, ASAccountAuthenticationModificationUpgradePasswordToStrongPasswordRequest.Initializers>);

	initWithUserServiceIdentifierUserInfo(user: string, serviceIdentifier: ASCredentialServiceIdentifier, userInfo: NSDictionary<any, any> | null): this;
}

export namespace ASAccountAuthenticationModificationUpgradePasswordToStrongPasswordRequest {
	/** The initializer token objects ASAccountAuthenticationModificationUpgradePasswordToStrongPasswordRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { user: string; serviceIdentifier: ASCredentialServiceIdentifier; userInfo: NSDictionary<any, any> | null; };
}

/**
 * @since 14.0
 */
export class ASAccountAuthenticationModificationViewController extends UIViewController {

	readonly extensionContext: ASAccountAuthenticationModificationExtensionContext;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(args: interop.Args<{}, ASAccountAuthenticationModificationViewController.Initializers>);

	cancelRequest(): void;

	changePasswordWithoutUserInteractionForServiceIdentifierExistingCredentialNewPasswordUserInfo(serviceIdentifier: ASCredentialServiceIdentifier, existingCredential: ASPasswordCredential, newPassword: string, userInfo: NSDictionary<any, any> | null): void;

	convertAccountToSignInWithAppleWithoutUserInteractionForServiceIdentifierExistingCredentialUserInfo(serviceIdentifier: ASCredentialServiceIdentifier, existingCredential: ASPasswordCredential, userInfo: NSDictionary<any, any> | null): void;

	prepareInterfaceToChangePasswordForServiceIdentifierExistingCredentialNewPasswordUserInfo(serviceIdentifier: ASCredentialServiceIdentifier, existingCredential: ASPasswordCredential, newPassword: string, userInfo: NSDictionary<any, any> | null): void;

	prepareInterfaceToConvertAccountToSignInWithAppleForServiceIdentifierExistingCredentialUserInfo(serviceIdentifier: ASCredentialServiceIdentifier, existingCredential: ASPasswordCredential, userInfo: NSDictionary<any, any> | null): void;
}

export namespace ASAccountAuthenticationModificationViewController {
	/** The initializer token objects ASAccountAuthenticationModificationViewController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { nibName: string | null; bundle: NSBundle | null; };
}

/**
 * @since 13.0
 */
export class ASAuthorization extends NSObject {

	readonly credential: ASAuthorizationCredential;

	readonly provider: ASAuthorizationProvider;
}

export namespace ASAuthorization {
	/** The initializer token objects ASAuthorization answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 15.0
 */
export function ASAuthorizationAllSupportedPublicKeyCredentialDescriptorTransports(): NSArray<string>;

/**
 * @since 13.0
 */
export class ASAuthorizationAppleIDButton extends UIControl {

	static appearance(): ASAuthorizationAppleIDButton; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	static appearanceForTraitCollection(trait: UITraitCollection): ASAuthorizationAppleIDButton; // inherited from UIAppearance

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static appearanceForTraitCollectionWhenContainedIn(trait: UITraitCollection, ContainerClass: typeof NSObject | null): ASAuthorizationAppleIDButton; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceForTraitCollectionWhenContainedInInstancesOfClasses(trait: UITraitCollection, containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): ASAuthorizationAppleIDButton; // inherited from UIAppearance

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static appearanceWhenContainedIn(ContainerClass: typeof NSObject | null): ASAuthorizationAppleIDButton; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceWhenContainedInInstancesOfClasses(containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): ASAuthorizationAppleIDButton; // inherited from UIAppearance

	static buttonWithTypeStyle(type: ASAuthorizationAppleIDButtonType, style: ASAuthorizationAppleIDButtonStyle): ASAuthorizationAppleIDButton;

	cornerRadius: number;

	constructor(); // inherited from NSObject

	constructor(o: { authorizationButtonType: ASAuthorizationAppleIDButtonType; authorizationButtonStyle: ASAuthorizationAppleIDButtonStyle; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { frame: CGRect; }); // inherited from UIView

	/**
	 * @since 14.0
	 */
	constructor(o: { frame: CGRect; primaryAction: UIAction | null; }); // inherited from UIControl

	constructor(args: interop.Args<{}, ASAuthorizationAppleIDButton.Initializers>);

	initWithAuthorizationButtonTypeAuthorizationButtonStyle(type: ASAuthorizationAppleIDButtonType, style: ASAuthorizationAppleIDButtonStyle): this;
}

export namespace ASAuthorizationAppleIDButton {
	/** The initializer token objects ASAuthorizationAppleIDButton answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { authorizationButtonType: ASAuthorizationAppleIDButtonType; authorizationButtonStyle: ASAuthorizationAppleIDButtonStyle; } | { coder: NSCoder; } | { frame: CGRect; } | { frame: CGRect; primaryAction: UIAction | null; };
}

/**
 * @since 13.0
 */
export const enum ASAuthorizationAppleIDButtonStyle {

	White = 0,

	WhiteOutline = 1,

	Black = 2
}

/**
 * @since 13.0
 */
export const enum ASAuthorizationAppleIDButtonType {

	SignIn = 0,

	Continue = 1,

	SignUp = 2,

	Default = 0
}

/**
 * @since 13.0
 */
export class ASAuthorizationAppleIDCredential extends NSObject implements ASAuthorizationCredential {

	readonly authorizationCode: NSData | null;

	readonly authorizedScopes: NSArray<string>;

	readonly email: string | null;

	readonly fullName: NSPersonNameComponents | null;

	readonly identityToken: NSData | null;

	readonly realUserStatus: ASUserDetectionStatus;

	readonly state: string | null;

	readonly user: string;

	/**
	 * @since 17.0
	 */
	readonly userAgeRange: ASUserAgeRange;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ASAuthorizationAppleIDCredential.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace ASAuthorizationAppleIDCredential {
	/** The initializer token objects ASAuthorizationAppleIDCredential answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export class ASAuthorizationAppleIDProvider extends NSObject implements ASAuthorizationProvider {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ASAuthorizationAppleIDProvider.Initializers>);

	createRequest(): ASAuthorizationAppleIDRequest;

	getCredentialStateForUserIDCompletion(userID: string, completion: (p1: ASAuthorizationAppleIDProviderCredentialState, p2: NSError | null) => void): void;
}

export namespace ASAuthorizationAppleIDProvider {
	/** The initializer token objects ASAuthorizationAppleIDProvider answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 13.0
 */
export var ASAuthorizationAppleIDProviderCredentialRevokedNotification: string;

/**
 * @since 13.0
 */
export const enum ASAuthorizationAppleIDProviderCredentialState {

	Revoked = 0,

	Authorized = 1,

	NotFound = 2,

	Transferred = 3
}

/**
 * @since 13.0
 */
export class ASAuthorizationAppleIDRequest extends ASAuthorizationOpenIDRequest {

	user: string | null;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ASAuthorizationAppleIDRequest.Initializers>);
}

export namespace ASAuthorizationAppleIDRequest {
	/** The initializer token objects ASAuthorizationAppleIDRequest answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export class ASAuthorizationController extends NSObject {

	readonly authorizationRequests: NSArray<ASAuthorizationRequest>;

	delegate: ASAuthorizationControllerDelegate | null;

	presentationContextProvider: ASAuthorizationControllerPresentationContextProviding | null;

	constructor(o: { authorizationRequests: NSArray<ASAuthorizationRequest> | ASAuthorizationRequest[]; });

	constructor(args: interop.Args<{}, ASAuthorizationController.Initializers>);

	/**
	 * @since 16.0
	 */
	cancel(): void;

	initWithAuthorizationRequests(authorizationRequests: NSArray<ASAuthorizationRequest> | ASAuthorizationRequest[]): this;

	/**
	 * @since 16.0
	 */
	performAutoFillAssistedRequests(): void;

	performRequests(): void;

	/**
	 * @since 16.0
	 */
	performRequestsWithOptions(options: ASAuthorizationControllerRequestOptions): void;
}

export namespace ASAuthorizationController {
	/** The initializer token objects ASAuthorizationController answers to, for [interop.initializer.args]. */
	type Initializers = { authorizationRequests: NSArray<ASAuthorizationRequest> | ASAuthorizationRequest[]; };
}

/**
 * @since 13.0
 */
export interface ASAuthorizationControllerDelegate extends NSObjectProtocol {

	authorizationControllerDidCompleteWithAuthorization?(controller: ASAuthorizationController, authorization: ASAuthorization): void;

	authorizationControllerDidCompleteWithError?(controller: ASAuthorizationController, error: NSError): void;
}
export var ASAuthorizationControllerDelegate: {

	prototype: ASAuthorizationControllerDelegate;
};

/**
 * @since 13.0
 */
export interface ASAuthorizationControllerPresentationContextProviding extends NSObjectProtocol {

	presentationAnchorForAuthorizationController(controller: ASAuthorizationController): UIWindow;
}
export var ASAuthorizationControllerPresentationContextProviding: {

	prototype: ASAuthorizationControllerPresentationContextProviding;
};

/**
 * @since 16.0
 */
export const enum ASAuthorizationControllerRequestOptions {

	PreferImmediatelyAvailableCredentials = 1
}

/**
 * @since 13.0
 */
export interface ASAuthorizationCredential extends NSCopying, NSObjectProtocol, NSSecureCoding {
}
export var ASAuthorizationCredential: {

	prototype: ASAuthorizationCredential;
};

/**
 * @since 13.0
 */
export const enum ASAuthorizationError {

	Unknown = 1000,

	Canceled = 1001,

	InvalidResponse = 1002,

	NotHandled = 1003,

	Failed = 1004,

	NotInteractive = 1005,

	MatchedExcludedCredential = 1006,

	CredentialImport = 1007,

	CredentialExport = 1008,

	PreferSignInWithApple = 1009,

	DeviceNotConfiguredForPasskeyCreation = 1010
}

/**
 * @since 13.0
 */
export var ASAuthorizationErrorDomain: string;

/**
 * @since 13.0
 */
export class ASAuthorizationOpenIDRequest extends ASAuthorizationRequest {

	nonce: string | null;

	requestedOperation: string;

	requestedScopes: NSArray<string> | null;

	state: string | null;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ASAuthorizationOpenIDRequest.Initializers>);
}

export namespace ASAuthorizationOpenIDRequest {
	/** The initializer token objects ASAuthorizationOpenIDRequest answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export var ASAuthorizationOperationImplicit: string;

/**
 * @since 13.0
 */
export var ASAuthorizationOperationLogin: string;

/**
 * @since 13.0
 */
export var ASAuthorizationOperationLogout: string;

/**
 * @since 13.0
 */
export var ASAuthorizationOperationRefresh: string;

/**
 * @since 13.0
 */
export class ASAuthorizationPasswordProvider extends NSObject implements ASAuthorizationProvider {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ASAuthorizationPasswordProvider.Initializers>);

	createRequest(): ASAuthorizationPasswordRequest;
}

export namespace ASAuthorizationPasswordProvider {
	/** The initializer token objects ASAuthorizationPasswordProvider answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 13.0
 */
export class ASAuthorizationPasswordRequest extends ASAuthorizationRequest {

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ASAuthorizationPasswordRequest.Initializers>);
}

export namespace ASAuthorizationPasswordRequest {
	/** The initializer token objects ASAuthorizationPasswordRequest answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 15.0
 */
export class ASAuthorizationPlatformPublicKeyCredentialAssertion extends NSObject implements ASAuthorizationPublicKeyCredentialAssertion {

	/**
	 * @since 16.6
	 */
	readonly attachment: ASAuthorizationPublicKeyCredentialAttachment;

	/**
	 * @since 17.0
	 */
	readonly largeBlob: ASAuthorizationPublicKeyCredentialLargeBlobAssertionOutput | null;

	/**
	 * @since 18.0
	 */
	readonly prf: ASAuthorizationPublicKeyCredentialPRFAssertionOutput | null;

	readonly credentialID: NSData; // inherited from ASPublicKeyCredential

	readonly rawAuthenticatorData: NSData; // inherited from ASAuthorizationPublicKeyCredentialAssertion

	readonly rawClientDataJSON: NSData; // inherited from ASPublicKeyCredential

	readonly signature: NSData; // inherited from ASAuthorizationPublicKeyCredentialAssertion

	readonly userID: NSData; // inherited from ASAuthorizationPublicKeyCredentialAssertion

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ASAuthorizationPlatformPublicKeyCredentialAssertion.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace ASAuthorizationPlatformPublicKeyCredentialAssertion {
	/** The initializer token objects ASAuthorizationPlatformPublicKeyCredentialAssertion answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 15.0
 */
export class ASAuthorizationPlatformPublicKeyCredentialAssertionRequest extends ASAuthorizationRequest implements ASAuthorizationPublicKeyCredentialAssertionRequest, ASAuthorizationWebBrowserPlatformPublicKeyCredentialAssertionRequest {

	/**
	 * @since 17.0
	 */
	largeBlob: ASAuthorizationPublicKeyCredentialLargeBlobAssertionInput | null;

	/**
	 * @since 18.0
	 */
	prf: ASAuthorizationPublicKeyCredentialPRFAssertionInput | null;

	allowedCredentials: NSArray<ASAuthorizationPublicKeyCredentialDescriptor>; // inherited from ASAuthorizationPublicKeyCredentialAssertionRequest

	challenge: NSData; // inherited from ASAuthorizationPublicKeyCredentialAssertionRequest

	readonly clientData: ASPublicKeyCredentialClientData | null; // inherited from ASAuthorizationWebBrowserPlatformPublicKeyCredentialAssertionRequest

	relyingPartyIdentifier: string; // inherited from ASAuthorizationPublicKeyCredentialAssertionRequest

	shouldShowHybridTransport: boolean; // inherited from ASAuthorizationWebBrowserPlatformPublicKeyCredentialAssertionRequest

	userVerificationPreference: string; // inherited from ASAuthorizationPublicKeyCredentialAssertionRequest

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ASAuthorizationPlatformPublicKeyCredentialAssertionRequest.Initializers>);
}

export namespace ASAuthorizationPlatformPublicKeyCredentialAssertionRequest {
	/** The initializer token objects ASAuthorizationPlatformPublicKeyCredentialAssertionRequest answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 15.0
 */
export class ASAuthorizationPlatformPublicKeyCredentialDescriptor extends NSObject implements ASAuthorizationPublicKeyCredentialDescriptor {

	credentialID: NSData; // inherited from ASAuthorizationPublicKeyCredentialDescriptor

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { credentialID: NSData; });

	constructor(args: interop.Args<{}, ASAuthorizationPlatformPublicKeyCredentialDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithCredentialID(credentialID: NSData): this;
}

export namespace ASAuthorizationPlatformPublicKeyCredentialDescriptor {
	/** The initializer token objects ASAuthorizationPlatformPublicKeyCredentialDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { credentialID: NSData; };
}

/**
 * @since 15.0
 */
export class ASAuthorizationPlatformPublicKeyCredentialProvider extends NSObject implements ASAuthorizationProvider, ASAuthorizationWebBrowserPlatformPublicKeyCredentialProvider {

	readonly relyingPartyIdentifier: string;

	constructor(o: { relyingPartyIdentifier: string; });

	constructor(args: interop.Args<{}, ASAuthorizationPlatformPublicKeyCredentialProvider.Initializers>);

	createCredentialAssertionRequestWithChallenge(challenge: NSData): ASAuthorizationPlatformPublicKeyCredentialAssertionRequest;

	createCredentialAssertionRequestWithClientData(clientData: ASPublicKeyCredentialClientData): ASAuthorizationPlatformPublicKeyCredentialAssertionRequest;

	createCredentialRegistrationRequestWithChallengeNameUserID(challenge: NSData, name: string, userID: NSData): ASAuthorizationPlatformPublicKeyCredentialRegistrationRequest;

	/**
	 * @since 18.0
	 */
	createCredentialRegistrationRequestWithChallengeNameUserIDRequestStyle(challenge: NSData, name: string, userID: NSData, requestStyle: ASAuthorizationPlatformPublicKeyCredentialRegistrationRequestStyle): ASAuthorizationPlatformPublicKeyCredentialRegistrationRequest;

	createCredentialRegistrationRequestWithClientDataNameUserID(clientData: ASPublicKeyCredentialClientData, name: string, userID: NSData): ASAuthorizationPlatformPublicKeyCredentialRegistrationRequest;

	/**
	 * @since 18.0
	 */
	createCredentialRegistrationRequestWithClientDataNameUserIDRequestStyle(clientData: ASPublicKeyCredentialClientData, name: string, userID: NSData, requestStyle: ASAuthorizationPlatformPublicKeyCredentialRegistrationRequestStyle): ASAuthorizationPlatformPublicKeyCredentialRegistrationRequest;

	initWithRelyingPartyIdentifier(relyingPartyIdentifier: string): this;
}

export namespace ASAuthorizationPlatformPublicKeyCredentialProvider {
	/** The initializer token objects ASAuthorizationPlatformPublicKeyCredentialProvider answers to, for [interop.initializer.args]. */
	type Initializers = { relyingPartyIdentifier: string; };
}

/**
 * @since 15.0
 */
export class ASAuthorizationPlatformPublicKeyCredentialRegistration extends NSObject implements ASAuthorizationPublicKeyCredentialRegistration {

	/**
	 * @since 16.6
	 */
	readonly attachment: ASAuthorizationPublicKeyCredentialAttachment;

	/**
	 * @since 17.0
	 */
	readonly largeBlob: ASAuthorizationPublicKeyCredentialLargeBlobRegistrationOutput | null;

	/**
	 * @since 18.0
	 */
	readonly prf: ASAuthorizationPublicKeyCredentialPRFRegistrationOutput | null;

	readonly credentialID: NSData; // inherited from ASPublicKeyCredential

	readonly rawAttestationObject: NSData | null; // inherited from ASAuthorizationPublicKeyCredentialRegistration

	readonly rawClientDataJSON: NSData; // inherited from ASPublicKeyCredential

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ASAuthorizationPlatformPublicKeyCredentialRegistration.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace ASAuthorizationPlatformPublicKeyCredentialRegistration {
	/** The initializer token objects ASAuthorizationPlatformPublicKeyCredentialRegistration answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 15.0
 */
export class ASAuthorizationPlatformPublicKeyCredentialRegistrationRequest extends ASAuthorizationRequest implements ASAuthorizationPublicKeyCredentialRegistrationRequest, ASAuthorizationWebBrowserPlatformPublicKeyCredentialRegistrationRequest {

	/**
	 * @since 17.0
	 */
	largeBlob: ASAuthorizationPublicKeyCredentialLargeBlobRegistrationInput | null;

	/**
	 * @since 18.0
	 */
	prf: ASAuthorizationPublicKeyCredentialPRFRegistrationInput | null;

	/**
	 * @since 18.0
	 */
	requestStyle: ASAuthorizationPlatformPublicKeyCredentialRegistrationRequestStyle;

	attestationPreference: string; // inherited from ASAuthorizationPublicKeyCredentialRegistrationRequest

	challenge: NSData; // inherited from ASAuthorizationPublicKeyCredentialRegistrationRequest

	readonly clientData: ASPublicKeyCredentialClientData | null; // inherited from ASAuthorizationWebBrowserPlatformPublicKeyCredentialRegistrationRequest

	displayName: string | null; // inherited from ASAuthorizationPublicKeyCredentialRegistrationRequest

	excludedCredentials: NSArray<ASAuthorizationPlatformPublicKeyCredentialDescriptor> | null; // inherited from ASAuthorizationWebBrowserPlatformPublicKeyCredentialRegistrationRequest

	name: string; // inherited from ASAuthorizationPublicKeyCredentialRegistrationRequest

	readonly relyingPartyIdentifier: string; // inherited from ASAuthorizationPublicKeyCredentialRegistrationRequest

	userID: NSData; // inherited from ASAuthorizationPublicKeyCredentialRegistrationRequest

	userVerificationPreference: string; // inherited from ASAuthorizationPublicKeyCredentialRegistrationRequest

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ASAuthorizationPlatformPublicKeyCredentialRegistrationRequest.Initializers>);
}

export namespace ASAuthorizationPlatformPublicKeyCredentialRegistrationRequest {
	/** The initializer token objects ASAuthorizationPlatformPublicKeyCredentialRegistrationRequest answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 18.0
 */
export const enum ASAuthorizationPlatformPublicKeyCredentialRegistrationRequestStyle {

	Standard = 0,

	Conditional = 1
}

/**
 * @since 13.0
 */
export interface ASAuthorizationProvider extends NSObjectProtocol {
}
export var ASAuthorizationProvider: {

	prototype: ASAuthorizationProvider;
};

/**
 * @since 14.0
 */
export var ASAuthorizationProviderAuthorizationOperationConfigurationRemoved: string;

/**
 * @since 16.0
 */
export var ASAuthorizationProviderAuthorizationOperationDirectRequest: string;

/**
 * @since 13.0
 */
export class ASAuthorizationProviderExtensionAuthorizationRequest extends NSObject {

	readonly authorizationOptions: NSDictionary<any, any>;

	readonly callerBundleIdentifier: string;

	/**
	 * @since 14.0
	 */
	readonly callerManaged: boolean;

	/**
	 * @since 14.0
	 */
	readonly callerTeamIdentifier: string;

	readonly extensionData: NSDictionary<any, any>;

	readonly httpBody: NSData;

	readonly httpHeaders: NSDictionary<string, string>;

	/**
	 * @since 14.0
	 */
	readonly localizedCallerDisplayName: string;

	readonly realm: string;

	readonly requestedOperation: string;

	readonly url: NSURL;

	/**
	 * @since 15.4
	 */
	readonly userInterfaceEnabled: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ASAuthorizationProviderExtensionAuthorizationRequest.Initializers>);

	cancel(): void;

	complete(): void;

	/**
	 * @since 15.0
	 */
	completeWithAuthorizationResult(authorizationResult: ASAuthorizationProviderExtensionAuthorizationResult): void;

	completeWithError(error: NSError): void;

	completeWithHTTPAuthorizationHeaders(httpAuthorizationHeaders: NSDictionary<string, string>): void;

	completeWithHTTPResponseHttpBody(httpResponse: NSHTTPURLResponse, httpBody: NSData | null): void;

	doNotHandle(): void;

	presentAuthorizationViewControllerWithCompletion(completion: (p1: boolean, p2: NSError | null) => void): void;
}

export namespace ASAuthorizationProviderExtensionAuthorizationRequest {
	/** The initializer token objects ASAuthorizationProviderExtensionAuthorizationRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 13.0
 */
export interface ASAuthorizationProviderExtensionAuthorizationRequestHandler extends NSObjectProtocol {

	beginAuthorizationWithRequest(request: ASAuthorizationProviderExtensionAuthorizationRequest): void;

	cancelAuthorizationWithRequest?(request: ASAuthorizationProviderExtensionAuthorizationRequest): void;
}
export var ASAuthorizationProviderExtensionAuthorizationRequestHandler: {

	prototype: ASAuthorizationProviderExtensionAuthorizationRequestHandler;
};

/**
 * @since 15.0
 */
export class ASAuthorizationProviderExtensionAuthorizationResult extends NSObject {

	httpAuthorizationHeaders: NSDictionary<string, string> | null;

	httpBody: NSData | null;

	httpResponse: NSHTTPURLResponse | null;

	privateKeys: NSArray<any>;

	constructor(); // inherited from NSObject

	constructor(o: { HTTPAuthorizationHeaders: NSDictionary<string, string>; });

	constructor(o: { HTTPResponse: NSHTTPURLResponse; httpBody: NSData | null; });

	constructor(args: interop.Args<{}, ASAuthorizationProviderExtensionAuthorizationResult.Initializers>);

	initWithHTTPAuthorizationHeaders(httpAuthorizationHeaders: NSDictionary<string, string>): this;

	initWithHTTPResponseHttpBody(httpResponse: NSHTTPURLResponse, httpBody: NSData | null): this;
}

export namespace ASAuthorizationProviderExtensionAuthorizationResult {
	/** The initializer token objects ASAuthorizationProviderExtensionAuthorizationResult answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { HTTPAuthorizationHeaders: NSDictionary<string, string>; } | { HTTPResponse: NSHTTPURLResponse; httpBody: NSData | null; };
}

/**
 * @since 15.0
 */
export interface ASAuthorizationPublicKeyCredentialAssertion extends ASPublicKeyCredential {

	rawAuthenticatorData: NSData;

	signature: NSData;

	userID: NSData;
}
export var ASAuthorizationPublicKeyCredentialAssertion: {

	prototype: ASAuthorizationPublicKeyCredentialAssertion;
};

/**
 * @since 15.0
 */
export interface ASAuthorizationPublicKeyCredentialAssertionRequest extends NSCopying, NSObjectProtocol, NSSecureCoding {

	allowedCredentials: NSArray<ASAuthorizationPublicKeyCredentialDescriptor>;

	challenge: NSData;

	relyingPartyIdentifier: string;

	userVerificationPreference: string;
}
export var ASAuthorizationPublicKeyCredentialAssertionRequest: {

	prototype: ASAuthorizationPublicKeyCredentialAssertionRequest;
};

export const enum ASAuthorizationPublicKeyCredentialAttachment {

	Platform = 0,

	CrossPlatform = 1
}

/**
 * @since 15.0
 */
export var ASAuthorizationPublicKeyCredentialAttestationKindDirect: string;

/**
 * @since 15.0
 */
export var ASAuthorizationPublicKeyCredentialAttestationKindEnterprise: string;

/**
 * @since 15.0
 */
export var ASAuthorizationPublicKeyCredentialAttestationKindIndirect: string;

/**
 * @since 15.0
 */
export var ASAuthorizationPublicKeyCredentialAttestationKindNone: string;

/**
 * @since 15.0
 */
export interface ASAuthorizationPublicKeyCredentialDescriptor extends NSCopying, NSObjectProtocol, NSSecureCoding {

	credentialID: NSData;
}
export var ASAuthorizationPublicKeyCredentialDescriptor: {

	prototype: ASAuthorizationPublicKeyCredentialDescriptor;
};

/**
 * @since 17.0
 */
export class ASAuthorizationPublicKeyCredentialLargeBlobAssertionInput extends NSObject {

	dataToWrite: NSData | null;

	readonly operation: ASAuthorizationPublicKeyCredentialLargeBlobAssertionOperation;

	constructor(o: { operation: ASAuthorizationPublicKeyCredentialLargeBlobAssertionOperation; });

	constructor(args: interop.Args<{}, ASAuthorizationPublicKeyCredentialLargeBlobAssertionInput.Initializers>);

	initWithOperation(operation: ASAuthorizationPublicKeyCredentialLargeBlobAssertionOperation): this;
}

export namespace ASAuthorizationPublicKeyCredentialLargeBlobAssertionInput {
	/** The initializer token objects ASAuthorizationPublicKeyCredentialLargeBlobAssertionInput answers to, for [interop.initializer.args]. */
	type Initializers = { operation: ASAuthorizationPublicKeyCredentialLargeBlobAssertionOperation; };
}

/**
 * @since 17.0
 */
export const enum ASAuthorizationPublicKeyCredentialLargeBlobAssertionOperation {

	Read = 0,

	Write = 1
}

/**
 * @since 17.0
 */
export class ASAuthorizationPublicKeyCredentialLargeBlobAssertionOutput extends NSObject {

	readonly didWrite: boolean;

	readonly readData: NSData | null;
}

export namespace ASAuthorizationPublicKeyCredentialLargeBlobAssertionOutput {
	/** The initializer token objects ASAuthorizationPublicKeyCredentialLargeBlobAssertionOutput answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.0
 */
export class ASAuthorizationPublicKeyCredentialLargeBlobRegistrationInput extends NSObject {

	supportRequirement: ASAuthorizationPublicKeyCredentialLargeBlobSupportRequirement;

	constructor(o: { supportRequirement: ASAuthorizationPublicKeyCredentialLargeBlobSupportRequirement; });

	constructor(args: interop.Args<{}, ASAuthorizationPublicKeyCredentialLargeBlobRegistrationInput.Initializers>);

	initWithSupportRequirement(requirement: ASAuthorizationPublicKeyCredentialLargeBlobSupportRequirement): this;
}

export namespace ASAuthorizationPublicKeyCredentialLargeBlobRegistrationInput {
	/** The initializer token objects ASAuthorizationPublicKeyCredentialLargeBlobRegistrationInput answers to, for [interop.initializer.args]. */
	type Initializers = { supportRequirement: ASAuthorizationPublicKeyCredentialLargeBlobSupportRequirement; };
}

/**
 * @since 17.0
 */
export class ASAuthorizationPublicKeyCredentialLargeBlobRegistrationOutput extends NSObject implements NSCopying, NSSecureCoding {

	readonly isSupported: boolean;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ASAuthorizationPublicKeyCredentialLargeBlobRegistrationOutput.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace ASAuthorizationPublicKeyCredentialLargeBlobRegistrationOutput {
	/** The initializer token objects ASAuthorizationPublicKeyCredentialLargeBlobRegistrationOutput answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 17.0
 */
export const enum ASAuthorizationPublicKeyCredentialLargeBlobSupportRequirement {

	Required = 0,

	Preferred = 1
}

/**
 * @since 18.0
 */
export class ASAuthorizationPublicKeyCredentialPRFAssertionInput extends NSObject {

	readonly inputValues: ASAuthorizationPublicKeyCredentialPRFAssertionInputValues | null;

	readonly perCredentialInputValues: NSDictionary<NSData, ASAuthorizationPublicKeyCredentialPRFAssertionInputValues> | null;

	constructor(); // inherited from NSObject

	constructor(o: { inputValues: ASAuthorizationPublicKeyCredentialPRFAssertionInputValues | null; perCredentialInputValues: NSDictionary<NSData, ASAuthorizationPublicKeyCredentialPRFAssertionInputValues> | null; });

	constructor(args: interop.Args<{}, ASAuthorizationPublicKeyCredentialPRFAssertionInput.Initializers>);

	initWithInputValuesPerCredentialInputValues(inputValues: ASAuthorizationPublicKeyCredentialPRFAssertionInputValues | null, perCredentialInputValues: NSDictionary<NSData, ASAuthorizationPublicKeyCredentialPRFAssertionInputValues> | null): this;
}

export namespace ASAuthorizationPublicKeyCredentialPRFAssertionInput {
	/** The initializer token objects ASAuthorizationPublicKeyCredentialPRFAssertionInput answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { inputValues: ASAuthorizationPublicKeyCredentialPRFAssertionInputValues | null; perCredentialInputValues: NSDictionary<NSData, ASAuthorizationPublicKeyCredentialPRFAssertionInputValues> | null; };
}

/**
 * @since 18.0
 */
export class ASAuthorizationPublicKeyCredentialPRFAssertionInputValues extends NSObject {

	readonly saltInput1: NSData;

	readonly saltInput2: NSData | null;

	constructor(); // inherited from NSObject

	constructor(o: { saltInput1: NSData; saltInput2: NSData | null; });

	constructor(args: interop.Args<{}, ASAuthorizationPublicKeyCredentialPRFAssertionInputValues.Initializers>);

	initWithSaltInput1SaltInput2(saltInput1: NSData, saltInput2: NSData | null): this;
}

export namespace ASAuthorizationPublicKeyCredentialPRFAssertionInputValues {
	/** The initializer token objects ASAuthorizationPublicKeyCredentialPRFAssertionInputValues answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { saltInput1: NSData; saltInput2: NSData | null; };
}

/**
 * @since 18.0
 */
export class ASAuthorizationPublicKeyCredentialPRFAssertionOutput extends NSObject {

	readonly first: NSData;

	readonly second: NSData | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ASAuthorizationPublicKeyCredentialPRFAssertionOutput.Initializers>);
}

export namespace ASAuthorizationPublicKeyCredentialPRFAssertionOutput {
	/** The initializer token objects ASAuthorizationPublicKeyCredentialPRFAssertionOutput answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 18.0
 */
export class ASAuthorizationPublicKeyCredentialPRFRegistrationInput extends NSObject {

	static checkForSupport(): ASAuthorizationPublicKeyCredentialPRFRegistrationInput;

	readonly inputValues: ASAuthorizationPublicKeyCredentialPRFAssertionInputValues | null;

	readonly shouldCheckForSupport: boolean;

	constructor(); // inherited from NSObject

	constructor(o: { inputValues: ASAuthorizationPublicKeyCredentialPRFAssertionInputValues | null; });

	constructor(args: interop.Args<{}, ASAuthorizationPublicKeyCredentialPRFRegistrationInput.Initializers>);

	initWithInputValues(inputValues: ASAuthorizationPublicKeyCredentialPRFAssertionInputValues | null): this;
}

export namespace ASAuthorizationPublicKeyCredentialPRFRegistrationInput {
	/** The initializer token objects ASAuthorizationPublicKeyCredentialPRFRegistrationInput answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { inputValues: ASAuthorizationPublicKeyCredentialPRFAssertionInputValues | null; };
}

/**
 * @since 18.0
 */
export class ASAuthorizationPublicKeyCredentialPRFRegistrationOutput extends NSObject {

	readonly first: NSData | null;

	readonly isSupported: boolean;

	readonly second: NSData | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ASAuthorizationPublicKeyCredentialPRFRegistrationOutput.Initializers>);
}

export namespace ASAuthorizationPublicKeyCredentialPRFRegistrationOutput {
	/** The initializer token objects ASAuthorizationPublicKeyCredentialPRFRegistrationOutput answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 15.0
 */
export class ASAuthorizationPublicKeyCredentialParameters extends NSObject implements NSCopying, NSSecureCoding {

	readonly algorithm: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { algorithm: number; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ASAuthorizationPublicKeyCredentialParameters.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithAlgorithm(algorithm: number): this;

	initWithCoder(coder: NSCoder): this;
}

export namespace ASAuthorizationPublicKeyCredentialParameters {
	/** The initializer token objects ASAuthorizationPublicKeyCredentialParameters answers to, for [interop.initializer.args]. */
	type Initializers = { algorithm: number; } | { coder: NSCoder; };
}

/**
 * @since 15.0
 */
export interface ASAuthorizationPublicKeyCredentialRegistration extends ASPublicKeyCredential {

	rawAttestationObject: NSData | null;
}
export var ASAuthorizationPublicKeyCredentialRegistration: {

	prototype: ASAuthorizationPublicKeyCredentialRegistration;
};

/**
 * @since 15.0
 */
export interface ASAuthorizationPublicKeyCredentialRegistrationRequest extends NSCopying, NSObjectProtocol, NSSecureCoding {

	attestationPreference: string;

	challenge: NSData;

	displayName: string | null;

	name: string;

	relyingPartyIdentifier: string;

	userID: NSData;

	userVerificationPreference: string;
}
export var ASAuthorizationPublicKeyCredentialRegistrationRequest: {

	prototype: ASAuthorizationPublicKeyCredentialRegistrationRequest;
};

/**
 * @since 15.0
 */
export var ASAuthorizationPublicKeyCredentialResidentKeyPreferenceDiscouraged: string;

/**
 * @since 15.0
 */
export var ASAuthorizationPublicKeyCredentialResidentKeyPreferencePreferred: string;

/**
 * @since 15.0
 */
export var ASAuthorizationPublicKeyCredentialResidentKeyPreferenceRequired: string;

/**
 * @since 15.0
 */
export var ASAuthorizationPublicKeyCredentialUserVerificationPreferenceDiscouraged: string;

/**
 * @since 15.0
 */
export var ASAuthorizationPublicKeyCredentialUserVerificationPreferencePreferred: string;

/**
 * @since 15.0
 */
export var ASAuthorizationPublicKeyCredentialUserVerificationPreferenceRequired: string;

/**
 * @since 13.0
 */
export class ASAuthorizationRequest extends NSObject implements NSCopying, NSSecureCoding {

	readonly provider: ASAuthorizationProvider;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ASAuthorizationRequest.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace ASAuthorizationRequest {
	/** The initializer token objects ASAuthorizationRequest answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export var ASAuthorizationScopeEmail: string;

/**
 * @since 13.0
 */
export var ASAuthorizationScopeFullName: string;

/**
 * @since 15.0
 */
export class ASAuthorizationSecurityKeyPublicKeyCredentialAssertion extends NSObject implements ASAuthorizationPublicKeyCredentialAssertion {

	/**
	 * @since 17.5
	 */
	readonly appID: boolean;

	/**
	 * @since 26.4
	 */
	readonly prf: ASAuthorizationPublicKeyCredentialPRFAssertionOutput | null;

	readonly credentialID: NSData; // inherited from ASPublicKeyCredential

	readonly rawAuthenticatorData: NSData; // inherited from ASAuthorizationPublicKeyCredentialAssertion

	readonly rawClientDataJSON: NSData; // inherited from ASPublicKeyCredential

	readonly signature: NSData; // inherited from ASAuthorizationPublicKeyCredentialAssertion

	readonly userID: NSData; // inherited from ASAuthorizationPublicKeyCredentialAssertion

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ASAuthorizationSecurityKeyPublicKeyCredentialAssertion.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace ASAuthorizationSecurityKeyPublicKeyCredentialAssertion {
	/** The initializer token objects ASAuthorizationSecurityKeyPublicKeyCredentialAssertion answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 15.0
 */
export class ASAuthorizationSecurityKeyPublicKeyCredentialAssertionRequest extends ASAuthorizationRequest implements ASAuthorizationPublicKeyCredentialAssertionRequest, ASAuthorizationWebBrowserSecurityKeyPublicKeyCredentialAssertionRequest {

	/**
	 * @since 17.5
	 */
	appID: string | null;

	/**
	 * @since 26.4
	 */
	prf: ASAuthorizationPublicKeyCredentialPRFAssertionInput | null;

	allowedCredentials: NSArray<ASAuthorizationPublicKeyCredentialDescriptor>; // inherited from ASAuthorizationPublicKeyCredentialAssertionRequest

	challenge: NSData; // inherited from ASAuthorizationPublicKeyCredentialAssertionRequest

	readonly clientData: ASPublicKeyCredentialClientData | null; // inherited from ASAuthorizationWebBrowserSecurityKeyPublicKeyCredentialAssertionRequest

	relyingPartyIdentifier: string; // inherited from ASAuthorizationPublicKeyCredentialAssertionRequest

	userVerificationPreference: string; // inherited from ASAuthorizationPublicKeyCredentialAssertionRequest

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ASAuthorizationSecurityKeyPublicKeyCredentialAssertionRequest.Initializers>);
}

export namespace ASAuthorizationSecurityKeyPublicKeyCredentialAssertionRequest {
	/** The initializer token objects ASAuthorizationSecurityKeyPublicKeyCredentialAssertionRequest answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 15.0
 */
export class ASAuthorizationSecurityKeyPublicKeyCredentialDescriptor extends NSObject implements ASAuthorizationPublicKeyCredentialDescriptor {

	transports: NSArray<string>;

	credentialID: NSData; // inherited from ASAuthorizationPublicKeyCredentialDescriptor

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { credentialID: NSData; transports: NSArray<string> | string[]; });

	constructor(args: interop.Args<{}, ASAuthorizationSecurityKeyPublicKeyCredentialDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithCredentialIDTransports(credentialID: NSData, allowedTransports: NSArray<string> | string[]): this;
}

export namespace ASAuthorizationSecurityKeyPublicKeyCredentialDescriptor {
	/** The initializer token objects ASAuthorizationSecurityKeyPublicKeyCredentialDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { credentialID: NSData; transports: NSArray<string> | string[]; };
}

/**
 * @since 15.0
 */
export var ASAuthorizationSecurityKeyPublicKeyCredentialDescriptorTransportBluetooth: string;

/**
 * @since 15.0
 */
export var ASAuthorizationSecurityKeyPublicKeyCredentialDescriptorTransportNFC: string;

/**
 * @since 15.0
 */
export var ASAuthorizationSecurityKeyPublicKeyCredentialDescriptorTransportUSB: string;

/**
 * @since 15.0
 */
export class ASAuthorizationSecurityKeyPublicKeyCredentialProvider extends NSObject implements ASAuthorizationProvider, ASAuthorizationWebBrowserSecurityKeyPublicKeyCredentialProvider {

	readonly relyingPartyIdentifier: string;

	constructor(o: { relyingPartyIdentifier: string; });

	constructor(args: interop.Args<{}, ASAuthorizationSecurityKeyPublicKeyCredentialProvider.Initializers>);

	createCredentialAssertionRequestWithChallenge(challenge: NSData): ASAuthorizationSecurityKeyPublicKeyCredentialAssertionRequest;

	createCredentialAssertionRequestWithClientData(clientData: ASPublicKeyCredentialClientData): ASAuthorizationSecurityKeyPublicKeyCredentialAssertionRequest;

	createCredentialRegistrationRequestWithChallengeDisplayNameNameUserID(challenge: NSData, displayName: string, name: string, userID: NSData): ASAuthorizationSecurityKeyPublicKeyCredentialRegistrationRequest;

	createCredentialRegistrationRequestWithClientDataDisplayNameNameUserID(clientData: ASPublicKeyCredentialClientData, displayName: string, name: string, userID: NSData): ASAuthorizationSecurityKeyPublicKeyCredentialRegistrationRequest;

	initWithRelyingPartyIdentifier(relyingPartyIdentifier: string): this;
}

export namespace ASAuthorizationSecurityKeyPublicKeyCredentialProvider {
	/** The initializer token objects ASAuthorizationSecurityKeyPublicKeyCredentialProvider answers to, for [interop.initializer.args]. */
	type Initializers = { relyingPartyIdentifier: string; };
}

/**
 * @since 15.0
 */
export class ASAuthorizationSecurityKeyPublicKeyCredentialRegistration extends NSObject implements ASAuthorizationPublicKeyCredentialRegistration {

	/**
	 * @since 26.4
	 */
	readonly prf: ASAuthorizationPublicKeyCredentialPRFRegistrationOutput | null;

	/**
	 * @since 17.5
	 */
	readonly transports: NSArray<string>;

	readonly credentialID: NSData; // inherited from ASPublicKeyCredential

	readonly rawAttestationObject: NSData | null; // inherited from ASAuthorizationPublicKeyCredentialRegistration

	readonly rawClientDataJSON: NSData; // inherited from ASPublicKeyCredential

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ASAuthorizationSecurityKeyPublicKeyCredentialRegistration.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace ASAuthorizationSecurityKeyPublicKeyCredentialRegistration {
	/** The initializer token objects ASAuthorizationSecurityKeyPublicKeyCredentialRegistration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 15.0
 */
export class ASAuthorizationSecurityKeyPublicKeyCredentialRegistrationRequest extends ASAuthorizationRequest implements ASAuthorizationPublicKeyCredentialRegistrationRequest, ASAuthorizationWebBrowserSecurityKeyPublicKeyCredentialRegistrationRequest {

	credentialParameters: NSArray<ASAuthorizationPublicKeyCredentialParameters>;

	excludedCredentials: NSArray<ASAuthorizationSecurityKeyPublicKeyCredentialDescriptor>;

	/**
	 * @since 26.4
	 */
	prf: ASAuthorizationPublicKeyCredentialPRFRegistrationInput | null;

	residentKeyPreference: string;

	attestationPreference: string; // inherited from ASAuthorizationPublicKeyCredentialRegistrationRequest

	challenge: NSData; // inherited from ASAuthorizationPublicKeyCredentialRegistrationRequest

	readonly clientData: ASPublicKeyCredentialClientData | null; // inherited from ASAuthorizationWebBrowserSecurityKeyPublicKeyCredentialRegistrationRequest

	displayName: string | null; // inherited from ASAuthorizationPublicKeyCredentialRegistrationRequest

	name: string; // inherited from ASAuthorizationPublicKeyCredentialRegistrationRequest

	readonly relyingPartyIdentifier: string; // inherited from ASAuthorizationPublicKeyCredentialRegistrationRequest

	userID: NSData; // inherited from ASAuthorizationPublicKeyCredentialRegistrationRequest

	userVerificationPreference: string; // inherited from ASAuthorizationPublicKeyCredentialRegistrationRequest

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ASAuthorizationSecurityKeyPublicKeyCredentialRegistrationRequest.Initializers>);
}

export namespace ASAuthorizationSecurityKeyPublicKeyCredentialRegistrationRequest {
	/** The initializer token objects ASAuthorizationSecurityKeyPublicKeyCredentialRegistrationRequest answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export class ASAuthorizationSingleSignOnCredential extends NSObject implements ASAuthorizationCredential {

	readonly accessToken: NSData | null;

	readonly authenticatedResponse: NSHTTPURLResponse | null;

	readonly authorizedScopes: NSArray<string>;

	readonly identityToken: NSData | null;

	/**
	 * @since 15.0
	 */
	readonly privateKeys: NSArray<any>;

	readonly state: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ASAuthorizationSingleSignOnCredential.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace ASAuthorizationSingleSignOnCredential {
	/** The initializer token objects ASAuthorizationSingleSignOnCredential answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export class ASAuthorizationSingleSignOnProvider extends NSObject implements ASAuthorizationProvider {

	static authorizationProviderWithIdentityProviderURL(url: NSURL): ASAuthorizationSingleSignOnProvider;

	readonly canPerformAuthorization: boolean;

	readonly url: NSURL;

	createRequest(): ASAuthorizationSingleSignOnRequest;
}

export namespace ASAuthorizationSingleSignOnProvider {
	/** The initializer token objects ASAuthorizationSingleSignOnProvider answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 13.0
 */
export class ASAuthorizationSingleSignOnRequest extends ASAuthorizationOpenIDRequest {

	authorizationOptions: NSArray<NSURLQueryItem>;

	/**
	 * @since 15.0
	 */
	userInterfaceEnabled: boolean;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ASAuthorizationSingleSignOnRequest.Initializers>);
}

export namespace ASAuthorizationSingleSignOnRequest {
	/** The initializer token objects ASAuthorizationSingleSignOnRequest answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 17.4
 */
export class ASAuthorizationWebBrowserPlatformPublicKeyCredential extends NSObject {

	readonly credentialID: NSData;

	/**
	 * @since 17.4
	 */
	readonly customTitle: string | null;

	readonly name: string;

	readonly providerName: string;

	readonly relyingParty: string;

	readonly userHandle: NSData;
}

export namespace ASAuthorizationWebBrowserPlatformPublicKeyCredential {
	/** The initializer token objects ASAuthorizationWebBrowserPlatformPublicKeyCredential answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.4
 */
export interface ASAuthorizationWebBrowserPlatformPublicKeyCredentialAssertionRequest {

	clientData: ASPublicKeyCredentialClientData | null;

	shouldShowHybridTransport: boolean;
}
export var ASAuthorizationWebBrowserPlatformPublicKeyCredentialAssertionRequest: {

	prototype: ASAuthorizationWebBrowserPlatformPublicKeyCredentialAssertionRequest;
};

/**
 * @since 17.4
 */
export interface ASAuthorizationWebBrowserPlatformPublicKeyCredentialProvider {

	createCredentialAssertionRequestWithClientData(clientData: ASPublicKeyCredentialClientData): ASAuthorizationPlatformPublicKeyCredentialAssertionRequest;

	createCredentialRegistrationRequestWithClientDataNameUserID(clientData: ASPublicKeyCredentialClientData, name: string, userID: NSData): ASAuthorizationPlatformPublicKeyCredentialRegistrationRequest;

	/**
	 * @since 18.0
	 */
	createCredentialRegistrationRequestWithClientDataNameUserIDRequestStyle(clientData: ASPublicKeyCredentialClientData, name: string, userID: NSData, requestStyle: ASAuthorizationPlatformPublicKeyCredentialRegistrationRequestStyle): ASAuthorizationPlatformPublicKeyCredentialRegistrationRequest;
}
export var ASAuthorizationWebBrowserPlatformPublicKeyCredentialProvider: {

	prototype: ASAuthorizationWebBrowserPlatformPublicKeyCredentialProvider;
};

/**
 * @since 17.4
 */
export interface ASAuthorizationWebBrowserPlatformPublicKeyCredentialRegistrationRequest {

	clientData: ASPublicKeyCredentialClientData | null;

	excludedCredentials: NSArray<ASAuthorizationPlatformPublicKeyCredentialDescriptor> | null;
}
export var ASAuthorizationWebBrowserPlatformPublicKeyCredentialRegistrationRequest: {

	prototype: ASAuthorizationWebBrowserPlatformPublicKeyCredentialRegistrationRequest;
};

/**
 * @since 17.4
 */
export class ASAuthorizationWebBrowserPublicKeyCredentialManager extends NSObject {

	readonly authorizationStateForPlatformCredentials: ASAuthorizationWebBrowserPublicKeyCredentialManagerAuthorizationState;

	/**
	 * @since 26.2
	 */
	static readonly isDeviceConfiguredForPasskeys: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ASAuthorizationWebBrowserPublicKeyCredentialManager.Initializers>);

	platformCredentialsForRelyingPartyCompletionHandler(relyingParty: string, completionHandler: (p1: NSArray<ASAuthorizationWebBrowserPlatformPublicKeyCredential>) => void): void;

	requestAuthorizationForPublicKeyCredentials(completionHandler: (p1: ASAuthorizationWebBrowserPublicKeyCredentialManagerAuthorizationState) => void): void;
}

export namespace ASAuthorizationWebBrowserPublicKeyCredentialManager {
	/** The initializer token objects ASAuthorizationWebBrowserPublicKeyCredentialManager answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const enum ASAuthorizationWebBrowserPublicKeyCredentialManagerAuthorizationState {

	Authorized = 0,

	Denied = 1,

	NotDetermined = 2
}

/**
 * @since 17.4
 */
export interface ASAuthorizationWebBrowserSecurityKeyPublicKeyCredentialAssertionRequest {

	clientData: ASPublicKeyCredentialClientData | null;
}
export var ASAuthorizationWebBrowserSecurityKeyPublicKeyCredentialAssertionRequest: {

	prototype: ASAuthorizationWebBrowserSecurityKeyPublicKeyCredentialAssertionRequest;
};

/**
 * @since 17.4
 */
export interface ASAuthorizationWebBrowserSecurityKeyPublicKeyCredentialProvider {

	createCredentialAssertionRequestWithClientData(clientData: ASPublicKeyCredentialClientData): ASAuthorizationSecurityKeyPublicKeyCredentialAssertionRequest;

	createCredentialRegistrationRequestWithClientDataDisplayNameNameUserID(clientData: ASPublicKeyCredentialClientData, displayName: string, name: string, userID: NSData): ASAuthorizationSecurityKeyPublicKeyCredentialRegistrationRequest;
}
export var ASAuthorizationWebBrowserSecurityKeyPublicKeyCredentialProvider: {

	prototype: ASAuthorizationWebBrowserSecurityKeyPublicKeyCredentialProvider;
};

/**
 * @since 17.4
 */
export interface ASAuthorizationWebBrowserSecurityKeyPublicKeyCredentialRegistrationRequest {

	clientData: ASPublicKeyCredentialClientData | null;
}
export var ASAuthorizationWebBrowserSecurityKeyPublicKeyCredentialRegistrationRequest: {

	prototype: ASAuthorizationWebBrowserSecurityKeyPublicKeyCredentialRegistrationRequest;
};

/**
 * @since 15.0
 */
export var ASCOSEAlgorithmIdentifierES256: number;

/**
 * @since 15.0
 */
export var ASCOSEEllipticCurveIdentifierP256: number;

/**
 * @since 17.0
 */
export interface ASCredentialIdentity extends NSObjectProtocol {

	rank: number;

	recordIdentifier: string | null;

	serviceIdentifier: ASCredentialServiceIdentifier;

	user: string;
}
export var ASCredentialIdentity: {

	prototype: ASCredentialIdentity;
};

/**
 * @since 12.0
 */
export class ASCredentialIdentityStore extends NSObject {

	static readonly sharedStore: ASCredentialIdentityStore;

	/**
	 * @since 17.4
	 */
	getCredentialIdentitiesForServiceCredentialIdentityTypesCompletionHandler(serviceIdentifier: ASCredentialServiceIdentifier | null, credentialIdentityTypes: ASCredentialIdentityTypes, completionHandler: (p1: NSArray<ASCredentialIdentity>) => void): void;

	getCredentialIdentityStoreStateWithCompletion(completion: (p1: ASCredentialIdentityStoreState) => void): void;

	removeAllCredentialIdentitiesWithCompletion(completion: (p1: boolean, p2: NSError | null) => void | null): void;

	/**
	 * @since 12.0
	 * @deprecated 17.0
	 */
	removeCredentialIdentitiesCompletion(credentialIdentities: NSArray<ASPasswordCredentialIdentity> | ASPasswordCredentialIdentity[], completion: (p1: boolean, p2: NSError | null) => void | null): void;

	/**
	 * @since 17.0
	 */
	removeCredentialIdentityEntriesCompletion(credentialIdentities: NSArray<ASCredentialIdentity> | ASCredentialIdentity[], completion: (p1: boolean, p2: NSError | null) => void | null): void;

	/**
	 * @since 12.0
	 * @deprecated 17.0
	 */
	replaceCredentialIdentitiesWithIdentitiesCompletion(newCredentialIdentities: NSArray<ASPasswordCredentialIdentity> | ASPasswordCredentialIdentity[], completion: (p1: boolean, p2: NSError | null) => void | null): void;

	/**
	 * @since 17.0
	 */
	replaceCredentialIdentityEntriesCompletion(newCredentialIdentities: NSArray<ASCredentialIdentity> | ASCredentialIdentity[], completion: (p1: boolean, p2: NSError | null) => void | null): void;

	/**
	 * @since 12.0
	 * @deprecated 17.0
	 */
	saveCredentialIdentitiesCompletion(credentialIdentities: NSArray<ASPasswordCredentialIdentity> | ASPasswordCredentialIdentity[], completion: (p1: boolean, p2: NSError | null) => void | null): void;

	/**
	 * @since 17.0
	 */
	saveCredentialIdentityEntriesCompletion(credentialIdentities: NSArray<ASCredentialIdentity> | ASCredentialIdentity[], completion: (p1: boolean, p2: NSError | null) => void | null): void;
}

export namespace ASCredentialIdentityStore {
	/** The initializer token objects ASCredentialIdentityStore answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 12.0
 */
export const enum ASCredentialIdentityStoreErrorCode {

	InternalError = 0,

	StoreDisabled = 1,

	StoreBusy = 2
}

/**
 * @since 12.0
 */
export var ASCredentialIdentityStoreErrorDomain: string;

/**
 * @since 12.0
 */
export class ASCredentialIdentityStoreState extends NSObject {

	readonly enabled: boolean;

	readonly supportsIncrementalUpdates: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ASCredentialIdentityStoreState.Initializers>);
}

export namespace ASCredentialIdentityStoreState {
	/** The initializer token objects ASCredentialIdentityStoreState answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 17.4
 */
export const enum ASCredentialIdentityTypes {

	All = 0,

	Password = 1,

	Passkey = 2,

	OneTimeCode = 4
}

/**
 * @since 12.0
 */
export class ASCredentialProviderExtensionContext extends NSExtensionContext {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ASCredentialProviderExtensionContext.Initializers>);

	/**
	 * @since 17.0
	 */
	completeAssertionRequestWithSelectedPasskeyCredentialCompletionHandler(credential: ASPasskeyAssertionCredential, completionHandler: (p1: boolean) => void | null): void;

	completeExtensionConfigurationRequest(): void;

	/**
	 * @since 26.2
	 */
	completeGeneratePasswordRequestWithResultsCompletionHandler(results: NSArray<ASGeneratedPassword> | ASGeneratedPassword[], completionHandler: (p1: boolean) => void | null): void;

	/**
	 * @since 18.0
	 */
	completeOneTimeCodeRequestWithSelectedCredentialCompletionHandler(credential: ASOneTimeCodeCredential, completionHandler: (p1: boolean) => void | null): void;

	/**
	 * @since 17.0
	 */
	completeRegistrationRequestWithSelectedPasskeyCredentialCompletionHandler(credential: ASPasskeyRegistrationCredential, completionHandler: (p1: boolean) => void | null): void;

	completeRequestWithSelectedCredentialCompletionHandler(credential: ASPasswordCredential, completionHandler: (p1: boolean) => void | null): void;

	/**
	 * @since 18.0
	 */
	completeRequestWithTextToInsertCompletionHandler(text: string, completionHandler: (p1: boolean) => void | null): void;

	/**
	 * @since 26.2
	 */
	completeSavePasswordRequestWithCompletionHandler(completionHandler: (p1: boolean) => void | null): void;
}

export namespace ASCredentialProviderExtensionContext {
	/** The initializer token objects ASCredentialProviderExtensionContext answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 12.0
 */
export class ASCredentialProviderViewController extends UIViewController {

	readonly extensionContext: ASCredentialProviderExtensionContext;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(args: interop.Args<{}, ASCredentialProviderViewController.Initializers>);

	/**
	 * @since 26.2
	 */
	performGeneratePasswordsRequestWithoutUserInteraction(generatePasswordsRequest: ASGeneratePasswordsRequest): void;

	/**
	 * @since 18.0
	 */
	performPasskeyRegistrationWithoutUserInteractionIfPossible(registrationRequest: ASPasskeyCredentialRequest): void;

	/**
	 * @since 26.2
	 */
	performSavePasswordRequestWithoutUserInteractionIfPossible(savePasswordRequest: ASSavePasswordRequest): void;

	prepareCredentialListForServiceIdentifiers(serviceIdentifiers: NSArray<ASCredentialServiceIdentifier> | ASCredentialServiceIdentifier[]): void;

	/**
	 * @since 17.0
	 */
	prepareCredentialListForServiceIdentifiersRequestParameters(serviceIdentifiers: NSArray<ASCredentialServiceIdentifier> | ASCredentialServiceIdentifier[], requestParameters: ASPasskeyCredentialRequestParameters): void;

	prepareInterfaceForExtensionConfiguration(): void;

	/**
	 * @since 26.2
	 */
	prepareInterfaceForGeneratePasswordsRequest(generatePasswordsRequest: ASGeneratePasswordsRequest): void;

	/**
	 * @since 17.0
	 */
	prepareInterfaceForPasskeyRegistration(registrationRequest: ASCredentialRequest): void;

	/**
	 * @since 26.2
	 */
	prepareInterfaceForSavePasswordRequest(savePasswordRequest: ASSavePasswordRequest): void;

	/**
	 * @since 18.0
	 */
	prepareInterfaceForUserChoosingTextToInsert(): void;

	/**
	 * @since 12.0
	 * @deprecated 17.0
	 */
	prepareInterfaceToProvideCredentialForIdentity(credentialIdentity: ASPasswordCredentialIdentity): void;

	/**
	 * @since 17.0
	 */
	prepareInterfaceToProvideCredentialForRequest(credentialRequest: ASCredentialRequest): void;

	/**
	 * @since 18.0
	 */
	prepareOneTimeCodeCredentialListForServiceIdentifiers(serviceIdentifiers: NSArray<ASCredentialServiceIdentifier> | ASCredentialServiceIdentifier[]): void;

	/**
	 * @since 12.0
	 * @deprecated 17.0
	 */
	provideCredentialWithoutUserInteractionForIdentity(credentialIdentity: ASPasswordCredentialIdentity): void;

	/**
	 * @since 17.0
	 */
	provideCredentialWithoutUserInteractionForRequest(credentialRequest: ASCredentialRequest): void;

	reportAllAcceptedPublicKeyCredentialsForRelyingPartyUserHandleAcceptedCredentialIDs(relyingParty: string, userHandle: NSData, acceptedCredentialIDs: NSArray<NSData> | NSData[]): void;

	reportPublicKeyCredentialUpdateForRelyingPartyUserHandleNewName(relyingParty: string, userHandle: NSData, newName: string): void;

	reportUnknownPublicKeyCredentialForRelyingPartyCredentialID(relyingParty: string, credentialID: NSData): void;

	reportUnusedPasswordCredentialForDomainUserName(domain: string, userName: string): void;
}

export namespace ASCredentialProviderViewController {
	/** The initializer token objects ASCredentialProviderViewController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { nibName: string | null; bundle: NSBundle | null; };
}

/**
 * @since 17.0
 */
export interface ASCredentialRequest extends NSCopying, NSObjectProtocol, NSSecureCoding {

	credentialIdentity: ASCredentialIdentity;

	type: ASCredentialRequestType;
}
export var ASCredentialRequest: {

	prototype: ASCredentialRequest;
};

/**
 * @since 17.0
 */
export const enum ASCredentialRequestType {

	Password = 0,

	PasskeyAssertion = 1,

	PasskeyRegistration = 2,

	OneTimeCode = 3
}

/**
 * @since 12.0
 */
export class ASCredentialServiceIdentifier extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 26.2
	 */
	readonly displayName: string | null;

	readonly identifier: string;

	readonly type: ASCredentialServiceIdentifierType;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { identifier: string; type: ASCredentialServiceIdentifierType; });

	/**
	 * @since 26.2
	 */
	constructor(o: { identifier: string; type: ASCredentialServiceIdentifierType; displayName: string; });

	constructor(args: interop.Args<{}, ASCredentialServiceIdentifier.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithIdentifierType(identifier: string, type: ASCredentialServiceIdentifierType): this;

	/**
	 * @since 26.2
	 */
	initWithIdentifierTypeDisplayName(identifier: string, type: ASCredentialServiceIdentifierType, displayName: string): this;
}

export namespace ASCredentialServiceIdentifier {
	/** The initializer token objects ASCredentialServiceIdentifier answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { identifier: string; type: ASCredentialServiceIdentifierType; } | { identifier: string; type: ASCredentialServiceIdentifierType; displayName: string; };
}

/**
 * @since 12.0
 */
export const enum ASCredentialServiceIdentifierType {

	Domain = 0,

	URL = 1,

	App = 2
}

/**
 * @since 12.0
 */
export const enum ASExtensionErrorCode {

	Failed = 0,

	UserCanceled = 1,

	UserInteractionRequired = 100,

	CredentialIdentityNotFound = 101,

	MatchedExcludedCredential = 102
}

/**
 * @since 12.0
 */
export var ASExtensionErrorDomain: string;

/**
 * @since 14.0
 */
export var ASExtensionLocalizedFailureReasonErrorKey: string;

/**
 * @since 26.2
 */
export class ASGeneratePasswordsRequest extends NSObject implements NSCopying, NSSecureCoding {

	readonly confirmPasswordFieldPasswordRules: string | null;

	readonly passwordFieldPasswordRules: string | null;

	readonly passwordRulesFromQuirks: string | null;

	readonly serviceIdentifier: ASCredentialServiceIdentifier;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { serviceIdentifier: ASCredentialServiceIdentifier; passwordFieldPasswordRules: string | null; confirmPasswordFieldPasswordRules: string | null; passwordRulesFromQuirks: string | null; });

	constructor(args: interop.Args<{}, ASGeneratePasswordsRequest.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithServiceIdentifierPasswordFieldPasswordRulesConfirmPasswordFieldPasswordRulesPasswordRulesFromQuirks(serviceIdentifier: ASCredentialServiceIdentifier, passwordFieldPasswordRules: string | null, confirmPasswordFieldPasswordRules: string | null, passwordRulesFromQuirks: string | null): this;
}

export namespace ASGeneratePasswordsRequest {
	/** The initializer token objects ASGeneratePasswordsRequest answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { serviceIdentifier: ASCredentialServiceIdentifier; passwordFieldPasswordRules: string | null; confirmPasswordFieldPasswordRules: string | null; passwordRulesFromQuirks: string | null; };
}

/**
 * @since 26.2
 */
export class ASGeneratedPassword extends NSObject implements NSCopying, NSSecureCoding {

	readonly kind: string;

	readonly localizedName: string;

	readonly value: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { kind: string; value: string; });

	constructor(args: interop.Args<{}, ASGeneratedPassword.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithKindValue(kind: string, value: string): this;
}

export namespace ASGeneratedPassword {
	/** The initializer token objects ASGeneratedPassword answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { kind: string; value: string; };
}

/**
 * @since 26.2
 */
export var ASGeneratedPasswordKindAlphanumeric: string;

/**
 * @since 26.2
 */
export var ASGeneratedPasswordKindPassphrase: string;

/**
 * @since 26.2
 */
export var ASGeneratedPasswordKindStrong: string;

/**
 * @since 18.0
 */
export class ASOneTimeCodeCredential extends NSObject implements ASAuthorizationCredential {

	static credentialWithCode(code: string): ASOneTimeCodeCredential;

	readonly code: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { code: string; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ASOneTimeCodeCredential.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCode(code: string): this;

	initWithCoder(coder: NSCoder): this;
}

export namespace ASOneTimeCodeCredential {
	/** The initializer token objects ASOneTimeCodeCredential answers to, for [interop.initializer.args]. */
	type Initializers = { code: string; } | { coder: NSCoder; };
}

/**
 * @since 18.0
 */
export class ASOneTimeCodeCredentialIdentity extends NSObject implements ASCredentialIdentity, NSCopying, NSSecureCoding {

	readonly label: string;

	rank: number; // inherited from ASCredentialIdentity

	readonly recordIdentifier: string | null; // inherited from ASCredentialIdentity

	readonly serviceIdentifier: ASCredentialServiceIdentifier; // inherited from ASCredentialIdentity

	readonly user: string; // inherited from ASCredentialIdentity

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { serviceIdentifier: ASCredentialServiceIdentifier; label: string; recordIdentifier: string | null; });

	constructor(args: interop.Args<{}, ASOneTimeCodeCredentialIdentity.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithServiceIdentifierLabelRecordIdentifier(serviceIdentifier: ASCredentialServiceIdentifier, label: string, recordIdentifier: string | null): this;
}

export namespace ASOneTimeCodeCredentialIdentity {
	/** The initializer token objects ASOneTimeCodeCredentialIdentity answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { serviceIdentifier: ASCredentialServiceIdentifier; label: string; recordIdentifier: string | null; };
}

/**
 * @since 18.0
 */
export class ASOneTimeCodeCredentialRequest extends NSObject implements ASCredentialRequest {

	readonly credentialIdentity: ASCredentialIdentity; // inherited from ASCredentialRequest

	readonly type: ASCredentialRequestType; // inherited from ASCredentialRequest

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { credentialIdentity: ASOneTimeCodeCredentialIdentity; });

	constructor(args: interop.Args<{}, ASOneTimeCodeCredentialRequest.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithCredentialIdentity(credentialIdentity: ASOneTimeCodeCredentialIdentity): this;
}

export namespace ASOneTimeCodeCredentialRequest {
	/** The initializer token objects ASOneTimeCodeCredentialRequest answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { credentialIdentity: ASOneTimeCodeCredentialIdentity; };
}

/**
 * @since 17.0
 */
export class ASPasskeyAssertionCredential extends NSObject implements ASAuthorizationCredential {

	static credentialWithUserHandleRelyingPartySignatureClientDataHashAuthenticatorDataCredentialID(userHandle: NSData, relyingParty: string, signature: NSData, clientDataHash: NSData, authenticatorData: NSData, credentialID: NSData): ASPasskeyAssertionCredential;

	readonly authenticatorData: NSData;

	readonly clientDataHash: NSData;

	readonly credentialID: NSData;

	/**
	 * @since 18.0
	 */
	extensionOutput: ASPasskeyAssertionCredentialExtensionOutput | null;

	readonly relyingParty: string;

	readonly signature: NSData;

	readonly userHandle: NSData;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { userHandle: NSData; relyingParty: string; signature: NSData; clientDataHash: NSData; authenticatorData: NSData; credentialID: NSData; });

	/**
	 * @since 18.0
	 */
	constructor(o: { userHandle: NSData; relyingParty: string; signature: NSData; clientDataHash: NSData; authenticatorData: NSData; credentialID: NSData; extensionOutput: ASPasskeyAssertionCredentialExtensionOutput | null; });

	constructor(args: interop.Args<{}, ASPasskeyAssertionCredential.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithUserHandleRelyingPartySignatureClientDataHashAuthenticatorDataCredentialID(userHandle: NSData, relyingParty: string, signature: NSData, clientDataHash: NSData, authenticatorData: NSData, credentialID: NSData): this;

	/**
	 * @since 18.0
	 */
	initWithUserHandleRelyingPartySignatureClientDataHashAuthenticatorDataCredentialIDExtensionOutput(userHandle: NSData, relyingParty: string, signature: NSData, clientDataHash: NSData, authenticatorData: NSData, credentialID: NSData, extensionOutput: ASPasskeyAssertionCredentialExtensionOutput | null): this;
}

export namespace ASPasskeyAssertionCredential {
	/** The initializer token objects ASPasskeyAssertionCredential answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { userHandle: NSData; relyingParty: string; signature: NSData; clientDataHash: NSData; authenticatorData: NSData; credentialID: NSData; } | { userHandle: NSData; relyingParty: string; signature: NSData; clientDataHash: NSData; authenticatorData: NSData; credentialID: NSData; extensionOutput: ASPasskeyAssertionCredentialExtensionOutput | null; };
}

/**
 * @since 18.0
 */
export class ASPasskeyAssertionCredentialExtensionInput extends NSObject implements NSCopying, NSSecureCoding {

	readonly largeBlob: ASAuthorizationPublicKeyCredentialLargeBlobAssertionInput | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ASPasskeyAssertionCredentialExtensionInput.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace ASPasskeyAssertionCredentialExtensionInput {
	/** The initializer token objects ASPasskeyAssertionCredentialExtensionInput answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 18.0
 */
export class ASPasskeyAssertionCredentialExtensionOutput extends NSObject implements NSCopying, NSSecureCoding {

	readonly largeBlobAssertionOutput: ASAuthorizationPublicKeyCredentialLargeBlobAssertionOutput | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { largeBlobOutput: ASAuthorizationPublicKeyCredentialLargeBlobAssertionOutput | null; });

	constructor(args: interop.Args<{}, ASPasskeyAssertionCredentialExtensionOutput.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithLargeBlobOutput(largeBlob: ASAuthorizationPublicKeyCredentialLargeBlobAssertionOutput | null): this;
}

export namespace ASPasskeyAssertionCredentialExtensionOutput {
	/** The initializer token objects ASPasskeyAssertionCredentialExtensionOutput answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { largeBlobOutput: ASAuthorizationPublicKeyCredentialLargeBlobAssertionOutput | null; };
}

/**
 * @since 17.0
 */
export class ASPasskeyCredentialIdentity extends NSObject implements ASCredentialIdentity, NSCopying, NSSecureCoding {

	static identityWithRelyingPartyIdentifierUserNameCredentialIDUserHandleRecordIdentifier(relyingPartyIdentifier: string, userName: string, credentialID: NSData, userHandle: NSData, recordIdentifier: string | null): ASPasskeyCredentialIdentity;

	readonly credentialID: NSData;

	readonly relyingPartyIdentifier: string;

	readonly userHandle: NSData;

	readonly userName: string;

	rank: number; // inherited from ASCredentialIdentity

	readonly recordIdentifier: string | null; // inherited from ASCredentialIdentity

	readonly serviceIdentifier: ASCredentialServiceIdentifier; // inherited from ASCredentialIdentity

	readonly user: string; // inherited from ASCredentialIdentity

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { relyingPartyIdentifier: string; userName: string; credentialID: NSData; userHandle: NSData; recordIdentifier: string | null; });

	constructor(args: interop.Args<{}, ASPasskeyCredentialIdentity.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithRelyingPartyIdentifierUserNameCredentialIDUserHandleRecordIdentifier(relyingPartyIdentifier: string, userName: string, credentialID: NSData, userHandle: NSData, recordIdentifier: string | null): this;
}

export namespace ASPasskeyCredentialIdentity {
	/** The initializer token objects ASPasskeyCredentialIdentity answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { relyingPartyIdentifier: string; userName: string; credentialID: NSData; userHandle: NSData; recordIdentifier: string | null; };
}

/**
 * @since 17.0
 */
export class ASPasskeyCredentialRequest extends NSObject implements ASCredentialRequest {

	static requestWithCredentialIdentityClientDataHashUserVerificationPreferenceSupportedAlgorithms(credentialIdentity: ASPasskeyCredentialIdentity, clientDataHash: NSData, userVerificationPreference: string, supportedAlgorithms: NSArray<number> | number[]): ASPasskeyCredentialRequest;

	/**
	 * @since 18.0
	 */
	readonly assertionExtensionInput: ASPasskeyAssertionCredentialExtensionInput | null;

	readonly clientDataHash: NSData;

	/**
	 * @since 18.0
	 */
	readonly excludedCredentials: NSArray<ASAuthorizationPlatformPublicKeyCredentialDescriptor> | null;

	/**
	 * @since 18.0
	 */
	readonly registrationExtensionInput: ASPasskeyRegistrationCredentialExtensionInput | null;

	readonly supportedAlgorithms: NSArray<number>;

	userVerificationPreference: string;

	readonly credentialIdentity: ASCredentialIdentity; // inherited from ASCredentialRequest

	readonly type: ASCredentialRequestType; // inherited from ASCredentialRequest

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { credentialIdentity: ASPasskeyCredentialIdentity; clientDataHash: NSData; userVerificationPreference: string; supportedAlgorithms: NSArray<number> | number[]; });

	/**
	 * @since 18.0
	 */
	constructor(o: { credentialIdentity: ASPasskeyCredentialIdentity; clientDataHash: NSData; userVerificationPreference: string; supportedAlgorithms: NSArray<number> | number[]; assertionExtensionInput: ASPasskeyAssertionCredentialExtensionInput | null; });

	/**
	 * @since 18.0
	 */
	constructor(o: { credentialIdentity: ASPasskeyCredentialIdentity; clientDataHash: NSData; userVerificationPreference: string; supportedAlgorithms: NSArray<number> | number[]; registrationExtensionInput: ASPasskeyRegistrationCredentialExtensionInput | null; });

	constructor(args: interop.Args<{}, ASPasskeyCredentialRequest.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithCredentialIdentityClientDataHashUserVerificationPreferenceSupportedAlgorithms(credentialIdentity: ASPasskeyCredentialIdentity, clientDataHash: NSData, userVerificationPreference: string, supportedAlgorithms: NSArray<number> | number[]): this;

	/**
	 * @since 18.0
	 */
	initWithCredentialIdentityClientDataHashUserVerificationPreferenceSupportedAlgorithmsAssertionExtensionInput(credentialIdentity: ASPasskeyCredentialIdentity, clientDataHash: NSData, userVerificationPreference: string, supportedAlgorithms: NSArray<number> | number[], assertionExtensionInput: ASPasskeyAssertionCredentialExtensionInput | null): this;

	/**
	 * @since 18.0
	 */
	initWithCredentialIdentityClientDataHashUserVerificationPreferenceSupportedAlgorithmsRegistrationExtensionInput(credentialIdentity: ASPasskeyCredentialIdentity, clientDataHash: NSData, userVerificationPreference: string, supportedAlgorithms: NSArray<number> | number[], registrationExtensionInput: ASPasskeyRegistrationCredentialExtensionInput | null): this;
}

export namespace ASPasskeyCredentialRequest {
	/** The initializer token objects ASPasskeyCredentialRequest answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { credentialIdentity: ASPasskeyCredentialIdentity; clientDataHash: NSData; userVerificationPreference: string; supportedAlgorithms: NSArray<number> | number[]; } | { credentialIdentity: ASPasskeyCredentialIdentity; clientDataHash: NSData; userVerificationPreference: string; supportedAlgorithms: NSArray<number> | number[]; assertionExtensionInput: ASPasskeyAssertionCredentialExtensionInput | null; } | { credentialIdentity: ASPasskeyCredentialIdentity; clientDataHash: NSData; userVerificationPreference: string; supportedAlgorithms: NSArray<number> | number[]; registrationExtensionInput: ASPasskeyRegistrationCredentialExtensionInput | null; };
}

/**
 * @since 17.0
 */
export class ASPasskeyCredentialRequestParameters extends NSObject implements NSCopying, NSSecureCoding {

	readonly allowedCredentials: NSArray<NSData>;

	readonly clientDataHash: NSData;

	/**
	 * @since 18.0
	 */
	readonly extensionInput: ASPasskeyAssertionCredentialExtensionInput | null;

	readonly relyingPartyIdentifier: string;

	readonly userVerificationPreference: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ASPasskeyCredentialRequestParameters.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace ASPasskeyCredentialRequestParameters {
	/** The initializer token objects ASPasskeyCredentialRequestParameters answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 17.0
 */
export class ASPasskeyRegistrationCredential extends NSObject implements ASAuthorizationCredential {

	static credentialWithRelyingPartyClientDataHashCredentialIDAttestationObject(relyingParty: string, clientDataHash: NSData, credentialID: NSData, attestationObject: NSData): ASPasskeyRegistrationCredential;

	readonly attestationObject: NSData;

	readonly clientDataHash: NSData;

	readonly credentialID: NSData;

	/**
	 * @since 18.0
	 */
	extensionOutput: ASPasskeyRegistrationCredentialExtensionOutput | null;

	readonly relyingParty: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { relyingParty: string; clientDataHash: NSData; credentialID: NSData; attestationObject: NSData; });

	/**
	 * @since 18.0
	 */
	constructor(o: { relyingParty: string; clientDataHash: NSData; credentialID: NSData; attestationObject: NSData; extensionOutput: ASPasskeyRegistrationCredentialExtensionOutput | null; });

	constructor(args: interop.Args<{}, ASPasskeyRegistrationCredential.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithRelyingPartyClientDataHashCredentialIDAttestationObject(relyingParty: string, clientDataHash: NSData, credentialID: NSData, attestationObject: NSData): this;

	/**
	 * @since 18.0
	 */
	initWithRelyingPartyClientDataHashCredentialIDAttestationObjectExtensionOutput(relyingParty: string, clientDataHash: NSData, credentialID: NSData, attestationObject: NSData, extensionOutput: ASPasskeyRegistrationCredentialExtensionOutput | null): this;
}

export namespace ASPasskeyRegistrationCredential {
	/** The initializer token objects ASPasskeyRegistrationCredential answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { relyingParty: string; clientDataHash: NSData; credentialID: NSData; attestationObject: NSData; } | { relyingParty: string; clientDataHash: NSData; credentialID: NSData; attestationObject: NSData; extensionOutput: ASPasskeyRegistrationCredentialExtensionOutput | null; };
}

/**
 * @since 18.0
 */
export class ASPasskeyRegistrationCredentialExtensionInput extends NSObject implements NSCopying, NSSecureCoding {

	readonly largeBlob: ASAuthorizationPublicKeyCredentialLargeBlobRegistrationInput | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ASPasskeyRegistrationCredentialExtensionInput.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace ASPasskeyRegistrationCredentialExtensionInput {
	/** The initializer token objects ASPasskeyRegistrationCredentialExtensionInput answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 18.0
 */
export class ASPasskeyRegistrationCredentialExtensionOutput extends NSObject implements NSCopying, NSSecureCoding {

	readonly largeBlobRegistrationOutput: ASAuthorizationPublicKeyCredentialLargeBlobRegistrationOutput | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { largeBlobOutput: ASAuthorizationPublicKeyCredentialLargeBlobRegistrationOutput | null; });

	constructor(args: interop.Args<{}, ASPasskeyRegistrationCredentialExtensionOutput.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithLargeBlobOutput(largeBlob: ASAuthorizationPublicKeyCredentialLargeBlobRegistrationOutput | null): this;
}

export namespace ASPasskeyRegistrationCredentialExtensionOutput {
	/** The initializer token objects ASPasskeyRegistrationCredentialExtensionOutput answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { largeBlobOutput: ASAuthorizationPublicKeyCredentialLargeBlobRegistrationOutput | null; };
}

/**
 * @since 12.0
 */
export class ASPasswordCredential extends NSObject implements ASAuthorizationCredential {

	static credentialWithUserPassword(user: string, password: string): ASPasswordCredential;

	readonly password: string;

	readonly user: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { user: string; password: string; });

	constructor(args: interop.Args<{}, ASPasswordCredential.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithUserPassword(user: string, password: string): this;
}

export namespace ASPasswordCredential {
	/** The initializer token objects ASPasswordCredential answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { user: string; password: string; };
}

/**
 * @since 12.0
 */
export class ASPasswordCredentialIdentity extends NSObject implements ASCredentialIdentity, NSCopying, NSSecureCoding {

	static identityWithServiceIdentifierUserRecordIdentifier(serviceIdentifier: ASCredentialServiceIdentifier, user: string, recordIdentifier: string | null): ASPasswordCredentialIdentity;

	rank: number; // inherited from ASCredentialIdentity

	readonly recordIdentifier: string | null; // inherited from ASCredentialIdentity

	readonly serviceIdentifier: ASCredentialServiceIdentifier; // inherited from ASCredentialIdentity

	readonly user: string; // inherited from ASCredentialIdentity

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { serviceIdentifier: ASCredentialServiceIdentifier; user: string; recordIdentifier: string | null; });

	constructor(args: interop.Args<{}, ASPasswordCredentialIdentity.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithServiceIdentifierUserRecordIdentifier(serviceIdentifier: ASCredentialServiceIdentifier, user: string, recordIdentifier: string | null): this;
}

export namespace ASPasswordCredentialIdentity {
	/** The initializer token objects ASPasswordCredentialIdentity answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { serviceIdentifier: ASCredentialServiceIdentifier; user: string; recordIdentifier: string | null; };
}

/**
 * @since 17.0
 */
export class ASPasswordCredentialRequest extends NSObject implements ASCredentialRequest {

	static requestWithCredentialIdentity(credentialIdentity: ASPasswordCredentialIdentity): ASPasswordCredentialRequest;

	readonly credentialIdentity: ASCredentialIdentity; // inherited from ASCredentialRequest

	readonly type: ASCredentialRequestType; // inherited from ASCredentialRequest

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { credentialIdentity: ASPasswordCredentialIdentity; });

	constructor(args: interop.Args<{}, ASPasswordCredentialRequest.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithCredentialIdentity(credentialIdentity: ASPasswordCredentialIdentity): this;
}

export namespace ASPasswordCredentialRequest {
	/** The initializer token objects ASPasswordCredentialRequest answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { credentialIdentity: ASPasswordCredentialIdentity; };
}

/**
 * @since 15.0
 */
export interface ASPublicKeyCredential extends ASAuthorizationCredential {

	credentialID: NSData;

	rawClientDataJSON: NSData;
}
export var ASPublicKeyCredential: {

	prototype: ASPublicKeyCredential;
};

/**
 * @since 17.4
 */
export class ASPublicKeyCredentialClientData extends NSObject {

	challenge: NSData;

	crossOrigin: ASPublicKeyCredentialClientDataCrossOriginValue;

	origin: string;

	topOrigin: string | null;

	constructor(o: { challenge: NSData; origin: string; });

	constructor(args: interop.Args<{}, ASPublicKeyCredentialClientData.Initializers>);

	initWithChallengeOrigin(challenge: NSData, origin: string): this;
}

export namespace ASPublicKeyCredentialClientData {
	/** The initializer token objects ASPublicKeyCredentialClientData answers to, for [interop.initializer.args]. */
	type Initializers = { challenge: NSData; origin: string; };
}

export const enum ASPublicKeyCredentialClientDataCrossOriginValue {

	NotSet = 0,

	CrossOrigin = 1,

	SameOriginWithAncestors = 2
}

/**
 * @since 26.2
 */
export class ASSavePasswordRequest extends NSObject implements NSCopying, NSSecureCoding {

	readonly credential: ASPasswordCredential;

	readonly event: ASSavePasswordRequestEvent;

	readonly passwordKind: string | null;

	readonly serviceIdentifier: ASCredentialServiceIdentifier;

	readonly sessionID: string;

	readonly title: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { serviceIdentifier: ASCredentialServiceIdentifier; credential: ASPasswordCredential; sessionID: string; event: ASSavePasswordRequestEvent; });

	constructor(o: { serviceIdentifier: ASCredentialServiceIdentifier; credential: ASPasswordCredential; sessionID: string; event: ASSavePasswordRequestEvent; passwordKind: string | null; });

	constructor(o: { serviceIdentifier: ASCredentialServiceIdentifier; credential: ASPasswordCredential; title: string | null; sessionID: string; event: ASSavePasswordRequestEvent; });

	constructor(o: { serviceIdentifier: ASCredentialServiceIdentifier; credential: ASPasswordCredential; title: string | null; sessionID: string; event: ASSavePasswordRequestEvent; passwordKind: string | null; });

	constructor(args: interop.Args<{}, ASSavePasswordRequest.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithServiceIdentifierCredentialSessionIDEvent(serviceIdentifier: ASCredentialServiceIdentifier, credential: ASPasswordCredential, sessionID: string, event: ASSavePasswordRequestEvent): this;

	initWithServiceIdentifierCredentialSessionIDEventPasswordKind(serviceIdentifier: ASCredentialServiceIdentifier, credential: ASPasswordCredential, sessionID: string, event: ASSavePasswordRequestEvent, passwordKind: string | null): this;

	initWithServiceIdentifierCredentialTitleSessionIDEvent(serviceIdentifier: ASCredentialServiceIdentifier, credential: ASPasswordCredential, title: string | null, sessionID: string, event: ASSavePasswordRequestEvent): this;

	initWithServiceIdentifierCredentialTitleSessionIDEventPasswordKind(serviceIdentifier: ASCredentialServiceIdentifier, credential: ASPasswordCredential, title: string | null, sessionID: string, event: ASSavePasswordRequestEvent, passwordKind: string | null): this;
}

export namespace ASSavePasswordRequest {
	/** The initializer token objects ASSavePasswordRequest answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { serviceIdentifier: ASCredentialServiceIdentifier; credential: ASPasswordCredential; sessionID: string; event: ASSavePasswordRequestEvent; } | { serviceIdentifier: ASCredentialServiceIdentifier; credential: ASPasswordCredential; sessionID: string; event: ASSavePasswordRequestEvent; passwordKind: string | null; } | { serviceIdentifier: ASCredentialServiceIdentifier; credential: ASPasswordCredential; title: string | null; sessionID: string; event: ASSavePasswordRequestEvent; } | { serviceIdentifier: ASCredentialServiceIdentifier; credential: ASPasswordCredential; title: string | null; sessionID: string; event: ASSavePasswordRequestEvent; passwordKind: string | null; };
}

/**
 * @since 26.2
 */
export const enum ASSavePasswordRequestEvent {

	UserInitiated = 0,

	FormDidDisappear = 1,

	GeneratedPasswordFilled = 2
}

/**
 * @since 17.0
 */
export class ASSettingsHelper extends NSObject {

	static openCredentialProviderAppSettingsWithCompletionHandler(completionHandler: (p1: NSError | null) => void | null): void;

	static openVerificationCodeAppSettingsWithCompletionHandler(completionHandler: (p1: NSError | null) => void | null): void;

	/**
	 * @since 18.0
	 */
	static requestToTurnOnCredentialProviderExtensionWithCompletionHandler(completionHandler: (p1: boolean) => void): void;
}

export namespace ASSettingsHelper {
	/** The initializer token objects ASSettingsHelper answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.0
 */
export const enum ASUserAgeRange {

	Unknown = 0,

	Child = 1,

	NotChild = 2
}

export const enum ASUserDetectionStatus {

	Unsupported = 0,

	Unknown = 1,

	LikelyReal = 2
}

/**
 * @since 13.0
 */
export interface ASWebAuthenticationPresentationContextProviding extends NSObjectProtocol {

	presentationAnchorForWebAuthenticationSession(session: ASWebAuthenticationSession): UIWindow;
}
export var ASWebAuthenticationPresentationContextProviding: {

	prototype: ASWebAuthenticationPresentationContextProviding;
};

/**
 * @since 12.0
 */
export class ASWebAuthenticationSession extends NSObject {

	/**
	 * @since 17.4
	 */
	additionalHeaderFields: NSDictionary<string, string> | null;

	/**
	 * @since 13.4
	 */
	readonly canStart: boolean;

	/**
	 * @since 13.0
	 */
	prefersEphemeralWebBrowserSession: boolean;

	/**
	 * @since 13.0
	 */
	presentationContextProvider: ASWebAuthenticationPresentationContextProviding | null;

	/**
	 * @since 17.4
	 */
	constructor(o: { URL: NSURL; callback: ASWebAuthenticationSessionCallback; completionHandler: (p1: NSURL | null, p2: NSError | null) => void; });

	/**
	 * @since 12.0
	 * @deprecated 100000
	 */
	constructor(o: { URL: NSURL; callbackURLScheme: string | null; completionHandler: (p1: NSURL | null, p2: NSError | null) => void; });

	constructor(args: interop.Args<{}, ASWebAuthenticationSession.Initializers>);

	cancel(): void;

	/**
	 * @since 17.4
	 */
	initWithURLCallbackCompletionHandler(URL: NSURL, callback: ASWebAuthenticationSessionCallback, completionHandler: (p1: NSURL | null, p2: NSError | null) => void): this;

	/**
	 * @since 12.0
	 * @deprecated 100000
	 */
	initWithURLCallbackURLSchemeCompletionHandler(URL: NSURL, callbackURLScheme: string | null, completionHandler: (p1: NSURL | null, p2: NSError | null) => void): this;

	start(): boolean;
}

export namespace ASWebAuthenticationSession {
	/** The initializer token objects ASWebAuthenticationSession answers to, for [interop.initializer.args]. */
	type Initializers = { URL: NSURL; callback: ASWebAuthenticationSessionCallback; completionHandler: (p1: NSURL | null, p2: NSError | null) => void; } | { URL: NSURL; callbackURLScheme: string | null; completionHandler: (p1: NSURL | null, p2: NSError | null) => void; };
}

/**
 * @since 17.4
 */
export class ASWebAuthenticationSessionCallback extends NSObject {

	static callbackWithCustomScheme(customScheme: string): ASWebAuthenticationSessionCallback;

	static callbackWithHTTPSHostPath(host: string, path: string): ASWebAuthenticationSessionCallback;

	matchesURL(url: NSURL): boolean;
}

export namespace ASWebAuthenticationSessionCallback {
	/** The initializer token objects ASWebAuthenticationSessionCallback answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 12.0
 */
export const enum ASWebAuthenticationSessionErrorCode {

	CanceledLogin = 1,

	PresentationContextNotProvided = 2,

	PresentationContextInvalid = 3
}

/**
 * @since 12.0
 */
export var ASWebAuthenticationSessionErrorDomain: string;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/AuthenticationServices": typeof import("ns:native/ios/AuthenticationServices");
	}
}

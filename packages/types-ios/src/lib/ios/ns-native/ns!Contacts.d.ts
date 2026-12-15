/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/Contacts" {
import type * as interop from "ns:interop";
import { NSArray, NSAttributedString, NSCoder, NSComparisonResult, NSCopying, NSData, NSDateComponents, NSDictionary, NSEnumerator, NSError, NSFormatter, NSItemProviderReading, NSItemProviderRepresentationVisibility, NSItemProviderWriting, NSMutableCopying, NSPredicate, NSProgress, NSSecureCoding } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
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
 * @since 9.0
 */
export const enum CNAuthorizationStatus {

	NotDetermined = 0,

	Restricted = 1,

	Denied = 2,

	Authorized = 3,

	Limited = 4
}

/**
 * @since 13.0
 */
export class CNChangeHistoryAddContactEvent extends CNChangeHistoryEvent {

	readonly contact: CNContact;

	readonly containerIdentifier: string | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CNChangeHistoryAddContactEvent.Initializers>);
}

export namespace CNChangeHistoryAddContactEvent {
	/** The initializer token objects CNChangeHistoryAddContactEvent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export class CNChangeHistoryAddGroupEvent extends CNChangeHistoryEvent {

	readonly containerIdentifier: string;

	readonly group: CNGroup;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CNChangeHistoryAddGroupEvent.Initializers>);
}

export namespace CNChangeHistoryAddGroupEvent {
	/** The initializer token objects CNChangeHistoryAddGroupEvent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export class CNChangeHistoryAddMemberToGroupEvent extends CNChangeHistoryEvent {

	readonly group: CNGroup;

	readonly member: CNContact;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CNChangeHistoryAddMemberToGroupEvent.Initializers>);
}

export namespace CNChangeHistoryAddMemberToGroupEvent {
	/** The initializer token objects CNChangeHistoryAddMemberToGroupEvent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export class CNChangeHistoryAddSubgroupToGroupEvent extends CNChangeHistoryEvent {

	readonly group: CNGroup;

	readonly subgroup: CNGroup;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CNChangeHistoryAddSubgroupToGroupEvent.Initializers>);
}

export namespace CNChangeHistoryAddSubgroupToGroupEvent {
	/** The initializer token objects CNChangeHistoryAddSubgroupToGroupEvent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export class CNChangeHistoryDeleteContactEvent extends CNChangeHistoryEvent {

	readonly contactIdentifier: string;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CNChangeHistoryDeleteContactEvent.Initializers>);
}

export namespace CNChangeHistoryDeleteContactEvent {
	/** The initializer token objects CNChangeHistoryDeleteContactEvent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export class CNChangeHistoryDeleteGroupEvent extends CNChangeHistoryEvent {

	readonly groupIdentifier: string;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CNChangeHistoryDeleteGroupEvent.Initializers>);
}

export namespace CNChangeHistoryDeleteGroupEvent {
	/** The initializer token objects CNChangeHistoryDeleteGroupEvent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export class CNChangeHistoryDropEverythingEvent extends CNChangeHistoryEvent {

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CNChangeHistoryDropEverythingEvent.Initializers>);
}

export namespace CNChangeHistoryDropEverythingEvent {
	/** The initializer token objects CNChangeHistoryDropEverythingEvent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export class CNChangeHistoryEvent extends NSObject implements NSCopying, NSSecureCoding {

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CNChangeHistoryEvent.Initializers>);

	acceptEventVisitor(visitor: CNChangeHistoryEventVisitor): void;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CNChangeHistoryEvent {
	/** The initializer token objects CNChangeHistoryEvent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export interface CNChangeHistoryEventVisitor extends NSObjectProtocol {

	visitAddContactEvent(event: CNChangeHistoryAddContactEvent): void;

	visitAddGroupEvent?(event: CNChangeHistoryAddGroupEvent): void;

	visitAddMemberToGroupEvent?(event: CNChangeHistoryAddMemberToGroupEvent): void;

	visitAddSubgroupToGroupEvent?(event: CNChangeHistoryAddSubgroupToGroupEvent): void;

	visitDeleteContactEvent(event: CNChangeHistoryDeleteContactEvent): void;

	visitDeleteGroupEvent?(event: CNChangeHistoryDeleteGroupEvent): void;

	visitDropEverythingEvent(event: CNChangeHistoryDropEverythingEvent): void;

	visitRemoveMemberFromGroupEvent?(event: CNChangeHistoryRemoveMemberFromGroupEvent): void;

	visitRemoveSubgroupFromGroupEvent?(event: CNChangeHistoryRemoveSubgroupFromGroupEvent): void;

	visitUpdateContactEvent(event: CNChangeHistoryUpdateContactEvent): void;

	visitUpdateGroupEvent?(event: CNChangeHistoryUpdateGroupEvent): void;
}
export var CNChangeHistoryEventVisitor: {

	prototype: CNChangeHistoryEventVisitor;
};

/**
 * @since 13.0
 */
export class CNChangeHistoryFetchRequest extends CNFetchRequest implements NSSecureCoding {

	additionalContactKeyDescriptors: NSArray<CNKeyDescriptor> | null;

	excludedTransactionAuthors: NSArray<string> | null;

	includeGroupChanges: boolean;

	mutableObjects: boolean;

	shouldUnifyResults: boolean;

	startingToken: NSData | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CNChangeHistoryFetchRequest.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CNChangeHistoryFetchRequest {
	/** The initializer token objects CNChangeHistoryFetchRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export class CNChangeHistoryRemoveMemberFromGroupEvent extends CNChangeHistoryEvent {

	readonly group: CNGroup;

	readonly member: CNContact;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CNChangeHistoryRemoveMemberFromGroupEvent.Initializers>);
}

export namespace CNChangeHistoryRemoveMemberFromGroupEvent {
	/** The initializer token objects CNChangeHistoryRemoveMemberFromGroupEvent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export class CNChangeHistoryRemoveSubgroupFromGroupEvent extends CNChangeHistoryEvent {

	readonly group: CNGroup;

	readonly subgroup: CNGroup;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CNChangeHistoryRemoveSubgroupFromGroupEvent.Initializers>);
}

export namespace CNChangeHistoryRemoveSubgroupFromGroupEvent {
	/** The initializer token objects CNChangeHistoryRemoveSubgroupFromGroupEvent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export class CNChangeHistoryUpdateContactEvent extends CNChangeHistoryEvent {

	readonly contact: CNContact;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CNChangeHistoryUpdateContactEvent.Initializers>);
}

export namespace CNChangeHistoryUpdateContactEvent {
	/** The initializer token objects CNChangeHistoryUpdateContactEvent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export class CNChangeHistoryUpdateGroupEvent extends CNChangeHistoryEvent {

	readonly group: CNGroup;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CNChangeHistoryUpdateGroupEvent.Initializers>);
}

export namespace CNChangeHistoryUpdateGroupEvent {
	/** The initializer token objects CNChangeHistoryUpdateGroupEvent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 9.0
 */
export class CNContact extends NSObject implements NSCopying, NSItemProviderReading, NSItemProviderWriting, NSMutableCopying, NSSecureCoding {

	static comparatorForNameSortOrder(sortOrder: CNContactSortOrder): (p1: any, p2: any) => NSComparisonResult;

	static descriptorForAllComparatorKeys(): CNKeyDescriptor;

	static itemProviderVisibilityForRepresentationWithTypeIdentifier(typeIdentifier: string): NSItemProviderRepresentationVisibility;

	static localizedStringForKey(key: string): string;

	static objectWithItemProviderDataTypeIdentifierError(data: NSData, typeIdentifier: string, error?: interop.Reference<NSError>): CNContact;

	static predicateForContactsInContainerWithIdentifier(containerIdentifier: string): NSPredicate;

	static predicateForContactsInGroupWithIdentifier(groupIdentifier: string): NSPredicate;

	/**
	 * @since 11.0
	 */
	static predicateForContactsMatchingEmailAddress(emailAddress: string): NSPredicate;

	static predicateForContactsMatchingName(name: string): NSPredicate;

	/**
	 * @since 11.0
	 */
	static predicateForContactsMatchingPhoneNumber(phoneNumber: CNPhoneNumber): NSPredicate;

	static predicateForContactsWithIdentifiers(identifiers: NSArray<string> | string[]): NSPredicate;

	readonly birthday: NSDateComponents | null;

	readonly contactRelations: NSArray<CNLabeledValue<CNContactRelation>>;

	readonly contactType: CNContactType;

	readonly dates: NSArray<CNLabeledValue<NSDateComponents>>;

	readonly departmentName: string;

	readonly emailAddresses: NSArray<CNLabeledValue<string>>;

	readonly familyName: string;

	readonly givenName: string;

	readonly identifier: string;

	readonly imageData: NSData | null;

	/**
	 * @since 9.0
	 */
	readonly imageDataAvailable: boolean;

	readonly instantMessageAddresses: NSArray<CNLabeledValue<CNInstantMessageAddress>>;

	readonly jobTitle: string;

	readonly middleName: string;

	readonly namePrefix: string;

	readonly nameSuffix: string;

	readonly nickname: string;

	readonly nonGregorianBirthday: NSDateComponents | null;

	readonly note: string;

	readonly organizationName: string;

	readonly phoneNumbers: NSArray<CNLabeledValue<CNPhoneNumber>>;

	readonly phoneticFamilyName: string;

	readonly phoneticGivenName: string;

	readonly phoneticMiddleName: string;

	/**
	 * @since 10.0
	 */
	readonly phoneticOrganizationName: string;

	readonly postalAddresses: NSArray<CNLabeledValue<CNPostalAddress>>;

	readonly previousFamilyName: string;

	readonly socialProfiles: NSArray<CNLabeledValue<CNSocialProfile>>;

	readonly thumbnailImageData: NSData | null;

	readonly urlAddresses: NSArray<CNLabeledValue<string>>;

	readonly writableTypeIdentifiersForItemProvider: NSArray<string>; // inherited from NSItemProviderWriting

	static readonly readableTypeIdentifiersForItemProvider: NSArray<string>; // inherited from NSItemProviderReading

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	static readonly writableTypeIdentifiersForItemProvider: NSArray<string>; // inherited from NSItemProviderWriting

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CNContact.Initializers>);

	areKeysAvailable(keyDescriptors: NSArray<CNKeyDescriptor> | CNKeyDescriptor[]): boolean;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	isKeyAvailable(key: string): boolean;

	isUnifiedWithContactWithIdentifier(contactIdentifier: string): boolean;

	itemProviderVisibilityForRepresentationWithTypeIdentifier(typeIdentifier: string): NSItemProviderRepresentationVisibility;

	loadDataWithTypeIdentifierForItemProviderCompletionHandler(typeIdentifier: string, completionHandler: (p1: NSData | null, p2: NSError | null) => void): NSProgress | null;

	mutableCopyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace CNContact {
	/** The initializer token objects CNContact answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 9.0
 */
export var CNContactBirthdayKey: string;

/**
 * @since 9.0
 */
export var CNContactDatesKey: string;

/**
 * @since 9.0
 */
export var CNContactDepartmentNameKey: string;

/**
 * @since 9.0
 */
export const enum CNContactDisplayNameOrder {

	UserDefault = 0,

	GivenNameFirst = 1,

	FamilyNameFirst = 2
}

/**
 * @since 9.0
 */
export var CNContactEmailAddressesKey: string;

/**
 * @since 9.0
 */
export var CNContactFamilyNameKey: string;

/**
 * @since 9.0
 */
export class CNContactFetchRequest extends CNFetchRequest implements NSSecureCoding {

	keysToFetch: NSArray<CNKeyDescriptor>;

	/**
	 * @since 10.0
	 */
	mutableObjects: boolean;

	predicate: NSPredicate | null;

	sortOrder: CNContactSortOrder;

	unifyResults: boolean;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { keysToFetch: NSArray<CNKeyDescriptor> | CNKeyDescriptor[]; });

	constructor(args: interop.Args<{}, CNContactFetchRequest.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithKeysToFetch(keysToFetch: NSArray<CNKeyDescriptor> | CNKeyDescriptor[]): this;
}

export namespace CNContactFetchRequest {
	/** The initializer token objects CNContactFetchRequest answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { keysToFetch: NSArray<CNKeyDescriptor> | CNKeyDescriptor[]; };
}

/**
 * @since 9.0
 */
export class CNContactFormatter extends NSFormatter implements NSSecureCoding {

	static attributedStringFromContactStyleDefaultAttributes(contact: CNContact, style: CNContactFormatterStyle, attributes: NSDictionary<any, any> | null): NSAttributedString | null;

	static delimiterForContact(contact: CNContact): string;

	static descriptorForRequiredKeysForStyle(style: CNContactFormatterStyle): CNKeyDescriptor;

	static nameOrderForContact(contact: CNContact): CNContactDisplayNameOrder;

	static stringFromContactStyle(contact: CNContact, style: CNContactFormatterStyle): string | null;

	style: CNContactFormatterStyle;

	static readonly descriptorForRequiredKeysForDelimiter: CNKeyDescriptor;

	static readonly descriptorForRequiredKeysForNameOrder: CNKeyDescriptor;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CNContactFormatter.Initializers>);

	attributedStringFromContactDefaultAttributes(contact: CNContact, attributes: NSDictionary<any, any> | null): NSAttributedString | null;

	stringFromContact(contact: CNContact): string | null;
}

export namespace CNContactFormatter {
	/** The initializer token objects CNContactFormatter answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 9.0
 */
export const enum CNContactFormatterStyle {

	FullName = 0,

	PhoneticFullName = 1
}

/**
 * @since 9.0
 */
export var CNContactGivenNameKey: string;

/**
 * @since 9.0
 */
export var CNContactIdentifierKey: string;

/**
 * @since 9.0
 */
export var CNContactImageDataAvailableKey: string;

/**
 * @since 9.0
 */
export var CNContactImageDataKey: string;

/**
 * @since 9.0
 */
export var CNContactInstantMessageAddressesKey: string;

/**
 * @since 9.0
 */
export var CNContactJobTitleKey: string;

/**
 * @since 9.0
 */
export var CNContactMiddleNameKey: string;

/**
 * @since 9.0
 */
export var CNContactNamePrefixKey: string;

/**
 * @since 9.0
 */
export var CNContactNameSuffixKey: string;

/**
 * @since 9.0
 */
export var CNContactNicknameKey: string;

/**
 * @since 9.0
 */
export var CNContactNonGregorianBirthdayKey: string;

/**
 * @since 9.0
 */
export var CNContactNoteKey: string;

/**
 * @since 9.0
 */
export var CNContactOrganizationNameKey: string;

/**
 * @since 9.0
 */
export var CNContactPhoneNumbersKey: string;

/**
 * @since 9.0
 */
export var CNContactPhoneticFamilyNameKey: string;

/**
 * @since 9.0
 */
export var CNContactPhoneticGivenNameKey: string;

/**
 * @since 9.0
 */
export var CNContactPhoneticMiddleNameKey: string;

/**
 * @since 10.0
 */
export var CNContactPhoneticOrganizationNameKey: string;

/**
 * @since 9.0
 */
export var CNContactPostalAddressesKey: string;

/**
 * @since 9.0
 */
export var CNContactPreviousFamilyNameKey: string;

/**
 * @since 9.0
 */
export class CNContactProperty extends NSObject implements NSCopying, NSSecureCoding {

	readonly contact: CNContact;

	readonly identifier: string | null;

	readonly key: string;

	readonly label: string | null;

	readonly value: any | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CNContactProperty.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CNContactProperty {
	/** The initializer token objects CNContactProperty answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export var CNContactPropertyAttribute: string;

export var CNContactPropertyNotFetchedExceptionName: string;

/**
 * @since 9.0
 */
export class CNContactRelation extends NSObject implements NSCopying, NSSecureCoding {

	static contactRelationWithName(name: string): CNContactRelation;

	readonly name: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { name: string; });

	constructor(args: interop.Args<{}, CNContactRelation.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithName(name: string): this;
}

export namespace CNContactRelation {
	/** The initializer token objects CNContactRelation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { name: string; };
}

/**
 * @since 9.0
 */
export var CNContactRelationsKey: string;

/**
 * @since 9.0
 */
export var CNContactSocialProfilesKey: string;

/**
 * @since 9.0
 */
export const enum CNContactSortOrder {

	None = 0,

	UserDefault = 1,

	GivenName = 2,

	FamilyName = 3
}

/**
 * @since 9.0
 */
export class CNContactStore extends NSObject {

	static authorizationStatusForEntityType(entityType: CNEntityType): CNAuthorizationStatus;

	/**
	 * @since 13.0
	 */
	readonly currentHistoryToken: NSData | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CNContactStore.Initializers>);

	containersMatchingPredicateError(predicate: NSPredicate | null, error?: interop.Reference<NSError>): NSArray<CNContainer> | null;

	defaultContainerIdentifier(): string | null;

	enumerateContactsWithFetchRequestErrorUsingBlock(fetchRequest: CNContactFetchRequest, error: interop.Pointer | interop.Reference<NSError | null> | ArrayBufferLike | ArrayBufferView | null, block: (p1: CNContact, p2: interop.Pointer | interop.Reference<boolean> | null) => void): boolean;

	/**
	 * @since 13.0
	 */
	enumeratorForChangeHistoryFetchRequestError(request: CNChangeHistoryFetchRequest, error?: interop.Reference<NSError>): CNFetchResult<NSEnumerator<CNChangeHistoryEvent>> | null;

	/**
	 * @since 13.0
	 */
	enumeratorForContactFetchRequestError(request: CNContactFetchRequest, error?: interop.Reference<NSError>): CNFetchResult<NSEnumerator<CNContact>> | null;

	executeSaveRequestError(saveRequest: CNSaveRequest, error?: interop.Reference<NSError>): boolean;

	groupsMatchingPredicateError(predicate: NSPredicate | null, error?: interop.Reference<NSError>): NSArray<CNGroup> | null;

	requestAccessForEntityTypeCompletionHandler(entityType: CNEntityType, completionHandler: (p1: boolean, p2: NSError | null) => void): void;

	unifiedContactWithIdentifierKeysToFetchError(identifier: string, keys: NSArray<CNKeyDescriptor> | CNKeyDescriptor[], error?: interop.Reference<NSError>): CNContact | null;

	unifiedContactsMatchingPredicateKeysToFetchError(predicate: NSPredicate, keys: NSArray<CNKeyDescriptor> | CNKeyDescriptor[], error?: interop.Reference<NSError>): NSArray<CNContact> | null;
}

export namespace CNContactStore {
	/** The initializer token objects CNContactStore answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export var CNContactStoreDidChangeNotification: string;

/**
 * @since 9.0
 */
export var CNContactThumbnailImageDataKey: string;

/**
 * @since 9.0
 */
export const enum CNContactType {

	Person = 0,

	Organization = 1
}

/**
 * @since 9.0
 */
export var CNContactTypeKey: string;

/**
 * @since 9.0
 */
export var CNContactUrlAddressesKey: string;

/**
 * @since 9.0
 */
export class CNContactVCardSerialization extends NSObject {

	static contactsWithDataError(data: NSData, error?: interop.Reference<NSError>): NSArray<CNContact> | null;

	static dataWithContactsError(contacts: NSArray<CNContact> | CNContact[], error?: interop.Reference<NSError>): NSData | null;

	static descriptorForRequiredKeys(): CNKeyDescriptor;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CNContactVCardSerialization.Initializers>);
}

export namespace CNContactVCardSerialization {
	/** The initializer token objects CNContactVCardSerialization answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class CNContactsUserDefaults extends NSObject {

	static sharedDefaults(): CNContactsUserDefaults;

	readonly countryCode: string;

	readonly sortOrder: CNContactSortOrder;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CNContactsUserDefaults.Initializers>);
}

export namespace CNContactsUserDefaults {
	/** The initializer token objects CNContactsUserDefaults answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class CNContainer extends NSObject implements NSCopying, NSSecureCoding {

	static predicateForContainerOfContactWithIdentifier(contactIdentifier: string): NSPredicate;

	static predicateForContainerOfGroupWithIdentifier(groupIdentifier: string): NSPredicate;

	static predicateForContainersWithIdentifiers(identifiers: NSArray<string> | string[]): NSPredicate;

	readonly identifier: string;

	readonly name: string;

	readonly type: CNContainerType;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CNContainer.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CNContainer {
	/** The initializer token objects CNContainer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 9.0
 */
export var CNContainerIdentifierKey: string;

/**
 * @since 9.0
 */
export var CNContainerNameKey: string;

/**
 * @since 9.0
 */
export const enum CNContainerType {

	Unassigned = 0,

	Local = 1,

	Exchange = 2,

	CardDAV = 3
}

/**
 * @since 9.0
 */
export var CNContainerTypeKey: string;

/**
 * @since 9.0
 */
export const enum CNEntityType {

	Contacts = 0
}

/**
 * @since 9.0
 */
export const enum CNErrorCode {

	CommunicationError = 1,

	DataAccessError = 2,

	AuthorizationDenied = 100,

	NoAccessableWritableContainers = 101,

	UnauthorizedKeys = 102,

	FeatureDisabledByUser = 103,

	FeatureNotAvailable = 104,

	RecordDoesNotExist = 200,

	InsertedRecordAlreadyExists = 201,

	ContainmentCycle = 202,

	ContainmentScope = 203,

	ParentRecordDoesNotExist = 204,

	RecordIdentifierInvalid = 205,

	RecordNotWritable = 206,

	ParentContainerNotWritable = 207,

	ValidationMultipleErrors = 300,

	ValidationTypeMismatch = 301,

	ValidationConfigurationError = 302,

	PredicateInvalid = 400,

	PolicyViolation = 500,

	ClientIdentifierInvalid = 600,

	ClientIdentifierDoesNotExist = 601,

	ClientIdentifierCollision = 602,

	ChangeHistoryExpired = 603,

	ChangeHistoryInvalidAnchor = 604,

	ChangeHistoryInvalidFetchRequest = 605,

	VCardMalformed = 700,

	VCardSummarizationError = 701
}

/**
 * @since 9.0
 */
export var CNErrorDomain: string;

/**
 * @since 9.0
 */
export var CNErrorUserInfoAffectedRecordIdentifiersKey: string;

/**
 * @since 9.0
 */
export var CNErrorUserInfoAffectedRecordsKey: string;

/**
 * @since 9.0
 */
export var CNErrorUserInfoKeyPathsKey: string;

/**
 * @since 9.0
 */
export var CNErrorUserInfoValidationErrorsKey: string;

/**
 * @since 9.0
 */
export class CNFetchRequest extends NSObject {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CNFetchRequest.Initializers>);
}

export namespace CNFetchRequest {
	/** The initializer token objects CNFetchRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 13.0
 */
export class CNFetchResult<ValueType> extends NSObject {

	static alloc<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static alloc<ValueType>(): CNFetchResult<ValueType>; // inherited from NSObject

	static new<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static new<ValueType>(): CNFetchResult<ValueType>; // inherited from NSObject

	readonly currentHistoryToken: NSData;

	readonly value: any;
}

export namespace CNFetchResult {
	/** The initializer token objects CNFetchResult answers to, for [interop.initializer.args]. */
	type Initializers<ValueType> = never;
}

/**
 * @since 9.0
 */
export class CNGroup extends NSObject implements NSCopying, NSMutableCopying, NSSecureCoding {

	static predicateForGroupsInContainerWithIdentifier(containerIdentifier: string): NSPredicate;

	static predicateForGroupsWithIdentifiers(identifiers: NSArray<string> | string[]): NSPredicate;

	readonly identifier: string;

	readonly name: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CNGroup.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	mutableCopyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace CNGroup {
	/** The initializer token objects CNGroup answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 9.0
 */
export var CNGroupIdentifierKey: string;

/**
 * @since 9.0
 */
export var CNGroupNameKey: string;

/**
 * @since 9.0
 */
export class CNInstantMessageAddress extends NSObject implements NSCopying, NSSecureCoding {

	static localizedStringForKey(key: string): string;

	static localizedStringForService(service: string): string;

	readonly service: string;

	readonly username: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { username: string; service: string; });

	constructor(args: interop.Args<{}, CNInstantMessageAddress.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithUsernameService(username: string, service: string): this;
}

export namespace CNInstantMessageAddress {
	/** The initializer token objects CNInstantMessageAddress answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { username: string; service: string; };
}

/**
 * @since 9.0
 */
export var CNInstantMessageAddressServiceKey: string;

/**
 * @since 9.0
 */
export var CNInstantMessageAddressUsernameKey: string;

/**
 * @since 9.0
 */
export var CNInstantMessageServiceAIM: string;

/**
 * @since 9.0
 */
export var CNInstantMessageServiceFacebook: string;

/**
 * @since 9.0
 */
export var CNInstantMessageServiceGaduGadu: string;

/**
 * @since 9.0
 */
export var CNInstantMessageServiceGoogleTalk: string;

/**
 * @since 9.0
 */
export var CNInstantMessageServiceICQ: string;

/**
 * @since 9.0
 */
export var CNInstantMessageServiceJabber: string;

/**
 * @since 9.0
 */
export var CNInstantMessageServiceMSN: string;

/**
 * @since 9.0
 */
export var CNInstantMessageServiceQQ: string;

/**
 * @since 9.0
 */
export var CNInstantMessageServiceSkype: string;

/**
 * @since 9.0
 */
export var CNInstantMessageServiceYahoo: string;

export interface CNKeyDescriptor extends NSCopying, NSObjectProtocol, NSSecureCoding {
}
export var CNKeyDescriptor: {

	prototype: CNKeyDescriptor;
};

/**
 * @since 9.0
 */
export var CNLabelContactRelationAssistant: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationAunt: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationAuntFathersBrothersWife: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationAuntFathersElderBrothersWife: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationAuntFathersElderSister: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationAuntFathersSister: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationAuntFathersYoungerBrothersWife: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationAuntFathersYoungerSister: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationAuntMothersBrothersWife: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationAuntMothersElderSister: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationAuntMothersSister: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationAuntMothersYoungerSister: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationAuntParentsElderSister: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationAuntParentsSister: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationAuntParentsYoungerSister: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationBoyfriend: string;

/**
 * @since 9.0
 */
export var CNLabelContactRelationBrother: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationBrotherInLaw: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationBrotherInLawElderSistersHusband: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationBrotherInLawHusbandsBrother: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationBrotherInLawHusbandsSistersHusband: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationBrotherInLawSistersHusband: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationBrotherInLawSpousesBrother: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationBrotherInLawWifesBrother: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationBrotherInLawWifesSistersHusband: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationBrotherInLawYoungerSistersHusband: string;

/**
 * @since 9.0
 */
export var CNLabelContactRelationChild: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationChildInLaw: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationCoBrotherInLaw: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationCoFatherInLaw: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationCoMotherInLaw: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationCoParentInLaw: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationCoSiblingInLaw: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationCoSisterInLaw: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationColleague: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationCousin: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationCousinFathersBrothersDaughter: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationCousinFathersBrothersSon: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationCousinFathersSistersDaughter: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationCousinFathersSistersSon: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationCousinGrandparentsSiblingsChild: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationCousinGrandparentsSiblingsDaughter: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationCousinGrandparentsSiblingsSon: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationCousinMothersBrothersDaughter: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationCousinMothersBrothersSon: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationCousinMothersSistersDaughter: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationCousinMothersSistersSon: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationCousinOrSiblingsChild: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationCousinParentsSiblingsChild: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationCousinParentsSiblingsDaughter: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationCousinParentsSiblingsSon: string;

/**
 * @since 11.0
 */
export var CNLabelContactRelationDaughter: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationDaughterInLaw: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationDaughterInLawOrSisterInLaw: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationDaughterInLawOrStepdaughter: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationElderBrother: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationElderBrotherInLaw: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationElderCousin: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationElderCousinFathersBrothersDaughter: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationElderCousinFathersBrothersSon: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationElderCousinFathersSistersDaughter: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationElderCousinFathersSistersSon: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationElderCousinMothersBrothersDaughter: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationElderCousinMothersBrothersSon: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationElderCousinMothersSiblingsDaughterOrFathersSistersDaughter: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationElderCousinMothersSiblingsSonOrFathersSistersSon: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationElderCousinMothersSistersDaughter: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationElderCousinMothersSistersSon: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationElderCousinParentsSiblingsDaughter: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationElderCousinParentsSiblingsSon: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationElderSibling: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationElderSiblingInLaw: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationElderSister: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationElderSisterInLaw: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationEldestBrother: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationEldestSister: string;

/**
 * @since 9.0
 */
export var CNLabelContactRelationFather: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationFatherInLaw: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationFatherInLawHusbandsFather: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationFatherInLawOrStepfather: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationFatherInLawWifesFather: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationFemaleCousin: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationFemaleFriend: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationFemalePartner: string;

/**
 * @since 9.0
 */
export var CNLabelContactRelationFriend: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationGirlfriend: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationGirlfriendOrBoyfriend: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationGrandaunt: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationGrandchild: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationGrandchildOrSiblingsChild: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationGranddaughter: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationGranddaughterDaughtersDaughter: string;

/**
 * @since 14.0
 */
export var CNLabelContactRelationGranddaughterOrNiece: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationGranddaughterSonsDaughter: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationGrandfather: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationGrandfatherFathersFather: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationGrandfatherMothersFather: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationGrandmother: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationGrandmotherFathersMother: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationGrandmotherMothersMother: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationGrandnephew: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationGrandnephewBrothersGrandson: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationGrandnephewSistersGrandson: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationGrandniece: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationGrandnieceBrothersGranddaughter: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationGrandnieceSistersGranddaughter: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationGrandparent: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationGrandson: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationGrandsonDaughtersSon: string;

/**
 * @since 14.0
 */
export var CNLabelContactRelationGrandsonOrNephew: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationGrandsonSonsSon: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationGranduncle: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationGreatGrandchild: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationGreatGrandchildOrSiblingsGrandchild: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationGreatGranddaughter: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationGreatGrandfather: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationGreatGrandmother: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationGreatGrandparent: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationGreatGrandson: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationHusband: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationMaleCousin: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationMaleFriend: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationMalePartner: string;

/**
 * @since 9.0
 */
export var CNLabelContactRelationManager: string;

/**
 * @since 9.0
 */
export var CNLabelContactRelationMother: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationMotherInLaw: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationMotherInLawHusbandsMother: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationMotherInLawOrStepmother: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationMotherInLawWifesMother: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationNephew: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationNephewBrothersSon: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationNephewBrothersSonOrHusbandsSiblingsSon: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationNephewOrCousin: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationNephewSistersSon: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationNephewSistersSonOrWifesSiblingsSon: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationNiece: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationNieceBrothersDaughter: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationNieceBrothersDaughterOrHusbandsSiblingsDaughter: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationNieceOrCousin: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationNieceSistersDaughter: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationNieceSistersDaughterOrWifesSiblingsDaughter: string;

/**
 * @since 9.0
 */
export var CNLabelContactRelationParent: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationParentInLaw: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationParentsElderSibling: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationParentsSibling: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationParentsSiblingFathersElderSibling: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationParentsSiblingFathersSibling: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationParentsSiblingFathersYoungerSibling: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationParentsSiblingMothersElderSibling: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationParentsSiblingMothersSibling: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationParentsSiblingMothersYoungerSibling: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationParentsYoungerSibling: string;

/**
 * @since 9.0
 */
export var CNLabelContactRelationPartner: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationSibling: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationSiblingInLaw: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationSiblingsChild: string;

/**
 * @since 9.0
 */
export var CNLabelContactRelationSister: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationSisterInLaw: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationSisterInLawBrothersWife: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationSisterInLawElderBrothersWife: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationSisterInLawHusbandsBrothersWife: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationSisterInLawHusbandsSister: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationSisterInLawSpousesSister: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationSisterInLawWifesBrothersWife: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationSisterInLawWifesSister: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationSisterInLawYoungerBrothersWife: string;

/**
 * @since 11.0
 */
export var CNLabelContactRelationSon: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationSonInLaw: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationSonInLawOrBrotherInLaw: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationSonInLawOrStepson: string;

/**
 * @since 9.0
 */
export var CNLabelContactRelationSpouse: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationStepbrother: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationStepchild: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationStepdaughter: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationStepfather: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationStepmother: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationStepparent: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationStepsister: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationStepson: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationTeacher: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationUncle: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationUncleFathersBrother: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationUncleFathersElderBrother: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationUncleFathersElderSistersHusband: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationUncleFathersSistersHusband: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationUncleFathersYoungerBrother: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationUncleFathersYoungerSistersHusband: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationUncleMothersBrother: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationUncleMothersElderBrother: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationUncleMothersSistersHusband: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationUncleMothersYoungerBrother: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationUncleParentsBrother: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationUncleParentsElderBrother: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationUncleParentsYoungerBrother: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationWife: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationYoungerBrother: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationYoungerBrotherInLaw: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationYoungerCousin: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationYoungerCousinFathersBrothersDaughter: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationYoungerCousinFathersBrothersSon: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationYoungerCousinFathersSistersDaughter: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationYoungerCousinFathersSistersSon: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationYoungerCousinMothersBrothersDaughter: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationYoungerCousinMothersBrothersSon: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationYoungerCousinMothersSiblingsDaughterOrFathersSistersDaughter: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationYoungerCousinMothersSiblingsSonOrFathersSistersSon: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationYoungerCousinMothersSistersDaughter: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationYoungerCousinMothersSistersSon: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationYoungerCousinParentsSiblingsDaughter: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationYoungerCousinParentsSiblingsSon: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationYoungerSibling: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationYoungerSiblingInLaw: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationYoungerSister: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationYoungerSisterInLaw: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationYoungestBrother: string;

/**
 * @since 13.0
 */
export var CNLabelContactRelationYoungestSister: string;

/**
 * @since 9.0
 */
export var CNLabelDateAnniversary: string;

/**
 * @since 9.0
 */
export var CNLabelEmailiCloud: string;

/**
 * @since 9.0
 */
export var CNLabelHome: string;

/**
 * @since 9.0
 */
export var CNLabelOther: string;

/**
 * @since 14.3
 */
export var CNLabelPhoneNumberAppleWatch: string;

/**
 * @since 9.0
 */
export var CNLabelPhoneNumberHomeFax: string;

/**
 * @since 9.0
 */
export var CNLabelPhoneNumberMain: string;

/**
 * @since 9.0
 */
export var CNLabelPhoneNumberMobile: string;

/**
 * @since 9.0
 */
export var CNLabelPhoneNumberOtherFax: string;

/**
 * @since 9.0
 */
export var CNLabelPhoneNumberPager: string;

/**
 * @since 9.0
 */
export var CNLabelPhoneNumberWorkFax: string;

/**
 * @since 9.0
 */
export var CNLabelPhoneNumberiPhone: string;

/**
 * @since 13.0
 */
export var CNLabelSchool: string;

/**
 * @since 9.0
 */
export var CNLabelURLAddressHomePage: string;

/**
 * @since 9.0
 */
export var CNLabelWork: string;

/**
 * @since 9.0
 */
export class CNLabeledValue<ValueType> extends NSObject implements NSCopying, NSSecureCoding {

	static alloc<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static alloc<ValueType>(): CNLabeledValue<ValueType>; // inherited from NSObject

	static labeledValueWithLabelValue<ValueType>(label: string | null, value: any): CNLabeledValue<ValueType>;

	static localizedStringForLabel(label: string): string;

	static new<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static new<ValueType>(): CNLabeledValue<ValueType>; // inherited from NSObject

	readonly identifier: string;

	readonly label: string | null;

	readonly value: any;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { label: string | null; value: any; });

	constructor(args: interop.Args<{}, CNLabeledValue.Initializers<ValueType>>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithLabelValue(label: string | null, value: any): this;

	labeledValueBySettingLabel(label: string | null): this;

	labeledValueBySettingLabelValue(label: string | null, value: any): this;

	labeledValueBySettingValue(value: any): this;
}

export namespace CNLabeledValue {
	/** The initializer token objects CNLabeledValue answers to, for [interop.initializer.args]. */
	type Initializers<ValueType> = Record<string, never> | { coder: NSCoder; } | { label: string | null; value: any; };
}

/**
 * @since 9.0
 */
export class CNMutableContact extends CNContact {

	static objectWithItemProviderDataTypeIdentifierError(data: NSData, typeIdentifier: string, error?: interop.Reference<NSError>): CNMutableContact; // inherited from NSItemProviderReading

	birthday: NSDateComponents | null;

	contactRelations: NSArray<CNLabeledValue<CNContactRelation>>;

	contactType: CNContactType;

	dates: NSArray<CNLabeledValue<NSDateComponents>>;

	departmentName: string;

	emailAddresses: NSArray<CNLabeledValue<string>>;

	familyName: string;

	givenName: string;

	imageData: NSData | null;

	instantMessageAddresses: NSArray<CNLabeledValue<CNInstantMessageAddress>>;

	jobTitle: string;

	middleName: string;

	namePrefix: string;

	nameSuffix: string;

	nickname: string;

	nonGregorianBirthday: NSDateComponents | null;

	note: string;

	organizationName: string;

	phoneNumbers: NSArray<CNLabeledValue<CNPhoneNumber>>;

	phoneticFamilyName: string;

	phoneticGivenName: string;

	phoneticMiddleName: string;

	phoneticOrganizationName: string;

	postalAddresses: NSArray<CNLabeledValue<CNPostalAddress>>;

	previousFamilyName: string;

	socialProfiles: NSArray<CNLabeledValue<CNSocialProfile>>;

	urlAddresses: NSArray<CNLabeledValue<string>>;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CNMutableContact.Initializers>);
}

export namespace CNMutableContact {
	/** The initializer token objects CNMutableContact answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 9.0
 */
export class CNMutableGroup extends CNGroup {

	name: string;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CNMutableGroup.Initializers>);
}

export namespace CNMutableGroup {
	/** The initializer token objects CNMutableGroup answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 9.0
 */
export class CNMutablePostalAddress extends CNPostalAddress {

	ISOCountryCode: string;

	city: string;

	country: string;

	postalCode: string;

	state: string;

	street: string;

	/**
	 * @since 10.3
	 */
	subAdministrativeArea: string;

	/**
	 * @since 10.3
	 */
	subLocality: string;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CNMutablePostalAddress.Initializers>);
}

export namespace CNMutablePostalAddress {
	/** The initializer token objects CNMutablePostalAddress answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 9.0
 */
export class CNPhoneNumber extends NSObject implements NSCopying, NSSecureCoding {

	static phoneNumberWithStringValue(stringValue: string): CNPhoneNumber;

	readonly stringValue: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { stringValue: string; });

	constructor(args: interop.Args<{}, CNPhoneNumber.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithStringValue(string: string): this;
}

export namespace CNPhoneNumber {
	/** The initializer token objects CNPhoneNumber answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { stringValue: string; };
}

/**
 * @since 9.0
 */
export class CNPostalAddress extends NSObject implements NSCopying, NSMutableCopying, NSSecureCoding {

	static localizedStringForKey(key: string): string;

	readonly ISOCountryCode: string;

	readonly city: string;

	readonly country: string;

	readonly postalCode: string;

	readonly state: string;

	readonly street: string;

	/**
	 * @since 10.3
	 */
	readonly subAdministrativeArea: string;

	/**
	 * @since 10.3
	 */
	readonly subLocality: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CNPostalAddress.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	mutableCopyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace CNPostalAddress {
	/** The initializer token objects CNPostalAddress answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 9.0
 */
export var CNPostalAddressCityKey: string;

/**
 * @since 9.0
 */
export var CNPostalAddressCountryKey: string;

/**
 * @since 9.0
 */
export class CNPostalAddressFormatter extends NSFormatter {

	static attributedStringFromPostalAddressStyleWithDefaultAttributes(postalAddress: CNPostalAddress, style: CNPostalAddressFormatterStyle, attributes: NSDictionary<any, any>): NSAttributedString;

	static stringFromPostalAddressStyle(postalAddress: CNPostalAddress, style: CNPostalAddressFormatterStyle): string;

	style: CNPostalAddressFormatterStyle;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CNPostalAddressFormatter.Initializers>);

	attributedStringFromPostalAddressWithDefaultAttributes(postalAddress: CNPostalAddress, attributes: NSDictionary<any, any>): NSAttributedString;

	stringFromPostalAddress(postalAddress: CNPostalAddress): string;
}

export namespace CNPostalAddressFormatter {
	/** The initializer token objects CNPostalAddressFormatter answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 9.0
 */
export const enum CNPostalAddressFormatterStyle {

	MailingAddress = 0
}

/**
 * @since 9.0
 */
export var CNPostalAddressISOCountryCodeKey: string;

export var CNPostalAddressLocalizedPropertyNameAttribute: string;

/**
 * @since 9.0
 */
export var CNPostalAddressPostalCodeKey: string;

export var CNPostalAddressPropertyAttribute: string;

/**
 * @since 9.0
 */
export var CNPostalAddressStateKey: string;

/**
 * @since 9.0
 */
export var CNPostalAddressStreetKey: string;

/**
 * @since 10.3
 */
export var CNPostalAddressSubAdministrativeAreaKey: string;

/**
 * @since 10.3
 */
export var CNPostalAddressSubLocalityKey: string;

/**
 * @since 9
 */
export class CNSaveRequest extends NSObject {

	/**
	 * @since 15.4
	 */
	shouldRefetchContacts: boolean;

	/**
	 * @since 15
	 */
	transactionAuthor: string | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CNSaveRequest.Initializers>);

	addContactToContainerWithIdentifier(contact: CNMutableContact, identifier: string | null): void;

	addGroupToContainerWithIdentifier(group: CNMutableGroup, identifier: string | null): void;

	addMemberToGroup(contact: CNContact, group: CNGroup): void;

	deleteContact(contact: CNMutableContact): void;

	deleteGroup(group: CNMutableGroup): void;

	removeMemberFromGroup(contact: CNContact, group: CNGroup): void;

	updateContact(contact: CNMutableContact): void;

	updateGroup(group: CNMutableGroup): void;
}

export namespace CNSaveRequest {
	/** The initializer token objects CNSaveRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class CNSocialProfile extends NSObject implements NSCopying, NSSecureCoding {

	static localizedStringForKey(key: string): string;

	static localizedStringForService(service: string): string;

	readonly service: string;

	readonly urlString: string;

	readonly userIdentifier: string;

	readonly username: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { urlString: string | null; username: string | null; userIdentifier: string | null; service: string | null; });

	constructor(args: interop.Args<{}, CNSocialProfile.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithUrlStringUsernameUserIdentifierService(urlString: string | null, username: string | null, userIdentifier: string | null, service: string | null): this;
}

export namespace CNSocialProfile {
	/** The initializer token objects CNSocialProfile answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { urlString: string | null; username: string | null; userIdentifier: string | null; service: string | null; };
}

/**
 * @since 9.0
 */
export var CNSocialProfileServiceFacebook: string;

/**
 * @since 9.0
 */
export var CNSocialProfileServiceFlickr: string;

/**
 * @since 9.0
 */
export var CNSocialProfileServiceGameCenter: string;

/**
 * @since 9.0
 */
export var CNSocialProfileServiceKey: string;

/**
 * @since 9.0
 */
export var CNSocialProfileServiceLinkedIn: string;

/**
 * @since 9.0
 */
export var CNSocialProfileServiceMySpace: string;

/**
 * @since 9.0
 */
export var CNSocialProfileServiceSinaWeibo: string;

/**
 * @since 9.0
 */
export var CNSocialProfileServiceTencentWeibo: string;

/**
 * @since 9.0
 */
export var CNSocialProfileServiceTwitter: string;

/**
 * @since 9.0
 */
export var CNSocialProfileServiceYelp: string;

/**
 * @since 9.0
 */
export var CNSocialProfileURLStringKey: string;

/**
 * @since 9.0
 */
export var CNSocialProfileUserIdentifierKey: string;

/**
 * @since 9.0
 */
export var CNSocialProfileUsernameKey: string;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/Contacts": typeof import("ns:native/ios/Contacts");
	}
}

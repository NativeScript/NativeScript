/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/AddressBook" {
import type * as interop from "ns:interop";
import { CFComparisonResult } from "ns:native/ios/CoreFoundation";
import { NSArray, NSData, NSDictionary, NSError } from "ns:native/ios/Foundation";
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

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABAddressBookAddRecord(addressBook: any, record: any, error: interop.Pointer | interop.Reference<NSError> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABAddressBookCopyArrayOfAllGroups(addressBook: any): interop.Unmanaged<NSArray<any>>;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABAddressBookCopyArrayOfAllGroupsInSource(addressBook: any, source: any): interop.Unmanaged<NSArray<any>>;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABAddressBookCopyArrayOfAllPeople(addressBook: any): interop.Unmanaged<NSArray<any>>;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABAddressBookCopyArrayOfAllPeopleInSource(addressBook: any, source: any): interop.Unmanaged<NSArray<any>>;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABAddressBookCopyArrayOfAllPeopleInSourceWithSortOrdering(addressBook: any, source: any, sortOrdering: number): interop.Unmanaged<NSArray<any>>;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABAddressBookCopyArrayOfAllSources(addressBook: any): interop.Unmanaged<NSArray<any>>;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABAddressBookCopyDefaultSource(addressBook: any): interop.Unmanaged<any>;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABAddressBookCopyLocalizedLabel(label: string): interop.Unmanaged<string>;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABAddressBookCopyPeopleWithName(addressBook: any, name: string): interop.Unmanaged<NSArray<any>>;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABAddressBookCreate(): interop.Unmanaged<any>;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABAddressBookCreateWithOptions(options: NSDictionary<any, any>, error: interop.Pointer | interop.Reference<NSError> | ArrayBufferLike | ArrayBufferView | null): interop.Unmanaged<any>;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var ABAddressBookErrorDomain: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABAddressBookGetAuthorizationStatus(): ABAuthorizationStatus;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABAddressBookGetGroupCount(addressBook: any): number;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABAddressBookGetGroupWithRecordID(addressBook: any, recordID: number): interop.Unmanaged<any>;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABAddressBookGetPersonCount(addressBook: any): number;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABAddressBookGetPersonWithRecordID(addressBook: any, recordID: number): interop.Unmanaged<any>;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABAddressBookGetSourceWithRecordID(addressBook: any, sourceID: number): interop.Unmanaged<any>;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABAddressBookHasUnsavedChanges(addressBook: any): boolean;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABAddressBookRegisterExternalChangeCallback(addressBook: any, callback: interop.FunctionReference<(p1: any, p2: NSDictionary<any, any>, p3: interop.Pointer | interop.Reference<any> | null) => void>, context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABAddressBookRemoveRecord(addressBook: any, record: any, error: interop.Pointer | interop.Reference<NSError> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABAddressBookRequestAccessWithCompletion(addressBook: any, completion: (p1: boolean, p2: NSError) => void): void;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABAddressBookRevert(addressBook: any): void;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABAddressBookSave(addressBook: any, error: interop.Pointer | interop.Reference<NSError> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABAddressBookUnregisterExternalChangeCallback(addressBook: any, callback: interop.FunctionReference<(p1: any, p2: NSDictionary<any, any>, p3: interop.Pointer | interop.Reference<any> | null) => void>, context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export const enum ABAuthorizationStatus {

	kABAuthorizationStatusNotDetermined = 0,

	kABAuthorizationStatusRestricted = 1,

	kABAuthorizationStatusDenied = 2,

	kABAuthorizationStatusAuthorized = 3
}

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABGroupAddMember(group: any, person: any, error: interop.Pointer | interop.Reference<NSError> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABGroupCopyArrayOfAllMembers(group: any): interop.Unmanaged<NSArray<any>>;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABGroupCopyArrayOfAllMembersWithSortOrdering(group: any, sortOrdering: number): interop.Unmanaged<NSArray<any>>;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABGroupCopySource(group: any): interop.Unmanaged<any>;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABGroupCreate(): interop.Unmanaged<any>;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABGroupCreateInSource(source: any): interop.Unmanaged<any>;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABGroupRemoveMember(group: any, member: any, error: interop.Pointer | interop.Reference<NSError> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABMultiValueAddValueAndLabel(multiValue: any, value: any, label: string, outIdentifier: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABMultiValueCopyArrayOfAllValues(multiValue: any): interop.Unmanaged<NSArray<any>>;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABMultiValueCopyLabelAtIndex(multiValue: any, index: number): interop.Unmanaged<string>;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABMultiValueCopyValueAtIndex(multiValue: any, index: number): interop.Unmanaged<any>;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABMultiValueCreateMutable(type: number): interop.Unmanaged<any>;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABMultiValueCreateMutableCopy(multiValue: any): interop.Unmanaged<any>;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABMultiValueGetCount(multiValue: any): number;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABMultiValueGetFirstIndexOfValue(multiValue: any, value: any): number;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABMultiValueGetIdentifierAtIndex(multiValue: any, index: number): number;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABMultiValueGetIndexForIdentifier(multiValue: any, identifier: number): number;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABMultiValueGetPropertyType(multiValue: any): number;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABMultiValueInsertValueAndLabelAtIndex(multiValue: any, value: any, label: string, index: number, outIdentifier: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABMultiValueRemoveValueAndLabelAtIndex(multiValue: any, index: number): boolean;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABMultiValueReplaceLabelAtIndex(multiValue: any, label: string, index: number): boolean;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABMultiValueReplaceValueAtIndex(multiValue: any, value: any, index: number): boolean;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABPersonComparePeopleByName(person1: any, person2: any, ordering: number): CFComparisonResult;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABPersonCopyArrayOfAllLinkedPeople(person: any): interop.Unmanaged<NSArray<any>>;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABPersonCopyCompositeNameDelimiterForRecord(record: any): interop.Unmanaged<string>;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABPersonCopyImageData(person: any): interop.Unmanaged<NSData>;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABPersonCopyImageDataWithFormat(person: any, format: ABPersonImageFormat): interop.Unmanaged<NSData>;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABPersonCopyLocalizedPropertyName(property: number): interop.Unmanaged<string>;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABPersonCopySource(person: any): interop.Unmanaged<any>;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABPersonCreate(): interop.Unmanaged<any>;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABPersonCreateInSource(source: any): interop.Unmanaged<any>;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABPersonCreatePeopleInSourceWithVCardRepresentation(source: any, vCardData: NSData): interop.Unmanaged<NSArray<any>>;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABPersonCreateVCardRepresentationWithPeople(people: NSArray<any> | any[]): interop.Unmanaged<NSData>;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABPersonGetCompositeNameFormat(): number;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABPersonGetCompositeNameFormatForRecord(record: any): number;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABPersonGetSortOrdering(): number;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABPersonGetTypeOfProperty(property: number): number;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABPersonHasImageData(person: any): boolean;

export const enum ABPersonImageFormat {

	kABPersonImageFormatThumbnail = 0,

	kABPersonImageFormatOriginalSize = 2
}

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABPersonRemoveImageData(person: any, error: interop.Pointer | interop.Reference<NSError> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABPersonSetImageData(person: any, imageData: NSData, error: interop.Pointer | interop.Reference<NSError> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABRecordCopyCompositeName(record: any): interop.Unmanaged<string>;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABRecordCopyValue(record: any, property: number): interop.Unmanaged<any>;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABRecordGetRecordID(record: any): number;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABRecordGetRecordType(record: any): number;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABRecordRemoveValue(record: any, property: number, error: interop.Pointer | interop.Reference<NSError> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function ABRecordSetValue(record: any, property: number, value: any, error: interop.Pointer | interop.Reference<NSError> | ArrayBufferLike | ArrayBufferView | null): boolean;

export const kABDateTimePropertyType: number;

export const kABDictionaryPropertyType: number;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABGroupNameProperty: number;

export const kABGroupType: number;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABHomeLabel: string;

export const kABIntegerPropertyType: number;

export const kABInvalidPropertyType: number;

export const kABMultiDateTimePropertyType: number;

export const kABMultiDictionaryPropertyType: number;

export const kABMultiIntegerPropertyType: number;

export const kABMultiRealPropertyType: number;

export const kABMultiStringPropertyType: number;

export const kABOperationNotPermittedByStoreError: number;

export const kABOperationNotPermittedByUserError: number;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABOtherLabel: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonAddressCityKey: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonAddressCountryCodeKey: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonAddressCountryKey: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonAddressProperty: number;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonAddressStateKey: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonAddressStreetKey: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonAddressZIPKey: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonAlternateBirthdayCalendarIdentifierKey: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonAlternateBirthdayDayKey: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonAlternateBirthdayEraKey: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonAlternateBirthdayIsLeapMonthKey: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonAlternateBirthdayMonthKey: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonAlternateBirthdayProperty: number;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonAlternateBirthdayYearKey: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonAnniversaryLabel: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonAssistantLabel: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonBirthdayProperty: number;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonBrotherLabel: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonChildLabel: string;

export const kABPersonCompositeNameFormatFirstNameFirst: number;

export const kABPersonCompositeNameFormatLastNameFirst: number;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonCreationDateProperty: number;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonDateProperty: number;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonDepartmentProperty: number;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonEmailProperty: number;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonFatherLabel: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonFirstNamePhoneticProperty: number;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonFirstNameProperty: number;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonFriendLabel: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonHomePageLabel: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonInstantMessageProperty: number;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonInstantMessageServiceAIM: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonInstantMessageServiceFacebook: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonInstantMessageServiceGaduGadu: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonInstantMessageServiceGoogleTalk: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonInstantMessageServiceICQ: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonInstantMessageServiceJabber: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonInstantMessageServiceKey: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonInstantMessageServiceMSN: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonInstantMessageServiceQQ: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonInstantMessageServiceSkype: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonInstantMessageServiceYahoo: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonInstantMessageUsernameKey: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonJobTitleProperty: number;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonKindOrganization: number;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonKindPerson: number;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonKindProperty: number;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonLastNamePhoneticProperty: number;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonLastNameProperty: number;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonManagerLabel: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonMiddleNamePhoneticProperty: number;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonMiddleNameProperty: number;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonModificationDateProperty: number;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonMotherLabel: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonNicknameProperty: number;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonNoteProperty: number;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonOrganizationProperty: number;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonParentLabel: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonPartnerLabel: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonPhoneHomeFAXLabel: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonPhoneIPhoneLabel: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonPhoneMainLabel: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonPhoneMobileLabel: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonPhoneOtherFAXLabel: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonPhonePagerLabel: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonPhoneProperty: number;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonPhoneWorkFAXLabel: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonPrefixProperty: number;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonRelatedNamesProperty: number;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonSisterLabel: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonSocialProfileProperty: number;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonSocialProfileServiceFacebook: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonSocialProfileServiceFlickr: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonSocialProfileServiceGameCenter: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonSocialProfileServiceKey: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonSocialProfileServiceLinkedIn: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonSocialProfileServiceMyspace: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonSocialProfileServiceSinaWeibo: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonSocialProfileServiceTwitter: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonSocialProfileURLKey: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonSocialProfileUserIdentifierKey: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonSocialProfileUsernameKey: string;

export const kABPersonSortByFirstName: number;

export const kABPersonSortByLastName: number;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonSpouseLabel: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonSuffixProperty: number;

export const kABPersonType: number;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABPersonURLProperty: number;

export const kABRealPropertyType: number;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABSourceNameProperty: number;

export const kABSourceType: number;

export const kABSourceTypeCardDAV: number;

export const kABSourceTypeCardDAVSearch: number;

export const kABSourceTypeExchange: number;

export const kABSourceTypeExchangeGAL: number;

export const kABSourceTypeLDAP: number;

export const kABSourceTypeLocal: number;

export const kABSourceTypeMobileMe: number;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABSourceTypeProperty: number;

export const kABStringPropertyType: number;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var kABWorkLabel: string;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/AddressBook": typeof import("ns:native/ios/AddressBook");
	}
}

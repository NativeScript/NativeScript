/// <reference path="./ns!Contacts.d.ts" />
/// <reference path="./global!Foundation.d.ts" />
declare var CNAuthorizationStatus: typeof import("ns:native/ios/Contacts").CNAuthorizationStatus;
type CNAuthorizationStatus = import("ns:native/ios/Contacts").CNAuthorizationStatus;
declare namespace CNAuthorizationStatus { type NotDetermined = import("ns:native/ios/Contacts").CNAuthorizationStatus.NotDetermined; type Restricted = import("ns:native/ios/Contacts").CNAuthorizationStatus.Restricted; type Denied = import("ns:native/ios/Contacts").CNAuthorizationStatus.Denied; type Authorized = import("ns:native/ios/Contacts").CNAuthorizationStatus.Authorized; type Limited = import("ns:native/ios/Contacts").CNAuthorizationStatus.Limited; }
declare var CNChangeHistoryAddContactEvent: typeof import("ns:native/ios/Contacts").CNChangeHistoryAddContactEvent;
type CNChangeHistoryAddContactEvent = import("ns:native/ios/Contacts").CNChangeHistoryAddContactEvent;
declare namespace CNChangeHistoryAddContactEvent { type Initializers = import("ns:native/ios/Contacts").CNChangeHistoryAddContactEvent.Initializers; }
declare var CNChangeHistoryAddGroupEvent: typeof import("ns:native/ios/Contacts").CNChangeHistoryAddGroupEvent;
type CNChangeHistoryAddGroupEvent = import("ns:native/ios/Contacts").CNChangeHistoryAddGroupEvent;
declare namespace CNChangeHistoryAddGroupEvent { type Initializers = import("ns:native/ios/Contacts").CNChangeHistoryAddGroupEvent.Initializers; }
declare var CNChangeHistoryAddMemberToGroupEvent: typeof import("ns:native/ios/Contacts").CNChangeHistoryAddMemberToGroupEvent;
type CNChangeHistoryAddMemberToGroupEvent = import("ns:native/ios/Contacts").CNChangeHistoryAddMemberToGroupEvent;
declare namespace CNChangeHistoryAddMemberToGroupEvent { type Initializers = import("ns:native/ios/Contacts").CNChangeHistoryAddMemberToGroupEvent.Initializers; }
declare var CNChangeHistoryAddSubgroupToGroupEvent: typeof import("ns:native/ios/Contacts").CNChangeHistoryAddSubgroupToGroupEvent;
type CNChangeHistoryAddSubgroupToGroupEvent = import("ns:native/ios/Contacts").CNChangeHistoryAddSubgroupToGroupEvent;
declare namespace CNChangeHistoryAddSubgroupToGroupEvent { type Initializers = import("ns:native/ios/Contacts").CNChangeHistoryAddSubgroupToGroupEvent.Initializers; }
declare var CNChangeHistoryDeleteContactEvent: typeof import("ns:native/ios/Contacts").CNChangeHistoryDeleteContactEvent;
type CNChangeHistoryDeleteContactEvent = import("ns:native/ios/Contacts").CNChangeHistoryDeleteContactEvent;
declare namespace CNChangeHistoryDeleteContactEvent { type Initializers = import("ns:native/ios/Contacts").CNChangeHistoryDeleteContactEvent.Initializers; }
declare var CNChangeHistoryDeleteGroupEvent: typeof import("ns:native/ios/Contacts").CNChangeHistoryDeleteGroupEvent;
type CNChangeHistoryDeleteGroupEvent = import("ns:native/ios/Contacts").CNChangeHistoryDeleteGroupEvent;
declare namespace CNChangeHistoryDeleteGroupEvent { type Initializers = import("ns:native/ios/Contacts").CNChangeHistoryDeleteGroupEvent.Initializers; }
declare var CNChangeHistoryDropEverythingEvent: typeof import("ns:native/ios/Contacts").CNChangeHistoryDropEverythingEvent;
type CNChangeHistoryDropEverythingEvent = import("ns:native/ios/Contacts").CNChangeHistoryDropEverythingEvent;
declare namespace CNChangeHistoryDropEverythingEvent { type Initializers = import("ns:native/ios/Contacts").CNChangeHistoryDropEverythingEvent.Initializers; }
declare var CNChangeHistoryEvent: typeof import("ns:native/ios/Contacts").CNChangeHistoryEvent;
type CNChangeHistoryEvent = import("ns:native/ios/Contacts").CNChangeHistoryEvent;
declare namespace CNChangeHistoryEvent { type Initializers = import("ns:native/ios/Contacts").CNChangeHistoryEvent.Initializers; }
declare var CNChangeHistoryEventVisitor: typeof import("ns:native/ios/Contacts").CNChangeHistoryEventVisitor;
type CNChangeHistoryEventVisitor = import("ns:native/ios/Contacts").CNChangeHistoryEventVisitor;
declare var CNChangeHistoryFetchRequest: typeof import("ns:native/ios/Contacts").CNChangeHistoryFetchRequest;
type CNChangeHistoryFetchRequest = import("ns:native/ios/Contacts").CNChangeHistoryFetchRequest;
declare namespace CNChangeHistoryFetchRequest { type Initializers = import("ns:native/ios/Contacts").CNChangeHistoryFetchRequest.Initializers; }
declare var CNChangeHistoryRemoveMemberFromGroupEvent: typeof import("ns:native/ios/Contacts").CNChangeHistoryRemoveMemberFromGroupEvent;
type CNChangeHistoryRemoveMemberFromGroupEvent = import("ns:native/ios/Contacts").CNChangeHistoryRemoveMemberFromGroupEvent;
declare namespace CNChangeHistoryRemoveMemberFromGroupEvent { type Initializers = import("ns:native/ios/Contacts").CNChangeHistoryRemoveMemberFromGroupEvent.Initializers; }
declare var CNChangeHistoryRemoveSubgroupFromGroupEvent: typeof import("ns:native/ios/Contacts").CNChangeHistoryRemoveSubgroupFromGroupEvent;
type CNChangeHistoryRemoveSubgroupFromGroupEvent = import("ns:native/ios/Contacts").CNChangeHistoryRemoveSubgroupFromGroupEvent;
declare namespace CNChangeHistoryRemoveSubgroupFromGroupEvent { type Initializers = import("ns:native/ios/Contacts").CNChangeHistoryRemoveSubgroupFromGroupEvent.Initializers; }
declare var CNChangeHistoryUpdateContactEvent: typeof import("ns:native/ios/Contacts").CNChangeHistoryUpdateContactEvent;
type CNChangeHistoryUpdateContactEvent = import("ns:native/ios/Contacts").CNChangeHistoryUpdateContactEvent;
declare namespace CNChangeHistoryUpdateContactEvent { type Initializers = import("ns:native/ios/Contacts").CNChangeHistoryUpdateContactEvent.Initializers; }
declare var CNChangeHistoryUpdateGroupEvent: typeof import("ns:native/ios/Contacts").CNChangeHistoryUpdateGroupEvent;
type CNChangeHistoryUpdateGroupEvent = import("ns:native/ios/Contacts").CNChangeHistoryUpdateGroupEvent;
declare namespace CNChangeHistoryUpdateGroupEvent { type Initializers = import("ns:native/ios/Contacts").CNChangeHistoryUpdateGroupEvent.Initializers; }
declare var CNContact: typeof import("ns:native/ios/Contacts").CNContact;
type CNContact = import("ns:native/ios/Contacts").CNContact;
declare namespace CNContact { type Initializers = import("ns:native/ios/Contacts").CNContact.Initializers; }
declare var CNContactBirthdayKey: typeof import("ns:native/ios/Contacts").CNContactBirthdayKey;
declare var CNContactDatesKey: typeof import("ns:native/ios/Contacts").CNContactDatesKey;
declare var CNContactDepartmentNameKey: typeof import("ns:native/ios/Contacts").CNContactDepartmentNameKey;
declare var CNContactDisplayNameOrder: typeof import("ns:native/ios/Contacts").CNContactDisplayNameOrder;
type CNContactDisplayNameOrder = import("ns:native/ios/Contacts").CNContactDisplayNameOrder;
declare namespace CNContactDisplayNameOrder { type UserDefault = import("ns:native/ios/Contacts").CNContactDisplayNameOrder.UserDefault; type GivenNameFirst = import("ns:native/ios/Contacts").CNContactDisplayNameOrder.GivenNameFirst; type FamilyNameFirst = import("ns:native/ios/Contacts").CNContactDisplayNameOrder.FamilyNameFirst; }
declare var CNContactEmailAddressesKey: typeof import("ns:native/ios/Contacts").CNContactEmailAddressesKey;
declare var CNContactFamilyNameKey: typeof import("ns:native/ios/Contacts").CNContactFamilyNameKey;
declare var CNContactFetchRequest: typeof import("ns:native/ios/Contacts").CNContactFetchRequest;
type CNContactFetchRequest = import("ns:native/ios/Contacts").CNContactFetchRequest;
declare namespace CNContactFetchRequest { type Initializers = import("ns:native/ios/Contacts").CNContactFetchRequest.Initializers; }
declare var CNContactFormatter: typeof import("ns:native/ios/Contacts").CNContactFormatter;
type CNContactFormatter = import("ns:native/ios/Contacts").CNContactFormatter;
declare namespace CNContactFormatter { type Initializers = import("ns:native/ios/Contacts").CNContactFormatter.Initializers; }
declare var CNContactFormatterStyle: typeof import("ns:native/ios/Contacts").CNContactFormatterStyle;
type CNContactFormatterStyle = import("ns:native/ios/Contacts").CNContactFormatterStyle;
declare namespace CNContactFormatterStyle { type FullName = import("ns:native/ios/Contacts").CNContactFormatterStyle.FullName; type PhoneticFullName = import("ns:native/ios/Contacts").CNContactFormatterStyle.PhoneticFullName; }
declare var CNContactGivenNameKey: typeof import("ns:native/ios/Contacts").CNContactGivenNameKey;
declare var CNContactIdentifierKey: typeof import("ns:native/ios/Contacts").CNContactIdentifierKey;
declare var CNContactImageDataAvailableKey: typeof import("ns:native/ios/Contacts").CNContactImageDataAvailableKey;
declare var CNContactImageDataKey: typeof import("ns:native/ios/Contacts").CNContactImageDataKey;
declare var CNContactInstantMessageAddressesKey: typeof import("ns:native/ios/Contacts").CNContactInstantMessageAddressesKey;
declare var CNContactJobTitleKey: typeof import("ns:native/ios/Contacts").CNContactJobTitleKey;
declare var CNContactMiddleNameKey: typeof import("ns:native/ios/Contacts").CNContactMiddleNameKey;
declare var CNContactNamePrefixKey: typeof import("ns:native/ios/Contacts").CNContactNamePrefixKey;
declare var CNContactNameSuffixKey: typeof import("ns:native/ios/Contacts").CNContactNameSuffixKey;
declare var CNContactNicknameKey: typeof import("ns:native/ios/Contacts").CNContactNicknameKey;
declare var CNContactNonGregorianBirthdayKey: typeof import("ns:native/ios/Contacts").CNContactNonGregorianBirthdayKey;
declare var CNContactNoteKey: typeof import("ns:native/ios/Contacts").CNContactNoteKey;
declare var CNContactOrganizationNameKey: typeof import("ns:native/ios/Contacts").CNContactOrganizationNameKey;
declare var CNContactPhoneNumbersKey: typeof import("ns:native/ios/Contacts").CNContactPhoneNumbersKey;
declare var CNContactPhoneticFamilyNameKey: typeof import("ns:native/ios/Contacts").CNContactPhoneticFamilyNameKey;
declare var CNContactPhoneticGivenNameKey: typeof import("ns:native/ios/Contacts").CNContactPhoneticGivenNameKey;
declare var CNContactPhoneticMiddleNameKey: typeof import("ns:native/ios/Contacts").CNContactPhoneticMiddleNameKey;
declare var CNContactPhoneticOrganizationNameKey: typeof import("ns:native/ios/Contacts").CNContactPhoneticOrganizationNameKey;
declare var CNContactPostalAddressesKey: typeof import("ns:native/ios/Contacts").CNContactPostalAddressesKey;
declare var CNContactPreviousFamilyNameKey: typeof import("ns:native/ios/Contacts").CNContactPreviousFamilyNameKey;
declare var CNContactProperty: typeof import("ns:native/ios/Contacts").CNContactProperty;
type CNContactProperty = import("ns:native/ios/Contacts").CNContactProperty;
declare namespace CNContactProperty { type Initializers = import("ns:native/ios/Contacts").CNContactProperty.Initializers; }
declare var CNContactPropertyAttribute: typeof import("ns:native/ios/Contacts").CNContactPropertyAttribute;
declare var CNContactPropertyNotFetchedExceptionName: typeof import("ns:native/ios/Contacts").CNContactPropertyNotFetchedExceptionName;
declare var CNContactRelation: typeof import("ns:native/ios/Contacts").CNContactRelation;
type CNContactRelation = import("ns:native/ios/Contacts").CNContactRelation;
declare namespace CNContactRelation { type Initializers = import("ns:native/ios/Contacts").CNContactRelation.Initializers; }
declare var CNContactRelationsKey: typeof import("ns:native/ios/Contacts").CNContactRelationsKey;
declare var CNContactSocialProfilesKey: typeof import("ns:native/ios/Contacts").CNContactSocialProfilesKey;
declare var CNContactSortOrder: typeof import("ns:native/ios/Contacts").CNContactSortOrder;
type CNContactSortOrder = import("ns:native/ios/Contacts").CNContactSortOrder;
declare namespace CNContactSortOrder { type None = import("ns:native/ios/Contacts").CNContactSortOrder.None; type UserDefault = import("ns:native/ios/Contacts").CNContactSortOrder.UserDefault; type GivenName = import("ns:native/ios/Contacts").CNContactSortOrder.GivenName; type FamilyName = import("ns:native/ios/Contacts").CNContactSortOrder.FamilyName; }
declare var CNContactStore: typeof import("ns:native/ios/Contacts").CNContactStore;
type CNContactStore = import("ns:native/ios/Contacts").CNContactStore;
declare namespace CNContactStore { type Initializers = import("ns:native/ios/Contacts").CNContactStore.Initializers; }
declare var CNContactStoreDidChangeNotification: typeof import("ns:native/ios/Contacts").CNContactStoreDidChangeNotification;
declare var CNContactThumbnailImageDataKey: typeof import("ns:native/ios/Contacts").CNContactThumbnailImageDataKey;
declare var CNContactType: typeof import("ns:native/ios/Contacts").CNContactType;
type CNContactType = import("ns:native/ios/Contacts").CNContactType;
declare namespace CNContactType { type Person = import("ns:native/ios/Contacts").CNContactType.Person; type Organization = import("ns:native/ios/Contacts").CNContactType.Organization; }
declare var CNContactTypeKey: typeof import("ns:native/ios/Contacts").CNContactTypeKey;
declare var CNContactUrlAddressesKey: typeof import("ns:native/ios/Contacts").CNContactUrlAddressesKey;
declare var CNContactVCardSerialization: typeof import("ns:native/ios/Contacts").CNContactVCardSerialization;
type CNContactVCardSerialization = import("ns:native/ios/Contacts").CNContactVCardSerialization;
declare namespace CNContactVCardSerialization { type Initializers = import("ns:native/ios/Contacts").CNContactVCardSerialization.Initializers; }
declare var CNContactsUserDefaults: typeof import("ns:native/ios/Contacts").CNContactsUserDefaults;
type CNContactsUserDefaults = import("ns:native/ios/Contacts").CNContactsUserDefaults;
declare namespace CNContactsUserDefaults { type Initializers = import("ns:native/ios/Contacts").CNContactsUserDefaults.Initializers; }
declare var CNContainer: typeof import("ns:native/ios/Contacts").CNContainer;
type CNContainer = import("ns:native/ios/Contacts").CNContainer;
declare namespace CNContainer { type Initializers = import("ns:native/ios/Contacts").CNContainer.Initializers; }
declare var CNContainerIdentifierKey: typeof import("ns:native/ios/Contacts").CNContainerIdentifierKey;
declare var CNContainerNameKey: typeof import("ns:native/ios/Contacts").CNContainerNameKey;
declare var CNContainerType: typeof import("ns:native/ios/Contacts").CNContainerType;
type CNContainerType = import("ns:native/ios/Contacts").CNContainerType;
declare namespace CNContainerType { type Unassigned = import("ns:native/ios/Contacts").CNContainerType.Unassigned; type Local = import("ns:native/ios/Contacts").CNContainerType.Local; type Exchange = import("ns:native/ios/Contacts").CNContainerType.Exchange; type CardDAV = import("ns:native/ios/Contacts").CNContainerType.CardDAV; }
declare var CNContainerTypeKey: typeof import("ns:native/ios/Contacts").CNContainerTypeKey;
declare var CNEntityType: typeof import("ns:native/ios/Contacts").CNEntityType;
type CNEntityType = import("ns:native/ios/Contacts").CNEntityType;
declare namespace CNEntityType { type Contacts = import("ns:native/ios/Contacts").CNEntityType.Contacts; }
declare var CNErrorCode: typeof import("ns:native/ios/Contacts").CNErrorCode;
type CNErrorCode = import("ns:native/ios/Contacts").CNErrorCode;
declare namespace CNErrorCode { type CommunicationError = import("ns:native/ios/Contacts").CNErrorCode.CommunicationError; type DataAccessError = import("ns:native/ios/Contacts").CNErrorCode.DataAccessError; type AuthorizationDenied = import("ns:native/ios/Contacts").CNErrorCode.AuthorizationDenied; type NoAccessableWritableContainers = import("ns:native/ios/Contacts").CNErrorCode.NoAccessableWritableContainers; type UnauthorizedKeys = import("ns:native/ios/Contacts").CNErrorCode.UnauthorizedKeys; type FeatureDisabledByUser = import("ns:native/ios/Contacts").CNErrorCode.FeatureDisabledByUser; type FeatureNotAvailable = import("ns:native/ios/Contacts").CNErrorCode.FeatureNotAvailable; type RecordDoesNotExist = import("ns:native/ios/Contacts").CNErrorCode.RecordDoesNotExist; type InsertedRecordAlreadyExists = import("ns:native/ios/Contacts").CNErrorCode.InsertedRecordAlreadyExists; type ContainmentCycle = import("ns:native/ios/Contacts").CNErrorCode.ContainmentCycle; type ContainmentScope = import("ns:native/ios/Contacts").CNErrorCode.ContainmentScope; type ParentRecordDoesNotExist = import("ns:native/ios/Contacts").CNErrorCode.ParentRecordDoesNotExist; type RecordIdentifierInvalid = import("ns:native/ios/Contacts").CNErrorCode.RecordIdentifierInvalid; type RecordNotWritable = import("ns:native/ios/Contacts").CNErrorCode.RecordNotWritable; type ParentContainerNotWritable = import("ns:native/ios/Contacts").CNErrorCode.ParentContainerNotWritable; type ValidationMultipleErrors = import("ns:native/ios/Contacts").CNErrorCode.ValidationMultipleErrors; type ValidationTypeMismatch = import("ns:native/ios/Contacts").CNErrorCode.ValidationTypeMismatch; type ValidationConfigurationError = import("ns:native/ios/Contacts").CNErrorCode.ValidationConfigurationError; type PredicateInvalid = import("ns:native/ios/Contacts").CNErrorCode.PredicateInvalid; type PolicyViolation = import("ns:native/ios/Contacts").CNErrorCode.PolicyViolation; type ClientIdentifierInvalid = import("ns:native/ios/Contacts").CNErrorCode.ClientIdentifierInvalid; type ClientIdentifierDoesNotExist = import("ns:native/ios/Contacts").CNErrorCode.ClientIdentifierDoesNotExist; type ClientIdentifierCollision = import("ns:native/ios/Contacts").CNErrorCode.ClientIdentifierCollision; type ChangeHistoryExpired = import("ns:native/ios/Contacts").CNErrorCode.ChangeHistoryExpired; type ChangeHistoryInvalidAnchor = import("ns:native/ios/Contacts").CNErrorCode.ChangeHistoryInvalidAnchor; type ChangeHistoryInvalidFetchRequest = import("ns:native/ios/Contacts").CNErrorCode.ChangeHistoryInvalidFetchRequest; type VCardMalformed = import("ns:native/ios/Contacts").CNErrorCode.VCardMalformed; type VCardSummarizationError = import("ns:native/ios/Contacts").CNErrorCode.VCardSummarizationError; }
declare var CNErrorDomain: typeof import("ns:native/ios/Contacts").CNErrorDomain;
declare var CNErrorUserInfoAffectedRecordIdentifiersKey: typeof import("ns:native/ios/Contacts").CNErrorUserInfoAffectedRecordIdentifiersKey;
declare var CNErrorUserInfoAffectedRecordsKey: typeof import("ns:native/ios/Contacts").CNErrorUserInfoAffectedRecordsKey;
declare var CNErrorUserInfoKeyPathsKey: typeof import("ns:native/ios/Contacts").CNErrorUserInfoKeyPathsKey;
declare var CNErrorUserInfoValidationErrorsKey: typeof import("ns:native/ios/Contacts").CNErrorUserInfoValidationErrorsKey;
declare var CNFetchRequest: typeof import("ns:native/ios/Contacts").CNFetchRequest;
type CNFetchRequest = import("ns:native/ios/Contacts").CNFetchRequest;
declare namespace CNFetchRequest { type Initializers = import("ns:native/ios/Contacts").CNFetchRequest.Initializers; }
declare var CNFetchResult: typeof import("ns:native/ios/Contacts").CNFetchResult;
type CNFetchResult<ValueType = any> = import("ns:native/ios/Contacts").CNFetchResult<ValueType>;
declare namespace CNFetchResult { type Initializers<ValueType = any> = import("ns:native/ios/Contacts").CNFetchResult.Initializers<ValueType>; }
declare var CNGroup: typeof import("ns:native/ios/Contacts").CNGroup;
type CNGroup = import("ns:native/ios/Contacts").CNGroup;
declare namespace CNGroup { type Initializers = import("ns:native/ios/Contacts").CNGroup.Initializers; }
declare var CNGroupIdentifierKey: typeof import("ns:native/ios/Contacts").CNGroupIdentifierKey;
declare var CNGroupNameKey: typeof import("ns:native/ios/Contacts").CNGroupNameKey;
declare var CNInstantMessageAddress: typeof import("ns:native/ios/Contacts").CNInstantMessageAddress;
type CNInstantMessageAddress = import("ns:native/ios/Contacts").CNInstantMessageAddress;
declare namespace CNInstantMessageAddress { type Initializers = import("ns:native/ios/Contacts").CNInstantMessageAddress.Initializers; }
declare var CNInstantMessageAddressServiceKey: typeof import("ns:native/ios/Contacts").CNInstantMessageAddressServiceKey;
declare var CNInstantMessageAddressUsernameKey: typeof import("ns:native/ios/Contacts").CNInstantMessageAddressUsernameKey;
declare var CNInstantMessageServiceAIM: typeof import("ns:native/ios/Contacts").CNInstantMessageServiceAIM;
declare var CNInstantMessageServiceFacebook: typeof import("ns:native/ios/Contacts").CNInstantMessageServiceFacebook;
declare var CNInstantMessageServiceGaduGadu: typeof import("ns:native/ios/Contacts").CNInstantMessageServiceGaduGadu;
declare var CNInstantMessageServiceGoogleTalk: typeof import("ns:native/ios/Contacts").CNInstantMessageServiceGoogleTalk;
declare var CNInstantMessageServiceICQ: typeof import("ns:native/ios/Contacts").CNInstantMessageServiceICQ;
declare var CNInstantMessageServiceJabber: typeof import("ns:native/ios/Contacts").CNInstantMessageServiceJabber;
declare var CNInstantMessageServiceMSN: typeof import("ns:native/ios/Contacts").CNInstantMessageServiceMSN;
declare var CNInstantMessageServiceQQ: typeof import("ns:native/ios/Contacts").CNInstantMessageServiceQQ;
declare var CNInstantMessageServiceSkype: typeof import("ns:native/ios/Contacts").CNInstantMessageServiceSkype;
declare var CNInstantMessageServiceYahoo: typeof import("ns:native/ios/Contacts").CNInstantMessageServiceYahoo;
declare var CNKeyDescriptor: typeof import("ns:native/ios/Contacts").CNKeyDescriptor;
type CNKeyDescriptor = import("ns:native/ios/Contacts").CNKeyDescriptor;
declare var CNLabelContactRelationAssistant: typeof import("ns:native/ios/Contacts").CNLabelContactRelationAssistant;
declare var CNLabelContactRelationAunt: typeof import("ns:native/ios/Contacts").CNLabelContactRelationAunt;
declare var CNLabelContactRelationAuntFathersBrothersWife: typeof import("ns:native/ios/Contacts").CNLabelContactRelationAuntFathersBrothersWife;
declare var CNLabelContactRelationAuntFathersElderBrothersWife: typeof import("ns:native/ios/Contacts").CNLabelContactRelationAuntFathersElderBrothersWife;
declare var CNLabelContactRelationAuntFathersElderSister: typeof import("ns:native/ios/Contacts").CNLabelContactRelationAuntFathersElderSister;
declare var CNLabelContactRelationAuntFathersSister: typeof import("ns:native/ios/Contacts").CNLabelContactRelationAuntFathersSister;
declare var CNLabelContactRelationAuntFathersYoungerBrothersWife: typeof import("ns:native/ios/Contacts").CNLabelContactRelationAuntFathersYoungerBrothersWife;
declare var CNLabelContactRelationAuntFathersYoungerSister: typeof import("ns:native/ios/Contacts").CNLabelContactRelationAuntFathersYoungerSister;
declare var CNLabelContactRelationAuntMothersBrothersWife: typeof import("ns:native/ios/Contacts").CNLabelContactRelationAuntMothersBrothersWife;
declare var CNLabelContactRelationAuntMothersElderSister: typeof import("ns:native/ios/Contacts").CNLabelContactRelationAuntMothersElderSister;
declare var CNLabelContactRelationAuntMothersSister: typeof import("ns:native/ios/Contacts").CNLabelContactRelationAuntMothersSister;
declare var CNLabelContactRelationAuntMothersYoungerSister: typeof import("ns:native/ios/Contacts").CNLabelContactRelationAuntMothersYoungerSister;
declare var CNLabelContactRelationAuntParentsElderSister: typeof import("ns:native/ios/Contacts").CNLabelContactRelationAuntParentsElderSister;
declare var CNLabelContactRelationAuntParentsSister: typeof import("ns:native/ios/Contacts").CNLabelContactRelationAuntParentsSister;
declare var CNLabelContactRelationAuntParentsYoungerSister: typeof import("ns:native/ios/Contacts").CNLabelContactRelationAuntParentsYoungerSister;
declare var CNLabelContactRelationBoyfriend: typeof import("ns:native/ios/Contacts").CNLabelContactRelationBoyfriend;
declare var CNLabelContactRelationBrother: typeof import("ns:native/ios/Contacts").CNLabelContactRelationBrother;
declare var CNLabelContactRelationBrotherInLaw: typeof import("ns:native/ios/Contacts").CNLabelContactRelationBrotherInLaw;
declare var CNLabelContactRelationBrotherInLawElderSistersHusband: typeof import("ns:native/ios/Contacts").CNLabelContactRelationBrotherInLawElderSistersHusband;
declare var CNLabelContactRelationBrotherInLawHusbandsBrother: typeof import("ns:native/ios/Contacts").CNLabelContactRelationBrotherInLawHusbandsBrother;
declare var CNLabelContactRelationBrotherInLawHusbandsSistersHusband: typeof import("ns:native/ios/Contacts").CNLabelContactRelationBrotherInLawHusbandsSistersHusband;
declare var CNLabelContactRelationBrotherInLawSistersHusband: typeof import("ns:native/ios/Contacts").CNLabelContactRelationBrotherInLawSistersHusband;
declare var CNLabelContactRelationBrotherInLawSpousesBrother: typeof import("ns:native/ios/Contacts").CNLabelContactRelationBrotherInLawSpousesBrother;
declare var CNLabelContactRelationBrotherInLawWifesBrother: typeof import("ns:native/ios/Contacts").CNLabelContactRelationBrotherInLawWifesBrother;
declare var CNLabelContactRelationBrotherInLawWifesSistersHusband: typeof import("ns:native/ios/Contacts").CNLabelContactRelationBrotherInLawWifesSistersHusband;
declare var CNLabelContactRelationBrotherInLawYoungerSistersHusband: typeof import("ns:native/ios/Contacts").CNLabelContactRelationBrotherInLawYoungerSistersHusband;
declare var CNLabelContactRelationChild: typeof import("ns:native/ios/Contacts").CNLabelContactRelationChild;
declare var CNLabelContactRelationChildInLaw: typeof import("ns:native/ios/Contacts").CNLabelContactRelationChildInLaw;
declare var CNLabelContactRelationCoBrotherInLaw: typeof import("ns:native/ios/Contacts").CNLabelContactRelationCoBrotherInLaw;
declare var CNLabelContactRelationCoFatherInLaw: typeof import("ns:native/ios/Contacts").CNLabelContactRelationCoFatherInLaw;
declare var CNLabelContactRelationCoMotherInLaw: typeof import("ns:native/ios/Contacts").CNLabelContactRelationCoMotherInLaw;
declare var CNLabelContactRelationCoParentInLaw: typeof import("ns:native/ios/Contacts").CNLabelContactRelationCoParentInLaw;
declare var CNLabelContactRelationCoSiblingInLaw: typeof import("ns:native/ios/Contacts").CNLabelContactRelationCoSiblingInLaw;
declare var CNLabelContactRelationCoSisterInLaw: typeof import("ns:native/ios/Contacts").CNLabelContactRelationCoSisterInLaw;
declare var CNLabelContactRelationColleague: typeof import("ns:native/ios/Contacts").CNLabelContactRelationColleague;
declare var CNLabelContactRelationCousin: typeof import("ns:native/ios/Contacts").CNLabelContactRelationCousin;
declare var CNLabelContactRelationCousinFathersBrothersDaughter: typeof import("ns:native/ios/Contacts").CNLabelContactRelationCousinFathersBrothersDaughter;
declare var CNLabelContactRelationCousinFathersBrothersSon: typeof import("ns:native/ios/Contacts").CNLabelContactRelationCousinFathersBrothersSon;
declare var CNLabelContactRelationCousinFathersSistersDaughter: typeof import("ns:native/ios/Contacts").CNLabelContactRelationCousinFathersSistersDaughter;
declare var CNLabelContactRelationCousinFathersSistersSon: typeof import("ns:native/ios/Contacts").CNLabelContactRelationCousinFathersSistersSon;
declare var CNLabelContactRelationCousinGrandparentsSiblingsChild: typeof import("ns:native/ios/Contacts").CNLabelContactRelationCousinGrandparentsSiblingsChild;
declare var CNLabelContactRelationCousinGrandparentsSiblingsDaughter: typeof import("ns:native/ios/Contacts").CNLabelContactRelationCousinGrandparentsSiblingsDaughter;
declare var CNLabelContactRelationCousinGrandparentsSiblingsSon: typeof import("ns:native/ios/Contacts").CNLabelContactRelationCousinGrandparentsSiblingsSon;
declare var CNLabelContactRelationCousinMothersBrothersDaughter: typeof import("ns:native/ios/Contacts").CNLabelContactRelationCousinMothersBrothersDaughter;
declare var CNLabelContactRelationCousinMothersBrothersSon: typeof import("ns:native/ios/Contacts").CNLabelContactRelationCousinMothersBrothersSon;
declare var CNLabelContactRelationCousinMothersSistersDaughter: typeof import("ns:native/ios/Contacts").CNLabelContactRelationCousinMothersSistersDaughter;
declare var CNLabelContactRelationCousinMothersSistersSon: typeof import("ns:native/ios/Contacts").CNLabelContactRelationCousinMothersSistersSon;
declare var CNLabelContactRelationCousinOrSiblingsChild: typeof import("ns:native/ios/Contacts").CNLabelContactRelationCousinOrSiblingsChild;
declare var CNLabelContactRelationCousinParentsSiblingsChild: typeof import("ns:native/ios/Contacts").CNLabelContactRelationCousinParentsSiblingsChild;
declare var CNLabelContactRelationCousinParentsSiblingsDaughter: typeof import("ns:native/ios/Contacts").CNLabelContactRelationCousinParentsSiblingsDaughter;
declare var CNLabelContactRelationCousinParentsSiblingsSon: typeof import("ns:native/ios/Contacts").CNLabelContactRelationCousinParentsSiblingsSon;
declare var CNLabelContactRelationDaughter: typeof import("ns:native/ios/Contacts").CNLabelContactRelationDaughter;
declare var CNLabelContactRelationDaughterInLaw: typeof import("ns:native/ios/Contacts").CNLabelContactRelationDaughterInLaw;
declare var CNLabelContactRelationDaughterInLawOrSisterInLaw: typeof import("ns:native/ios/Contacts").CNLabelContactRelationDaughterInLawOrSisterInLaw;
declare var CNLabelContactRelationDaughterInLawOrStepdaughter: typeof import("ns:native/ios/Contacts").CNLabelContactRelationDaughterInLawOrStepdaughter;
declare var CNLabelContactRelationElderBrother: typeof import("ns:native/ios/Contacts").CNLabelContactRelationElderBrother;
declare var CNLabelContactRelationElderBrotherInLaw: typeof import("ns:native/ios/Contacts").CNLabelContactRelationElderBrotherInLaw;
declare var CNLabelContactRelationElderCousin: typeof import("ns:native/ios/Contacts").CNLabelContactRelationElderCousin;
declare var CNLabelContactRelationElderCousinFathersBrothersDaughter: typeof import("ns:native/ios/Contacts").CNLabelContactRelationElderCousinFathersBrothersDaughter;
declare var CNLabelContactRelationElderCousinFathersBrothersSon: typeof import("ns:native/ios/Contacts").CNLabelContactRelationElderCousinFathersBrothersSon;
declare var CNLabelContactRelationElderCousinFathersSistersDaughter: typeof import("ns:native/ios/Contacts").CNLabelContactRelationElderCousinFathersSistersDaughter;
declare var CNLabelContactRelationElderCousinFathersSistersSon: typeof import("ns:native/ios/Contacts").CNLabelContactRelationElderCousinFathersSistersSon;
declare var CNLabelContactRelationElderCousinMothersBrothersDaughter: typeof import("ns:native/ios/Contacts").CNLabelContactRelationElderCousinMothersBrothersDaughter;
declare var CNLabelContactRelationElderCousinMothersBrothersSon: typeof import("ns:native/ios/Contacts").CNLabelContactRelationElderCousinMothersBrothersSon;
declare var CNLabelContactRelationElderCousinMothersSiblingsDaughterOrFathersSistersDaughter: typeof import("ns:native/ios/Contacts").CNLabelContactRelationElderCousinMothersSiblingsDaughterOrFathersSistersDaughter;
declare var CNLabelContactRelationElderCousinMothersSiblingsSonOrFathersSistersSon: typeof import("ns:native/ios/Contacts").CNLabelContactRelationElderCousinMothersSiblingsSonOrFathersSistersSon;
declare var CNLabelContactRelationElderCousinMothersSistersDaughter: typeof import("ns:native/ios/Contacts").CNLabelContactRelationElderCousinMothersSistersDaughter;
declare var CNLabelContactRelationElderCousinMothersSistersSon: typeof import("ns:native/ios/Contacts").CNLabelContactRelationElderCousinMothersSistersSon;
declare var CNLabelContactRelationElderCousinParentsSiblingsDaughter: typeof import("ns:native/ios/Contacts").CNLabelContactRelationElderCousinParentsSiblingsDaughter;
declare var CNLabelContactRelationElderCousinParentsSiblingsSon: typeof import("ns:native/ios/Contacts").CNLabelContactRelationElderCousinParentsSiblingsSon;
declare var CNLabelContactRelationElderSibling: typeof import("ns:native/ios/Contacts").CNLabelContactRelationElderSibling;
declare var CNLabelContactRelationElderSiblingInLaw: typeof import("ns:native/ios/Contacts").CNLabelContactRelationElderSiblingInLaw;
declare var CNLabelContactRelationElderSister: typeof import("ns:native/ios/Contacts").CNLabelContactRelationElderSister;
declare var CNLabelContactRelationElderSisterInLaw: typeof import("ns:native/ios/Contacts").CNLabelContactRelationElderSisterInLaw;
declare var CNLabelContactRelationEldestBrother: typeof import("ns:native/ios/Contacts").CNLabelContactRelationEldestBrother;
declare var CNLabelContactRelationEldestSister: typeof import("ns:native/ios/Contacts").CNLabelContactRelationEldestSister;
declare var CNLabelContactRelationFather: typeof import("ns:native/ios/Contacts").CNLabelContactRelationFather;
declare var CNLabelContactRelationFatherInLaw: typeof import("ns:native/ios/Contacts").CNLabelContactRelationFatherInLaw;
declare var CNLabelContactRelationFatherInLawHusbandsFather: typeof import("ns:native/ios/Contacts").CNLabelContactRelationFatherInLawHusbandsFather;
declare var CNLabelContactRelationFatherInLawOrStepfather: typeof import("ns:native/ios/Contacts").CNLabelContactRelationFatherInLawOrStepfather;
declare var CNLabelContactRelationFatherInLawWifesFather: typeof import("ns:native/ios/Contacts").CNLabelContactRelationFatherInLawWifesFather;
declare var CNLabelContactRelationFemaleCousin: typeof import("ns:native/ios/Contacts").CNLabelContactRelationFemaleCousin;
declare var CNLabelContactRelationFemaleFriend: typeof import("ns:native/ios/Contacts").CNLabelContactRelationFemaleFriend;
declare var CNLabelContactRelationFemalePartner: typeof import("ns:native/ios/Contacts").CNLabelContactRelationFemalePartner;
declare var CNLabelContactRelationFriend: typeof import("ns:native/ios/Contacts").CNLabelContactRelationFriend;
declare var CNLabelContactRelationGirlfriend: typeof import("ns:native/ios/Contacts").CNLabelContactRelationGirlfriend;
declare var CNLabelContactRelationGirlfriendOrBoyfriend: typeof import("ns:native/ios/Contacts").CNLabelContactRelationGirlfriendOrBoyfriend;
declare var CNLabelContactRelationGrandaunt: typeof import("ns:native/ios/Contacts").CNLabelContactRelationGrandaunt;
declare var CNLabelContactRelationGrandchild: typeof import("ns:native/ios/Contacts").CNLabelContactRelationGrandchild;
declare var CNLabelContactRelationGrandchildOrSiblingsChild: typeof import("ns:native/ios/Contacts").CNLabelContactRelationGrandchildOrSiblingsChild;
declare var CNLabelContactRelationGranddaughter: typeof import("ns:native/ios/Contacts").CNLabelContactRelationGranddaughter;
declare var CNLabelContactRelationGranddaughterDaughtersDaughter: typeof import("ns:native/ios/Contacts").CNLabelContactRelationGranddaughterDaughtersDaughter;
declare var CNLabelContactRelationGranddaughterOrNiece: typeof import("ns:native/ios/Contacts").CNLabelContactRelationGranddaughterOrNiece;
declare var CNLabelContactRelationGranddaughterSonsDaughter: typeof import("ns:native/ios/Contacts").CNLabelContactRelationGranddaughterSonsDaughter;
declare var CNLabelContactRelationGrandfather: typeof import("ns:native/ios/Contacts").CNLabelContactRelationGrandfather;
declare var CNLabelContactRelationGrandfatherFathersFather: typeof import("ns:native/ios/Contacts").CNLabelContactRelationGrandfatherFathersFather;
declare var CNLabelContactRelationGrandfatherMothersFather: typeof import("ns:native/ios/Contacts").CNLabelContactRelationGrandfatherMothersFather;
declare var CNLabelContactRelationGrandmother: typeof import("ns:native/ios/Contacts").CNLabelContactRelationGrandmother;
declare var CNLabelContactRelationGrandmotherFathersMother: typeof import("ns:native/ios/Contacts").CNLabelContactRelationGrandmotherFathersMother;
declare var CNLabelContactRelationGrandmotherMothersMother: typeof import("ns:native/ios/Contacts").CNLabelContactRelationGrandmotherMothersMother;
declare var CNLabelContactRelationGrandnephew: typeof import("ns:native/ios/Contacts").CNLabelContactRelationGrandnephew;
declare var CNLabelContactRelationGrandnephewBrothersGrandson: typeof import("ns:native/ios/Contacts").CNLabelContactRelationGrandnephewBrothersGrandson;
declare var CNLabelContactRelationGrandnephewSistersGrandson: typeof import("ns:native/ios/Contacts").CNLabelContactRelationGrandnephewSistersGrandson;
declare var CNLabelContactRelationGrandniece: typeof import("ns:native/ios/Contacts").CNLabelContactRelationGrandniece;
declare var CNLabelContactRelationGrandnieceBrothersGranddaughter: typeof import("ns:native/ios/Contacts").CNLabelContactRelationGrandnieceBrothersGranddaughter;
declare var CNLabelContactRelationGrandnieceSistersGranddaughter: typeof import("ns:native/ios/Contacts").CNLabelContactRelationGrandnieceSistersGranddaughter;
declare var CNLabelContactRelationGrandparent: typeof import("ns:native/ios/Contacts").CNLabelContactRelationGrandparent;
declare var CNLabelContactRelationGrandson: typeof import("ns:native/ios/Contacts").CNLabelContactRelationGrandson;
declare var CNLabelContactRelationGrandsonDaughtersSon: typeof import("ns:native/ios/Contacts").CNLabelContactRelationGrandsonDaughtersSon;
declare var CNLabelContactRelationGrandsonOrNephew: typeof import("ns:native/ios/Contacts").CNLabelContactRelationGrandsonOrNephew;
declare var CNLabelContactRelationGrandsonSonsSon: typeof import("ns:native/ios/Contacts").CNLabelContactRelationGrandsonSonsSon;
declare var CNLabelContactRelationGranduncle: typeof import("ns:native/ios/Contacts").CNLabelContactRelationGranduncle;
declare var CNLabelContactRelationGreatGrandchild: typeof import("ns:native/ios/Contacts").CNLabelContactRelationGreatGrandchild;
declare var CNLabelContactRelationGreatGrandchildOrSiblingsGrandchild: typeof import("ns:native/ios/Contacts").CNLabelContactRelationGreatGrandchildOrSiblingsGrandchild;
declare var CNLabelContactRelationGreatGranddaughter: typeof import("ns:native/ios/Contacts").CNLabelContactRelationGreatGranddaughter;
declare var CNLabelContactRelationGreatGrandfather: typeof import("ns:native/ios/Contacts").CNLabelContactRelationGreatGrandfather;
declare var CNLabelContactRelationGreatGrandmother: typeof import("ns:native/ios/Contacts").CNLabelContactRelationGreatGrandmother;
declare var CNLabelContactRelationGreatGrandparent: typeof import("ns:native/ios/Contacts").CNLabelContactRelationGreatGrandparent;
declare var CNLabelContactRelationGreatGrandson: typeof import("ns:native/ios/Contacts").CNLabelContactRelationGreatGrandson;
declare var CNLabelContactRelationHusband: typeof import("ns:native/ios/Contacts").CNLabelContactRelationHusband;
declare var CNLabelContactRelationMaleCousin: typeof import("ns:native/ios/Contacts").CNLabelContactRelationMaleCousin;
declare var CNLabelContactRelationMaleFriend: typeof import("ns:native/ios/Contacts").CNLabelContactRelationMaleFriend;
declare var CNLabelContactRelationMalePartner: typeof import("ns:native/ios/Contacts").CNLabelContactRelationMalePartner;
declare var CNLabelContactRelationManager: typeof import("ns:native/ios/Contacts").CNLabelContactRelationManager;
declare var CNLabelContactRelationMother: typeof import("ns:native/ios/Contacts").CNLabelContactRelationMother;
declare var CNLabelContactRelationMotherInLaw: typeof import("ns:native/ios/Contacts").CNLabelContactRelationMotherInLaw;
declare var CNLabelContactRelationMotherInLawHusbandsMother: typeof import("ns:native/ios/Contacts").CNLabelContactRelationMotherInLawHusbandsMother;
declare var CNLabelContactRelationMotherInLawOrStepmother: typeof import("ns:native/ios/Contacts").CNLabelContactRelationMotherInLawOrStepmother;
declare var CNLabelContactRelationMotherInLawWifesMother: typeof import("ns:native/ios/Contacts").CNLabelContactRelationMotherInLawWifesMother;
declare var CNLabelContactRelationNephew: typeof import("ns:native/ios/Contacts").CNLabelContactRelationNephew;
declare var CNLabelContactRelationNephewBrothersSon: typeof import("ns:native/ios/Contacts").CNLabelContactRelationNephewBrothersSon;
declare var CNLabelContactRelationNephewBrothersSonOrHusbandsSiblingsSon: typeof import("ns:native/ios/Contacts").CNLabelContactRelationNephewBrothersSonOrHusbandsSiblingsSon;
declare var CNLabelContactRelationNephewOrCousin: typeof import("ns:native/ios/Contacts").CNLabelContactRelationNephewOrCousin;
declare var CNLabelContactRelationNephewSistersSon: typeof import("ns:native/ios/Contacts").CNLabelContactRelationNephewSistersSon;
declare var CNLabelContactRelationNephewSistersSonOrWifesSiblingsSon: typeof import("ns:native/ios/Contacts").CNLabelContactRelationNephewSistersSonOrWifesSiblingsSon;
declare var CNLabelContactRelationNiece: typeof import("ns:native/ios/Contacts").CNLabelContactRelationNiece;
declare var CNLabelContactRelationNieceBrothersDaughter: typeof import("ns:native/ios/Contacts").CNLabelContactRelationNieceBrothersDaughter;
declare var CNLabelContactRelationNieceBrothersDaughterOrHusbandsSiblingsDaughter: typeof import("ns:native/ios/Contacts").CNLabelContactRelationNieceBrothersDaughterOrHusbandsSiblingsDaughter;
declare var CNLabelContactRelationNieceOrCousin: typeof import("ns:native/ios/Contacts").CNLabelContactRelationNieceOrCousin;
declare var CNLabelContactRelationNieceSistersDaughter: typeof import("ns:native/ios/Contacts").CNLabelContactRelationNieceSistersDaughter;
declare var CNLabelContactRelationNieceSistersDaughterOrWifesSiblingsDaughter: typeof import("ns:native/ios/Contacts").CNLabelContactRelationNieceSistersDaughterOrWifesSiblingsDaughter;
declare var CNLabelContactRelationParent: typeof import("ns:native/ios/Contacts").CNLabelContactRelationParent;
declare var CNLabelContactRelationParentInLaw: typeof import("ns:native/ios/Contacts").CNLabelContactRelationParentInLaw;
declare var CNLabelContactRelationParentsElderSibling: typeof import("ns:native/ios/Contacts").CNLabelContactRelationParentsElderSibling;
declare var CNLabelContactRelationParentsSibling: typeof import("ns:native/ios/Contacts").CNLabelContactRelationParentsSibling;
declare var CNLabelContactRelationParentsSiblingFathersElderSibling: typeof import("ns:native/ios/Contacts").CNLabelContactRelationParentsSiblingFathersElderSibling;
declare var CNLabelContactRelationParentsSiblingFathersSibling: typeof import("ns:native/ios/Contacts").CNLabelContactRelationParentsSiblingFathersSibling;
declare var CNLabelContactRelationParentsSiblingFathersYoungerSibling: typeof import("ns:native/ios/Contacts").CNLabelContactRelationParentsSiblingFathersYoungerSibling;
declare var CNLabelContactRelationParentsSiblingMothersElderSibling: typeof import("ns:native/ios/Contacts").CNLabelContactRelationParentsSiblingMothersElderSibling;
declare var CNLabelContactRelationParentsSiblingMothersSibling: typeof import("ns:native/ios/Contacts").CNLabelContactRelationParentsSiblingMothersSibling;
declare var CNLabelContactRelationParentsSiblingMothersYoungerSibling: typeof import("ns:native/ios/Contacts").CNLabelContactRelationParentsSiblingMothersYoungerSibling;
declare var CNLabelContactRelationParentsYoungerSibling: typeof import("ns:native/ios/Contacts").CNLabelContactRelationParentsYoungerSibling;
declare var CNLabelContactRelationPartner: typeof import("ns:native/ios/Contacts").CNLabelContactRelationPartner;
declare var CNLabelContactRelationSibling: typeof import("ns:native/ios/Contacts").CNLabelContactRelationSibling;
declare var CNLabelContactRelationSiblingInLaw: typeof import("ns:native/ios/Contacts").CNLabelContactRelationSiblingInLaw;
declare var CNLabelContactRelationSiblingsChild: typeof import("ns:native/ios/Contacts").CNLabelContactRelationSiblingsChild;
declare var CNLabelContactRelationSister: typeof import("ns:native/ios/Contacts").CNLabelContactRelationSister;
declare var CNLabelContactRelationSisterInLaw: typeof import("ns:native/ios/Contacts").CNLabelContactRelationSisterInLaw;
declare var CNLabelContactRelationSisterInLawBrothersWife: typeof import("ns:native/ios/Contacts").CNLabelContactRelationSisterInLawBrothersWife;
declare var CNLabelContactRelationSisterInLawElderBrothersWife: typeof import("ns:native/ios/Contacts").CNLabelContactRelationSisterInLawElderBrothersWife;
declare var CNLabelContactRelationSisterInLawHusbandsBrothersWife: typeof import("ns:native/ios/Contacts").CNLabelContactRelationSisterInLawHusbandsBrothersWife;
declare var CNLabelContactRelationSisterInLawHusbandsSister: typeof import("ns:native/ios/Contacts").CNLabelContactRelationSisterInLawHusbandsSister;
declare var CNLabelContactRelationSisterInLawSpousesSister: typeof import("ns:native/ios/Contacts").CNLabelContactRelationSisterInLawSpousesSister;
declare var CNLabelContactRelationSisterInLawWifesBrothersWife: typeof import("ns:native/ios/Contacts").CNLabelContactRelationSisterInLawWifesBrothersWife;
declare var CNLabelContactRelationSisterInLawWifesSister: typeof import("ns:native/ios/Contacts").CNLabelContactRelationSisterInLawWifesSister;
declare var CNLabelContactRelationSisterInLawYoungerBrothersWife: typeof import("ns:native/ios/Contacts").CNLabelContactRelationSisterInLawYoungerBrothersWife;
declare var CNLabelContactRelationSon: typeof import("ns:native/ios/Contacts").CNLabelContactRelationSon;
declare var CNLabelContactRelationSonInLaw: typeof import("ns:native/ios/Contacts").CNLabelContactRelationSonInLaw;
declare var CNLabelContactRelationSonInLawOrBrotherInLaw: typeof import("ns:native/ios/Contacts").CNLabelContactRelationSonInLawOrBrotherInLaw;
declare var CNLabelContactRelationSonInLawOrStepson: typeof import("ns:native/ios/Contacts").CNLabelContactRelationSonInLawOrStepson;
declare var CNLabelContactRelationSpouse: typeof import("ns:native/ios/Contacts").CNLabelContactRelationSpouse;
declare var CNLabelContactRelationStepbrother: typeof import("ns:native/ios/Contacts").CNLabelContactRelationStepbrother;
declare var CNLabelContactRelationStepchild: typeof import("ns:native/ios/Contacts").CNLabelContactRelationStepchild;
declare var CNLabelContactRelationStepdaughter: typeof import("ns:native/ios/Contacts").CNLabelContactRelationStepdaughter;
declare var CNLabelContactRelationStepfather: typeof import("ns:native/ios/Contacts").CNLabelContactRelationStepfather;
declare var CNLabelContactRelationStepmother: typeof import("ns:native/ios/Contacts").CNLabelContactRelationStepmother;
declare var CNLabelContactRelationStepparent: typeof import("ns:native/ios/Contacts").CNLabelContactRelationStepparent;
declare var CNLabelContactRelationStepsister: typeof import("ns:native/ios/Contacts").CNLabelContactRelationStepsister;
declare var CNLabelContactRelationStepson: typeof import("ns:native/ios/Contacts").CNLabelContactRelationStepson;
declare var CNLabelContactRelationTeacher: typeof import("ns:native/ios/Contacts").CNLabelContactRelationTeacher;
declare var CNLabelContactRelationUncle: typeof import("ns:native/ios/Contacts").CNLabelContactRelationUncle;
declare var CNLabelContactRelationUncleFathersBrother: typeof import("ns:native/ios/Contacts").CNLabelContactRelationUncleFathersBrother;
declare var CNLabelContactRelationUncleFathersElderBrother: typeof import("ns:native/ios/Contacts").CNLabelContactRelationUncleFathersElderBrother;
declare var CNLabelContactRelationUncleFathersElderSistersHusband: typeof import("ns:native/ios/Contacts").CNLabelContactRelationUncleFathersElderSistersHusband;
declare var CNLabelContactRelationUncleFathersSistersHusband: typeof import("ns:native/ios/Contacts").CNLabelContactRelationUncleFathersSistersHusband;
declare var CNLabelContactRelationUncleFathersYoungerBrother: typeof import("ns:native/ios/Contacts").CNLabelContactRelationUncleFathersYoungerBrother;
declare var CNLabelContactRelationUncleFathersYoungerSistersHusband: typeof import("ns:native/ios/Contacts").CNLabelContactRelationUncleFathersYoungerSistersHusband;
declare var CNLabelContactRelationUncleMothersBrother: typeof import("ns:native/ios/Contacts").CNLabelContactRelationUncleMothersBrother;
declare var CNLabelContactRelationUncleMothersElderBrother: typeof import("ns:native/ios/Contacts").CNLabelContactRelationUncleMothersElderBrother;
declare var CNLabelContactRelationUncleMothersSistersHusband: typeof import("ns:native/ios/Contacts").CNLabelContactRelationUncleMothersSistersHusband;
declare var CNLabelContactRelationUncleMothersYoungerBrother: typeof import("ns:native/ios/Contacts").CNLabelContactRelationUncleMothersYoungerBrother;
declare var CNLabelContactRelationUncleParentsBrother: typeof import("ns:native/ios/Contacts").CNLabelContactRelationUncleParentsBrother;
declare var CNLabelContactRelationUncleParentsElderBrother: typeof import("ns:native/ios/Contacts").CNLabelContactRelationUncleParentsElderBrother;
declare var CNLabelContactRelationUncleParentsYoungerBrother: typeof import("ns:native/ios/Contacts").CNLabelContactRelationUncleParentsYoungerBrother;
declare var CNLabelContactRelationWife: typeof import("ns:native/ios/Contacts").CNLabelContactRelationWife;
declare var CNLabelContactRelationYoungerBrother: typeof import("ns:native/ios/Contacts").CNLabelContactRelationYoungerBrother;
declare var CNLabelContactRelationYoungerBrotherInLaw: typeof import("ns:native/ios/Contacts").CNLabelContactRelationYoungerBrotherInLaw;
declare var CNLabelContactRelationYoungerCousin: typeof import("ns:native/ios/Contacts").CNLabelContactRelationYoungerCousin;
declare var CNLabelContactRelationYoungerCousinFathersBrothersDaughter: typeof import("ns:native/ios/Contacts").CNLabelContactRelationYoungerCousinFathersBrothersDaughter;
declare var CNLabelContactRelationYoungerCousinFathersBrothersSon: typeof import("ns:native/ios/Contacts").CNLabelContactRelationYoungerCousinFathersBrothersSon;
declare var CNLabelContactRelationYoungerCousinFathersSistersDaughter: typeof import("ns:native/ios/Contacts").CNLabelContactRelationYoungerCousinFathersSistersDaughter;
declare var CNLabelContactRelationYoungerCousinFathersSistersSon: typeof import("ns:native/ios/Contacts").CNLabelContactRelationYoungerCousinFathersSistersSon;
declare var CNLabelContactRelationYoungerCousinMothersBrothersDaughter: typeof import("ns:native/ios/Contacts").CNLabelContactRelationYoungerCousinMothersBrothersDaughter;
declare var CNLabelContactRelationYoungerCousinMothersBrothersSon: typeof import("ns:native/ios/Contacts").CNLabelContactRelationYoungerCousinMothersBrothersSon;
declare var CNLabelContactRelationYoungerCousinMothersSiblingsDaughterOrFathersSistersDaughter: typeof import("ns:native/ios/Contacts").CNLabelContactRelationYoungerCousinMothersSiblingsDaughterOrFathersSistersDaughter;
declare var CNLabelContactRelationYoungerCousinMothersSiblingsSonOrFathersSistersSon: typeof import("ns:native/ios/Contacts").CNLabelContactRelationYoungerCousinMothersSiblingsSonOrFathersSistersSon;
declare var CNLabelContactRelationYoungerCousinMothersSistersDaughter: typeof import("ns:native/ios/Contacts").CNLabelContactRelationYoungerCousinMothersSistersDaughter;
declare var CNLabelContactRelationYoungerCousinMothersSistersSon: typeof import("ns:native/ios/Contacts").CNLabelContactRelationYoungerCousinMothersSistersSon;
declare var CNLabelContactRelationYoungerCousinParentsSiblingsDaughter: typeof import("ns:native/ios/Contacts").CNLabelContactRelationYoungerCousinParentsSiblingsDaughter;
declare var CNLabelContactRelationYoungerCousinParentsSiblingsSon: typeof import("ns:native/ios/Contacts").CNLabelContactRelationYoungerCousinParentsSiblingsSon;
declare var CNLabelContactRelationYoungerSibling: typeof import("ns:native/ios/Contacts").CNLabelContactRelationYoungerSibling;
declare var CNLabelContactRelationYoungerSiblingInLaw: typeof import("ns:native/ios/Contacts").CNLabelContactRelationYoungerSiblingInLaw;
declare var CNLabelContactRelationYoungerSister: typeof import("ns:native/ios/Contacts").CNLabelContactRelationYoungerSister;
declare var CNLabelContactRelationYoungerSisterInLaw: typeof import("ns:native/ios/Contacts").CNLabelContactRelationYoungerSisterInLaw;
declare var CNLabelContactRelationYoungestBrother: typeof import("ns:native/ios/Contacts").CNLabelContactRelationYoungestBrother;
declare var CNLabelContactRelationYoungestSister: typeof import("ns:native/ios/Contacts").CNLabelContactRelationYoungestSister;
declare var CNLabelDateAnniversary: typeof import("ns:native/ios/Contacts").CNLabelDateAnniversary;
declare var CNLabelEmailiCloud: typeof import("ns:native/ios/Contacts").CNLabelEmailiCloud;
declare var CNLabelHome: typeof import("ns:native/ios/Contacts").CNLabelHome;
declare var CNLabelOther: typeof import("ns:native/ios/Contacts").CNLabelOther;
declare var CNLabelPhoneNumberAppleWatch: typeof import("ns:native/ios/Contacts").CNLabelPhoneNumberAppleWatch;
declare var CNLabelPhoneNumberHomeFax: typeof import("ns:native/ios/Contacts").CNLabelPhoneNumberHomeFax;
declare var CNLabelPhoneNumberMain: typeof import("ns:native/ios/Contacts").CNLabelPhoneNumberMain;
declare var CNLabelPhoneNumberMobile: typeof import("ns:native/ios/Contacts").CNLabelPhoneNumberMobile;
declare var CNLabelPhoneNumberOtherFax: typeof import("ns:native/ios/Contacts").CNLabelPhoneNumberOtherFax;
declare var CNLabelPhoneNumberPager: typeof import("ns:native/ios/Contacts").CNLabelPhoneNumberPager;
declare var CNLabelPhoneNumberWorkFax: typeof import("ns:native/ios/Contacts").CNLabelPhoneNumberWorkFax;
declare var CNLabelPhoneNumberiPhone: typeof import("ns:native/ios/Contacts").CNLabelPhoneNumberiPhone;
declare var CNLabelSchool: typeof import("ns:native/ios/Contacts").CNLabelSchool;
declare var CNLabelURLAddressHomePage: typeof import("ns:native/ios/Contacts").CNLabelURLAddressHomePage;
declare var CNLabelWork: typeof import("ns:native/ios/Contacts").CNLabelWork;
declare var CNLabeledValue: typeof import("ns:native/ios/Contacts").CNLabeledValue;
type CNLabeledValue<ValueType = any> = import("ns:native/ios/Contacts").CNLabeledValue<ValueType>;
declare namespace CNLabeledValue { type Initializers<ValueType = any> = import("ns:native/ios/Contacts").CNLabeledValue.Initializers<ValueType>; }
declare var CNMutableContact: typeof import("ns:native/ios/Contacts").CNMutableContact;
type CNMutableContact = import("ns:native/ios/Contacts").CNMutableContact;
declare namespace CNMutableContact { type Initializers = import("ns:native/ios/Contacts").CNMutableContact.Initializers; }
declare var CNMutableGroup: typeof import("ns:native/ios/Contacts").CNMutableGroup;
type CNMutableGroup = import("ns:native/ios/Contacts").CNMutableGroup;
declare namespace CNMutableGroup { type Initializers = import("ns:native/ios/Contacts").CNMutableGroup.Initializers; }
declare var CNMutablePostalAddress: typeof import("ns:native/ios/Contacts").CNMutablePostalAddress;
type CNMutablePostalAddress = import("ns:native/ios/Contacts").CNMutablePostalAddress;
declare namespace CNMutablePostalAddress { type Initializers = import("ns:native/ios/Contacts").CNMutablePostalAddress.Initializers; }
declare var CNPhoneNumber: typeof import("ns:native/ios/Contacts").CNPhoneNumber;
type CNPhoneNumber = import("ns:native/ios/Contacts").CNPhoneNumber;
declare namespace CNPhoneNumber { type Initializers = import("ns:native/ios/Contacts").CNPhoneNumber.Initializers; }
declare var CNPostalAddress: typeof import("ns:native/ios/Contacts").CNPostalAddress;
type CNPostalAddress = import("ns:native/ios/Contacts").CNPostalAddress;
declare namespace CNPostalAddress { type Initializers = import("ns:native/ios/Contacts").CNPostalAddress.Initializers; }
declare var CNPostalAddressCityKey: typeof import("ns:native/ios/Contacts").CNPostalAddressCityKey;
declare var CNPostalAddressCountryKey: typeof import("ns:native/ios/Contacts").CNPostalAddressCountryKey;
declare var CNPostalAddressFormatter: typeof import("ns:native/ios/Contacts").CNPostalAddressFormatter;
type CNPostalAddressFormatter = import("ns:native/ios/Contacts").CNPostalAddressFormatter;
declare namespace CNPostalAddressFormatter { type Initializers = import("ns:native/ios/Contacts").CNPostalAddressFormatter.Initializers; }
declare var CNPostalAddressFormatterStyle: typeof import("ns:native/ios/Contacts").CNPostalAddressFormatterStyle;
type CNPostalAddressFormatterStyle = import("ns:native/ios/Contacts").CNPostalAddressFormatterStyle;
declare namespace CNPostalAddressFormatterStyle { type MailingAddress = import("ns:native/ios/Contacts").CNPostalAddressFormatterStyle.MailingAddress; }
declare var CNPostalAddressISOCountryCodeKey: typeof import("ns:native/ios/Contacts").CNPostalAddressISOCountryCodeKey;
declare var CNPostalAddressLocalizedPropertyNameAttribute: typeof import("ns:native/ios/Contacts").CNPostalAddressLocalizedPropertyNameAttribute;
declare var CNPostalAddressPostalCodeKey: typeof import("ns:native/ios/Contacts").CNPostalAddressPostalCodeKey;
declare var CNPostalAddressPropertyAttribute: typeof import("ns:native/ios/Contacts").CNPostalAddressPropertyAttribute;
declare var CNPostalAddressStateKey: typeof import("ns:native/ios/Contacts").CNPostalAddressStateKey;
declare var CNPostalAddressStreetKey: typeof import("ns:native/ios/Contacts").CNPostalAddressStreetKey;
declare var CNPostalAddressSubAdministrativeAreaKey: typeof import("ns:native/ios/Contacts").CNPostalAddressSubAdministrativeAreaKey;
declare var CNPostalAddressSubLocalityKey: typeof import("ns:native/ios/Contacts").CNPostalAddressSubLocalityKey;
declare var CNSaveRequest: typeof import("ns:native/ios/Contacts").CNSaveRequest;
type CNSaveRequest = import("ns:native/ios/Contacts").CNSaveRequest;
declare namespace CNSaveRequest { type Initializers = import("ns:native/ios/Contacts").CNSaveRequest.Initializers; }
declare var CNSocialProfile: typeof import("ns:native/ios/Contacts").CNSocialProfile;
type CNSocialProfile = import("ns:native/ios/Contacts").CNSocialProfile;
declare namespace CNSocialProfile { type Initializers = import("ns:native/ios/Contacts").CNSocialProfile.Initializers; }
declare var CNSocialProfileServiceFacebook: typeof import("ns:native/ios/Contacts").CNSocialProfileServiceFacebook;
declare var CNSocialProfileServiceFlickr: typeof import("ns:native/ios/Contacts").CNSocialProfileServiceFlickr;
declare var CNSocialProfileServiceGameCenter: typeof import("ns:native/ios/Contacts").CNSocialProfileServiceGameCenter;
declare var CNSocialProfileServiceKey: typeof import("ns:native/ios/Contacts").CNSocialProfileServiceKey;
declare var CNSocialProfileServiceLinkedIn: typeof import("ns:native/ios/Contacts").CNSocialProfileServiceLinkedIn;
declare var CNSocialProfileServiceMySpace: typeof import("ns:native/ios/Contacts").CNSocialProfileServiceMySpace;
declare var CNSocialProfileServiceSinaWeibo: typeof import("ns:native/ios/Contacts").CNSocialProfileServiceSinaWeibo;
declare var CNSocialProfileServiceTencentWeibo: typeof import("ns:native/ios/Contacts").CNSocialProfileServiceTencentWeibo;
declare var CNSocialProfileServiceTwitter: typeof import("ns:native/ios/Contacts").CNSocialProfileServiceTwitter;
declare var CNSocialProfileServiceYelp: typeof import("ns:native/ios/Contacts").CNSocialProfileServiceYelp;
declare var CNSocialProfileURLStringKey: typeof import("ns:native/ios/Contacts").CNSocialProfileURLStringKey;
declare var CNSocialProfileUserIdentifierKey: typeof import("ns:native/ios/Contacts").CNSocialProfileUserIdentifierKey;
declare var CNSocialProfileUsernameKey: typeof import("ns:native/ios/Contacts").CNSocialProfileUsernameKey;

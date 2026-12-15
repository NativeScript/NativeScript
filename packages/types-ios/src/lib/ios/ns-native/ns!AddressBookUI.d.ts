/// <reference path="./ns!AddressBook.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/AddressBookUI" {
import type * as interop from "ns:interop";
import { NSArray, NSBundle, NSCoder, NSDictionary, NSPredicate } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { UINavigationController, UIViewController, UIViewControllerRestoration } from "ns:native/ios/UIKit";
export * from "ns:native/ios/AddressBook";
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
 * @since 2.0
 * @deprecated 9.0
 */
export function ABCreateStringWithAddressDictionary(address: NSDictionary<any, any>, addCountryName: boolean): string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export class ABNewPersonViewController extends UIViewController {

	addressBook: any | null;

	displayedPerson: any | null;

	newPersonViewDelegate: ABNewPersonViewControllerDelegate;

	parentGroup: any | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(args: interop.Args<{}, ABNewPersonViewController.Initializers>);
}

export namespace ABNewPersonViewController {
	/** The initializer token objects ABNewPersonViewController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { nibName: string | null; bundle: NSBundle | null; };
}

export interface ABNewPersonViewControllerDelegate extends NSObjectProtocol {

	newPersonViewControllerDidCompleteWithNewPerson(newPersonView: ABNewPersonViewController, person: any | null): void;
}
export var ABNewPersonViewControllerDelegate: {

	prototype: ABNewPersonViewControllerDelegate;
};

/**
 * @since 2.0
 * @deprecated 9.0
 */
export class ABPeoplePickerNavigationController extends UINavigationController {

	addressBook: any | null;

	displayedProperties: NSArray<number> | null;

	peoplePickerDelegate: ABPeoplePickerNavigationControllerDelegate | null;

	/**
	 * @since 8.0
	 */
	predicateForEnablingPerson: NSPredicate | null;

	/**
	 * @since 8.0
	 */
	predicateForSelectionOfPerson: NSPredicate | null;

	/**
	 * @since 8.0
	 */
	predicateForSelectionOfProperty: NSPredicate | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 5.0
	 */
	constructor(o: { navigationBarClass: typeof NSObject | null; toolbarClass: typeof NSObject | null; }); // inherited from UINavigationController

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(o: { rootViewController: UIViewController; }); // inherited from UINavigationController

	constructor(args: interop.Args<{}, ABPeoplePickerNavigationController.Initializers>);
}

export namespace ABPeoplePickerNavigationController {
	/** The initializer token objects ABPeoplePickerNavigationController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { navigationBarClass: typeof NSObject | null; toolbarClass: typeof NSObject | null; } | { nibName: string | null; bundle: NSBundle | null; } | { rootViewController: UIViewController; };
}

export interface ABPeoplePickerNavigationControllerDelegate extends NSObjectProtocol {

	peoplePickerNavigationControllerDidCancel?(peoplePicker: ABPeoplePickerNavigationController): void;

	/**
	 * @since 8.0
	 */
	peoplePickerNavigationControllerDidSelectPerson?(peoplePicker: ABPeoplePickerNavigationController, person: any): void;

	/**
	 * @since 8.0
	 */
	peoplePickerNavigationControllerDidSelectPersonPropertyIdentifier?(peoplePicker: ABPeoplePickerNavigationController, person: any, property: number, identifier: number): void;

	/**
	 * @since 2.0
	 * @deprecated 8.0
	 */
	peoplePickerNavigationControllerShouldContinueAfterSelectingPerson?(peoplePicker: ABPeoplePickerNavigationController, person: any): boolean;

	/**
	 * @since 2.0
	 * @deprecated 8.0
	 */
	peoplePickerNavigationControllerShouldContinueAfterSelectingPersonPropertyIdentifier?(peoplePicker: ABPeoplePickerNavigationController, person: any, property: number, identifier: number): boolean;
}
export var ABPeoplePickerNavigationControllerDelegate: {

	prototype: ABPeoplePickerNavigationControllerDelegate;
};

/**
 * @since 8.0
 */
export var ABPersonBirthdayProperty: string;

/**
 * @since 8.0
 */
export var ABPersonDatesProperty: string;

/**
 * @since 8.0
 */
export var ABPersonDepartmentNameProperty: string;

/**
 * @since 8.0
 */
export var ABPersonEmailAddressesProperty: string;

/**
 * @since 8.0
 */
export var ABPersonFamilyNameProperty: string;

/**
 * @since 8.0
 */
export var ABPersonGivenNameProperty: string;

/**
 * @since 8.0
 */
export var ABPersonInstantMessageAddressesProperty: string;

/**
 * @since 8.0
 */
export var ABPersonJobTitleProperty: string;

/**
 * @since 8.0
 */
export var ABPersonMiddleNameProperty: string;

/**
 * @since 8.0
 */
export var ABPersonNamePrefixProperty: string;

/**
 * @since 8.0
 */
export var ABPersonNameSuffixProperty: string;

/**
 * @since 8.0
 */
export var ABPersonNicknameProperty: string;

/**
 * @since 8.0
 */
export var ABPersonNoteProperty: string;

/**
 * @since 8.0
 */
export var ABPersonOrganizationNameProperty: string;

/**
 * @since 8.0
 */
export var ABPersonPhoneNumbersProperty: string;

/**
 * @since 8.0
 */
export var ABPersonPhoneticFamilyNameProperty: string;

/**
 * @since 8.0
 */
export var ABPersonPhoneticGivenNameProperty: string;

/**
 * @since 8.0
 */
export var ABPersonPhoneticMiddleNameProperty: string;

/**
 * @since 8.0
 */
export var ABPersonPostalAddressesProperty: string;

/**
 * @since 8.0
 */
export var ABPersonPreviousFamilyNameProperty: string;

/**
 * @since 8.0
 */
export var ABPersonRelatedNamesProperty: string;

/**
 * @since 8.0
 */
export var ABPersonSocialProfilesProperty: string;

/**
 * @since 8.0
 */
export var ABPersonUrlAddressesProperty: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export class ABPersonViewController extends UIViewController implements UIViewControllerRestoration {

	static viewControllerWithRestorationIdentifierPathCoder(identifierComponents: NSArray<string> | string[], coder: NSCoder): UIViewController | null;

	addressBook: any | null;

	/**
	 * @since 4.0
	 */
	allowsActions: boolean;

	allowsEditing: boolean;

	displayedPerson: any;

	displayedProperties: NSArray<number> | null;

	personViewDelegate: ABPersonViewControllerDelegate | null;

	/**
	 * @since 4.0
	 */
	shouldShowLinkedPeople: boolean;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(args: interop.Args<{}, ABPersonViewController.Initializers>);

	setHighlightedItemForPropertyWithIdentifier(property: number, identifier: number): void;
}

export namespace ABPersonViewController {
	/** The initializer token objects ABPersonViewController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { nibName: string | null; bundle: NSBundle | null; };
}

export interface ABPersonViewControllerDelegate extends NSObjectProtocol {

	personViewControllerShouldPerformDefaultActionForPersonPropertyIdentifier(personViewController: ABPersonViewController, person: any, property: number, identifier: number): boolean;
}
export var ABPersonViewControllerDelegate: {

	prototype: ABPersonViewControllerDelegate;
};

/**
 * @since 2.0
 * @deprecated 9.0
 */
export class ABUnknownPersonViewController extends UIViewController {

	addressBook: any | null;

	allowsActions: boolean;

	allowsAddingToAddressBook: boolean;

	alternateName: string | null;

	displayedPerson: any;

	message: string | null;

	unknownPersonViewDelegate: ABUnknownPersonViewControllerDelegate | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(args: interop.Args<{}, ABUnknownPersonViewController.Initializers>);
}

export namespace ABUnknownPersonViewController {
	/** The initializer token objects ABUnknownPersonViewController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { nibName: string | null; bundle: NSBundle | null; };
}

export interface ABUnknownPersonViewControllerDelegate extends NSObjectProtocol {

	unknownPersonViewControllerDidResolveToPerson(unknownCardViewController: ABUnknownPersonViewController, person: any | null): void;

	/**
	 * @since 3.0
	 */
	unknownPersonViewControllerShouldPerformDefaultActionForPersonPropertyIdentifier?(personViewController: ABUnknownPersonViewController, person: any, property: number, identifier: number): boolean;
}
export var ABUnknownPersonViewControllerDelegate: {

	prototype: ABUnknownPersonViewControllerDelegate;
};
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/AddressBookUI": typeof import("ns:native/ios/AddressBookUI");
	}
}

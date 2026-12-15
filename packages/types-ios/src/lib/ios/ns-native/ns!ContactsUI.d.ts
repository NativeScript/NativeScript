/// <reference path="./ns!Contacts.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/ContactsUI" {
import type * as interop from "ns:interop";
import { CNContact, CNContactProperty, CNContactStore, CNContainer, CNGroup, CNKeyDescriptor } from "ns:native/ios/Contacts";
import { NSArray, NSBundle, NSCoder, NSPredicate } from "ns:native/ios/Foundation";
import { NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { UIViewController } from "ns:native/ios/UIKit";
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
 * @since 9.0
 */
export interface CNContactPickerDelegate extends NSObjectProtocol {

	contactPickerDidCancel?(picker: CNContactPickerViewController): void;

	contactPickerDidSelectContact?(picker: CNContactPickerViewController, contact: CNContact): void;

	contactPickerDidSelectContactProperties?(picker: CNContactPickerViewController, contactProperties: NSArray<CNContactProperty> | CNContactProperty[]): void;

	contactPickerDidSelectContactProperty?(picker: CNContactPickerViewController, contactProperty: CNContactProperty): void;

	contactPickerDidSelectContacts?(picker: CNContactPickerViewController, contacts: NSArray<CNContact> | CNContact[]): void;
}
export var CNContactPickerDelegate: {

	prototype: CNContactPickerDelegate;
};

/**
 * @since 9.0
 */
export class CNContactPickerViewController extends UIViewController {

	delegate: CNContactPickerDelegate | null;

	displayedPropertyKeys: NSArray<string> | null;

	predicateForEnablingContact: NSPredicate | null;

	predicateForSelectionOfContact: NSPredicate | null;

	predicateForSelectionOfProperty: NSPredicate | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(args: interop.Args<{}, CNContactPickerViewController.Initializers>);
}

export namespace CNContactPickerViewController {
	/** The initializer token objects CNContactPickerViewController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { nibName: string | null; bundle: NSBundle | null; };
}

/**
 * @since 9.0
 */
export class CNContactViewController extends UIViewController {

	static descriptorForRequiredKeys(): CNKeyDescriptor;

	static viewControllerForContact(contact: CNContact): CNContactViewController;

	static viewControllerForNewContact(contact: CNContact | null): CNContactViewController;

	static viewControllerForUnknownContact(contact: CNContact): CNContactViewController;

	allowsActions: boolean;

	allowsEditing: boolean;

	alternateName: string | null;

	readonly contact: CNContact;

	contactStore: CNContactStore | null;

	delegate: CNContactViewControllerDelegate | null;

	displayedPropertyKeys: NSArray<any> | null;

	message: string | null;

	parentContainer: CNContainer | null;

	parentGroup: CNGroup | null;

	shouldShowLinkedContacts: boolean;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(args: interop.Args<{}, CNContactViewController.Initializers>);

	highlightPropertyWithKeyIdentifier(key: string, identifier: string | null): void;
}

export namespace CNContactViewController {
	/** The initializer token objects CNContactViewController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { nibName: string | null; bundle: NSBundle | null; };
}

/**
 * @since 9.0
 */
export interface CNContactViewControllerDelegate extends NSObjectProtocol {

	contactViewControllerDidCompleteWithContact?(viewController: CNContactViewController, contact: CNContact | null): void;

	contactViewControllerShouldPerformDefaultActionForContactProperty?(viewController: CNContactViewController, property: CNContactProperty): boolean;
}
export var CNContactViewControllerDelegate: {

	prototype: CNContactViewControllerDelegate;
};
}

declare module "ns:native/ios/UIKit" {
import type * as interop from "ns:interop";
import { CNContact } from "ns:native/ios/Contacts";

export namespace UIApplicationShortcutIcon {

	function iconWithContact(contact: CNContact): UIApplicationShortcutIcon;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/ContactsUI": typeof import("ns:native/ios/ContactsUI");
	}
}

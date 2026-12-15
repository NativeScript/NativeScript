/// <reference path="./ns!CloudKit.d.ts" />
/// <reference path="./ns!CoreSpotlight.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/CoreData" {
import type * as interop from "ns:interop";
import { CKContainer, CKDatabaseScope, CKRecord, CKRecordID, CKRecordZoneID, CKShare, CKShareMetadata, CKShareParticipant, CKUserIdentityLookupInfo } from "ns:native/ios/CloudKit";
import { CSSearchableIndex, CSSearchableItemAttributeSet } from "ns:native/ios/CoreSpotlight";
import { NSArray, NSBundle, NSCoder, NSCoding, NSCopying, NSData, NSDictionary, NSError, NSExpression, NSExpressionType, NSFastEnumeration, NSIndexPath, NSLocking, NSMutableDictionary, NSNotification, NSOrderedCollectionDifference, NSPredicate, NSProgress, NSSecureCoding, NSSet, NSSortDescriptor, NSURL, NSUUID, NSUndoManager, NSValue } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { NSDiffableDataSourceSnapshot } from "ns:native/ios/UIKit";
export * from "ns:native/ios/CloudKit";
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
 * @since 3.0
 */
export var NSAddedPersistentStoresKey: string;

/**
 * @since 3.0
 */
export var NSAffectedObjectsErrorKey: string;

/**
 * @since 3.0
 */
export var NSAffectedStoresErrorKey: string;

/**
 * @since 8.0
 */
export class NSAsynchronousFetchRequest<ResultType> extends NSPersistentStoreRequest {

	static alloc<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static alloc<ResultType>(): NSAsynchronousFetchRequest<ResultType>; // inherited from NSObject

	static new<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static new<ResultType>(): NSAsynchronousFetchRequest<ResultType>; // inherited from NSObject

	readonly completionBlock: (p1: NSAsynchronousFetchResult<any>) => void | null;

	estimatedResultCount: number;

	readonly fetchRequest: NSFetchRequest<NSFetchRequestResult>;

	constructor(); // inherited from NSObject

	constructor(o: { fetchRequest: NSFetchRequest<NSFetchRequestResult>; completionBlock: (p1: NSAsynchronousFetchResult<NSFetchRequestResult>) => void | null; });

	constructor(args: interop.Args<{}, NSAsynchronousFetchRequest.Initializers<ResultType>>);

	initWithFetchRequestCompletionBlock(request: NSFetchRequest<NSFetchRequestResult>, blk: (p1: NSAsynchronousFetchResult<NSFetchRequestResult>) => void | null): this;
}

export namespace NSAsynchronousFetchRequest {
	/** The initializer token objects NSAsynchronousFetchRequest answers to, for [interop.initializer.args]. */
	type Initializers<ResultType> = Record<string, never> | { fetchRequest: NSFetchRequest<NSFetchRequestResult>; completionBlock: (p1: NSAsynchronousFetchResult<NSFetchRequestResult>) => void | null; };
}

/**
 * @since 8.0
 */
export class NSAsynchronousFetchResult<ResultType> extends NSPersistentStoreAsynchronousResult {

	static alloc<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static alloc<ResultType>(): NSAsynchronousFetchResult<ResultType>; // inherited from NSObject

	static new<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static new<ResultType>(): NSAsynchronousFetchResult<ResultType>; // inherited from NSObject

	readonly fetchRequest: NSAsynchronousFetchRequest<NSFetchRequestResult>;

	readonly finalResult: NSArray<NSFetchRequestResult> | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSAsynchronousFetchResult.Initializers<ResultType>>);
}

export namespace NSAsynchronousFetchResult {
	/** The initializer token objects NSAsynchronousFetchResult answers to, for [interop.initializer.args]. */
	type Initializers<ResultType> = Record<string, never>;
}

/**
 * @since 3.0
 */
export class NSAtomicStore extends NSPersistentStore {

	constructor(o: { persistentStoreCoordinator: NSPersistentStoreCoordinator | null; configurationName: string | null; URL: NSURL; options: NSDictionary<any, any> | null; }); // inherited from NSPersistentStore

	constructor(args: interop.Args<{}, NSAtomicStore.Initializers>);

	addCacheNodes(cacheNodes: NSSet<NSAtomicStoreCacheNode>): void;

	cacheNodeForObjectID(objectID: NSManagedObjectID): NSAtomicStoreCacheNode | null;

	cacheNodes(): NSSet<NSAtomicStoreCacheNode>;

	load(error?: interop.Reference<NSError>): boolean;

	newCacheNodeForManagedObject(managedObject: NSManagedObject): NSAtomicStoreCacheNode;

	newReferenceObjectForManagedObject(managedObject: NSManagedObject): any;

	objectIDForEntityReferenceObject(entity: NSEntityDescription, data: any): NSManagedObjectID;

	referenceObjectForObjectID(objectID: NSManagedObjectID): any;

	save(error?: interop.Reference<NSError>): boolean;

	updateCacheNodeFromManagedObject(node: NSAtomicStoreCacheNode, managedObject: NSManagedObject): void;

	willRemoveCacheNodes(cacheNodes: NSSet<NSAtomicStoreCacheNode>): void;
}

export namespace NSAtomicStore {
	/** The initializer token objects NSAtomicStore answers to, for [interop.initializer.args]. */
	type Initializers = { persistentStoreCoordinator: NSPersistentStoreCoordinator | null; configurationName: string | null; URL: NSURL; options: NSDictionary<any, any> | null; };
}

/**
 * @since 3.0
 */
export class NSAtomicStoreCacheNode extends NSObject {

	readonly objectID: NSManagedObjectID;

	propertyCache: NSMutableDictionary<string, any> | null;

	constructor(); // inherited from NSObject

	constructor(o: { objectID: NSManagedObjectID; });

	constructor(args: interop.Args<{}, NSAtomicStoreCacheNode.Initializers>);

	initWithObjectID(moid: NSManagedObjectID): this;
}

export namespace NSAtomicStoreCacheNode {
	/** The initializer token objects NSAtomicStoreCacheNode answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { objectID: NSManagedObjectID; };
}

/**
 * @since 3.0
 */
export class NSAttributeDescription extends NSPropertyDescription {

	/**
	 * @since 15.0
	 */
	allowsCloudEncryption: boolean;

	/**
	 * @since 5.0
	 */
	allowsExternalBinaryDataStorage: boolean;

	attributeType: NSAttributeType;

	attributeValueClassName: string | null;

	defaultValue: any | null;

	/**
	 * @since 13.0
	 */
	preservesValueInHistoryOnDeletion: boolean;

	/**
	 * @since 3.0
	 */
	valueTransformerName: string | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSAttributeDescription.Initializers>);
}

export namespace NSAttributeDescription {
	/** The initializer token objects NSAttributeDescription answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export const enum NSAttributeType {

	UndefinedAttributeType = 0,

	Integer16AttributeType = 100,

	Integer32AttributeType = 200,

	Integer64AttributeType = 300,

	DecimalAttributeType = 400,

	DoubleAttributeType = 500,

	FloatAttributeType = 600,

	StringAttributeType = 700,

	BooleanAttributeType = 800,

	DateAttributeType = 900,

	BinaryDataAttributeType = 1000,

	UUIDAttributeType = 1100,

	URIAttributeType = 1200,

	TransformableAttributeType = 1800,

	ObjectIDAttributeType = 2000,

	CompositeAttributeType = 2100
}

/**
 * @since 9.0
 */
export class NSBatchDeleteRequest extends NSPersistentStoreRequest {

	readonly fetchRequest: NSFetchRequest<any>;

	resultType: NSBatchDeleteRequestResultType;

	constructor(o: { fetchRequest: NSFetchRequest<any>; });

	constructor(o: { objectIDs: NSArray<NSManagedObjectID> | NSManagedObjectID[]; });

	constructor(args: interop.Args<{}, NSBatchDeleteRequest.Initializers>);

	initWithFetchRequest(fetch: NSFetchRequest<any>): this;

	initWithObjectIDs(objects: NSArray<NSManagedObjectID> | NSManagedObjectID[]): this;
}

export namespace NSBatchDeleteRequest {
	/** The initializer token objects NSBatchDeleteRequest answers to, for [interop.initializer.args]. */
	type Initializers = { fetchRequest: NSFetchRequest<any>; } | { objectIDs: NSArray<NSManagedObjectID> | NSManagedObjectID[]; };
}

/**
 * @since 9.0
 */
export const enum NSBatchDeleteRequestResultType {

	ResultTypeStatusOnly = 0,

	ResultTypeObjectIDs = 1,

	ResultTypeCount = 2
}

/**
 * @since 9.0
 */
export class NSBatchDeleteResult extends NSPersistentStoreResult {

	readonly result: any | null;

	readonly resultType: NSBatchDeleteRequestResultType;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSBatchDeleteResult.Initializers>);
}

export namespace NSBatchDeleteResult {
	/** The initializer token objects NSBatchDeleteResult answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 13.0
 */
export class NSBatchInsertRequest extends NSPersistentStoreRequest {

	/**
	 * @since 14.0
	 */
	static batchInsertRequestWithEntityNameDictionaryHandler(entityName: string, handler: (p1: NSMutableDictionary<string, any>) => boolean): NSBatchInsertRequest;

	/**
	 * @since 14.0
	 */
	static batchInsertRequestWithEntityNameManagedObjectHandler(entityName: string, handler: (p1: NSManagedObject) => boolean): NSBatchInsertRequest;

	static batchInsertRequestWithEntityNameObjects(entityName: string, dictionaries: NSArray<NSDictionary<string, any>> | NSDictionary<string, any>[]): NSBatchInsertRequest;

	/**
	 * @since 14.0
	 */
	dictionaryHandler: (p1: NSMutableDictionary<string, any>) => boolean | null;

	readonly entity: NSEntityDescription | null;

	readonly entityName: string;

	/**
	 * @since 14.0
	 */
	managedObjectHandler: (p1: NSManagedObject) => boolean | null;

	objectsToInsert: NSArray<NSDictionary<string, any>> | null;

	resultType: NSBatchInsertRequestResultType;

	constructor(); // inherited from NSObject

	/**
	 * @since 14.0
	 */
	constructor(o: { entity: NSEntityDescription; dictionaryHandler: (p1: NSMutableDictionary<string, any>) => boolean; });

	/**
	 * @since 14.0
	 */
	constructor(o: { entity: NSEntityDescription; managedObjectHandler: (p1: NSManagedObject) => boolean; });

	/**
	 * @since 14.0
	 */
	constructor(o: { entityName: string; dictionaryHandler: (p1: NSMutableDictionary<string, any>) => boolean; });

	/**
	 * @since 14.0
	 */
	constructor(o: { entityName: string; managedObjectHandler: (p1: NSManagedObject) => boolean; });

	constructor(o: { entityName: string; objects: NSArray<NSDictionary<string, any>> | NSDictionary<string, any>[]; });

	constructor(o: { entity: NSEntityDescription; objects: NSArray<NSDictionary<string, any>> | NSDictionary<string, any>[]; });

	constructor(args: interop.Args<{}, NSBatchInsertRequest.Initializers>);

	/**
	 * @since 14.0
	 */
	initWithEntityDictionaryHandler(entity: NSEntityDescription, handler: (p1: NSMutableDictionary<string, any>) => boolean): this;

	/**
	 * @since 14.0
	 */
	initWithEntityManagedObjectHandler(entity: NSEntityDescription, handler: (p1: NSManagedObject) => boolean): this;

	/**
	 * @since 14.0
	 */
	initWithEntityNameDictionaryHandler(entityName: string, handler: (p1: NSMutableDictionary<string, any>) => boolean): this;

	/**
	 * @since 14.0
	 */
	initWithEntityNameManagedObjectHandler(entityName: string, handler: (p1: NSManagedObject) => boolean): this;

	initWithEntityNameObjects(entityName: string, dictionaries: NSArray<NSDictionary<string, any>> | NSDictionary<string, any>[]): this;

	initWithEntityObjects(entity: NSEntityDescription, dictionaries: NSArray<NSDictionary<string, any>> | NSDictionary<string, any>[]): this;
}

export namespace NSBatchInsertRequest {
	/** The initializer token objects NSBatchInsertRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { entity: NSEntityDescription; dictionaryHandler: (p1: NSMutableDictionary<string, any>) => boolean; } | { entity: NSEntityDescription; managedObjectHandler: (p1: NSManagedObject) => boolean; } | { entityName: string; dictionaryHandler: (p1: NSMutableDictionary<string, any>) => boolean; } | { entityName: string; managedObjectHandler: (p1: NSManagedObject) => boolean; } | { entityName: string; objects: NSArray<NSDictionary<string, any>> | NSDictionary<string, any>[]; } | { entity: NSEntityDescription; objects: NSArray<NSDictionary<string, any>> | NSDictionary<string, any>[]; };
}

/**
 * @since 13.0
 */
export const enum NSBatchInsertRequestResultType {

	StatusOnly = 0,

	ObjectIDs = 1,

	Count = 2
}

/**
 * @since 13.0
 */
export class NSBatchInsertResult extends NSPersistentStoreResult {

	readonly result: any | null;

	readonly resultType: NSBatchInsertRequestResultType;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSBatchInsertResult.Initializers>);
}

export namespace NSBatchInsertResult {
	/** The initializer token objects NSBatchInsertResult answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export class NSBatchUpdateRequest extends NSPersistentStoreRequest {

	static batchUpdateRequestWithEntityName(entityName: string): NSBatchUpdateRequest;

	readonly entity: NSEntityDescription;

	readonly entityName: string;

	includesSubentities: boolean;

	predicate: NSPredicate | null;

	propertiesToUpdate: NSDictionary<any, any> | null;

	resultType: NSBatchUpdateRequestResultType;

	constructor(); // inherited from NSObject

	constructor(o: { entity: NSEntityDescription; });

	constructor(o: { entityName: string; });

	constructor(args: interop.Args<{}, NSBatchUpdateRequest.Initializers>);

	initWithEntity(entity: NSEntityDescription): this;

	initWithEntityName(entityName: string): this;
}

export namespace NSBatchUpdateRequest {
	/** The initializer token objects NSBatchUpdateRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { entity: NSEntityDescription; } | { entityName: string; };
}

/**
 * @since 8.0
 */
export const enum NSBatchUpdateRequestResultType {

	StatusOnlyResultType = 0,

	UpdatedObjectIDsResultType = 1,

	UpdatedObjectsCountResultType = 2
}

/**
 * @since 8.0
 */
export class NSBatchUpdateResult extends NSPersistentStoreResult {

	readonly result: any | null;

	readonly resultType: NSBatchUpdateRequestResultType;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSBatchUpdateResult.Initializers>);
}

export namespace NSBatchUpdateResult {
	/** The initializer token objects NSBatchUpdateResult answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export var NSBinaryStoreInsecureDecodingCompatibilityOption: string;

/**
 * @since 11.0
 */
export var NSBinaryStoreSecureDecodingClasses: string;

/**
 * @since 3.0
 */
export var NSBinaryStoreType: string;

/**
 * @since 17.0
 */
export class NSCompositeAttributeDescription extends NSAttributeDescription {

	elements: NSArray<NSAttributeDescription>;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSCompositeAttributeDescription.Initializers>);
}

export namespace NSCompositeAttributeDescription {
	/** The initializer token objects NSCompositeAttributeDescription answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 9.0
 */
export class NSConstraintConflict extends NSObject {

	readonly conflictingObjects: NSArray<NSManagedObject>;

	readonly conflictingSnapshots: NSArray<NSDictionary<any, any>>;

	readonly constraint: NSArray<string>;

	readonly constraintValues: NSDictionary<string, any>;

	readonly databaseObject: NSManagedObject | null;

	readonly databaseSnapshot: NSDictionary<string, any> | null;

	constructor(); // inherited from NSObject

	constructor(o: { constraint: NSArray<string> | string[]; databaseObject: NSManagedObject | null; databaseSnapshot: NSDictionary<any, any> | null; conflictingObjects: NSArray<NSManagedObject> | NSManagedObject[]; conflictingSnapshots: NSArray<any> | any[]; });

	constructor(args: interop.Args<{}, NSConstraintConflict.Initializers>);

	initWithConstraintDatabaseObjectDatabaseSnapshotConflictingObjectsConflictingSnapshots(contraint: NSArray<string> | string[], databaseObject: NSManagedObject | null, databaseSnapshot: NSDictionary<any, any> | null, conflictingObjects: NSArray<NSManagedObject> | NSManagedObject[], conflictingSnapshots: NSArray<any> | any[]): this;
}

export namespace NSConstraintConflict {
	/** The initializer token objects NSConstraintConflict answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { constraint: NSArray<string> | string[]; databaseObject: NSManagedObject | null; databaseSnapshot: NSDictionary<any, any> | null; conflictingObjects: NSArray<NSManagedObject> | NSManagedObject[]; conflictingSnapshots: NSArray<any> | any[]; };
}

/**
 * @since 11.0
 */
export class NSCoreDataCoreSpotlightDelegate extends NSObject {

	/**
	 * @since 15.0
	 */
	readonly indexingEnabled: boolean;

	/**
	 * @since 13.0
	 */
	constructor(o: { forStoreWithDescription: NSPersistentStoreDescription; coordinator: NSPersistentStoreCoordinator; });

	/**
	 * @since 11.0
	 * @deprecated 15.0
	 */
	constructor(o: { forStoreWithDescription: NSPersistentStoreDescription; model: NSManagedObjectModel; });

	constructor(args: interop.Args<{}, NSCoreDataCoreSpotlightDelegate.Initializers>);

	attributeSetForObject(object: NSManagedObject): CSSearchableItemAttributeSet | null;

	/**
	 * @since 14.0
	 */
	deleteSpotlightIndexWithCompletionHandler(completionHandler: (p1: NSError | null) => void): void;

	domainIdentifier(): string;

	indexName(): string | null;

	/**
	 * @since 13.0
	 */
	initForStoreWithDescriptionCoordinator(description: NSPersistentStoreDescription, psc: NSPersistentStoreCoordinator): this;

	/**
	 * @since 11.0
	 * @deprecated 15.0
	 */
	initForStoreWithDescriptionModel(description: NSPersistentStoreDescription, model: NSManagedObjectModel): this;

	searchableIndexReindexAllSearchableItemsWithAcknowledgementHandler(searchableIndex: CSSearchableIndex, acknowledgementHandler: () => void): void;

	searchableIndexReindexSearchableItemsWithIdentifiersAcknowledgementHandler(searchableIndex: CSSearchableIndex, identifiers: NSArray<string> | string[], acknowledgementHandler: () => void): void;

	/**
	 * @since 13.0
	 */
	startSpotlightIndexing(): void;

	/**
	 * @since 13.0
	 */
	stopSpotlightIndexing(): void;
}

export namespace NSCoreDataCoreSpotlightDelegate {
	/** The initializer token objects NSCoreDataCoreSpotlightDelegate answers to, for [interop.initializer.args]. */
	type Initializers = { forStoreWithDescription: NSPersistentStoreDescription; coordinator: NSPersistentStoreCoordinator; } | { forStoreWithDescription: NSPersistentStoreDescription; model: NSManagedObjectModel; };
}

/**
 * @since 14.0
 */
export var NSCoreDataCoreSpotlightDelegateIndexDidUpdateNotification: string;

/**
 * @since 11.0
 */
export var NSCoreDataCoreSpotlightExporter: string;

export const NSCoreDataError: number;

export var NSCoreDataVersionNumber: number;

/**
 * @since 17.0
 */
export class NSCustomMigrationStage extends NSMigrationStage {

	readonly currentModel: NSManagedObjectModelReference;

	didMigrateHandler: (p1: NSStagedMigrationManager, p2: NSCustomMigrationStage, p3: interop.Pointer | interop.Reference<NSError | null> | null) => boolean | null;

	readonly nextModel: NSManagedObjectModelReference;

	willMigrateHandler: (p1: NSStagedMigrationManager, p2: NSCustomMigrationStage, p3: interop.Pointer | interop.Reference<NSError | null> | null) => boolean | null;

	constructor(o: { currentModelReference: NSManagedObjectModelReference; nextModelReference: NSManagedObjectModelReference; });

	constructor(args: interop.Args<{}, NSCustomMigrationStage.Initializers>);

	initWithCurrentModelReferenceNextModelReference(currentModel: NSManagedObjectModelReference, nextModel: NSManagedObjectModelReference): this;
}

export namespace NSCustomMigrationStage {
	/** The initializer token objects NSCustomMigrationStage answers to, for [interop.initializer.args]. */
	type Initializers = { currentModelReference: NSManagedObjectModelReference; nextModelReference: NSManagedObjectModelReference; };
}

export const enum NSDeleteRule {

	NoActionDeleteRule = 0,

	NullifyDeleteRule = 1,

	CascadeDeleteRule = 2,

	DenyDeleteRule = 3
}

/**
 * @since 10.3
 */
export var NSDeletedObjectIDsKey: string;

/**
 * @since 3.0
 */
export var NSDeletedObjectsKey: string;

/**
 * @since 13.0
 */
export class NSDerivedAttributeDescription extends NSAttributeDescription {

	derivationExpression: NSExpression | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSDerivedAttributeDescription.Initializers>);
}

export namespace NSDerivedAttributeDescription {
	/** The initializer token objects NSDerivedAttributeDescription answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 3.0
 */
export var NSDetailedErrorsKey: string;

/**
 * @since 3.0
 */
export class NSEntityDescription extends NSObject implements NSCoding, NSCopying, NSFastEnumeration {

	static entityForNameInManagedObjectContext(entityName: string, context: NSManagedObjectContext): NSEntityDescription | null;

	static insertNewObjectForEntityForNameInManagedObjectContext(entityName: string, context: NSManagedObjectContext): NSManagedObject;

	abstract: boolean;

	readonly attributesByName: NSDictionary<string, NSAttributeDescription>;

	/**
	 * @since 3.0
	 * @deprecated 11.0
	 */
	compoundIndexes: NSArray<NSArray<any>>;

	/**
	 * @since 11.0
	 */
	coreSpotlightDisplayNameExpression: NSExpression;

	/**
	 * @since 11.0
	 */
	indexes: NSArray<NSFetchIndexDescription>;

	managedObjectClassName: string;

	readonly managedObjectModel: NSManagedObjectModel;

	name: string | null;

	properties: NSArray<NSPropertyDescription>;

	readonly propertiesByName: NSDictionary<string, NSPropertyDescription>;

	readonly relationshipsByName: NSDictionary<string, NSRelationshipDescription>;

	/**
	 * @since 3.0
	 */
	renamingIdentifier: string | null;

	subentities: NSArray<NSEntityDescription>;

	readonly subentitiesByName: NSDictionary<string, NSEntityDescription>;

	readonly superentity: NSEntityDescription | null;

	/**
	 * @since 9.0
	 */
	uniquenessConstraints: NSArray<NSArray<any>>;

	userInfo: NSDictionary<any, any> | null;

	/**
	 * @since 3.0
	 */
	readonly versionHash: NSData;

	/**
	 * @since 3.0
	 */
	versionHashModifier: string | null;
	[Symbol.iterator](): Iterator<any>;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSEntityDescription.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 3.0
	 */
	isKindOfEntity(entity: NSEntityDescription): boolean;

	relationshipsWithDestinationEntity(entity: NSEntityDescription): NSArray<NSRelationshipDescription>;
}

export namespace NSEntityDescription {
	/** The initializer token objects NSEntityDescription answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 3.0
 */
export class NSEntityMapping extends NSObject {

	attributeMappings: NSArray<NSPropertyMapping> | null;

	destinationEntityName: string | null;

	destinationEntityVersionHash: NSData | null;

	entityMigrationPolicyClassName: string | null;

	mappingType: NSEntityMappingType;

	name: string;

	relationshipMappings: NSArray<NSPropertyMapping> | null;

	sourceEntityName: string | null;

	sourceEntityVersionHash: NSData | null;

	sourceExpression: NSExpression | null;

	userInfo: NSDictionary<any, any> | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSEntityMapping.Initializers>);
}

export namespace NSEntityMapping {
	/** The initializer token objects NSEntityMapping answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const enum NSEntityMappingType {

	UndefinedEntityMappingType = 0,

	CustomEntityMappingType = 1,

	AddEntityMappingType = 2,

	RemoveEntityMappingType = 3,

	CopyEntityMappingType = 4,

	TransformEntityMappingType = 5
}

/**
 * @since 3.0
 */
export class NSEntityMigrationPolicy extends NSObject {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSEntityMigrationPolicy.Initializers>);

	beginEntityMappingManagerError(mapping: NSEntityMapping, manager: NSMigrationManager, error?: interop.Reference<NSError>): boolean;

	createDestinationInstancesForSourceInstanceEntityMappingManagerError(sInstance: NSManagedObject, mapping: NSEntityMapping, manager: NSMigrationManager, error?: interop.Reference<NSError>): boolean;

	createRelationshipsForDestinationInstanceEntityMappingManagerError(dInstance: NSManagedObject, mapping: NSEntityMapping, manager: NSMigrationManager, error?: interop.Reference<NSError>): boolean;

	endEntityMappingManagerError(mapping: NSEntityMapping, manager: NSMigrationManager, error?: interop.Reference<NSError>): boolean;

	endInstanceCreationForEntityMappingManagerError(mapping: NSEntityMapping, manager: NSMigrationManager, error?: interop.Reference<NSError>): boolean;

	endRelationshipCreationForEntityMappingManagerError(mapping: NSEntityMapping, manager: NSMigrationManager, error?: interop.Reference<NSError>): boolean;

	performCustomValidationForEntityMappingManagerError(mapping: NSEntityMapping, manager: NSMigrationManager, error?: interop.Reference<NSError>): boolean;
}

export namespace NSEntityMigrationPolicy {
	/** The initializer token objects NSEntityMigrationPolicy answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const NSEntityMigrationPolicyError: number;

/**
 * @since 3.0
 */
export var NSErrorMergePolicy: any;

/**
 * @since 3.0
 */
export var NSErrorMergePolicyVar: any;

/**
 * @since 3.0
 */
export class NSExpressionDescription extends NSPropertyDescription {

	expression: NSExpression | null;

	expressionResultType: NSAttributeType;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSExpressionDescription.Initializers>);
}

export namespace NSExpressionDescription {
	/** The initializer token objects NSExpressionDescription answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export const NSExternalRecordImportError: number;

/**
 * @since 11.0
 */
export class NSFetchIndexDescription extends NSObject implements NSCoding, NSCopying {

	elements: NSArray<NSFetchIndexElementDescription>;

	readonly entity: NSEntityDescription | null;

	name: string;

	partialIndexPredicate: NSPredicate | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { name: string; elements: NSArray<NSFetchIndexElementDescription> | NSFetchIndexElementDescription[] | null; });

	constructor(args: interop.Args<{}, NSFetchIndexDescription.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithNameElements(name: string, elements: NSArray<NSFetchIndexElementDescription> | NSFetchIndexElementDescription[] | null): this;
}

export namespace NSFetchIndexDescription {
	/** The initializer token objects NSFetchIndexDescription answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { name: string; elements: NSArray<NSFetchIndexElementDescription> | NSFetchIndexElementDescription[] | null; };
}

/**
 * @since 11.0
 */
export class NSFetchIndexElementDescription extends NSObject implements NSCoding, NSCopying {

	ascending: boolean;

	collationType: NSFetchIndexElementType;

	readonly indexDescription: NSFetchIndexDescription | null;

	readonly property: NSPropertyDescription | null;

	readonly propertyName: string | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { property: NSPropertyDescription; collationType: NSFetchIndexElementType; });

	constructor(args: interop.Args<{}, NSFetchIndexElementDescription.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithPropertyCollationType(property: NSPropertyDescription, collationType: NSFetchIndexElementType): this;
}

export namespace NSFetchIndexElementDescription {
	/** The initializer token objects NSFetchIndexElementDescription answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { property: NSPropertyDescription; collationType: NSFetchIndexElementType; };
}

/**
 * @since 11.0
 */
export const enum NSFetchIndexElementType {

	Binary = 0,

	RTree = 1
}

/**
 * @since 3.0
 */
export class NSFetchRequest<ResultType> extends NSPersistentStoreRequest implements NSCoding, NSCopying {

	static alloc<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static alloc<ResultType>(): NSFetchRequest<ResultType>; // inherited from NSObject

	/**
	 * @since 4.0
	 */
	static fetchRequestWithEntityName<ResultType>(entityName: string): NSFetchRequest<ResultType>;

	static new<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static new<ResultType>(): NSFetchRequest<ResultType>; // inherited from NSObject

	entity: NSEntityDescription | null;

	/**
	 * @since 4.0
	 */
	readonly entityName: string | null;

	/**
	 * @since 3.0
	 */
	fetchBatchSize: number;

	fetchLimit: number;

	/**
	 * @since 3.0
	 */
	fetchOffset: number;

	/**
	 * @since 5.0
	 */
	havingPredicate: NSPredicate | null;

	/**
	 * @since 3.0
	 */
	includesPendingChanges: boolean;

	/**
	 * @since 3.0
	 */
	includesPropertyValues: boolean;

	/**
	 * @since 3.0
	 */
	includesSubentities: boolean;

	predicate: NSPredicate | null;

	/**
	 * @since 3.0
	 */
	propertiesToFetch: NSArray<any> | null;

	/**
	 * @since 5.0
	 */
	propertiesToGroupBy: NSArray<any> | null;

	/**
	 * @since 3.0
	 */
	relationshipKeyPathsForPrefetching: NSArray<string> | null;

	/**
	 * @since 3.0
	 */
	resultType: NSFetchRequestResultType;

	/**
	 * @since 3.0
	 */
	returnsDistinctResults: boolean;

	/**
	 * @since 3.0
	 */
	returnsObjectsAsFaults: boolean;

	/**
	 * @since 5.0
	 */
	shouldRefreshRefetchedObjects: boolean;

	sortDescriptors: NSArray<NSSortDescriptor> | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 4.0
	 */
	constructor(o: { entityName: string; });

	constructor(args: interop.Args<{}, NSFetchRequest.Initializers<ResultType>>);

	encodeWithCoder(coder: NSCoder): void;

	/**
	 * @since 10.0
	 */
	execute(error?: interop.Reference<NSError>): NSArray<NSFetchRequestResult> | null;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 4.0
	 */
	initWithEntityName(entityName: string): this;
}

export namespace NSFetchRequest {
	/** The initializer token objects NSFetchRequest answers to, for [interop.initializer.args]. */
	type Initializers<ResultType> = Record<string, never> | { coder: NSCoder; } | { entityName: string; };
}

/**
 * @since 3.0
 */
export class NSFetchRequestExpression extends NSExpression {

	static expressionForFetchContextCountOnly(fetch: NSExpression, context: NSExpression, countFlag: boolean): NSExpression;

	readonly contextExpression: NSExpression;

	readonly countOnlyRequest: boolean;

	readonly requestExpression: NSExpression;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { expressionType: NSExpressionType; }); // inherited from NSExpression

	constructor(args: interop.Args<{}, NSFetchRequestExpression.Initializers>);
}

export namespace NSFetchRequestExpression {
	/** The initializer token objects NSFetchRequestExpression answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { expressionType: NSExpressionType; };
}

export var NSFetchRequestExpressionType: NSExpressionType;

export interface NSFetchRequestResult extends NSObjectProtocol {
}
export var NSFetchRequestResult: {

	prototype: NSFetchRequestResult;
};

export const enum NSFetchRequestResultType {

	ManagedObjectResultType = 0,

	ManagedObjectIDResultType = 1,

	DictionaryResultType = 2,

	CountResultType = 4
}

/**
 * @since 3.0
 */
export class NSFetchedPropertyDescription extends NSPropertyDescription {

	fetchRequest: NSFetchRequest<any> | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSFetchedPropertyDescription.Initializers>);
}

export namespace NSFetchedPropertyDescription {
	/** The initializer token objects NSFetchedPropertyDescription answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 3.0
 */
export const enum NSFetchedResultsChangeType {

	Insert = 1,

	Delete = 2,

	Move = 3,

	Update = 4
}

/**
 * @since 3.0
 */
export class NSFetchedResultsController<ResultType> extends NSObject {

	static alloc<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static alloc<ResultType>(): NSFetchedResultsController<ResultType>; // inherited from NSObject

	static deleteCacheWithName(name: string | null): void;

	static new<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static new<ResultType>(): NSFetchedResultsController<ResultType>; // inherited from NSObject

	readonly cacheName: string | null;

	delegate: NSFetchedResultsControllerDelegate | null;

	readonly fetchRequest: NSFetchRequest<NSFetchRequestResult>;

	readonly fetchedObjects: NSArray<NSFetchRequestResult> | null;

	readonly managedObjectContext: NSManagedObjectContext;

	readonly sectionIndexTitles: NSArray<string>;

	readonly sectionNameKeyPath: string | null;

	readonly sections: NSArray<NSFetchedResultsSectionInfo> | null;

	constructor(); // inherited from NSObject

	constructor(o: { fetchRequest: NSFetchRequest<NSFetchRequestResult>; managedObjectContext: NSManagedObjectContext; sectionNameKeyPath: string | null; cacheName: string | null; });

	constructor(args: interop.Args<{}, NSFetchedResultsController.Initializers<ResultType>>);

	indexPathForObject(object: NSFetchRequestResult): NSIndexPath | null;

	initWithFetchRequestManagedObjectContextSectionNameKeyPathCacheName(fetchRequest: NSFetchRequest<NSFetchRequestResult>, context: NSManagedObjectContext, sectionNameKeyPath: string | null, name: string | null): this;

	objectAtIndexPath(indexPath: NSIndexPath): NSFetchRequestResult;

	performFetch(error?: interop.Reference<NSError>): boolean;

	sectionForSectionIndexTitleAtIndex(title: string, sectionIndex: number): number;

	sectionIndexTitleForSectionName(sectionName: string): string | null;
}

export namespace NSFetchedResultsController {
	/** The initializer token objects NSFetchedResultsController answers to, for [interop.initializer.args]. */
	type Initializers<ResultType> = Record<string, never> | { fetchRequest: NSFetchRequest<NSFetchRequestResult>; managedObjectContext: NSManagedObjectContext; sectionNameKeyPath: string | null; cacheName: string | null; };
}

export interface NSFetchedResultsControllerDelegate extends NSObjectProtocol {

	controllerDidChangeContent?(controller: NSFetchedResultsController<any>): void;

	/**
	 * @since 13.0
	 */
	controllerDidChangeContentWithDifference?(controller: NSFetchedResultsController<any>, diff: NSOrderedCollectionDifference<NSManagedObjectID>): void;

	/**
	 * @since 13.0
	 */
	controllerDidChangeContentWithSnapshot?(controller: NSFetchedResultsController<any>, snapshot: NSDiffableDataSourceSnapshot<string, NSManagedObjectID>): void;

	controllerDidChangeObjectAtIndexPathForChangeTypeNewIndexPath?(controller: NSFetchedResultsController<any>, anObject: any, indexPath: NSIndexPath | null, type: NSFetchedResultsChangeType, newIndexPath: NSIndexPath | null): void;

	controllerDidChangeSectionAtIndexForChangeType?(controller: NSFetchedResultsController<any>, sectionInfo: NSFetchedResultsSectionInfo, sectionIndex: number, type: NSFetchedResultsChangeType): void;

	/**
	 * @since 4.0
	 */
	controllerSectionIndexTitleForSectionName?(controller: NSFetchedResultsController<any>, sectionName: string): string | null;

	controllerWillChangeContent?(controller: NSFetchedResultsController<any>): void;
}
export var NSFetchedResultsControllerDelegate: {

	prototype: NSFetchedResultsControllerDelegate;
};

export interface NSFetchedResultsSectionInfo {

	indexTitle: string | null;

	name: string;

	numberOfObjects: number;

	objects: NSArray<any> | null;
}
export var NSFetchedResultsSectionInfo: {

	prototype: NSFetchedResultsSectionInfo;
};

/**
 * @since 3.0
 */
export var NSIgnorePersistentStoreVersioningOption: string;

/**
 * @since 3.0
 */
export var NSInMemoryStoreType: string;

/**
 * @since 5.0
 */
export class NSIncrementalStore extends NSPersistentStore {

	static identifierForNewStoreAtURL(storeURL: NSURL): any;

	constructor(o: { persistentStoreCoordinator: NSPersistentStoreCoordinator | null; configurationName: string | null; URL: NSURL; options: NSDictionary<any, any> | null; }); // inherited from NSPersistentStore

	constructor(args: interop.Args<{}, NSIncrementalStore.Initializers>);

	executeRequestWithContextError(request: NSPersistentStoreRequest, context: NSManagedObjectContext | null, error?: interop.Reference<NSError>): any | null;

	managedObjectContextDidRegisterObjectsWithIDs(objectIDs: NSArray<NSManagedObjectID> | NSManagedObjectID[]): void;

	managedObjectContextDidUnregisterObjectsWithIDs(objectIDs: NSArray<NSManagedObjectID> | NSManagedObjectID[]): void;

	newObjectIDForEntityReferenceObject(entity: NSEntityDescription, data: any): NSManagedObjectID;

	newValueForRelationshipForObjectWithIDWithContextError(relationship: NSRelationshipDescription, objectID: NSManagedObjectID, context: NSManagedObjectContext | null, error?: interop.Reference<NSError>): any | null;

	newValuesForObjectWithIDWithContextError(objectID: NSManagedObjectID, context: NSManagedObjectContext, error?: interop.Reference<NSError>): NSIncrementalStoreNode | null;

	obtainPermanentIDsForObjectsError(array: NSArray<NSManagedObject> | NSManagedObject[], error?: interop.Reference<NSError>): NSArray<NSManagedObjectID> | null;

	referenceObjectForObjectID(objectID: NSManagedObjectID): any;
}

export namespace NSIncrementalStore {
	/** The initializer token objects NSIncrementalStore answers to, for [interop.initializer.args]. */
	type Initializers = { persistentStoreCoordinator: NSPersistentStoreCoordinator | null; configurationName: string | null; URL: NSURL; options: NSDictionary<any, any> | null; };
}

/**
 * @since 5.0
 */
export class NSIncrementalStoreNode extends NSObject {

	readonly objectID: NSManagedObjectID;

	readonly version: number;

	constructor(); // inherited from NSObject

	constructor(o: { objectID: NSManagedObjectID; withValues: NSDictionary<string, any>; version: number; });

	constructor(args: interop.Args<{}, NSIncrementalStoreNode.Initializers>);

	initWithObjectIDWithValuesVersion(objectID: NSManagedObjectID, values: NSDictionary<string, any>, version: number): this;

	updateWithValuesVersion(values: NSDictionary<string, any>, version: number): void;

	valueForPropertyDescription(prop: NSPropertyDescription): any | null;
}

export namespace NSIncrementalStoreNode {
	/** The initializer token objects NSIncrementalStoreNode answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { objectID: NSManagedObjectID; withValues: NSDictionary<string, any>; version: number; };
}

/**
 * @since 3.0
 */
export var NSInferMappingModelAutomaticallyOption: string;

export const NSInferredMappingModelError: number;

/**
 * @since 10.3
 */
export var NSInsertedObjectIDsKey: string;

/**
 * @since 3.0
 */
export var NSInsertedObjectsKey: string;

/**
 * @since 3.0
 */
export var NSInvalidatedAllObjectsKey: string;

/**
 * @since 10.3
 */
export var NSInvalidatedObjectIDsKey: string;

/**
 * @since 3.0
 */
export var NSInvalidatedObjectsKey: string;

/**
 * @since 17.0
 */
export class NSLightweightMigrationStage extends NSMigrationStage {

	readonly versionChecksums: NSArray<string>;

	constructor(o: { versionChecksums: NSArray<string> | string[]; });

	constructor(args: interop.Args<{}, NSLightweightMigrationStage.Initializers>);

	initWithVersionChecksums(versionChecksums: NSArray<string> | string[]): this;
}

export namespace NSLightweightMigrationStage {
	/** The initializer token objects NSLightweightMigrationStage answers to, for [interop.initializer.args]. */
	type Initializers = { versionChecksums: NSArray<string> | string[]; };
}

/**
 * @since 3.0
 */
export class NSManagedObject extends NSObject implements NSFetchRequestResult {

	/**
	 * @since 10.0
	 */
	static entity(): NSEntityDescription;

	/**
	 * @since 10.0
	 */
	static fetchRequest(): NSFetchRequest<any>;

	readonly deleted: boolean;

	readonly entity: NSEntityDescription;

	readonly fault: boolean;

	/**
	 * @since 3.0
	 */
	readonly faultingState: number;

	/**
	 * @since 5.0
	 */
	readonly hasChanges: boolean;

	/**
	 * @since 7.0
	 */
	readonly hasPersistentChangedValues: boolean;

	readonly inserted: boolean;

	readonly managedObjectContext: NSManagedObjectContext | null;

	readonly objectID: NSManagedObjectID;

	readonly updated: boolean;

	/**
	 * @since 3.0
	 */
	static readonly contextShouldIgnoreUnmodeledPropertyChanges: boolean;

	constructor(); // inherited from NSObject

	/**
	 * @since 10.0
	 */
	constructor(o: { context: NSManagedObjectContext; });

	constructor(o: { entity: NSEntityDescription; insertIntoManagedObjectContext: NSManagedObjectContext | null; });

	constructor(args: interop.Args<{}, NSManagedObject.Initializers>);

	awakeFromFetch(): void;

	awakeFromInsert(): void;

	/**
	 * @since 3.0
	 */
	awakeFromSnapshotEvents(flags: NSSnapshotEventType): void;

	changedValues(): NSDictionary<string, any>;

	/**
	 * @since 5.0
	 */
	changedValuesForCurrentEvent(): NSDictionary<string, any>;

	committedValuesForKeys(keys: NSArray<string> | string[] | null): NSDictionary<string, any>;

	didAccessValueForKey(key: string | null): void;

	didSave(): void;

	didTurnIntoFault(): void;

	/**
	 * @since 3.0
	 */
	hasFaultForRelationshipNamed(key: string): boolean;

	/**
	 * @since 10.0
	 */
	initWithContext(moc: NSManagedObjectContext): this;

	initWithEntityInsertIntoManagedObjectContext(entity: NSEntityDescription, context: NSManagedObjectContext | null): this;

	/**
	 * @since 8.3
	 */
	objectIDsForRelationshipNamed(key: string): NSArray<NSManagedObjectID>;

	/**
	 * @since 3.0
	 */
	prepareForDeletion(): void;

	primitiveValueForKey(key: string): any | null;

	setPrimitiveValueForKey(value: any | null, key: string): void;

	validateForDelete(error?: interop.Reference<NSError>): boolean;

	validateForInsert(error?: interop.Reference<NSError>): boolean;

	validateForUpdate(error?: interop.Reference<NSError>): boolean;

	willAccessValueForKey(key: string | null): void;

	willSave(): void;

	/**
	 * @since 3.0
	 */
	willTurnIntoFault(): void;
}

export namespace NSManagedObject {
	/** The initializer token objects NSManagedObject answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { context: NSManagedObjectContext; } | { entity: NSEntityDescription; insertIntoManagedObjectContext: NSManagedObjectContext | null; };
}

export const NSManagedObjectConstraintMergeError: number;

export const NSManagedObjectConstraintValidationError: number;

/**
 * @since 3.0
 */
export class NSManagedObjectContext extends NSObject implements NSCoding, NSLocking {

	/**
	 * @since 9.0
	 */
	static mergeChangesFromRemoteContextSaveIntoContexts(changeNotificationData: NSDictionary<any, any>, contexts: NSArray<NSManagedObjectContext> | NSManagedObjectContext[]): void;

	/**
	 * @since 10.0
	 */
	automaticallyMergesChangesFromParent: boolean;

	/**
	 * @since 5.0
	 */
	readonly concurrencyType: NSManagedObjectContextConcurrencyType;

	readonly deletedObjects: NSSet<NSManagedObject>;

	readonly hasChanges: boolean;

	readonly insertedObjects: NSSet<NSManagedObject>;

	mergePolicy: any;

	/**
	 * @since 8.0
	 */
	name: string | null;

	/**
	 * @since 5.0
	 */
	parentContext: NSManagedObjectContext | null;

	persistentStoreCoordinator: NSPersistentStoreCoordinator | null;

	propagatesDeletesAtEndOfEvent: boolean;

	/**
	 * @since 10.0
	 */
	readonly queryGenerationToken: NSQueryGenerationToken | null;

	readonly registeredObjects: NSSet<NSManagedObject>;

	retainsRegisteredObjects: boolean;

	/**
	 * @since 9.0
	 */
	shouldDeleteInaccessibleFaults: boolean;

	stalenessInterval: number;

	/**
	 * @since 11.0
	 */
	transactionAuthor: string | null;

	undoManager: NSUndoManager | null;

	readonly updatedObjects: NSSet<NSManagedObject>;

	/**
	 * @since 5.0
	 */
	readonly userInfo: NSMutableDictionary<any, any>;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 5.0
	 */
	constructor(o: { concurrencyType: NSManagedObjectContextConcurrencyType; });

	constructor(args: interop.Args<{}, NSManagedObjectContext.Initializers>);

	assignObjectToPersistentStore(object: any, store: NSPersistentStore): void;

	/**
	 * @since 3.0
	 */
	countForFetchRequestError(request: NSFetchRequest<any>, error?: interop.Reference<NSError>): number;

	deleteObject(object: NSManagedObject): void;

	detectConflictsForObject(object: NSManagedObject): void;

	encodeWithCoder(coder: NSCoder): void;

	executeFetchRequestError(request: NSFetchRequest<any>, error?: interop.Reference<NSError>): NSArray<any> | null;

	/**
	 * @since 8.0
	 */
	executeRequestError(request: NSPersistentStoreRequest, error?: interop.Reference<NSError>): NSPersistentStoreResult | null;

	/**
	 * @since 3.0
	 */
	existingObjectWithIDError(objectID: NSManagedObjectID, error?: interop.Reference<NSError>): NSManagedObject | null;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 5.0
	 */
	initWithConcurrencyType(ct: NSManagedObjectContextConcurrencyType): this;

	insertObject(object: NSManagedObject): void;

	lock(): void;

	/**
	 * @since 3.0
	 */
	mergeChangesFromContextDidSaveNotification(notification: NSNotification): void;

	objectRegisteredForID(objectID: NSManagedObjectID): NSManagedObject | null;

	objectWithID(objectID: NSManagedObjectID): NSManagedObject;

	/**
	 * @since 3.0
	 */
	obtainPermanentIDsForObjectsError(objects: NSArray<NSManagedObject> | NSManagedObject[], error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 5.0
	 */
	performBlock(block: () => void): void;

	/**
	 * @since 5.0
	 */
	performBlockAndWait(block: () => void): void;

	processPendingChanges(): void;

	redo(): void;

	/**
	 * @since 8.3
	 */
	refreshAllObjects(): void;

	refreshObjectMergeChanges(object: NSManagedObject, flag: boolean): void;

	reset(): void;

	rollback(): void;

	save(error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 10.0
	 */
	setQueryGenerationFromTokenError(generation: NSQueryGenerationToken | null, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 9.0
	 */
	shouldHandleInaccessibleFaultForObjectIDTriggeredByProperty(fault: NSManagedObject, oid: NSManagedObjectID, property: NSPropertyDescription | null): boolean;

	/**
	 * @since 3.0
	 * @deprecated 8.0
	 */
	tryLock(): boolean;

	undo(): void;

	unlock(): void;
}

export namespace NSManagedObjectContext {
	/** The initializer token objects NSManagedObjectContext answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { concurrencyType: NSManagedObjectContextConcurrencyType; };
}

/**
 * @since 5.0
 */
export const enum NSManagedObjectContextConcurrencyType {

	ConfinementConcurrencyType = 0,

	PrivateQueueConcurrencyType = 1,

	MainQueueConcurrencyType = 2
}

/**
 * @since 10.3
 */
export var NSManagedObjectContextDidMergeChangesObjectIDsNotification: string;

/**
 * @since 3.0
 */
export var NSManagedObjectContextDidSaveNotification: string;

/**
 * @since 10.3
 */
export var NSManagedObjectContextDidSaveObjectIDsNotification: string;

export const NSManagedObjectContextLockingError: number;

/**
 * @since 3.0
 */
export var NSManagedObjectContextObjectsDidChangeNotification: string;

/**
 * @since 10.0
 */
export var NSManagedObjectContextQueryGenerationKey: string;

/**
 * @since 3.0
 */
export var NSManagedObjectContextWillSaveNotification: string;

export const NSManagedObjectExternalRelationshipError: number;

/**
 * @since 3.0
 */
export class NSManagedObjectID extends NSObject implements NSCopying, NSFetchRequestResult {

	readonly entity: NSEntityDescription;

	readonly persistentStore: NSPersistentStore | null;

	readonly temporaryID: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSManagedObjectID.Initializers>);

	URIRepresentation(): NSURL;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace NSManagedObjectID {
	/** The initializer token objects NSManagedObjectID answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const NSManagedObjectMergeError: number;

/**
 * @since 3.0
 */
export class NSManagedObjectModel extends NSObject implements NSCoding, NSCopying, NSFastEnumeration {

	/**
	 * @since 17.0
	 */
	static checksumsForVersionedModelAtURLError(modelURL: NSURL, error?: interop.Reference<NSError>): NSDictionary<string, string> | null;

	static mergedModelFromBundles(bundles: NSArray<NSBundle> | NSBundle[] | null): NSManagedObjectModel | null;

	/**
	 * @since 3.0
	 */
	static mergedModelFromBundlesForStoreMetadata(bundles: NSArray<NSBundle> | NSBundle[] | null, metadata: NSDictionary<string, any>): NSManagedObjectModel | null;

	static modelByMergingModels(models: NSArray<NSManagedObjectModel> | NSManagedObjectModel[] | null): NSManagedObjectModel | null;

	/**
	 * @since 3.0
	 */
	static modelByMergingModelsForStoreMetadata(models: NSArray<NSManagedObjectModel> | NSManagedObjectModel[], metadata: NSDictionary<string, any>): NSManagedObjectModel | null;

	readonly configurations: NSArray<string>;

	entities: NSArray<NSEntityDescription>;

	readonly entitiesByName: NSDictionary<string, NSEntityDescription>;

	/**
	 * @since 3.0
	 */
	readonly entityVersionHashesByName: NSDictionary<string, NSData>;

	/**
	 * @since 3.0
	 */
	readonly fetchRequestTemplatesByName: NSDictionary<string, NSFetchRequest<any>>;

	localizationDictionary: NSDictionary<string, string> | null;

	/**
	 * @since 17.0
	 */
	readonly versionChecksum: string;

	/**
	 * @since 3.0
	 */
	versionIdentifiers: NSSet<any>;
	[Symbol.iterator](): Iterator<any>;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { contentsOfURL: NSURL; });

	constructor(args: interop.Args<{}, NSManagedObjectModel.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	entitiesForConfiguration(configuration: string | null): NSArray<NSEntityDescription> | null;

	fetchRequestFromTemplateWithNameSubstitutionVariables(name: string, variables: NSDictionary<string, any>): NSFetchRequest<any> | null;

	fetchRequestTemplateForName(name: string): NSFetchRequest<any> | null;

	initWithCoder(coder: NSCoder): this;

	initWithContentsOfURL(url: NSURL): this;

	/**
	 * @since 3.0
	 */
	isConfigurationCompatibleWithStoreMetadata(configuration: string | null, metadata: NSDictionary<string, any>): boolean;

	setEntitiesForConfiguration(entities: NSArray<NSEntityDescription> | NSEntityDescription[], configuration: string): void;

	setFetchRequestTemplateForName(fetchRequestTemplate: NSFetchRequest<any> | null, name: string): void;
}

export namespace NSManagedObjectModel {
	/** The initializer token objects NSManagedObjectModel answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { contentsOfURL: NSURL; };
}

/**
 * @since 17.0
 */
export class NSManagedObjectModelReference extends NSObject {

	readonly resolvedModel: NSManagedObjectModel;

	readonly versionChecksum: string;

	constructor(o: { entityVersionHashes: NSDictionary<any, any>; inBundle: NSBundle | null; versionChecksum: string; });

	constructor(o: { fileURL: NSURL; versionChecksum: string; });

	constructor(o: { model: NSManagedObjectModel; versionChecksum: string; });

	constructor(o: { name: string; inBundle: NSBundle | null; versionChecksum: string; });

	constructor(args: interop.Args<{}, NSManagedObjectModelReference.Initializers>);

	initWithEntityVersionHashesInBundleVersionChecksum(versionHash: NSDictionary<any, any>, bundle: NSBundle | null, versionChecksum: string): this;

	initWithFileURLVersionChecksum(fileURL: NSURL, versionChecksum: string): this;

	initWithModelVersionChecksum(model: NSManagedObjectModel, versionChecksum: string): this;

	initWithNameInBundleVersionChecksum(modelName: string, bundle: NSBundle | null, versionChecksum: string): this;
}

export namespace NSManagedObjectModelReference {
	/** The initializer token objects NSManagedObjectModelReference answers to, for [interop.initializer.args]. */
	type Initializers = { entityVersionHashes: NSDictionary<any, any>; inBundle: NSBundle | null; versionChecksum: string; } | { fileURL: NSURL; versionChecksum: string; } | { model: NSManagedObjectModel; versionChecksum: string; } | { name: string; inBundle: NSBundle | null; versionChecksum: string; };
}

export const NSManagedObjectModelReferenceNotFoundError: number;

export const NSManagedObjectReferentialIntegrityError: number;

export const NSManagedObjectValidationError: number;

/**
 * @since 3.0
 */
export class NSMappingModel extends NSObject {

	/**
	 * @since 3.0
	 */
	static inferredMappingModelForSourceModelDestinationModelError(sourceModel: NSManagedObjectModel, destinationModel: NSManagedObjectModel, error?: interop.Reference<NSError>): NSMappingModel | null;

	static mappingModelFromBundlesForSourceModelDestinationModel(bundles: NSArray<NSBundle> | NSBundle[] | null, sourceModel: NSManagedObjectModel | null, destinationModel: NSManagedObjectModel | null): NSMappingModel | null;

	entityMappings: NSArray<NSEntityMapping>;

	readonly entityMappingsByName: NSDictionary<string, NSEntityMapping>;

	constructor(); // inherited from NSObject

	constructor(o: { contentsOfURL: NSURL | null; });

	constructor(args: interop.Args<{}, NSMappingModel.Initializers>);

	initWithContentsOfURL(url: NSURL | null): this;
}

export namespace NSMappingModel {
	/** The initializer token objects NSMappingModel answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { contentsOfURL: NSURL | null; };
}

/**
 * @since 3.0
 */
export var NSMergeByPropertyObjectTrumpMergePolicy: any;

/**
 * @since 3.0
 */
export var NSMergeByPropertyObjectTrumpMergePolicyVar: any;

/**
 * @since 3.0
 */
export var NSMergeByPropertyStoreTrumpMergePolicy: any;

/**
 * @since 3.0
 */
export var NSMergeByPropertyStoreTrumpMergePolicyVar: any;

/**
 * @since 5.0
 */
export class NSMergeConflict extends NSObject {

	readonly cachedSnapshot: NSDictionary<string, any> | null;

	readonly newVersionNumber: number;

	readonly objectSnapshot: NSDictionary<string, any> | null;

	readonly oldVersionNumber: number;

	readonly persistedSnapshot: NSDictionary<string, any> | null;

	readonly sourceObject: NSManagedObject;

	constructor(o: { source: NSManagedObject; newVersion: number; oldVersion: number; cachedSnapshot: NSDictionary<string, any> | null; persistedSnapshot: NSDictionary<string, any> | null; });

	constructor(args: interop.Args<{}, NSMergeConflict.Initializers>);

	initWithSourceNewVersionOldVersionCachedSnapshotPersistedSnapshot(srcObject: NSManagedObject, newvers: number, oldvers: number, cachesnap: NSDictionary<string, any> | null, persnap: NSDictionary<string, any> | null): this;
}

export namespace NSMergeConflict {
	/** The initializer token objects NSMergeConflict answers to, for [interop.initializer.args]. */
	type Initializers = { source: NSManagedObject; newVersion: number; oldVersion: number; cachedSnapshot: NSDictionary<string, any> | null; persistedSnapshot: NSDictionary<string, any> | null; };
}

/**
 * @since 5.0
 */
export class NSMergePolicy extends NSObject {

	readonly mergeType: NSMergePolicyType;

	/**
	 * @since 10.0
	 */
	static readonly errorMergePolicy: NSMergePolicy;

	/**
	 * @since 10.0
	 */
	static readonly mergeByPropertyObjectTrumpMergePolicy: NSMergePolicy;

	/**
	 * @since 10.0
	 */
	static readonly mergeByPropertyStoreTrumpMergePolicy: NSMergePolicy;

	/**
	 * @since 10.0
	 */
	static readonly overwriteMergePolicy: NSMergePolicy;

	/**
	 * @since 10.0
	 */
	static readonly rollbackMergePolicy: NSMergePolicy;

	constructor(o: { mergeType: NSMergePolicyType; });

	constructor(args: interop.Args<{}, NSMergePolicy.Initializers>);

	initWithMergeType(ty: NSMergePolicyType): this;

	resolveConflictsError(list: NSArray<any> | any[], error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 9.0
	 */
	resolveConstraintConflictsError(list: NSArray<NSConstraintConflict> | NSConstraintConflict[], error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 9.0
	 */
	resolveOptimisticLockingVersionConflictsError(list: NSArray<NSMergeConflict> | NSMergeConflict[], error?: interop.Reference<NSError>): boolean;
}

export namespace NSMergePolicy {
	/** The initializer token objects NSMergePolicy answers to, for [interop.initializer.args]. */
	type Initializers = { mergeType: NSMergePolicyType; };
}

export const enum NSMergePolicyType {

	ErrorMergePolicyType = 0,

	MergeByPropertyStoreTrumpMergePolicyType = 1,

	MergeByPropertyObjectTrumpMergePolicyType = 2,

	OverwriteMergePolicyType = 3,

	RollbackMergePolicyType = 4
}

/**
 * @since 3.0
 */
export var NSMigratePersistentStoresAutomaticallyOption: string;

export const NSMigrationCancelledError: number;

export const NSMigrationConstraintViolationError: number;

/**
 * @since 3.0
 */
export var NSMigrationDestinationObjectKey: string;

/**
 * @since 3.0
 */
export var NSMigrationEntityMappingKey: string;

/**
 * @since 3.0
 */
export var NSMigrationEntityPolicyKey: string;

export const NSMigrationError: number;

/**
 * @since 3.0
 */
export class NSMigrationManager extends NSObject {

	readonly currentEntityMapping: NSEntityMapping;

	readonly destinationContext: NSManagedObjectContext;

	readonly destinationModel: NSManagedObjectModel;

	readonly mappingModel: NSMappingModel;

	readonly migrationProgress: number;

	readonly sourceContext: NSManagedObjectContext;

	readonly sourceModel: NSManagedObjectModel;

	userInfo: NSDictionary<any, any> | null;

	/**
	 * @since 5.0
	 */
	usesStoreSpecificMigrationManager: boolean;

	constructor(); // inherited from NSObject

	constructor(o: { sourceModel: NSManagedObjectModel; destinationModel: NSManagedObjectModel; });

	constructor(args: interop.Args<{}, NSMigrationManager.Initializers>);

	associateSourceInstanceWithDestinationInstanceForEntityMapping(sourceInstance: NSManagedObject, destinationInstance: NSManagedObject, entityMapping: NSEntityMapping): void;

	cancelMigrationWithError(error: NSError): void;

	destinationEntityForEntityMapping(mEntity: NSEntityMapping): NSEntityDescription | null;

	destinationInstancesForEntityMappingNamedSourceInstances(mappingName: string, sourceInstances: NSArray<NSManagedObject> | NSManagedObject[] | null): NSArray<NSManagedObject>;

	initWithSourceModelDestinationModel(sourceModel: NSManagedObjectModel, destinationModel: NSManagedObjectModel): this;

	migrateStoreFromURLTypeOptionsWithMappingModelToDestinationURLDestinationTypeDestinationOptionsError(sourceURL: NSURL, sStoreType: string, sOptions: NSDictionary<any, any> | null, mappings: NSMappingModel | null, dURL: NSURL, dStoreType: string, dOptions: NSDictionary<any, any> | null, error?: interop.Reference<NSError>): boolean;

	reset(): void;

	sourceEntityForEntityMapping(mEntity: NSEntityMapping): NSEntityDescription | null;

	sourceInstancesForEntityMappingNamedDestinationInstances(mappingName: string, destinationInstances: NSArray<NSManagedObject> | NSManagedObject[] | null): NSArray<NSManagedObject>;
}

export namespace NSMigrationManager {
	/** The initializer token objects NSMigrationManager answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { sourceModel: NSManagedObjectModel; destinationModel: NSManagedObjectModel; };
}

export const NSMigrationManagerDestinationStoreError: number;

/**
 * @since 3.0
 */
export var NSMigrationManagerKey: string;

export const NSMigrationManagerSourceStoreError: number;

export const NSMigrationMissingMappingModelError: number;

export const NSMigrationMissingSourceModelError: number;

/**
 * @since 3.0
 */
export var NSMigrationPropertyMappingKey: string;

/**
 * @since 3.0
 */
export var NSMigrationSourceObjectKey: string;

/**
 * @since 17.0
 */
export class NSMigrationStage extends NSObject {

	label: string;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSMigrationStage.Initializers>);
}

export namespace NSMigrationStage {
	/** The initializer token objects NSMigrationStage answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 3.0
 */
export var NSOverwriteMergePolicy: any;

/**
 * @since 3.0
 */
export var NSOverwriteMergePolicyVar: any;

/**
 * @since 13.0
 */
export class NSPersistentCloudKitContainer extends NSPersistentContainer {

	static persistentContainerWithName(name: string): NSPersistentCloudKitContainer; // inherited from NSPersistentContainer

	static persistentContainerWithNameManagedObjectModel(name: string, model: NSManagedObjectModel): NSPersistentCloudKitContainer; // inherited from NSPersistentContainer

	constructor(); // inherited from NSObject

	constructor(o: { name: string; }); // inherited from NSPersistentContainer

	constructor(o: { name: string; managedObjectModel: NSManagedObjectModel; }); // inherited from NSPersistentContainer

	constructor(args: interop.Args<{}, NSPersistentCloudKitContainer.Initializers>);

	/**
	 * @since 15.0
	 */
	acceptShareInvitationsFromMetadataIntoPersistentStoreCompletion(metadata: NSArray<CKShareMetadata> | CKShareMetadata[], persistentStore: NSPersistentStore, completion: (p1: NSArray<CKShareMetadata> | null, p2: NSError | null) => void | null): void;

	/**
	 * @since 14.0
	 */
	canDeleteRecordForManagedObjectWithID(objectID: NSManagedObjectID): boolean;

	/**
	 * @since 14.0
	 */
	canModifyManagedObjectsInStore(store: NSPersistentStore): boolean;

	/**
	 * @since 14.0
	 */
	canUpdateRecordForManagedObjectWithID(objectID: NSManagedObjectID): boolean;

	/**
	 * @since 15.0
	 */
	fetchParticipantsMatchingLookupInfosIntoPersistentStoreCompletion(lookupInfos: NSArray<CKUserIdentityLookupInfo> | CKUserIdentityLookupInfo[], persistentStore: NSPersistentStore, completion: (p1: NSArray<CKShareParticipant> | null, p2: NSError | null) => void): void;

	/**
	 * @since 15.0
	 */
	fetchSharesInPersistentStoreError(persistentStore: NSPersistentStore | null, error?: interop.Reference<NSError>): NSArray<CKShare> | null;

	/**
	 * @since 15.0
	 */
	fetchSharesMatchingObjectIDsError(objectIDs: NSArray<NSManagedObjectID> | NSManagedObjectID[], error?: interop.Reference<NSError>): NSDictionary<NSManagedObjectID, CKShare> | null;

	initializeCloudKitSchemaWithOptionsError(options: NSPersistentCloudKitContainerSchemaInitializationOptions, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 15.0
	 */
	persistUpdatedShareInPersistentStoreCompletion(share: CKShare, persistentStore: NSPersistentStore, completion: (p1: CKShare | null, p2: NSError | null) => void | null): void;

	/**
	 * @since 15.0
	 */
	purgeObjectsAndRecordsInZoneWithIDInPersistentStoreCompletion(zoneID: CKRecordZoneID, persistentStore: NSPersistentStore | null, completion: (p1: CKRecordZoneID | null, p2: NSError | null) => void | null): void;

	recordForManagedObjectID(managedObjectID: NSManagedObjectID): CKRecord | null;

	recordIDForManagedObjectID(managedObjectID: NSManagedObjectID): CKRecordID | null;

	recordIDsForManagedObjectIDs(managedObjectIDs: NSArray<NSManagedObjectID> | NSManagedObjectID[]): NSDictionary<NSManagedObjectID, CKRecordID>;

	recordsForManagedObjectIDs(managedObjectIDs: NSArray<NSManagedObjectID> | NSManagedObjectID[]): NSDictionary<NSManagedObjectID, CKRecord>;

	/**
	 * @since 15.0
	 */
	shareManagedObjectsToShareCompletion(managedObjects: NSArray<NSManagedObject> | NSManagedObject[], share: CKShare | null, completion: (p1: NSSet<NSManagedObjectID> | null, p2: CKShare | null, p3: CKContainer | null, p4: NSError | null) => void): void;
}

export namespace NSPersistentCloudKitContainer {
	/** The initializer token objects NSPersistentCloudKitContainer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { name: string; } | { name: string; managedObjectModel: NSManagedObjectModel; };
}

/**
 * @since 14.0
 */
export class NSPersistentCloudKitContainerEvent extends NSObject implements NSCopying {

	readonly endDate: Date | null;

	readonly error: NSError | null;

	readonly identifier: NSUUID;

	readonly startDate: Date;

	readonly storeIdentifier: string;

	readonly succeeded: boolean;

	readonly type: NSPersistentCloudKitContainerEventType;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace NSPersistentCloudKitContainerEvent {
	/** The initializer token objects NSPersistentCloudKitContainerEvent answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 14.0
 */
export var NSPersistentCloudKitContainerEventChangedNotification: string;

/**
 * @since 14.0
 */
export class NSPersistentCloudKitContainerEventRequest extends NSPersistentStoreRequest {

	static fetchEventsAfterDate(date: Date): NSPersistentCloudKitContainerEventRequest;

	static fetchEventsAfterEvent(event: NSPersistentCloudKitContainerEvent | null): NSPersistentCloudKitContainerEventRequest;

	static fetchEventsMatchingFetchRequest(fetchRequest: NSFetchRequest<any>): NSPersistentCloudKitContainerEventRequest;

	static fetchRequestForEvents(): NSFetchRequest<any>;

	resultType: NSPersistentCloudKitContainerEventResultType;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSPersistentCloudKitContainerEventRequest.Initializers>);
}

export namespace NSPersistentCloudKitContainerEventRequest {
	/** The initializer token objects NSPersistentCloudKitContainerEventRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export class NSPersistentCloudKitContainerEventResult extends NSPersistentStoreResult {

	readonly result: any | null;

	readonly resultType: NSPersistentCloudKitContainerEventResultType;
}

export namespace NSPersistentCloudKitContainerEventResult {
	/** The initializer token objects NSPersistentCloudKitContainerEventResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 14.0
 */
export const enum NSPersistentCloudKitContainerEventResultType {

	Events = 0,

	CountEvents = 1
}

/**
 * @since 14.0
 */
export const enum NSPersistentCloudKitContainerEventType {

	Setup = 0,

	Import = 1,

	Export = 2
}

/**
 * @since 14.0
 */
export var NSPersistentCloudKitContainerEventUserInfoKey: string;

/**
 * @since 13.0
 */
export class NSPersistentCloudKitContainerOptions extends NSObject {

	readonly containerIdentifier: string;

	/**
	 * @since 14.0
	 */
	databaseScope: CKDatabaseScope;

	constructor(o: { containerIdentifier: string; });

	constructor(args: interop.Args<{}, NSPersistentCloudKitContainerOptions.Initializers>);

	initWithContainerIdentifier(containerIdentifier: string): this;
}

export namespace NSPersistentCloudKitContainerOptions {
	/** The initializer token objects NSPersistentCloudKitContainerOptions answers to, for [interop.initializer.args]. */
	type Initializers = { containerIdentifier: string; };
}

export const enum NSPersistentCloudKitContainerSchemaInitializationOptions {

	None = 0,

	DryRun = 2,

	PrintSchema = 4
}

/**
 * @since 10.0
 */
export class NSPersistentContainer extends NSObject {

	static defaultDirectoryURL(): NSURL;

	static persistentContainerWithName(name: string): NSPersistentContainer;

	static persistentContainerWithNameManagedObjectModel(name: string, model: NSManagedObjectModel): NSPersistentContainer;

	readonly managedObjectModel: NSManagedObjectModel;

	readonly name: string;

	readonly persistentStoreCoordinator: NSPersistentStoreCoordinator;

	persistentStoreDescriptions: NSArray<NSPersistentStoreDescription>;

	readonly viewContext: NSManagedObjectContext;

	constructor(); // inherited from NSObject

	constructor(o: { name: string; });

	constructor(o: { name: string; managedObjectModel: NSManagedObjectModel; });

	constructor(args: interop.Args<{}, NSPersistentContainer.Initializers>);

	initWithName(name: string): this;

	initWithNameManagedObjectModel(name: string, model: NSManagedObjectModel): this;

	loadPersistentStoresWithCompletionHandler(block: (p1: NSPersistentStoreDescription, p2: NSError | null) => void): void;

	newBackgroundContext(): NSManagedObjectContext;

	performBackgroundTask(block: (p1: NSManagedObjectContext) => void): void;
}

export namespace NSPersistentContainer {
	/** The initializer token objects NSPersistentContainer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { name: string; } | { name: string; managedObjectModel: NSManagedObjectModel; };
}

/**
 * @since 11.0
 */
export class NSPersistentHistoryChange extends NSObject implements NSCopying {

	/**
	 * @since 13.0
	 */
	static entityDescriptionWithContext(context: NSManagedObjectContext): NSEntityDescription | null;

	readonly changeID: number;

	readonly changeType: NSPersistentHistoryChangeType;

	readonly changedObjectID: NSManagedObjectID;

	readonly tombstone: NSDictionary<any, any> | null;

	readonly transaction: NSPersistentHistoryTransaction | null;

	readonly updatedProperties: NSSet<NSPropertyDescription> | null;

	/**
	 * @since 13.0
	 */
	static readonly entityDescription: NSEntityDescription | null;

	/**
	 * @since 13.0
	 */
	static readonly fetchRequest: NSFetchRequest<any> | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSPersistentHistoryChange.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace NSPersistentHistoryChange {
	/** The initializer token objects NSPersistentHistoryChange answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export class NSPersistentHistoryChangeRequest extends NSPersistentStoreRequest {

	static deleteHistoryBeforeDate(date: Date): NSPersistentHistoryChangeRequest;

	static deleteHistoryBeforeToken(token: NSPersistentHistoryToken | null): NSPersistentHistoryChangeRequest;

	static deleteHistoryBeforeTransaction(transaction: NSPersistentHistoryTransaction | null): NSPersistentHistoryChangeRequest;

	static fetchHistoryAfterDate(date: Date): NSPersistentHistoryChangeRequest;

	static fetchHistoryAfterToken(token: NSPersistentHistoryToken | null): NSPersistentHistoryChangeRequest;

	static fetchHistoryAfterTransaction(transaction: NSPersistentHistoryTransaction | null): NSPersistentHistoryChangeRequest;

	/**
	 * @since 13.0
	 */
	static fetchHistoryWithFetchRequest(fetchRequest: NSFetchRequest<any>): NSPersistentHistoryChangeRequest;

	/**
	 * @since 13.0
	 */
	fetchRequest: NSFetchRequest<any> | null;

	resultType: NSPersistentHistoryResultType;

	readonly token: NSPersistentHistoryToken | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSPersistentHistoryChangeRequest.Initializers>);
}

export namespace NSPersistentHistoryChangeRequest {
	/** The initializer token objects NSPersistentHistoryChangeRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export const enum NSPersistentHistoryChangeType {

	Insert = 0,

	Update = 1,

	Delete = 2
}

/**
 * @since 11.0
 */
export class NSPersistentHistoryResult extends NSPersistentStoreResult {

	readonly result: any | null;

	readonly resultType: NSPersistentHistoryResultType;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSPersistentHistoryResult.Initializers>);
}

export namespace NSPersistentHistoryResult {
	/** The initializer token objects NSPersistentHistoryResult answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export const enum NSPersistentHistoryResultType {

	StatusOnly = 0,

	ObjectIDs = 1,

	Count = 2,

	TransactionsOnly = 3,

	ChangesOnly = 4,

	TransactionsAndChanges = 5
}

/**
 * @since 11.0
 */
export class NSPersistentHistoryToken extends NSObject implements NSCopying, NSSecureCoding {

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSPersistentHistoryToken.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace NSPersistentHistoryToken {
	/** The initializer token objects NSPersistentHistoryToken answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export const NSPersistentHistoryTokenExpiredError: number;

/**
 * @since 12.0
 */
export var NSPersistentHistoryTokenKey: string;

/**
 * @since 11.0
 */
export var NSPersistentHistoryTrackingKey: string;

/**
 * @since 11.0
 */
export class NSPersistentHistoryTransaction extends NSObject implements NSCopying {

	/**
	 * @since 13.0
	 */
	static entityDescriptionWithContext(context: NSManagedObjectContext): NSEntityDescription | null;

	readonly author: string | null;

	readonly bundleID: string;

	readonly changes: NSArray<NSPersistentHistoryChange> | null;

	readonly contextName: string | null;

	readonly processID: string;

	readonly storeID: string;

	readonly timestamp: Date;

	readonly token: NSPersistentHistoryToken;

	readonly transactionNumber: number;

	/**
	 * @since 13.0
	 */
	static readonly entityDescription: NSEntityDescription | null;

	/**
	 * @since 13.0
	 */
	static readonly fetchRequest: NSFetchRequest<any> | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSPersistentHistoryTransaction.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	objectIDNotification(): NSNotification;
}

export namespace NSPersistentHistoryTransaction {
	/** The initializer token objects NSPersistentHistoryTransaction answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 3.0
 */
export class NSPersistentStore extends NSObject {

	static metadataForPersistentStoreWithURLError(url: NSURL, error?: interop.Reference<NSError>): NSDictionary<string, any> | null;

	/**
	 * @since 3.0
	 */
	static migrationManagerClass(): typeof NSObject;

	static setMetadataForPersistentStoreWithURLError(metadata: NSDictionary<string, any> | null, url: NSURL, error?: interop.Reference<NSError>): boolean;

	URL: NSURL | null;

	readonly configurationName: string;

	/**
	 * @since 11.0
	 */
	readonly coreSpotlightExporter: NSCoreDataCoreSpotlightDelegate;

	identifier: string;

	metadata: NSDictionary<string, any>;

	readonly options: NSDictionary<any, any> | null;

	readonly persistentStoreCoordinator: NSPersistentStoreCoordinator | null;

	readOnly: boolean;

	readonly type: string;

	constructor(o: { persistentStoreCoordinator: NSPersistentStoreCoordinator | null; configurationName: string | null; URL: NSURL; options: NSDictionary<any, any> | null; });

	constructor(args: interop.Args<{}, NSPersistentStore.Initializers>);

	didAddToPersistentStoreCoordinator(coordinator: NSPersistentStoreCoordinator): void;

	initWithPersistentStoreCoordinatorConfigurationNameURLOptions(root: NSPersistentStoreCoordinator | null, name: string | null, url: NSURL, options: NSDictionary<any, any> | null): this;

	loadMetadata(error?: interop.Reference<NSError>): boolean;

	willRemoveFromPersistentStoreCoordinator(coordinator: NSPersistentStoreCoordinator | null): void;
}

export namespace NSPersistentStore {
	/** The initializer token objects NSPersistentStore answers to, for [interop.initializer.args]. */
	type Initializers = { persistentStoreCoordinator: NSPersistentStoreCoordinator | null; configurationName: string | null; URL: NSURL; options: NSDictionary<any, any> | null; };
}

/**
 * @since 8.0
 */
export class NSPersistentStoreAsynchronousResult extends NSPersistentStoreResult {

	readonly managedObjectContext: NSManagedObjectContext;

	readonly operationError: NSError | null;

	readonly progress: NSProgress | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSPersistentStoreAsynchronousResult.Initializers>);

	cancel(): void;
}

export namespace NSPersistentStoreAsynchronousResult {
	/** The initializer token objects NSPersistentStoreAsynchronousResult answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 */
export var NSPersistentStoreConnectionPoolMaxSizeKey: string;

/**
 * @since 3.0
 */
export class NSPersistentStoreCoordinator extends NSObject implements NSLocking {

	/**
	 * @since 26.4
	 */
	static cachedModelForPersistentStoreAtURLOptionsError(url: NSURL, options: NSDictionary<any, any> | null, error?: interop.Reference<NSError>): NSManagedObjectModel | null;

	/**
	 * @since 3.0
	 * @deprecated 9.0
	 */
	static metadataForPersistentStoreOfTypeURLError(storeType: string | null, url: NSURL, error?: interop.Reference<NSError>): NSDictionary<string, any> | null;

	/**
	 * @since 7.0
	 */
	static metadataForPersistentStoreOfTypeURLOptionsError(storeType: string, url: NSURL, options: NSDictionary<any, any> | null, error?: interop.Reference<NSError>): NSDictionary<string, any> | null;

	/**
	 * @since 3.0
	 */
	static registerStoreClassForStoreType(storeClass: typeof NSObject | null, storeType: string): void;

	/**
	 * @since 5.0
	 * @deprecated 10.0
	 */
	static removeUbiquitousContentAndPersistentStoreAtURLOptionsError(storeURL: NSURL, options: NSDictionary<any, any> | null, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 3.0
	 * @deprecated 9.0
	 */
	static setMetadataForPersistentStoreOfTypeURLError(metadata: NSDictionary<string, any> | null, storeType: string | null, url: NSURL, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 7.0
	 */
	static setMetadataForPersistentStoreOfTypeURLOptionsError(metadata: NSDictionary<string, any> | null, storeType: string, url: NSURL, options: NSDictionary<any, any> | null, error?: interop.Reference<NSError>): boolean;

	readonly managedObjectModel: NSManagedObjectModel;

	/**
	 * @since 8.0
	 */
	name: string | null;

	readonly persistentStores: NSArray<NSPersistentStore>;

	/**
	 * @since 3.0
	 */
	static readonly registeredStoreTypes: NSDictionary<string, NSValue>;

	constructor(); // inherited from NSObject

	constructor(o: { managedObjectModel: NSManagedObjectModel; });

	constructor(args: interop.Args<{}, NSPersistentStoreCoordinator.Initializers>);

	URLForPersistentStore(store: NSPersistentStore): NSURL;

	/**
	 * @since 10.0
	 */
	addPersistentStoreWithDescriptionCompletionHandler(storeDescription: NSPersistentStoreDescription, block: (p1: NSPersistentStoreDescription, p2: NSError | null) => void): void;

	addPersistentStoreWithTypeConfigurationURLOptionsError(storeType: string, configuration: string | null, storeURL: NSURL | null, options: NSDictionary<any, any> | null, error?: interop.Reference<NSError>): NSPersistentStore | null;

	/**
	 * @since 12.0
	 */
	currentPersistentHistoryTokenFromStores(stores: NSArray<any> | any[] | null): NSPersistentHistoryToken | null;

	/**
	 * @since 9.0
	 */
	destroyPersistentStoreAtURLWithTypeOptionsError(url: NSURL, storeType: string, options: NSDictionary<any, any> | null, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 5.0
	 */
	executeRequestWithContextError(request: NSPersistentStoreRequest, context: NSManagedObjectContext, error?: interop.Reference<NSError>): any | null;

	/**
	 * @since 14.0
	 */
	finishDeferredLightweightMigration(error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 14.0
	 */
	finishDeferredLightweightMigrationTask(error?: interop.Reference<NSError>): boolean;

	initWithManagedObjectModel(model: NSManagedObjectModel): this;

	lock(): void;

	managedObjectIDForURIRepresentation(url: NSURL): NSManagedObjectID | null;

	/**
	 * @since 5.0
	 */
	managedObjectIDFromUTF8StringLength(utf8string: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): NSManagedObjectID;

	metadataForPersistentStore(store: NSPersistentStore): NSDictionary<string, any>;

	migratePersistentStoreToURLOptionsWithTypeError(store: NSPersistentStore, URL: NSURL, options: NSDictionary<any, any> | null, storeType: string, error?: interop.Reference<NSError>): NSPersistentStore | null;

	/**
	 * @since 8.0
	 */
	performBlock(block: () => void): void;

	/**
	 * @since 8.0
	 */
	performBlockAndWait(block: () => void): void;

	persistentStoreForURL(URL: NSURL): NSPersistentStore | null;

	removePersistentStoreError(store: NSPersistentStore, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 9.0
	 */
	replacePersistentStoreAtURLDestinationOptionsWithPersistentStoreFromURLSourceOptionsStoreTypeError(destinationURL: NSURL, destinationOptions: NSDictionary<any, any> | null, sourceURL: NSURL, sourceOptions: NSDictionary<any, any> | null, storeType: string, error?: interop.Reference<NSError>): boolean;

	setMetadataForPersistentStore(metadata: NSDictionary<string, any> | null, store: NSPersistentStore): void;

	/**
	 * @since 3.0
	 */
	setURLForPersistentStore(url: NSURL, store: NSPersistentStore): boolean;

	/**
	 * @since 3.0
	 * @deprecated 8.0
	 */
	tryLock(): boolean;

	unlock(): void;
}

export namespace NSPersistentStoreCoordinator {
	/** The initializer token objects NSPersistentStoreCoordinator answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { managedObjectModel: NSManagedObjectModel; };
}

export const NSPersistentStoreCoordinatorLockingError: number;

/**
 * @since 3.0
 */
export var NSPersistentStoreCoordinatorStoresDidChangeNotification: string;

/**
 * @since 7.0
 */
export var NSPersistentStoreCoordinatorStoresWillChangeNotification: string;

/**
 * @since 3.0
 */
export var NSPersistentStoreCoordinatorWillRemoveStoreNotification: string;

/**
 * @since 14.0
 */
export var NSPersistentStoreDeferredLightweightMigrationOptionKey: string;

/**
 * @since 10.0
 */
export class NSPersistentStoreDescription extends NSObject implements NSCopying {

	static persistentStoreDescriptionWithURL(URL: NSURL): NSPersistentStoreDescription;

	URL: NSURL | null;

	/**
	 * @since 13.0
	 */
	cloudKitContainerOptions: NSPersistentCloudKitContainerOptions | null;

	configuration: string | null;

	readonly options: NSDictionary<string, NSObject>;

	readOnly: boolean;

	shouldAddStoreAsynchronously: boolean;

	shouldInferMappingModelAutomatically: boolean;

	shouldMigrateStoreAutomatically: boolean;

	readonly sqlitePragmas: NSDictionary<string, NSObject>;

	timeout: number;

	type: string;

	constructor(); // inherited from NSObject

	constructor(o: { URL: NSURL; });

	constructor(args: interop.Args<{}, NSPersistentStoreDescription.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithURL(url: NSURL): this;

	setOptionForKey(option: NSObject | null, key: string): void;

	setValueForPragmaNamed(value: NSObject | null, name: string): void;
}

export namespace NSPersistentStoreDescription {
	/** The initializer token objects NSPersistentStoreDescription answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { URL: NSURL; };
}

/**
 * @since 5.0
 * @deprecated 10.0
 */
export var NSPersistentStoreDidImportUbiquitousContentChangesNotification: string;

/**
 * @since 5.0
 */
export var NSPersistentStoreFileProtectionKey: string;

/**
 * @since 6.0
 */
export var NSPersistentStoreForceDestroyOption: string;

export const NSPersistentStoreIncompatibleSchemaError: number;

export const NSPersistentStoreIncompatibleVersionHashError: number;

export const NSPersistentStoreIncompleteSaveError: number;

export const NSPersistentStoreInvalidTypeError: number;

/**
 * @since 18.0
 */
export var NSPersistentStoreModelVersionChecksumKey: string;

/**
 * @since 3.0
 */
export var NSPersistentStoreOSCompatibility: string;

export const NSPersistentStoreOpenError: number;

export const NSPersistentStoreOperationError: number;

/**
 * @since 7.0
 * @deprecated 10.0
 */
export var NSPersistentStoreRebuildFromUbiquitousContentOption: string;

/**
 * @since 12.0
 */
export var NSPersistentStoreRemoteChangeNotification: string;

/**
 * @since 13.0
 */
export var NSPersistentStoreRemoteChangeNotificationPostOptionKey: string;

/**
 * @since 7.0
 * @deprecated 10.0
 */
export var NSPersistentStoreRemoveUbiquitousMetadataOption: string;

/**
 * @since 5.0
 */
export class NSPersistentStoreRequest extends NSObject implements NSCopying {

	affectedStores: NSArray<NSPersistentStore> | null;

	readonly requestType: NSPersistentStoreRequestType;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSPersistentStoreRequest.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace NSPersistentStoreRequest {
	/** The initializer token objects NSPersistentStoreRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const enum NSPersistentStoreRequestType {

	FetchRequestType = 1,

	SaveRequestType = 2,

	BatchInsertRequestType = 5,

	BatchUpdateRequestType = 6,

	BatchDeleteRequestType = 7
}

/**
 * @since 8.0
 */
export class NSPersistentStoreResult extends NSObject {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSPersistentStoreResult.Initializers>);
}

export namespace NSPersistentStoreResult {
	/** The initializer token objects NSPersistentStoreResult answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const NSPersistentStoreSaveConflictsError: number;

/**
 * @since 5.0
 */
export var NSPersistentStoreSaveConflictsErrorKey: string;

export const NSPersistentStoreSaveError: number;

/**
 * @since 17.0
 */
export var NSPersistentStoreStagedMigrationManagerOptionKey: string;

export const NSPersistentStoreTimeoutError: number;

/**
 * @since 3.0
 */
export var NSPersistentStoreTimeoutOption: string;

export const NSPersistentStoreTypeMismatchError: number;

/**
 * @since 12.0
 */
export var NSPersistentStoreURLKey: string;

/**
 * @since 7.0
 * @deprecated 10.0
 */
export var NSPersistentStoreUbiquitousContainerIdentifierKey: string;

/**
 * @since 5.0
 * @deprecated 10.0
 */
export var NSPersistentStoreUbiquitousContentNameKey: string;

/**
 * @since 5.0
 * @deprecated 10.0
 */
export var NSPersistentStoreUbiquitousContentURLKey: string;

/**
 * @since 7.0
 * @deprecated 10.0
 */
export var NSPersistentStoreUbiquitousPeerTokenOption: string;

/**
 * @since 7.0
 * @deprecated 10.0
 */
export const enum NSPersistentStoreUbiquitousTransitionType {

	AccountAdded = 1,

	AccountRemoved = 2,

	ContentRemoved = 3,

	InitialImportCompleted = 4
}

/**
 * @since 7.0
 * @deprecated 10.0
 */
export var NSPersistentStoreUbiquitousTransitionTypeKey: string;

export const NSPersistentStoreUnsupportedRequestTypeError: number;

/**
 * @since 3.0
 */
export class NSPropertyDescription extends NSObject implements NSCoding, NSCopying {

	readonly entity: NSEntityDescription;

	/**
	 * @since 3.0
	 * @deprecated 11.0
	 */
	indexed: boolean;

	/**
	 * @since 3.0
	 */
	indexedBySpotlight: boolean;

	name: string;

	optional: boolean;

	/**
	 * @since 3.0
	 */
	renamingIdentifier: string | null;

	/**
	 * @since 3.0
	 * @deprecated 11.0
	 */
	storedInExternalRecord: boolean;

	transient: boolean;

	userInfo: NSDictionary<any, any> | null;

	readonly validationPredicates: NSArray<NSPredicate>;

	readonly validationWarnings: NSArray<any>;

	/**
	 * @since 3.0
	 */
	readonly versionHash: NSData;

	/**
	 * @since 3.0
	 */
	versionHashModifier: string | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSPropertyDescription.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	setValidationPredicatesWithValidationWarnings(validationPredicates: NSArray<NSPredicate> | NSPredicate[] | null, validationWarnings: NSArray<string> | string[] | null): void;
}

export namespace NSPropertyDescription {
	/** The initializer token objects NSPropertyDescription answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 3.0
 */
export class NSPropertyMapping extends NSObject {

	name: string | null;

	userInfo: NSDictionary<any, any> | null;

	valueExpression: NSExpression | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSPropertyMapping.Initializers>);
}

export namespace NSPropertyMapping {
	/** The initializer token objects NSPropertyMapping answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 */
export class NSQueryGenerationToken extends NSObject implements NSCopying, NSSecureCoding {

	static readonly currentQueryGenerationToken: NSQueryGenerationToken;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSQueryGenerationToken.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace NSQueryGenerationToken {
	/** The initializer token objects NSQueryGenerationToken answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 3.0
 */
export var NSReadOnlyPersistentStoreOption: string;

/**
 * @since 10.3
 */
export var NSRefreshedObjectIDsKey: string;

/**
 * @since 3.0
 */
export var NSRefreshedObjectsKey: string;

/**
 * @since 3.0
 */
export class NSRelationshipDescription extends NSPropertyDescription {

	deleteRule: NSDeleteRule;

	destinationEntity: NSEntityDescription | null;

	inverseRelationship: NSRelationshipDescription | null;

	maxCount: number;

	minCount: number;

	/**
	 * @since 5.0
	 */
	ordered: boolean;

	readonly toMany: boolean;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSRelationshipDescription.Initializers>);
}

export namespace NSRelationshipDescription {
	/** The initializer token objects NSRelationshipDescription answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 3.0
 */
export var NSRemovedPersistentStoresKey: string;

/**
 * @since 3.0
 */
export var NSRollbackMergePolicy: any;

/**
 * @since 3.0
 */
export var NSRollbackMergePolicyVar: any;

/**
 * @since 3.0
 */
export var NSSQLiteAnalyzeOption: string;

export const NSSQLiteError: number;

/**
 * @since 3.0
 */
export var NSSQLiteErrorDomain: string;

/**
 * @since 3.0
 */
export var NSSQLiteManualVacuumOption: string;

/**
 * @since 3.0
 */
export var NSSQLitePragmasOption: string;

/**
 * @since 3.0
 */
export var NSSQLiteStoreType: string;

/**
 * @since 5.0
 */
export class NSSaveChangesRequest extends NSPersistentStoreRequest {

	readonly deletedObjects: NSSet<NSManagedObject> | null;

	readonly insertedObjects: NSSet<NSManagedObject> | null;

	readonly lockedObjects: NSSet<NSManagedObject> | null;

	readonly updatedObjects: NSSet<NSManagedObject> | null;

	constructor(); // inherited from NSObject

	constructor(o: { insertedObjects: NSSet<NSManagedObject> | null; updatedObjects: NSSet<NSManagedObject> | null; deletedObjects: NSSet<NSManagedObject> | null; lockedObjects: NSSet<NSManagedObject> | null; });

	constructor(args: interop.Args<{}, NSSaveChangesRequest.Initializers>);

	initWithInsertedObjectsUpdatedObjectsDeletedObjectsLockedObjects(insertedObjects: NSSet<NSManagedObject> | null, updatedObjects: NSSet<NSManagedObject> | null, deletedObjects: NSSet<NSManagedObject> | null, lockedObjects: NSSet<NSManagedObject> | null): this;
}

export namespace NSSaveChangesRequest {
	/** The initializer token objects NSSaveChangesRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { insertedObjects: NSSet<NSManagedObject> | null; updatedObjects: NSSet<NSManagedObject> | null; deletedObjects: NSSet<NSManagedObject> | null; lockedObjects: NSSet<NSManagedObject> | null; };
}

export const enum NSSnapshotEventType {

	UndoInsertion = 2,

	UndoDeletion = 4,

	UndoUpdate = 8,

	Rollback = 16,

	Refresh = 32,

	MergePolicy = 64
}

export const NSStagedMigrationBackwardMigrationError: number;

export const NSStagedMigrationFrameworkVersionMismatchError: number;

/**
 * @since 17.0
 */
export class NSStagedMigrationManager extends NSObject {

	readonly container: NSPersistentContainer | null;

	readonly stages: NSArray<NSMigrationStage>;

	constructor(o: { migrationStages: NSArray<NSMigrationStage> | NSMigrationStage[]; });

	constructor(args: interop.Args<{}, NSStagedMigrationManager.Initializers>);

	initWithMigrationStages(stages: NSArray<NSMigrationStage> | NSMigrationStage[]): this;
}

export namespace NSStagedMigrationManager {
	/** The initializer token objects NSStagedMigrationManager answers to, for [interop.initializer.args]. */
	type Initializers = { migrationStages: NSArray<NSMigrationStage> | NSMigrationStage[]; };
}

/**
 * @since 3.0
 */
export var NSStoreModelVersionHashesKey: string;

/**
 * @since 3.0
 */
export var NSStoreModelVersionIdentifiersKey: string;

/**
 * @since 3.0
 */
export var NSStoreTypeKey: string;

/**
 * @since 3.0
 */
export var NSStoreUUIDKey: string;

/**
 * @since 3.0
 */
export var NSUUIDChangedPersistentStoresKey: string;

/**
 * @since 10.3
 */
export var NSUpdatedObjectIDsKey: string;

/**
 * @since 3.0
 */
export var NSUpdatedObjectsKey: string;

export const NSValidationDateTooLateError: number;

export const NSValidationDateTooSoonError: number;

export const NSValidationInvalidDateError: number;

export const NSValidationInvalidURIError: number;

/**
 * @since 3.0
 */
export var NSValidationKeyErrorKey: string;

export const NSValidationMissingMandatoryPropertyError: number;

export const NSValidationMultipleErrorsError: number;

export const NSValidationNumberTooLargeError: number;

export const NSValidationNumberTooSmallError: number;

/**
 * @since 3.0
 */
export var NSValidationObjectErrorKey: string;

/**
 * @since 3.0
 */
export var NSValidationPredicateErrorKey: string;

export const NSValidationRelationshipDeniedDeleteError: number;

export const NSValidationRelationshipExceedsMaximumCountError: number;

export const NSValidationRelationshipLacksMinimumCountError: number;

export const NSValidationStringPatternMatchingError: number;

export const NSValidationStringTooLongError: number;

export const NSValidationStringTooShortError: number;

/**
 * @since 3.0
 */
export var NSValidationValueErrorKey: string;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/CoreData": typeof import("ns:native/ios/CoreData");
	}
}

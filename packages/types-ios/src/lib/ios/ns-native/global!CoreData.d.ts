/// <reference path="./ns!CoreData.d.ts" />
/// <reference path="./global!CloudKit.d.ts" />
declare var NSAddedPersistentStoresKey: typeof import("ns:native/ios/CoreData").NSAddedPersistentStoresKey;
declare var NSAffectedObjectsErrorKey: typeof import("ns:native/ios/CoreData").NSAffectedObjectsErrorKey;
declare var NSAffectedStoresErrorKey: typeof import("ns:native/ios/CoreData").NSAffectedStoresErrorKey;
declare var NSAsynchronousFetchRequest: typeof import("ns:native/ios/CoreData").NSAsynchronousFetchRequest;
type NSAsynchronousFetchRequest<ResultType = any> = import("ns:native/ios/CoreData").NSAsynchronousFetchRequest<ResultType>;
declare namespace NSAsynchronousFetchRequest { type Initializers<ResultType = any> = import("ns:native/ios/CoreData").NSAsynchronousFetchRequest.Initializers<ResultType>; }
declare var NSAsynchronousFetchResult: typeof import("ns:native/ios/CoreData").NSAsynchronousFetchResult;
type NSAsynchronousFetchResult<ResultType = any> = import("ns:native/ios/CoreData").NSAsynchronousFetchResult<ResultType>;
declare namespace NSAsynchronousFetchResult { type Initializers<ResultType = any> = import("ns:native/ios/CoreData").NSAsynchronousFetchResult.Initializers<ResultType>; }
declare var NSAtomicStore: typeof import("ns:native/ios/CoreData").NSAtomicStore;
type NSAtomicStore = import("ns:native/ios/CoreData").NSAtomicStore;
declare namespace NSAtomicStore { type Initializers = import("ns:native/ios/CoreData").NSAtomicStore.Initializers; }
declare var NSAtomicStoreCacheNode: typeof import("ns:native/ios/CoreData").NSAtomicStoreCacheNode;
type NSAtomicStoreCacheNode = import("ns:native/ios/CoreData").NSAtomicStoreCacheNode;
declare namespace NSAtomicStoreCacheNode { type Initializers = import("ns:native/ios/CoreData").NSAtomicStoreCacheNode.Initializers; }
declare var NSAttributeDescription: typeof import("ns:native/ios/CoreData").NSAttributeDescription;
type NSAttributeDescription = import("ns:native/ios/CoreData").NSAttributeDescription;
declare namespace NSAttributeDescription { type Initializers = import("ns:native/ios/CoreData").NSAttributeDescription.Initializers; }
declare var NSAttributeType: typeof import("ns:native/ios/CoreData").NSAttributeType;
type NSAttributeType = import("ns:native/ios/CoreData").NSAttributeType;
declare namespace NSAttributeType { type UndefinedAttributeType = import("ns:native/ios/CoreData").NSAttributeType.UndefinedAttributeType; type Integer16AttributeType = import("ns:native/ios/CoreData").NSAttributeType.Integer16AttributeType; type Integer32AttributeType = import("ns:native/ios/CoreData").NSAttributeType.Integer32AttributeType; type Integer64AttributeType = import("ns:native/ios/CoreData").NSAttributeType.Integer64AttributeType; type DecimalAttributeType = import("ns:native/ios/CoreData").NSAttributeType.DecimalAttributeType; type DoubleAttributeType = import("ns:native/ios/CoreData").NSAttributeType.DoubleAttributeType; type FloatAttributeType = import("ns:native/ios/CoreData").NSAttributeType.FloatAttributeType; type StringAttributeType = import("ns:native/ios/CoreData").NSAttributeType.StringAttributeType; type BooleanAttributeType = import("ns:native/ios/CoreData").NSAttributeType.BooleanAttributeType; type DateAttributeType = import("ns:native/ios/CoreData").NSAttributeType.DateAttributeType; type BinaryDataAttributeType = import("ns:native/ios/CoreData").NSAttributeType.BinaryDataAttributeType; type UUIDAttributeType = import("ns:native/ios/CoreData").NSAttributeType.UUIDAttributeType; type URIAttributeType = import("ns:native/ios/CoreData").NSAttributeType.URIAttributeType; type TransformableAttributeType = import("ns:native/ios/CoreData").NSAttributeType.TransformableAttributeType; type ObjectIDAttributeType = import("ns:native/ios/CoreData").NSAttributeType.ObjectIDAttributeType; type CompositeAttributeType = import("ns:native/ios/CoreData").NSAttributeType.CompositeAttributeType; }
declare var NSBatchDeleteRequest: typeof import("ns:native/ios/CoreData").NSBatchDeleteRequest;
type NSBatchDeleteRequest = import("ns:native/ios/CoreData").NSBatchDeleteRequest;
declare namespace NSBatchDeleteRequest { type Initializers = import("ns:native/ios/CoreData").NSBatchDeleteRequest.Initializers; }
declare var NSBatchDeleteRequestResultType: typeof import("ns:native/ios/CoreData").NSBatchDeleteRequestResultType;
type NSBatchDeleteRequestResultType = import("ns:native/ios/CoreData").NSBatchDeleteRequestResultType;
declare namespace NSBatchDeleteRequestResultType { type ResultTypeStatusOnly = import("ns:native/ios/CoreData").NSBatchDeleteRequestResultType.ResultTypeStatusOnly; type ResultTypeObjectIDs = import("ns:native/ios/CoreData").NSBatchDeleteRequestResultType.ResultTypeObjectIDs; type ResultTypeCount = import("ns:native/ios/CoreData").NSBatchDeleteRequestResultType.ResultTypeCount; }
declare var NSBatchDeleteResult: typeof import("ns:native/ios/CoreData").NSBatchDeleteResult;
type NSBatchDeleteResult = import("ns:native/ios/CoreData").NSBatchDeleteResult;
declare namespace NSBatchDeleteResult { type Initializers = import("ns:native/ios/CoreData").NSBatchDeleteResult.Initializers; }
declare var NSBatchInsertRequest: typeof import("ns:native/ios/CoreData").NSBatchInsertRequest;
type NSBatchInsertRequest = import("ns:native/ios/CoreData").NSBatchInsertRequest;
declare namespace NSBatchInsertRequest { type Initializers = import("ns:native/ios/CoreData").NSBatchInsertRequest.Initializers; }
declare var NSBatchInsertRequestResultType: typeof import("ns:native/ios/CoreData").NSBatchInsertRequestResultType;
type NSBatchInsertRequestResultType = import("ns:native/ios/CoreData").NSBatchInsertRequestResultType;
declare namespace NSBatchInsertRequestResultType { type StatusOnly = import("ns:native/ios/CoreData").NSBatchInsertRequestResultType.StatusOnly; type ObjectIDs = import("ns:native/ios/CoreData").NSBatchInsertRequestResultType.ObjectIDs; type Count = import("ns:native/ios/CoreData").NSBatchInsertRequestResultType.Count; }
declare var NSBatchInsertResult: typeof import("ns:native/ios/CoreData").NSBatchInsertResult;
type NSBatchInsertResult = import("ns:native/ios/CoreData").NSBatchInsertResult;
declare namespace NSBatchInsertResult { type Initializers = import("ns:native/ios/CoreData").NSBatchInsertResult.Initializers; }
declare var NSBatchUpdateRequest: typeof import("ns:native/ios/CoreData").NSBatchUpdateRequest;
type NSBatchUpdateRequest = import("ns:native/ios/CoreData").NSBatchUpdateRequest;
declare namespace NSBatchUpdateRequest { type Initializers = import("ns:native/ios/CoreData").NSBatchUpdateRequest.Initializers; }
declare var NSBatchUpdateRequestResultType: typeof import("ns:native/ios/CoreData").NSBatchUpdateRequestResultType;
type NSBatchUpdateRequestResultType = import("ns:native/ios/CoreData").NSBatchUpdateRequestResultType;
declare namespace NSBatchUpdateRequestResultType { type StatusOnlyResultType = import("ns:native/ios/CoreData").NSBatchUpdateRequestResultType.StatusOnlyResultType; type UpdatedObjectIDsResultType = import("ns:native/ios/CoreData").NSBatchUpdateRequestResultType.UpdatedObjectIDsResultType; type UpdatedObjectsCountResultType = import("ns:native/ios/CoreData").NSBatchUpdateRequestResultType.UpdatedObjectsCountResultType; }
declare var NSBatchUpdateResult: typeof import("ns:native/ios/CoreData").NSBatchUpdateResult;
type NSBatchUpdateResult = import("ns:native/ios/CoreData").NSBatchUpdateResult;
declare namespace NSBatchUpdateResult { type Initializers = import("ns:native/ios/CoreData").NSBatchUpdateResult.Initializers; }
declare var NSBinaryStoreInsecureDecodingCompatibilityOption: typeof import("ns:native/ios/CoreData").NSBinaryStoreInsecureDecodingCompatibilityOption;
declare var NSBinaryStoreSecureDecodingClasses: typeof import("ns:native/ios/CoreData").NSBinaryStoreSecureDecodingClasses;
declare var NSBinaryStoreType: typeof import("ns:native/ios/CoreData").NSBinaryStoreType;
declare var NSCompositeAttributeDescription: typeof import("ns:native/ios/CoreData").NSCompositeAttributeDescription;
type NSCompositeAttributeDescription = import("ns:native/ios/CoreData").NSCompositeAttributeDescription;
declare namespace NSCompositeAttributeDescription { type Initializers = import("ns:native/ios/CoreData").NSCompositeAttributeDescription.Initializers; }
declare var NSConstraintConflict: typeof import("ns:native/ios/CoreData").NSConstraintConflict;
type NSConstraintConflict = import("ns:native/ios/CoreData").NSConstraintConflict;
declare namespace NSConstraintConflict { type Initializers = import("ns:native/ios/CoreData").NSConstraintConflict.Initializers; }
declare var NSCoreDataCoreSpotlightDelegate: typeof import("ns:native/ios/CoreData").NSCoreDataCoreSpotlightDelegate;
type NSCoreDataCoreSpotlightDelegate = import("ns:native/ios/CoreData").NSCoreDataCoreSpotlightDelegate;
declare namespace NSCoreDataCoreSpotlightDelegate { type Initializers = import("ns:native/ios/CoreData").NSCoreDataCoreSpotlightDelegate.Initializers; }
declare var NSCoreDataCoreSpotlightDelegateIndexDidUpdateNotification: typeof import("ns:native/ios/CoreData").NSCoreDataCoreSpotlightDelegateIndexDidUpdateNotification;
declare var NSCoreDataCoreSpotlightExporter: typeof import("ns:native/ios/CoreData").NSCoreDataCoreSpotlightExporter;
declare var NSCoreDataError: typeof import("ns:native/ios/CoreData").NSCoreDataError;
declare var NSCoreDataVersionNumber: typeof import("ns:native/ios/CoreData").NSCoreDataVersionNumber;
declare var NSCustomMigrationStage: typeof import("ns:native/ios/CoreData").NSCustomMigrationStage;
type NSCustomMigrationStage = import("ns:native/ios/CoreData").NSCustomMigrationStage;
declare namespace NSCustomMigrationStage { type Initializers = import("ns:native/ios/CoreData").NSCustomMigrationStage.Initializers; }
declare var NSDeleteRule: typeof import("ns:native/ios/CoreData").NSDeleteRule;
type NSDeleteRule = import("ns:native/ios/CoreData").NSDeleteRule;
declare namespace NSDeleteRule { type NoActionDeleteRule = import("ns:native/ios/CoreData").NSDeleteRule.NoActionDeleteRule; type NullifyDeleteRule = import("ns:native/ios/CoreData").NSDeleteRule.NullifyDeleteRule; type CascadeDeleteRule = import("ns:native/ios/CoreData").NSDeleteRule.CascadeDeleteRule; type DenyDeleteRule = import("ns:native/ios/CoreData").NSDeleteRule.DenyDeleteRule; }
declare var NSDeletedObjectIDsKey: typeof import("ns:native/ios/CoreData").NSDeletedObjectIDsKey;
declare var NSDeletedObjectsKey: typeof import("ns:native/ios/CoreData").NSDeletedObjectsKey;
declare var NSDerivedAttributeDescription: typeof import("ns:native/ios/CoreData").NSDerivedAttributeDescription;
type NSDerivedAttributeDescription = import("ns:native/ios/CoreData").NSDerivedAttributeDescription;
declare namespace NSDerivedAttributeDescription { type Initializers = import("ns:native/ios/CoreData").NSDerivedAttributeDescription.Initializers; }
declare var NSDetailedErrorsKey: typeof import("ns:native/ios/CoreData").NSDetailedErrorsKey;
declare var NSEntityDescription: typeof import("ns:native/ios/CoreData").NSEntityDescription;
type NSEntityDescription = import("ns:native/ios/CoreData").NSEntityDescription;
declare namespace NSEntityDescription { type Initializers = import("ns:native/ios/CoreData").NSEntityDescription.Initializers; }
declare var NSEntityMapping: typeof import("ns:native/ios/CoreData").NSEntityMapping;
type NSEntityMapping = import("ns:native/ios/CoreData").NSEntityMapping;
declare namespace NSEntityMapping { type Initializers = import("ns:native/ios/CoreData").NSEntityMapping.Initializers; }
declare var NSEntityMappingType: typeof import("ns:native/ios/CoreData").NSEntityMappingType;
type NSEntityMappingType = import("ns:native/ios/CoreData").NSEntityMappingType;
declare namespace NSEntityMappingType { type UndefinedEntityMappingType = import("ns:native/ios/CoreData").NSEntityMappingType.UndefinedEntityMappingType; type CustomEntityMappingType = import("ns:native/ios/CoreData").NSEntityMappingType.CustomEntityMappingType; type AddEntityMappingType = import("ns:native/ios/CoreData").NSEntityMappingType.AddEntityMappingType; type RemoveEntityMappingType = import("ns:native/ios/CoreData").NSEntityMappingType.RemoveEntityMappingType; type CopyEntityMappingType = import("ns:native/ios/CoreData").NSEntityMappingType.CopyEntityMappingType; type TransformEntityMappingType = import("ns:native/ios/CoreData").NSEntityMappingType.TransformEntityMappingType; }
declare var NSEntityMigrationPolicy: typeof import("ns:native/ios/CoreData").NSEntityMigrationPolicy;
type NSEntityMigrationPolicy = import("ns:native/ios/CoreData").NSEntityMigrationPolicy;
declare namespace NSEntityMigrationPolicy { type Initializers = import("ns:native/ios/CoreData").NSEntityMigrationPolicy.Initializers; }
declare var NSEntityMigrationPolicyError: typeof import("ns:native/ios/CoreData").NSEntityMigrationPolicyError;
declare var NSErrorMergePolicy: typeof import("ns:native/ios/CoreData").NSErrorMergePolicy;
declare var NSErrorMergePolicyVar: typeof import("ns:native/ios/CoreData").NSErrorMergePolicyVar;
declare var NSExpressionDescription: typeof import("ns:native/ios/CoreData").NSExpressionDescription;
type NSExpressionDescription = import("ns:native/ios/CoreData").NSExpressionDescription;
declare namespace NSExpressionDescription { type Initializers = import("ns:native/ios/CoreData").NSExpressionDescription.Initializers; }
declare var NSExternalRecordImportError: typeof import("ns:native/ios/CoreData").NSExternalRecordImportError;
declare var NSFetchIndexDescription: typeof import("ns:native/ios/CoreData").NSFetchIndexDescription;
type NSFetchIndexDescription = import("ns:native/ios/CoreData").NSFetchIndexDescription;
declare namespace NSFetchIndexDescription { type Initializers = import("ns:native/ios/CoreData").NSFetchIndexDescription.Initializers; }
declare var NSFetchIndexElementDescription: typeof import("ns:native/ios/CoreData").NSFetchIndexElementDescription;
type NSFetchIndexElementDescription = import("ns:native/ios/CoreData").NSFetchIndexElementDescription;
declare namespace NSFetchIndexElementDescription { type Initializers = import("ns:native/ios/CoreData").NSFetchIndexElementDescription.Initializers; }
declare var NSFetchIndexElementType: typeof import("ns:native/ios/CoreData").NSFetchIndexElementType;
type NSFetchIndexElementType = import("ns:native/ios/CoreData").NSFetchIndexElementType;
declare namespace NSFetchIndexElementType { type Binary = import("ns:native/ios/CoreData").NSFetchIndexElementType.Binary; type RTree = import("ns:native/ios/CoreData").NSFetchIndexElementType.RTree; }
declare var NSFetchRequest: typeof import("ns:native/ios/CoreData").NSFetchRequest;
type NSFetchRequest<ResultType = any> = import("ns:native/ios/CoreData").NSFetchRequest<ResultType>;
declare namespace NSFetchRequest { type Initializers<ResultType = any> = import("ns:native/ios/CoreData").NSFetchRequest.Initializers<ResultType>; }
declare var NSFetchRequestExpression: typeof import("ns:native/ios/CoreData").NSFetchRequestExpression;
type NSFetchRequestExpression = import("ns:native/ios/CoreData").NSFetchRequestExpression;
declare namespace NSFetchRequestExpression { type Initializers = import("ns:native/ios/CoreData").NSFetchRequestExpression.Initializers; }
declare var NSFetchRequestExpressionType: typeof import("ns:native/ios/CoreData").NSFetchRequestExpressionType;
declare var NSFetchRequestResult: typeof import("ns:native/ios/CoreData").NSFetchRequestResult;
type NSFetchRequestResult = import("ns:native/ios/CoreData").NSFetchRequestResult;
declare var NSFetchRequestResultType: typeof import("ns:native/ios/CoreData").NSFetchRequestResultType;
type NSFetchRequestResultType = import("ns:native/ios/CoreData").NSFetchRequestResultType;
declare namespace NSFetchRequestResultType { type ManagedObjectResultType = import("ns:native/ios/CoreData").NSFetchRequestResultType.ManagedObjectResultType; type ManagedObjectIDResultType = import("ns:native/ios/CoreData").NSFetchRequestResultType.ManagedObjectIDResultType; type DictionaryResultType = import("ns:native/ios/CoreData").NSFetchRequestResultType.DictionaryResultType; type CountResultType = import("ns:native/ios/CoreData").NSFetchRequestResultType.CountResultType; }
declare var NSFetchedPropertyDescription: typeof import("ns:native/ios/CoreData").NSFetchedPropertyDescription;
type NSFetchedPropertyDescription = import("ns:native/ios/CoreData").NSFetchedPropertyDescription;
declare namespace NSFetchedPropertyDescription { type Initializers = import("ns:native/ios/CoreData").NSFetchedPropertyDescription.Initializers; }
declare var NSFetchedResultsChangeType: typeof import("ns:native/ios/CoreData").NSFetchedResultsChangeType;
type NSFetchedResultsChangeType = import("ns:native/ios/CoreData").NSFetchedResultsChangeType;
declare namespace NSFetchedResultsChangeType { type Insert = import("ns:native/ios/CoreData").NSFetchedResultsChangeType.Insert; type Delete = import("ns:native/ios/CoreData").NSFetchedResultsChangeType.Delete; type Move = import("ns:native/ios/CoreData").NSFetchedResultsChangeType.Move; type Update = import("ns:native/ios/CoreData").NSFetchedResultsChangeType.Update; }
declare var NSFetchedResultsController: typeof import("ns:native/ios/CoreData").NSFetchedResultsController;
type NSFetchedResultsController<ResultType = any> = import("ns:native/ios/CoreData").NSFetchedResultsController<ResultType>;
declare namespace NSFetchedResultsController { type Initializers<ResultType = any> = import("ns:native/ios/CoreData").NSFetchedResultsController.Initializers<ResultType>; }
declare var NSFetchedResultsControllerDelegate: typeof import("ns:native/ios/CoreData").NSFetchedResultsControllerDelegate;
type NSFetchedResultsControllerDelegate = import("ns:native/ios/CoreData").NSFetchedResultsControllerDelegate;
declare var NSFetchedResultsSectionInfo: typeof import("ns:native/ios/CoreData").NSFetchedResultsSectionInfo;
type NSFetchedResultsSectionInfo = import("ns:native/ios/CoreData").NSFetchedResultsSectionInfo;
declare var NSIgnorePersistentStoreVersioningOption: typeof import("ns:native/ios/CoreData").NSIgnorePersistentStoreVersioningOption;
declare var NSInMemoryStoreType: typeof import("ns:native/ios/CoreData").NSInMemoryStoreType;
declare var NSIncrementalStore: typeof import("ns:native/ios/CoreData").NSIncrementalStore;
type NSIncrementalStore = import("ns:native/ios/CoreData").NSIncrementalStore;
declare namespace NSIncrementalStore { type Initializers = import("ns:native/ios/CoreData").NSIncrementalStore.Initializers; }
declare var NSIncrementalStoreNode: typeof import("ns:native/ios/CoreData").NSIncrementalStoreNode;
type NSIncrementalStoreNode = import("ns:native/ios/CoreData").NSIncrementalStoreNode;
declare namespace NSIncrementalStoreNode { type Initializers = import("ns:native/ios/CoreData").NSIncrementalStoreNode.Initializers; }
declare var NSInferMappingModelAutomaticallyOption: typeof import("ns:native/ios/CoreData").NSInferMappingModelAutomaticallyOption;
declare var NSInferredMappingModelError: typeof import("ns:native/ios/CoreData").NSInferredMappingModelError;
declare var NSInsertedObjectIDsKey: typeof import("ns:native/ios/CoreData").NSInsertedObjectIDsKey;
declare var NSInsertedObjectsKey: typeof import("ns:native/ios/CoreData").NSInsertedObjectsKey;
declare var NSInvalidatedAllObjectsKey: typeof import("ns:native/ios/CoreData").NSInvalidatedAllObjectsKey;
declare var NSInvalidatedObjectIDsKey: typeof import("ns:native/ios/CoreData").NSInvalidatedObjectIDsKey;
declare var NSInvalidatedObjectsKey: typeof import("ns:native/ios/CoreData").NSInvalidatedObjectsKey;
declare var NSLightweightMigrationStage: typeof import("ns:native/ios/CoreData").NSLightweightMigrationStage;
type NSLightweightMigrationStage = import("ns:native/ios/CoreData").NSLightweightMigrationStage;
declare namespace NSLightweightMigrationStage { type Initializers = import("ns:native/ios/CoreData").NSLightweightMigrationStage.Initializers; }
declare var NSManagedObject: typeof import("ns:native/ios/CoreData").NSManagedObject;
type NSManagedObject = import("ns:native/ios/CoreData").NSManagedObject;
declare namespace NSManagedObject { type Initializers = import("ns:native/ios/CoreData").NSManagedObject.Initializers; }
declare var NSManagedObjectConstraintMergeError: typeof import("ns:native/ios/CoreData").NSManagedObjectConstraintMergeError;
declare var NSManagedObjectConstraintValidationError: typeof import("ns:native/ios/CoreData").NSManagedObjectConstraintValidationError;
declare var NSManagedObjectContext: typeof import("ns:native/ios/CoreData").NSManagedObjectContext;
type NSManagedObjectContext = import("ns:native/ios/CoreData").NSManagedObjectContext;
declare namespace NSManagedObjectContext { type Initializers = import("ns:native/ios/CoreData").NSManagedObjectContext.Initializers; }
declare var NSManagedObjectContextConcurrencyType: typeof import("ns:native/ios/CoreData").NSManagedObjectContextConcurrencyType;
type NSManagedObjectContextConcurrencyType = import("ns:native/ios/CoreData").NSManagedObjectContextConcurrencyType;
declare namespace NSManagedObjectContextConcurrencyType { type ConfinementConcurrencyType = import("ns:native/ios/CoreData").NSManagedObjectContextConcurrencyType.ConfinementConcurrencyType; type PrivateQueueConcurrencyType = import("ns:native/ios/CoreData").NSManagedObjectContextConcurrencyType.PrivateQueueConcurrencyType; type MainQueueConcurrencyType = import("ns:native/ios/CoreData").NSManagedObjectContextConcurrencyType.MainQueueConcurrencyType; }
declare var NSManagedObjectContextDidMergeChangesObjectIDsNotification: typeof import("ns:native/ios/CoreData").NSManagedObjectContextDidMergeChangesObjectIDsNotification;
declare var NSManagedObjectContextDidSaveNotification: typeof import("ns:native/ios/CoreData").NSManagedObjectContextDidSaveNotification;
declare var NSManagedObjectContextDidSaveObjectIDsNotification: typeof import("ns:native/ios/CoreData").NSManagedObjectContextDidSaveObjectIDsNotification;
declare var NSManagedObjectContextLockingError: typeof import("ns:native/ios/CoreData").NSManagedObjectContextLockingError;
declare var NSManagedObjectContextObjectsDidChangeNotification: typeof import("ns:native/ios/CoreData").NSManagedObjectContextObjectsDidChangeNotification;
declare var NSManagedObjectContextQueryGenerationKey: typeof import("ns:native/ios/CoreData").NSManagedObjectContextQueryGenerationKey;
declare var NSManagedObjectContextWillSaveNotification: typeof import("ns:native/ios/CoreData").NSManagedObjectContextWillSaveNotification;
declare var NSManagedObjectExternalRelationshipError: typeof import("ns:native/ios/CoreData").NSManagedObjectExternalRelationshipError;
declare var NSManagedObjectID: typeof import("ns:native/ios/CoreData").NSManagedObjectID;
type NSManagedObjectID = import("ns:native/ios/CoreData").NSManagedObjectID;
declare namespace NSManagedObjectID { type Initializers = import("ns:native/ios/CoreData").NSManagedObjectID.Initializers; }
declare var NSManagedObjectMergeError: typeof import("ns:native/ios/CoreData").NSManagedObjectMergeError;
declare var NSManagedObjectModel: typeof import("ns:native/ios/CoreData").NSManagedObjectModel;
type NSManagedObjectModel = import("ns:native/ios/CoreData").NSManagedObjectModel;
declare namespace NSManagedObjectModel { type Initializers = import("ns:native/ios/CoreData").NSManagedObjectModel.Initializers; }
declare var NSManagedObjectModelReference: typeof import("ns:native/ios/CoreData").NSManagedObjectModelReference;
type NSManagedObjectModelReference = import("ns:native/ios/CoreData").NSManagedObjectModelReference;
declare namespace NSManagedObjectModelReference { type Initializers = import("ns:native/ios/CoreData").NSManagedObjectModelReference.Initializers; }
declare var NSManagedObjectModelReferenceNotFoundError: typeof import("ns:native/ios/CoreData").NSManagedObjectModelReferenceNotFoundError;
declare var NSManagedObjectReferentialIntegrityError: typeof import("ns:native/ios/CoreData").NSManagedObjectReferentialIntegrityError;
declare var NSManagedObjectValidationError: typeof import("ns:native/ios/CoreData").NSManagedObjectValidationError;
declare var NSMappingModel: typeof import("ns:native/ios/CoreData").NSMappingModel;
type NSMappingModel = import("ns:native/ios/CoreData").NSMappingModel;
declare namespace NSMappingModel { type Initializers = import("ns:native/ios/CoreData").NSMappingModel.Initializers; }
declare var NSMergeByPropertyObjectTrumpMergePolicy: typeof import("ns:native/ios/CoreData").NSMergeByPropertyObjectTrumpMergePolicy;
declare var NSMergeByPropertyObjectTrumpMergePolicyVar: typeof import("ns:native/ios/CoreData").NSMergeByPropertyObjectTrumpMergePolicyVar;
declare var NSMergeByPropertyStoreTrumpMergePolicy: typeof import("ns:native/ios/CoreData").NSMergeByPropertyStoreTrumpMergePolicy;
declare var NSMergeByPropertyStoreTrumpMergePolicyVar: typeof import("ns:native/ios/CoreData").NSMergeByPropertyStoreTrumpMergePolicyVar;
declare var NSMergeConflict: typeof import("ns:native/ios/CoreData").NSMergeConflict;
type NSMergeConflict = import("ns:native/ios/CoreData").NSMergeConflict;
declare namespace NSMergeConflict { type Initializers = import("ns:native/ios/CoreData").NSMergeConflict.Initializers; }
declare var NSMergePolicy: typeof import("ns:native/ios/CoreData").NSMergePolicy;
type NSMergePolicy = import("ns:native/ios/CoreData").NSMergePolicy;
declare namespace NSMergePolicy { type Initializers = import("ns:native/ios/CoreData").NSMergePolicy.Initializers; }
declare var NSMergePolicyType: typeof import("ns:native/ios/CoreData").NSMergePolicyType;
type NSMergePolicyType = import("ns:native/ios/CoreData").NSMergePolicyType;
declare namespace NSMergePolicyType { type ErrorMergePolicyType = import("ns:native/ios/CoreData").NSMergePolicyType.ErrorMergePolicyType; type MergeByPropertyStoreTrumpMergePolicyType = import("ns:native/ios/CoreData").NSMergePolicyType.MergeByPropertyStoreTrumpMergePolicyType; type MergeByPropertyObjectTrumpMergePolicyType = import("ns:native/ios/CoreData").NSMergePolicyType.MergeByPropertyObjectTrumpMergePolicyType; type OverwriteMergePolicyType = import("ns:native/ios/CoreData").NSMergePolicyType.OverwriteMergePolicyType; type RollbackMergePolicyType = import("ns:native/ios/CoreData").NSMergePolicyType.RollbackMergePolicyType; }
declare var NSMigratePersistentStoresAutomaticallyOption: typeof import("ns:native/ios/CoreData").NSMigratePersistentStoresAutomaticallyOption;
declare var NSMigrationCancelledError: typeof import("ns:native/ios/CoreData").NSMigrationCancelledError;
declare var NSMigrationConstraintViolationError: typeof import("ns:native/ios/CoreData").NSMigrationConstraintViolationError;
declare var NSMigrationDestinationObjectKey: typeof import("ns:native/ios/CoreData").NSMigrationDestinationObjectKey;
declare var NSMigrationEntityMappingKey: typeof import("ns:native/ios/CoreData").NSMigrationEntityMappingKey;
declare var NSMigrationEntityPolicyKey: typeof import("ns:native/ios/CoreData").NSMigrationEntityPolicyKey;
declare var NSMigrationError: typeof import("ns:native/ios/CoreData").NSMigrationError;
declare var NSMigrationManager: typeof import("ns:native/ios/CoreData").NSMigrationManager;
type NSMigrationManager = import("ns:native/ios/CoreData").NSMigrationManager;
declare namespace NSMigrationManager { type Initializers = import("ns:native/ios/CoreData").NSMigrationManager.Initializers; }
declare var NSMigrationManagerDestinationStoreError: typeof import("ns:native/ios/CoreData").NSMigrationManagerDestinationStoreError;
declare var NSMigrationManagerKey: typeof import("ns:native/ios/CoreData").NSMigrationManagerKey;
declare var NSMigrationManagerSourceStoreError: typeof import("ns:native/ios/CoreData").NSMigrationManagerSourceStoreError;
declare var NSMigrationMissingMappingModelError: typeof import("ns:native/ios/CoreData").NSMigrationMissingMappingModelError;
declare var NSMigrationMissingSourceModelError: typeof import("ns:native/ios/CoreData").NSMigrationMissingSourceModelError;
declare var NSMigrationPropertyMappingKey: typeof import("ns:native/ios/CoreData").NSMigrationPropertyMappingKey;
declare var NSMigrationSourceObjectKey: typeof import("ns:native/ios/CoreData").NSMigrationSourceObjectKey;
declare var NSMigrationStage: typeof import("ns:native/ios/CoreData").NSMigrationStage;
type NSMigrationStage = import("ns:native/ios/CoreData").NSMigrationStage;
declare namespace NSMigrationStage { type Initializers = import("ns:native/ios/CoreData").NSMigrationStage.Initializers; }
declare var NSOverwriteMergePolicy: typeof import("ns:native/ios/CoreData").NSOverwriteMergePolicy;
declare var NSOverwriteMergePolicyVar: typeof import("ns:native/ios/CoreData").NSOverwriteMergePolicyVar;
declare var NSPersistentCloudKitContainer: typeof import("ns:native/ios/CoreData").NSPersistentCloudKitContainer;
type NSPersistentCloudKitContainer = import("ns:native/ios/CoreData").NSPersistentCloudKitContainer;
declare namespace NSPersistentCloudKitContainer { type Initializers = import("ns:native/ios/CoreData").NSPersistentCloudKitContainer.Initializers; }
declare var NSPersistentCloudKitContainerEvent: typeof import("ns:native/ios/CoreData").NSPersistentCloudKitContainerEvent;
type NSPersistentCloudKitContainerEvent = import("ns:native/ios/CoreData").NSPersistentCloudKitContainerEvent;
declare namespace NSPersistentCloudKitContainerEvent { type Initializers = import("ns:native/ios/CoreData").NSPersistentCloudKitContainerEvent.Initializers; }
declare var NSPersistentCloudKitContainerEventChangedNotification: typeof import("ns:native/ios/CoreData").NSPersistentCloudKitContainerEventChangedNotification;
declare var NSPersistentCloudKitContainerEventRequest: typeof import("ns:native/ios/CoreData").NSPersistentCloudKitContainerEventRequest;
type NSPersistentCloudKitContainerEventRequest = import("ns:native/ios/CoreData").NSPersistentCloudKitContainerEventRequest;
declare namespace NSPersistentCloudKitContainerEventRequest { type Initializers = import("ns:native/ios/CoreData").NSPersistentCloudKitContainerEventRequest.Initializers; }
declare var NSPersistentCloudKitContainerEventResult: typeof import("ns:native/ios/CoreData").NSPersistentCloudKitContainerEventResult;
type NSPersistentCloudKitContainerEventResult = import("ns:native/ios/CoreData").NSPersistentCloudKitContainerEventResult;
declare namespace NSPersistentCloudKitContainerEventResult { type Initializers = import("ns:native/ios/CoreData").NSPersistentCloudKitContainerEventResult.Initializers; }
declare var NSPersistentCloudKitContainerEventResultType: typeof import("ns:native/ios/CoreData").NSPersistentCloudKitContainerEventResultType;
type NSPersistentCloudKitContainerEventResultType = import("ns:native/ios/CoreData").NSPersistentCloudKitContainerEventResultType;
declare namespace NSPersistentCloudKitContainerEventResultType { type Events = import("ns:native/ios/CoreData").NSPersistentCloudKitContainerEventResultType.Events; type CountEvents = import("ns:native/ios/CoreData").NSPersistentCloudKitContainerEventResultType.CountEvents; }
declare var NSPersistentCloudKitContainerEventType: typeof import("ns:native/ios/CoreData").NSPersistentCloudKitContainerEventType;
type NSPersistentCloudKitContainerEventType = import("ns:native/ios/CoreData").NSPersistentCloudKitContainerEventType;
declare namespace NSPersistentCloudKitContainerEventType { type Setup = import("ns:native/ios/CoreData").NSPersistentCloudKitContainerEventType.Setup; type Import = import("ns:native/ios/CoreData").NSPersistentCloudKitContainerEventType.Import; type Export = import("ns:native/ios/CoreData").NSPersistentCloudKitContainerEventType.Export; }
declare var NSPersistentCloudKitContainerEventUserInfoKey: typeof import("ns:native/ios/CoreData").NSPersistentCloudKitContainerEventUserInfoKey;
declare var NSPersistentCloudKitContainerOptions: typeof import("ns:native/ios/CoreData").NSPersistentCloudKitContainerOptions;
type NSPersistentCloudKitContainerOptions = import("ns:native/ios/CoreData").NSPersistentCloudKitContainerOptions;
declare namespace NSPersistentCloudKitContainerOptions { type Initializers = import("ns:native/ios/CoreData").NSPersistentCloudKitContainerOptions.Initializers; }
declare var NSPersistentCloudKitContainerSchemaInitializationOptions: typeof import("ns:native/ios/CoreData").NSPersistentCloudKitContainerSchemaInitializationOptions;
type NSPersistentCloudKitContainerSchemaInitializationOptions = import("ns:native/ios/CoreData").NSPersistentCloudKitContainerSchemaInitializationOptions;
declare namespace NSPersistentCloudKitContainerSchemaInitializationOptions { type None = import("ns:native/ios/CoreData").NSPersistentCloudKitContainerSchemaInitializationOptions.None; type DryRun = import("ns:native/ios/CoreData").NSPersistentCloudKitContainerSchemaInitializationOptions.DryRun; type PrintSchema = import("ns:native/ios/CoreData").NSPersistentCloudKitContainerSchemaInitializationOptions.PrintSchema; }
declare var NSPersistentContainer: typeof import("ns:native/ios/CoreData").NSPersistentContainer;
type NSPersistentContainer = import("ns:native/ios/CoreData").NSPersistentContainer;
declare namespace NSPersistentContainer { type Initializers = import("ns:native/ios/CoreData").NSPersistentContainer.Initializers; }
declare var NSPersistentHistoryChange: typeof import("ns:native/ios/CoreData").NSPersistentHistoryChange;
type NSPersistentHistoryChange = import("ns:native/ios/CoreData").NSPersistentHistoryChange;
declare namespace NSPersistentHistoryChange { type Initializers = import("ns:native/ios/CoreData").NSPersistentHistoryChange.Initializers; }
declare var NSPersistentHistoryChangeRequest: typeof import("ns:native/ios/CoreData").NSPersistentHistoryChangeRequest;
type NSPersistentHistoryChangeRequest = import("ns:native/ios/CoreData").NSPersistentHistoryChangeRequest;
declare namespace NSPersistentHistoryChangeRequest { type Initializers = import("ns:native/ios/CoreData").NSPersistentHistoryChangeRequest.Initializers; }
declare var NSPersistentHistoryChangeType: typeof import("ns:native/ios/CoreData").NSPersistentHistoryChangeType;
type NSPersistentHistoryChangeType = import("ns:native/ios/CoreData").NSPersistentHistoryChangeType;
declare namespace NSPersistentHistoryChangeType { type Insert = import("ns:native/ios/CoreData").NSPersistentHistoryChangeType.Insert; type Update = import("ns:native/ios/CoreData").NSPersistentHistoryChangeType.Update; type Delete = import("ns:native/ios/CoreData").NSPersistentHistoryChangeType.Delete; }
declare var NSPersistentHistoryResult: typeof import("ns:native/ios/CoreData").NSPersistentHistoryResult;
type NSPersistentHistoryResult = import("ns:native/ios/CoreData").NSPersistentHistoryResult;
declare namespace NSPersistentHistoryResult { type Initializers = import("ns:native/ios/CoreData").NSPersistentHistoryResult.Initializers; }
declare var NSPersistentHistoryResultType: typeof import("ns:native/ios/CoreData").NSPersistentHistoryResultType;
type NSPersistentHistoryResultType = import("ns:native/ios/CoreData").NSPersistentHistoryResultType;
declare namespace NSPersistentHistoryResultType { type StatusOnly = import("ns:native/ios/CoreData").NSPersistentHistoryResultType.StatusOnly; type ObjectIDs = import("ns:native/ios/CoreData").NSPersistentHistoryResultType.ObjectIDs; type Count = import("ns:native/ios/CoreData").NSPersistentHistoryResultType.Count; type TransactionsOnly = import("ns:native/ios/CoreData").NSPersistentHistoryResultType.TransactionsOnly; type ChangesOnly = import("ns:native/ios/CoreData").NSPersistentHistoryResultType.ChangesOnly; type TransactionsAndChanges = import("ns:native/ios/CoreData").NSPersistentHistoryResultType.TransactionsAndChanges; }
declare var NSPersistentHistoryToken: typeof import("ns:native/ios/CoreData").NSPersistentHistoryToken;
type NSPersistentHistoryToken = import("ns:native/ios/CoreData").NSPersistentHistoryToken;
declare namespace NSPersistentHistoryToken { type Initializers = import("ns:native/ios/CoreData").NSPersistentHistoryToken.Initializers; }
declare var NSPersistentHistoryTokenExpiredError: typeof import("ns:native/ios/CoreData").NSPersistentHistoryTokenExpiredError;
declare var NSPersistentHistoryTokenKey: typeof import("ns:native/ios/CoreData").NSPersistentHistoryTokenKey;
declare var NSPersistentHistoryTrackingKey: typeof import("ns:native/ios/CoreData").NSPersistentHistoryTrackingKey;
declare var NSPersistentHistoryTransaction: typeof import("ns:native/ios/CoreData").NSPersistentHistoryTransaction;
type NSPersistentHistoryTransaction = import("ns:native/ios/CoreData").NSPersistentHistoryTransaction;
declare namespace NSPersistentHistoryTransaction { type Initializers = import("ns:native/ios/CoreData").NSPersistentHistoryTransaction.Initializers; }
declare var NSPersistentStore: typeof import("ns:native/ios/CoreData").NSPersistentStore;
type NSPersistentStore = import("ns:native/ios/CoreData").NSPersistentStore;
declare namespace NSPersistentStore { type Initializers = import("ns:native/ios/CoreData").NSPersistentStore.Initializers; }
declare var NSPersistentStoreAsynchronousResult: typeof import("ns:native/ios/CoreData").NSPersistentStoreAsynchronousResult;
type NSPersistentStoreAsynchronousResult = import("ns:native/ios/CoreData").NSPersistentStoreAsynchronousResult;
declare namespace NSPersistentStoreAsynchronousResult { type Initializers = import("ns:native/ios/CoreData").NSPersistentStoreAsynchronousResult.Initializers; }
declare var NSPersistentStoreConnectionPoolMaxSizeKey: typeof import("ns:native/ios/CoreData").NSPersistentStoreConnectionPoolMaxSizeKey;
declare var NSPersistentStoreCoordinator: typeof import("ns:native/ios/CoreData").NSPersistentStoreCoordinator;
type NSPersistentStoreCoordinator = import("ns:native/ios/CoreData").NSPersistentStoreCoordinator;
declare namespace NSPersistentStoreCoordinator { type Initializers = import("ns:native/ios/CoreData").NSPersistentStoreCoordinator.Initializers; }
declare var NSPersistentStoreCoordinatorLockingError: typeof import("ns:native/ios/CoreData").NSPersistentStoreCoordinatorLockingError;
declare var NSPersistentStoreCoordinatorStoresDidChangeNotification: typeof import("ns:native/ios/CoreData").NSPersistentStoreCoordinatorStoresDidChangeNotification;
declare var NSPersistentStoreCoordinatorStoresWillChangeNotification: typeof import("ns:native/ios/CoreData").NSPersistentStoreCoordinatorStoresWillChangeNotification;
declare var NSPersistentStoreCoordinatorWillRemoveStoreNotification: typeof import("ns:native/ios/CoreData").NSPersistentStoreCoordinatorWillRemoveStoreNotification;
declare var NSPersistentStoreDeferredLightweightMigrationOptionKey: typeof import("ns:native/ios/CoreData").NSPersistentStoreDeferredLightweightMigrationOptionKey;
declare var NSPersistentStoreDescription: typeof import("ns:native/ios/CoreData").NSPersistentStoreDescription;
type NSPersistentStoreDescription = import("ns:native/ios/CoreData").NSPersistentStoreDescription;
declare namespace NSPersistentStoreDescription { type Initializers = import("ns:native/ios/CoreData").NSPersistentStoreDescription.Initializers; }
declare var NSPersistentStoreDidImportUbiquitousContentChangesNotification: typeof import("ns:native/ios/CoreData").NSPersistentStoreDidImportUbiquitousContentChangesNotification;
declare var NSPersistentStoreFileProtectionKey: typeof import("ns:native/ios/CoreData").NSPersistentStoreFileProtectionKey;
declare var NSPersistentStoreForceDestroyOption: typeof import("ns:native/ios/CoreData").NSPersistentStoreForceDestroyOption;
declare var NSPersistentStoreIncompatibleSchemaError: typeof import("ns:native/ios/CoreData").NSPersistentStoreIncompatibleSchemaError;
declare var NSPersistentStoreIncompatibleVersionHashError: typeof import("ns:native/ios/CoreData").NSPersistentStoreIncompatibleVersionHashError;
declare var NSPersistentStoreIncompleteSaveError: typeof import("ns:native/ios/CoreData").NSPersistentStoreIncompleteSaveError;
declare var NSPersistentStoreInvalidTypeError: typeof import("ns:native/ios/CoreData").NSPersistentStoreInvalidTypeError;
declare var NSPersistentStoreModelVersionChecksumKey: typeof import("ns:native/ios/CoreData").NSPersistentStoreModelVersionChecksumKey;
declare var NSPersistentStoreOSCompatibility: typeof import("ns:native/ios/CoreData").NSPersistentStoreOSCompatibility;
declare var NSPersistentStoreOpenError: typeof import("ns:native/ios/CoreData").NSPersistentStoreOpenError;
declare var NSPersistentStoreOperationError: typeof import("ns:native/ios/CoreData").NSPersistentStoreOperationError;
declare var NSPersistentStoreRebuildFromUbiquitousContentOption: typeof import("ns:native/ios/CoreData").NSPersistentStoreRebuildFromUbiquitousContentOption;
declare var NSPersistentStoreRemoteChangeNotification: typeof import("ns:native/ios/CoreData").NSPersistentStoreRemoteChangeNotification;
declare var NSPersistentStoreRemoteChangeNotificationPostOptionKey: typeof import("ns:native/ios/CoreData").NSPersistentStoreRemoteChangeNotificationPostOptionKey;
declare var NSPersistentStoreRemoveUbiquitousMetadataOption: typeof import("ns:native/ios/CoreData").NSPersistentStoreRemoveUbiquitousMetadataOption;
declare var NSPersistentStoreRequest: typeof import("ns:native/ios/CoreData").NSPersistentStoreRequest;
type NSPersistentStoreRequest = import("ns:native/ios/CoreData").NSPersistentStoreRequest;
declare namespace NSPersistentStoreRequest { type Initializers = import("ns:native/ios/CoreData").NSPersistentStoreRequest.Initializers; }
declare var NSPersistentStoreRequestType: typeof import("ns:native/ios/CoreData").NSPersistentStoreRequestType;
type NSPersistentStoreRequestType = import("ns:native/ios/CoreData").NSPersistentStoreRequestType;
declare namespace NSPersistentStoreRequestType { type FetchRequestType = import("ns:native/ios/CoreData").NSPersistentStoreRequestType.FetchRequestType; type SaveRequestType = import("ns:native/ios/CoreData").NSPersistentStoreRequestType.SaveRequestType; type BatchInsertRequestType = import("ns:native/ios/CoreData").NSPersistentStoreRequestType.BatchInsertRequestType; type BatchUpdateRequestType = import("ns:native/ios/CoreData").NSPersistentStoreRequestType.BatchUpdateRequestType; type BatchDeleteRequestType = import("ns:native/ios/CoreData").NSPersistentStoreRequestType.BatchDeleteRequestType; }
declare var NSPersistentStoreResult: typeof import("ns:native/ios/CoreData").NSPersistentStoreResult;
type NSPersistentStoreResult = import("ns:native/ios/CoreData").NSPersistentStoreResult;
declare namespace NSPersistentStoreResult { type Initializers = import("ns:native/ios/CoreData").NSPersistentStoreResult.Initializers; }
declare var NSPersistentStoreSaveConflictsError: typeof import("ns:native/ios/CoreData").NSPersistentStoreSaveConflictsError;
declare var NSPersistentStoreSaveConflictsErrorKey: typeof import("ns:native/ios/CoreData").NSPersistentStoreSaveConflictsErrorKey;
declare var NSPersistentStoreSaveError: typeof import("ns:native/ios/CoreData").NSPersistentStoreSaveError;
declare var NSPersistentStoreStagedMigrationManagerOptionKey: typeof import("ns:native/ios/CoreData").NSPersistentStoreStagedMigrationManagerOptionKey;
declare var NSPersistentStoreTimeoutError: typeof import("ns:native/ios/CoreData").NSPersistentStoreTimeoutError;
declare var NSPersistentStoreTimeoutOption: typeof import("ns:native/ios/CoreData").NSPersistentStoreTimeoutOption;
declare var NSPersistentStoreTypeMismatchError: typeof import("ns:native/ios/CoreData").NSPersistentStoreTypeMismatchError;
declare var NSPersistentStoreURLKey: typeof import("ns:native/ios/CoreData").NSPersistentStoreURLKey;
declare var NSPersistentStoreUbiquitousContainerIdentifierKey: typeof import("ns:native/ios/CoreData").NSPersistentStoreUbiquitousContainerIdentifierKey;
declare var NSPersistentStoreUbiquitousContentNameKey: typeof import("ns:native/ios/CoreData").NSPersistentStoreUbiquitousContentNameKey;
declare var NSPersistentStoreUbiquitousContentURLKey: typeof import("ns:native/ios/CoreData").NSPersistentStoreUbiquitousContentURLKey;
declare var NSPersistentStoreUbiquitousPeerTokenOption: typeof import("ns:native/ios/CoreData").NSPersistentStoreUbiquitousPeerTokenOption;
declare var NSPersistentStoreUbiquitousTransitionType: typeof import("ns:native/ios/CoreData").NSPersistentStoreUbiquitousTransitionType;
type NSPersistentStoreUbiquitousTransitionType = import("ns:native/ios/CoreData").NSPersistentStoreUbiquitousTransitionType;
declare namespace NSPersistentStoreUbiquitousTransitionType { type AccountAdded = import("ns:native/ios/CoreData").NSPersistentStoreUbiquitousTransitionType.AccountAdded; type AccountRemoved = import("ns:native/ios/CoreData").NSPersistentStoreUbiquitousTransitionType.AccountRemoved; type ContentRemoved = import("ns:native/ios/CoreData").NSPersistentStoreUbiquitousTransitionType.ContentRemoved; type InitialImportCompleted = import("ns:native/ios/CoreData").NSPersistentStoreUbiquitousTransitionType.InitialImportCompleted; }
declare var NSPersistentStoreUbiquitousTransitionTypeKey: typeof import("ns:native/ios/CoreData").NSPersistentStoreUbiquitousTransitionTypeKey;
declare var NSPersistentStoreUnsupportedRequestTypeError: typeof import("ns:native/ios/CoreData").NSPersistentStoreUnsupportedRequestTypeError;
declare var NSPropertyDescription: typeof import("ns:native/ios/CoreData").NSPropertyDescription;
type NSPropertyDescription = import("ns:native/ios/CoreData").NSPropertyDescription;
declare namespace NSPropertyDescription { type Initializers = import("ns:native/ios/CoreData").NSPropertyDescription.Initializers; }
declare var NSPropertyMapping: typeof import("ns:native/ios/CoreData").NSPropertyMapping;
type NSPropertyMapping = import("ns:native/ios/CoreData").NSPropertyMapping;
declare namespace NSPropertyMapping { type Initializers = import("ns:native/ios/CoreData").NSPropertyMapping.Initializers; }
declare var NSQueryGenerationToken: typeof import("ns:native/ios/CoreData").NSQueryGenerationToken;
type NSQueryGenerationToken = import("ns:native/ios/CoreData").NSQueryGenerationToken;
declare namespace NSQueryGenerationToken { type Initializers = import("ns:native/ios/CoreData").NSQueryGenerationToken.Initializers; }
declare var NSReadOnlyPersistentStoreOption: typeof import("ns:native/ios/CoreData").NSReadOnlyPersistentStoreOption;
declare var NSRefreshedObjectIDsKey: typeof import("ns:native/ios/CoreData").NSRefreshedObjectIDsKey;
declare var NSRefreshedObjectsKey: typeof import("ns:native/ios/CoreData").NSRefreshedObjectsKey;
declare var NSRelationshipDescription: typeof import("ns:native/ios/CoreData").NSRelationshipDescription;
type NSRelationshipDescription = import("ns:native/ios/CoreData").NSRelationshipDescription;
declare namespace NSRelationshipDescription { type Initializers = import("ns:native/ios/CoreData").NSRelationshipDescription.Initializers; }
declare var NSRemovedPersistentStoresKey: typeof import("ns:native/ios/CoreData").NSRemovedPersistentStoresKey;
declare var NSRollbackMergePolicy: typeof import("ns:native/ios/CoreData").NSRollbackMergePolicy;
declare var NSRollbackMergePolicyVar: typeof import("ns:native/ios/CoreData").NSRollbackMergePolicyVar;
declare var NSSQLiteAnalyzeOption: typeof import("ns:native/ios/CoreData").NSSQLiteAnalyzeOption;
declare var NSSQLiteError: typeof import("ns:native/ios/CoreData").NSSQLiteError;
declare var NSSQLiteErrorDomain: typeof import("ns:native/ios/CoreData").NSSQLiteErrorDomain;
declare var NSSQLiteManualVacuumOption: typeof import("ns:native/ios/CoreData").NSSQLiteManualVacuumOption;
declare var NSSQLitePragmasOption: typeof import("ns:native/ios/CoreData").NSSQLitePragmasOption;
declare var NSSQLiteStoreType: typeof import("ns:native/ios/CoreData").NSSQLiteStoreType;
declare var NSSaveChangesRequest: typeof import("ns:native/ios/CoreData").NSSaveChangesRequest;
type NSSaveChangesRequest = import("ns:native/ios/CoreData").NSSaveChangesRequest;
declare namespace NSSaveChangesRequest { type Initializers = import("ns:native/ios/CoreData").NSSaveChangesRequest.Initializers; }
declare var NSSnapshotEventType: typeof import("ns:native/ios/CoreData").NSSnapshotEventType;
type NSSnapshotEventType = import("ns:native/ios/CoreData").NSSnapshotEventType;
declare namespace NSSnapshotEventType { type UndoInsertion = import("ns:native/ios/CoreData").NSSnapshotEventType.UndoInsertion; type UndoDeletion = import("ns:native/ios/CoreData").NSSnapshotEventType.UndoDeletion; type UndoUpdate = import("ns:native/ios/CoreData").NSSnapshotEventType.UndoUpdate; type Rollback = import("ns:native/ios/CoreData").NSSnapshotEventType.Rollback; type Refresh = import("ns:native/ios/CoreData").NSSnapshotEventType.Refresh; type MergePolicy = import("ns:native/ios/CoreData").NSSnapshotEventType.MergePolicy; }
declare var NSStagedMigrationBackwardMigrationError: typeof import("ns:native/ios/CoreData").NSStagedMigrationBackwardMigrationError;
declare var NSStagedMigrationFrameworkVersionMismatchError: typeof import("ns:native/ios/CoreData").NSStagedMigrationFrameworkVersionMismatchError;
declare var NSStagedMigrationManager: typeof import("ns:native/ios/CoreData").NSStagedMigrationManager;
type NSStagedMigrationManager = import("ns:native/ios/CoreData").NSStagedMigrationManager;
declare namespace NSStagedMigrationManager { type Initializers = import("ns:native/ios/CoreData").NSStagedMigrationManager.Initializers; }
declare var NSStoreModelVersionHashesKey: typeof import("ns:native/ios/CoreData").NSStoreModelVersionHashesKey;
declare var NSStoreModelVersionIdentifiersKey: typeof import("ns:native/ios/CoreData").NSStoreModelVersionIdentifiersKey;
declare var NSStoreTypeKey: typeof import("ns:native/ios/CoreData").NSStoreTypeKey;
declare var NSStoreUUIDKey: typeof import("ns:native/ios/CoreData").NSStoreUUIDKey;
declare var NSUUIDChangedPersistentStoresKey: typeof import("ns:native/ios/CoreData").NSUUIDChangedPersistentStoresKey;
declare var NSUpdatedObjectIDsKey: typeof import("ns:native/ios/CoreData").NSUpdatedObjectIDsKey;
declare var NSUpdatedObjectsKey: typeof import("ns:native/ios/CoreData").NSUpdatedObjectsKey;
declare var NSValidationDateTooLateError: typeof import("ns:native/ios/CoreData").NSValidationDateTooLateError;
declare var NSValidationDateTooSoonError: typeof import("ns:native/ios/CoreData").NSValidationDateTooSoonError;
declare var NSValidationInvalidDateError: typeof import("ns:native/ios/CoreData").NSValidationInvalidDateError;
declare var NSValidationInvalidURIError: typeof import("ns:native/ios/CoreData").NSValidationInvalidURIError;
declare var NSValidationKeyErrorKey: typeof import("ns:native/ios/CoreData").NSValidationKeyErrorKey;
declare var NSValidationMissingMandatoryPropertyError: typeof import("ns:native/ios/CoreData").NSValidationMissingMandatoryPropertyError;
declare var NSValidationMultipleErrorsError: typeof import("ns:native/ios/CoreData").NSValidationMultipleErrorsError;
declare var NSValidationNumberTooLargeError: typeof import("ns:native/ios/CoreData").NSValidationNumberTooLargeError;
declare var NSValidationNumberTooSmallError: typeof import("ns:native/ios/CoreData").NSValidationNumberTooSmallError;
declare var NSValidationObjectErrorKey: typeof import("ns:native/ios/CoreData").NSValidationObjectErrorKey;
declare var NSValidationPredicateErrorKey: typeof import("ns:native/ios/CoreData").NSValidationPredicateErrorKey;
declare var NSValidationRelationshipDeniedDeleteError: typeof import("ns:native/ios/CoreData").NSValidationRelationshipDeniedDeleteError;
declare var NSValidationRelationshipExceedsMaximumCountError: typeof import("ns:native/ios/CoreData").NSValidationRelationshipExceedsMaximumCountError;
declare var NSValidationRelationshipLacksMinimumCountError: typeof import("ns:native/ios/CoreData").NSValidationRelationshipLacksMinimumCountError;
declare var NSValidationStringPatternMatchingError: typeof import("ns:native/ios/CoreData").NSValidationStringPatternMatchingError;
declare var NSValidationStringTooLongError: typeof import("ns:native/ios/CoreData").NSValidationStringTooLongError;
declare var NSValidationStringTooShortError: typeof import("ns:native/ios/CoreData").NSValidationStringTooShortError;
declare var NSValidationValueErrorKey: typeof import("ns:native/ios/CoreData").NSValidationValueErrorKey;

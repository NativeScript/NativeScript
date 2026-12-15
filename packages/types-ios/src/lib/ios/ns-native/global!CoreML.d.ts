/// <reference path="./ns!CoreML.d.ts" />
/// <reference path="./global!CoreVideo.d.ts" />
/// <reference path="./global!ImageIO.d.ts" />
declare function MLAllComputeDevices(...args: Parameters<typeof import("ns:native/ios/CoreML").MLAllComputeDevices>): ReturnType<typeof import("ns:native/ios/CoreML").MLAllComputeDevices>;
declare var MLArrayBatchProvider: typeof import("ns:native/ios/CoreML").MLArrayBatchProvider;
type MLArrayBatchProvider = import("ns:native/ios/CoreML").MLArrayBatchProvider;
declare namespace MLArrayBatchProvider { type Initializers = import("ns:native/ios/CoreML").MLArrayBatchProvider.Initializers; }
declare var MLBatchProvider: typeof import("ns:native/ios/CoreML").MLBatchProvider;
type MLBatchProvider = import("ns:native/ios/CoreML").MLBatchProvider;
declare var MLCPUComputeDevice: typeof import("ns:native/ios/CoreML").MLCPUComputeDevice;
type MLCPUComputeDevice = import("ns:native/ios/CoreML").MLCPUComputeDevice;
declare namespace MLCPUComputeDevice { type Initializers = import("ns:native/ios/CoreML").MLCPUComputeDevice.Initializers; }
declare var MLComputeDeviceProtocol: typeof import("ns:native/ios/CoreML").MLComputeDeviceProtocol;
type MLComputeDeviceProtocol = import("ns:native/ios/CoreML").MLComputeDeviceProtocol;
declare var MLComputePlan: typeof import("ns:native/ios/CoreML").MLComputePlan;
type MLComputePlan = import("ns:native/ios/CoreML").MLComputePlan;
declare namespace MLComputePlan { type Initializers = import("ns:native/ios/CoreML").MLComputePlan.Initializers; }
declare var MLComputePlanCost: typeof import("ns:native/ios/CoreML").MLComputePlanCost;
type MLComputePlanCost = import("ns:native/ios/CoreML").MLComputePlanCost;
declare namespace MLComputePlanCost { type Initializers = import("ns:native/ios/CoreML").MLComputePlanCost.Initializers; }
declare var MLComputePlanDeviceUsage: typeof import("ns:native/ios/CoreML").MLComputePlanDeviceUsage;
type MLComputePlanDeviceUsage = import("ns:native/ios/CoreML").MLComputePlanDeviceUsage;
declare namespace MLComputePlanDeviceUsage { type Initializers = import("ns:native/ios/CoreML").MLComputePlanDeviceUsage.Initializers; }
declare var MLComputeUnits: typeof import("ns:native/ios/CoreML").MLComputeUnits;
type MLComputeUnits = import("ns:native/ios/CoreML").MLComputeUnits;
declare namespace MLComputeUnits { type CPUOnly = import("ns:native/ios/CoreML").MLComputeUnits.CPUOnly; type CPUAndGPU = import("ns:native/ios/CoreML").MLComputeUnits.CPUAndGPU; type All = import("ns:native/ios/CoreML").MLComputeUnits.All; type CPUAndNeuralEngine = import("ns:native/ios/CoreML").MLComputeUnits.CPUAndNeuralEngine; }
declare var MLCustomLayer: typeof import("ns:native/ios/CoreML").MLCustomLayer;
type MLCustomLayer = import("ns:native/ios/CoreML").MLCustomLayer;
declare var MLCustomModel: typeof import("ns:native/ios/CoreML").MLCustomModel;
type MLCustomModel = import("ns:native/ios/CoreML").MLCustomModel;
declare var MLDictionaryConstraint: typeof import("ns:native/ios/CoreML").MLDictionaryConstraint;
type MLDictionaryConstraint = import("ns:native/ios/CoreML").MLDictionaryConstraint;
declare namespace MLDictionaryConstraint { type Initializers = import("ns:native/ios/CoreML").MLDictionaryConstraint.Initializers; }
declare var MLDictionaryFeatureProvider: typeof import("ns:native/ios/CoreML").MLDictionaryFeatureProvider;
type MLDictionaryFeatureProvider = import("ns:native/ios/CoreML").MLDictionaryFeatureProvider;
declare namespace MLDictionaryFeatureProvider { type Initializers = import("ns:native/ios/CoreML").MLDictionaryFeatureProvider.Initializers; }
declare var MLFeatureDescription: typeof import("ns:native/ios/CoreML").MLFeatureDescription;
type MLFeatureDescription = import("ns:native/ios/CoreML").MLFeatureDescription;
declare namespace MLFeatureDescription { type Initializers = import("ns:native/ios/CoreML").MLFeatureDescription.Initializers; }
declare var MLFeatureProvider: typeof import("ns:native/ios/CoreML").MLFeatureProvider;
type MLFeatureProvider = import("ns:native/ios/CoreML").MLFeatureProvider;
declare var MLFeatureType: typeof import("ns:native/ios/CoreML").MLFeatureType;
type MLFeatureType = import("ns:native/ios/CoreML").MLFeatureType;
declare namespace MLFeatureType { type Invalid = import("ns:native/ios/CoreML").MLFeatureType.Invalid; type Int64 = import("ns:native/ios/CoreML").MLFeatureType.Int64; type Double = import("ns:native/ios/CoreML").MLFeatureType.Double; type String = import("ns:native/ios/CoreML").MLFeatureType.String; type Image = import("ns:native/ios/CoreML").MLFeatureType.Image; type MultiArray = import("ns:native/ios/CoreML").MLFeatureType.MultiArray; type Dictionary = import("ns:native/ios/CoreML").MLFeatureType.Dictionary; type Sequence = import("ns:native/ios/CoreML").MLFeatureType.Sequence; type State = import("ns:native/ios/CoreML").MLFeatureType.State; }
declare var MLFeatureValue: typeof import("ns:native/ios/CoreML").MLFeatureValue;
type MLFeatureValue = import("ns:native/ios/CoreML").MLFeatureValue;
declare namespace MLFeatureValue { type Initializers = import("ns:native/ios/CoreML").MLFeatureValue.Initializers; }
declare var MLFeatureValueImageOptionCropAndScale: typeof import("ns:native/ios/CoreML").MLFeatureValueImageOptionCropAndScale;
declare var MLFeatureValueImageOptionCropRect: typeof import("ns:native/ios/CoreML").MLFeatureValueImageOptionCropRect;
declare var MLGPUComputeDevice: typeof import("ns:native/ios/CoreML").MLGPUComputeDevice;
type MLGPUComputeDevice = import("ns:native/ios/CoreML").MLGPUComputeDevice;
declare namespace MLGPUComputeDevice { type Initializers = import("ns:native/ios/CoreML").MLGPUComputeDevice.Initializers; }
declare var MLImageConstraint: typeof import("ns:native/ios/CoreML").MLImageConstraint;
type MLImageConstraint = import("ns:native/ios/CoreML").MLImageConstraint;
declare namespace MLImageConstraint { type Initializers = import("ns:native/ios/CoreML").MLImageConstraint.Initializers; }
declare var MLImageSize: typeof import("ns:native/ios/CoreML").MLImageSize;
type MLImageSize = import("ns:native/ios/CoreML").MLImageSize;
declare namespace MLImageSize { type Initializers = import("ns:native/ios/CoreML").MLImageSize.Initializers; }
declare var MLImageSizeConstraint: typeof import("ns:native/ios/CoreML").MLImageSizeConstraint;
type MLImageSizeConstraint = import("ns:native/ios/CoreML").MLImageSizeConstraint;
declare namespace MLImageSizeConstraint { type Initializers = import("ns:native/ios/CoreML").MLImageSizeConstraint.Initializers; }
declare var MLImageSizeConstraintType: typeof import("ns:native/ios/CoreML").MLImageSizeConstraintType;
type MLImageSizeConstraintType = import("ns:native/ios/CoreML").MLImageSizeConstraintType;
declare namespace MLImageSizeConstraintType { type Unspecified = import("ns:native/ios/CoreML").MLImageSizeConstraintType.Unspecified; type Enumerated = import("ns:native/ios/CoreML").MLImageSizeConstraintType.Enumerated; type Range = import("ns:native/ios/CoreML").MLImageSizeConstraintType.Range; }
declare var MLKey: typeof import("ns:native/ios/CoreML").MLKey;
type MLKey = import("ns:native/ios/CoreML").MLKey;
declare namespace MLKey { type Initializers = import("ns:native/ios/CoreML").MLKey.Initializers; }
declare var MLMetricKey: typeof import("ns:native/ios/CoreML").MLMetricKey;
type MLMetricKey = import("ns:native/ios/CoreML").MLMetricKey;
declare namespace MLMetricKey { type Initializers = import("ns:native/ios/CoreML").MLMetricKey.Initializers; }
declare var MLModel: typeof import("ns:native/ios/CoreML").MLModel;
type MLModel = import("ns:native/ios/CoreML").MLModel;
declare namespace MLModel { type Initializers = import("ns:native/ios/CoreML").MLModel.Initializers; }
declare var MLModelAsset: typeof import("ns:native/ios/CoreML").MLModelAsset;
type MLModelAsset = import("ns:native/ios/CoreML").MLModelAsset;
declare namespace MLModelAsset { type Initializers = import("ns:native/ios/CoreML").MLModelAsset.Initializers; }
declare var MLModelAuthorKey: typeof import("ns:native/ios/CoreML").MLModelAuthorKey;
declare var MLModelConfiguration: typeof import("ns:native/ios/CoreML").MLModelConfiguration;
type MLModelConfiguration = import("ns:native/ios/CoreML").MLModelConfiguration;
declare namespace MLModelConfiguration { type Initializers = import("ns:native/ios/CoreML").MLModelConfiguration.Initializers; }
declare var MLModelCreatorDefinedKey: typeof import("ns:native/ios/CoreML").MLModelCreatorDefinedKey;
declare var MLModelDescription: typeof import("ns:native/ios/CoreML").MLModelDescription;
type MLModelDescription = import("ns:native/ios/CoreML").MLModelDescription;
declare namespace MLModelDescription { type Initializers = import("ns:native/ios/CoreML").MLModelDescription.Initializers; }
declare var MLModelDescriptionKey: typeof import("ns:native/ios/CoreML").MLModelDescriptionKey;
declare var MLModelError: typeof import("ns:native/ios/CoreML").MLModelError;
type MLModelError = import("ns:native/ios/CoreML").MLModelError;
declare namespace MLModelError { type Generic = import("ns:native/ios/CoreML").MLModelError.Generic; type FeatureType = import("ns:native/ios/CoreML").MLModelError.FeatureType; type IO = import("ns:native/ios/CoreML").MLModelError.IO; type CustomLayer = import("ns:native/ios/CoreML").MLModelError.CustomLayer; type CustomModel = import("ns:native/ios/CoreML").MLModelError.CustomModel; type Update = import("ns:native/ios/CoreML").MLModelError.Update; type Parameters = import("ns:native/ios/CoreML").MLModelError.Parameters; type ModelDecryptionKeyFetch = import("ns:native/ios/CoreML").MLModelError.ModelDecryptionKeyFetch; type ModelDecryption = import("ns:native/ios/CoreML").MLModelError.ModelDecryption; type ModelCollection = import("ns:native/ios/CoreML").MLModelError.ModelCollection; type PredictionCancelled = import("ns:native/ios/CoreML").MLModelError.PredictionCancelled; }
declare var MLModelErrorDomain: typeof import("ns:native/ios/CoreML").MLModelErrorDomain;
declare var MLModelLicenseKey: typeof import("ns:native/ios/CoreML").MLModelLicenseKey;
declare var MLModelStructure: typeof import("ns:native/ios/CoreML").MLModelStructure;
type MLModelStructure = import("ns:native/ios/CoreML").MLModelStructure;
declare namespace MLModelStructure { type Initializers = import("ns:native/ios/CoreML").MLModelStructure.Initializers; }
declare var MLModelStructureNeuralNetwork: typeof import("ns:native/ios/CoreML").MLModelStructureNeuralNetwork;
type MLModelStructureNeuralNetwork = import("ns:native/ios/CoreML").MLModelStructureNeuralNetwork;
declare namespace MLModelStructureNeuralNetwork { type Initializers = import("ns:native/ios/CoreML").MLModelStructureNeuralNetwork.Initializers; }
declare var MLModelStructureNeuralNetworkLayer: typeof import("ns:native/ios/CoreML").MLModelStructureNeuralNetworkLayer;
type MLModelStructureNeuralNetworkLayer = import("ns:native/ios/CoreML").MLModelStructureNeuralNetworkLayer;
declare namespace MLModelStructureNeuralNetworkLayer { type Initializers = import("ns:native/ios/CoreML").MLModelStructureNeuralNetworkLayer.Initializers; }
declare var MLModelStructurePipeline: typeof import("ns:native/ios/CoreML").MLModelStructurePipeline;
type MLModelStructurePipeline = import("ns:native/ios/CoreML").MLModelStructurePipeline;
declare namespace MLModelStructurePipeline { type Initializers = import("ns:native/ios/CoreML").MLModelStructurePipeline.Initializers; }
declare var MLModelStructureProgram: typeof import("ns:native/ios/CoreML").MLModelStructureProgram;
type MLModelStructureProgram = import("ns:native/ios/CoreML").MLModelStructureProgram;
declare namespace MLModelStructureProgram { type Initializers = import("ns:native/ios/CoreML").MLModelStructureProgram.Initializers; }
declare var MLModelStructureProgramArgument: typeof import("ns:native/ios/CoreML").MLModelStructureProgramArgument;
type MLModelStructureProgramArgument = import("ns:native/ios/CoreML").MLModelStructureProgramArgument;
declare namespace MLModelStructureProgramArgument { type Initializers = import("ns:native/ios/CoreML").MLModelStructureProgramArgument.Initializers; }
declare var MLModelStructureProgramBinding: typeof import("ns:native/ios/CoreML").MLModelStructureProgramBinding;
type MLModelStructureProgramBinding = import("ns:native/ios/CoreML").MLModelStructureProgramBinding;
declare namespace MLModelStructureProgramBinding { type Initializers = import("ns:native/ios/CoreML").MLModelStructureProgramBinding.Initializers; }
declare var MLModelStructureProgramBlock: typeof import("ns:native/ios/CoreML").MLModelStructureProgramBlock;
type MLModelStructureProgramBlock = import("ns:native/ios/CoreML").MLModelStructureProgramBlock;
declare namespace MLModelStructureProgramBlock { type Initializers = import("ns:native/ios/CoreML").MLModelStructureProgramBlock.Initializers; }
declare var MLModelStructureProgramFunction: typeof import("ns:native/ios/CoreML").MLModelStructureProgramFunction;
type MLModelStructureProgramFunction = import("ns:native/ios/CoreML").MLModelStructureProgramFunction;
declare namespace MLModelStructureProgramFunction { type Initializers = import("ns:native/ios/CoreML").MLModelStructureProgramFunction.Initializers; }
declare var MLModelStructureProgramNamedValueType: typeof import("ns:native/ios/CoreML").MLModelStructureProgramNamedValueType;
type MLModelStructureProgramNamedValueType = import("ns:native/ios/CoreML").MLModelStructureProgramNamedValueType;
declare namespace MLModelStructureProgramNamedValueType { type Initializers = import("ns:native/ios/CoreML").MLModelStructureProgramNamedValueType.Initializers; }
declare var MLModelStructureProgramOperation: typeof import("ns:native/ios/CoreML").MLModelStructureProgramOperation;
type MLModelStructureProgramOperation = import("ns:native/ios/CoreML").MLModelStructureProgramOperation;
declare namespace MLModelStructureProgramOperation { type Initializers = import("ns:native/ios/CoreML").MLModelStructureProgramOperation.Initializers; }
declare var MLModelStructureProgramValue: typeof import("ns:native/ios/CoreML").MLModelStructureProgramValue;
type MLModelStructureProgramValue = import("ns:native/ios/CoreML").MLModelStructureProgramValue;
declare namespace MLModelStructureProgramValue { type Initializers = import("ns:native/ios/CoreML").MLModelStructureProgramValue.Initializers; }
declare var MLModelStructureProgramValueType: typeof import("ns:native/ios/CoreML").MLModelStructureProgramValueType;
type MLModelStructureProgramValueType = import("ns:native/ios/CoreML").MLModelStructureProgramValueType;
declare namespace MLModelStructureProgramValueType { type Initializers = import("ns:native/ios/CoreML").MLModelStructureProgramValueType.Initializers; }
declare var MLModelVersionStringKey: typeof import("ns:native/ios/CoreML").MLModelVersionStringKey;
declare var MLMultiArray: typeof import("ns:native/ios/CoreML").MLMultiArray;
type MLMultiArray = import("ns:native/ios/CoreML").MLMultiArray;
declare namespace MLMultiArray { type Initializers = import("ns:native/ios/CoreML").MLMultiArray.Initializers; }
declare var MLMultiArrayConstraint: typeof import("ns:native/ios/CoreML").MLMultiArrayConstraint;
type MLMultiArrayConstraint = import("ns:native/ios/CoreML").MLMultiArrayConstraint;
declare namespace MLMultiArrayConstraint { type Initializers = import("ns:native/ios/CoreML").MLMultiArrayConstraint.Initializers; }
declare var MLMultiArrayDataType: typeof import("ns:native/ios/CoreML").MLMultiArrayDataType;
type MLMultiArrayDataType = import("ns:native/ios/CoreML").MLMultiArrayDataType;
declare namespace MLMultiArrayDataType { type Double = import("ns:native/ios/CoreML").MLMultiArrayDataType.Double; type Float64 = import("ns:native/ios/CoreML").MLMultiArrayDataType.Float64; type Float32 = import("ns:native/ios/CoreML").MLMultiArrayDataType.Float32; type Float16 = import("ns:native/ios/CoreML").MLMultiArrayDataType.Float16; type Float = import("ns:native/ios/CoreML").MLMultiArrayDataType.Float; type Int32 = import("ns:native/ios/CoreML").MLMultiArrayDataType.Int32; type Int8 = import("ns:native/ios/CoreML").MLMultiArrayDataType.Int8; }
declare var MLMultiArrayShapeConstraint: typeof import("ns:native/ios/CoreML").MLMultiArrayShapeConstraint;
type MLMultiArrayShapeConstraint = import("ns:native/ios/CoreML").MLMultiArrayShapeConstraint;
declare namespace MLMultiArrayShapeConstraint { type Initializers = import("ns:native/ios/CoreML").MLMultiArrayShapeConstraint.Initializers; }
declare var MLMultiArrayShapeConstraintType: typeof import("ns:native/ios/CoreML").MLMultiArrayShapeConstraintType;
type MLMultiArrayShapeConstraintType = import("ns:native/ios/CoreML").MLMultiArrayShapeConstraintType;
declare namespace MLMultiArrayShapeConstraintType { type Unspecified = import("ns:native/ios/CoreML").MLMultiArrayShapeConstraintType.Unspecified; type Enumerated = import("ns:native/ios/CoreML").MLMultiArrayShapeConstraintType.Enumerated; type Range = import("ns:native/ios/CoreML").MLMultiArrayShapeConstraintType.Range; }
declare var MLNeuralEngineComputeDevice: typeof import("ns:native/ios/CoreML").MLNeuralEngineComputeDevice;
type MLNeuralEngineComputeDevice = import("ns:native/ios/CoreML").MLNeuralEngineComputeDevice;
declare namespace MLNeuralEngineComputeDevice { type Initializers = import("ns:native/ios/CoreML").MLNeuralEngineComputeDevice.Initializers; }
declare var MLNumericConstraint: typeof import("ns:native/ios/CoreML").MLNumericConstraint;
type MLNumericConstraint = import("ns:native/ios/CoreML").MLNumericConstraint;
declare namespace MLNumericConstraint { type Initializers = import("ns:native/ios/CoreML").MLNumericConstraint.Initializers; }
declare var MLOptimizationHints: typeof import("ns:native/ios/CoreML").MLOptimizationHints;
type MLOptimizationHints = import("ns:native/ios/CoreML").MLOptimizationHints;
declare namespace MLOptimizationHints { type Initializers = import("ns:native/ios/CoreML").MLOptimizationHints.Initializers; }
declare var MLParameterDescription: typeof import("ns:native/ios/CoreML").MLParameterDescription;
type MLParameterDescription = import("ns:native/ios/CoreML").MLParameterDescription;
declare namespace MLParameterDescription { type Initializers = import("ns:native/ios/CoreML").MLParameterDescription.Initializers; }
declare var MLParameterKey: typeof import("ns:native/ios/CoreML").MLParameterKey;
type MLParameterKey = import("ns:native/ios/CoreML").MLParameterKey;
declare namespace MLParameterKey { type Initializers = import("ns:native/ios/CoreML").MLParameterKey.Initializers; }
declare var MLPredictionOptions: typeof import("ns:native/ios/CoreML").MLPredictionOptions;
type MLPredictionOptions = import("ns:native/ios/CoreML").MLPredictionOptions;
declare namespace MLPredictionOptions { type Initializers = import("ns:native/ios/CoreML").MLPredictionOptions.Initializers; }
declare var MLReshapeFrequencyHint: typeof import("ns:native/ios/CoreML").MLReshapeFrequencyHint;
type MLReshapeFrequencyHint = import("ns:native/ios/CoreML").MLReshapeFrequencyHint;
declare namespace MLReshapeFrequencyHint { type Frequent = import("ns:native/ios/CoreML").MLReshapeFrequencyHint.Frequent; type Infrequent = import("ns:native/ios/CoreML").MLReshapeFrequencyHint.Infrequent; }
declare var MLSequence: typeof import("ns:native/ios/CoreML").MLSequence;
type MLSequence = import("ns:native/ios/CoreML").MLSequence;
declare namespace MLSequence { type Initializers = import("ns:native/ios/CoreML").MLSequence.Initializers; }
declare var MLSequenceConstraint: typeof import("ns:native/ios/CoreML").MLSequenceConstraint;
type MLSequenceConstraint = import("ns:native/ios/CoreML").MLSequenceConstraint;
declare namespace MLSequenceConstraint { type Initializers = import("ns:native/ios/CoreML").MLSequenceConstraint.Initializers; }
declare var MLSpecializationStrategy: typeof import("ns:native/ios/CoreML").MLSpecializationStrategy;
type MLSpecializationStrategy = import("ns:native/ios/CoreML").MLSpecializationStrategy;
declare namespace MLSpecializationStrategy { type Default = import("ns:native/ios/CoreML").MLSpecializationStrategy.Default; type FastPrediction = import("ns:native/ios/CoreML").MLSpecializationStrategy.FastPrediction; }
declare var MLState: typeof import("ns:native/ios/CoreML").MLState;
type MLState = import("ns:native/ios/CoreML").MLState;
declare namespace MLState { type Initializers = import("ns:native/ios/CoreML").MLState.Initializers; }
declare var MLStateConstraint: typeof import("ns:native/ios/CoreML").MLStateConstraint;
type MLStateConstraint = import("ns:native/ios/CoreML").MLStateConstraint;
declare namespace MLStateConstraint { type Initializers = import("ns:native/ios/CoreML").MLStateConstraint.Initializers; }
declare var MLTask: typeof import("ns:native/ios/CoreML").MLTask;
type MLTask = import("ns:native/ios/CoreML").MLTask;
declare namespace MLTask { type Initializers = import("ns:native/ios/CoreML").MLTask.Initializers; }
declare var MLTaskState: typeof import("ns:native/ios/CoreML").MLTaskState;
type MLTaskState = import("ns:native/ios/CoreML").MLTaskState;
declare namespace MLTaskState { type Suspended = import("ns:native/ios/CoreML").MLTaskState.Suspended; type Running = import("ns:native/ios/CoreML").MLTaskState.Running; type Cancelling = import("ns:native/ios/CoreML").MLTaskState.Cancelling; type Completed = import("ns:native/ios/CoreML").MLTaskState.Completed; type Failed = import("ns:native/ios/CoreML").MLTaskState.Failed; }
declare var MLUpdateContext: typeof import("ns:native/ios/CoreML").MLUpdateContext;
type MLUpdateContext = import("ns:native/ios/CoreML").MLUpdateContext;
declare namespace MLUpdateContext { type Initializers = import("ns:native/ios/CoreML").MLUpdateContext.Initializers; }
declare var MLUpdateProgressEvent: typeof import("ns:native/ios/CoreML").MLUpdateProgressEvent;
type MLUpdateProgressEvent = import("ns:native/ios/CoreML").MLUpdateProgressEvent;
declare namespace MLUpdateProgressEvent { type TrainingBegin = import("ns:native/ios/CoreML").MLUpdateProgressEvent.TrainingBegin; type EpochEnd = import("ns:native/ios/CoreML").MLUpdateProgressEvent.EpochEnd; type MiniBatchEnd = import("ns:native/ios/CoreML").MLUpdateProgressEvent.MiniBatchEnd; }
declare var MLUpdateProgressHandlers: typeof import("ns:native/ios/CoreML").MLUpdateProgressHandlers;
type MLUpdateProgressHandlers = import("ns:native/ios/CoreML").MLUpdateProgressHandlers;
declare namespace MLUpdateProgressHandlers { type Initializers = import("ns:native/ios/CoreML").MLUpdateProgressHandlers.Initializers; }
declare var MLUpdateTask: typeof import("ns:native/ios/CoreML").MLUpdateTask;
type MLUpdateTask = import("ns:native/ios/CoreML").MLUpdateTask;
declare namespace MLUpdateTask { type Initializers = import("ns:native/ios/CoreML").MLUpdateTask.Initializers; }
declare var MLWritable: typeof import("ns:native/ios/CoreML").MLWritable;
type MLWritable = import("ns:native/ios/CoreML").MLWritable;

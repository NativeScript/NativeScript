/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Dispatch.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!IOSurface.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/Metal" {
import type * as interop from "ns:interop";
import { OS_dispatch_data, OS_dispatch_queue } from "ns:native/ios/Dispatch";
import { NSArray, NSBundle, NSCoder, NSCopying, NSData, NSDictionary, NSError, NSFastEnumeration, NSRange, NSSecureCoding, NSURL } from "ns:native/ios/Foundation";
import { IOSurface } from "ns:native/ios/IOSurface";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
export * from "ns:native/ios/Foundation";
export * from "ns:native/ios/IOSurface";
export { getopt } from "ns:native/ios/Darwin";
export { mknod } from "ns:native/ios/Darwin";
export { optarg } from "ns:native/ios/Darwin";
export { opterr } from "ns:native/ios/Darwin";
export { optind } from "ns:native/ios/Darwin";
export { optopt } from "ns:native/ios/Darwin";
export { optreset } from "ns:native/ios/Darwin";
export { swab } from "ns:native/ios/_DarwinFoundation2";
export { timezone } from "ns:native/ios/Darwin";

export interface MTL4BufferRange {
	bufferAddress: number;
	length: number;
}
export var MTL4BufferRange: interop.StructType<MTL4BufferRange>;

/**
 * @since 14.0
 */
export interface MTLAccelerationStructure extends MTLResource {

	size: number;
}
export var MTLAccelerationStructure: {

	prototype: MTLAccelerationStructure;
};

/**
 * @since 14.0
 */
export class MTLAccelerationStructureBoundingBoxGeometryDescriptor extends MTLAccelerationStructureGeometryDescriptor {

	static descriptor(): MTLAccelerationStructureBoundingBoxGeometryDescriptor;

	boundingBoxBuffer: MTLBuffer | null;

	boundingBoxBufferOffset: number;

	boundingBoxCount: number;

	boundingBoxStride: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLAccelerationStructureBoundingBoxGeometryDescriptor.Initializers>);
}

export namespace MTLAccelerationStructureBoundingBoxGeometryDescriptor {
	/** The initializer token objects MTLAccelerationStructureBoundingBoxGeometryDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export interface MTLAccelerationStructureCommandEncoder extends MTLCommandEncoder {

	buildAccelerationStructureDescriptorScratchBufferScratchBufferOffset(accelerationStructure: MTLAccelerationStructure, descriptor: MTLAccelerationStructureDescriptor, scratchBuffer: MTLBuffer, scratchBufferOffset: number): void;

	copyAccelerationStructureToAccelerationStructure(sourceAccelerationStructure: MTLAccelerationStructure, destinationAccelerationStructure: MTLAccelerationStructure): void;

	copyAndCompactAccelerationStructureToAccelerationStructure(sourceAccelerationStructure: MTLAccelerationStructure, destinationAccelerationStructure: MTLAccelerationStructure): void;

	refitAccelerationStructureDescriptorDestinationScratchBufferScratchBufferOffset(sourceAccelerationStructure: MTLAccelerationStructure, descriptor: MTLAccelerationStructureDescriptor, destinationAccelerationStructure: MTLAccelerationStructure | null, scratchBuffer: MTLBuffer | null, scratchBufferOffset: number): void;

	/**
	 * @since 16.0
	 */
	refitAccelerationStructureDescriptorDestinationScratchBufferScratchBufferOffsetOptions(sourceAccelerationStructure: MTLAccelerationStructure, descriptor: MTLAccelerationStructureDescriptor, destinationAccelerationStructure: MTLAccelerationStructure | null, scratchBuffer: MTLBuffer | null, scratchBufferOffset: number, options: MTLAccelerationStructureRefitOptions): void;

	/**
	 * @since 14.0
	 */
	sampleCountersInBufferAtSampleIndexWithBarrier(sampleBuffer: MTLCounterSampleBuffer, sampleIndex: number, barrier: boolean): void;

	updateFence(fence: MTLFence): void;

	useHeap(heap: MTLHeap): void;

	useHeapsCount(heaps: interop.Reference<MTLHeap>, count: number): void;

	useResourceUsage(resource: MTLResource, usage: MTLResourceUsage): void;

	useResourcesCountUsage(resources: interop.Reference<MTLResource>, count: number, usage: MTLResourceUsage): void;

	waitForFence(fence: MTLFence): void;

	writeCompactedAccelerationStructureSizeToBufferOffset(accelerationStructure: MTLAccelerationStructure, buffer: MTLBuffer, offset: number): void;

	/**
	 * @since 15.0
	 */
	writeCompactedAccelerationStructureSizeToBufferOffsetSizeDataType(accelerationStructure: MTLAccelerationStructure, buffer: MTLBuffer, offset: number, sizeDataType: MTLDataType): void;
}
export var MTLAccelerationStructureCommandEncoder: {

	prototype: MTLAccelerationStructureCommandEncoder;
};

/**
 * @since 17.0
 */
export class MTLAccelerationStructureCurveGeometryDescriptor extends MTLAccelerationStructureGeometryDescriptor {

	static descriptor(): MTLAccelerationStructureCurveGeometryDescriptor;

	controlPointBuffer: MTLBuffer | null;

	controlPointBufferOffset: number;

	controlPointCount: number;

	controlPointFormat: MTLAttributeFormat;

	controlPointStride: number;

	curveBasis: MTLCurveBasis;

	curveEndCaps: MTLCurveEndCaps;

	curveType: MTLCurveType;

	indexBuffer: MTLBuffer | null;

	indexBufferOffset: number;

	indexType: MTLIndexType;

	radiusBuffer: MTLBuffer | null;

	radiusBufferOffset: number;

	radiusFormat: MTLAttributeFormat;

	radiusStride: number;

	segmentControlPointCount: number;

	segmentCount: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLAccelerationStructureCurveGeometryDescriptor.Initializers>);
}

export namespace MTLAccelerationStructureCurveGeometryDescriptor {
	/** The initializer token objects MTLAccelerationStructureCurveGeometryDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export class MTLAccelerationStructureDescriptor extends NSObject implements NSCopying {

	usage: MTLAccelerationStructureUsage;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLAccelerationStructureDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace MTLAccelerationStructureDescriptor {
	/** The initializer token objects MTLAccelerationStructureDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export class MTLAccelerationStructureGeometryDescriptor extends NSObject implements NSCopying {

	allowDuplicateIntersectionFunctionInvocation: boolean;

	intersectionFunctionTableOffset: number;

	/**
	 * @since 15.0
	 */
	label: string | null;

	opaque: boolean;

	/**
	 * @since 16.0
	 */
	primitiveDataBuffer: MTLBuffer | null;

	/**
	 * @since 16.0
	 */
	primitiveDataBufferOffset: number;

	/**
	 * @since 16.0
	 */
	primitiveDataElementSize: number;

	/**
	 * @since 16.0
	 */
	primitiveDataStride: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLAccelerationStructureGeometryDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace MTLAccelerationStructureGeometryDescriptor {
	/** The initializer token objects MTLAccelerationStructureGeometryDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 15.0
 */
export const enum MTLAccelerationStructureInstanceDescriptorType {

	Default = 0,

	UserID = 1,

	Motion = 2,

	Indirect = 3,

	IndirectMotion = 4
}

/**
 * @since 14.0
 */
export const enum MTLAccelerationStructureInstanceOptions {

	None = 0,

	DisableTriangleCulling = 1,

	TriangleFrontFacingWindingCounterClockwise = 2,

	Opaque = 4,

	NonOpaque = 8
}

/**
 * @since 15.0
 */
export class MTLAccelerationStructureMotionBoundingBoxGeometryDescriptor extends MTLAccelerationStructureGeometryDescriptor {

	static descriptor(): MTLAccelerationStructureMotionBoundingBoxGeometryDescriptor;

	boundingBoxBuffers: NSArray<MTLMotionKeyframeData>;

	boundingBoxCount: number;

	boundingBoxStride: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLAccelerationStructureMotionBoundingBoxGeometryDescriptor.Initializers>);
}

export namespace MTLAccelerationStructureMotionBoundingBoxGeometryDescriptor {
	/** The initializer token objects MTLAccelerationStructureMotionBoundingBoxGeometryDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 17.0
 */
export class MTLAccelerationStructureMotionCurveGeometryDescriptor extends MTLAccelerationStructureGeometryDescriptor {

	static descriptor(): MTLAccelerationStructureMotionCurveGeometryDescriptor;

	controlPointBuffers: NSArray<MTLMotionKeyframeData>;

	controlPointCount: number;

	controlPointFormat: MTLAttributeFormat;

	controlPointStride: number;

	curveBasis: MTLCurveBasis;

	curveEndCaps: MTLCurveEndCaps;

	curveType: MTLCurveType;

	indexBuffer: MTLBuffer | null;

	indexBufferOffset: number;

	indexType: MTLIndexType;

	radiusBuffers: NSArray<MTLMotionKeyframeData>;

	radiusFormat: MTLAttributeFormat;

	radiusStride: number;

	segmentControlPointCount: number;

	segmentCount: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLAccelerationStructureMotionCurveGeometryDescriptor.Initializers>);
}

export namespace MTLAccelerationStructureMotionCurveGeometryDescriptor {
	/** The initializer token objects MTLAccelerationStructureMotionCurveGeometryDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export interface MTLAccelerationStructureMotionInstanceDescriptor {
	options: MTLAccelerationStructureInstanceOptions;
	mask: number;
	intersectionFunctionTableOffset: number;
	accelerationStructureIndex: number;
	userID: number;
	motionTransformsStartIndex: number;
	motionTransformsCount: number;
	motionStartBorderMode: MTLMotionBorderMode;
	motionEndBorderMode: MTLMotionBorderMode;
	motionStartTime: number;
	motionEndTime: number;
}
export var MTLAccelerationStructureMotionInstanceDescriptor: interop.StructType<MTLAccelerationStructureMotionInstanceDescriptor>;

/**
 * @since 15.0
 */
export class MTLAccelerationStructureMotionTriangleGeometryDescriptor extends MTLAccelerationStructureGeometryDescriptor {

	static descriptor(): MTLAccelerationStructureMotionTriangleGeometryDescriptor;

	indexBuffer: MTLBuffer | null;

	indexBufferOffset: number;

	indexType: MTLIndexType;

	/**
	 * @since 16.0
	 */
	transformationMatrixBuffer: MTLBuffer | null;

	/**
	 * @since 16.0
	 */
	transformationMatrixBufferOffset: number;

	/**
	 * @since 18.0
	 */
	transformationMatrixLayout: MTLMatrixLayout;

	triangleCount: number;

	vertexBuffers: NSArray<MTLMotionKeyframeData>;

	/**
	 * @since 16.0
	 */
	vertexFormat: MTLAttributeFormat;

	vertexStride: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLAccelerationStructureMotionTriangleGeometryDescriptor.Initializers>);
}

export namespace MTLAccelerationStructureMotionTriangleGeometryDescriptor {
	/** The initializer token objects MTLAccelerationStructureMotionTriangleGeometryDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 16.0
 */
export class MTLAccelerationStructurePassDescriptor extends NSObject implements NSCopying {

	static accelerationStructurePassDescriptor(): MTLAccelerationStructurePassDescriptor;

	readonly sampleBufferAttachments: MTLAccelerationStructurePassSampleBufferAttachmentDescriptorArray;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLAccelerationStructurePassDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace MTLAccelerationStructurePassDescriptor {
	/** The initializer token objects MTLAccelerationStructurePassDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 16.0
 */
export class MTLAccelerationStructurePassSampleBufferAttachmentDescriptor extends NSObject implements NSCopying {

	endOfEncoderSampleIndex: number;

	sampleBuffer: MTLCounterSampleBuffer | null;

	startOfEncoderSampleIndex: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLAccelerationStructurePassSampleBufferAttachmentDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace MTLAccelerationStructurePassSampleBufferAttachmentDescriptor {
	/** The initializer token objects MTLAccelerationStructurePassSampleBufferAttachmentDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 16.0
 */
export class MTLAccelerationStructurePassSampleBufferAttachmentDescriptorArray extends NSObject {
	[index: number]: MTLAccelerationStructurePassSampleBufferAttachmentDescriptor;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLAccelerationStructurePassSampleBufferAttachmentDescriptorArray.Initializers>);

	objectAtIndexedSubscript(attachmentIndex: number): MTLAccelerationStructurePassSampleBufferAttachmentDescriptor;

	setObjectAtIndexedSubscript(attachment: MTLAccelerationStructurePassSampleBufferAttachmentDescriptor | null, attachmentIndex: number): void;
}

export namespace MTLAccelerationStructurePassSampleBufferAttachmentDescriptorArray {
	/** The initializer token objects MTLAccelerationStructurePassSampleBufferAttachmentDescriptorArray answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 16.0
 */
export const enum MTLAccelerationStructureRefitOptions {

	VertexData = 1,

	PerPrimitiveData = 2
}

export interface MTLAccelerationStructureSizes {
	accelerationStructureSize: number;
	buildScratchBufferSize: number;
	refitScratchBufferSize: number;
}
export var MTLAccelerationStructureSizes: interop.StructType<MTLAccelerationStructureSizes>;

/**
 * @since 14.0
 */
export class MTLAccelerationStructureTriangleGeometryDescriptor extends MTLAccelerationStructureGeometryDescriptor {

	static descriptor(): MTLAccelerationStructureTriangleGeometryDescriptor;

	indexBuffer: MTLBuffer | null;

	indexBufferOffset: number;

	indexType: MTLIndexType;

	/**
	 * @since 16.0
	 */
	transformationMatrixBuffer: MTLBuffer | null;

	/**
	 * @since 16.0
	 */
	transformationMatrixBufferOffset: number;

	/**
	 * @since 18.0
	 */
	transformationMatrixLayout: MTLMatrixLayout;

	triangleCount: number;

	vertexBuffer: MTLBuffer | null;

	vertexBufferOffset: number;

	/**
	 * @since 16.0
	 */
	vertexFormat: MTLAttributeFormat;

	vertexStride: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLAccelerationStructureTriangleGeometryDescriptor.Initializers>);
}

export namespace MTLAccelerationStructureTriangleGeometryDescriptor {
	/** The initializer token objects MTLAccelerationStructureTriangleGeometryDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export const enum MTLAccelerationStructureUsage {

	None = 0,

	Refit = 1,

	PreferFastBuild = 2,

	ExtendedLimits = 4,

	PreferFastIntersection = 16,

	MinimizeMemory = 32
}

/**
 * @since 18.0
 */
export interface MTLAllocation extends NSObjectProtocol {

	/**
	 * @since 18.0
	 */
	allocatedSize: number;
}
export var MTLAllocation: {

	prototype: MTLAllocation;
};

/**
 * @since 17.0
 */
export class MTLArchitecture extends NSObject implements NSCopying {

	readonly name: string;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLArchitecture.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace MTLArchitecture {
	/** The initializer token objects MTLArchitecture answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 * @deprecated 16.0
 */
export class MTLArgument extends NSObject {

	readonly access: MTLBindingAccess;

	readonly active: boolean;

	/**
	 * @since 10.0
	 */
	readonly arrayLength: number;

	readonly bufferAlignment: number;

	readonly bufferDataSize: number;

	readonly bufferDataType: MTLDataType;

	/**
	 * @since 11.0
	 */
	readonly bufferPointerType: MTLPointerType | null;

	readonly bufferStructType: MTLStructType | null;

	readonly index: number;

	/**
	 * @since 10.0
	 */
	readonly isDepthTexture: boolean;

	readonly name: string;

	readonly textureDataType: MTLDataType;

	readonly textureType: MTLTextureType;

	readonly threadgroupMemoryAlignment: number;

	readonly threadgroupMemoryDataSize: number;

	readonly type: MTLArgumentType;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLArgument.Initializers>);
}

export namespace MTLArgument {
	/** The initializer token objects MTLArgument answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export const enum MTLArgumentBuffersTier {

	Tier1 = 0,

	Tier2 = 1
}

/**
 * @since 11.0
 */
export class MTLArgumentDescriptor extends NSObject implements NSCopying {

	static argumentDescriptor(): MTLArgumentDescriptor;

	access: MTLBindingAccess;

	arrayLength: number;

	constantBlockAlignment: number;

	dataType: MTLDataType;

	index: number;

	textureType: MTLTextureType;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLArgumentDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace MTLArgumentDescriptor {
	/** The initializer token objects MTLArgumentDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export interface MTLArgumentEncoder extends NSObjectProtocol {

	alignment: number;

	device: MTLDevice;

	encodedLength: number;

	label: string | null;

	constantDataAtIndex(index: number): interop.Pointer | interop.Reference<any> | null;

	/**
	 * @since 11.0
	 */
	newArgumentEncoderForBufferAtIndex(index: number): MTLArgumentEncoder | null;

	/**
	 * @since 14.0
	 */
	setAccelerationStructureAtIndex(accelerationStructure: MTLAccelerationStructure | null, index: number): void;

	setArgumentBufferOffset(argumentBuffer: MTLBuffer | null, offset: number): void;

	setArgumentBufferStartOffsetArrayElement(argumentBuffer: MTLBuffer | null, startOffset: number, arrayElement: number): void;

	setBufferOffsetAtIndex(buffer: MTLBuffer | null, offset: number, index: number): void;

	setBuffersOffsetsWithRange(buffers: interop.Reference<MTLBuffer | null>, offsets: interop.Reference<number>, range: NSRange): void;

	/**
	 * @since 13.0
	 */
	setComputePipelineStateAtIndex(pipeline: MTLComputePipelineState | null, index: number): void;

	/**
	 * @since 13.0
	 */
	setComputePipelineStatesWithRange(pipelines: interop.Reference<MTLComputePipelineState | null>, range: NSRange): void;

	/**
	 * @since 12.0
	 */
	setIndirectCommandBufferAtIndex(indirectCommandBuffer: MTLIndirectCommandBuffer | null, index: number): void;

	/**
	 * @since 12.0
	 */
	setIndirectCommandBuffersWithRange(buffers: interop.Reference<MTLIndirectCommandBuffer | null>, range: NSRange): void;

	/**
	 * @since 14.0
	 */
	setIntersectionFunctionTableAtIndex(intersectionFunctionTable: MTLIntersectionFunctionTable | null, index: number): void;

	/**
	 * @since 14.0
	 */
	setIntersectionFunctionTablesWithRange(intersectionFunctionTables: interop.Reference<MTLIntersectionFunctionTable | null>, range: NSRange): void;

	/**
	 * @since 13.0
	 */
	setRenderPipelineStateAtIndex(pipeline: MTLRenderPipelineState | null, index: number): void;

	/**
	 * @since 13.0
	 */
	setRenderPipelineStatesWithRange(pipelines: interop.Reference<MTLRenderPipelineState | null>, range: NSRange): void;

	setSamplerStateAtIndex(sampler: MTLSamplerState | null, index: number): void;

	setSamplerStatesWithRange(samplers: interop.Reference<MTLSamplerState | null>, range: NSRange): void;

	setTextureAtIndex(texture: MTLTexture | null, index: number): void;

	setTexturesWithRange(textures: interop.Reference<MTLTexture | null>, range: NSRange): void;

	/**
	 * @since 14.0
	 */
	setVisibleFunctionTableAtIndex(visibleFunctionTable: MTLVisibleFunctionTable | null, index: number): void;

	/**
	 * @since 14.0
	 */
	setVisibleFunctionTablesWithRange(visibleFunctionTables: interop.Reference<MTLVisibleFunctionTable | null>, range: NSRange): void;
}
export var MTLArgumentEncoder: {

	prototype: MTLArgumentEncoder;
};

/**
 * @since 8.0
 * @deprecated 16.0
 */
export const enum MTLArgumentType {

	Buffer = 0,

	ThreadgroupMemory = 1,

	Texture = 2,

	Sampler = 3,

	ImageblockData = 16,

	Imageblock = 17,

	VisibleFunctionTable = 24,

	PrimitiveAccelerationStructure = 25,

	InstanceAccelerationStructure = 26,

	IntersectionFunctionTable = 27
}

/**
 * @since 8.0
 */
export class MTLArrayType extends MTLType {

	/**
	 * @since 11.0
	 */
	readonly argumentIndexStride: number;

	readonly arrayLength: number;

	readonly elementType: MTLDataType;

	readonly stride: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLArrayType.Initializers>);

	elementArrayType(): MTLArrayType | null;

	/**
	 * @since 11.0
	 */
	elementPointerType(): MTLPointerType | null;

	elementStructType(): MTLStructType | null;

	/**
	 * @since 11.0
	 */
	elementTextureReferenceType(): MTLTextureReferenceType | null;
}

export namespace MTLArrayType {
	/** The initializer token objects MTLArrayType answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 */
export class MTLAttribute extends NSObject {

	readonly active: boolean;

	readonly attributeIndex: number;

	readonly attributeType: MTLDataType;

	readonly name: string;

	/**
	 * @since 10.0
	 */
	readonly patchControlPointData: boolean;

	/**
	 * @since 10.0
	 */
	readonly patchData: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLAttribute.Initializers>);
}

export namespace MTLAttribute {
	/** The initializer token objects MTLAttribute answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 */
export class MTLAttributeDescriptor extends NSObject implements NSCopying {

	bufferIndex: number;

	format: MTLAttributeFormat;

	offset: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLAttributeDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace MTLAttributeDescriptor {
	/** The initializer token objects MTLAttributeDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 */
export class MTLAttributeDescriptorArray extends NSObject {
	[index: number]: MTLAttributeDescriptor;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLAttributeDescriptorArray.Initializers>);

	objectAtIndexedSubscript(index: number): MTLAttributeDescriptor;

	setObjectAtIndexedSubscript(attributeDesc: MTLAttributeDescriptor | null, index: number): void;
}

export namespace MTLAttributeDescriptorArray {
	/** The initializer token objects MTLAttributeDescriptorArray answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 */
export const enum MTLAttributeFormat {

	Invalid = 0,

	UChar2 = 1,

	UChar3 = 2,

	UChar4 = 3,

	Char2 = 4,

	Char3 = 5,

	Char4 = 6,

	UChar2Normalized = 7,

	UChar3Normalized = 8,

	UChar4Normalized = 9,

	Char2Normalized = 10,

	Char3Normalized = 11,

	Char4Normalized = 12,

	UShort2 = 13,

	UShort3 = 14,

	UShort4 = 15,

	Short2 = 16,

	Short3 = 17,

	Short4 = 18,

	UShort2Normalized = 19,

	UShort3Normalized = 20,

	UShort4Normalized = 21,

	Short2Normalized = 22,

	Short3Normalized = 23,

	Short4Normalized = 24,

	Half2 = 25,

	Half3 = 26,

	Half4 = 27,

	Float = 28,

	Float2 = 29,

	Float3 = 30,

	Float4 = 31,

	Int = 32,

	Int2 = 33,

	Int3 = 34,

	Int4 = 35,

	UInt = 36,

	UInt2 = 37,

	UInt3 = 38,

	UInt4 = 39,

	Int1010102Normalized = 40,

	UInt1010102Normalized = 41,

	UChar4Normalized_BGRA = 42,

	UChar = 45,

	Char = 46,

	UCharNormalized = 47,

	CharNormalized = 48,

	UShort = 49,

	Short = 50,

	UShortNormalized = 51,

	ShortNormalized = 52,

	Half = 53,

	FloatRG11B10 = 54,

	FloatRGB9E5 = 55
}

/**
 * @since 17.0
 */
export var MTLAttributeStrideStatic: number;

/**
 * @since 12.0
 */
export const enum MTLBarrierScope {

	Buffers = 1,

	Textures = 2,

	RenderTargets = 4
}

/**
 * @since 14.0
 */
export interface MTLBinaryArchive extends NSObjectProtocol {

	device: MTLDevice;

	label: string | null;

	addComputePipelineFunctionsWithDescriptorError(descriptor: MTLComputePipelineDescriptor, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 15.0
	 */
	addFunctionWithDescriptorLibraryError(descriptor: MTLFunctionDescriptor, library: MTLLibrary, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 18.0
	 */
	addLibraryWithDescriptorError(descriptor: MTLStitchedLibraryDescriptor, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 18.0
	 */
	addMeshRenderPipelineFunctionsWithDescriptorError(descriptor: MTLMeshRenderPipelineDescriptor, error?: interop.Reference<NSError>): boolean;

	addRenderPipelineFunctionsWithDescriptorError(descriptor: MTLRenderPipelineDescriptor, error?: interop.Reference<NSError>): boolean;

	addTileRenderPipelineFunctionsWithDescriptorError(descriptor: MTLTileRenderPipelineDescriptor, error?: interop.Reference<NSError>): boolean;

	serializeToURLError(url: NSURL, error?: interop.Reference<NSError>): boolean;
}
export var MTLBinaryArchive: {

	prototype: MTLBinaryArchive;
};

/**
 * @since 14.0
 */
export class MTLBinaryArchiveDescriptor extends NSObject implements NSCopying {

	url: NSURL | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLBinaryArchiveDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace MTLBinaryArchiveDescriptor {
	/** The initializer token objects MTLBinaryArchiveDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export var MTLBinaryArchiveDomain: string;

/**
 * @since 14.0
 */
export const enum MTLBinaryArchiveError {

	None = 0,

	InvalidFile = 1,

	UnexpectedElement = 2,

	CompilationFailure = 3,

	InternalError = 4
}

/**
 * @since 16.0
 */
export interface MTLBinding extends NSObjectProtocol {

	access: MTLBindingAccess;

	argument: boolean;

	index: number;

	name: string;

	type: MTLBindingType;

	used: boolean;
}
export var MTLBinding: {

	prototype: MTLBinding;
};

export const enum MTLBindingAccess {

	BindingAccessReadOnly = 0,

	BindingAccessReadWrite = 1,

	BindingAccessWriteOnly = 2,

	ArgumentAccessReadOnly = 0,

	ArgumentAccessReadWrite = 1,

	ArgumentAccessWriteOnly = 2
}

/**
 * @since 14.0
 */
export const enum MTLBindingType {

	Buffer = 0,

	ThreadgroupMemory = 1,

	Texture = 2,

	Sampler = 3,

	ImageblockData = 16,

	Imageblock = 17,

	VisibleFunctionTable = 24,

	PrimitiveAccelerationStructure = 25,

	InstanceAccelerationStructure = 26,

	IntersectionFunctionTable = 27,

	ObjectPayload = 34
}

/**
 * @since 8.0
 */
export const enum MTLBlendFactor {

	Zero = 0,

	One = 1,

	SourceColor = 2,

	OneMinusSourceColor = 3,

	SourceAlpha = 4,

	OneMinusSourceAlpha = 5,

	DestinationColor = 6,

	OneMinusDestinationColor = 7,

	DestinationAlpha = 8,

	OneMinusDestinationAlpha = 9,

	SourceAlphaSaturated = 10,

	BlendColor = 11,

	OneMinusBlendColor = 12,

	BlendAlpha = 13,

	OneMinusBlendAlpha = 14,

	Source1Color = 15,

	OneMinusSource1Color = 16,

	Source1Alpha = 17,

	OneMinusSource1Alpha = 18
}

/**
 * @since 8.0
 */
export const enum MTLBlendOperation {

	Add = 0,

	Subtract = 1,

	ReverseSubtract = 2,

	Min = 3,

	Max = 4
}

/**
 * @since 8.0
 */
export interface MTLBlitCommandEncoder extends MTLCommandEncoder {

	copyFromBufferSourceOffsetSourceBytesPerRowSourceBytesPerImageSourceSizeToTextureDestinationSliceDestinationLevelDestinationOrigin(sourceBuffer: MTLBuffer, sourceOffset: number, sourceBytesPerRow: number, sourceBytesPerImage: number, sourceSize: MTLSize, destinationTexture: MTLTexture, destinationSlice: number, destinationLevel: number, destinationOrigin: MTLOrigin): void;

	/**
	 * @since 9.0
	 */
	copyFromBufferSourceOffsetSourceBytesPerRowSourceBytesPerImageSourceSizeToTextureDestinationSliceDestinationLevelDestinationOriginOptions(sourceBuffer: MTLBuffer, sourceOffset: number, sourceBytesPerRow: number, sourceBytesPerImage: number, sourceSize: MTLSize, destinationTexture: MTLTexture, destinationSlice: number, destinationLevel: number, destinationOrigin: MTLOrigin, options: MTLBlitOption): void;

	copyFromBufferSourceOffsetToBufferDestinationOffsetSize(sourceBuffer: MTLBuffer, sourceOffset: number, destinationBuffer: MTLBuffer, destinationOffset: number, size: number): void;

	copyFromTextureSourceSliceSourceLevelSourceOriginSourceSizeToBufferDestinationOffsetDestinationBytesPerRowDestinationBytesPerImage(sourceTexture: MTLTexture, sourceSlice: number, sourceLevel: number, sourceOrigin: MTLOrigin, sourceSize: MTLSize, destinationBuffer: MTLBuffer, destinationOffset: number, destinationBytesPerRow: number, destinationBytesPerImage: number): void;

	/**
	 * @since 9.0
	 */
	copyFromTextureSourceSliceSourceLevelSourceOriginSourceSizeToBufferDestinationOffsetDestinationBytesPerRowDestinationBytesPerImageOptions(sourceTexture: MTLTexture, sourceSlice: number, sourceLevel: number, sourceOrigin: MTLOrigin, sourceSize: MTLSize, destinationBuffer: MTLBuffer, destinationOffset: number, destinationBytesPerRow: number, destinationBytesPerImage: number, options: MTLBlitOption): void;

	copyFromTextureSourceSliceSourceLevelSourceOriginSourceSizeToTextureDestinationSliceDestinationLevelDestinationOrigin(sourceTexture: MTLTexture, sourceSlice: number, sourceLevel: number, sourceOrigin: MTLOrigin, sourceSize: MTLSize, destinationTexture: MTLTexture, destinationSlice: number, destinationLevel: number, destinationOrigin: MTLOrigin): void;

	/**
	 * @since 13.0
	 */
	copyFromTextureSourceSliceSourceLevelToTextureDestinationSliceDestinationLevelSliceCountLevelCount(sourceTexture: MTLTexture, sourceSlice: number, sourceLevel: number, destinationTexture: MTLTexture, destinationSlice: number, destinationLevel: number, sliceCount: number, levelCount: number): void;

	/**
	 * @since 13.0
	 */
	copyFromTextureToTexture(sourceTexture: MTLTexture, destinationTexture: MTLTexture): void;

	/**
	 * @since 12.0
	 */
	copyIndirectCommandBufferSourceRangeDestinationDestinationIndex(source: MTLIndirectCommandBuffer, sourceRange: NSRange, destination: MTLIndirectCommandBuffer, destinationIndex: number): void;

	fillBufferRangeValue(buffer: MTLBuffer, range: NSRange, value: number): void;

	generateMipmapsForTexture(texture: MTLTexture): void;

	/**
	 * @since 13.0
	 * @deprecated 26.4
	 */
	getTextureAccessCountersRegionMipLevelSliceResetCountersCountersBufferCountersBufferOffset(texture: MTLTexture, region: MTLRegion, mipLevel: number, slice: number, resetCounters: boolean, countersBuffer: MTLBuffer, countersBufferOffset: number): void;

	/**
	 * @since 12.0
	 */
	optimizeContentsForCPUAccess(texture: MTLTexture): void;

	/**
	 * @since 12.0
	 */
	optimizeContentsForCPUAccessSliceLevel(texture: MTLTexture, slice: number, level: number): void;

	/**
	 * @since 12.0
	 */
	optimizeContentsForGPUAccess(texture: MTLTexture): void;

	/**
	 * @since 12.0
	 */
	optimizeContentsForGPUAccessSliceLevel(texture: MTLTexture, slice: number, level: number): void;

	/**
	 * @since 12.0
	 */
	optimizeIndirectCommandBufferWithRange(indirectCommandBuffer: MTLIndirectCommandBuffer, range: NSRange): void;

	/**
	 * @since 12.0
	 */
	resetCommandsInBufferWithRange(buffer: MTLIndirectCommandBuffer, range: NSRange): void;

	/**
	 * @since 13.0
	 * @deprecated 26.4
	 */
	resetTextureAccessCountersRegionMipLevelSlice(texture: MTLTexture, region: MTLRegion, mipLevel: number, slice: number): void;

	/**
	 * @since 14.0
	 */
	resolveCountersInRangeDestinationBufferDestinationOffset(sampleBuffer: MTLCounterSampleBuffer, range: NSRange, destinationBuffer: MTLBuffer, destinationOffset: number): void;

	/**
	 * @since 14.0
	 */
	sampleCountersInBufferAtSampleIndexWithBarrier(sampleBuffer: MTLCounterSampleBuffer, sampleIndex: number, barrier: boolean): void;

	/**
	 * @since 10.0
	 */
	updateFence(fence: MTLFence): void;

	/**
	 * @since 10.0
	 */
	waitForFence(fence: MTLFence): void;
}
export var MTLBlitCommandEncoder: {

	prototype: MTLBlitCommandEncoder;
};

/**
 * @since 9.0
 */
export const enum MTLBlitOption {

	None = 0,

	DepthFromDepthStencil = 1,

	StencilFromDepthStencil = 2,

	RowLinearPVRTC = 4
}

/**
 * @since 14.0
 */
export class MTLBlitPassDescriptor extends NSObject implements NSCopying {

	static blitPassDescriptor(): MTLBlitPassDescriptor;

	readonly sampleBufferAttachments: MTLBlitPassSampleBufferAttachmentDescriptorArray;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLBlitPassDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace MTLBlitPassDescriptor {
	/** The initializer token objects MTLBlitPassDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export class MTLBlitPassSampleBufferAttachmentDescriptor extends NSObject implements NSCopying {

	endOfEncoderSampleIndex: number;

	sampleBuffer: MTLCounterSampleBuffer | null;

	startOfEncoderSampleIndex: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLBlitPassSampleBufferAttachmentDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace MTLBlitPassSampleBufferAttachmentDescriptor {
	/** The initializer token objects MTLBlitPassSampleBufferAttachmentDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export class MTLBlitPassSampleBufferAttachmentDescriptorArray extends NSObject {
	[index: number]: MTLBlitPassSampleBufferAttachmentDescriptor;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLBlitPassSampleBufferAttachmentDescriptorArray.Initializers>);

	objectAtIndexedSubscript(attachmentIndex: number): MTLBlitPassSampleBufferAttachmentDescriptor;

	setObjectAtIndexedSubscript(attachment: MTLBlitPassSampleBufferAttachmentDescriptor | null, attachmentIndex: number): void;
}

export namespace MTLBlitPassSampleBufferAttachmentDescriptorArray {
	/** The initializer token objects MTLBlitPassSampleBufferAttachmentDescriptorArray answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export interface MTLBuffer extends MTLResource {

	/**
	 * @since 16.0
	 */
	gpuAddress: number;

	length: number;

	/**
	 * @since 10.0
	 */
	addDebugMarkerRange(marker: string, range: NSRange): void;

	contents(): interop.Pointer | interop.Reference<any> | null;

	/**
	 * @since 8.0
	 */
	newTextureWithDescriptorOffsetBytesPerRow(descriptor: MTLTextureDescriptor, offset: number, bytesPerRow: number): MTLTexture | null;

	/**
	 * @since 10.0
	 */
	removeAllDebugMarkers(): void;
}
export var MTLBuffer: {

	prototype: MTLBuffer;
};

/**
 * @since 16.0
 */
export interface MTLBufferBinding extends MTLBinding {

	bufferAlignment: number;

	bufferDataSize: number;

	bufferDataType: MTLDataType;

	bufferPointerType: MTLPointerType | null;

	bufferStructType: MTLStructType | null;
}
export var MTLBufferBinding: {

	prototype: MTLBufferBinding;
};

/**
 * @since 10.0
 */
export class MTLBufferLayoutDescriptor extends NSObject implements NSCopying {

	stepFunction: MTLStepFunction;

	stepRate: number;

	stride: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLBufferLayoutDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace MTLBufferLayoutDescriptor {
	/** The initializer token objects MTLBufferLayoutDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 */
export class MTLBufferLayoutDescriptorArray extends NSObject {
	[index: number]: MTLBufferLayoutDescriptor;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLBufferLayoutDescriptorArray.Initializers>);

	objectAtIndexedSubscript(index: number): MTLBufferLayoutDescriptor;

	setObjectAtIndexedSubscript(bufferDesc: MTLBufferLayoutDescriptor | null, index: number): void;
}

export namespace MTLBufferLayoutDescriptorArray {
	/** The initializer token objects MTLBufferLayoutDescriptorArray answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 17.0
 */
export var MTLBufferLayoutStrideDynamic: number;

/**
 * @since 8.0
 */
export const enum MTLCPUCacheMode {

	DefaultCache = 0,

	WriteCombined = 1
}

/**
 * @since 13.0
 */
export class MTLCaptureDescriptor extends NSObject implements NSCopying {

	captureObject: any | null;

	destination: MTLCaptureDestination;

	outputURL: NSURL | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLCaptureDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace MTLCaptureDescriptor {
	/** The initializer token objects MTLCaptureDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 13.0
 */
export const enum MTLCaptureDestination {

	DeveloperTools = 1,

	GPUTraceDocument = 2
}

/**
 * @since 13.0
 */
export const enum MTLCaptureError {

	NotSupported = 1,

	AlreadyCapturing = 2,

	InvalidDescriptor = 3
}

/**
 * @since 13.0
 */
export var MTLCaptureErrorDomain: string;

/**
 * @since 11.0
 */
export class MTLCaptureManager extends NSObject {

	static sharedCaptureManager(): MTLCaptureManager;

	defaultCaptureScope: MTLCaptureScope | null;

	readonly isCapturing: boolean;

	newCaptureScopeWithCommandQueue(commandQueue: MTLCommandQueue): MTLCaptureScope;

	newCaptureScopeWithDevice(device: MTLDevice): MTLCaptureScope;

	/**
	 * @since 11.0
	 * @deprecated 13.0
	 */
	startCaptureWithCommandQueue(commandQueue: MTLCommandQueue): void;

	/**
	 * @since 13.0
	 */
	startCaptureWithDescriptorError(descriptor: MTLCaptureDescriptor, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 11.0
	 * @deprecated 13.0
	 */
	startCaptureWithDevice(device: MTLDevice): void;

	/**
	 * @since 11.0
	 * @deprecated 13.0
	 */
	startCaptureWithScope(captureScope: MTLCaptureScope): void;

	stopCapture(): void;

	/**
	 * @since 13.0
	 */
	supportsDestination(destination: MTLCaptureDestination): boolean;
}

export namespace MTLCaptureManager {
	/** The initializer token objects MTLCaptureManager answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 11.0
 */
export interface MTLCaptureScope extends NSObjectProtocol {

	commandQueue: MTLCommandQueue | null;

	device: MTLDevice;

	label: string | null;

	beginScope(): void;

	endScope(): void;
}
export var MTLCaptureScope: {

	prototype: MTLCaptureScope;
};

export interface MTLClearColor {
	red: number;
	green: number;
	blue: number;
	alpha: number;
}
export var MTLClearColor: interop.StructType<MTLClearColor>;

export function MTLClearColorMake(red: number, green: number, blue: number, alpha: number): MTLClearColor;

/**
 * @since 8.0
 */
export const enum MTLColorWriteMask {

	None = 0,

	Red = 8,

	Green = 4,

	Blue = 2,

	Alpha = 1,

	All = 15
}

/**
 * @since 8.0
 */
export interface MTLCommandBuffer extends NSObjectProtocol {

	/**
	 * @since 10.3
	 */
	GPUEndTime: number;

	/**
	 * @since 10.3
	 */
	GPUStartTime: number;

	commandQueue: MTLCommandQueue;

	device: MTLDevice;

	error: NSError | null;

	/**
	 * @since 14.0
	 */
	errorOptions: MTLCommandBufferErrorOption;

	/**
	 * @since 10.3
	 */
	kernelEndTime: number;

	/**
	 * @since 10.3
	 */
	kernelStartTime: number;

	label: string | null;

	/**
	 * @since 14.0
	 */
	logs: MTLLogContainer;

	retainedReferences: boolean;

	status: MTLCommandBufferStatus;

	/**
	 * @since 14.0
	 */
	accelerationStructureCommandEncoder(): MTLAccelerationStructureCommandEncoder | null;

	/**
	 * @since 16.0
	 */
	accelerationStructureCommandEncoderWithDescriptor(descriptor: MTLAccelerationStructurePassDescriptor): MTLAccelerationStructureCommandEncoder;

	addCompletedHandler(block: (p1: MTLCommandBuffer) => void): void;

	addScheduledHandler(block: (p1: MTLCommandBuffer) => void): void;

	blitCommandEncoder(): MTLBlitCommandEncoder | null;

	/**
	 * @since 14.0
	 */
	blitCommandEncoderWithDescriptor(blitPassDescriptor: MTLBlitPassDescriptor): MTLBlitCommandEncoder | null;

	commit(): void;

	computeCommandEncoder(): MTLComputeCommandEncoder | null;

	/**
	 * @since 14.0
	 */
	computeCommandEncoderWithDescriptor(computePassDescriptor: MTLComputePassDescriptor): MTLComputeCommandEncoder | null;

	/**
	 * @since 12.0
	 */
	computeCommandEncoderWithDispatchType(dispatchType: MTLDispatchType): MTLComputeCommandEncoder | null;

	/**
	 * @since 12.0
	 */
	encodeSignalEventValue(event: MTLEvent, value: number): void;

	/**
	 * @since 12.0
	 */
	encodeWaitForEventValue(event: MTLEvent, value: number): void;

	enqueue(): void;

	parallelRenderCommandEncoderWithDescriptor(renderPassDescriptor: MTLRenderPassDescriptor): MTLParallelRenderCommandEncoder | null;

	/**
	 * @since 11.0
	 */
	popDebugGroup(): void;

	presentDrawable(drawable: MTLDrawable): void;

	presentDrawableAtTime(drawable: MTLDrawable, presentationTime: number): void;

	/**
	 * @since 11.0
	 */
	pushDebugGroup(string: string): void;

	renderCommandEncoderWithDescriptor(renderPassDescriptor: MTLRenderPassDescriptor): MTLRenderCommandEncoder | null;

	/**
	 * @since 13.0
	 */
	resourceStateCommandEncoder(): MTLResourceStateCommandEncoder | null;

	/**
	 * @since 14.0
	 */
	resourceStateCommandEncoderWithDescriptor(resourceStatePassDescriptor: MTLResourceStatePassDescriptor): MTLResourceStateCommandEncoder | null;

	/**
	 * @since 18.0
	 */
	useResidencySet(residencySet: MTLResidencySet): void;

	/**
	 * @since 18.0
	 */
	useResidencySetsCount(residencySets: interop.Reference<MTLResidencySet>, count: number): void;

	waitUntilCompleted(): void;

	waitUntilScheduled(): void;
}
export var MTLCommandBuffer: {

	prototype: MTLCommandBuffer;
};

/**
 * @since 14.0
 */
export class MTLCommandBufferDescriptor extends NSObject implements NSCopying {

	errorOptions: MTLCommandBufferErrorOption;

	/**
	 * @since 18.0
	 */
	logState: MTLLogState | null;

	retainedReferences: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLCommandBufferDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace MTLCommandBufferDescriptor {
	/** The initializer token objects MTLCommandBufferDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export interface MTLCommandBufferEncoderInfo extends NSObjectProtocol {

	debugSignposts: NSArray<string>;

	errorState: MTLCommandEncoderErrorState;

	label: string;
}
export var MTLCommandBufferEncoderInfo: {

	prototype: MTLCommandBufferEncoderInfo;
};

/**
 * @since 14.0
 */
export var MTLCommandBufferEncoderInfoErrorKey: string;

/**
 * @since 8.0
 */
export const enum MTLCommandBufferError {

	None = 0,

	Internal = 1,

	Timeout = 2,

	PageFault = 3,

	Blacklisted = 4,

	AccessRevoked = 4,

	NotPermitted = 7,

	OutOfMemory = 8,

	InvalidResource = 9,

	Memoryless = 10,

	DeviceRemoved = 11,

	StackOverflow = 12
}

/**
 * @since 8.0
 */
export var MTLCommandBufferErrorDomain: string;

/**
 * @since 14.0
 */
export const enum MTLCommandBufferErrorOption {

	None = 0,

	EncoderExecutionStatus = 1
}

/**
 * @since 8.0
 */
export const enum MTLCommandBufferStatus {

	NotEnqueued = 0,

	Enqueued = 1,

	Committed = 2,

	Scheduled = 3,

	Completed = 4,

	Error = 5
}

/**
 * @since 8.0
 */
export interface MTLCommandEncoder extends NSObjectProtocol {

	device: MTLDevice;

	label: string | null;

	/**
	 * @since 26.0
	 */
	barrierAfterQueueStagesBeforeStages(afterQueueStages: MTLStages, beforeStages: MTLStages): void;

	endEncoding(): void;

	insertDebugSignpost(string: string): void;

	popDebugGroup(): void;

	pushDebugGroup(string: string): void;
}
export var MTLCommandEncoder: {

	prototype: MTLCommandEncoder;
};

/**
 * @since 14.0
 */
export const enum MTLCommandEncoderErrorState {

	Unknown = 0,

	Completed = 1,

	Affected = 2,

	Pending = 3,

	Faulted = 4
}

/**
 * @since 8.0
 */
export interface MTLCommandQueue extends NSObjectProtocol {

	device: MTLDevice;

	label: string | null;

	/**
	 * @since 18.0
	 */
	addResidencySet(residencySet: MTLResidencySet): void;

	/**
	 * @since 18.0
	 */
	addResidencySetsCount(residencySets: interop.Reference<MTLResidencySet>, count: number): void;

	commandBuffer(): MTLCommandBuffer | null;

	/**
	 * @since 14.0
	 */
	commandBufferWithDescriptor(descriptor: MTLCommandBufferDescriptor): MTLCommandBuffer | null;

	commandBufferWithUnretainedReferences(): MTLCommandBuffer | null;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	insertDebugCaptureBoundary(): void;

	/**
	 * @since 18.0
	 */
	removeResidencySet(residencySet: MTLResidencySet): void;

	/**
	 * @since 18.0
	 */
	removeResidencySetsCount(residencySets: interop.Reference<MTLResidencySet>, count: number): void;
}
export var MTLCommandQueue: {

	prototype: MTLCommandQueue;
};

/**
 * @since 18.0
 */
export class MTLCommandQueueDescriptor extends NSObject implements NSCopying {

	logState: MTLLogState | null;

	maxCommandBufferCount: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLCommandQueueDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace MTLCommandQueueDescriptor {
	/** The initializer token objects MTLCommandQueueDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export var MTLCommonCounterClipperInvocations: string;

/**
 * @since 14.0
 */
export var MTLCommonCounterClipperPrimitivesOut: string;

/**
 * @since 14.0
 */
export var MTLCommonCounterComputeKernelInvocations: string;

/**
 * @since 14.0
 */
export var MTLCommonCounterFragmentCycles: string;

/**
 * @since 14.0
 */
export var MTLCommonCounterFragmentInvocations: string;

/**
 * @since 14.0
 */
export var MTLCommonCounterFragmentsPassed: string;

/**
 * @since 14.0
 */
export var MTLCommonCounterPostTessellationVertexCycles: string;

/**
 * @since 14.0
 */
export var MTLCommonCounterPostTessellationVertexInvocations: string;

/**
 * @since 14.0
 */
export var MTLCommonCounterRenderTargetWriteCycles: string;

/**
 * @since 14.0
 */
export var MTLCommonCounterSetStageUtilization: string;

/**
 * @since 14.0
 */
export var MTLCommonCounterSetStatistic: string;

/**
 * @since 14.0
 */
export var MTLCommonCounterSetTimestamp: string;

/**
 * @since 14.0
 */
export var MTLCommonCounterTessellationCycles: string;

/**
 * @since 14.0
 */
export var MTLCommonCounterTessellationInputPatches: string;

/**
 * @since 14.0
 */
export var MTLCommonCounterTimestamp: string;

/**
 * @since 14.0
 */
export var MTLCommonCounterTotalCycles: string;

/**
 * @since 14.0
 */
export var MTLCommonCounterVertexCycles: string;

/**
 * @since 14.0
 */
export var MTLCommonCounterVertexInvocations: string;

/**
 * @since 8.0
 */
export const enum MTLCompareFunction {

	Never = 0,

	Less = 1,

	Equal = 2,

	LessEqual = 3,

	Greater = 4,

	NotEqual = 5,

	GreaterEqual = 6,

	Always = 7
}

/**
 * @since 8.0
 */
export class MTLCompileOptions extends NSObject implements NSCopying {

	/**
	 * @since 16.4
	 */
	allowReferencingUndefinedSymbols: boolean;

	/**
	 * @since 16.4
	 */
	compileSymbolVisibility: MTLCompileSymbolVisibility;

	/**
	 * @since 18.0
	 */
	enableLogging: boolean;

	/**
	 * @since 8.0
	 * @deprecated 18.0
	 */
	fastMathEnabled: boolean;

	/**
	 * @since 27.0
	 */
	floatingPointConversionRoundingMode: MTLFloatingPointConversionRoundingMode;

	/**
	 * @since 14.0
	 */
	installName: string | null;

	/**
	 * @since 9.0
	 */
	languageVersion: MTLLanguageVersion;

	/**
	 * @since 14.0
	 */
	libraries: NSArray<MTLDynamicLibrary> | null;

	/**
	 * @since 14.0
	 */
	libraryType: MTLLibraryType;

	/**
	 * @since 18.0
	 */
	mathFloatingPointFunctions: MTLMathFloatingPointFunctions;

	/**
	 * @since 18.0
	 */
	mathMode: MTLMathMode;

	/**
	 * @since 16.4
	 */
	maxTotalThreadsPerThreadgroup: number;

	/**
	 * @since 16.0
	 */
	optimizationLevel: MTLLibraryOptimizationLevel;

	preprocessorMacros: NSDictionary<string, NSObject> | null;

	/**
	 * @since 14.0
	 */
	preserveInvariance: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLCompileOptions.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace MTLCompileOptions {
	/** The initializer token objects MTLCompileOptions answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 16.4
 */
export const enum MTLCompileSymbolVisibility {

	Default = 0,

	Hidden = 1
}

/**
 * @since 8.0
 */
export interface MTLComputeCommandEncoder extends MTLCommandEncoder {

	/**
	 * @since 12.0
	 */
	dispatchType: MTLDispatchType;

	dispatchThreadgroupsThreadsPerThreadgroup(threadgroupsPerGrid: MTLSize, threadsPerThreadgroup: MTLSize): void;

	/**
	 * @since 9.0
	 */
	dispatchThreadgroupsWithIndirectBufferIndirectBufferOffsetThreadsPerThreadgroup(indirectBuffer: MTLBuffer, indirectBufferOffset: number, threadsPerThreadgroup: MTLSize): void;

	/**
	 * @since 11.0
	 */
	dispatchThreadsThreadsPerThreadgroup(threadsPerGrid: MTLSize, threadsPerThreadgroup: MTLSize): void;

	/**
	 * @since 13.0
	 */
	executeCommandsInBufferIndirectBufferIndirectBufferOffset(indirectCommandbuffer: MTLIndirectCommandBuffer, indirectRangeBuffer: MTLBuffer, indirectBufferOffset: number): void;

	/**
	 * @since 13.0
	 */
	executeCommandsInBufferWithRange(indirectCommandBuffer: MTLIndirectCommandBuffer, executionRange: NSRange): void;

	/**
	 * @since 12.0
	 */
	memoryBarrierWithResourcesCount(resources: interop.Reference<MTLResource>, count: number): void;

	/**
	 * @since 12.0
	 */
	memoryBarrierWithScope(scope: MTLBarrierScope): void;

	/**
	 * @since 14.0
	 */
	sampleCountersInBufferAtSampleIndexWithBarrier(sampleBuffer: MTLCounterSampleBuffer, sampleIndex: number, barrier: boolean): void;

	/**
	 * @since 14.0
	 */
	setAccelerationStructureAtBufferIndex(accelerationStructure: MTLAccelerationStructure | null, bufferIndex: number): void;

	setBufferOffsetAtIndex(buffer: MTLBuffer | null, offset: number, index: number): void;

	/**
	 * @since 8.3
	 */
	setBufferOffsetAtIndex(offset: number, index: number): void;

	/**
	 * @since 17.0
	 */
	setBufferOffsetAttributeStrideAtIndex(buffer: MTLBuffer, offset: number, stride: number, index: number): void;

	/**
	 * @since 17.0
	 */
	setBufferOffsetAttributeStrideAtIndex(offset: number, stride: number, index: number): void;

	/**
	 * @since 17.0
	 */
	setBuffersOffsetsAttributeStridesWithRange(buffers: interop.Reference<MTLBuffer | null>, offsets: interop.Reference<number>, strides: interop.Reference<number>, range: NSRange): void;

	setBuffersOffsetsWithRange(buffers: interop.Reference<MTLBuffer | null>, offsets: interop.Reference<number>, range: NSRange): void;

	/**
	 * @since 8.3
	 */
	setBytesLengthAtIndex(bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, length: number, index: number): void;

	/**
	 * @since 17.0
	 */
	setBytesLengthAttributeStrideAtIndex(bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, length: number, stride: number, index: number): void;

	setComputePipelineState(state: MTLComputePipelineState): void;

	/**
	 * @since 11.0
	 */
	setImageblockWidthHeight(width: number, height: number): void;

	/**
	 * @since 14.0
	 */
	setIntersectionFunctionTableAtBufferIndex(intersectionFunctionTable: MTLIntersectionFunctionTable | null, bufferIndex: number): void;

	/**
	 * @since 14.0
	 */
	setIntersectionFunctionTablesWithBufferRange(intersectionFunctionTables: interop.Reference<MTLIntersectionFunctionTable | null>, range: NSRange): void;

	setSamplerStateAtIndex(sampler: MTLSamplerState | null, index: number): void;

	setSamplerStateLodMinClampLodMaxClampAtIndex(sampler: MTLSamplerState | null, lodMinClamp: number, lodMaxClamp: number, index: number): void;

	setSamplerStatesLodMinClampsLodMaxClampsWithRange(samplers: interop.Reference<MTLSamplerState | null>, lodMinClamps: interop.Reference<number>, lodMaxClamps: interop.Reference<number>, range: NSRange): void;

	setSamplerStatesWithRange(samplers: interop.Reference<MTLSamplerState | null>, range: NSRange): void;

	/**
	 * @since 10.0
	 */
	setStageInRegion(region: MTLRegion): void;

	/**
	 * @since 12.0
	 */
	setStageInRegionWithIndirectBufferIndirectBufferOffset(indirectBuffer: MTLBuffer, indirectBufferOffset: number): void;

	setTextureAtIndex(texture: MTLTexture | null, index: number): void;

	setTexturesWithRange(textures: interop.Reference<MTLTexture | null>, range: NSRange): void;

	setThreadgroupMemoryLengthAtIndex(length: number, index: number): void;

	/**
	 * @since 14.0
	 */
	setVisibleFunctionTableAtBufferIndex(visibleFunctionTable: MTLVisibleFunctionTable | null, bufferIndex: number): void;

	/**
	 * @since 14.0
	 */
	setVisibleFunctionTablesWithBufferRange(visibleFunctionTables: interop.Reference<MTLVisibleFunctionTable | null>, range: NSRange): void;

	/**
	 * @since 10.0
	 */
	updateFence(fence: MTLFence): void;

	/**
	 * @since 11.0
	 */
	useHeap(heap: MTLHeap): void;

	/**
	 * @since 11.0
	 */
	useHeapsCount(heaps: interop.Reference<MTLHeap>, count: number): void;

	/**
	 * @since 11.0
	 */
	useResourceUsage(resource: MTLResource, usage: MTLResourceUsage): void;

	/**
	 * @since 11.0
	 */
	useResourcesCountUsage(resources: interop.Reference<MTLResource>, count: number, usage: MTLResourceUsage): void;

	/**
	 * @since 10.0
	 */
	waitForFence(fence: MTLFence): void;
}
export var MTLComputeCommandEncoder: {

	prototype: MTLComputeCommandEncoder;
};

/**
 * @since 14.0
 */
export class MTLComputePassDescriptor extends NSObject implements NSCopying {

	static computePassDescriptor(): MTLComputePassDescriptor;

	dispatchType: MTLDispatchType;

	readonly sampleBufferAttachments: MTLComputePassSampleBufferAttachmentDescriptorArray;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLComputePassDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace MTLComputePassDescriptor {
	/** The initializer token objects MTLComputePassDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export class MTLComputePassSampleBufferAttachmentDescriptor extends NSObject implements NSCopying {

	endOfEncoderSampleIndex: number;

	sampleBuffer: MTLCounterSampleBuffer | null;

	startOfEncoderSampleIndex: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLComputePassSampleBufferAttachmentDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace MTLComputePassSampleBufferAttachmentDescriptor {
	/** The initializer token objects MTLComputePassSampleBufferAttachmentDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export class MTLComputePassSampleBufferAttachmentDescriptorArray extends NSObject {
	[index: number]: MTLComputePassSampleBufferAttachmentDescriptor;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLComputePassSampleBufferAttachmentDescriptorArray.Initializers>);

	objectAtIndexedSubscript(attachmentIndex: number): MTLComputePassSampleBufferAttachmentDescriptor;

	setObjectAtIndexedSubscript(attachment: MTLComputePassSampleBufferAttachmentDescriptor | null, attachmentIndex: number): void;
}

export namespace MTLComputePassSampleBufferAttachmentDescriptorArray {
	/** The initializer token objects MTLComputePassSampleBufferAttachmentDescriptorArray answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class MTLComputePipelineDescriptor extends NSObject implements NSCopying {

	/**
	 * @since 14.0
	 */
	binaryArchives: NSArray<MTLBinaryArchive> | null;

	/**
	 * @since 11.0
	 */
	readonly buffers: MTLPipelineBufferDescriptorArray;

	computeFunction: MTLFunction | null;

	/**
	 * @since 27.0
	 */
	contentionRelief: MTLContentionRelief;

	/**
	 * @since 27.0
	 */
	forwardProgressUsage: MTLForwardProgressUsage;

	/**
	 * @since 14.0
	 * @deprecated 15.0
	 */
	insertLibraries: NSArray<MTLDynamicLibrary> | null;

	label: string | null;

	/**
	 * @since 14.0
	 */
	linkedFunctions: MTLLinkedFunctions | null;

	/**
	 * @since 14.0
	 */
	maxCallStackDepth: number;

	/**
	 * @since 12.0
	 */
	maxTotalThreadsPerThreadgroup: number;

	/**
	 * @since 27.0
	 */
	optimizeForPersistentKernel: boolean;

	/**
	 * @since 15.0
	 */
	preloadedLibraries: NSArray<MTLDynamicLibrary>;

	/**
	 * @since 18.0
	 */
	shaderValidation: MTLShaderValidation;

	/**
	 * @since 10.0
	 */
	stageInputDescriptor: MTLStageInputOutputDescriptor | null;

	/**
	 * @since 14.0
	 */
	supportAddingBinaryFunctions: boolean;

	/**
	 * @since 13.0
	 */
	supportIndirectCommandBuffers: boolean;

	threadGroupSizeIsMultipleOfThreadExecutionWidth: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLComputePipelineDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	reset(): void;
}

export namespace MTLComputePipelineDescriptor {
	/** The initializer token objects MTLComputePipelineDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export class MTLComputePipelineReflection extends NSObject {

	/**
	 * @since 8.0
	 * @deprecated 16.0
	 */
	readonly arguments: NSArray<MTLArgument>;

	/**
	 * @since 16.0
	 */
	readonly bindings: NSArray<MTLBinding>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLComputePipelineReflection.Initializers>);
}

export namespace MTLComputePipelineReflection {
	/** The initializer token objects MTLComputePipelineReflection answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export interface MTLComputePipelineState extends MTLAllocation, NSObjectProtocol {

	device: MTLDevice;

	/**
	 * @since 27.0
	 */
	forwardProgressUsage: MTLForwardProgressUsage;

	/**
	 * @since 11.0
	 */
	label: string | null;

	maxTotalThreadsPerThreadgroup: number;

	/**
	 * @since 26.0
	 */
	reflection: MTLComputePipelineReflection | null;

	/**
	 * @since 18.0
	 */
	shaderValidation: MTLShaderValidation;

	/**
	 * @since 11.0
	 */
	staticThreadgroupMemoryLength: number;

	/**
	 * @since 13.0
	 */
	supportIndirectCommandBuffers: boolean;

	threadExecutionWidth: number;

	/**
	 * @since 14.0
	 */
	functionHandleWithFunction(_function: MTLFunction): MTLFunctionHandle | null;

	/**
	 * @since 26.0
	 */
	functionHandleWithName(name: string): MTLFunctionHandle | null;

	/**
	 * @since 11.0
	 */
	imageblockMemoryLengthForDimensions(imageblockDimensions: MTLSize): number;

	/**
	 * @since 14.0
	 */
	newComputePipelineStateWithAdditionalBinaryFunctionsError(functions: NSArray<MTLFunction> | MTLFunction[], error?: interop.Reference<NSError>): MTLComputePipelineState | null;

	/**
	 * @since 14.0
	 */
	newIntersectionFunctionTableWithDescriptor(descriptor: MTLIntersectionFunctionTableDescriptor): MTLIntersectionFunctionTable | null;

	/**
	 * @since 14.0
	 */
	newVisibleFunctionTableWithDescriptor(descriptor: MTLVisibleFunctionTableDescriptor): MTLVisibleFunctionTable | null;

	/**
	 * @since 27.0
	 */
	recommendedPersistentThreadgroupsPerGridForThreadsPerThreadgroup(threadsPerThreadgroup: MTLSize): number;
}
export var MTLComputePipelineState: {

	prototype: MTLComputePipelineState;
};

/**
 * @since 27.0
 */
export const enum MTLContentionRelief {

	Automatic = 0,

	None = 1
}

/**
 * @since 18.0
 */
export function MTLCopyAllDevices(): NSArray<MTLDevice>;

/**
 * @since 14.0
 */
export interface MTLCounter extends NSObjectProtocol {

	/**
	 * @since 14.0
	 */
	name: string;
}
export var MTLCounter: {

	prototype: MTLCounter;
};

/**
 * @since 14.0
 */
export var MTLCounterErrorDomain: string;

export interface MTLCounterResultStageUtilization {
	totalCycles: number;
	vertexCycles: number;
	tessellationCycles: number;
	postTessellationVertexCycles: number;
	fragmentCycles: number;
	renderTargetCycles: number;
}
export var MTLCounterResultStageUtilization: interop.StructType<MTLCounterResultStageUtilization>;

export interface MTLCounterResultStatistic {
	tessellationInputPatches: number;
	vertexInvocations: number;
	postTessellationVertexInvocations: number;
	clipperInvocations: number;
	clipperPrimitivesOut: number;
	fragmentInvocations: number;
	fragmentsPassed: number;
	computeKernelInvocations: number;
}
export var MTLCounterResultStatistic: interop.StructType<MTLCounterResultStatistic>;

export interface MTLCounterResultTimestamp {
	timestamp: number;
}
export var MTLCounterResultTimestamp: interop.StructType<MTLCounterResultTimestamp>;

/**
 * @since 14.0
 */
export interface MTLCounterSampleBuffer extends NSObjectProtocol {

	/**
	 * @since 14.0
	 */
	device: MTLDevice;

	/**
	 * @since 14.0
	 */
	label: string;

	/**
	 * @since 14.0
	 */
	sampleCount: number;

	/**
	 * @since 14.0
	 */
	resolveCounterRange(range: NSRange): NSData | null;
}
export var MTLCounterSampleBuffer: {

	prototype: MTLCounterSampleBuffer;
};

/**
 * @since 14.0
 */
export class MTLCounterSampleBufferDescriptor extends NSObject implements NSCopying {

	/**
	 * @since 14.0
	 */
	counterSet: MTLCounterSet | null;

	/**
	 * @since 14.0
	 */
	label: string;

	/**
	 * @since 14.0
	 */
	sampleCount: number;

	/**
	 * @since 14.0
	 */
	storageMode: MTLStorageMode;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLCounterSampleBufferDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace MTLCounterSampleBufferDescriptor {
	/** The initializer token objects MTLCounterSampleBufferDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export const enum MTLCounterSampleBufferError {

	OutOfMemory = 0,

	Invalid = 1,

	Internal = 2
}

/**
 * @since 14.0
 */
export const enum MTLCounterSamplingPoint {

	AtStageBoundary = 0,

	AtDrawBoundary = 1,

	AtDispatchBoundary = 2,

	AtTileDispatchBoundary = 3,

	AtBlitBoundary = 4
}

/**
 * @since 14.0
 */
export interface MTLCounterSet extends NSObjectProtocol {

	/**
	 * @since 14.0
	 */
	counters: NSArray<MTLCounter>;

	/**
	 * @since 14.0
	 */
	name: string;
}
export var MTLCounterSet: {

	prototype: MTLCounterSet;
};

/**
 * @since 8.0
 */
export function MTLCreateSystemDefaultDevice(): MTLDevice | null;

/**
 * @since 8.0
 */
export const enum MTLCullMode {

	None = 0,

	Front = 1,

	Back = 2
}

/**
 * @since 17.0
 */
export const enum MTLCurveBasis {

	BSpline = 0,

	CatmullRom = 1,

	Linear = 2,

	Bezier = 3
}

/**
 * @since 17.0
 */
export const enum MTLCurveEndCaps {

	None = 0,

	Disk = 1,

	Sphere = 2
}

/**
 * @since 17.0
 */
export const enum MTLCurveType {

	Round = 0,

	Flat = 1
}

/**
 * @since 8.0
 */
export const enum MTLDataType {

	None = 0,

	Struct = 1,

	Array = 2,

	Float = 3,

	Float2 = 4,

	Float3 = 5,

	Float4 = 6,

	Float2x2 = 7,

	Float2x3 = 8,

	Float2x4 = 9,

	Float3x2 = 10,

	Float3x3 = 11,

	Float3x4 = 12,

	Float4x2 = 13,

	Float4x3 = 14,

	Float4x4 = 15,

	Half = 16,

	Half2 = 17,

	Half3 = 18,

	Half4 = 19,

	Half2x2 = 20,

	Half2x3 = 21,

	Half2x4 = 22,

	Half3x2 = 23,

	Half3x3 = 24,

	Half3x4 = 25,

	Half4x2 = 26,

	Half4x3 = 27,

	Half4x4 = 28,

	Int = 29,

	Int2 = 30,

	Int3 = 31,

	Int4 = 32,

	UInt = 33,

	UInt2 = 34,

	UInt3 = 35,

	UInt4 = 36,

	Short = 37,

	Short2 = 38,

	Short3 = 39,

	Short4 = 40,

	UShort = 41,

	UShort2 = 42,

	UShort3 = 43,

	UShort4 = 44,

	Char = 45,

	Char2 = 46,

	Char3 = 47,

	Char4 = 48,

	UChar = 49,

	UChar2 = 50,

	UChar3 = 51,

	UChar4 = 52,

	Bool = 53,

	Bool2 = 54,

	Bool3 = 55,

	Bool4 = 56,

	Texture = 58,

	Sampler = 59,

	Pointer = 60,

	R8Unorm = 62,

	R8Snorm = 63,

	R16Unorm = 64,

	R16Snorm = 65,

	RG8Unorm = 66,

	RG8Snorm = 67,

	RG16Unorm = 68,

	RG16Snorm = 69,

	RGBA8Unorm = 70,

	RGBA8Unorm_sRGB = 71,

	RGBA8Snorm = 72,

	RGBA16Unorm = 73,

	RGBA16Snorm = 74,

	RGB10A2Unorm = 75,

	RG11B10Float = 76,

	RGB9E5Float = 77,

	RenderPipeline = 78,

	ComputePipeline = 79,

	IndirectCommandBuffer = 80,

	Long = 81,

	Long2 = 82,

	Long3 = 83,

	Long4 = 84,

	ULong = 85,

	ULong2 = 86,

	ULong3 = 87,

	ULong4 = 88,

	VisibleFunctionTable = 115,

	IntersectionFunctionTable = 116,

	PrimitiveAccelerationStructure = 117,

	InstanceAccelerationStructure = 118,

	BFloat = 121,

	BFloat2 = 122,

	BFloat3 = 123,

	BFloat4 = 124
}

/**
 * @since 9.0
 */
export const enum MTLDepthClipMode {

	Clip = 0,

	Clamp = 1
}

/**
 * @since 8.0
 */
export class MTLDepthStencilDescriptor extends NSObject implements NSCopying {

	backFaceStencil: MTLStencilDescriptor;

	depthCompareFunction: MTLCompareFunction;

	depthWriteEnabled: boolean;

	frontFaceStencil: MTLStencilDescriptor;

	label: string | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLDepthStencilDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace MTLDepthStencilDescriptor {
	/** The initializer token objects MTLDepthStencilDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export interface MTLDepthStencilState extends NSObjectProtocol {

	device: MTLDevice;

	label: string | null;
}
export var MTLDepthStencilState: {

	prototype: MTLDepthStencilState;
};

/**
 * @since 8.0
 */
export interface MTLDevice extends NSObjectProtocol {

	/**
	 * @since 17.0
	 */
	architecture: MTLArchitecture;

	/**
	 * @since 11.0
	 */
	argumentBuffersSupport: MTLArgumentBuffersTier;

	/**
	 * @since 14.0
	 * @deprecated 16.0
	 */
	barycentricCoordsSupported: boolean;

	/**
	 * @since 14.0
	 */
	counterSets: NSArray<MTLCounterSet> | null;

	/**
	 * @since 11.0
	 */
	currentAllocatedSize: number;

	/**
	 * @since 13.0
	 */
	hasUnifiedMemory: boolean;

	/**
	 * @since 12.0
	 */
	maxArgumentBufferSamplerCount: number;

	/**
	 * @since 12.0
	 */
	maxBufferLength: number;

	/**
	 * @since 11.0
	 */
	maxThreadgroupMemoryLength: number;

	/**
	 * @since 9.0
	 */
	maxThreadsPerThreadgroup: MTLSize;

	/**
	 * @since 26.0
	 */
	maximumConcurrentCompilationTaskCount: number;

	name: string;

	/**
	 * @since 11.0
	 */
	programmableSamplePositionsSupported: boolean;

	/**
	 * @since 11.0
	 */
	rasterOrderGroupsSupported: boolean;

	/**
	 * @since 11.0
	 */
	readWriteTextureSupport: MTLReadWriteTextureTier;

	/**
	 * @since 16.0
	 */
	recommendedMaxWorkingSetSize: number;

	/**
	 * @since 11.0
	 */
	registryID: number;

	/**
	 * @since 13.0
	 */
	sparseTileSizeInBytes: number;

	/**
	 * @since 14.0
	 */
	supports32BitFloatFiltering: boolean;

	/**
	 * @since 14.0
	 */
	supports32BitMSAA: boolean;

	/**
	 * @since 16.4
	 */
	supportsBCTextureCompression: boolean;

	/**
	 * @since 14.0
	 */
	supportsDynamicLibraries: boolean;

	/**
	 * @since 14.0
	 */
	supportsFunctionPointers: boolean;

	/**
	 * @since 15.0
	 */
	supportsFunctionPointersFromRender: boolean;

	/**
	 * @since 14.0
	 */
	supportsPrimitiveMotionBlur: boolean;

	/**
	 * @since 14.0
	 */
	supportsPullModelInterpolation: boolean;

	/**
	 * @since 14.0
	 */
	supportsQueryTextureLOD: boolean;

	/**
	 * @since 14.0
	 */
	supportsRaytracing: boolean;

	/**
	 * @since 15.0
	 */
	supportsRaytracingFromRender: boolean;

	/**
	 * @since 15.0
	 */
	supportsRenderDynamicLibraries: boolean;

	/**
	 * @since 14.0
	 */
	supportsShaderBarycentricCoordinates: boolean;

	/**
	 * @since 14.0
	 */
	accelerationStructureSizesWithDescriptor(descriptor: MTLAccelerationStructureDescriptor): MTLAccelerationStructureSizes;

	/**
	 * @since 13.0
	 */
	convertSparsePixelRegionsToTileRegionsWithTileSizeAlignmentModeNumRegions?(pixelRegions: interop.Reference<MTLRegion>, tileRegions: interop.Reference<MTLRegion>, tileSize: MTLSize, mode: MTLSparseTextureRegionAlignmentMode, numRegions: number): void;

	/**
	 * @since 13.0
	 */
	convertSparseTileRegionsToPixelRegionsWithTileSizeNumRegions?(tileRegions: interop.Reference<MTLRegion>, pixelRegions: interop.Reference<MTLRegion>, tileSize: MTLSize, numRegions: number): void;

	/**
	 * @since 26.0
	 */
	functionHandleWithFunction(_function: MTLFunction): MTLFunctionHandle | null;

	/**
	 * @since 11.0
	 */
	getDefaultSamplePositionsCount(positions: interop.Pointer | interop.Reference<MTLSamplePosition> | ArrayBufferLike | ArrayBufferView, count: number): void;

	/**
	 * @since 16.0
	 */
	heapAccelerationStructureSizeAndAlignWithDescriptor(descriptor: MTLAccelerationStructureDescriptor): MTLSizeAndAlign;

	/**
	 * @since 16.0
	 */
	heapAccelerationStructureSizeAndAlignWithSize(size: number): MTLSizeAndAlign;

	/**
	 * @since 10.0
	 */
	heapBufferSizeAndAlignWithLengthOptions(length: number, options: MTLResourceOptions): MTLSizeAndAlign;

	/**
	 * @since 10.0
	 */
	heapTextureSizeAndAlignWithDescriptor(desc: MTLTextureDescriptor): MTLSizeAndAlign;

	/**
	 * @since 11.0
	 */
	minimumLinearTextureAlignmentForPixelFormat(format: MTLPixelFormat): number;

	/**
	 * @since 12.0
	 */
	minimumTextureBufferAlignmentForPixelFormat(format: MTLPixelFormat): number;

	/**
	 * @since 14.0
	 */
	newAccelerationStructureWithDescriptor(descriptor: MTLAccelerationStructureDescriptor): MTLAccelerationStructure | null;

	/**
	 * @since 14.0
	 */
	newAccelerationStructureWithSize(size: number): MTLAccelerationStructure | null;

	/**
	 * @since 11.0
	 */
	newArgumentEncoderWithArguments(_arguments: NSArray<MTLArgumentDescriptor> | MTLArgumentDescriptor[]): MTLArgumentEncoder | null;

	/**
	 * @since 16.0
	 */
	newArgumentEncoderWithBufferBinding(bufferBinding: MTLBufferBinding): MTLArgumentEncoder;

	/**
	 * @since 14.0
	 */
	newBinaryArchiveWithDescriptorError(descriptor: MTLBinaryArchiveDescriptor, error?: interop.Reference<NSError>): MTLBinaryArchive | null;

	newBufferWithBytesLengthOptions(pointer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, length: number, options: MTLResourceOptions): MTLBuffer | null;

	newBufferWithBytesNoCopyLengthOptionsDeallocator(pointer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, length: number, options: MTLResourceOptions, deallocator: (p1: interop.Pointer | interop.Reference<any> | null, p2: number) => void | null): MTLBuffer | null;

	newBufferWithLengthOptions(length: number, options: MTLResourceOptions): MTLBuffer | null;

	newCommandQueue(): MTLCommandQueue | null;

	/**
	 * @since 18.0
	 */
	newCommandQueueWithDescriptor(descriptor: MTLCommandQueueDescriptor): MTLCommandQueue | null;

	newCommandQueueWithMaxCommandBufferCount(maxCommandBufferCount: number): MTLCommandQueue | null;

	/**
	 * @since 9.0
	 */
	newComputePipelineStateWithDescriptorOptionsCompletionHandler(descriptor: MTLComputePipelineDescriptor, options: MTLPipelineOption, completionHandler: (p1: MTLComputePipelineState | null, p2: MTLComputePipelineReflection, p3: NSError | null) => void): void;

	/**
	 * @since 9.0
	 */
	newComputePipelineStateWithDescriptorOptionsReflectionError(descriptor: MTLComputePipelineDescriptor, options: MTLPipelineOption, reflection: interop.Pointer | interop.Reference<MTLComputePipelineReflection | null> | ArrayBufferLike | ArrayBufferView | null, error?: interop.Reference<NSError>): MTLComputePipelineState | null;

	newComputePipelineStateWithFunctionCompletionHandler(computeFunction: MTLFunction, completionHandler: (p1: MTLComputePipelineState | null, p2: NSError | null) => void): void;

	newComputePipelineStateWithFunctionError(computeFunction: MTLFunction, error?: interop.Reference<NSError>): MTLComputePipelineState | null;

	newComputePipelineStateWithFunctionOptionsCompletionHandler(computeFunction: MTLFunction, options: MTLPipelineOption, completionHandler: (p1: MTLComputePipelineState | null, p2: MTLComputePipelineReflection, p3: NSError | null) => void): void;

	newComputePipelineStateWithFunctionOptionsReflectionError(computeFunction: MTLFunction, options: MTLPipelineOption, reflection: interop.Pointer | interop.Reference<MTLComputePipelineReflection | null> | ArrayBufferLike | ArrayBufferView | null, error?: interop.Reference<NSError>): MTLComputePipelineState | null;

	/**
	 * @since 14.0
	 */
	newCounterSampleBufferWithDescriptorError(descriptor: MTLCounterSampleBufferDescriptor, error?: interop.Reference<NSError>): MTLCounterSampleBuffer | null;

	newDefaultLibrary(): MTLLibrary | null;

	/**
	 * @since 10.0
	 */
	newDefaultLibraryWithBundleError(bundle: NSBundle, error?: interop.Reference<NSError>): MTLLibrary | null;

	newDepthStencilStateWithDescriptor(descriptor: MTLDepthStencilDescriptor): MTLDepthStencilState | null;

	/**
	 * @since 14.0
	 */
	newDynamicLibraryError(library: MTLLibrary, error?: interop.Reference<NSError>): MTLDynamicLibrary | null;

	/**
	 * @since 14.0
	 */
	newDynamicLibraryWithURLError(url: NSURL, error?: interop.Reference<NSError>): MTLDynamicLibrary | null;

	/**
	 * @since 12.0
	 */
	newEvent(): MTLEvent | null;

	/**
	 * @since 10.0
	 */
	newFence(): MTLFence | null;

	/**
	 * @since 10.0
	 */
	newHeapWithDescriptor(descriptor: MTLHeapDescriptor): MTLHeap | null;

	/**
	 * @since 12.0
	 */
	newIndirectCommandBufferWithDescriptorMaxCommandCountOptions(descriptor: MTLIndirectCommandBufferDescriptor, maxCount: number, options: MTLResourceOptions): MTLIndirectCommandBuffer | null;

	newLibraryWithDataError(data: NSObject & OS_dispatch_data, error?: interop.Reference<NSError>): MTLLibrary | null;

	/**
	 * @since 8.0
	 * @deprecated 16.0
	 */
	newLibraryWithFileError(filepath: string, error?: interop.Reference<NSError>): MTLLibrary | null;

	newLibraryWithSourceOptionsCompletionHandler(source: string, options: MTLCompileOptions | null, completionHandler: (p1: MTLLibrary | null, p2: NSError | null) => void): void;

	newLibraryWithSourceOptionsError(source: string, options: MTLCompileOptions | null, error?: interop.Reference<NSError>): MTLLibrary | null;

	/**
	 * @since 15.0
	 */
	newLibraryWithStitchedDescriptorCompletionHandler(descriptor: MTLStitchedLibraryDescriptor, completionHandler: (p1: MTLLibrary | null, p2: NSError | null) => void): void;

	/**
	 * @since 15.0
	 */
	newLibraryWithStitchedDescriptorError(descriptor: MTLStitchedLibraryDescriptor, error?: interop.Reference<NSError>): MTLLibrary | null;

	/**
	 * @since 11.0
	 */
	newLibraryWithURLError(url: NSURL, error?: interop.Reference<NSError>): MTLLibrary | null;

	/**
	 * @since 18.0
	 */
	newLogStateWithDescriptorError(descriptor: MTLLogStateDescriptor, error?: interop.Reference<NSError>): MTLLogState | null;

	/**
	 * @since 13.0
	 */
	newRasterizationRateMapWithDescriptor(descriptor: MTLRasterizationRateMapDescriptor): MTLRasterizationRateMap | null;

	newRenderPipelineStateWithDescriptorCompletionHandler(descriptor: MTLRenderPipelineDescriptor, completionHandler: (p1: MTLRenderPipelineState | null, p2: NSError | null) => void): void;

	newRenderPipelineStateWithDescriptorError(descriptor: MTLRenderPipelineDescriptor, error?: interop.Reference<NSError>): MTLRenderPipelineState | null;

	newRenderPipelineStateWithDescriptorOptionsCompletionHandler(descriptor: MTLRenderPipelineDescriptor, options: MTLPipelineOption, completionHandler: (p1: MTLRenderPipelineState | null, p2: MTLRenderPipelineReflection, p3: NSError | null) => void): void;

	newRenderPipelineStateWithDescriptorOptionsReflectionError(descriptor: MTLRenderPipelineDescriptor, options: MTLPipelineOption, reflection: interop.Pointer | interop.Reference<MTLRenderPipelineReflection | null> | ArrayBufferLike | ArrayBufferView | null, error?: interop.Reference<NSError>): MTLRenderPipelineState | null;

	/**
	 * @since 16.0
	 */
	newRenderPipelineStateWithMeshDescriptorOptionsCompletionHandler(descriptor: MTLMeshRenderPipelineDescriptor, options: MTLPipelineOption, completionHandler: (p1: MTLRenderPipelineState | null, p2: MTLRenderPipelineReflection, p3: NSError | null) => void): void;

	/**
	 * @since 16.0
	 */
	newRenderPipelineStateWithMeshDescriptorOptionsReflectionError(descriptor: MTLMeshRenderPipelineDescriptor, options: MTLPipelineOption, reflection: interop.Pointer | interop.Reference<MTLRenderPipelineReflection | null> | ArrayBufferLike | ArrayBufferView | null, error?: interop.Reference<NSError>): MTLRenderPipelineState | null;

	/**
	 * @since 11.0
	 */
	newRenderPipelineStateWithTileDescriptorOptionsCompletionHandler(descriptor: MTLTileRenderPipelineDescriptor, options: MTLPipelineOption, completionHandler: (p1: MTLRenderPipelineState | null, p2: MTLRenderPipelineReflection, p3: NSError | null) => void): void;

	/**
	 * @since 11.0
	 */
	newRenderPipelineStateWithTileDescriptorOptionsReflectionError(descriptor: MTLTileRenderPipelineDescriptor, options: MTLPipelineOption, reflection: interop.Pointer | interop.Reference<MTLRenderPipelineReflection | null> | ArrayBufferLike | ArrayBufferView | null, error?: interop.Reference<NSError>): MTLRenderPipelineState | null;

	/**
	 * @since 18.0
	 */
	newResidencySetWithDescriptorError(desc: MTLResidencySetDescriptor, error?: interop.Reference<NSError>): MTLResidencySet | null;

	newSamplerStateWithDescriptor(descriptor: MTLSamplerDescriptor): MTLSamplerState | null;

	/**
	 * @since 12.0
	 */
	newSharedEvent(): MTLSharedEvent | null;

	/**
	 * @since 12.0
	 */
	newSharedEventWithHandle(sharedEventHandle: MTLSharedEventHandle): MTLSharedEvent | null;

	newTextureWithDescriptor(descriptor: MTLTextureDescriptor): MTLTexture | null;

	/**
	 * @since 11.0
	 */
	newTextureWithDescriptorIosurfacePlane(descriptor: MTLTextureDescriptor, iosurface: IOSurface, plane: number): MTLTexture | null;

	/**
	 * @since 14.0
	 */
	sampleTimestampsGpuTimestamp(cpuTimestamp: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, gpuTimestamp: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): void;

	/**
	 * @since 16.0
	 */
	sparseTileSizeInBytesForSparsePageSize(sparsePageSize: MTLSparsePageSize): number;

	/**
	 * @since 13.0
	 */
	sparseTileSizeWithTextureTypePixelFormatSampleCount(textureType: MTLTextureType, pixelFormat: MTLPixelFormat, sampleCount: number): MTLSize;

	/**
	 * @since 16.0
	 */
	sparseTileSizeWithTextureTypePixelFormatSampleCountSparsePageSize(textureType: MTLTextureType, pixelFormat: MTLPixelFormat, sampleCount: number, sparsePageSize: MTLSparsePageSize): MTLSize;

	/**
	 * @since 14.0
	 */
	supportsCounterSampling(samplingPoint: MTLCounterSamplingPoint): boolean;

	/**
	 * @since 13.0
	 */
	supportsFamily(gpuFamily: MTLGPUFamily): boolean;

	/**
	 * @since 8.0
	 * @deprecated 16.0
	 */
	supportsFeatureSet(featureSet: MTLFeatureSet): boolean;

	/**
	 * @since 13.0
	 */
	supportsRasterizationRateMapWithLayerCount(layerCount: number): boolean;

	/**
	 * @since 9.0
	 */
	supportsTextureSampleCount(sampleCount: number): boolean;

	/**
	 * @since 13.0
	 */
	supportsVertexAmplificationCount(count: number): boolean;
}
export var MTLDevice: {

	prototype: MTLDevice;
};

/**
 * @since 26.4
 */
export const enum MTLDeviceError {

	None = 0,

	NotSupported = 1
}

/**
 * @since 26.4
 */
export var MTLDeviceErrorDomain: string;

export interface MTLDispatchThreadgroupsIndirectArguments {
	threadgroupsPerGrid: interop.Reference<number>;
}
export var MTLDispatchThreadgroupsIndirectArguments: interop.StructType<MTLDispatchThreadgroupsIndirectArguments>;

export interface MTLDispatchThreadsIndirectArguments {
	threadsPerGrid: interop.Reference<number>;
	threadsPerThreadgroup: interop.Reference<number>;
}
export var MTLDispatchThreadsIndirectArguments: interop.StructType<MTLDispatchThreadsIndirectArguments>;

/**
 * @since 12.0
 */
export const enum MTLDispatchType {

	Serial = 0,

	Concurrent = 1
}

export interface MTLDrawIndexedPrimitivesIndirectArguments {
	indexCount: number;
	instanceCount: number;
	indexStart: number;
	baseVertex: number;
	baseInstance: number;
}
export var MTLDrawIndexedPrimitivesIndirectArguments: interop.StructType<MTLDrawIndexedPrimitivesIndirectArguments>;

export interface MTLDrawPatchIndirectArguments {
	patchCount: number;
	instanceCount: number;
	patchStart: number;
	baseInstance: number;
}
export var MTLDrawPatchIndirectArguments: interop.StructType<MTLDrawPatchIndirectArguments>;

export interface MTLDrawPrimitivesIndirectArguments {
	vertexCount: number;
	instanceCount: number;
	vertexStart: number;
	baseInstance: number;
}
export var MTLDrawPrimitivesIndirectArguments: interop.StructType<MTLDrawPrimitivesIndirectArguments>;

/**
 * @since 8.0
 */
export interface MTLDrawable extends NSObjectProtocol {

	present(): void;

	presentAtTime(presentationTime: number): void;
}
export var MTLDrawable: {

	prototype: MTLDrawable;
};

/**
 * @since 14.0
 */
export interface MTLDynamicLibrary extends NSObjectProtocol {

	device: MTLDevice;

	installName: string;

	label: string | null;

	serializeToURLError(url: NSURL, error?: interop.Reference<NSError>): boolean;
}
export var MTLDynamicLibrary: {

	prototype: MTLDynamicLibrary;
};

/**
 * @since 14.0
 */
export var MTLDynamicLibraryDomain: string;

/**
 * @since 14.0
 */
export const enum MTLDynamicLibraryError {

	None = 0,

	InvalidFile = 1,

	CompilationFailure = 2,

	UnresolvedInstallName = 3,

	DependencyLoadFailure = 4,

	Unsupported = 5
}

/**
 * @since 12.0
 */
export interface MTLEvent extends NSObjectProtocol {

	device: MTLDevice | null;

	label: string | null;
}
export var MTLEvent: {

	prototype: MTLEvent;
};

/**
 * @since 8.0
 * @deprecated 16.0
 */
export const enum MTLFeatureSet {

	iOS_GPUFamily1_v1 = 0,

	iOS_GPUFamily2_v1 = 1,

	iOS_GPUFamily1_v2 = 2,

	iOS_GPUFamily2_v2 = 3,

	iOS_GPUFamily3_v1 = 4,

	iOS_GPUFamily1_v3 = 5,

	iOS_GPUFamily2_v3 = 6,

	iOS_GPUFamily3_v2 = 7,

	iOS_GPUFamily1_v4 = 8,

	iOS_GPUFamily2_v4 = 9,

	iOS_GPUFamily3_v3 = 10,

	iOS_GPUFamily4_v1 = 11,

	iOS_GPUFamily1_v5 = 12,

	iOS_GPUFamily2_v5 = 13,

	iOS_GPUFamily3_v4 = 14,

	iOS_GPUFamily4_v2 = 15,

	iOS_GPUFamily5_v1 = 16,

	macOS_GPUFamily1_v1 = 10000,

	OSX_GPUFamily1_v1 = 10000,

	macOS_GPUFamily1_v2 = 10001,

	OSX_GPUFamily1_v2 = 10001,

	macOS_ReadWriteTextureTier2 = 10002,

	OSX_ReadWriteTextureTier2 = 10002,

	macOS_GPUFamily1_v3 = 10003,

	macOS_GPUFamily1_v4 = 10004,

	macOS_GPUFamily2_v1 = 10005,

	tvOS_GPUFamily1_v1 = 30000,

	TVOS_GPUFamily1_v1 = 30000,

	tvOS_GPUFamily1_v2 = 30001,

	tvOS_GPUFamily1_v3 = 30002,

	tvOS_GPUFamily2_v1 = 30003,

	tvOS_GPUFamily1_v4 = 30004,

	tvOS_GPUFamily2_v2 = 30005
}

/**
 * @since 10.0
 */
export interface MTLFence extends NSObjectProtocol {

	device: MTLDevice;

	label: string | null;
}
export var MTLFence: {

	prototype: MTLFence;
};

export const enum MTLFloatingPointConversionRoundingMode {

	ToNearestEven = 0,

	TowardZero = 1
}

/**
 * @since 27.0
 */
export const enum MTLForwardProgressUsage {

	Automatic = 0,

	Weak = 1,

	SIMDGroupParallel = 2
}

/**
 * @since 8.0
 */
export interface MTLFunction extends NSObjectProtocol {

	device: MTLDevice;

	/**
	 * @since 10.0
	 */
	functionConstantsDictionary: NSDictionary<string, MTLFunctionConstant>;

	functionType: MTLFunctionType;

	/**
	 * @since 10.0
	 */
	label: string | null;

	name: string;

	/**
	 * @since 14.0
	 */
	options: MTLFunctionOptions;

	/**
	 * @since 10.0
	 */
	patchControlPointCount: number;

	/**
	 * @since 10.0
	 */
	patchType: MTLPatchType;

	/**
	 * @since 10.0
	 */
	stageInputAttributes: NSArray<MTLAttribute> | null;

	vertexAttributes: NSArray<MTLVertexAttribute> | null;

	/**
	 * @since 11.0
	 */
	newArgumentEncoderWithBufferIndex(bufferIndex: number): MTLArgumentEncoder;

	/**
	 * @since 11.0
	 * @deprecated 16.0
	 */
	newArgumentEncoderWithBufferIndexReflection(bufferIndex: number, reflection: interop.Pointer | interop.Reference<MTLArgument | null> | ArrayBufferLike | ArrayBufferView | null): MTLArgumentEncoder;
}
export var MTLFunction: {

	prototype: MTLFunction;
};

/**
 * @since 10.0
 */
export class MTLFunctionConstant extends NSObject {

	readonly index: number;

	readonly name: string;

	readonly required: boolean;

	readonly type: MTLDataType;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLFunctionConstant.Initializers>);
}

export namespace MTLFunctionConstant {
	/** The initializer token objects MTLFunctionConstant answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 */
export class MTLFunctionConstantValues extends NSObject implements NSCopying {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLFunctionConstantValues.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	reset(): void;

	setConstantValueTypeAtIndex(value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, type: MTLDataType, index: number): void;

	setConstantValueTypeWithName(value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, type: MTLDataType, name: string): void;

	setConstantValuesTypeWithRange(values: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, type: MTLDataType, range: NSRange): void;
}

export namespace MTLFunctionConstantValues {
	/** The initializer token objects MTLFunctionConstantValues answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export class MTLFunctionDescriptor extends NSObject implements NSCopying {

	static functionDescriptor(): MTLFunctionDescriptor;

	/**
	 * @since 15.0
	 */
	binaryArchives: NSArray<MTLBinaryArchive> | null;

	constantValues: MTLFunctionConstantValues | null;

	name: string | null;

	options: MTLFunctionOptions;

	specializedName: string | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLFunctionDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace MTLFunctionDescriptor {
	/** The initializer token objects MTLFunctionDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export interface MTLFunctionHandle extends NSObjectProtocol {

	device: MTLDevice;

	functionType: MTLFunctionType;

	name: string;
}
export var MTLFunctionHandle: {

	prototype: MTLFunctionHandle;
};

/**
 * @since 14.0
 */
export interface MTLFunctionLog extends NSObjectProtocol {

	debugLocation: MTLFunctionLogDebugLocation | null;

	encoderLabel: string | null;

	function: MTLFunction | null;

	type: MTLFunctionLogType;
}
export var MTLFunctionLog: {

	prototype: MTLFunctionLog;
};

/**
 * @since 14.0
 */
export interface MTLFunctionLogDebugLocation extends NSObjectProtocol {

	URL: NSURL | null;

	column: number;

	functionName: string | null;

	line: number;
}
export var MTLFunctionLogDebugLocation: {

	prototype: MTLFunctionLogDebugLocation;
};

export const enum MTLFunctionLogType {

	Validation = 0
}

/**
 * @since 14.0
 */
export const enum MTLFunctionOptions {

	None = 0,

	CompileToBinary = 1,

	StoreFunctionInMetalPipelinesScript = 2,

	StoreFunctionInMetalScript = 2,

	FailOnBinaryArchiveMiss = 4,

	PipelineIndependent = 8
}

/**
 * @since 15.0
 */
export interface MTLFunctionStitchingAttribute extends NSObjectProtocol {
}
export var MTLFunctionStitchingAttribute: {

	prototype: MTLFunctionStitchingAttribute;
};

/**
 * @since 15.0
 */
export class MTLFunctionStitchingAttributeAlwaysInline extends NSObject implements MTLFunctionStitchingAttribute {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLFunctionStitchingAttributeAlwaysInline.Initializers>);
}

export namespace MTLFunctionStitchingAttributeAlwaysInline {
	/** The initializer token objects MTLFunctionStitchingAttributeAlwaysInline answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 15.0
 */
export class MTLFunctionStitchingFunctionNode extends NSObject implements MTLFunctionStitchingNode {

	arguments: NSArray<MTLFunctionStitchingNode>;

	controlDependencies: NSArray<MTLFunctionStitchingFunctionNode>;

	name: string;

	constructor(); // inherited from NSObject

	constructor(o: { name: string; arguments: NSArray<MTLFunctionStitchingNode> | MTLFunctionStitchingNode[]; controlDependencies: NSArray<MTLFunctionStitchingFunctionNode> | MTLFunctionStitchingFunctionNode[]; });

	constructor(args: interop.Args<{}, MTLFunctionStitchingFunctionNode.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithNameArgumentsControlDependencies(name: string, _arguments: NSArray<MTLFunctionStitchingNode> | MTLFunctionStitchingNode[], controlDependencies: NSArray<MTLFunctionStitchingFunctionNode> | MTLFunctionStitchingFunctionNode[]): this;
}

export namespace MTLFunctionStitchingFunctionNode {
	/** The initializer token objects MTLFunctionStitchingFunctionNode answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { name: string; arguments: NSArray<MTLFunctionStitchingNode> | MTLFunctionStitchingNode[]; controlDependencies: NSArray<MTLFunctionStitchingFunctionNode> | MTLFunctionStitchingFunctionNode[]; };
}

/**
 * @since 15.0
 */
export class MTLFunctionStitchingGraph extends NSObject implements NSCopying {

	attributes: NSArray<MTLFunctionStitchingAttribute>;

	functionName: string;

	nodes: NSArray<MTLFunctionStitchingFunctionNode>;

	outputNode: MTLFunctionStitchingFunctionNode | null;

	constructor(); // inherited from NSObject

	constructor(o: { functionName: string; nodes: NSArray<MTLFunctionStitchingFunctionNode> | MTLFunctionStitchingFunctionNode[]; outputNode: MTLFunctionStitchingFunctionNode | null; attributes: NSArray<MTLFunctionStitchingAttribute> | MTLFunctionStitchingAttribute[]; });

	constructor(args: interop.Args<{}, MTLFunctionStitchingGraph.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithFunctionNameNodesOutputNodeAttributes(functionName: string, nodes: NSArray<MTLFunctionStitchingFunctionNode> | MTLFunctionStitchingFunctionNode[], outputNode: MTLFunctionStitchingFunctionNode | null, attributes: NSArray<MTLFunctionStitchingAttribute> | MTLFunctionStitchingAttribute[]): this;
}

export namespace MTLFunctionStitchingGraph {
	/** The initializer token objects MTLFunctionStitchingGraph answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { functionName: string; nodes: NSArray<MTLFunctionStitchingFunctionNode> | MTLFunctionStitchingFunctionNode[]; outputNode: MTLFunctionStitchingFunctionNode | null; attributes: NSArray<MTLFunctionStitchingAttribute> | MTLFunctionStitchingAttribute[]; };
}

/**
 * @since 15.0
 */
export class MTLFunctionStitchingInputNode extends NSObject implements MTLFunctionStitchingNode {

	argumentIndex: number;

	constructor(); // inherited from NSObject

	constructor(o: { argumentIndex: number; });

	constructor(args: interop.Args<{}, MTLFunctionStitchingInputNode.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithArgumentIndex(argument: number): this;
}

export namespace MTLFunctionStitchingInputNode {
	/** The initializer token objects MTLFunctionStitchingInputNode answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { argumentIndex: number; };
}

/**
 * @since 15.0
 */
export interface MTLFunctionStitchingNode extends NSCopying, NSObjectProtocol {
}
export var MTLFunctionStitchingNode: {

	prototype: MTLFunctionStitchingNode;
};

/**
 * @since 8.0
 */
export const enum MTLFunctionType {

	Vertex = 1,

	Fragment = 2,

	Kernel = 3,

	Visible = 5,

	Intersection = 6,

	Mesh = 7,

	Object = 8
}

/**
 * @since 13.0
 */
export const enum MTLGPUFamily {

	Apple1 = 1001,

	Apple2 = 1002,

	Apple3 = 1003,

	Apple4 = 1004,

	Apple5 = 1005,

	Apple6 = 1006,

	Apple7 = 1007,

	Apple8 = 1008,

	Apple9 = 1009,

	Apple10 = 1010,

	Apple11 = 1011,

	Mac1 = 2001,

	Mac2 = 2002,

	Common1 = 3001,

	Common2 = 3002,

	Common3 = 3003,

	MacCatalyst1 = 4001,

	MacCatalyst2 = 4002,

	Metal3 = 5001
}

/**
 * @since 13.0
 */
export const enum MTLHazardTrackingMode {

	Default = 0,

	Untracked = 1,

	Tracked = 2
}

/**
 * @since 10.0
 */
export interface MTLHeap extends MTLAllocation {

	cpuCacheMode: MTLCPUCacheMode;

	/**
	 * @since 11.0
	 */
	currentAllocatedSize: number;

	device: MTLDevice;

	/**
	 * @since 13.0
	 */
	hazardTrackingMode: MTLHazardTrackingMode;

	label: string | null;

	/**
	 * @since 13.0
	 */
	resourceOptions: MTLResourceOptions;

	size: number;

	storageMode: MTLStorageMode;

	/**
	 * @since 13.0
	 */
	type: MTLHeapType;

	usedSize: number;

	maxAvailableSizeWithAlignment(alignment: number): number;

	/**
	 * @since 16.0
	 */
	newAccelerationStructureWithDescriptor(descriptor: MTLAccelerationStructureDescriptor): MTLAccelerationStructure | null;

	/**
	 * @since 16.0
	 */
	newAccelerationStructureWithDescriptorOffset(descriptor: MTLAccelerationStructureDescriptor, offset: number): MTLAccelerationStructure | null;

	/**
	 * @since 16.0
	 */
	newAccelerationStructureWithSize(size: number): MTLAccelerationStructure | null;

	/**
	 * @since 16.0
	 */
	newAccelerationStructureWithSizeOffset(size: number, offset: number): MTLAccelerationStructure | null;

	newBufferWithLengthOptions(length: number, options: MTLResourceOptions): MTLBuffer | null;

	/**
	 * @since 13.0
	 */
	newBufferWithLengthOptionsOffset(length: number, options: MTLResourceOptions, offset: number): MTLBuffer | null;

	newTextureWithDescriptor(descriptor: MTLTextureDescriptor): MTLTexture | null;

	/**
	 * @since 13.0
	 */
	newTextureWithDescriptorOffset(descriptor: MTLTextureDescriptor, offset: number): MTLTexture | null;

	setPurgeableState(state: MTLPurgeableState): MTLPurgeableState;
}
export var MTLHeap: {

	prototype: MTLHeap;
};

/**
 * @since 10.0
 */
export class MTLHeapDescriptor extends NSObject implements NSCopying {

	cpuCacheMode: MTLCPUCacheMode;

	/**
	 * @since 13.0
	 */
	hazardTrackingMode: MTLHazardTrackingMode;

	/**
	 * @since 13.0
	 */
	resourceOptions: MTLResourceOptions;

	size: number;

	/**
	 * @since 16.0
	 */
	sparsePageSize: MTLSparsePageSize;

	storageMode: MTLStorageMode;

	/**
	 * @since 13.0
	 */
	type: MTLHeapType;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLHeapDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace MTLHeapDescriptor {
	/** The initializer token objects MTLHeapDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 13.0
 */
export const enum MTLHeapType {

	Automatic = 0,

	Placement = 1,

	Sparse = 2
}

/**
 * @since 8.0
 */
export const enum MTLIndexType {

	UInt16 = 0,

	UInt32 = 1
}

/**
 * @since 12.0
 */
export interface MTLIndirectCommandBuffer extends MTLResource {

	size: number;

	/**
	 * @since 13.0
	 */
	indirectComputeCommandAtIndex(commandIndex: number): MTLIndirectComputeCommand;

	indirectRenderCommandAtIndex(commandIndex: number): MTLIndirectRenderCommand;

	resetWithRange(range: NSRange): void;
}
export var MTLIndirectCommandBuffer: {

	prototype: MTLIndirectCommandBuffer;
};

/**
 * @since 12.0
 */
export class MTLIndirectCommandBufferDescriptor extends NSObject implements NSCopying {

	commandTypes: MTLIndirectCommandType;

	inheritBuffers: boolean;

	/**
	 * @since 13.0
	 */
	inheritPipelineState: boolean;

	maxFragmentBufferBindCount: number;

	/**
	 * @since 13.0
	 */
	maxKernelBufferBindCount: number;

	/**
	 * @since 17.0
	 */
	maxKernelThreadgroupMemoryBindCount: number;

	/**
	 * @since 17.0
	 */
	maxMeshBufferBindCount: number;

	/**
	 * @since 17.0
	 */
	maxObjectBufferBindCount: number;

	/**
	 * @since 17.0
	 */
	maxObjectThreadgroupMemoryBindCount: number;

	maxVertexBufferBindCount: number;

	/**
	 * @since 17.0
	 */
	supportDynamicAttributeStride: boolean;

	/**
	 * @since 16.0
	 */
	supportRayTracing: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLIndirectCommandBufferDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace MTLIndirectCommandBufferDescriptor {
	/** The initializer token objects MTLIndirectCommandBufferDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export interface MTLIndirectCommandBufferExecutionRange {
	location: number;
	length: number;
}
export var MTLIndirectCommandBufferExecutionRange: interop.StructType<MTLIndirectCommandBufferExecutionRange>;

/**
 * @since 12.0
 */
export const enum MTLIndirectCommandType {

	Draw = 1,

	DrawIndexed = 2,

	DrawPatches = 4,

	DrawIndexedPatches = 8,

	ConcurrentDispatch = 32,

	ConcurrentDispatchThreads = 64,

	DrawMeshThreadgroups = 128,

	DrawMeshThreads = 256
}

/**
 * @since 13.0
 */
export interface MTLIndirectComputeCommand extends NSObjectProtocol {

	clearBarrier(): void;

	concurrentDispatchThreadgroupsThreadsPerThreadgroup(threadgroupsPerGrid: MTLSize, threadsPerThreadgroup: MTLSize): void;

	concurrentDispatchThreadsThreadsPerThreadgroup(threadsPerGrid: MTLSize, threadsPerThreadgroup: MTLSize): void;

	reset(): void;

	setBarrier(): void;

	/**
	 * @since 13.0
	 */
	setComputePipelineState(pipelineState: MTLComputePipelineState): void;

	/**
	 * @since 14.0
	 */
	setImageblockWidthHeight(width: number, height: number): void;

	setKernelBufferOffsetAtIndex(buffer: MTLBuffer, offset: number, index: number): void;

	/**
	 * @since 17.0
	 */
	setKernelBufferOffsetAttributeStrideAtIndex(buffer: MTLBuffer, offset: number, stride: number, index: number): void;

	setStageInRegion(region: MTLRegion): void;

	setThreadgroupMemoryLengthAtIndex(length: number, index: number): void;
}
export var MTLIndirectComputeCommand: {

	prototype: MTLIndirectComputeCommand;
};

/**
 * @since 17.0
 */
export class MTLIndirectInstanceAccelerationStructureDescriptor extends MTLAccelerationStructureDescriptor {

	static descriptor(): MTLIndirectInstanceAccelerationStructureDescriptor;

	instanceCountBuffer: MTLBuffer | null;

	instanceCountBufferOffset: number;

	instanceDescriptorBuffer: MTLBuffer | null;

	instanceDescriptorBufferOffset: number;

	instanceDescriptorStride: number;

	instanceDescriptorType: MTLAccelerationStructureInstanceDescriptorType;

	/**
	 * @since 18.0
	 */
	instanceTransformationMatrixLayout: MTLMatrixLayout;

	maxInstanceCount: number;

	maxMotionTransformCount: number;

	motionTransformBuffer: MTLBuffer | null;

	motionTransformBufferOffset: number;

	motionTransformCountBuffer: MTLBuffer | null;

	motionTransformCountBufferOffset: number;

	/**
	 * @since 18.0
	 */
	motionTransformStride: number;

	/**
	 * @since 18.0
	 */
	motionTransformType: MTLTransformType;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLIndirectInstanceAccelerationStructureDescriptor.Initializers>);
}

export namespace MTLIndirectInstanceAccelerationStructureDescriptor {
	/** The initializer token objects MTLIndirectInstanceAccelerationStructureDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 12.0
 */
export interface MTLIndirectRenderCommand extends NSObjectProtocol {

	/**
	 * @since 17.0
	 */
	clearBarrier(): void;

	drawIndexedPatchesPatchStartPatchCountPatchIndexBufferPatchIndexBufferOffsetControlPointIndexBufferControlPointIndexBufferOffsetInstanceCountBaseInstanceTessellationFactorBufferTessellationFactorBufferOffsetTessellationFactorBufferInstanceStride(numberOfPatchControlPoints: number, patchStart: number, patchCount: number, patchIndexBuffer: MTLBuffer | null, patchIndexBufferOffset: number, controlPointIndexBuffer: MTLBuffer, controlPointIndexBufferOffset: number, instanceCount: number, baseInstance: number, buffer: MTLBuffer, offset: number, instanceStride: number): void;

	drawIndexedPrimitivesIndexCountIndexTypeIndexBufferIndexBufferOffsetInstanceCountBaseVertexBaseInstance(primitiveType: MTLPrimitiveType, indexCount: number, indexType: MTLIndexType, indexBuffer: MTLBuffer, indexBufferOffset: number, instanceCount: number, baseVertex: number, baseInstance: number): void;

	/**
	 * @since 17.0
	 */
	drawMeshThreadgroupsThreadsPerObjectThreadgroupThreadsPerMeshThreadgroup(threadgroupsPerGrid: MTLSize, threadsPerObjectThreadgroup: MTLSize, threadsPerMeshThreadgroup: MTLSize): void;

	/**
	 * @since 17.0
	 */
	drawMeshThreadsThreadsPerObjectThreadgroupThreadsPerMeshThreadgroup(threadsPerGrid: MTLSize, threadsPerObjectThreadgroup: MTLSize, threadsPerMeshThreadgroup: MTLSize): void;

	drawPatchesPatchStartPatchCountPatchIndexBufferPatchIndexBufferOffsetInstanceCountBaseInstanceTessellationFactorBufferTessellationFactorBufferOffsetTessellationFactorBufferInstanceStride(numberOfPatchControlPoints: number, patchStart: number, patchCount: number, patchIndexBuffer: MTLBuffer | null, patchIndexBufferOffset: number, instanceCount: number, baseInstance: number, buffer: MTLBuffer, offset: number, instanceStride: number): void;

	drawPrimitivesVertexStartVertexCountInstanceCountBaseInstance(primitiveType: MTLPrimitiveType, vertexStart: number, vertexCount: number, instanceCount: number, baseInstance: number): void;

	reset(): void;

	/**
	 * @since 17.0
	 */
	setBarrier(): void;

	setFragmentBufferOffsetAtIndex(buffer: MTLBuffer, offset: number, index: number): void;

	/**
	 * @since 17.0
	 */
	setMeshBufferOffsetAtIndex(buffer: MTLBuffer, offset: number, index: number): void;

	/**
	 * @since 17.0
	 */
	setObjectBufferOffsetAtIndex(buffer: MTLBuffer, offset: number, index: number): void;

	/**
	 * @since 17.0
	 */
	setObjectThreadgroupMemoryLengthAtIndex(length: number, index: number): void;

	/**
	 * @since 13.0
	 */
	setRenderPipelineState(pipelineState: MTLRenderPipelineState): void;

	setVertexBufferOffsetAtIndex(buffer: MTLBuffer, offset: number, index: number): void;

	/**
	 * @since 17.0
	 */
	setVertexBufferOffsetAttributeStrideAtIndex(buffer: MTLBuffer, offset: number, stride: number, index: number): void;
}
export var MTLIndirectRenderCommand: {

	prototype: MTLIndirectRenderCommand;
};

/**
 * @since 14.0
 */
export class MTLInstanceAccelerationStructureDescriptor extends MTLAccelerationStructureDescriptor {

	static descriptor(): MTLInstanceAccelerationStructureDescriptor;

	instanceCount: number;

	instanceDescriptorBuffer: MTLBuffer | null;

	instanceDescriptorBufferOffset: number;

	instanceDescriptorStride: number;

	/**
	 * @since 15.0
	 */
	instanceDescriptorType: MTLAccelerationStructureInstanceDescriptorType;

	/**
	 * @since 18.0
	 */
	instanceTransformationMatrixLayout: MTLMatrixLayout;

	instancedAccelerationStructures: NSArray<MTLAccelerationStructure> | null;

	/**
	 * @since 15.0
	 */
	motionTransformBuffer: MTLBuffer | null;

	/**
	 * @since 15.0
	 */
	motionTransformBufferOffset: number;

	/**
	 * @since 15.0
	 */
	motionTransformCount: number;

	/**
	 * @since 18.0
	 */
	motionTransformStride: number;

	/**
	 * @since 18.0
	 */
	motionTransformType: MTLTransformType;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLInstanceAccelerationStructureDescriptor.Initializers>);
}

export namespace MTLInstanceAccelerationStructureDescriptor {
	/** The initializer token objects MTLInstanceAccelerationStructureDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export interface MTLIntersectionFunctionBufferArguments {
	intersectionFunctionBuffer: number;
	intersectionFunctionBufferSize: number;
	intersectionFunctionStride: number;
}
export var MTLIntersectionFunctionBufferArguments: interop.StructType<MTLIntersectionFunctionBufferArguments>;

/**
 * @since 14.0
 */
export class MTLIntersectionFunctionDescriptor extends MTLFunctionDescriptor implements NSCopying {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLIntersectionFunctionDescriptor.Initializers>);
}

export namespace MTLIntersectionFunctionDescriptor {
	/** The initializer token objects MTLIntersectionFunctionDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export const enum MTLIntersectionFunctionSignature {

	None = 0,

	Instancing = 1,

	TriangleData = 2,

	WorldSpaceData = 4,

	InstanceMotion = 8,

	PrimitiveMotion = 16,

	ExtendedLimits = 32,

	MaxLevels = 64,

	CurveData = 128,

	IntersectionFunctionBuffer = 256,

	UserData = 512
}

/**
 * @since 14.0
 */
export interface MTLIntersectionFunctionTable extends MTLResource {

	setBufferOffsetAtIndex(buffer: MTLBuffer | null, offset: number, index: number): void;

	setBuffersOffsetsWithRange(buffers: interop.Reference<MTLBuffer | null>, offsets: interop.Reference<number>, range: NSRange): void;

	setFunctionAtIndex(_function: MTLFunctionHandle | null, index: number): void;

	setFunctionsWithRange(functions: interop.Reference<MTLFunctionHandle | null>, range: NSRange): void;

	setOpaqueCurveIntersectionFunctionWithSignatureAtIndex(signature: MTLIntersectionFunctionSignature, index: number): void;

	setOpaqueCurveIntersectionFunctionWithSignatureWithRange(signature: MTLIntersectionFunctionSignature, range: NSRange): void;

	setOpaqueTriangleIntersectionFunctionWithSignatureAtIndex(signature: MTLIntersectionFunctionSignature, index: number): void;

	setOpaqueTriangleIntersectionFunctionWithSignatureWithRange(signature: MTLIntersectionFunctionSignature, range: NSRange): void;

	setVisibleFunctionTableAtBufferIndex(functionTable: MTLVisibleFunctionTable | null, bufferIndex: number): void;

	setVisibleFunctionTablesWithBufferRange(functionTables: interop.Reference<MTLVisibleFunctionTable | null>, bufferRange: NSRange): void;
}
export var MTLIntersectionFunctionTable: {

	prototype: MTLIntersectionFunctionTable;
};

/**
 * @since 14.0
 */
export class MTLIntersectionFunctionTableDescriptor extends NSObject implements NSCopying {

	static intersectionFunctionTableDescriptor(): MTLIntersectionFunctionTableDescriptor;

	functionCount: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLIntersectionFunctionTableDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace MTLIntersectionFunctionTableDescriptor {
	/** The initializer token objects MTLIntersectionFunctionTableDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export const enum MTLLanguageVersion {

	Version1_0 = 65536,

	Version1_1 = 65537,

	Version1_2 = 65538,

	Version2_0 = 131072,

	Version2_1 = 131073,

	Version2_2 = 131074,

	Version2_3 = 131075,

	Version2_4 = 131076,

	Version3_0 = 196608,

	Version3_1 = 196609,

	Version3_2 = 196610,

	Version4_0 = 262144,

	Version4_1 = 262145
}

/**
 * @since 8.0
 */
export interface MTLLibrary extends NSObjectProtocol {

	device: MTLDevice;

	functionNames: NSArray<string>;

	/**
	 * @since 14.0
	 */
	installName: string | null;

	label: string | null;

	/**
	 * @since 14.0
	 */
	type: MTLLibraryType;

	/**
	 * @since 14.0
	 */
	newFunctionWithDescriptorCompletionHandler(descriptor: MTLFunctionDescriptor, completionHandler: (p1: MTLFunction | null, p2: NSError | null) => void): void;

	/**
	 * @since 14.0
	 */
	newFunctionWithDescriptorError(descriptor: MTLFunctionDescriptor, error?: interop.Reference<NSError>): MTLFunction | null;

	newFunctionWithName(functionName: string): MTLFunction | null;

	/**
	 * @since 10.0
	 */
	newFunctionWithNameConstantValuesCompletionHandler(name: string, constantValues: MTLFunctionConstantValues, completionHandler: (p1: MTLFunction | null, p2: NSError | null) => void): void;

	/**
	 * @since 10.0
	 */
	newFunctionWithNameConstantValuesError(name: string, constantValues: MTLFunctionConstantValues, error?: interop.Reference<NSError>): MTLFunction | null;

	/**
	 * @since 14.0
	 */
	newIntersectionFunctionWithDescriptorCompletionHandler(descriptor: MTLIntersectionFunctionDescriptor, completionHandler: (p1: MTLFunction | null, p2: NSError | null) => void): void;

	/**
	 * @since 14.0
	 */
	newIntersectionFunctionWithDescriptorError(descriptor: MTLIntersectionFunctionDescriptor, error?: interop.Reference<NSError>): MTLFunction | null;
}
export var MTLLibrary: {

	prototype: MTLLibrary;
};

/**
 * @since 8.0
 */
export const enum MTLLibraryError {

	Unsupported = 1,

	Internal = 2,

	CompileFailure = 3,

	CompileWarning = 4,

	FunctionNotFound = 5,

	FileNotFound = 6
}

/**
 * @since 8.0
 */
export var MTLLibraryErrorDomain: string;

/**
 * @since 16.0
 */
export const enum MTLLibraryOptimizationLevel {

	Default = 0,

	Size = 1
}

/**
 * @since 14.0
 */
export const enum MTLLibraryType {

	Executable = 0,

	Dynamic = 1
}

/**
 * @since 14.0
 */
export class MTLLinkedFunctions extends NSObject implements NSCopying {

	static linkedFunctions(): MTLLinkedFunctions;

	/**
	 * @since 14.0
	 */
	binaryFunctions: NSArray<MTLFunction> | null;

	functions: NSArray<MTLFunction> | null;

	groups: NSDictionary<string, NSArray<MTLFunction>> | null;

	/**
	 * @since 15.0
	 */
	privateFunctions: NSArray<MTLFunction> | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLLinkedFunctions.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace MTLLinkedFunctions {
	/** The initializer token objects MTLLinkedFunctions answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export const enum MTLLoadAction {

	DontCare = 0,

	Load = 1,

	Clear = 2
}

/**
 * @since 14.0
 */
export interface MTLLogContainer extends NSFastEnumeration, NSObjectProtocol {
}
export var MTLLogContainer: {

	prototype: MTLLogContainer;
};

/**
 * @since 18.0
 */
export const enum MTLLogLevel {

	Undefined = 0,

	Debug = 1,

	Info = 2,

	Notice = 3,

	Error = 4,

	Fault = 5
}

/**
 * @since 18.0
 */
export interface MTLLogState extends NSObjectProtocol {

	addLogHandler(block: (p1: string | null, p2: string | null, p3: MTLLogLevel, p4: string) => void): void;
}
export var MTLLogState: {

	prototype: MTLLogState;
};

/**
 * @since 18.0
 */
export class MTLLogStateDescriptor extends NSObject implements NSCopying {

	bufferSize: number;

	level: MTLLogLevel;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLLogStateDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace MTLLogStateDescriptor {
	/** The initializer token objects MTLLogStateDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 18.0
 */
export const enum MTLLogStateError {

	InvalidSize = 1,

	Invalid = 2
}

/**
 * @since 18.0
 */
export var MTLLogStateErrorDomain: string;

export interface MTLMapIndirectArguments {
	regionOriginX: number;
	regionOriginY: number;
	regionOriginZ: number;
	regionSizeWidth: number;
	regionSizeHeight: number;
	regionSizeDepth: number;
	mipMapLevel: number;
	sliceId: number;
}
export var MTLMapIndirectArguments: interop.StructType<MTLMapIndirectArguments>;

export const enum MTLMathFloatingPointFunctions {

	Fast = 0,

	Precise = 1
}

export const enum MTLMathMode {

	Safe = 0,

	Relaxed = 1,

	Fast = 2
}

/**
 * @since 18.0
 */
export const enum MTLMatrixLayout {

	ColumnMajor = 0,

	RowMajor = 1
}

/**
 * @since 16.0
 */
export class MTLMeshRenderPipelineDescriptor extends NSObject implements NSCopying {

	alphaToCoverageEnabled: boolean;

	alphaToOneEnabled: boolean;

	/**
	 * @since 18.0
	 */
	binaryArchives: NSArray<MTLBinaryArchive> | null;

	readonly colorAttachments: MTLRenderPipelineColorAttachmentDescriptorArray;

	depthAttachmentPixelFormat: MTLPixelFormat;

	readonly fragmentBuffers: MTLPipelineBufferDescriptorArray;

	fragmentFunction: MTLFunction | null;

	/**
	 * @since 17.0
	 */
	fragmentLinkedFunctions: MTLLinkedFunctions;

	label: string | null;

	maxTotalThreadgroupsPerMeshGrid: number;

	maxTotalThreadsPerMeshThreadgroup: number;

	maxTotalThreadsPerObjectThreadgroup: number;

	maxVertexAmplificationCount: number;

	readonly meshBuffers: MTLPipelineBufferDescriptorArray;

	meshFunction: MTLFunction | null;

	/**
	 * @since 17.0
	 */
	meshLinkedFunctions: MTLLinkedFunctions;

	meshThreadgroupSizeIsMultipleOfThreadExecutionWidth: boolean;

	readonly objectBuffers: MTLPipelineBufferDescriptorArray;

	objectFunction: MTLFunction | null;

	/**
	 * @since 17.0
	 */
	objectLinkedFunctions: MTLLinkedFunctions;

	objectThreadgroupSizeIsMultipleOfThreadExecutionWidth: boolean;

	payloadMemoryLength: number;

	rasterSampleCount: number;

	rasterizationEnabled: boolean;

	/**
	 * @since 18.0
	 */
	shaderValidation: MTLShaderValidation;

	stencilAttachmentPixelFormat: MTLPixelFormat;

	/**
	 * @since 17.0
	 */
	supportIndirectCommandBuffers: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLMeshRenderPipelineDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	reset(): void;
}

export namespace MTLMeshRenderPipelineDescriptor {
	/** The initializer token objects MTLMeshRenderPipelineDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 15.0
 */
export const enum MTLMotionBorderMode {

	Clamp = 0,

	Vanish = 1
}

/**
 * @since 15.0
 */
export class MTLMotionKeyframeData extends NSObject {

	static data(): MTLMotionKeyframeData;

	buffer: MTLBuffer | null;

	offset: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLMotionKeyframeData.Initializers>);
}

export namespace MTLMotionKeyframeData {
	/** The initializer token objects MTLMotionKeyframeData answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export const enum MTLMultisampleDepthResolveFilter {

	Sample0 = 0,

	Min = 1,

	Max = 2
}

/**
 * @since 12.0
 */
export const enum MTLMultisampleStencilResolveFilter {

	Sample0 = 0,

	DepthResolvedSample = 1
}

/**
 * @since 11.0
 */
export const enum MTLMutability {

	Default = 0,

	Mutable = 1,

	Immutable = 2
}

/**
 * @since 16.0
 */
export interface MTLObjectPayloadBinding extends MTLBinding {

	objectPayloadAlignment: number;

	objectPayloadDataSize: number;
}
export var MTLObjectPayloadBinding: {

	prototype: MTLObjectPayloadBinding;
};

export interface MTLOrigin {
	x: number;
	y: number;
	z: number;
}
export var MTLOrigin: interop.StructType<MTLOrigin>;

export interface MTLPackedFloatQuaternion {
	x: number;
	y: number;
	z: number;
	w: number;
}
export var MTLPackedFloatQuaternion: interop.StructType<MTLPackedFloatQuaternion>;

/**
 * @since 8.0
 */
export interface MTLParallelRenderCommandEncoder extends MTLCommandEncoder {

	renderCommandEncoder(): MTLRenderCommandEncoder | null;

	/**
	 * @since 10.0
	 */
	setColorStoreActionAtIndex(storeAction: MTLStoreAction, colorAttachmentIndex: number): void;

	/**
	 * @since 11.0
	 * @deprecated 27.0
	 */
	setColorStoreActionOptionsAtIndex(storeActionOptions: MTLStoreActionOptions, colorAttachmentIndex: number): void;

	/**
	 * @since 10.0
	 */
	setDepthStoreAction(storeAction: MTLStoreAction): void;

	/**
	 * @since 11.0
	 * @deprecated 27.0
	 */
	setDepthStoreActionOptions(storeActionOptions: MTLStoreActionOptions): void;

	/**
	 * @since 10.0
	 */
	setStencilStoreAction(storeAction: MTLStoreAction): void;

	/**
	 * @since 11.0
	 * @deprecated 27.0
	 */
	setStencilStoreActionOptions(storeActionOptions: MTLStoreActionOptions): void;
}
export var MTLParallelRenderCommandEncoder: {

	prototype: MTLParallelRenderCommandEncoder;
};

/**
 * @since 10.0
 */
export const enum MTLPatchType {

	None = 0,

	Triangle = 1,

	Quad = 2
}

/**
 * @since 11.0
 */
export class MTLPipelineBufferDescriptor extends NSObject implements NSCopying {

	mutability: MTLMutability;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLPipelineBufferDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace MTLPipelineBufferDescriptor {
	/** The initializer token objects MTLPipelineBufferDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export class MTLPipelineBufferDescriptorArray extends NSObject {
	[index: number]: MTLPipelineBufferDescriptor;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLPipelineBufferDescriptorArray.Initializers>);

	objectAtIndexedSubscript(bufferIndex: number): MTLPipelineBufferDescriptor;

	setObjectAtIndexedSubscript(buffer: MTLPipelineBufferDescriptor | null, bufferIndex: number): void;
}

export namespace MTLPipelineBufferDescriptorArray {
	/** The initializer token objects MTLPipelineBufferDescriptorArray answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export const enum MTLPipelineOption {

	None = 0,

	ArgumentInfo = 1,

	BindingInfo = 1,

	BufferTypeInfo = 2,

	FailOnBinaryArchiveMiss = 4
}

/**
 * @since 8.0
 */
export const enum MTLPixelFormat {

	Invalid = 0,

	A8Unorm = 1,

	R8Unorm = 10,

	R8Unorm_sRGB = 11,

	R8Snorm = 12,

	R8Uint = 13,

	R8Sint = 14,

	R16Unorm = 20,

	R16Snorm = 22,

	R16Uint = 23,

	R16Sint = 24,

	R16Float = 25,

	RG8Unorm = 30,

	RG8Unorm_sRGB = 31,

	RG8Snorm = 32,

	RG8Uint = 33,

	RG8Sint = 34,

	B5G6R5Unorm = 40,

	A1BGR5Unorm = 41,

	ABGR4Unorm = 42,

	BGR5A1Unorm = 43,

	RGB8Unorm = 45,

	RGB8Snorm = 46,

	RGB8Uint = 47,

	RGB8Sint = 48,

	R32Uint = 53,

	R32Sint = 54,

	R32Float = 55,

	RG16Unorm = 60,

	RG16Snorm = 62,

	RG16Uint = 63,

	RG16Sint = 64,

	RG16Float = 65,

	RGBA8Unorm = 70,

	RGBA8Unorm_sRGB = 71,

	RGBA8Snorm = 72,

	RGBA8Uint = 73,

	RGBA8Sint = 74,

	BGRA8Unorm = 80,

	BGRA8Unorm_sRGB = 81,

	RGB10A2Unorm = 90,

	RGB10A2Uint = 91,

	RG11B10Float = 92,

	RGB9E5Float = 93,

	BGR10A2Unorm = 94,

	BGR10_XR = 554,

	BGR10_XR_sRGB = 555,

	RGB16Unorm = 95,

	RGB16Snorm = 96,

	RGB16Uint = 97,

	RGB16Sint = 98,

	RGB16Float = 99,

	RG32Uint = 103,

	RG32Sint = 104,

	RG32Float = 105,

	RGBA16Unorm = 110,

	RGBA16Snorm = 112,

	RGBA16Uint = 113,

	RGBA16Sint = 114,

	RGBA16Float = 115,

	BGRA10_XR = 552,

	BGRA10_XR_sRGB = 553,

	RGB32Uint = 120,

	RGB32Sint = 121,

	RGB32Float = 122,

	RGBA32Uint = 123,

	RGBA32Sint = 124,

	RGBA32Float = 125,

	BC1_RGBA = 130,

	BC1_RGBA_sRGB = 131,

	BC2_RGBA = 132,

	BC2_RGBA_sRGB = 133,

	BC3_RGBA = 134,

	BC3_RGBA_sRGB = 135,

	BC4_RUnorm = 140,

	BC4_RSnorm = 141,

	BC5_RGUnorm = 142,

	BC5_RGSnorm = 143,

	BC6H_RGBFloat = 150,

	BC6H_RGBUfloat = 151,

	BC7_RGBAUnorm = 152,

	BC7_RGBAUnorm_sRGB = 153,

	PVRTC_RGB_2BPP = 160,

	PVRTC_RGB_2BPP_sRGB = 161,

	PVRTC_RGB_4BPP = 162,

	PVRTC_RGB_4BPP_sRGB = 163,

	PVRTC_RGBA_2BPP = 164,

	PVRTC_RGBA_2BPP_sRGB = 165,

	PVRTC_RGBA_4BPP = 166,

	PVRTC_RGBA_4BPP_sRGB = 167,

	EAC_R11Unorm = 170,

	EAC_R11Snorm = 172,

	EAC_RG11Unorm = 174,

	EAC_RG11Snorm = 176,

	EAC_RGBA8 = 178,

	EAC_RGBA8_sRGB = 179,

	ETC2_RGB8 = 180,

	ETC2_RGB8_sRGB = 181,

	ETC2_RGB8A1 = 182,

	ETC2_RGB8A1_sRGB = 183,

	ASTC_4x4_sRGB = 186,

	ASTC_5x4_sRGB = 187,

	ASTC_5x5_sRGB = 188,

	ASTC_6x5_sRGB = 189,

	ASTC_6x6_sRGB = 190,

	ASTC_8x5_sRGB = 192,

	ASTC_8x6_sRGB = 193,

	ASTC_8x8_sRGB = 194,

	ASTC_10x5_sRGB = 195,

	ASTC_10x6_sRGB = 196,

	ASTC_10x8_sRGB = 197,

	ASTC_10x10_sRGB = 198,

	ASTC_12x10_sRGB = 199,

	ASTC_12x12_sRGB = 200,

	ASTC_4x4_LDR = 204,

	ASTC_5x4_LDR = 205,

	ASTC_5x5_LDR = 206,

	ASTC_6x5_LDR = 207,

	ASTC_6x6_LDR = 208,

	ASTC_8x5_LDR = 210,

	ASTC_8x6_LDR = 211,

	ASTC_8x8_LDR = 212,

	ASTC_10x5_LDR = 213,

	ASTC_10x6_LDR = 214,

	ASTC_10x8_LDR = 215,

	ASTC_10x10_LDR = 216,

	ASTC_12x10_LDR = 217,

	ASTC_12x12_LDR = 218,

	ASTC_4x4_HDR = 222,

	ASTC_5x4_HDR = 223,

	ASTC_5x5_HDR = 224,

	ASTC_6x5_HDR = 225,

	ASTC_6x6_HDR = 226,

	ASTC_8x5_HDR = 228,

	ASTC_8x6_HDR = 229,

	ASTC_8x8_HDR = 230,

	ASTC_10x5_HDR = 231,

	ASTC_10x6_HDR = 232,

	ASTC_10x8_HDR = 233,

	ASTC_10x10_HDR = 234,

	ASTC_12x10_HDR = 235,

	ASTC_12x12_HDR = 236,

	GBGR422 = 240,

	BGRG422 = 241,

	Depth16Unorm = 250,

	Depth32Float = 252,

	Stencil8 = 253,

	Depth24Unorm_Stencil8 = 255,

	Depth32Float_Stencil8 = 260,

	X32_Stencil8 = 261,

	X24_Stencil8 = 262
}

/**
 * @since 11.0
 */
export class MTLPointerType extends MTLType {

	readonly access: MTLBindingAccess;

	readonly alignment: number;

	readonly dataSize: number;

	/**
	 * @since 11.0
	 */
	readonly elementIsArgumentBuffer: boolean;

	readonly elementType: MTLDataType;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLPointerType.Initializers>);

	/**
	 * @since 11.0
	 */
	elementArrayType(): MTLArrayType | null;

	/**
	 * @since 11.0
	 */
	elementStructType(): MTLStructType | null;
}

export namespace MTLPointerType {
	/** The initializer token objects MTLPointerType answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export class MTLPrimitiveAccelerationStructureDescriptor extends MTLAccelerationStructureDescriptor {

	static descriptor(): MTLPrimitiveAccelerationStructureDescriptor;

	geometryDescriptors: NSArray<MTLAccelerationStructureGeometryDescriptor> | null;

	/**
	 * @since 15.0
	 */
	motionEndBorderMode: MTLMotionBorderMode;

	/**
	 * @since 15.0
	 */
	motionEndTime: number;

	/**
	 * @since 15.0
	 */
	motionKeyframeCount: number;

	/**
	 * @since 15.0
	 */
	motionStartBorderMode: MTLMotionBorderMode;

	/**
	 * @since 15.0
	 */
	motionStartTime: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLPrimitiveAccelerationStructureDescriptor.Initializers>);
}

export namespace MTLPrimitiveAccelerationStructureDescriptor {
	/** The initializer token objects MTLPrimitiveAccelerationStructureDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 12.0
 */
export const enum MTLPrimitiveTopologyClass {

	Unspecified = 0,

	Point = 1,

	Line = 2,

	Triangle = 3
}

/**
 * @since 8.0
 */
export const enum MTLPrimitiveType {

	Point = 0,

	Line = 1,

	LineStrip = 2,

	Triangle = 3,

	TriangleStrip = 4
}

/**
 * @since 8.0
 */
export const enum MTLPurgeableState {

	KeepCurrent = 1,

	NonVolatile = 2,

	Volatile = 3,

	Empty = 4
}

export interface MTLQuadTessellationFactorsHalf {
	edgeTessellationFactor: interop.Reference<number>;
	insideTessellationFactor: interop.Reference<number>;
}
export var MTLQuadTessellationFactorsHalf: interop.StructType<MTLQuadTessellationFactorsHalf>;

/**
 * @since 13.0
 */
export class MTLRasterizationRateLayerArray extends NSObject {
	[index: number]: MTLRasterizationRateLayerDescriptor | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLRasterizationRateLayerArray.Initializers>);

	objectAtIndexedSubscript(layerIndex: number): MTLRasterizationRateLayerDescriptor | null;

	setObjectAtIndexedSubscript(layer: MTLRasterizationRateLayerDescriptor | null, layerIndex: number): void;
}

export namespace MTLRasterizationRateLayerArray {
	/** The initializer token objects MTLRasterizationRateLayerArray answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 13.0
 */
export class MTLRasterizationRateLayerDescriptor extends NSObject implements NSCopying {

	readonly horizontal: MTLRasterizationRateSampleArray;

	readonly horizontalSampleStorage: interop.Pointer | interop.Reference<number> | null;

	/**
	 * @since 15.0
	 */
	readonly maxSampleCount: MTLSize;

	/**
	 * @since 15.0
	 */
	sampleCount: MTLSize;

	readonly vertical: MTLRasterizationRateSampleArray;

	readonly verticalSampleStorage: interop.Pointer | interop.Reference<number> | null;

	constructor(o: { sampleCount: MTLSize; });

	constructor(o: { sampleCount: MTLSize; horizontal: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView; vertical: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView; });

	constructor(args: interop.Args<{}, MTLRasterizationRateLayerDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithSampleCount(sampleCount: MTLSize): this;

	initWithSampleCountHorizontalVertical(sampleCount: MTLSize, horizontal: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, vertical: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): this;
}

export namespace MTLRasterizationRateLayerDescriptor {
	/** The initializer token objects MTLRasterizationRateLayerDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = { sampleCount: MTLSize; } | { sampleCount: MTLSize; horizontal: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView; vertical: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView; };
}

/**
 * @since 13.0
 */
export interface MTLRasterizationRateMap extends NSObjectProtocol {

	device: MTLDevice;

	label: string | null;

	layerCount: number;

	parameterBufferSizeAndAlign: MTLSizeAndAlign;

	physicalGranularity: MTLSize;

	screenSize: MTLSize;

	copyParameterDataToBufferOffset(buffer: MTLBuffer, offset: number): void;

	mapPhysicalToScreenCoordinatesForLayer(physicalCoordinates: MTLSamplePosition, layerIndex: number): MTLSamplePosition;

	mapScreenToPhysicalCoordinatesForLayer(screenCoordinates: MTLSamplePosition, layerIndex: number): MTLSamplePosition;

	physicalSizeForLayer(layerIndex: number): MTLSize;
}
export var MTLRasterizationRateMap: {

	prototype: MTLRasterizationRateMap;
};

/**
 * @since 13.0
 */
export class MTLRasterizationRateMapDescriptor extends NSObject implements NSCopying {

	static rasterizationRateMapDescriptorWithScreenSize(screenSize: MTLSize): MTLRasterizationRateMapDescriptor;

	static rasterizationRateMapDescriptorWithScreenSizeLayer(screenSize: MTLSize, layer: MTLRasterizationRateLayerDescriptor): MTLRasterizationRateMapDescriptor;

	static rasterizationRateMapDescriptorWithScreenSizeLayerCountLayers(screenSize: MTLSize, layerCount: number, layers: interop.Pointer | interop.Reference<MTLRasterizationRateLayerDescriptor> | ArrayBufferLike | ArrayBufferView): MTLRasterizationRateMapDescriptor;

	label: string | null;

	readonly layerCount: number;

	readonly layers: MTLRasterizationRateLayerArray;

	screenSize: MTLSize;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLRasterizationRateMapDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	layerAtIndex(layerIndex: number): MTLRasterizationRateLayerDescriptor | null;

	setLayerAtIndex(layer: MTLRasterizationRateLayerDescriptor | null, layerIndex: number): void;
}

export namespace MTLRasterizationRateMapDescriptor {
	/** The initializer token objects MTLRasterizationRateMapDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 13.0
 */
export class MTLRasterizationRateSampleArray extends NSObject {
	[index: number]: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLRasterizationRateSampleArray.Initializers>);

	objectAtIndexedSubscript(index: number): number;

	setObjectAtIndexedSubscript(value: number, index: number): void;
}

export namespace MTLRasterizationRateSampleArray {
	/** The initializer token objects MTLRasterizationRateSampleArray answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export const enum MTLReadWriteTextureTier {

	TierNone = 0,

	Tier1 = 1,

	Tier2 = 2
}

export interface MTLRegion {
	origin: MTLOrigin;
	size: MTLSize;
}
export var MTLRegion: interop.StructType<MTLRegion>;

/**
 * @since 8.0
 */
export interface MTLRenderCommandEncoder extends MTLCommandEncoder {

	/**
	 * @since 11.0
	 */
	tileHeight: number;

	/**
	 * @since 11.0
	 */
	tileWidth: number;

	/**
	 * @since 11.0
	 */
	dispatchThreadsPerTile(threadsPerTile: MTLSize): void;

	/**
	 * @since 12.0
	 */
	drawIndexedPatchesPatchIndexBufferPatchIndexBufferOffsetControlPointIndexBufferControlPointIndexBufferOffsetIndirectBufferIndirectBufferOffset(numberOfPatchControlPoints: number, patchIndexBuffer: MTLBuffer | null, patchIndexBufferOffset: number, controlPointIndexBuffer: MTLBuffer, controlPointIndexBufferOffset: number, indirectBuffer: MTLBuffer, indirectBufferOffset: number): void;

	/**
	 * @since 10.0
	 */
	drawIndexedPatchesPatchStartPatchCountPatchIndexBufferPatchIndexBufferOffsetControlPointIndexBufferControlPointIndexBufferOffsetInstanceCountBaseInstance(numberOfPatchControlPoints: number, patchStart: number, patchCount: number, patchIndexBuffer: MTLBuffer | null, patchIndexBufferOffset: number, controlPointIndexBuffer: MTLBuffer, controlPointIndexBufferOffset: number, instanceCount: number, baseInstance: number): void;

	drawIndexedPrimitivesIndexCountIndexTypeIndexBufferIndexBufferOffset(primitiveType: MTLPrimitiveType, indexCount: number, indexType: MTLIndexType, indexBuffer: MTLBuffer, indexBufferOffset: number): void;

	drawIndexedPrimitivesIndexCountIndexTypeIndexBufferIndexBufferOffsetInstanceCount(primitiveType: MTLPrimitiveType, indexCount: number, indexType: MTLIndexType, indexBuffer: MTLBuffer, indexBufferOffset: number, instanceCount: number): void;

	/**
	 * @since 9.0
	 */
	drawIndexedPrimitivesIndexCountIndexTypeIndexBufferIndexBufferOffsetInstanceCountBaseVertexBaseInstance(primitiveType: MTLPrimitiveType, indexCount: number, indexType: MTLIndexType, indexBuffer: MTLBuffer, indexBufferOffset: number, instanceCount: number, baseVertex: number, baseInstance: number): void;

	/**
	 * @since 9.0
	 */
	drawIndexedPrimitivesIndexTypeIndexBufferIndexBufferOffsetIndirectBufferIndirectBufferOffset(primitiveType: MTLPrimitiveType, indexType: MTLIndexType, indexBuffer: MTLBuffer, indexBufferOffset: number, indirectBuffer: MTLBuffer, indirectBufferOffset: number): void;

	/**
	 * @since 16.0
	 */
	drawMeshThreadgroupsThreadsPerObjectThreadgroupThreadsPerMeshThreadgroup(threadgroupsPerGrid: MTLSize, threadsPerObjectThreadgroup: MTLSize, threadsPerMeshThreadgroup: MTLSize): void;

	/**
	 * @since 16.0
	 */
	drawMeshThreadgroupsWithIndirectBufferIndirectBufferOffsetThreadsPerObjectThreadgroupThreadsPerMeshThreadgroup(indirectBuffer: MTLBuffer, indirectBufferOffset: number, threadsPerObjectThreadgroup: MTLSize, threadsPerMeshThreadgroup: MTLSize): void;

	/**
	 * @since 16.0
	 */
	drawMeshThreadsThreadsPerObjectThreadgroupThreadsPerMeshThreadgroup(threadsPerGrid: MTLSize, threadsPerObjectThreadgroup: MTLSize, threadsPerMeshThreadgroup: MTLSize): void;

	/**
	 * @since 12.0
	 */
	drawPatchesPatchIndexBufferPatchIndexBufferOffsetIndirectBufferIndirectBufferOffset(numberOfPatchControlPoints: number, patchIndexBuffer: MTLBuffer | null, patchIndexBufferOffset: number, indirectBuffer: MTLBuffer, indirectBufferOffset: number): void;

	/**
	 * @since 10.0
	 */
	drawPatchesPatchStartPatchCountPatchIndexBufferPatchIndexBufferOffsetInstanceCountBaseInstance(numberOfPatchControlPoints: number, patchStart: number, patchCount: number, patchIndexBuffer: MTLBuffer | null, patchIndexBufferOffset: number, instanceCount: number, baseInstance: number): void;

	/**
	 * @since 9.0
	 */
	drawPrimitivesIndirectBufferIndirectBufferOffset(primitiveType: MTLPrimitiveType, indirectBuffer: MTLBuffer, indirectBufferOffset: number): void;

	drawPrimitivesVertexStartVertexCount(primitiveType: MTLPrimitiveType, vertexStart: number, vertexCount: number): void;

	drawPrimitivesVertexStartVertexCountInstanceCount(primitiveType: MTLPrimitiveType, vertexStart: number, vertexCount: number, instanceCount: number): void;

	/**
	 * @since 9.0
	 */
	drawPrimitivesVertexStartVertexCountInstanceCountBaseInstance(primitiveType: MTLPrimitiveType, vertexStart: number, vertexCount: number, instanceCount: number, baseInstance: number): void;

	/**
	 * @since 13.0
	 */
	executeCommandsInBufferIndirectBufferIndirectBufferOffset(indirectCommandbuffer: MTLIndirectCommandBuffer, indirectRangeBuffer: MTLBuffer, indirectBufferOffset: number): void;

	/**
	 * @since 12.0
	 */
	executeCommandsInBufferWithRange(indirectCommandBuffer: MTLIndirectCommandBuffer, executionRange: NSRange): void;

	/**
	 * @since 16.0
	 */
	memoryBarrierWithResourcesCountAfterStagesBeforeStages(resources: interop.Reference<MTLResource>, count: number, after: MTLRenderStages, before: MTLRenderStages): void;

	/**
	 * @since 16.0
	 */
	memoryBarrierWithScopeAfterStagesBeforeStages(scope: MTLBarrierScope, after: MTLRenderStages, before: MTLRenderStages): void;

	/**
	 * @since 14.0
	 */
	sampleCountersInBufferAtSampleIndexWithBarrier(sampleBuffer: MTLCounterSampleBuffer, sampleIndex: number, barrier: boolean): void;

	setBlendColorRedGreenBlueAlpha(red: number, green: number, blue: number, alpha: number): void;

	/**
	 * @since 10.0
	 */
	setColorStoreActionAtIndex(storeAction: MTLStoreAction, colorAttachmentIndex: number): void;

	/**
	 * @since 11.0
	 * @deprecated 27.0
	 */
	setColorStoreActionOptionsAtIndex(storeActionOptions: MTLStoreActionOptions, colorAttachmentIndex: number): void;

	setCullMode(cullMode: MTLCullMode): void;

	setDepthBiasSlopeScaleClamp(depthBias: number, slopeScale: number, clamp: number): void;

	/**
	 * @since 11.0
	 */
	setDepthClipMode(depthClipMode: MTLDepthClipMode): void;

	setDepthStencilState(depthStencilState: MTLDepthStencilState | null): void;

	/**
	 * @since 10.0
	 */
	setDepthStoreAction(storeAction: MTLStoreAction): void;

	/**
	 * @since 11.0
	 * @deprecated 27.0
	 */
	setDepthStoreActionOptions(storeActionOptions: MTLStoreActionOptions): void;

	/**
	 * @since 26.0
	 */
	setDepthTestMinBoundMaxBound(minBound: number, maxBound: number): void;

	/**
	 * @since 15.0
	 */
	setFragmentAccelerationStructureAtBufferIndex(accelerationStructure: MTLAccelerationStructure | null, bufferIndex: number): void;

	setFragmentBufferOffsetAtIndex(buffer: MTLBuffer | null, offset: number, index: number): void;

	/**
	 * @since 8.3
	 */
	setFragmentBufferOffsetAtIndex(offset: number, index: number): void;

	setFragmentBuffersOffsetsWithRange(buffers: interop.Reference<MTLBuffer | null>, offsets: interop.Reference<number>, range: NSRange): void;

	/**
	 * @since 8.3
	 */
	setFragmentBytesLengthAtIndex(bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, length: number, index: number): void;

	/**
	 * @since 15.0
	 */
	setFragmentIntersectionFunctionTableAtBufferIndex(intersectionFunctionTable: MTLIntersectionFunctionTable | null, bufferIndex: number): void;

	/**
	 * @since 15.0
	 */
	setFragmentIntersectionFunctionTablesWithBufferRange(intersectionFunctionTables: interop.Reference<MTLIntersectionFunctionTable | null>, range: NSRange): void;

	setFragmentSamplerStateAtIndex(sampler: MTLSamplerState | null, index: number): void;

	setFragmentSamplerStateLodMinClampLodMaxClampAtIndex(sampler: MTLSamplerState | null, lodMinClamp: number, lodMaxClamp: number, index: number): void;

	setFragmentSamplerStatesLodMinClampsLodMaxClampsWithRange(samplers: interop.Reference<MTLSamplerState | null>, lodMinClamps: interop.Reference<number>, lodMaxClamps: interop.Reference<number>, range: NSRange): void;

	setFragmentSamplerStatesWithRange(samplers: interop.Reference<MTLSamplerState | null>, range: NSRange): void;

	setFragmentTextureAtIndex(texture: MTLTexture | null, index: number): void;

	setFragmentTexturesWithRange(textures: interop.Reference<MTLTexture | null>, range: NSRange): void;

	/**
	 * @since 15.0
	 */
	setFragmentVisibleFunctionTableAtBufferIndex(functionTable: MTLVisibleFunctionTable | null, bufferIndex: number): void;

	/**
	 * @since 15.0
	 */
	setFragmentVisibleFunctionTablesWithBufferRange(functionTables: interop.Reference<MTLVisibleFunctionTable | null>, range: NSRange): void;

	setFrontFacingWinding(frontFacingWinding: MTLWinding): void;

	/**
	 * @since 16.0
	 */
	setMeshBufferOffsetAtIndex(buffer: MTLBuffer | null, offset: number, index: number): void;

	/**
	 * @since 16.0
	 */
	setMeshBufferOffsetAtIndex(offset: number, index: number): void;

	/**
	 * @since 16.0
	 */
	setMeshBuffersOffsetsWithRange(buffers: interop.Reference<MTLBuffer | null>, offsets: interop.Reference<number>, range: NSRange): void;

	/**
	 * @since 16.0
	 */
	setMeshBytesLengthAtIndex(bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, length: number, index: number): void;

	/**
	 * @since 16.0
	 */
	setMeshSamplerStateAtIndex(sampler: MTLSamplerState | null, index: number): void;

	/**
	 * @since 16.0
	 */
	setMeshSamplerStateLodMinClampLodMaxClampAtIndex(sampler: MTLSamplerState | null, lodMinClamp: number, lodMaxClamp: number, index: number): void;

	/**
	 * @since 16.0
	 */
	setMeshSamplerStatesLodMinClampsLodMaxClampsWithRange(samplers: interop.Reference<MTLSamplerState | null>, lodMinClamps: interop.Reference<number>, lodMaxClamps: interop.Reference<number>, range: NSRange): void;

	/**
	 * @since 16.0
	 */
	setMeshSamplerStatesWithRange(samplers: interop.Reference<MTLSamplerState | null>, range: NSRange): void;

	/**
	 * @since 16.0
	 */
	setMeshTextureAtIndex(texture: MTLTexture | null, index: number): void;

	/**
	 * @since 16.0
	 */
	setMeshTexturesWithRange(textures: interop.Reference<MTLTexture | null>, range: NSRange): void;

	/**
	 * @since 16.0
	 */
	setObjectBufferOffsetAtIndex(buffer: MTLBuffer | null, offset: number, index: number): void;

	/**
	 * @since 16.0
	 */
	setObjectBufferOffsetAtIndex(offset: number, index: number): void;

	/**
	 * @since 16.0
	 */
	setObjectBuffersOffsetsWithRange(buffers: interop.Reference<MTLBuffer | null>, offsets: interop.Reference<number>, range: NSRange): void;

	/**
	 * @since 16.0
	 */
	setObjectBytesLengthAtIndex(bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, length: number, index: number): void;

	/**
	 * @since 16.0
	 */
	setObjectSamplerStateAtIndex(sampler: MTLSamplerState | null, index: number): void;

	/**
	 * @since 16.0
	 */
	setObjectSamplerStateLodMinClampLodMaxClampAtIndex(sampler: MTLSamplerState | null, lodMinClamp: number, lodMaxClamp: number, index: number): void;

	/**
	 * @since 16.0
	 */
	setObjectSamplerStatesLodMinClampsLodMaxClampsWithRange(samplers: interop.Reference<MTLSamplerState | null>, lodMinClamps: interop.Reference<number>, lodMaxClamps: interop.Reference<number>, range: NSRange): void;

	/**
	 * @since 16.0
	 */
	setObjectSamplerStatesWithRange(samplers: interop.Reference<MTLSamplerState | null>, range: NSRange): void;

	/**
	 * @since 16.0
	 */
	setObjectTextureAtIndex(texture: MTLTexture | null, index: number): void;

	/**
	 * @since 16.0
	 */
	setObjectTexturesWithRange(textures: interop.Reference<MTLTexture | null>, range: NSRange): void;

	/**
	 * @since 16.0
	 */
	setObjectThreadgroupMemoryLengthAtIndex(length: number, index: number): void;

	setRenderPipelineState(pipelineState: MTLRenderPipelineState): void;

	setScissorRect(rect: MTLScissorRect): void;

	/**
	 * @since 12.0
	 */
	setScissorRectsCount(scissorRects: interop.Reference<MTLScissorRect>, count: number): void;

	/**
	 * @since 9.0
	 */
	setStencilFrontReferenceValueBackReferenceValue(frontReferenceValue: number, backReferenceValue: number): void;

	setStencilReferenceValue(referenceValue: number): void;

	/**
	 * @since 10.0
	 */
	setStencilStoreAction(storeAction: MTLStoreAction): void;

	/**
	 * @since 11.0
	 * @deprecated 27.0
	 */
	setStencilStoreActionOptions(storeActionOptions: MTLStoreActionOptions): void;

	/**
	 * @since 10.0
	 */
	setTessellationFactorBufferOffsetInstanceStride(buffer: MTLBuffer | null, offset: number, instanceStride: number): void;

	/**
	 * @since 10.0
	 */
	setTessellationFactorScale(scale: number): void;

	/**
	 * @since 11.0
	 */
	setThreadgroupMemoryLengthOffsetAtIndex(length: number, offset: number, index: number): void;

	/**
	 * @since 15.0
	 */
	setTileAccelerationStructureAtBufferIndex(accelerationStructure: MTLAccelerationStructure | null, bufferIndex: number): void;

	/**
	 * @since 11.0
	 */
	setTileBufferOffsetAtIndex(buffer: MTLBuffer | null, offset: number, index: number): void;

	/**
	 * @since 11.0
	 */
	setTileBufferOffsetAtIndex(offset: number, index: number): void;

	/**
	 * @since 11.0
	 */
	setTileBuffersOffsetsWithRange(buffers: interop.Reference<MTLBuffer | null>, offsets: interop.Reference<number>, range: NSRange): void;

	/**
	 * @since 11.0
	 */
	setTileBytesLengthAtIndex(bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, length: number, index: number): void;

	/**
	 * @since 15.0
	 */
	setTileIntersectionFunctionTableAtBufferIndex(intersectionFunctionTable: MTLIntersectionFunctionTable | null, bufferIndex: number): void;

	/**
	 * @since 15.0
	 */
	setTileIntersectionFunctionTablesWithBufferRange(intersectionFunctionTables: interop.Reference<MTLIntersectionFunctionTable | null>, range: NSRange): void;

	/**
	 * @since 11.0
	 */
	setTileSamplerStateAtIndex(sampler: MTLSamplerState | null, index: number): void;

	/**
	 * @since 11.0
	 */
	setTileSamplerStateLodMinClampLodMaxClampAtIndex(sampler: MTLSamplerState | null, lodMinClamp: number, lodMaxClamp: number, index: number): void;

	/**
	 * @since 11.0
	 */
	setTileSamplerStatesLodMinClampsLodMaxClampsWithRange(samplers: interop.Reference<MTLSamplerState | null>, lodMinClamps: interop.Reference<number>, lodMaxClamps: interop.Reference<number>, range: NSRange): void;

	/**
	 * @since 11.0
	 */
	setTileSamplerStatesWithRange(samplers: interop.Reference<MTLSamplerState | null>, range: NSRange): void;

	/**
	 * @since 11.0
	 */
	setTileTextureAtIndex(texture: MTLTexture | null, index: number): void;

	/**
	 * @since 11.0
	 */
	setTileTexturesWithRange(textures: interop.Reference<MTLTexture | null>, range: NSRange): void;

	/**
	 * @since 15.0
	 */
	setTileVisibleFunctionTableAtBufferIndex(functionTable: MTLVisibleFunctionTable | null, bufferIndex: number): void;

	/**
	 * @since 15.0
	 */
	setTileVisibleFunctionTablesWithBufferRange(functionTables: interop.Reference<MTLVisibleFunctionTable | null>, range: NSRange): void;

	setTriangleFillMode(fillMode: MTLTriangleFillMode): void;

	/**
	 * @since 15.0
	 */
	setVertexAccelerationStructureAtBufferIndex(accelerationStructure: MTLAccelerationStructure | null, bufferIndex: number): void;

	/**
	 * @since 13.0
	 */
	setVertexAmplificationCountViewMappings(count: number, viewMappings: interop.Pointer | interop.Reference<MTLVertexAmplificationViewMapping> | ArrayBufferLike | ArrayBufferView | null): void;

	setVertexBufferOffsetAtIndex(buffer: MTLBuffer | null, offset: number, index: number): void;

	/**
	 * @since 8.3
	 */
	setVertexBufferOffsetAtIndex(offset: number, index: number): void;

	/**
	 * @since 17.0
	 */
	setVertexBufferOffsetAttributeStrideAtIndex(buffer: MTLBuffer | null, offset: number, stride: number, index: number): void;

	/**
	 * @since 17.0
	 */
	setVertexBufferOffsetAttributeStrideAtIndex(offset: number, stride: number, index: number): void;

	/**
	 * @since 17.0
	 */
	setVertexBuffersOffsetsAttributeStridesWithRange(buffers: interop.Reference<MTLBuffer | null>, offsets: interop.Reference<number>, strides: interop.Reference<number>, range: NSRange): void;

	setVertexBuffersOffsetsWithRange(buffers: interop.Reference<MTLBuffer | null>, offsets: interop.Reference<number>, range: NSRange): void;

	/**
	 * @since 8.3
	 */
	setVertexBytesLengthAtIndex(bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, length: number, index: number): void;

	/**
	 * @since 17.0
	 */
	setVertexBytesLengthAttributeStrideAtIndex(bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, length: number, stride: number, index: number): void;

	/**
	 * @since 15.0
	 */
	setVertexIntersectionFunctionTableAtBufferIndex(intersectionFunctionTable: MTLIntersectionFunctionTable | null, bufferIndex: number): void;

	/**
	 * @since 15.0
	 */
	setVertexIntersectionFunctionTablesWithBufferRange(intersectionFunctionTables: interop.Reference<MTLIntersectionFunctionTable | null>, range: NSRange): void;

	setVertexSamplerStateAtIndex(sampler: MTLSamplerState | null, index: number): void;

	setVertexSamplerStateLodMinClampLodMaxClampAtIndex(sampler: MTLSamplerState | null, lodMinClamp: number, lodMaxClamp: number, index: number): void;

	setVertexSamplerStatesLodMinClampsLodMaxClampsWithRange(samplers: interop.Reference<MTLSamplerState | null>, lodMinClamps: interop.Reference<number>, lodMaxClamps: interop.Reference<number>, range: NSRange): void;

	setVertexSamplerStatesWithRange(samplers: interop.Reference<MTLSamplerState | null>, range: NSRange): void;

	setVertexTextureAtIndex(texture: MTLTexture | null, index: number): void;

	setVertexTexturesWithRange(textures: interop.Reference<MTLTexture | null>, range: NSRange): void;

	/**
	 * @since 15.0
	 */
	setVertexVisibleFunctionTableAtBufferIndex(functionTable: MTLVisibleFunctionTable | null, bufferIndex: number): void;

	/**
	 * @since 15.0
	 */
	setVertexVisibleFunctionTablesWithBufferRange(functionTables: interop.Reference<MTLVisibleFunctionTable | null>, range: NSRange): void;

	setViewport(viewport: MTLViewport): void;

	/**
	 * @since 12.0
	 */
	setViewportsCount(viewports: interop.Reference<MTLViewport>, count: number): void;

	setVisibilityResultModeOffset(mode: MTLVisibilityResultMode, offset: number): void;

	/**
	 * @since 10.0
	 */
	updateFenceAfterStages(fence: MTLFence, stages: MTLRenderStages): void;

	/**
	 * @since 11.0
	 * @deprecated 16.0
	 */
	useHeap(heap: MTLHeap): void;

	/**
	 * @since 13.0
	 */
	useHeapStages(heap: MTLHeap, stages: MTLRenderStages): void;

	/**
	 * @since 11.0
	 * @deprecated 16.0
	 */
	useHeapsCount(heaps: interop.Reference<MTLHeap>, count: number): void;

	/**
	 * @since 13.0
	 */
	useHeapsCountStages(heaps: interop.Reference<MTLHeap>, count: number, stages: MTLRenderStages): void;

	/**
	 * @since 11.0
	 * @deprecated 16.0
	 */
	useResourceUsage(resource: MTLResource, usage: MTLResourceUsage): void;

	/**
	 * @since 13.0
	 */
	useResourceUsageStages(resource: MTLResource, usage: MTLResourceUsage, stages: MTLRenderStages): void;

	/**
	 * @since 11.0
	 * @deprecated 16.0
	 */
	useResourcesCountUsage(resources: interop.Reference<MTLResource>, count: number, usage: MTLResourceUsage): void;

	/**
	 * @since 13.0
	 */
	useResourcesCountUsageStages(resources: interop.Reference<MTLResource>, count: number, usage: MTLResourceUsage, stages: MTLRenderStages): void;

	/**
	 * @since 10.0
	 */
	waitForFenceBeforeStages(fence: MTLFence, stages: MTLRenderStages): void;
}
export var MTLRenderCommandEncoder: {

	prototype: MTLRenderCommandEncoder;
};

/**
 * @since 8.0
 */
export class MTLRenderPassAttachmentDescriptor extends NSObject implements NSCopying {

	depthPlane: number;

	level: number;

	loadAction: MTLLoadAction;

	resolveDepthPlane: number;

	resolveLevel: number;

	resolveSlice: number;

	resolveTexture: MTLTexture | null;

	slice: number;

	storeAction: MTLStoreAction;

	/**
	 * @since 11.0
	 * @deprecated 27.0
	 */
	storeActionOptions: MTLStoreActionOptions;

	texture: MTLTexture | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLRenderPassAttachmentDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace MTLRenderPassAttachmentDescriptor {
	/** The initializer token objects MTLRenderPassAttachmentDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export class MTLRenderPassColorAttachmentDescriptor extends MTLRenderPassAttachmentDescriptor {

	clearColor: MTLClearColor;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLRenderPassColorAttachmentDescriptor.Initializers>);
}

export namespace MTLRenderPassColorAttachmentDescriptor {
	/** The initializer token objects MTLRenderPassColorAttachmentDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export class MTLRenderPassColorAttachmentDescriptorArray extends NSObject {
	[index: number]: MTLRenderPassColorAttachmentDescriptor;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLRenderPassColorAttachmentDescriptorArray.Initializers>);

	objectAtIndexedSubscript(attachmentIndex: number): MTLRenderPassColorAttachmentDescriptor;

	setObjectAtIndexedSubscript(attachment: MTLRenderPassColorAttachmentDescriptor | null, attachmentIndex: number): void;
}

export namespace MTLRenderPassColorAttachmentDescriptorArray {
	/** The initializer token objects MTLRenderPassColorAttachmentDescriptorArray answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export class MTLRenderPassDepthAttachmentDescriptor extends MTLRenderPassAttachmentDescriptor {

	clearDepth: number;

	/**
	 * @since 9.0
	 */
	depthResolveFilter: MTLMultisampleDepthResolveFilter;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLRenderPassDepthAttachmentDescriptor.Initializers>);
}

export namespace MTLRenderPassDepthAttachmentDescriptor {
	/** The initializer token objects MTLRenderPassDepthAttachmentDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export class MTLRenderPassDescriptor extends NSObject implements NSCopying {

	static renderPassDescriptor(): MTLRenderPassDescriptor;

	readonly colorAttachments: MTLRenderPassColorAttachmentDescriptorArray;

	/**
	 * @since 11.0
	 */
	defaultRasterSampleCount: number;

	depthAttachment: MTLRenderPassDepthAttachmentDescriptor;

	/**
	 * @since 11.0
	 */
	imageblockSampleLength: number;

	/**
	 * @since 13.0
	 */
	rasterizationRateMap: MTLRasterizationRateMap | null;

	/**
	 * @since 12.0
	 */
	renderTargetArrayLength: number;

	/**
	 * @since 11.0
	 */
	renderTargetHeight: number;

	/**
	 * @since 11.0
	 */
	renderTargetWidth: number;

	/**
	 * @since 14.0
	 */
	readonly sampleBufferAttachments: MTLRenderPassSampleBufferAttachmentDescriptorArray;

	stencilAttachment: MTLRenderPassStencilAttachmentDescriptor;

	/**
	 * @since 11.0
	 */
	threadgroupMemoryLength: number;

	/**
	 * @since 11.0
	 */
	tileHeight: number;

	/**
	 * @since 11.0
	 */
	tileWidth: number;

	visibilityResultBuffer: MTLBuffer | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLRenderPassDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	/**
	 * @since 11.0
	 */
	getSamplePositionsCount(positions: interop.Pointer | interop.Reference<MTLSamplePosition> | ArrayBufferLike | ArrayBufferView | null, count: number): number;

	/**
	 * @since 11.0
	 */
	setSamplePositionsCount(positions: interop.Pointer | interop.Reference<MTLSamplePosition> | ArrayBufferLike | ArrayBufferView | null, count: number): void;
}

export namespace MTLRenderPassDescriptor {
	/** The initializer token objects MTLRenderPassDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export class MTLRenderPassSampleBufferAttachmentDescriptor extends NSObject implements NSCopying {

	/**
	 * @since 14.0
	 */
	endOfFragmentSampleIndex: number;

	/**
	 * @since 14.0
	 */
	endOfVertexSampleIndex: number;

	/**
	 * @since 14.0
	 */
	sampleBuffer: MTLCounterSampleBuffer | null;

	/**
	 * @since 14.0
	 */
	startOfFragmentSampleIndex: number;

	/**
	 * @since 14.0
	 */
	startOfVertexSampleIndex: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLRenderPassSampleBufferAttachmentDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace MTLRenderPassSampleBufferAttachmentDescriptor {
	/** The initializer token objects MTLRenderPassSampleBufferAttachmentDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export class MTLRenderPassSampleBufferAttachmentDescriptorArray extends NSObject {
	[index: number]: MTLRenderPassSampleBufferAttachmentDescriptor;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLRenderPassSampleBufferAttachmentDescriptorArray.Initializers>);

	objectAtIndexedSubscript(attachmentIndex: number): MTLRenderPassSampleBufferAttachmentDescriptor;

	setObjectAtIndexedSubscript(attachment: MTLRenderPassSampleBufferAttachmentDescriptor | null, attachmentIndex: number): void;
}

export namespace MTLRenderPassSampleBufferAttachmentDescriptorArray {
	/** The initializer token objects MTLRenderPassSampleBufferAttachmentDescriptorArray answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export class MTLRenderPassStencilAttachmentDescriptor extends MTLRenderPassAttachmentDescriptor {

	clearStencil: number;

	/**
	 * @since 12.0
	 */
	stencilResolveFilter: MTLMultisampleStencilResolveFilter;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLRenderPassStencilAttachmentDescriptor.Initializers>);
}

export namespace MTLRenderPassStencilAttachmentDescriptor {
	/** The initializer token objects MTLRenderPassStencilAttachmentDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export class MTLRenderPipelineColorAttachmentDescriptor extends NSObject implements NSCopying {

	alphaBlendOperation: MTLBlendOperation;

	blendingEnabled: boolean;

	destinationAlphaBlendFactor: MTLBlendFactor;

	destinationRGBBlendFactor: MTLBlendFactor;

	pixelFormat: MTLPixelFormat;

	rgbBlendOperation: MTLBlendOperation;

	sourceAlphaBlendFactor: MTLBlendFactor;

	sourceRGBBlendFactor: MTLBlendFactor;

	writeMask: MTLColorWriteMask;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLRenderPipelineColorAttachmentDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace MTLRenderPipelineColorAttachmentDescriptor {
	/** The initializer token objects MTLRenderPipelineColorAttachmentDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export class MTLRenderPipelineColorAttachmentDescriptorArray extends NSObject {
	[index: number]: MTLRenderPipelineColorAttachmentDescriptor;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLRenderPipelineColorAttachmentDescriptorArray.Initializers>);

	objectAtIndexedSubscript(attachmentIndex: number): MTLRenderPipelineColorAttachmentDescriptor;

	setObjectAtIndexedSubscript(attachment: MTLRenderPipelineColorAttachmentDescriptor | null, attachmentIndex: number): void;
}

export namespace MTLRenderPipelineColorAttachmentDescriptorArray {
	/** The initializer token objects MTLRenderPipelineColorAttachmentDescriptorArray answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export class MTLRenderPipelineDescriptor extends NSObject implements NSCopying {

	alphaToCoverageEnabled: boolean;

	alphaToOneEnabled: boolean;

	/**
	 * @since 14.0
	 */
	binaryArchives: NSArray<MTLBinaryArchive> | null;

	readonly colorAttachments: MTLRenderPipelineColorAttachmentDescriptorArray;

	depthAttachmentPixelFormat: MTLPixelFormat;

	/**
	 * @since 11.0
	 */
	readonly fragmentBuffers: MTLPipelineBufferDescriptorArray;

	fragmentFunction: MTLFunction | null;

	/**
	 * @since 15.0
	 */
	fragmentLinkedFunctions: MTLLinkedFunctions;

	/**
	 * @since 15.0
	 */
	fragmentPreloadedLibraries: NSArray<MTLDynamicLibrary>;

	/**
	 * @since 12.0
	 */
	inputPrimitiveTopology: MTLPrimitiveTopologyClass;

	label: string | null;

	/**
	 * @since 15.0
	 */
	maxFragmentCallStackDepth: number;

	/**
	 * @since 10.0
	 */
	maxTessellationFactor: number;

	/**
	 * @since 13.0
	 */
	maxVertexAmplificationCount: number;

	/**
	 * @since 15.0
	 */
	maxVertexCallStackDepth: number;

	rasterSampleCount: number;

	rasterizationEnabled: boolean;

	/**
	 * @since 8.0
	 * @deprecated 16.0
	 */
	sampleCount: number;

	/**
	 * @since 18.0
	 */
	shaderValidation: MTLShaderValidation;

	stencilAttachmentPixelFormat: MTLPixelFormat;

	/**
	 * @since 15.0
	 */
	supportAddingFragmentBinaryFunctions: boolean;

	/**
	 * @since 15.0
	 */
	supportAddingVertexBinaryFunctions: boolean;

	/**
	 * @since 12.0
	 */
	supportIndirectCommandBuffers: boolean;

	/**
	 * @since 10.0
	 */
	tessellationControlPointIndexType: MTLTessellationControlPointIndexType;

	/**
	 * @since 10.0
	 */
	tessellationFactorFormat: MTLTessellationFactorFormat;

	/**
	 * @since 10.0
	 */
	tessellationFactorScaleEnabled: boolean;

	/**
	 * @since 10.0
	 */
	tessellationFactorStepFunction: MTLTessellationFactorStepFunction;

	/**
	 * @since 10.0
	 */
	tessellationOutputWindingOrder: MTLWinding;

	/**
	 * @since 10.0
	 */
	tessellationPartitionMode: MTLTessellationPartitionMode;

	/**
	 * @since 11.0
	 */
	readonly vertexBuffers: MTLPipelineBufferDescriptorArray;

	vertexDescriptor: MTLVertexDescriptor | null;

	vertexFunction: MTLFunction | null;

	/**
	 * @since 15.0
	 */
	vertexLinkedFunctions: MTLLinkedFunctions;

	/**
	 * @since 15.0
	 */
	vertexPreloadedLibraries: NSArray<MTLDynamicLibrary>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLRenderPipelineDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	reset(): void;
}

export namespace MTLRenderPipelineDescriptor {
	/** The initializer token objects MTLRenderPipelineDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 15.0
 */
export class MTLRenderPipelineFunctionsDescriptor extends NSObject implements NSCopying {

	fragmentAdditionalBinaryFunctions: NSArray<MTLFunction> | null;

	tileAdditionalBinaryFunctions: NSArray<MTLFunction> | null;

	vertexAdditionalBinaryFunctions: NSArray<MTLFunction> | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLRenderPipelineFunctionsDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace MTLRenderPipelineFunctionsDescriptor {
	/** The initializer token objects MTLRenderPipelineFunctionsDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export class MTLRenderPipelineReflection extends NSObject {

	/**
	 * @since 8.0
	 * @deprecated 16.0
	 */
	readonly fragmentArguments: NSArray<MTLArgument> | null;

	/**
	 * @since 16.0
	 */
	readonly fragmentBindings: NSArray<MTLBinding>;

	/**
	 * @since 16.0
	 */
	readonly meshBindings: NSArray<MTLBinding>;

	/**
	 * @since 16.0
	 */
	readonly objectBindings: NSArray<MTLBinding>;

	/**
	 * @since 11.0
	 * @deprecated 16.0
	 */
	readonly tileArguments: NSArray<MTLArgument> | null;

	/**
	 * @since 16.0
	 */
	readonly tileBindings: NSArray<MTLBinding>;

	/**
	 * @since 8.0
	 * @deprecated 16.0
	 */
	readonly vertexArguments: NSArray<MTLArgument> | null;

	/**
	 * @since 16.0
	 */
	readonly vertexBindings: NSArray<MTLBinding>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLRenderPipelineReflection.Initializers>);
}

export namespace MTLRenderPipelineReflection {
	/** The initializer token objects MTLRenderPipelineReflection answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export interface MTLRenderPipelineState extends MTLAllocation, NSObjectProtocol {

	device: MTLDevice;

	/**
	 * @since 11.0
	 */
	imageblockSampleLength: number;

	label: string | null;

	/**
	 * @since 16.0
	 */
	maxTotalThreadgroupsPerMeshGrid: number;

	/**
	 * @since 16.0
	 */
	maxTotalThreadsPerMeshThreadgroup: number;

	/**
	 * @since 16.0
	 */
	maxTotalThreadsPerObjectThreadgroup: number;

	/**
	 * @since 11.0
	 */
	maxTotalThreadsPerThreadgroup: number;

	/**
	 * @since 16.0
	 */
	meshThreadExecutionWidth: number;

	/**
	 * @since 16.0
	 */
	objectThreadExecutionWidth: number;

	/**
	 * @since 26.0
	 */
	reflection: MTLRenderPipelineReflection | null;

	/**
	 * @since 18.0
	 */
	shaderValidation: MTLShaderValidation;

	/**
	 * @since 12.0
	 */
	supportIndirectCommandBuffers: boolean;

	/**
	 * @since 11.0
	 */
	threadgroupSizeMatchesTileSize: boolean;

	/**
	 * @since 15.0
	 */
	functionHandleWithFunctionStage(_function: MTLFunction, stage: MTLRenderStages): MTLFunctionHandle | null;

	/**
	 * @since 26.0
	 */
	functionHandleWithNameStage(name: string, stage: MTLRenderStages): MTLFunctionHandle | null;

	/**
	 * @since 11.0
	 */
	imageblockMemoryLengthForDimensions(imageblockDimensions: MTLSize): number;

	/**
	 * @since 15.0
	 */
	newIntersectionFunctionTableWithDescriptorStage(descriptor: MTLIntersectionFunctionTableDescriptor, stage: MTLRenderStages): MTLIntersectionFunctionTable | null;

	/**
	 * @since 15.0
	 */
	newRenderPipelineStateWithAdditionalBinaryFunctionsError(additionalBinaryFunctions: MTLRenderPipelineFunctionsDescriptor, error?: interop.Reference<NSError>): MTLRenderPipelineState | null;

	/**
	 * @since 15.0
	 */
	newVisibleFunctionTableWithDescriptorStage(descriptor: MTLVisibleFunctionTableDescriptor, stage: MTLRenderStages): MTLVisibleFunctionTable | null;
}
export var MTLRenderPipelineState: {

	prototype: MTLRenderPipelineState;
};

/**
 * @since 10.0
 */
export const enum MTLRenderStages {

	Vertex = 1,

	Fragment = 2,

	Tile = 4,

	Object = 8,

	Mesh = 16
}

/**
 * @since 18.0
 */
export interface MTLResidencySet extends NSObjectProtocol {

	allAllocations: NSArray<MTLAllocation>;

	allocatedSize: number;

	allocationCount: number;

	device: MTLDevice;

	label: string | null;

	addAllocation(allocation: MTLAllocation): void;

	addAllocationsCount(allocations: interop.Reference<MTLAllocation>, count: number): void;

	commit(): void;

	containsAllocation(anAllocation: MTLAllocation): boolean;

	endResidency(): void;

	removeAllAllocations(): void;

	removeAllocation(allocation: MTLAllocation): void;

	removeAllocationsCount(allocations: interop.Reference<MTLAllocation>, count: number): void;

	requestResidency(): void;
}
export var MTLResidencySet: {

	prototype: MTLResidencySet;
};

/**
 * @since 18.0
 */
export class MTLResidencySetDescriptor extends NSObject implements NSCopying {

	initialCapacity: number;

	label: string | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLResidencySetDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace MTLResidencySetDescriptor {
	/** The initializer token objects MTLResidencySetDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export interface MTLResource extends MTLAllocation {

	cpuCacheMode: MTLCPUCacheMode;

	device: MTLDevice;

	/**
	 * @since 13.0
	 */
	hazardTrackingMode: MTLHazardTrackingMode;

	/**
	 * @since 10.0
	 */
	heap: MTLHeap | null;

	/**
	 * @since 13.0
	 */
	heapOffset: number;

	label: string | null;

	/**
	 * @since 13.0
	 */
	resourceOptions: MTLResourceOptions;

	/**
	 * @since 9.0
	 */
	storageMode: MTLStorageMode;

	/**
	 * @since 10.0
	 */
	isAliasable(): boolean;

	/**
	 * @since 10.0
	 */
	makeAliasable(): void;

	/**
	 * @since 17.4
	 */
	setOwnerWithIdentity(task_id_token: number): number;

	setPurgeableState(state: MTLPurgeableState): MTLPurgeableState;
}
export var MTLResource: {

	prototype: MTLResource;
};

/**
 * @since 8.0
 */
export const enum MTLResourceOptions {

	CPUCacheModeDefaultCache = 0,

	CPUCacheModeWriteCombined = 1,

	StorageModeShared = 0,

	StorageModeManaged = 16,

	StorageModePrivate = 32,

	StorageModeMemoryless = 48,

	HazardTrackingModeDefault = 0,

	HazardTrackingModeUntracked = 256,

	HazardTrackingModeTracked = 512,

	OptionCPUCacheModeDefault = 0,

	OptionCPUCacheModeWriteCombined = 1
}

/**
 * @since 13.0
 */
export interface MTLResourceStateCommandEncoder extends MTLCommandEncoder {

	/**
	 * @since 16.0
	 */
	moveTextureMappingsFromTextureSourceSliceSourceLevelSourceOriginSourceSizeToTextureDestinationSliceDestinationLevelDestinationOrigin(sourceTexture: MTLTexture, sourceSlice: number, sourceLevel: number, sourceOrigin: MTLOrigin, sourceSize: MTLSize, destinationTexture: MTLTexture, destinationSlice: number, destinationLevel: number, destinationOrigin: MTLOrigin): void;

	/**
	 * @since 13.0
	 */
	updateFence(fence: MTLFence): void;

	/**
	 * @since 13.0
	 */
	updateTextureMappingModeIndirectBufferIndirectBufferOffset(texture: MTLTexture, mode: MTLSparseTextureMappingMode, indirectBuffer: MTLBuffer, indirectBufferOffset: number): void;

	/**
	 * @since 13.0
	 */
	updateTextureMappingModeRegionMipLevelSlice(texture: MTLTexture, mode: MTLSparseTextureMappingMode, region: MTLRegion, mipLevel: number, slice: number): void;

	/**
	 * @since 13.0
	 */
	updateTextureMappingsModeRegionsMipLevelsSlicesNumRegions(texture: MTLTexture, mode: MTLSparseTextureMappingMode, regions: interop.Reference<MTLRegion>, mipLevels: interop.Reference<number>, slices: interop.Reference<number>, numRegions: number): void;

	/**
	 * @since 13.0
	 */
	waitForFence(fence: MTLFence): void;
}
export var MTLResourceStateCommandEncoder: {

	prototype: MTLResourceStateCommandEncoder;
};

/**
 * @since 14.0
 */
export class MTLResourceStatePassDescriptor extends NSObject implements NSCopying {

	static resourceStatePassDescriptor(): MTLResourceStatePassDescriptor;

	/**
	 * @since 14.0
	 */
	readonly sampleBufferAttachments: MTLResourceStatePassSampleBufferAttachmentDescriptorArray;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLResourceStatePassDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace MTLResourceStatePassDescriptor {
	/** The initializer token objects MTLResourceStatePassDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export class MTLResourceStatePassSampleBufferAttachmentDescriptor extends NSObject implements NSCopying {

	endOfEncoderSampleIndex: number;

	sampleBuffer: MTLCounterSampleBuffer | null;

	startOfEncoderSampleIndex: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLResourceStatePassSampleBufferAttachmentDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace MTLResourceStatePassSampleBufferAttachmentDescriptor {
	/** The initializer token objects MTLResourceStatePassSampleBufferAttachmentDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export class MTLResourceStatePassSampleBufferAttachmentDescriptorArray extends NSObject {
	[index: number]: MTLResourceStatePassSampleBufferAttachmentDescriptor;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLResourceStatePassSampleBufferAttachmentDescriptorArray.Initializers>);

	objectAtIndexedSubscript(attachmentIndex: number): MTLResourceStatePassSampleBufferAttachmentDescriptor;

	setObjectAtIndexedSubscript(attachment: MTLResourceStatePassSampleBufferAttachmentDescriptor | null, attachmentIndex: number): void;
}

export namespace MTLResourceStatePassSampleBufferAttachmentDescriptorArray {
	/** The initializer token objects MTLResourceStatePassSampleBufferAttachmentDescriptorArray answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export const enum MTLResourceUsage {

	Read = 1,

	Write = 2,

	Sample = 4
}

export interface MTLSamplePosition {
	x: number;
	y: number;
}
export var MTLSamplePosition: interop.StructType<MTLSamplePosition>;

/**
 * @since 8.0
 */
export const enum MTLSamplerAddressMode {

	ClampToEdge = 0,

	MirrorClampToEdge = 1,

	Repeat = 2,

	MirrorRepeat = 3,

	ClampToZero = 4,

	ClampToBorderColor = 5
}

/**
 * @since 14.0
 */
export const enum MTLSamplerBorderColor {

	TransparentBlack = 0,

	OpaqueBlack = 1,

	OpaqueWhite = 2
}

/**
 * @since 8.0
 */
export class MTLSamplerDescriptor extends NSObject implements NSCopying {

	/**
	 * @since 14.0
	 */
	borderColor: MTLSamplerBorderColor;

	/**
	 * @since 9.0
	 */
	compareFunction: MTLCompareFunction;

	label: string | null;

	/**
	 * @since 9.0
	 */
	lodAverage: boolean;

	/**
	 * @since 26.0
	 */
	lodBias: number;

	lodMaxClamp: number;

	lodMinClamp: number;

	magFilter: MTLSamplerMinMagFilter;

	maxAnisotropy: number;

	minFilter: MTLSamplerMinMagFilter;

	mipFilter: MTLSamplerMipFilter;

	normalizedCoordinates: boolean;

	rAddressMode: MTLSamplerAddressMode;

	/**
	 * @since 26.0
	 */
	reductionMode: MTLSamplerReductionMode;

	sAddressMode: MTLSamplerAddressMode;

	/**
	 * @since 11.0
	 */
	supportArgumentBuffers: boolean;

	tAddressMode: MTLSamplerAddressMode;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLSamplerDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace MTLSamplerDescriptor {
	/** The initializer token objects MTLSamplerDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export const enum MTLSamplerMinMagFilter {

	Nearest = 0,

	Linear = 1
}

/**
 * @since 8.0
 */
export const enum MTLSamplerMipFilter {

	NotMipmapped = 0,

	Nearest = 1,

	Linear = 2
}

/**
 * @since 26.0
 */
export const enum MTLSamplerReductionMode {

	WeightedAverage = 0,

	Minimum = 1,

	Maximum = 2
}

/**
 * @since 8.0
 */
export interface MTLSamplerState extends NSObjectProtocol {

	device: MTLDevice;

	label: string | null;
}
export var MTLSamplerState: {

	prototype: MTLSamplerState;
};

export interface MTLScissorRect {
	x: number;
	y: number;
	width: number;
	height: number;
}
export var MTLScissorRect: interop.StructType<MTLScissorRect>;

/**
 * @since 18.0
 */
export const enum MTLShaderValidation {

	Default = 0,

	Enabled = 1,

	Disabled = 2
}

/**
 * @since 12.0
 */
export interface MTLSharedEvent extends MTLEvent {

	signaledValue: number;

	newSharedEventHandle(): MTLSharedEventHandle;

	notifyListenerAtValueBlock(listener: MTLSharedEventListener, value: number, block: (p1: MTLSharedEvent, p2: number) => void): void;

	/**
	 * @since 15.0
	 */
	waitUntilSignaledValueTimeoutMS(value: number, milliseconds: number): boolean;
}
export var MTLSharedEvent: {

	prototype: MTLSharedEvent;
};

/**
 * @since 12.0
 */
export class MTLSharedEventHandle extends NSObject implements NSSecureCoding {

	readonly label: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MTLSharedEventHandle.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace MTLSharedEventHandle {
	/** The initializer token objects MTLSharedEventHandle answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 12.0
 */
export class MTLSharedEventListener extends NSObject {

	/**
	 * @since 26.0
	 */
	static sharedListener(): MTLSharedEventListener;

	readonly dispatchQueue: NSObject & OS_dispatch_queue;

	constructor(); // inherited from NSObject

	constructor(o: { dispatchQueue: NSObject & OS_dispatch_queue; });

	constructor(args: interop.Args<{}, MTLSharedEventListener.Initializers>);

	initWithDispatchQueue(dispatchQueue: NSObject & OS_dispatch_queue): this;
}

export namespace MTLSharedEventListener {
	/** The initializer token objects MTLSharedEventListener answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { dispatchQueue: NSObject & OS_dispatch_queue; };
}

export interface MTLSize {
	width: number;
	height: number;
	depth: number;
}
export var MTLSize: interop.StructType<MTLSize>;

export interface MTLSizeAndAlign {
	size: number;
	align: number;
}
export var MTLSizeAndAlign: interop.StructType<MTLSizeAndAlign>;

/**
 * @since 16.0
 */
export const enum MTLSparsePageSize {

	Size16 = 101,

	Size64 = 102,

	Size256 = 103
}

/**
 * @since 13.0
 */
export const enum MTLSparseTextureMappingMode {

	Map = 0,

	Unmap = 1
}

/**
 * @since 13.0
 */
export const enum MTLSparseTextureRegionAlignmentMode {

	Outward = 0,

	Inward = 1
}

export interface MTLStageInRegionIndirectArguments {
	stageInOrigin: interop.Reference<number>;
	stageInSize: interop.Reference<number>;
}
export var MTLStageInRegionIndirectArguments: interop.StructType<MTLStageInRegionIndirectArguments>;

/**
 * @since 10.0
 */
export class MTLStageInputOutputDescriptor extends NSObject implements NSCopying {

	static stageInputOutputDescriptor(): MTLStageInputOutputDescriptor;

	readonly attributes: MTLAttributeDescriptorArray;

	indexBufferIndex: number;

	indexType: MTLIndexType;

	readonly layouts: MTLBufferLayoutDescriptorArray;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLStageInputOutputDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	reset(): void;
}

export namespace MTLStageInputOutputDescriptor {
	/** The initializer token objects MTLStageInputOutputDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 26.0
 */
export const enum MTLStages {

	Vertex = 1,

	Fragment = 2,

	Tile = 4,

	Object = 8,

	Mesh = 16,

	ResourceState = 67108864,

	Dispatch = 134217728,

	Blit = 268435456,

	AccelerationStructure = 536870912,

	MachineLearning = 1073741824,

	All = 9223372036854775807
}

/**
 * @since 8.0
 */
export class MTLStencilDescriptor extends NSObject implements NSCopying {

	depthFailureOperation: MTLStencilOperation;

	depthStencilPassOperation: MTLStencilOperation;

	readMask: number;

	stencilCompareFunction: MTLCompareFunction;

	stencilFailureOperation: MTLStencilOperation;

	writeMask: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLStencilDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace MTLStencilDescriptor {
	/** The initializer token objects MTLStencilDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export const enum MTLStencilOperation {

	Keep = 0,

	Zero = 1,

	Replace = 2,

	IncrementClamp = 3,

	DecrementClamp = 4,

	Invert = 5,

	IncrementWrap = 6,

	DecrementWrap = 7
}

/**
 * @since 10.0
 */
export const enum MTLStepFunction {

	Constant = 0,

	PerVertex = 1,

	PerInstance = 2,

	PerPatch = 3,

	PerPatchControlPoint = 4,

	ThreadPositionInGridX = 5,

	ThreadPositionInGridY = 6,

	ThreadPositionInGridXIndexed = 7,

	ThreadPositionInGridYIndexed = 8
}

/**
 * @since 15.0
 */
export class MTLStitchedLibraryDescriptor extends NSObject implements NSCopying {

	/**
	 * @since 18.0
	 */
	binaryArchives: NSArray<MTLBinaryArchive>;

	functionGraphs: NSArray<MTLFunctionStitchingGraph>;

	functions: NSArray<MTLFunction>;

	/**
	 * @since 18.0
	 */
	options: MTLStitchedLibraryOptions;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLStitchedLibraryDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace MTLStitchedLibraryDescriptor {
	/** The initializer token objects MTLStitchedLibraryDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 18.0
 */
export const enum MTLStitchedLibraryOptions {

	None = 0,

	FailOnBinaryArchiveMiss = 1,

	StoreLibraryInMetalPipelinesScript = 2
}

/**
 * @since 9.0
 */
export const enum MTLStorageMode {

	Shared = 0,

	Managed = 1,

	Private = 2,

	Memoryless = 3
}

/**
 * @since 8.0
 */
export const enum MTLStoreAction {

	DontCare = 0,

	Store = 1,

	MultisampleResolve = 2,

	StoreAndMultisampleResolve = 3,

	Unknown = 4,

	CustomSampleDepthStore = 5
}

/**
 * @since 11.0
 * @deprecated 27.0
 */
export const enum MTLStoreActionOptions {

	None = 0,

	CustomSamplePositions = 1
}

/**
 * @since 8.0
 */
export class MTLStructMember extends NSObject {

	/**
	 * @since 11.0
	 */
	readonly argumentIndex: number;

	readonly dataType: MTLDataType;

	readonly name: string;

	readonly offset: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLStructMember.Initializers>);

	arrayType(): MTLArrayType | null;

	/**
	 * @since 11.0
	 */
	pointerType(): MTLPointerType | null;

	structType(): MTLStructType | null;

	/**
	 * @since 11.0
	 */
	textureReferenceType(): MTLTextureReferenceType | null;
}

export namespace MTLStructMember {
	/** The initializer token objects MTLStructMember answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export class MTLStructType extends MTLType {

	readonly members: NSArray<MTLStructMember>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLStructType.Initializers>);

	memberByName(name: string): MTLStructMember | null;
}

export namespace MTLStructType {
	/** The initializer token objects MTLStructType answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 */
export const enum MTLTessellationControlPointIndexType {

	None = 0,

	UInt16 = 1,

	UInt32 = 2
}

/**
 * @since 10.0
 */
export const enum MTLTessellationFactorFormat {

	Half = 0
}

/**
 * @since 10.0
 */
export const enum MTLTessellationFactorStepFunction {

	Constant = 0,

	PerPatch = 1,

	PerInstance = 2,

	PerPatchAndPerInstance = 3
}

/**
 * @since 10.0
 */
export const enum MTLTessellationPartitionMode {

	Pow2 = 0,

	Integer = 1,

	FractionalOdd = 2,

	FractionalEven = 3
}

/**
 * @since 8.0
 */
export interface MTLTexture extends MTLResource {

	/**
	 * @since 12.0
	 */
	allowGPUOptimizedContents: boolean;

	arrayLength: number;

	/**
	 * @since 9.0
	 */
	buffer: MTLBuffer | null;

	/**
	 * @since 9.0
	 */
	bufferBytesPerRow: number;

	/**
	 * @since 9.0
	 */
	bufferOffset: number;

	/**
	 * @since 15.0
	 */
	compressionType: MTLTextureCompressionType;

	depth: number;

	/**
	 * @since 13.0
	 */
	firstMipmapInTail: number;

	framebufferOnly: boolean;

	height: number;

	/**
	 * @since 11.0
	 */
	iosurface: IOSurface | null;

	/**
	 * @since 11.0
	 */
	iosurfacePlane: number;

	/**
	 * @since 13.0
	 */
	isSparse: boolean;

	mipmapLevelCount: number;

	/**
	 * @since 9.0
	 */
	parentRelativeLevel: number;

	/**
	 * @since 9.0
	 */
	parentRelativeSlice: number;

	/**
	 * @since 9.0
	 */
	parentTexture: MTLTexture | null;

	pixelFormat: MTLPixelFormat;

	/**
	 * @since 8.0
	 * @deprecated 10.0
	 */
	rootResource: MTLResource | null;

	sampleCount: number;

	/**
	 * @since 13.0
	 */
	swizzle: MTLTextureSwizzleChannels;

	/**
	 * @since 13.0
	 */
	tailSizeInBytes: number;

	textureType: MTLTextureType;

	usage: MTLTextureUsage;

	width: number;

	getBytesBytesPerRowBytesPerImageFromRegionMipmapLevelSlice(pixelBytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, bytesPerRow: number, bytesPerImage: number, region: MTLRegion, level: number, slice: number): void;

	getBytesBytesPerRowFromRegionMipmapLevel(pixelBytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, bytesPerRow: number, region: MTLRegion, level: number): void;

	newTextureViewWithPixelFormat(pixelFormat: MTLPixelFormat): MTLTexture | null;

	/**
	 * @since 9.0
	 */
	newTextureViewWithPixelFormatTextureTypeLevelsSlices(pixelFormat: MTLPixelFormat, textureType: MTLTextureType, levelRange: NSRange, sliceRange: NSRange): MTLTexture | null;

	/**
	 * @since 13.0
	 */
	newTextureViewWithPixelFormatTextureTypeLevelsSlicesSwizzle(pixelFormat: MTLPixelFormat, textureType: MTLTextureType, levelRange: NSRange, sliceRange: NSRange, swizzle: MTLTextureSwizzleChannels): MTLTexture | null;

	replaceRegionMipmapLevelSliceWithBytesBytesPerRowBytesPerImage(region: MTLRegion, level: number, slice: number, pixelBytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, bytesPerRow: number, bytesPerImage: number): void;

	replaceRegionMipmapLevelWithBytesBytesPerRow(region: MTLRegion, level: number, pixelBytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, bytesPerRow: number): void;
}
export var MTLTexture: {

	prototype: MTLTexture;
};

/**
 * @since 16.0
 */
export interface MTLTextureBinding extends MTLBinding {

	arrayLength: number;

	depthTexture: boolean;

	textureDataType: MTLDataType;

	textureType: MTLTextureType;
}
export var MTLTextureBinding: {

	prototype: MTLTextureBinding;
};

/**
 * @since 15.0
 */
export const enum MTLTextureCompressionType {

	Lossless = 0,

	Lossy = 1
}

/**
 * @since 8.0
 */
export class MTLTextureDescriptor extends NSObject implements NSCopying {

	static texture2DDescriptorWithPixelFormatWidthHeightMipmapped(pixelFormat: MTLPixelFormat, width: number, height: number, mipmapped: boolean): MTLTextureDescriptor;

	/**
	 * @since 12.0
	 */
	static textureBufferDescriptorWithPixelFormatWidthResourceOptionsUsage(pixelFormat: MTLPixelFormat, width: number, resourceOptions: MTLResourceOptions, usage: MTLTextureUsage): MTLTextureDescriptor;

	static textureCubeDescriptorWithPixelFormatSizeMipmapped(pixelFormat: MTLPixelFormat, size: number, mipmapped: boolean): MTLTextureDescriptor;

	/**
	 * @since 12.0
	 */
	allowGPUOptimizedContents: boolean;

	arrayLength: number;

	/**
	 * @since 15.0
	 */
	compressionType: MTLTextureCompressionType;

	/**
	 * @since 9.0
	 */
	cpuCacheMode: MTLCPUCacheMode;

	depth: number;

	/**
	 * @since 13.0
	 */
	hazardTrackingMode: MTLHazardTrackingMode;

	height: number;

	mipmapLevelCount: number;

	pixelFormat: MTLPixelFormat;

	resourceOptions: MTLResourceOptions;

	sampleCount: number;

	/**
	 * @since 9.0
	 */
	storageMode: MTLStorageMode;

	/**
	 * @since 13.0
	 */
	swizzle: MTLTextureSwizzleChannels;

	textureType: MTLTextureType;

	/**
	 * @since 9.0
	 */
	usage: MTLTextureUsage;

	width: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLTextureDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace MTLTextureDescriptor {
	/** The initializer token objects MTLTextureDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export class MTLTextureReferenceType extends MTLType {

	readonly access: MTLBindingAccess;

	readonly isDepthTexture: boolean;

	readonly textureDataType: MTLDataType;

	readonly textureType: MTLTextureType;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLTextureReferenceType.Initializers>);
}

export namespace MTLTextureReferenceType {
	/** The initializer token objects MTLTextureReferenceType answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 13.0
 */
export const enum MTLTextureSwizzle {

	Zero = 0,

	One = 1,

	Red = 2,

	Green = 3,

	Blue = 4,

	Alpha = 5
}

export interface MTLTextureSwizzleChannels {
	red: MTLTextureSwizzle;
	green: MTLTextureSwizzle;
	blue: MTLTextureSwizzle;
	alpha: MTLTextureSwizzle;
}
export var MTLTextureSwizzleChannels: interop.StructType<MTLTextureSwizzleChannels>;

/**
 * @since 8.0
 */
export const enum MTLTextureType {

	Type1D = 0,

	Type1DArray = 1,

	Type2D = 2,

	Type2DArray = 3,

	Type2DMultisample = 4,

	TypeCube = 5,

	TypeCubeArray = 6,

	Type3D = 7,

	Type2DMultisampleArray = 8,

	TypeTextureBuffer = 9
}

/**
 * @since 9.0
 */
export const enum MTLTextureUsage {

	Unknown = 0,

	ShaderRead = 1,

	ShaderWrite = 2,

	RenderTarget = 4,

	PixelFormatView = 16,

	ShaderAtomic = 32
}

/**
 * @since 16.0
 */
export interface MTLThreadgroupBinding extends MTLBinding {

	threadgroupMemoryAlignment: number;

	threadgroupMemoryDataSize: number;
}
export var MTLThreadgroupBinding: {

	prototype: MTLThreadgroupBinding;
};

/**
 * @since 11.0
 */
export class MTLTileRenderPipelineColorAttachmentDescriptor extends NSObject implements NSCopying {

	pixelFormat: MTLPixelFormat;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLTileRenderPipelineColorAttachmentDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace MTLTileRenderPipelineColorAttachmentDescriptor {
	/** The initializer token objects MTLTileRenderPipelineColorAttachmentDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export class MTLTileRenderPipelineColorAttachmentDescriptorArray extends NSObject {
	[index: number]: MTLTileRenderPipelineColorAttachmentDescriptor;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLTileRenderPipelineColorAttachmentDescriptorArray.Initializers>);

	objectAtIndexedSubscript(attachmentIndex: number): MTLTileRenderPipelineColorAttachmentDescriptor;

	setObjectAtIndexedSubscript(attachment: MTLTileRenderPipelineColorAttachmentDescriptor, attachmentIndex: number): void;
}

export namespace MTLTileRenderPipelineColorAttachmentDescriptorArray {
	/** The initializer token objects MTLTileRenderPipelineColorAttachmentDescriptorArray answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export class MTLTileRenderPipelineDescriptor extends NSObject implements NSCopying {

	/**
	 * @since 14.0
	 */
	binaryArchives: NSArray<MTLBinaryArchive> | null;

	readonly colorAttachments: MTLTileRenderPipelineColorAttachmentDescriptorArray;

	label: string | null;

	/**
	 * @since 15.0
	 */
	linkedFunctions: MTLLinkedFunctions;

	/**
	 * @since 15.0
	 */
	maxCallStackDepth: number;

	/**
	 * @since 12.0
	 */
	maxTotalThreadsPerThreadgroup: number;

	/**
	 * @since 15.0
	 */
	preloadedLibraries: NSArray<MTLDynamicLibrary>;

	rasterSampleCount: number;

	/**
	 * @since 18.0
	 */
	shaderValidation: MTLShaderValidation;

	/**
	 * @since 15.0
	 */
	supportAddingBinaryFunctions: boolean;

	threadgroupSizeMatchesTileSize: boolean;

	/**
	 * @since 11.0
	 */
	readonly tileBuffers: MTLPipelineBufferDescriptorArray;

	tileFunction: MTLFunction;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLTileRenderPipelineDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	reset(): void;
}

export namespace MTLTileRenderPipelineDescriptor {
	/** The initializer token objects MTLTileRenderPipelineDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 18.0
 */
export const enum MTLTransformType {

	PackedFloat4x3 = 0,

	Component = 1
}

/**
 * @since 8.0
 */
export const enum MTLTriangleFillMode {

	Fill = 0,

	Lines = 1
}

export interface MTLTriangleTessellationFactorsHalf {
	edgeTessellationFactor: interop.Reference<number>;
	insideTessellationFactor: number;
}
export var MTLTriangleTessellationFactorsHalf: interop.StructType<MTLTriangleTessellationFactorsHalf>;

/**
 * @since 11.0
 */
export class MTLType extends NSObject {

	readonly dataType: MTLDataType;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLType.Initializers>);
}

export namespace MTLType {
	/** The initializer token objects MTLType answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export interface MTLVertexAmplificationViewMapping {
	viewportArrayIndexOffset: number;
	renderTargetArrayIndexOffset: number;
}
export var MTLVertexAmplificationViewMapping: interop.StructType<MTLVertexAmplificationViewMapping>;

/**
 * @since 8.0
 */
export class MTLVertexAttribute extends NSObject {

	readonly active: boolean;

	readonly attributeIndex: number;

	/**
	 * @since 8.3
	 */
	readonly attributeType: MTLDataType;

	readonly name: string;

	/**
	 * @since 10.0
	 */
	readonly patchControlPointData: boolean;

	/**
	 * @since 10.0
	 */
	readonly patchData: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLVertexAttribute.Initializers>);
}

export namespace MTLVertexAttribute {
	/** The initializer token objects MTLVertexAttribute answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export class MTLVertexAttributeDescriptor extends NSObject implements NSCopying {

	bufferIndex: number;

	format: MTLVertexFormat;

	offset: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLVertexAttributeDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace MTLVertexAttributeDescriptor {
	/** The initializer token objects MTLVertexAttributeDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export class MTLVertexAttributeDescriptorArray extends NSObject {
	[index: number]: MTLVertexAttributeDescriptor;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLVertexAttributeDescriptorArray.Initializers>);

	objectAtIndexedSubscript(index: number): MTLVertexAttributeDescriptor;

	setObjectAtIndexedSubscript(attributeDesc: MTLVertexAttributeDescriptor | null, index: number): void;
}

export namespace MTLVertexAttributeDescriptorArray {
	/** The initializer token objects MTLVertexAttributeDescriptorArray answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export class MTLVertexBufferLayoutDescriptor extends NSObject implements NSCopying {

	stepFunction: MTLVertexStepFunction;

	stepRate: number;

	stride: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLVertexBufferLayoutDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace MTLVertexBufferLayoutDescriptor {
	/** The initializer token objects MTLVertexBufferLayoutDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export class MTLVertexBufferLayoutDescriptorArray extends NSObject {
	[index: number]: MTLVertexBufferLayoutDescriptor;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLVertexBufferLayoutDescriptorArray.Initializers>);

	objectAtIndexedSubscript(index: number): MTLVertexBufferLayoutDescriptor;

	setObjectAtIndexedSubscript(bufferDesc: MTLVertexBufferLayoutDescriptor | null, index: number): void;
}

export namespace MTLVertexBufferLayoutDescriptorArray {
	/** The initializer token objects MTLVertexBufferLayoutDescriptorArray answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export class MTLVertexDescriptor extends NSObject implements NSCopying {

	static vertexDescriptor(): MTLVertexDescriptor;

	readonly attributes: MTLVertexAttributeDescriptorArray;

	readonly layouts: MTLVertexBufferLayoutDescriptorArray;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLVertexDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	reset(): void;
}

export namespace MTLVertexDescriptor {
	/** The initializer token objects MTLVertexDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export const enum MTLVertexFormat {

	Invalid = 0,

	UChar2 = 1,

	UChar3 = 2,

	UChar4 = 3,

	Char2 = 4,

	Char3 = 5,

	Char4 = 6,

	UChar2Normalized = 7,

	UChar3Normalized = 8,

	UChar4Normalized = 9,

	Char2Normalized = 10,

	Char3Normalized = 11,

	Char4Normalized = 12,

	UShort2 = 13,

	UShort3 = 14,

	UShort4 = 15,

	Short2 = 16,

	Short3 = 17,

	Short4 = 18,

	UShort2Normalized = 19,

	UShort3Normalized = 20,

	UShort4Normalized = 21,

	Short2Normalized = 22,

	Short3Normalized = 23,

	Short4Normalized = 24,

	Half2 = 25,

	Half3 = 26,

	Half4 = 27,

	Float = 28,

	Float2 = 29,

	Float3 = 30,

	Float4 = 31,

	Int = 32,

	Int2 = 33,

	Int3 = 34,

	Int4 = 35,

	UInt = 36,

	UInt2 = 37,

	UInt3 = 38,

	UInt4 = 39,

	Int1010102Normalized = 40,

	UInt1010102Normalized = 41,

	UChar4Normalized_BGRA = 42,

	UChar = 45,

	Char = 46,

	UCharNormalized = 47,

	CharNormalized = 48,

	UShort = 49,

	Short = 50,

	UShortNormalized = 51,

	ShortNormalized = 52,

	Half = 53,

	FloatRG11B10 = 54,

	FloatRGB9E5 = 55
}

/**
 * @since 8.0
 */
export const enum MTLVertexStepFunction {

	Constant = 0,

	PerVertex = 1,

	PerInstance = 2,

	PerPatch = 3,

	PerPatchControlPoint = 4
}

export interface MTLViewport {
	originX: number;
	originY: number;
	width: number;
	height: number;
	znear: number;
	zfar: number;
}
export var MTLViewport: interop.StructType<MTLViewport>;

/**
 * @since 8.0
 */
export const enum MTLVisibilityResultMode {

	Disabled = 0,

	Boolean = 1,

	Counting = 2
}

/**
 * @since 14.0
 */
export interface MTLVisibleFunctionTable extends MTLResource {

	setFunctionAtIndex(_function: MTLFunctionHandle | null, index: number): void;

	setFunctionsWithRange(functions: interop.Reference<MTLFunctionHandle | null>, range: NSRange): void;
}
export var MTLVisibleFunctionTable: {

	prototype: MTLVisibleFunctionTable;
};

/**
 * @since 14.0
 */
export class MTLVisibleFunctionTableDescriptor extends NSObject implements NSCopying {

	static visibleFunctionTableDescriptor(): MTLVisibleFunctionTableDescriptor;

	functionCount: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MTLVisibleFunctionTableDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace MTLVisibleFunctionTableDescriptor {
	/** The initializer token objects MTLVisibleFunctionTableDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export const enum MTLWinding {

	Clockwise = 0,

	CounterClockwise = 1
}

/**
 * @since 18.0
 */
export var NSDeviceCertificationiPhonePerformanceGaming: number;

/**
 * @since 18.0
 */
export var NSProcessInfoPerformanceProfileDidChangeNotification: string;

/**
 * @since 18.0
 */
export var NSProcessPerformanceProfileDefault: number;

/**
 * @since 18.0
 */
export var NSProcessPerformanceProfileSustained: number;
}

declare module "ns:native/ios/Foundation" {
import type * as interop from "ns:interop";

export interface NSProcessInfo {

	hasPerformanceProfile(performanceProfile: number): boolean;

	isDeviceCertifiedFor(performanceTier: number): boolean;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/Metal": typeof import("ns:native/ios/Metal");
	}
}

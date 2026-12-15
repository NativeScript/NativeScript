/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!SceneKit.d.ts" />
/// <reference path="./ns!SpriteKit.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_Builtin_intrinsics.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
/// <reference path="./ns!simd.d.ts" />
declare module "ns:native/ios/GameplayKit" {
import type * as interop from "ns:interop";
import { NSArray, NSCoder, NSCopying, NSData, NSDictionary, NSError, NSFastEnumeration, NSMutableDictionary, NSPredicate, NSSecureCoding, NSURL } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { SCNNode } from "ns:native/ios/SceneKit";
import { SKNode } from "ns:native/ios/SpriteKit";
import { UIColor } from "ns:native/ios/UIKit";
import { simd_float3x3 } from "ns:native/ios/simd";
export * from "ns:native/ios/SceneKit";
export * from "ns:native/ios/SpriteKit";
export { __tg_promote } from "ns:native/ios/_DarwinFoundation2";
export { __tg_promoteFunction } from "ns:native/ios/_DarwinFoundation2";
export { __tg_promoteFunction2 } from "ns:native/ios/_DarwinFoundation2";
export { __tg_promoteFunction3 } from "ns:native/ios/_DarwinFoundation2";
export { __tg_promoteFunction4 } from "ns:native/ios/_DarwinFoundation2";
export { __tg_promoteFunction5 } from "ns:native/ios/_DarwinFoundation2";
export { __tg_promoteFunction6 } from "ns:native/ios/_DarwinFoundation2";
export { __tg_promoteFunction7 } from "ns:native/ios/_DarwinFoundation2";
export { __tg_promoteFunction8 } from "ns:native/ios/_DarwinFoundation2";
export { getopt } from "ns:native/ios/Darwin";
export { mknod } from "ns:native/ios/Darwin";
export { optarg } from "ns:native/ios/Darwin";
export { opterr } from "ns:native/ios/Darwin";
export { optind } from "ns:native/ios/Darwin";
export { optopt } from "ns:native/ios/Darwin";
export { optreset } from "ns:native/ios/Darwin";
export { posix_memalign } from "ns:native/ios/_Builtin_intrinsics";
export { swab } from "ns:native/ios/_DarwinFoundation2";
export { timezone } from "ns:native/ios/Darwin";

/**
 * @since 9.0
 */
export class GKARC4RandomSource extends GKRandomSource {

	seed: NSData;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { seed: NSData; });

	constructor(args: interop.Args<{}, GKARC4RandomSource.Initializers>);

	dropValuesWithCount(count: number): void;

	initWithSeed(seed: NSData): this;
}

export namespace GKARC4RandomSource {
	/** The initializer token objects GKARC4RandomSource answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { seed: NSData; };
}

/**
 * @since 9.0
 */
export class GKAgent extends GKComponent implements NSSecureCoding {

	behavior: GKBehavior | null;

	delegate: GKAgentDelegate | null;

	mass: number;

	maxAcceleration: number;

	maxSpeed: number;

	radius: number;

	speed: number;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, GKAgent.Initializers>);
}

export namespace GKAgent {
	/** The initializer token objects GKAgent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 9.0
 */
export class GKAgent2D extends GKAgent implements NSSecureCoding {

	position: interop.Reference<number>;

	rotation: number;

	readonly velocity: interop.Reference<number>;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, GKAgent2D.Initializers>);
}

export namespace GKAgent2D {
	/** The initializer token objects GKAgent2D answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 9.0
 */
export class GKAgent3D extends GKAgent {

	position: interop.Reference<number>;

	rightHanded: boolean;

	rotation: simd_float3x3;

	readonly velocity: interop.Reference<number>;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, GKAgent3D.Initializers>);
}

export namespace GKAgent3D {
	/** The initializer token objects GKAgent3D answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export interface GKAgentDelegate extends NSObjectProtocol {

	agentDidUpdate?(agent: GKAgent): void;

	agentWillUpdate?(agent: GKAgent): void;
}
export var GKAgentDelegate: {

	prototype: GKAgentDelegate;
};

/**
 * @since 9.0
 */
export class GKBehavior extends NSObject implements NSCopying, NSFastEnumeration {

	static behaviorWithGoalWeight(goal: GKGoal, weight: number): GKBehavior;

	static behaviorWithGoals(goals: NSArray<GKGoal> | GKGoal[]): GKBehavior;

	static behaviorWithGoalsAndWeights(goals: NSArray<GKGoal> | GKGoal[], weights: NSArray<number> | number[]): GKBehavior;

	static behaviorWithWeightedGoals(weightedGoals: NSDictionary<GKGoal, number>): GKBehavior;

	readonly goalCount: number;
	[index: number]: GKGoal;
	[Symbol.iterator](): Iterator<any>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GKBehavior.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	objectAtIndexedSubscript(idx: number): GKGoal;

	objectForKeyedSubscript(goal: GKGoal): number | null;

	removeAllGoals(): void;

	removeGoal(goal: GKGoal): void;

	setObjectForKeyedSubscript(weight: number, goal: GKGoal): void;

	setWeightForGoal(weight: number, goal: GKGoal): void;

	weightForGoal(goal: GKGoal): number;
}

export namespace GKBehavior {
	/** The initializer token objects GKBehavior answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 */
export class GKBillowNoiseSource extends GKCoherentNoiseSource {

	static billowNoiseSourceWithFrequencyOctaveCountPersistenceLacunaritySeed(frequency: number, octaveCount: number, persistence: number, lacunarity: number, seed: number): GKBillowNoiseSource;

	persistence: number;

	constructor(); // inherited from NSObject

	constructor(o: { frequency: number; octaveCount: number; persistence: number; lacunarity: number; seed: number; });

	constructor(args: interop.Args<{}, GKBillowNoiseSource.Initializers>);

	initWithFrequencyOctaveCountPersistenceLacunaritySeed(frequency: number, octaveCount: number, persistence: number, lacunarity: number, seed: number): this;
}

export namespace GKBillowNoiseSource {
	/** The initializer token objects GKBillowNoiseSource answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { frequency: number; octaveCount: number; persistence: number; lacunarity: number; seed: number; };
}

export interface GKBox {
	boxMin: interop.Reference<number>;
	boxMax: interop.Reference<number>;
}
export var GKBox: interop.StructType<GKBox>;

/**
 * @since 10.0
 */
export class GKCheckerboardNoiseSource extends GKNoiseSource {

	static checkerboardNoiseWithSquareSize(squareSize: number): GKCheckerboardNoiseSource;

	squareSize: number;

	constructor(); // inherited from NSObject

	constructor(o: { squareSize: number; });

	constructor(args: interop.Args<{}, GKCheckerboardNoiseSource.Initializers>);

	initWithSquareSize(squareSize: number): this;
}

export namespace GKCheckerboardNoiseSource {
	/** The initializer token objects GKCheckerboardNoiseSource answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { squareSize: number; };
}

/**
 * @since 9.0
 */
export class GKCircleObstacle extends GKObstacle {

	static obstacleWithRadius(radius: number): GKCircleObstacle;

	position: interop.Reference<number>;

	radius: number;

	constructor(); // inherited from NSObject

	constructor(o: { radius: number; });

	constructor(args: interop.Args<{}, GKCircleObstacle.Initializers>);

	initWithRadius(radius: number): this;
}

export namespace GKCircleObstacle {
	/** The initializer token objects GKCircleObstacle answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { radius: number; };
}

/**
 * @since 10.0
 */
export class GKCoherentNoiseSource extends GKNoiseSource {

	frequency: number;

	lacunarity: number;

	octaveCount: number;

	seed: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GKCoherentNoiseSource.Initializers>);
}

export namespace GKCoherentNoiseSource {
	/** The initializer token objects GKCoherentNoiseSource answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class GKComponent extends NSObject implements NSCopying, NSSecureCoding {

	readonly entity: GKEntity | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, GKComponent.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	didAddToEntity(): void;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	updateWithDeltaTime(seconds: number): void;

	willRemoveFromEntity(): void;
}

export namespace GKComponent {
	/** The initializer token objects GKComponent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 9.0
 */
export class GKComponentSystem<ComponentType> extends NSObject implements NSFastEnumeration {

	static alloc<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static alloc<ComponentType>(): GKComponentSystem<ComponentType>; // inherited from NSObject

	static new<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static new<ComponentType>(): GKComponentSystem<ComponentType>; // inherited from NSObject

	readonly componentClass: typeof NSObject;

	readonly components: NSArray<GKComponent>;
	[index: number]: GKComponent;
	[Symbol.iterator](): Iterator<any>;

	constructor(); // inherited from NSObject

	constructor(o: { componentClass: typeof NSObject; });

	constructor(args: interop.Args<{}, GKComponentSystem.Initializers<ComponentType>>);

	addComponent(component: GKComponent): void;

	addComponentWithEntity(entity: GKEntity): void;

	classForGenericArgumentAtIndex(index: number): typeof NSObject;

	initWithComponentClass(cls: typeof NSObject): this;

	objectAtIndexedSubscript(idx: number): GKComponent;

	removeComponent(component: GKComponent): void;

	removeComponentWithEntity(entity: GKEntity): void;

	updateWithDeltaTime(seconds: number): void;
}

export namespace GKComponentSystem {
	/** The initializer token objects GKComponentSystem answers to, for [interop.initializer.args]. */
	type Initializers<ComponentType> = Record<string, never> | { componentClass: typeof NSObject; };
}

export class GKCompositeBehavior extends GKBehavior {

	static behaviorWithBehaviors(behaviors: NSArray<GKBehavior> | GKBehavior[]): GKCompositeBehavior;

	static behaviorWithBehaviorsAndWeights(behaviors: NSArray<GKBehavior> | GKBehavior[], weights: NSArray<number> | number[]): GKCompositeBehavior;

	static behaviorWithGoalWeight(goal: GKGoal, weight: number): GKCompositeBehavior; // inherited from GKBehavior

	static behaviorWithGoals(goals: NSArray<GKGoal> | GKGoal[]): GKCompositeBehavior; // inherited from GKBehavior

	static behaviorWithGoalsAndWeights(goals: NSArray<GKGoal> | GKGoal[], weights: NSArray<number> | number[]): GKCompositeBehavior; // inherited from GKBehavior

	static behaviorWithWeightedGoals(weightedGoals: NSDictionary<GKGoal, number>): GKCompositeBehavior; // inherited from GKBehavior

	readonly behaviorCount: number;
	[index: number]: GKBehavior;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GKCompositeBehavior.Initializers>);

	objectAtIndexedSubscript(idx: number): GKBehavior;

	objectForKeyedSubscript(behavior: GKBehavior): number;

	removeAllBehaviors(): void;

	removeBehavior(behavior: GKBehavior): void;

	setObjectForKeyedSubscript(weight: number, behavior: GKBehavior): void;

	setWeightForBehavior(weight: number, behavior: GKBehavior): void;

	weightForBehavior(behavior: GKBehavior): number;
}

export namespace GKCompositeBehavior {
	/** The initializer token objects GKCompositeBehavior answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 */
export class GKConstantNoiseSource extends GKNoiseSource {

	static constantNoiseWithValue(value: number): GKConstantNoiseSource;

	value: number;

	constructor(); // inherited from NSObject

	constructor(o: { value: number; });

	constructor(args: interop.Args<{}, GKConstantNoiseSource.Initializers>);

	initWithValue(value: number): this;
}

export namespace GKConstantNoiseSource {
	/** The initializer token objects GKConstantNoiseSource answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { value: number; };
}

/**
 * @since 10.0
 */
export class GKCylindersNoiseSource extends GKNoiseSource {

	static cylindersNoiseWithFrequency(frequency: number): GKCylindersNoiseSource;

	frequency: number;

	constructor(); // inherited from NSObject

	constructor(o: { frequency: number; });

	constructor(args: interop.Args<{}, GKCylindersNoiseSource.Initializers>);

	initWithFrequency(frequency: number): this;
}

export namespace GKCylindersNoiseSource {
	/** The initializer token objects GKCylindersNoiseSource answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { frequency: number; };
}

/**
 * @since 10.0
 */
export class GKDecisionNode extends NSObject {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GKDecisionNode.Initializers>);

	createBranchWithPredicateAttribute(predicate: NSPredicate, attribute: NSObjectProtocol): this;

	createBranchWithValueAttribute(value: number, attribute: NSObjectProtocol): this;

	createBranchWithWeightAttribute(weight: number, attribute: NSObjectProtocol): this;
}

export namespace GKDecisionNode {
	/** The initializer token objects GKDecisionNode answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 */
export class GKDecisionTree extends NSObject implements NSSecureCoding {

	randomSource: GKRandomSource;

	readonly rootNode: GKDecisionNode | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { attribute: NSObjectProtocol; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { examples: NSArray<NSArray<NSObjectProtocol>> | NSArray<NSObjectProtocol>[]; actions: NSArray<NSObjectProtocol> | NSObjectProtocol[]; attributes: NSArray<NSObjectProtocol> | NSObjectProtocol[]; });

	constructor(o: { URL: NSURL; error: NSError | null; });

	constructor(args: interop.Args<{}, GKDecisionTree.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	exportToURLError(url: NSURL, error: NSError | null): boolean;

	findActionForAnswers(answers: NSDictionary<NSObjectProtocol, NSObjectProtocol>): NSObjectProtocol | null;

	initWithAttribute(attribute: NSObjectProtocol): this;

	initWithCoder(coder: NSCoder): this;

	initWithExamplesActionsAttributes(examples: NSArray<NSArray<NSObjectProtocol>> | NSArray<NSObjectProtocol>[], actions: NSArray<NSObjectProtocol> | NSObjectProtocol[], attributes: NSArray<NSObjectProtocol> | NSObjectProtocol[]): this;

	initWithURLError(url: NSURL, error: NSError | null): this;
}

export namespace GKDecisionTree {
	/** The initializer token objects GKDecisionTree answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { attribute: NSObjectProtocol; } | { coder: NSCoder; } | { examples: NSArray<NSArray<NSObjectProtocol>> | NSArray<NSObjectProtocol>[]; actions: NSArray<NSObjectProtocol> | NSObjectProtocol[]; attributes: NSArray<NSObjectProtocol> | NSObjectProtocol[]; } | { URL: NSURL; error: NSError | null; };
}

/**
 * @since 9.0
 */
export class GKEntity extends NSObject implements NSCopying, NSSecureCoding {

	static entity(): GKEntity;

	readonly components: NSArray<GKComponent>;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, GKEntity.Initializers>);

	addComponent(component: GKComponent): void;

	componentForClass(componentClass: typeof NSObject): GKComponent | null;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	removeComponentForClass(componentClass: typeof NSObject): void;

	updateWithDeltaTime(seconds: number): void;
}

export namespace GKEntity {
	/** The initializer token objects GKEntity answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export interface GKGameModel extends NSCopying, NSObjectProtocol {

	activePlayer: GKGameModelPlayer | null;

	players: NSArray<GKGameModelPlayer> | null;

	applyGameModelUpdate(gameModelUpdate: GKGameModelUpdate): void;

	gameModelUpdatesForPlayer(player: GKGameModelPlayer): NSArray<GKGameModelUpdate> | null;

	isLossForPlayer?(player: GKGameModelPlayer): boolean;

	isWinForPlayer?(player: GKGameModelPlayer): boolean;

	scoreForPlayer?(player: GKGameModelPlayer): number;

	setGameModel(gameModel: GKGameModel): void;

	unapplyGameModelUpdate?(gameModelUpdate: GKGameModelUpdate): void;
}
export var GKGameModel: {

	prototype: GKGameModel;
};

export var GKGameModelMaxScore: number;

export var GKGameModelMinScore: number;

export interface GKGameModelPlayer extends NSObjectProtocol {

	playerId: number;
}
export var GKGameModelPlayer: {

	prototype: GKGameModelPlayer;
};

export interface GKGameModelUpdate extends NSObjectProtocol {

	value: number;
}
export var GKGameModelUpdate: {

	prototype: GKGameModelUpdate;
};

/**
 * @since 9.0
 */
export class GKGaussianDistribution extends GKRandomDistribution {

	static d20(): GKGaussianDistribution; // inherited from GKRandomDistribution

	static d6(): GKGaussianDistribution; // inherited from GKRandomDistribution

	static distributionForDieWithSideCount(sideCount: number): GKGaussianDistribution; // inherited from GKRandomDistribution

	static distributionWithLowestValueHighestValue(lowestInclusive: number, highestInclusive: number): GKGaussianDistribution; // inherited from GKRandomDistribution

	readonly deviation: number;

	readonly mean: number;

	constructor(); // inherited from NSObject

	constructor(o: { randomSource: GKRandom; lowestValue: number; highestValue: number; }); // inherited from GKRandomDistribution

	constructor(o: { randomSource: GKRandom; mean: number; deviation: number; });

	constructor(args: interop.Args<{}, GKGaussianDistribution.Initializers>);

	initWithRandomSourceMeanDeviation(source: GKRandom, mean: number, deviation: number): this;
}

export namespace GKGaussianDistribution {
	/** The initializer token objects GKGaussianDistribution answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { randomSource: GKRandom; lowestValue: number; highestValue: number; } | { randomSource: GKRandom; mean: number; deviation: number; };
}

/**
 * @since 9.0
 */
export class GKGoal extends NSObject implements NSCopying {

	static goalToAlignWithAgentsMaxDistanceMaxAngle(agents: NSArray<GKAgent> | GKAgent[], maxDistance: number, maxAngle: number): GKGoal;

	static goalToAvoidAgentsMaxPredictionTime(agents: NSArray<GKAgent> | GKAgent[], maxPredictionTime: number): GKGoal;

	static goalToAvoidObstaclesMaxPredictionTime(obstacles: NSArray<GKObstacle> | GKObstacle[], maxPredictionTime: number): GKGoal;

	static goalToCohereWithAgentsMaxDistanceMaxAngle(agents: NSArray<GKAgent> | GKAgent[], maxDistance: number, maxAngle: number): GKGoal;

	static goalToFleeAgent(agent: GKAgent): GKGoal;

	static goalToFollowPathMaxPredictionTimeForward(path: GKPath, maxPredictionTime: number, forward: boolean): GKGoal;

	static goalToInterceptAgentMaxPredictionTime(target: GKAgent, maxPredictionTime: number): GKGoal;

	static goalToReachTargetSpeed(targetSpeed: number): GKGoal;

	static goalToSeekAgent(agent: GKAgent): GKGoal;

	static goalToSeparateFromAgentsMaxDistanceMaxAngle(agents: NSArray<GKAgent> | GKAgent[], maxDistance: number, maxAngle: number): GKGoal;

	static goalToStayOnPathMaxPredictionTime(path: GKPath, maxPredictionTime: number): GKGoal;

	static goalToWander(speed: number): GKGoal;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GKGoal.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace GKGoal {
	/** The initializer token objects GKGoal answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class GKGraph extends NSObject implements NSCopying, NSSecureCoding {

	static graphWithNodes(nodes: NSArray<GKGraphNode> | GKGraphNode[]): GKGraph;

	readonly nodes: NSArray<GKGraphNode> | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { nodes: NSArray<GKGraphNode> | GKGraphNode[]; });

	constructor(args: interop.Args<{}, GKGraph.Initializers>);

	addNodes(nodes: NSArray<GKGraphNode> | GKGraphNode[]): void;

	connectNodeToLowestCostNodeBidirectional(node: GKGraphNode, bidirectional: boolean): void;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	findPathFromNodeToNode(startNode: GKGraphNode, endNode: GKGraphNode): NSArray<GKGraphNode>;

	initWithCoder(coder: NSCoder): this;

	initWithNodes(nodes: NSArray<GKGraphNode> | GKGraphNode[]): this;

	removeNodes(nodes: NSArray<GKGraphNode> | GKGraphNode[]): void;
}

export namespace GKGraph {
	/** The initializer token objects GKGraph answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { nodes: NSArray<GKGraphNode> | GKGraphNode[]; };
}

/**
 * @since 9.0
 */
export class GKGraphNode extends NSObject implements NSSecureCoding {

	readonly connectedNodes: NSArray<GKGraphNode>;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, GKGraphNode.Initializers>);

	addConnectionsToNodesBidirectional(nodes: NSArray<GKGraphNode> | GKGraphNode[], bidirectional: boolean): void;

	costToNode(node: GKGraphNode): number;

	encodeWithCoder(coder: NSCoder): void;

	estimatedCostToNode(node: GKGraphNode): number;

	findPathFromNode(startNode: GKGraphNode): NSArray<GKGraphNode>;

	findPathToNode(goalNode: GKGraphNode): NSArray<GKGraphNode>;

	initWithCoder(coder: NSCoder): this;

	removeConnectionsToNodesBidirectional(nodes: NSArray<GKGraphNode> | GKGraphNode[], bidirectional: boolean): void;
}

export namespace GKGraphNode {
	/** The initializer token objects GKGraphNode answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 9.0
 */
export class GKGraphNode2D extends GKGraphNode {

	static nodeWithPoint(point: interop.Reference<number>): GKGraphNode2D;

	position: interop.Reference<number>;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { point: interop.Reference<number>; });

	constructor(args: interop.Args<{}, GKGraphNode2D.Initializers>);

	initWithPoint(point: interop.Reference<number>): this;
}

export namespace GKGraphNode2D {
	/** The initializer token objects GKGraphNode2D answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { point: interop.Reference<number>; };
}

/**
 * @since 10.0
 */
export class GKGraphNode3D extends GKGraphNode {

	static nodeWithPoint(point: interop.Reference<number>): GKGraphNode3D;

	position: interop.Reference<number>;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { point: interop.Reference<number>; });

	constructor(args: interop.Args<{}, GKGraphNode3D.Initializers>);

	initWithPoint(point: interop.Reference<number>): this;
}

export namespace GKGraphNode3D {
	/** The initializer token objects GKGraphNode3D answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { point: interop.Reference<number>; };
}

/**
 * @since 9.0
 */
export class GKGridGraph<NodeType> extends GKGraph {

	static alloc<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static alloc<NodeType>(): GKGridGraph<NodeType>; // inherited from NSObject

	static graphFromGridStartingAtWidthHeightDiagonalsAllowed<NodeType>(position: interop.Reference<number>, width: number, height: number, diagonalsAllowed: boolean): GKGridGraph<NodeType>;

	static graphFromGridStartingAtWidthHeightDiagonalsAllowedNodeClass<NodeType>(position: interop.Reference<number>, width: number, height: number, diagonalsAllowed: boolean, nodeClass: typeof NSObject): GKGridGraph<NodeType>;

	static graphWithNodes<NodeType>(nodes: NSArray<GKGraphNode> | GKGraphNode[]): GKGridGraph<NodeType>; // inherited from GKGraph

	static new<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static new<NodeType>(): GKGridGraph<NodeType>; // inherited from NSObject

	readonly diagonalsAllowed: boolean;

	readonly gridHeight: number;

	readonly gridOrigin: interop.Reference<number>;

	readonly gridWidth: number;

	constructor(); // inherited from NSObject

	constructor(o: { fromGridStartingAt: interop.Reference<number>; width: number; height: number; diagonalsAllowed: boolean; });

	constructor(o: { fromGridStartingAt: interop.Reference<number>; width: number; height: number; diagonalsAllowed: boolean; nodeClass: typeof NSObject; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { nodes: NSArray<GKGraphNode> | GKGraphNode[]; }); // inherited from GKGraph

	constructor(args: interop.Args<{}, GKGridGraph.Initializers<NodeType>>);

	classForGenericArgumentAtIndex(index: number): typeof NSObject;

	connectNodeToAdjacentNodes(node: GKGridGraphNode): void;

	initFromGridStartingAtWidthHeightDiagonalsAllowed(position: interop.Reference<number>, width: number, height: number, diagonalsAllowed: boolean): this;

	initFromGridStartingAtWidthHeightDiagonalsAllowedNodeClass(position: interop.Reference<number>, width: number, height: number, diagonalsAllowed: boolean, nodeClass: typeof NSObject): this;

	nodeAtGridPosition(position: interop.Reference<number>): GKGridGraphNode | null;
}

export namespace GKGridGraph {
	/** The initializer token objects GKGridGraph answers to, for [interop.initializer.args]. */
	type Initializers<NodeType> = Record<string, never> | { fromGridStartingAt: interop.Reference<number>; width: number; height: number; diagonalsAllowed: boolean; } | { fromGridStartingAt: interop.Reference<number>; width: number; height: number; diagonalsAllowed: boolean; nodeClass: typeof NSObject; } | { coder: NSCoder; } | { nodes: NSArray<GKGraphNode> | GKGraphNode[]; };
}

/**
 * @since 9.0
 */
export class GKGridGraphNode extends GKGraphNode {

	static nodeWithGridPosition(gridPosition: interop.Reference<number>): GKGridGraphNode;

	readonly gridPosition: interop.Reference<number>;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { gridPosition: interop.Reference<number>; });

	constructor(args: interop.Args<{}, GKGridGraphNode.Initializers>);

	initWithGridPosition(gridPosition: interop.Reference<number>): this;
}

export namespace GKGridGraphNode {
	/** The initializer token objects GKGridGraphNode answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { gridPosition: interop.Reference<number>; };
}

/**
 * @since 9.0
 */
export class GKLinearCongruentialRandomSource extends GKRandomSource {

	seed: number;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { seed: number; });

	constructor(args: interop.Args<{}, GKLinearCongruentialRandomSource.Initializers>);

	initWithSeed(seed: number): this;
}

export namespace GKLinearCongruentialRandomSource {
	/** The initializer token objects GKLinearCongruentialRandomSource answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { seed: number; };
}

/**
 * @since 9.0
 */
export class GKMersenneTwisterRandomSource extends GKRandomSource {

	seed: number;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { seed: number; });

	constructor(args: interop.Args<{}, GKMersenneTwisterRandomSource.Initializers>);

	initWithSeed(seed: number): this;
}

export namespace GKMersenneTwisterRandomSource {
	/** The initializer token objects GKMersenneTwisterRandomSource answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { seed: number; };
}

/**
 * @since 10.0
 */
export class GKMeshGraph<NodeType> extends GKGraph {

	static alloc<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static alloc<NodeType>(): GKMeshGraph<NodeType>; // inherited from NSObject

	static graphWithBufferRadiusMinCoordinateMaxCoordinate<NodeType>(bufferRadius: number, min: interop.Reference<number>, max: interop.Reference<number>): GKMeshGraph<NodeType>;

	static graphWithBufferRadiusMinCoordinateMaxCoordinateNodeClass<NodeType>(bufferRadius: number, min: interop.Reference<number>, max: interop.Reference<number>, nodeClass: typeof NSObject): GKMeshGraph<NodeType>;

	static graphWithNodes<NodeType>(nodes: NSArray<GKGraphNode> | GKGraphNode[]): GKMeshGraph<NodeType>; // inherited from GKGraph

	static new<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static new<NodeType>(): GKMeshGraph<NodeType>; // inherited from NSObject

	readonly bufferRadius: number;

	readonly obstacles: NSArray<GKPolygonObstacle>;

	readonly triangleCount: number;

	triangulationMode: GKMeshGraphTriangulationMode;

	constructor(); // inherited from NSObject

	constructor(o: { bufferRadius: number; minCoordinate: interop.Reference<number>; maxCoordinate: interop.Reference<number>; });

	constructor(o: { bufferRadius: number; minCoordinate: interop.Reference<number>; maxCoordinate: interop.Reference<number>; nodeClass: typeof NSObject; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { nodes: NSArray<GKGraphNode> | GKGraphNode[]; }); // inherited from GKGraph

	constructor(args: interop.Args<{}, GKMeshGraph.Initializers<NodeType>>);

	addObstacles(obstacles: NSArray<GKPolygonObstacle> | GKPolygonObstacle[]): void;

	classForGenericArgumentAtIndex(index: number): typeof NSObject;

	connectNodeUsingObstacles(node: GKGraphNode2D): void;

	initWithBufferRadiusMinCoordinateMaxCoordinate(bufferRadius: number, min: interop.Reference<number>, max: interop.Reference<number>): this;

	initWithBufferRadiusMinCoordinateMaxCoordinateNodeClass(bufferRadius: number, min: interop.Reference<number>, max: interop.Reference<number>, nodeClass: typeof NSObject): this;

	removeObstacles(obstacles: NSArray<GKPolygonObstacle> | GKPolygonObstacle[]): void;

	triangleAtIndex(index: number): GKTriangle;

	triangulate(): void;
}

export namespace GKMeshGraph {
	/** The initializer token objects GKMeshGraph answers to, for [interop.initializer.args]. */
	type Initializers<NodeType> = Record<string, never> | { bufferRadius: number; minCoordinate: interop.Reference<number>; maxCoordinate: interop.Reference<number>; } | { bufferRadius: number; minCoordinate: interop.Reference<number>; maxCoordinate: interop.Reference<number>; nodeClass: typeof NSObject; } | { coder: NSCoder; } | { nodes: NSArray<GKGraphNode> | GKGraphNode[]; };
}

export const enum GKMeshGraphTriangulationMode {

	Vertices = 1,

	Centers = 2,

	EdgeMidpoints = 4
}

/**
 * @since 9.0
 */
export class GKMinmaxStrategist extends NSObject implements GKStrategist {

	maxLookAheadDepth: number;

	gameModel: GKGameModel | null; // inherited from GKStrategist

	randomSource: GKRandom | null; // inherited from GKStrategist

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GKMinmaxStrategist.Initializers>);

	bestMoveForActivePlayer(): GKGameModelUpdate | null;

	bestMoveForPlayer(player: GKGameModelPlayer): GKGameModelUpdate | null;

	randomMoveForPlayerFromNumberOfBestMoves(player: GKGameModelPlayer, numMovesToConsider: number): GKGameModelUpdate | null;
}

export namespace GKMinmaxStrategist {
	/** The initializer token objects GKMinmaxStrategist answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 */
export class GKMonteCarloStrategist extends NSObject implements GKStrategist {

	budget: number;

	explorationParameter: number;

	gameModel: GKGameModel | null; // inherited from GKStrategist

	randomSource: GKRandom | null; // inherited from GKStrategist

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GKMonteCarloStrategist.Initializers>);

	bestMoveForActivePlayer(): GKGameModelUpdate | null;
}

export namespace GKMonteCarloStrategist {
	/** The initializer token objects GKMonteCarloStrategist answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class GKNSPredicateRule extends GKRule {

	static ruleWithBlockPredicateAction(predicate: (p1: GKRuleSystem) => boolean, action: (p1: GKRuleSystem) => void): GKNSPredicateRule; // inherited from GKRule

	static ruleWithPredicateAssertingFactGrade(predicate: NSPredicate, fact: NSObjectProtocol, grade: number): GKNSPredicateRule; // inherited from GKRule

	static ruleWithPredicateRetractingFactGrade(predicate: NSPredicate, fact: NSObjectProtocol, grade: number): GKNSPredicateRule; // inherited from GKRule

	readonly predicate: NSPredicate;

	constructor(); // inherited from NSObject

	constructor(o: { predicate: NSPredicate; });

	constructor(args: interop.Args<{}, GKNSPredicateRule.Initializers>);

	initWithPredicate(predicate: NSPredicate): this;
}

export namespace GKNSPredicateRule {
	/** The initializer token objects GKNSPredicateRule answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { predicate: NSPredicate; };
}

/**
 * @since 10.0
 */
export class GKNoise extends NSObject {

	static noiseWithComponentNoisesSelectionNoise(noises: NSArray<GKNoise> | GKNoise[], selectionNoise: GKNoise): GKNoise;

	static noiseWithComponentNoisesSelectionNoiseComponentBoundariesBoundaryBlendDistances(noises: NSArray<GKNoise> | GKNoise[], selectionNoise: GKNoise, componentBoundaries: NSArray<number> | number[], blendDistances: NSArray<number> | number[]): GKNoise;

	static noiseWithNoiseSource(noiseSource: GKNoiseSource): GKNoise;

	static noiseWithNoiseSourceGradientColors(noiseSource: GKNoiseSource, gradientColors: NSDictionary<number, UIColor>): GKNoise;

	gradientColors: NSDictionary<number, UIColor>;

	constructor(); // inherited from NSObject

	constructor(o: { noiseSource: GKNoiseSource; });

	constructor(o: { noiseSource: GKNoiseSource; gradientColors: NSDictionary<number, UIColor>; });

	constructor(args: interop.Args<{}, GKNoise.Initializers>);

	addWithNoise(noise: GKNoise): void;

	applyAbsoluteValue(): void;

	applyTurbulenceWithFrequencyPowerRoughnessSeed(frequency: number, power: number, roughness: number, seed: number): void;

	clampWithLowerBoundUpperBound(lowerBound: number, upperBound: number): void;

	displaceXWithNoiseYWithNoiseZWithNoise(xDisplacementNoise: GKNoise, yDisplacementNoise: GKNoise, zDisplacementNoise: GKNoise): void;

	initWithNoiseSource(noiseSource: GKNoiseSource): this;

	initWithNoiseSourceGradientColors(noiseSource: GKNoiseSource, gradientColors: NSDictionary<number, UIColor>): this;

	invert(): void;

	maximumWithNoise(noise: GKNoise): void;

	minimumWithNoise(noise: GKNoise): void;

	moveBy(delta: interop.Reference<number>): void;

	multiplyWithNoise(noise: GKNoise): void;

	raiseToPower(power: number): void;

	raiseToPowerWithNoise(noise: GKNoise): void;

	remapValuesToCurveWithControlPoints(controlPoints: NSDictionary<number, number>): void;

	remapValuesToTerracesWithPeaksTerracesInverted(peakInputValues: NSArray<number> | number[], inverted: boolean): void;

	rotateBy(radians: interop.Reference<number>): void;

	scaleBy(factor: interop.Reference<number>): void;

	valueAtPosition(position: interop.Reference<number>): number;
}

export namespace GKNoise {
	/** The initializer token objects GKNoise answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { noiseSource: GKNoiseSource; } | { noiseSource: GKNoiseSource; gradientColors: NSDictionary<number, UIColor>; };
}

/**
 * @since 10.0
 */
export class GKNoiseMap extends NSObject {

	static noiseMapWithNoise(noise: GKNoise): GKNoiseMap;

	static noiseMapWithNoiseSizeOriginSampleCountSeamless(noise: GKNoise, size: interop.Reference<number>, origin: interop.Reference<number>, sampleCount: interop.Reference<number>, seamless: boolean): GKNoiseMap;

	readonly origin: interop.Reference<number>;

	readonly sampleCount: interop.Reference<number>;

	readonly seamless: boolean;

	readonly size: interop.Reference<number>;

	constructor(); // inherited from NSObject

	constructor(o: { noise: GKNoise; });

	constructor(o: { noise: GKNoise; size: interop.Reference<number>; origin: interop.Reference<number>; sampleCount: interop.Reference<number>; seamless: boolean; });

	constructor(args: interop.Args<{}, GKNoiseMap.Initializers>);

	initWithNoise(noise: GKNoise): this;

	initWithNoiseSizeOriginSampleCountSeamless(noise: GKNoise, size: interop.Reference<number>, origin: interop.Reference<number>, sampleCount: interop.Reference<number>, seamless: boolean): this;

	interpolatedValueAtPosition(position: interop.Reference<number>): number;

	setValueAtPosition(value: number, position: interop.Reference<number>): void;

	valueAtPosition(position: interop.Reference<number>): number;
}

export namespace GKNoiseMap {
	/** The initializer token objects GKNoiseMap answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { noise: GKNoise; } | { noise: GKNoise; size: interop.Reference<number>; origin: interop.Reference<number>; sampleCount: interop.Reference<number>; seamless: boolean; };
}

/**
 * @since 10.0
 */
export class GKNoiseSource extends NSObject {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GKNoiseSource.Initializers>);
}

export namespace GKNoiseSource {
	/** The initializer token objects GKNoiseSource answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class GKObstacle extends NSObject {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GKObstacle.Initializers>);
}

export namespace GKObstacle {
	/** The initializer token objects GKObstacle answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class GKObstacleGraph<NodeType> extends GKGraph {

	static alloc<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static alloc<NodeType>(): GKObstacleGraph<NodeType>; // inherited from NSObject

	static graphWithNodes<NodeType>(nodes: NSArray<GKGraphNode> | GKGraphNode[]): GKObstacleGraph<NodeType>; // inherited from GKGraph

	static graphWithObstaclesBufferRadius<NodeType>(obstacles: NSArray<GKPolygonObstacle> | GKPolygonObstacle[], bufferRadius: number): GKObstacleGraph<NodeType>;

	static graphWithObstaclesBufferRadiusNodeClass<NodeType>(obstacles: NSArray<GKPolygonObstacle> | GKPolygonObstacle[], bufferRadius: number, nodeClass: typeof NSObject): GKObstacleGraph<NodeType>;

	static new<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static new<NodeType>(): GKObstacleGraph<NodeType>; // inherited from NSObject

	readonly bufferRadius: number;

	readonly obstacles: NSArray<GKPolygonObstacle>;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { nodes: NSArray<GKGraphNode> | GKGraphNode[]; }); // inherited from GKGraph

	constructor(o: { obstacles: NSArray<GKPolygonObstacle> | GKPolygonObstacle[]; bufferRadius: number; });

	constructor(o: { obstacles: NSArray<GKPolygonObstacle> | GKPolygonObstacle[]; bufferRadius: number; nodeClass: typeof NSObject; });

	constructor(args: interop.Args<{}, GKObstacleGraph.Initializers<NodeType>>);

	addObstacles(obstacles: NSArray<GKPolygonObstacle> | GKPolygonObstacle[]): void;

	classForGenericArgumentAtIndex(index: number): typeof NSObject;

	connectNodeUsingObstacles(node: GKGraphNode2D): void;

	connectNodeUsingObstaclesIgnoringBufferRadiusOfObstacles(node: GKGraphNode2D, obstaclesBufferRadiusToIgnore: NSArray<GKPolygonObstacle> | GKPolygonObstacle[]): void;

	connectNodeUsingObstaclesIgnoringObstacles(node: GKGraphNode2D, obstaclesToIgnore: NSArray<GKPolygonObstacle> | GKPolygonObstacle[]): void;

	initWithObstaclesBufferRadius(obstacles: NSArray<GKPolygonObstacle> | GKPolygonObstacle[], bufferRadius: number): this;

	initWithObstaclesBufferRadiusNodeClass(obstacles: NSArray<GKPolygonObstacle> | GKPolygonObstacle[], bufferRadius: number, nodeClass: typeof NSObject): this;

	isConnectionLockedFromNodeToNode(startNode: GKGraphNode2D, endNode: GKGraphNode2D): boolean;

	lockConnectionFromNodeToNode(startNode: GKGraphNode2D, endNode: GKGraphNode2D): void;

	nodesForObstacle(obstacle: GKPolygonObstacle): NSArray<GKGraphNode2D>;

	removeAllObstacles(): void;

	removeObstacles(obstacles: NSArray<GKPolygonObstacle> | GKPolygonObstacle[]): void;

	unlockConnectionFromNodeToNode(startNode: GKGraphNode2D, endNode: GKGraphNode2D): void;
}

export namespace GKObstacleGraph {
	/** The initializer token objects GKObstacleGraph answers to, for [interop.initializer.args]. */
	type Initializers<NodeType> = Record<string, never> | { coder: NSCoder; } | { nodes: NSArray<GKGraphNode> | GKGraphNode[]; } | { obstacles: NSArray<GKPolygonObstacle> | GKPolygonObstacle[]; bufferRadius: number; } | { obstacles: NSArray<GKPolygonObstacle> | GKPolygonObstacle[]; bufferRadius: number; nodeClass: typeof NSObject; };
}

/**
 * @since 10.0
 */
export class GKOctree<ElementType> extends NSObject {

	static alloc<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static alloc<ElementType>(): GKOctree<ElementType>; // inherited from NSObject

	static new<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static new<ElementType>(): GKOctree<ElementType>; // inherited from NSObject

	static octreeWithBoundingBoxMinimumCellSize<ElementType>(box: GKBox, minCellSize: number): GKOctree<ElementType>;

	constructor(); // inherited from NSObject

	constructor(o: { boundingBox: GKBox; minimumCellSize: number; });

	constructor(args: interop.Args<{}, GKOctree.Initializers<ElementType>>);

	addElementWithBox(element: NSObject, box: GKBox): GKOctreeNode;

	addElementWithPoint(element: NSObject, point: interop.Reference<number>): GKOctreeNode;

	elementsAtPoint(point: interop.Reference<number>): NSArray<NSObject>;

	elementsInBox(box: GKBox): NSArray<NSObject>;

	initWithBoundingBoxMinimumCellSize(box: GKBox, minCellSize: number): this;

	removeElement(element: NSObject): boolean;

	removeElementWithNode(element: NSObject, node: GKOctreeNode): boolean;
}

export namespace GKOctree {
	/** The initializer token objects GKOctree answers to, for [interop.initializer.args]. */
	type Initializers<ElementType> = Record<string, never> | { boundingBox: GKBox; minimumCellSize: number; };
}

/**
 * @since 10.0
 */
export class GKOctreeNode extends NSObject {

	readonly box: GKBox;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GKOctreeNode.Initializers>);
}

export namespace GKOctreeNode {
	/** The initializer token objects GKOctreeNode answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class GKPath extends NSObject {

	/**
	 * @since 10.0
	 */
	static pathWithFloat3PointsCountRadiusCyclical(points: interop.Pointer | interop.Reference<interop.Reference<number>> | ArrayBufferLike | ArrayBufferView, count: number, radius: number, cyclical: boolean): GKPath;

	static pathWithGraphNodesRadius(graphNodes: NSArray<GKGraphNode> | GKGraphNode[], radius: number): GKPath;

	static pathWithPointsCountRadiusCyclical(points: interop.Pointer | interop.Reference<interop.Reference<number>> | ArrayBufferLike | ArrayBufferView, count: number, radius: number, cyclical: boolean): GKPath;

	cyclical: boolean;

	readonly numPoints: number;

	radius: number;

	constructor(); // inherited from NSObject

	/**
	 * @since 10.0
	 */
	constructor(o: { float3Points: interop.Pointer | interop.Reference<interop.Reference<number>> | ArrayBufferLike | ArrayBufferView; count: number; radius: number; cyclical: boolean; });

	constructor(o: { graphNodes: NSArray<GKGraphNode> | GKGraphNode[]; radius: number; });

	constructor(o: { points: interop.Pointer | interop.Reference<interop.Reference<number>> | ArrayBufferLike | ArrayBufferView; count: number; radius: number; cyclical: boolean; });

	constructor(args: interop.Args<{}, GKPath.Initializers>);

	/**
	 * @since 10.0
	 */
	float2AtIndex(index: number): interop.Reference<number>;

	/**
	 * @since 10.0
	 */
	float3AtIndex(index: number): interop.Reference<number>;

	/**
	 * @since 10.0
	 */
	initWithFloat3PointsCountRadiusCyclical(points: interop.Pointer | interop.Reference<interop.Reference<number>> | ArrayBufferLike | ArrayBufferView, count: number, radius: number, cyclical: boolean): this;

	initWithGraphNodesRadius(graphNodes: NSArray<GKGraphNode> | GKGraphNode[], radius: number): this;

	initWithPointsCountRadiusCyclical(points: interop.Pointer | interop.Reference<interop.Reference<number>> | ArrayBufferLike | ArrayBufferView, count: number, radius: number, cyclical: boolean): this;

	/**
	 * @since 9.0
	 * @deprecated 10.0
	 */
	pointAtIndex(index: number): interop.Reference<number>;
}

export namespace GKPath {
	/** The initializer token objects GKPath answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { float3Points: interop.Pointer | interop.Reference<interop.Reference<number>> | ArrayBufferLike | ArrayBufferView; count: number; radius: number; cyclical: boolean; } | { graphNodes: NSArray<GKGraphNode> | GKGraphNode[]; radius: number; } | { points: interop.Pointer | interop.Reference<interop.Reference<number>> | ArrayBufferLike | ArrayBufferView; count: number; radius: number; cyclical: boolean; };
}

/**
 * @since 10.0
 */
export class GKPerlinNoiseSource extends GKCoherentNoiseSource {

	static perlinNoiseSourceWithFrequencyOctaveCountPersistenceLacunaritySeed(frequency: number, octaveCount: number, persistence: number, lacunarity: number, seed: number): GKPerlinNoiseSource;

	persistence: number;

	constructor(); // inherited from NSObject

	constructor(o: { frequency: number; octaveCount: number; persistence: number; lacunarity: number; seed: number; });

	constructor(args: interop.Args<{}, GKPerlinNoiseSource.Initializers>);

	initWithFrequencyOctaveCountPersistenceLacunaritySeed(frequency: number, octaveCount: number, persistence: number, lacunarity: number, seed: number): this;
}

export namespace GKPerlinNoiseSource {
	/** The initializer token objects GKPerlinNoiseSource answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { frequency: number; octaveCount: number; persistence: number; lacunarity: number; seed: number; };
}

/**
 * @since 9.0
 */
export class GKPolygonObstacle extends GKObstacle implements NSSecureCoding {

	static obstacleWithPointsCount(points: interop.Pointer | interop.Reference<interop.Reference<number>> | ArrayBufferLike | ArrayBufferView, numPoints: number): GKPolygonObstacle;

	readonly vertexCount: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { points: interop.Pointer | interop.Reference<interop.Reference<number>> | ArrayBufferLike | ArrayBufferView; count: number; });

	constructor(args: interop.Args<{}, GKPolygonObstacle.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithPointsCount(points: interop.Pointer | interop.Reference<interop.Reference<number>> | ArrayBufferLike | ArrayBufferView, numPoints: number): this;

	vertexAtIndex(index: number): interop.Reference<number>;
}

export namespace GKPolygonObstacle {
	/** The initializer token objects GKPolygonObstacle answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { points: interop.Pointer | interop.Reference<interop.Reference<number>> | ArrayBufferLike | ArrayBufferView; count: number; };
}

export interface GKQuad {
	quadMin: interop.Reference<number>;
	quadMax: interop.Reference<number>;
}
export var GKQuad: interop.StructType<GKQuad>;

/**
 * @since 10.0
 */
export class GKQuadtree<ElementType> extends NSObject {

	static alloc<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static alloc<ElementType>(): GKQuadtree<ElementType>; // inherited from NSObject

	static new<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static new<ElementType>(): GKQuadtree<ElementType>; // inherited from NSObject

	static quadtreeWithBoundingQuadMinimumCellSize<ElementType>(quad: GKQuad, minCellSize: number): GKQuadtree<ElementType>;

	constructor(); // inherited from NSObject

	constructor(o: { boundingQuad: GKQuad; minimumCellSize: number; });

	constructor(args: interop.Args<{}, GKQuadtree.Initializers<ElementType>>);

	addElementWithPoint(element: NSObject, point: interop.Reference<number>): GKQuadtreeNode;

	addElementWithQuad(element: NSObject, quad: GKQuad): GKQuadtreeNode;

	elementsAtPoint(point: interop.Reference<number>): NSArray<NSObject>;

	elementsInQuad(quad: GKQuad): NSArray<NSObject>;

	initWithBoundingQuadMinimumCellSize(quad: GKQuad, minCellSize: number): this;

	removeElement(element: NSObject): boolean;

	removeElementWithNode(data: NSObject, node: GKQuadtreeNode): boolean;
}

export namespace GKQuadtree {
	/** The initializer token objects GKQuadtree answers to, for [interop.initializer.args]. */
	type Initializers<ElementType> = Record<string, never> | { boundingQuad: GKQuad; minimumCellSize: number; };
}

/**
 * @since 10.0
 */
export class GKQuadtreeNode extends NSObject {

	readonly quad: GKQuad;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GKQuadtreeNode.Initializers>);
}

export namespace GKQuadtreeNode {
	/** The initializer token objects GKQuadtreeNode answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 */
export class GKRTree<ElementType> extends NSObject {

	static alloc<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static alloc<ElementType>(): GKRTree<ElementType>; // inherited from NSObject

	static new<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static new<ElementType>(): GKRTree<ElementType>; // inherited from NSObject

	static treeWithMaxNumberOfChildren<ElementType>(maxNumberOfChildren: number): GKRTree<ElementType>;

	queryReserve: number;

	constructor(); // inherited from NSObject

	constructor(o: { maxNumberOfChildren: number; });

	constructor(args: interop.Args<{}, GKRTree.Initializers<ElementType>>);

	addElementBoundingRectMinBoundingRectMaxSplitStrategy(element: NSObject, boundingRectMin: interop.Reference<number>, boundingRectMax: interop.Reference<number>, splitStrategy: GKRTreeSplitStrategy): void;

	elementsInBoundingRectMinRectMax(rectMin: interop.Reference<number>, rectMax: interop.Reference<number>): NSArray<NSObject>;

	initWithMaxNumberOfChildren(maxNumberOfChildren: number): this;

	removeElementBoundingRectMinBoundingRectMax(element: NSObject, boundingRectMin: interop.Reference<number>, boundingRectMax: interop.Reference<number>): void;
}

export namespace GKRTree {
	/** The initializer token objects GKRTree answers to, for [interop.initializer.args]. */
	type Initializers<ElementType> = Record<string, never> | { maxNumberOfChildren: number; };
}

export const enum GKRTreeSplitStrategy {

	Halve = 0,

	Linear = 1,

	Quadratic = 2,

	ReduceOverlap = 3
}

export interface GKRandom {

	nextBool(): boolean;

	nextInt(): number;

	nextIntWithUpperBound(upperBound: number): number;

	nextUniform(): number;
}
export var GKRandom: {

	prototype: GKRandom;
};

/**
 * @since 9.0
 */
export class GKRandomDistribution extends NSObject implements GKRandom {

	static d20(): GKRandomDistribution;

	static d6(): GKRandomDistribution;

	static distributionForDieWithSideCount(sideCount: number): GKRandomDistribution;

	static distributionWithLowestValueHighestValue(lowestInclusive: number, highestInclusive: number): GKRandomDistribution;

	readonly highestValue: number;

	readonly lowestValue: number;

	readonly numberOfPossibleOutcomes: number;

	constructor(); // inherited from NSObject

	constructor(o: { randomSource: GKRandom; lowestValue: number; highestValue: number; });

	constructor(args: interop.Args<{}, GKRandomDistribution.Initializers>);

	initWithRandomSourceLowestValueHighestValue(source: GKRandom, lowestInclusive: number, highestInclusive: number): this;

	nextBool(): boolean;

	nextInt(): number;

	nextIntWithUpperBound(upperBound: number): number;

	nextUniform(): number;
}

export namespace GKRandomDistribution {
	/** The initializer token objects GKRandomDistribution answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { randomSource: GKRandom; lowestValue: number; highestValue: number; };
}

/**
 * @since 9.0
 */
export class GKRandomSource extends NSObject implements GKRandom, NSCopying, NSSecureCoding {

	static sharedRandom(): GKRandomSource;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, GKRandomSource.Initializers>);

	arrayByShufflingObjectsInArray(array: NSArray<any> | any[]): NSArray<any>;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	nextBool(): boolean;

	nextInt(): number;

	nextIntWithUpperBound(upperBound: number): number;

	nextUniform(): number;
}

export namespace GKRandomSource {
	/** The initializer token objects GKRandomSource answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export class GKRidgedNoiseSource extends GKCoherentNoiseSource {

	static ridgedNoiseSourceWithFrequencyOctaveCountLacunaritySeed(frequency: number, octaveCount: number, lacunarity: number, seed: number): GKRidgedNoiseSource;

	constructor(); // inherited from NSObject

	constructor(o: { frequency: number; octaveCount: number; lacunarity: number; seed: number; });

	constructor(args: interop.Args<{}, GKRidgedNoiseSource.Initializers>);

	initWithFrequencyOctaveCountLacunaritySeed(frequency: number, octaveCount: number, lacunarity: number, seed: number): this;
}

export namespace GKRidgedNoiseSource {
	/** The initializer token objects GKRidgedNoiseSource answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { frequency: number; octaveCount: number; lacunarity: number; seed: number; };
}

/**
 * @since 9.0
 */
export class GKRule extends NSObject {

	static ruleWithBlockPredicateAction(predicate: (p1: GKRuleSystem) => boolean, action: (p1: GKRuleSystem) => void): GKRule;

	static ruleWithPredicateAssertingFactGrade(predicate: NSPredicate, fact: NSObjectProtocol, grade: number): GKRule;

	static ruleWithPredicateRetractingFactGrade(predicate: NSPredicate, fact: NSObjectProtocol, grade: number): GKRule;

	salience: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GKRule.Initializers>);

	evaluatePredicateWithSystem(system: GKRuleSystem): boolean;

	performActionWithSystem(system: GKRuleSystem): void;
}

export namespace GKRule {
	/** The initializer token objects GKRule answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class GKRuleSystem extends NSObject {

	readonly agenda: NSArray<GKRule>;

	readonly executed: NSArray<GKRule>;

	readonly facts: NSArray<any>;

	readonly rules: NSArray<GKRule>;

	readonly state: NSMutableDictionary<any, any>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GKRuleSystem.Initializers>);

	addRule(rule: GKRule): void;

	addRulesFromArray(rules: NSArray<GKRule> | GKRule[]): void;

	assertFact(fact: NSObjectProtocol): void;

	assertFactGrade(fact: NSObjectProtocol, grade: number): void;

	evaluate(): void;

	gradeForFact(fact: NSObjectProtocol): number;

	maximumGradeForFacts(facts: NSArray<any> | any[]): number;

	minimumGradeForFacts(facts: NSArray<any> | any[]): number;

	removeAllRules(): void;

	reset(): void;

	retractFact(fact: NSObjectProtocol): void;

	retractFactGrade(fact: NSObjectProtocol, grade: number): void;
}

export namespace GKRuleSystem {
	/** The initializer token objects GKRuleSystem answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export class GKSCNNodeComponent extends GKComponent implements GKAgentDelegate {

	static componentWithNode(node: SCNNode): GKSCNNodeComponent;

	readonly node: SCNNode;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { node: SCNNode; });

	constructor(args: interop.Args<{}, GKSCNNodeComponent.Initializers>);

	agentDidUpdate(agent: GKAgent): void;

	agentWillUpdate(agent: GKAgent): void;

	initWithNode(node: SCNNode): this;
}

export namespace GKSCNNodeComponent {
	/** The initializer token objects GKSCNNodeComponent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { node: SCNNode; };
}

/**
 * @since 10.0
 */
export class GKSKNodeComponent extends GKComponent implements GKAgentDelegate {

	static componentWithNode(node: SKNode): GKSKNodeComponent;

	node: SKNode;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { node: SKNode; });

	constructor(args: interop.Args<{}, GKSKNodeComponent.Initializers>);

	agentDidUpdate(agent: GKAgent): void;

	agentWillUpdate(agent: GKAgent): void;

	initWithNode(node: SKNode): this;
}

export namespace GKSKNodeComponent {
	/** The initializer token objects GKSKNodeComponent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { node: SKNode; };
}

/**
 * @since 10.0
 */
export class GKScene extends NSObject implements NSCopying, NSSecureCoding {

	static sceneWithFileNamed(filename: string): GKScene;

	static sceneWithFileNamedRootNode(filename: string, rootNode: GKSceneRootNodeType): GKScene;

	readonly entities: NSArray<GKEntity>;

	readonly graphs: NSDictionary<string, GKGraph>;

	rootNode: GKSceneRootNodeType | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, GKScene.Initializers>);

	addEntity(entity: GKEntity): void;

	addGraphName(graph: GKGraph, name: string): void;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	removeEntity(entity: GKEntity): void;

	removeGraph(name: string): void;
}

export namespace GKScene {
	/** The initializer token objects GKScene answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export interface GKSceneRootNodeType extends NSObjectProtocol {
}
export var GKSceneRootNodeType: {

	prototype: GKSceneRootNodeType;
};

/**
 * @since 9.0
 */
export class GKShuffledDistribution extends GKRandomDistribution {

	static d20(): GKShuffledDistribution; // inherited from GKRandomDistribution

	static d6(): GKShuffledDistribution; // inherited from GKRandomDistribution

	static distributionForDieWithSideCount(sideCount: number): GKShuffledDistribution; // inherited from GKRandomDistribution

	static distributionWithLowestValueHighestValue(lowestInclusive: number, highestInclusive: number): GKShuffledDistribution; // inherited from GKRandomDistribution

	constructor(); // inherited from NSObject

	constructor(o: { randomSource: GKRandom; lowestValue: number; highestValue: number; }); // inherited from GKRandomDistribution

	constructor(args: interop.Args<{}, GKShuffledDistribution.Initializers>);
}

export namespace GKShuffledDistribution {
	/** The initializer token objects GKShuffledDistribution answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { randomSource: GKRandom; lowestValue: number; highestValue: number; };
}

/**
 * @since 10.0
 */
export class GKSphereObstacle extends GKObstacle {

	static obstacleWithRadius(radius: number): GKSphereObstacle;

	position: interop.Reference<number>;

	radius: number;

	constructor(); // inherited from NSObject

	constructor(o: { radius: number; });

	constructor(args: interop.Args<{}, GKSphereObstacle.Initializers>);

	initWithRadius(radius: number): this;
}

export namespace GKSphereObstacle {
	/** The initializer token objects GKSphereObstacle answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { radius: number; };
}

/**
 * @since 10.0
 */
export class GKSpheresNoiseSource extends GKNoiseSource {

	static spheresNoiseWithFrequency(frequency: number): GKSpheresNoiseSource;

	frequency: number;

	constructor(); // inherited from NSObject

	constructor(o: { frequency: number; });

	constructor(args: interop.Args<{}, GKSpheresNoiseSource.Initializers>);

	initWithFrequency(frequency: number): this;
}

export namespace GKSpheresNoiseSource {
	/** The initializer token objects GKSpheresNoiseSource answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { frequency: number; };
}

/**
 * @since 9.0
 */
export class GKState extends NSObject {

	static state(): GKState;

	readonly stateMachine: GKStateMachine | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GKState.Initializers>);

	didEnterWithPreviousState(previousState: GKState | null): void;

	isValidNextState(stateClass: typeof NSObject): boolean;

	updateWithDeltaTime(seconds: number): void;

	willExitWithNextState(nextState: GKState): void;
}

export namespace GKState {
	/** The initializer token objects GKState answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class GKStateMachine extends NSObject {

	static stateMachineWithStates(states: NSArray<GKState> | GKState[]): GKStateMachine;

	readonly currentState: GKState | null;

	constructor(); // inherited from NSObject

	constructor(o: { states: NSArray<GKState> | GKState[]; });

	constructor(args: interop.Args<{}, GKStateMachine.Initializers>);

	canEnterState(stateClass: typeof NSObject): boolean;

	enterState(stateClass: typeof NSObject): boolean;

	initWithStates(states: NSArray<GKState> | GKState[]): this;

	stateForClass(stateClass: typeof NSObject): GKState | null;

	updateWithDeltaTime(sec: number): void;
}

export namespace GKStateMachine {
	/** The initializer token objects GKStateMachine answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { states: NSArray<GKState> | GKState[]; };
}

export interface GKStrategist extends NSObjectProtocol {

	gameModel: GKGameModel | null;

	randomSource: GKRandom | null;

	bestMoveForActivePlayer(): GKGameModelUpdate | null;
}
export var GKStrategist: {

	prototype: GKStrategist;
};

export interface GKTriangle {
	points: interop.Reference<interop.Reference<number>>;
}
export var GKTriangle: interop.StructType<GKTriangle>;

/**
 * @since 10.0
 */
export class GKVoronoiNoiseSource extends GKNoiseSource {

	static voronoiNoiseWithFrequencyDisplacementDistanceEnabledSeed(frequency: number, displacement: number, distanceEnabled: boolean, seed: number): GKVoronoiNoiseSource;

	displacement: number;

	distanceEnabled: boolean;

	frequency: number;

	seed: number;

	constructor(); // inherited from NSObject

	constructor(o: { frequency: number; displacement: number; distanceEnabled: boolean; seed: number; });

	constructor(args: interop.Args<{}, GKVoronoiNoiseSource.Initializers>);

	initWithFrequencyDisplacementDistanceEnabledSeed(frequency: number, displacement: number, distanceEnabled: boolean, seed: number): this;
}

export namespace GKVoronoiNoiseSource {
	/** The initializer token objects GKVoronoiNoiseSource answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { frequency: number; displacement: number; distanceEnabled: boolean; seed: number; };
}
}

declare module "ns:native/ios/Foundation" {
import type * as interop from "ns:interop";
import { GKRandomSource } from "ns:native/ios/GameplayKit";

export interface NSArray<ObjectType> {

	shuffledArray(): NSArray<any>;

	shuffledArrayWithRandomSource(randomSource: GKRandomSource): NSArray<any>;
}
}

declare module "ns:native/ios/SceneKit" {
import type * as interop from "ns:interop";
import { GKEntity } from "ns:native/ios/GameplayKit";

export interface SCNNode {

	/**
	 * @since 11.0
	 */
	entity: GKEntity | null;
}
}

declare module "ns:native/ios/SpriteKit" {
import type * as interop from "ns:interop";
import { CGSize } from "ns:native/ios/CoreFoundation";
import { NSArray } from "ns:native/ios/Foundation";
import { GKEntity, GKNoiseMap, GKPolygonObstacle } from "ns:native/ios/GameplayKit";

export namespace SKMutableTexture {

	/**
	 * @since 10.0
	 */
	function textureWithNoiseMap(noiseMap: GKNoiseMap): SKMutableTexture; // inherited from SKTexture
}

export interface SKNode {

	/**
	 * @since 10.0
	 */
	entity: GKEntity | null;
}

export namespace SKNode {

	function obstaclesFromNodeBounds(nodes: NSArray<SKNode> | SKNode[]): NSArray<GKPolygonObstacle>;

	function obstaclesFromNodePhysicsBodies(nodes: NSArray<SKNode> | SKNode[]): NSArray<GKPolygonObstacle>;

	function obstaclesFromSpriteTexturesAccuracy(sprites: NSArray<SKNode> | SKNode[], accuracy: number): NSArray<GKPolygonObstacle>;
}

export namespace SKTexture {

	/**
	 * @since 10.0
	 */
	function textureWithNoiseMap(noiseMap: GKNoiseMap): SKTexture;
}

export namespace SKTileMapNode {

	function tileMapNodesWithTileSetColumnsRowsTileSizeFromNoiseMapTileTypeNoiseMapThresholds(tileSet: SKTileSet, columns: number, rows: number, tileSize: CGSize, noiseMap: GKNoiseMap, thresholds: NSArray<number> | number[]): NSArray<SKTileMapNode>;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/GameplayKit": typeof import("ns:native/ios/GameplayKit");
	}
}

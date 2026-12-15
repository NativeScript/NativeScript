/// <reference path="./ns!Contacts.d.ts" />
/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/GameKit" {
import type * as interop from "ns:interop";
import { CGRect } from "ns:native/ios/CoreFoundation";
import { NSArray, NSBundle, NSCoder, NSCoding, NSCopying, NSData, NSDateComponents, NSDictionary, NSError, NSRange, NSSecureCoding, NSSet, NSURL } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { UIImage, UINavigationController, UIViewController, UIWindow } from "ns:native/ios/UIKit";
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
 * @since 14.0
 */
export class GKAccessPoint extends NSObject {

	active: boolean;

	readonly frameInScreenCoordinates: CGRect;

	readonly isPresentingGameCenter: boolean;

	location: GKAccessPointLocation;

	parentWindow: UIWindow | null;

	/**
	 * @since 14.0
	 * @deprecated 26.0
	 */
	showHighlights: boolean;

	readonly visible: boolean;

	static readonly shared: GKAccessPoint;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GKAccessPoint.Initializers>);

	/**
	 * @since 26.2
	 */
	triggerAccessPointForArcadeWithHandler(handler: () => void | null): void;

	/**
	 * @since 26.0
	 */
	triggerAccessPointForChallengesWithHandler(handler: () => void | null): void;

	/**
	 * @since 26.0
	 */
	triggerAccessPointForFriendingWithHandler(handler: () => void | null): void;

	/**
	 * @since 26.0
	 */
	triggerAccessPointForPlayTogetherWithHandler(handler: () => void | null): void;

	/**
	 * @since 18.0
	 */
	triggerAccessPointWithAchievementIDHandler(achievementID: string, handler: () => void | null): void;

	/**
	 * @since 26.0
	 */
	triggerAccessPointWithChallengeDefinitionIDHandler(challengeDefinitionID: string, handler: () => void | null): void;

	/**
	 * @since 26.0
	 */
	triggerAccessPointWithGameActivityDefinitionIDHandler(gameActivityDefinitionID: string, handler: () => void | null): void;

	/**
	 * @since 26.0
	 */
	triggerAccessPointWithGameActivityHandler(gameActivity: GKGameActivity, handler: () => void | null): void;

	triggerAccessPointWithHandler(handler: () => void): void;

	/**
	 * @since 18.0
	 */
	triggerAccessPointWithLeaderboardIDPlayerScopeTimeScopeHandler(leaderboardID: string, playerScope: GKLeaderboardPlayerScope, timeScope: GKLeaderboardTimeScope, handler: () => void | null): void;

	/**
	 * @since 18.0
	 */
	triggerAccessPointWithLeaderboardSetIDHandler(leaderboardSetID: string, handler: () => void | null): void;

	/**
	 * @since 18.0
	 */
	triggerAccessPointWithPlayerHandler(player: GKPlayer, handler: () => void | null): void;

	triggerAccessPointWithStateHandler(state: GKGameCenterViewControllerState, handler: () => void): void;
}

export namespace GKAccessPoint {
	/** The initializer token objects GKAccessPoint answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export const enum GKAccessPointLocation {

	TopLeading = 0,

	TopTrailing = 1,

	BottomLeading = 2,

	BottomTrailing = 3
}

/**
 * @since 4.1
 */
export class GKAchievement extends NSObject implements NSCoding, NSSecureCoding {

	static loadAchievementsWithCompletionHandler(completionHandler: (p1: NSArray<GKAchievement> | null, p2: NSError | null) => void | null): void;

	/**
	 * @since 6.0
	 */
	static reportAchievementsWithCompletionHandler(achievements: NSArray<GKAchievement> | GKAchievement[], completionHandler: (p1: NSError | null) => void | null): void;

	/**
	 * @since 7.0
	 * @deprecated 26.0
	 */
	static reportAchievementsWithEligibleChallengesWithCompletionHandler(achievements: NSArray<GKAchievement> | GKAchievement[], challenges: NSArray<GKChallenge> | GKChallenge[], completionHandler: (p1: NSError | null) => void | null): void;

	static resetAchievementsWithCompletionHandler(completionHandler: (p1: NSError | null) => void | null): void;

	readonly completed: boolean;

	/**
	 * @since 4.1
	 * @deprecated 6.0
	 */
	readonly hidden: boolean;

	identifier: string | null;

	readonly lastReportedDate: Date;

	percentComplete: number;

	/**
	 * @since 8.0
	 */
	readonly player: GKPlayer | null;

	/**
	 * @since 7.0
	 * @deprecated 8.0
	 */
	readonly playerID: string | null;

	/**
	 * @since 5.0
	 */
	showsCompletionBanner: boolean;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { identifier: string | null; });

	/**
	 * @since 7.0
	 * @deprecated 8.0
	 */
	constructor(o: { identifier: string | null; forPlayer: string; });

	/**
	 * @since 8.0
	 */
	constructor(o: { identifier: string | null; player: GKPlayer; });

	constructor(args: interop.Args<{}, GKAchievement.Initializers>);

	/**
	 * @since 17.0
	 * @deprecated 26.0
	 */
	challengeComposeControllerWithMessagePlayersCompletion(message: string | null, players: NSArray<GKPlayer> | GKPlayer[], completionHandler: (p1: UIViewController, p2: boolean, p3: NSArray<GKPlayer> | null) => void | null): UIViewController;

	/**
	 * @since 8.0
	 * @deprecated 17.0
	 */
	challengeComposeControllerWithMessagePlayersCompletionHandler(message: string | null, players: NSArray<GKPlayer> | GKPlayer[], completionHandler: (p1: UIViewController, p2: boolean, p3: NSArray<string> | null) => void | null): UIViewController;

	/**
	 * @since 7.0
	 * @deprecated 8.0
	 */
	challengeComposeControllerWithPlayersMessageCompletionHandler(playerIDs: NSArray<string> | string[] | null, message: string | null, completionHandler: (p1: UIViewController, p2: boolean, p3: NSArray<string> | null) => void | null): UIViewController | null;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithIdentifier(identifier: string | null): this;

	/**
	 * @since 7.0
	 * @deprecated 8.0
	 */
	initWithIdentifierForPlayer(identifier: string | null, playerID: string): this;

	/**
	 * @since 8.0
	 */
	initWithIdentifierPlayer(identifier: string | null, player: GKPlayer): this;

	/**
	 * @since 6.0
	 * @deprecated 7.0
	 */
	issueChallengeToPlayersMessage(playerIDs: NSArray<string> | string[] | null, message: string | null): void;

	/**
	 * @since 4.1
	 * @deprecated 7.0
	 */
	reportAchievementWithCompletionHandler(completionHandler: (p1: NSError | null) => void | null): void;

	/**
	 * @since 6.0
	 * @deprecated 8.0
	 */
	selectChallengeablePlayerIDsWithCompletionHandler(playerIDs: NSArray<string> | string[] | null, completionHandler: (p1: NSArray<string> | null, p2: NSError | null) => void | null): void;

	/**
	 * @since 8.0
	 * @deprecated 26.0
	 */
	selectChallengeablePlayersWithCompletionHandler(players: NSArray<GKPlayer> | GKPlayer[], completionHandler: (p1: NSArray<GKPlayer> | null, p2: NSError | null) => void | null): void;
}

export namespace GKAchievement {
	/** The initializer token objects GKAchievement answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { identifier: string | null; } | { identifier: string | null; forPlayer: string; } | { identifier: string | null; player: GKPlayer; };
}

/**
 * @since 6.0
 * @deprecated 26.0
 */
export class GKAchievementChallenge extends GKChallenge {

	readonly achievement: GKAchievement | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, GKAchievementChallenge.Initializers>);
}

export namespace GKAchievementChallenge {
	/** The initializer token objects GKAchievementChallenge answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 4.1
 */
export class GKAchievementDescription extends NSObject implements NSCoding, NSSecureCoding {

	static incompleteAchievementImage(): UIImage;

	static loadAchievementDescriptionsWithCompletionHandler(completionHandler: (p1: NSArray<GKAchievementDescription> | null, p2: NSError | null) => void | null): void;

	static placeholderCompletedAchievementImage(): UIImage;

	readonly achievedDescription: string | null;

	/**
	 * @since 26.0
	 */
	readonly activityIdentifier: string;

	/**
	 * @since 26.0
	 */
	readonly activityProperties: NSDictionary<string, string>;

	/**
	 * @since 6.0
	 */
	readonly groupIdentifier: string | null;

	readonly hidden: boolean;

	readonly identifier: string | null;

	/**
	 * @since 4.1
	 * @deprecated 7.0
	 */
	readonly image: UIImage | null;

	readonly maximumPoints: number;

	/**
	 * @since 17.0
	 */
	readonly rarityPercent: number | null;

	/**
	 * @since 18.4
	 */
	readonly releaseState: GKReleaseState;

	/**
	 * @since 6.0
	 */
	readonly replayable: boolean;

	readonly title: string | null;

	readonly unachievedDescription: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, GKAchievementDescription.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	loadImageWithCompletionHandler(completionHandler: (p1: UIImage | null, p2: NSError | null) => void | null): void;
}

export namespace GKAchievementDescription {
	/** The initializer token objects GKAchievementDescription answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 4.1
 * @deprecated 7.0
 */
export class GKAchievementViewController extends GKGameCenterViewController {

	achievementDelegate: GKAchievementViewControllerDelegate;

	constructor(); // inherited from NSObject

	/**
	 * @since 14.0
	 */
	constructor(o: { achievementID: string; }); // inherited from GKGameCenterViewController

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 14.0
	 */
	constructor(o: { leaderboardID: string; playerScope: GKLeaderboardPlayerScope; timeScope: GKLeaderboardTimeScope; }); // inherited from GKGameCenterViewController

	/**
	 * @since 14.0
	 */
	constructor(o: { leaderboard: GKLeaderboard; playerScope: GKLeaderboardPlayerScope; }); // inherited from GKGameCenterViewController

	/**
	 * @since 18.0
	 */
	constructor(o: { leaderboardSetID: string; }); // inherited from GKGameCenterViewController

	/**
	 * @since 5.0
	 */
	constructor(o: { navigationBarClass: typeof NSObject | null; toolbarClass: typeof NSObject | null; }); // inherited from UINavigationController

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	/**
	 * @since 18.0
	 */
	constructor(o: { player: GKPlayer; }); // inherited from GKGameCenterViewController

	constructor(o: { rootViewController: UIViewController; }); // inherited from UINavigationController

	/**
	 * @since 14.0
	 */
	constructor(o: { state: GKGameCenterViewControllerState; }); // inherited from GKGameCenterViewController

	constructor(args: interop.Args<{}, GKAchievementViewController.Initializers>);
}

export namespace GKAchievementViewController {
	/** The initializer token objects GKAchievementViewController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { achievementID: string; } | { coder: NSCoder; } | { leaderboardID: string; playerScope: GKLeaderboardPlayerScope; timeScope: GKLeaderboardTimeScope; } | { leaderboard: GKLeaderboard; playerScope: GKLeaderboardPlayerScope; } | { leaderboardSetID: string; } | { navigationBarClass: typeof NSObject | null; toolbarClass: typeof NSObject | null; } | { nibName: string | null; bundle: NSBundle | null; } | { player: GKPlayer; } | { rootViewController: UIViewController; } | { state: GKGameCenterViewControllerState; };
}

/**
 * @since 4.1
 * @deprecated 7.0
 */
export interface GKAchievementViewControllerDelegate extends NSObjectProtocol {

	achievementViewControllerDidFinish(viewController: GKAchievementViewController): void;
}
export var GKAchievementViewControllerDelegate: {

	prototype: GKAchievementViewControllerDelegate;
};

/**
 * @since 10.0
 */
export class GKBasePlayer extends NSObject implements NSCopying {

	readonly displayName: string | null;

	/**
	 * @since 10.0
	 * @deprecated 13.0
	 */
	readonly playerID: string | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GKBasePlayer.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace GKBasePlayer {
	/** The initializer token objects GKBasePlayer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 6.0
 * @deprecated 26.0
 */
export class GKChallenge extends NSObject implements NSCoding, NSSecureCoding {

	static loadReceivedChallengesWithCompletionHandler(completionHandler: (p1: NSArray<GKChallenge> | null, p2: NSError | null) => void | null): void;

	readonly completionDate: Date | null;

	readonly issueDate: Date;

	/**
	 * @since 8.0
	 */
	readonly issuingPlayer: GKPlayer | null;

	/**
	 * @since 6.0
	 * @deprecated 8.0
	 */
	readonly issuingPlayerID: string | null;

	readonly message: string | null;

	/**
	 * @since 8.0
	 */
	readonly receivingPlayer: GKPlayer | null;

	/**
	 * @since 6.0
	 * @deprecated 8.0
	 */
	readonly receivingPlayerID: string | null;

	readonly state: GKChallengeState;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, GKChallenge.Initializers>);

	decline(): void;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace GKChallenge {
	/** The initializer token objects GKChallenge answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 26.0
 */
export class GKChallengeDefinition extends NSObject {

	static loadChallengeDefinitionsWithCompletionHandler(completionHandler: (p1: NSArray<GKChallengeDefinition> | null, p2: NSError | null) => void): void;

	readonly details: string | null;

	readonly durationOptions: NSArray<NSDateComponents>;

	readonly groupIdentifier: string | null;

	readonly identifier: string;

	readonly isRepeatable: boolean;

	readonly leaderboard: GKLeaderboard | null;

	readonly releaseState: GKReleaseState;

	readonly title: string;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GKChallengeDefinition.Initializers>);

	hasActiveChallengesWithCompletionHandler(completionHandler: (p1: boolean, p2: NSError | null) => void): void;

	loadImageWithCompletionHandler(completionHandler: (p1: UIImage, p2: NSError | null) => void): void;
}

export namespace GKChallengeDefinition {
	/** The initializer token objects GKChallengeDefinition answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 6.0
 * @deprecated 7.0
 */
export class GKChallengeEventHandler extends NSObject {

	/**
	 * @since 6.0
	 * @deprecated 7.0
	 */
	static challengeEventHandler(): GKChallengeEventHandler;

	/**
	 * @since 6.0
	 * @deprecated 7.0
	 */
	delegate: GKChallengeEventHandlerDelegate;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GKChallengeEventHandler.Initializers>);
}

export namespace GKChallengeEventHandler {
	/** The initializer token objects GKChallengeEventHandler answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 6.0
 * @deprecated 7.0
 */
export interface GKChallengeEventHandlerDelegate extends NSObjectProtocol {

	localPlayerDidCompleteChallenge?(challenge: GKChallenge): void;

	localPlayerDidReceiveChallenge?(challenge: GKChallenge): void;

	localPlayerDidSelectChallenge?(challenge: GKChallenge): void;

	remotePlayerDidCompleteChallenge?(challenge: GKChallenge): void;

	shouldShowBannerForLocallyCompletedChallenge?(challenge: GKChallenge): boolean;

	shouldShowBannerForLocallyReceivedChallenge?(challenge: GKChallenge): boolean;

	shouldShowBannerForRemotelyCompletedChallenge?(challenge: GKChallenge): boolean;
}
export var GKChallengeEventHandlerDelegate: {

	prototype: GKChallengeEventHandlerDelegate;
};

/**
 * @since 7.0
 * @deprecated 26.0
 */
export interface GKChallengeListener extends NSObjectProtocol {

	playerDidCompleteChallengeIssuedByFriend?(player: GKPlayer, challenge: GKChallenge, friendPlayer: GKPlayer): void;

	playerDidReceiveChallenge?(player: GKPlayer, challenge: GKChallenge): void;

	playerIssuedChallengeWasCompletedByFriend?(player: GKPlayer, challenge: GKChallenge, friendPlayer: GKPlayer): void;

	playerWantsToPlayChallenge?(player: GKPlayer, challenge: GKChallenge): void;
}
export var GKChallengeListener: {

	prototype: GKChallengeListener;
};

/**
 * @since 6.0
 * @deprecated 26.0
 */
export const enum GKChallengeState {

	Invalid = 0,

	Pending = 1,

	Completed = 2,

	Declined = 3
}

/**
 * @since 10.0
 * @deprecated 12.0
 */
export class GKCloudPlayer extends GKBasePlayer {

	static getCurrentSignedInPlayerForContainerCompletionHandler(containerName: string | null, handler: (p1: GKCloudPlayer | null, p2: NSError | null) => void): void;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GKCloudPlayer.Initializers>);
}

export namespace GKCloudPlayer {
	/** The initializer token objects GKCloudPlayer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 */
export const enum GKConnectionState {

	NotConnected = 0,

	Connected = 1
}

/**
 * @since 4.0
 */
export const enum GKErrorCode {

	Unknown = 1,

	Cancelled = 2,

	CommunicationsFailure = 3,

	UserDenied = 4,

	InvalidCredentials = 5,

	NotAuthenticated = 6,

	AuthenticationInProgress = 7,

	InvalidPlayer = 8,

	ScoreNotSet = 9,

	ParentalControlsBlocked = 10,

	PlayerStatusExceedsMaximumLength = 11,

	PlayerStatusInvalid = 12,

	MatchRequestInvalid = 13,

	Underage = 14,

	GameUnrecognized = 15,

	NotSupported = 16,

	InvalidParameter = 17,

	UnexpectedConnection = 18,

	ChallengeInvalid = 19,

	TurnBasedMatchDataTooLarge = 20,

	TurnBasedTooManySessions = 21,

	TurnBasedInvalidParticipant = 22,

	TurnBasedInvalidTurn = 23,

	TurnBasedInvalidState = 24,

	InvitationsDisabled = 25,

	PlayerPhotoFailure = 26,

	UbiquityContainerUnavailable = 27,

	MatchNotConnected = 28,

	GameSessionRequestInvalid = 29,

	RestrictedToAutomatch = 30,

	APINotAvailable = 31,

	NotAuthorized = 32,

	ConnectionTimeout = 33,

	APIObsolete = 34,

	ICloudUnavailable = 35,

	LockdownMode = 36,

	AppUnlisted = 37,

	DebugMode = 38,

	FriendListDescriptionMissing = 100,

	FriendListRestricted = 101,

	FriendListDenied = 102,

	FriendRequestNotAvailable = 103
}

/**
 * @since 4.0
 */
export var GKErrorDomain: string;

/**
 * @since 7.0
 */
export var GKExchangeTimeoutDefault: number;

/**
 * @since 7.0
 */
export var GKExchangeTimeoutNone: number;

/**
 * @since 4.2
 * @deprecated 10.0
 */
export class GKFriendRequestComposeViewController extends UINavigationController {

	static maxNumberOfRecipients(): number;

	/**
	 * @since 4.2
	 * @deprecated 10.0
	 */
	composeViewDelegate: GKFriendRequestComposeViewControllerDelegate | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 5.0
	 */
	constructor(o: { navigationBarClass: typeof NSObject | null; toolbarClass: typeof NSObject | null; }); // inherited from UINavigationController

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(o: { rootViewController: UIViewController; }); // inherited from UINavigationController

	constructor(args: interop.Args<{}, GKFriendRequestComposeViewController.Initializers>);

	/**
	 * @since 8.0
	 */
	addRecipientPlayers(players: NSArray<GKPlayer> | GKPlayer[]): void;

	addRecipientsWithEmailAddresses(emailAddresses: NSArray<string> | string[]): void;

	/**
	 * @since 4.2
	 * @deprecated 8.0
	 */
	addRecipientsWithPlayerIDs(playerIDs: NSArray<string> | string[]): void;

	setMessage(message: string | null): void;
}

export namespace GKFriendRequestComposeViewController {
	/** The initializer token objects GKFriendRequestComposeViewController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { navigationBarClass: typeof NSObject | null; toolbarClass: typeof NSObject | null; } | { nibName: string | null; bundle: NSBundle | null; } | { rootViewController: UIViewController; };
}

/**
 * @since 4.2
 * @deprecated 10.0
 */
export interface GKFriendRequestComposeViewControllerDelegate {

	/**
	 * @since 4.2
	 * @deprecated 10.0
	 */
	friendRequestComposeViewControllerDidFinish(viewController: GKFriendRequestComposeViewController): void;
}
export var GKFriendRequestComposeViewControllerDelegate: {

	prototype: GKFriendRequestComposeViewControllerDelegate;
};

/**
 * @since 14.5
 */
export const enum GKFriendsAuthorizationStatus {

	NotDetermined = 0,

	Restricted = 1,

	Denied = 2,

	Authorized = 3
}

/**
 * @since 26.0
 */
export class GKGameActivity extends NSObject {

	static checkPendingGameActivityExistenceWithCompletionHandler(completionHandler: (p1: boolean) => void): void;

	static isValidPartyCode(partyCode: string): boolean;

	static startWithDefinitionError(activityDefinition: GKGameActivityDefinition, error?: interop.Reference<NSError>): GKGameActivity | null;

	static startWithDefinitionPartyCodeError(activityDefinition: GKGameActivityDefinition, partyCode: string, error?: interop.Reference<NSError>): GKGameActivity | null;

	readonly achievements: NSSet<GKAchievement>;

	readonly activityDefinition: GKGameActivityDefinition;

	readonly creationDate: Date;

	readonly duration: number;

	readonly endDate: Date | null;

	readonly identifier: string;

	readonly lastResumeDate: Date | null;

	readonly leaderboardScores: NSSet<GKLeaderboardScore>;

	readonly partyCode: string | null;

	readonly partyURL: NSURL | null;

	properties: NSDictionary<string, string>;

	readonly startDate: Date | null;

	readonly state: GKGameActivityState;

	static readonly validPartyCodeAlphabet: NSArray<string>;

	constructor(o: { definition: GKGameActivityDefinition; });

	constructor(args: interop.Args<{}, GKGameActivity.Initializers>);

	end(): void;

	findMatchWithCompletionHandler(completionHandler: (p1: GKMatch | null, p2: NSError | null) => void): void;

	findPlayersForHostedMatchWithCompletionHandler(completionHandler: (p1: NSArray<GKPlayer> | null, p2: NSError | null) => void): void;

	getProgressOnAchievement(achievement: GKAchievement): number;

	getScoreOnLeaderboard(leaderboard: GKLeaderboard): GKLeaderboardScore | null;

	initWithDefinition(activityDefinition: GKGameActivityDefinition): this;

	makeMatchRequest(): GKMatchRequest | null;

	pause(): void;

	removeAchievements(achievements: NSArray<GKAchievement> | GKAchievement[]): void;

	removeScoresFromLeaderboards(leaderboards: NSArray<GKLeaderboard> | GKLeaderboard[]): void;

	resume(): void;

	setAchievementCompleted(achievement: GKAchievement): void;

	setProgressOnAchievementToPercentComplete(achievement: GKAchievement, percentComplete: number): void;

	setScoreOnLeaderboardToScore(leaderboard: GKLeaderboard, score: number): void;

	setScoreOnLeaderboardToScoreContext(leaderboard: GKLeaderboard, score: number, context: number): void;

	start(): void;
}

export namespace GKGameActivity {
	/** The initializer token objects GKGameActivity answers to, for [interop.initializer.args]. */
	type Initializers = { definition: GKGameActivityDefinition; };
}

/**
 * @since 26.0
 */
export class GKGameActivityDefinition extends NSObject {

	static loadGameActivityDefinitionsWithCompletionHandler(completionHandler: (p1: NSArray<GKGameActivityDefinition> | null, p2: NSError | null) => void): void;

	static loadGameActivityDefinitionsWithIDsCompletionHandler(activityDefinitionIDs: NSArray<string> | string[] | null, completionHandler: (p1: NSArray<GKGameActivityDefinition> | null, p2: NSError | null) => void): void;

	readonly defaultProperties: NSDictionary<string, string>;

	readonly details: string | null;

	readonly fallbackURL: NSURL | null;

	readonly groupIdentifier: string | null;

	readonly identifier: string;

	readonly maxPlayers: number | null;

	readonly minPlayers: number | null;

	readonly playStyle: GKGameActivityPlayStyle;

	readonly releaseState: GKReleaseState;

	readonly supportsPartyCode: boolean;

	readonly supportsUnlimitedPlayers: boolean;

	readonly title: string;

	loadAchievementDescriptionsWithCompletionHandler(completionHandler: (p1: NSArray<GKAchievementDescription> | null, p2: NSError | null) => void): void;

	loadImageWithCompletionHandler(completionHandler: (p1: UIImage, p2: NSError | null) => void): void;

	loadLeaderboardsWithCompletionHandler(completionHandler: (p1: NSArray<GKLeaderboard> | null, p2: NSError | null) => void): void;
}

export namespace GKGameActivityDefinition {
	/** The initializer token objects GKGameActivityDefinition answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 26.0
 */
export interface GKGameActivityListener {

	playerWantsToPlayGameActivityCompletionHandler?(player: GKPlayer, activity: GKGameActivity, completionHandler: (p1: boolean) => void): void;
}
export var GKGameActivityListener: {

	prototype: GKGameActivityListener;
};

/**
 * @since 26.0
 */
export const enum GKGameActivityPlayStyle {

	Unspecified = 0,

	Synchronous = 1,

	Asynchronous = 2
}

/**
 * @since 26.0
 */
export const enum GKGameActivityState {

	Initialized = 0,

	Active = 1,

	Paused = 2,

	Ended = 4
}

/**
 * @since 6.0
 * @deprecated 26.0
 */
export interface GKGameCenterControllerDelegate extends NSObjectProtocol {

	/**
	 * @since 6.0
	 */
	gameCenterViewControllerDidFinish(gameCenterViewController: GKGameCenterViewController): void;
}
export var GKGameCenterControllerDelegate: {

	prototype: GKGameCenterControllerDelegate;
};

/**
 * @since 6.0
 * @deprecated 26.0
 */
export class GKGameCenterViewController extends UINavigationController {

	gameCenterDelegate: GKGameCenterControllerDelegate | null;

	/**
	 * @since 4.1
	 * @deprecated 7.0
	 */
	leaderboardCategory: string | null;

	/**
	 * @since 7.0
	 * @deprecated 14.0
	 */
	leaderboardIdentifier: string | null;

	/**
	 * @since 4.1
	 * @deprecated 14.0
	 */
	leaderboardTimeScope: GKLeaderboardTimeScope;

	/**
	 * @since 6.0
	 * @deprecated 14.0
	 */
	viewState: GKGameCenterViewControllerState;

	constructor(); // inherited from NSObject

	/**
	 * @since 14.0
	 */
	constructor(o: { achievementID: string; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 14.0
	 */
	constructor(o: { leaderboardID: string; playerScope: GKLeaderboardPlayerScope; timeScope: GKLeaderboardTimeScope; });

	/**
	 * @since 14.0
	 */
	constructor(o: { leaderboard: GKLeaderboard; playerScope: GKLeaderboardPlayerScope; });

	/**
	 * @since 18.0
	 */
	constructor(o: { leaderboardSetID: string; });

	/**
	 * @since 5.0
	 */
	constructor(o: { navigationBarClass: typeof NSObject | null; toolbarClass: typeof NSObject | null; }); // inherited from UINavigationController

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	/**
	 * @since 18.0
	 */
	constructor(o: { player: GKPlayer; });

	constructor(o: { rootViewController: UIViewController; }); // inherited from UINavigationController

	/**
	 * @since 14.0
	 */
	constructor(o: { state: GKGameCenterViewControllerState; });

	constructor(args: interop.Args<{}, GKGameCenterViewController.Initializers>);

	/**
	 * @since 14.0
	 */
	initWithAchievementID(achievementID: string): this;

	/**
	 * @since 14.0
	 */
	initWithLeaderboardIDPlayerScopeTimeScope(leaderboardID: string, playerScope: GKLeaderboardPlayerScope, timeScope: GKLeaderboardTimeScope): this;

	/**
	 * @since 14.0
	 */
	initWithLeaderboardPlayerScope(leaderboard: GKLeaderboard, playerScope: GKLeaderboardPlayerScope): this;

	/**
	 * @since 18.0
	 */
	initWithLeaderboardSetID(leaderboardSetID: string): this;

	/**
	 * @since 18.0
	 */
	initWithPlayer(player: GKPlayer): this;

	/**
	 * @since 14.0
	 */
	initWithState(state: GKGameCenterViewControllerState): this;
}

export namespace GKGameCenterViewController {
	/** The initializer token objects GKGameCenterViewController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { achievementID: string; } | { coder: NSCoder; } | { leaderboardID: string; playerScope: GKLeaderboardPlayerScope; timeScope: GKLeaderboardTimeScope; } | { leaderboard: GKLeaderboard; playerScope: GKLeaderboardPlayerScope; } | { leaderboardSetID: string; } | { navigationBarClass: typeof NSObject | null; toolbarClass: typeof NSObject | null; } | { nibName: string | null; bundle: NSBundle | null; } | { player: GKPlayer; } | { rootViewController: UIViewController; } | { state: GKGameCenterViewControllerState; };
}

/**
 * @since 6.0
 */
export const enum GKGameCenterViewControllerState {

	Default = -1,

	Leaderboards = 0,

	Achievements = 1,

	Challenges = 2,

	LocalPlayerProfile = 3,

	Dashboard = 4,

	LocalPlayerFriendsList = 5
}

/**
 * @since 10.0
 * @deprecated 12.0
 */
export class GKGameSession extends NSObject {

	/**
	 * @since 10.0
	 * @deprecated 12.0
	 */
	static addEventListener(listener: NSObject & GKGameSessionEventListener): void;

	static createSessionInContainerWithTitleMaxConnectedPlayersCompletionHandler(containerName: string | null, title: string, maxPlayers: number, completionHandler: (p1: GKGameSession | null, p2: NSError | null) => void): void;

	static loadSessionWithIdentifierCompletionHandler(identifier: string, completionHandler: (p1: GKGameSession | null, p2: NSError | null) => void): void;

	static loadSessionsInContainerCompletionHandler(containerName: string | null, completionHandler: (p1: NSArray<GKGameSession> | null, p2: NSError | null) => void): void;

	/**
	 * @since 10.0
	 * @deprecated 12.0
	 */
	static removeEventListener(listener: NSObject & GKGameSessionEventListener): void;

	static removeSessionWithIdentifierCompletionHandler(identifier: string, completionHandler: (p1: NSError | null) => void): void;

	readonly badgedPlayers: NSArray<GKCloudPlayer>;

	readonly identifier: string;

	readonly lastModifiedDate: Date;

	readonly lastModifiedPlayer: GKCloudPlayer;

	readonly maxNumberOfConnectedPlayers: number;

	readonly owner: GKCloudPlayer;

	readonly players: NSArray<GKCloudPlayer>;

	readonly title: string;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GKGameSession.Initializers>);

	clearBadgeForPlayersCompletionHandler(players: NSArray<GKCloudPlayer> | GKCloudPlayer[], completionHandler: (p1: NSError | null) => void): void;

	getShareURLWithCompletionHandler(completionHandler: (p1: NSURL | null, p2: NSError | null) => void): void;

	loadDataWithCompletionHandler(completionHandler: (p1: NSData | null, p2: NSError | null) => void): void;

	playersWithConnectionState(state: GKConnectionState): NSArray<GKCloudPlayer>;

	saveDataCompletionHandler(data: NSData, completionHandler: (p1: NSData | null, p2: NSError | null) => void): void;

	sendDataWithTransportTypeCompletionHandler(data: NSData, transport: GKTransportType, completionHandler: (p1: NSError | null) => void): void;

	sendMessageWithLocalizedFormatKeyArgumentsDataToPlayersBadgePlayersCompletionHandler(key: string, _arguments: NSArray<string> | string[], data: NSData | null, players: NSArray<GKCloudPlayer> | GKCloudPlayer[], badgePlayers: boolean, completionHandler: (p1: NSError | null) => void): void;

	setConnectionStateCompletionHandler(state: GKConnectionState, completionHandler: (p1: NSError | null) => void): void;
}

export namespace GKGameSession {
	/** The initializer token objects GKGameSession answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 * @deprecated 12.0
 */
export const enum GKGameSessionErrorCode {

	Unknown = 1,

	NotAuthenticated = 2,

	SessionConflict = 3,

	SessionNotShared = 4,

	ConnectionCancelledByUser = 5,

	ConnectionFailed = 6,

	SessionHasMaxConnectedPlayers = 7,

	SendDataNotConnected = 8,

	SendDataNoRecipients = 9,

	SendDataNotReachable = 10,

	SendRateLimitReached = 11,

	BadContainer = 12,

	CloudQuotaExceeded = 13,

	NetworkFailure = 14,

	CloudDriveDisabled = 15,

	InvalidSession = 16
}

/**
 * @since 10.0
 * @deprecated 12.0
 */
export var GKGameSessionErrorDomain: string;

/**
 * @since 10.0
 * @deprecated 12.0
 */
export interface GKGameSessionEventListener extends NSObjectProtocol {

	sessionDidAddPlayer?(session: GKGameSession, player: GKCloudPlayer): void;

	sessionDidReceiveDataFromPlayer?(session: GKGameSession, data: NSData, player: GKCloudPlayer): void;

	sessionDidReceiveMessageWithDataFromPlayer?(session: GKGameSession, message: string, data: NSData, player: GKCloudPlayer): void;

	sessionDidRemovePlayer?(session: GKGameSession, player: GKCloudPlayer): void;

	sessionPlayerDidChangeConnectionState?(session: GKGameSession, player: GKCloudPlayer, newState: GKConnectionState): void;

	sessionPlayerDidSaveData?(session: GKGameSession, player: GKCloudPlayer, data: NSData): void;
}
export var GKGameSessionEventListener: {

	prototype: GKGameSessionEventListener;
};

/**
 * @since 4.1
 */
export class GKInvite extends NSObject {

	readonly hosted: boolean;

	/**
	 * @since 4.1
	 * @deprecated 8.0
	 */
	readonly inviter: string;

	/**
	 * @since 6.0
	 */
	readonly playerAttributes: number;

	/**
	 * @since 6.0
	 */
	readonly playerGroup: number;

	/**
	 * @since 8.0
	 */
	readonly sender: GKPlayer;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GKInvite.Initializers>);
}

export namespace GKInvite {
	/** The initializer token objects GKInvite answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 7.0
 */
export interface GKInviteEventListener {

	/**
	 * @since 7.0
	 */
	playerDidAcceptInvite?(player: GKPlayer, invite: GKInvite): void;

	/**
	 * @since 7.0
	 * @deprecated 8.0
	 */
	playerDidRequestMatchWithPlayers?(player: GKPlayer, playerIDsToInvite: NSArray<string> | string[]): void;

	/**
	 * @since 8.0
	 */
	playerDidRequestMatchWithRecipients?(player: GKPlayer, recipientPlayers: NSArray<GKPlayer> | GKPlayer[]): void;
}
export var GKInviteEventListener: {

	prototype: GKInviteEventListener;
};

/**
 * @since 8.0
 */
export const enum GKInviteRecipientResponse {

	InviteRecipientResponseAccepted = 0,

	InviteRecipientResponseDeclined = 1,

	InviteRecipientResponseFailed = 2,

	InviteRecipientResponseIncompatible = 3,

	InviteRecipientResponseUnableToConnect = 4,

	InviteRecipientResponseNoAnswer = 5,

	InviteeResponseAccepted = 0,

	InviteeResponseDeclined = 1,

	InviteeResponseFailed = 2,

	InviteeResponseIncompatible = 3,

	InviteeResponseUnableToConnect = 4,

	InviteeResponseNoAnswer = 5
}

/**
 * @since 4.1
 */
export class GKLeaderboard extends NSObject {

	/**
	 * @since 4.1
	 * @deprecated 6.0
	 */
	static loadCategoriesWithCompletionHandler(completionHandler: (p1: NSArray<string> | null, p2: NSArray<string> | null, p3: NSError | null) => void | null): void;

	/**
	 * @since 6.0
	 * @deprecated 14.0
	 */
	static loadLeaderboardsWithCompletionHandler(completionHandler: (p1: NSArray<GKLeaderboard> | null, p2: NSError | null) => void | null): void;

	/**
	 * @since 14.0
	 */
	static loadLeaderboardsWithIDsCompletionHandler(leaderboardIDs: NSArray<string> | string[] | null, completionHandler: (p1: NSArray<GKLeaderboard> | null, p2: NSError | null) => void): void;

	/**
	 * @since 5.0
	 * @deprecated 7.0
	 */
	static setDefaultLeaderboardWithCompletionHandler(leaderboardIdentifier: string | null, completionHandler: (p1: NSError | null) => void | null): void;

	/**
	 * @since 14.0
	 */
	static submitScoreContextPlayerLeaderboardIDsCompletionHandler(score: number, context: number, player: GKPlayer, leaderboardIDs: NSArray<string> | string[], completionHandler: (p1: NSError | null) => void): void;

	/**
	 * @since 26.0
	 */
	readonly activityIdentifier: string;

	/**
	 * @since 26.0
	 */
	readonly activityProperties: NSDictionary<string, string>;

	/**
	 * @since 14.0
	 */
	readonly baseLeaderboardID: string;

	/**
	 * @since 4.1
	 * @deprecated 7.0
	 */
	category: string | null;

	/**
	 * @since 14.0
	 */
	readonly duration: number;

	/**
	 * @since 6.0
	 */
	readonly groupIdentifier: string | null;

	/**
	 * @since 7.0
	 * @deprecated 14.0
	 */
	identifier: string | null;

	/**
	 * @since 26.0
	 */
	readonly isHidden: boolean;

	/**
	 * @since 26.0
	 */
	readonly leaderboardDescription: string;

	/**
	 * @since 4.1
	 * @deprecated 14.0
	 */
	readonly loading: boolean;

	/**
	 * @since 4.0
	 * @deprecated 14.0
	 */
	readonly localPlayerScore: GKScore | null;

	/**
	 * @since 4.0
	 * @deprecated 14.0
	 */
	readonly maxRange: number;

	/**
	 * @since 14.0
	 */
	readonly nextStartDate: Date | null;

	/**
	 * @since 4.0
	 * @deprecated 14.0
	 */
	playerScope: GKLeaderboardPlayerScope;

	/**
	 * @since 4.0
	 * @deprecated 14.0
	 */
	range: NSRange;

	/**
	 * @since 26.0
	 */
	readonly releaseState: GKReleaseState;

	/**
	 * @since 4.0
	 * @deprecated 14.0
	 */
	readonly scores: NSArray<GKScore> | null;

	/**
	 * @since 14.0
	 */
	readonly startDate: Date | null;

	/**
	 * @since 4.0
	 * @deprecated 14.0
	 */
	timeScope: GKLeaderboardTimeScope;

	readonly title: string | null;

	/**
	 * @since 14.0
	 */
	readonly type: GKLeaderboardType;

	constructor(); // inherited from NSObject

	/**
	 * @since 4.1
	 * @deprecated 8.0
	 */
	constructor(o: { playerIDs: NSArray<string> | string[] | null; });

	/**
	 * @since 8.0
	 * @deprecated 14.0
	 */
	constructor(o: { players: NSArray<GKPlayer> | GKPlayer[]; });

	constructor(args: interop.Args<{}, GKLeaderboard.Initializers>);

	/**
	 * @since 4.1
	 * @deprecated 8.0
	 */
	initWithPlayerIDs(playerIDs: NSArray<string> | string[] | null): this;

	/**
	 * @since 8.0
	 * @deprecated 14.0
	 */
	initWithPlayers(players: NSArray<GKPlayer> | GKPlayer[]): this;

	/**
	 * @since 14.0
	 */
	loadEntriesForPlayerScopeTimeScopeRangeCompletionHandler(playerScope: GKLeaderboardPlayerScope, timeScope: GKLeaderboardTimeScope, range: NSRange, completionHandler: (p1: GKLeaderboardEntry, p2: NSArray<GKLeaderboardEntry> | null, p3: number, p4: NSError | null) => void): void;

	/**
	 * @since 14.0
	 */
	loadEntriesForPlayersTimeScopeCompletionHandler(players: NSArray<GKPlayer> | GKPlayer[], timeScope: GKLeaderboardTimeScope, completionHandler: (p1: GKLeaderboardEntry, p2: NSArray<GKLeaderboardEntry> | null, p3: NSError | null) => void): void;

	/**
	 * @since 7.0
	 */
	loadImageWithCompletionHandler(completionHandler: (p1: UIImage | null, p2: NSError | null) => void | null): void;

	/**
	 * @since 14.0
	 */
	loadPreviousOccurrenceWithCompletionHandler(completionHandler: (p1: GKLeaderboard, p2: NSError | null) => void): void;

	/**
	 * @since 4.0
	 * @deprecated 14.0
	 */
	loadScoresWithCompletionHandler(completionHandler: (p1: NSArray<GKScore> | null, p2: NSError | null) => void | null): void;

	/**
	 * @since 14.0
	 */
	submitScoreContextPlayerCompletionHandler(score: number, context: number, player: GKPlayer, completionHandler: (p1: NSError | null) => void): void;
}

export namespace GKLeaderboard {
	/** The initializer token objects GKLeaderboard answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { playerIDs: NSArray<string> | string[] | null; } | { players: NSArray<GKPlayer> | GKPlayer[]; };
}

/**
 * @since 14.0
 */
export class GKLeaderboardEntry extends NSObject {

	readonly context: number;

	readonly date: Date;

	readonly formattedScore: string;

	readonly player: GKPlayer;

	readonly rank: number;

	readonly score: number;

	/**
	 * @since 17.0
	 * @deprecated 26.0
	 */
	challengeComposeControllerWithMessagePlayersCompletion(message: string | null, players: NSArray<GKPlayer> | GKPlayer[] | null, completionHandler: (p1: UIViewController, p2: boolean, p3: NSArray<GKPlayer> | null) => void | null): UIViewController;

	/**
	 * @since 14.0
	 * @deprecated 17.0
	 */
	challengeComposeControllerWithMessagePlayersCompletionHandler(message: string | null, players: NSArray<GKPlayer> | GKPlayer[] | null, completionHandler: (p1: UIViewController, p2: boolean, p3: NSArray<string> | null) => void | null): UIViewController;
}

export namespace GKLeaderboardEntry {
	/** The initializer token objects GKLeaderboardEntry answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 4.0
 */
export const enum GKLeaderboardPlayerScope {

	Global = 0,

	FriendsOnly = 1
}

/**
 * @since 14.0
 */
export class GKLeaderboardScore extends NSObject {

	context: number;

	leaderboardID: string;

	player: GKPlayer;

	value: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GKLeaderboardScore.Initializers>);
}

export namespace GKLeaderboardScore {
	/** The initializer token objects GKLeaderboardScore answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 7.0
 */
export class GKLeaderboardSet extends NSObject implements NSCoding, NSSecureCoding {

	static loadLeaderboardSetsWithCompletionHandler(completionHandler: (p1: NSArray<GKLeaderboardSet> | null, p2: NSError | null) => void | null): void;

	readonly groupIdentifier: string | null;

	identifier: string | null;

	readonly title: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, GKLeaderboardSet.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 7.0
	 */
	loadImageWithCompletionHandler(completionHandler: (p1: UIImage | null, p2: NSError | null) => void | null): void;

	/**
	 * @since 7.0
	 * @deprecated 14.0
	 */
	loadLeaderboardsWithCompletionHandler(completionHandler: (p1: NSArray<GKLeaderboard> | null, p2: NSError | null) => void | null): void;

	/**
	 * @since 14.0
	 */
	loadLeaderboardsWithHandler(handler: (p1: NSArray<GKLeaderboard> | null, p2: NSError | null) => void): void;
}

export namespace GKLeaderboardSet {
	/** The initializer token objects GKLeaderboardSet answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 4.0
 */
export const enum GKLeaderboardTimeScope {

	Today = 0,

	Week = 1,

	AllTime = 2
}

/**
 * @since 14.0
 */
export const enum GKLeaderboardType {

	Classic = 0,

	Recurring = 1
}

/**
 * @since 4.1
 * @deprecated 7.0
 */
export class GKLeaderboardViewController extends GKGameCenterViewController {

	category: string;

	leaderboardDelegate: GKLeaderboardViewControllerDelegate;

	timeScope: GKLeaderboardTimeScope;

	constructor(); // inherited from NSObject

	/**
	 * @since 14.0
	 */
	constructor(o: { achievementID: string; }); // inherited from GKGameCenterViewController

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 14.0
	 */
	constructor(o: { leaderboardID: string; playerScope: GKLeaderboardPlayerScope; timeScope: GKLeaderboardTimeScope; }); // inherited from GKGameCenterViewController

	/**
	 * @since 14.0
	 */
	constructor(o: { leaderboard: GKLeaderboard; playerScope: GKLeaderboardPlayerScope; }); // inherited from GKGameCenterViewController

	/**
	 * @since 18.0
	 */
	constructor(o: { leaderboardSetID: string; }); // inherited from GKGameCenterViewController

	/**
	 * @since 5.0
	 */
	constructor(o: { navigationBarClass: typeof NSObject | null; toolbarClass: typeof NSObject | null; }); // inherited from UINavigationController

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	/**
	 * @since 18.0
	 */
	constructor(o: { player: GKPlayer; }); // inherited from GKGameCenterViewController

	constructor(o: { rootViewController: UIViewController; }); // inherited from UINavigationController

	/**
	 * @since 14.0
	 */
	constructor(o: { state: GKGameCenterViewControllerState; }); // inherited from GKGameCenterViewController

	constructor(args: interop.Args<{}, GKLeaderboardViewController.Initializers>);
}

export namespace GKLeaderboardViewController {
	/** The initializer token objects GKLeaderboardViewController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { achievementID: string; } | { coder: NSCoder; } | { leaderboardID: string; playerScope: GKLeaderboardPlayerScope; timeScope: GKLeaderboardTimeScope; } | { leaderboard: GKLeaderboard; playerScope: GKLeaderboardPlayerScope; } | { leaderboardSetID: string; } | { navigationBarClass: typeof NSObject | null; toolbarClass: typeof NSObject | null; } | { nibName: string | null; bundle: NSBundle | null; } | { player: GKPlayer; } | { rootViewController: UIViewController; } | { state: GKGameCenterViewControllerState; };
}

/**
 * @since 4.1
 * @deprecated 7.0
 */
export interface GKLeaderboardViewControllerDelegate extends NSObjectProtocol {

	leaderboardViewControllerDidFinish(viewController: GKLeaderboardViewController): void;
}
export var GKLeaderboardViewControllerDelegate: {

	prototype: GKLeaderboardViewControllerDelegate;
};

/**
 * @since 4.1
 */
export class GKLocalPlayer extends GKPlayer implements GKSavedGameListener {

	/**
	 * @since 9.0
	 */
	static anonymousGuestPlayerWithIdentifier(guestIdentifier: string): GKLocalPlayer; // inherited from GKPlayer

	/**
	 * @since 6.0
	 */
	authenticateHandler: (p1: UIViewController | null, p2: NSError | null) => void | null;

	readonly authenticated: boolean;

	/**
	 * @since 4.1
	 * @deprecated 8.0
	 */
	readonly friends: NSArray<string> | null;

	/**
	 * @since 15.0
	 */
	readonly isPresentingFriendRequestViewController: boolean;

	/**
	 * @since 13.0
	 */
	readonly multiplayerGamingRestricted: boolean;

	/**
	 * @since 14.0
	 */
	readonly personalizedCommunicationRestricted: boolean;

	readonly underage: boolean;

	/**
	 * @since 13.0
	 */
	static readonly local: GKLocalPlayer;

	static readonly localPlayer: GKLocalPlayer;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GKLocalPlayer.Initializers>);

	/**
	 * @since 4.1
	 * @deprecated 6.0
	 */
	authenticateWithCompletionHandler(completionHandler: (p1: NSError | null) => void | null): void;

	/**
	 * @since 8.0
	 */
	deleteSavedGamesWithNameCompletionHandler(name: string, handler: (p1: NSError | null) => void | null): void;

	/**
	 * @since 13.5
	 */
	fetchItemsForIdentityVerificationSignature(completionHandler: (p1: NSURL | null, p2: NSData | null, p3: NSData | null, p4: number, p5: NSError | null) => void | null): void;

	/**
	 * @since 8.0
	 */
	fetchSavedGamesWithCompletionHandler(handler: (p1: NSArray<GKSavedGame> | null, p2: NSError | null) => void | null): void;

	/**
	 * @since 7.0
	 * @deprecated 13.5
	 */
	generateIdentityVerificationSignatureWithCompletionHandler(completionHandler: (p1: NSURL | null, p2: NSData | null, p3: NSData | null, p4: number, p5: NSError | null) => void | null): void;

	loadChallengableFriendsWithCompletionHandler(completionHandler: (p1: NSArray<GKPlayer> | null, p2: NSError | null) => void | null): void;

	/**
	 * @since 6.0
	 * @deprecated 7.0
	 */
	loadDefaultLeaderboardCategoryIDWithCompletionHandler(completionHandler: (p1: string | null, p2: NSError | null) => void | null): void;

	/**
	 * @since 7.0
	 * @deprecated 26.2
	 */
	loadDefaultLeaderboardIdentifierWithCompletionHandler(completionHandler: (p1: string | null, p2: NSError | null) => void | null): void;

	/**
	 * @since 8.0
	 * @deprecated 10.0
	 */
	loadFriendPlayersWithCompletionHandler(completionHandler: (p1: NSArray<GKPlayer> | null, p2: NSError | null) => void | null): void;

	/**
	 * @since 14.5
	 */
	loadFriends(completionHandler: (p1: NSArray<GKPlayer> | null, p2: NSError | null) => void): void;

	/**
	 * @since 14.5
	 */
	loadFriendsAuthorizationStatus(completionHandler: (p1: GKFriendsAuthorizationStatus, p2: NSError | null) => void): void;

	/**
	 * @since 4.1
	 * @deprecated 8.0
	 */
	loadFriendsWithCompletionHandler(completionHandler: (p1: NSArray<string> | null, p2: NSError | null) => void | null): void;

	/**
	 * @since 14.5
	 */
	loadFriendsWithIdentifiersCompletionHandler(identifiers: NSArray<string> | string[], completionHandler: (p1: NSArray<GKPlayer> | null, p2: NSError | null) => void): void;

	/**
	 * @since 10.0
	 */
	loadRecentPlayersWithCompletionHandler(completionHandler: (p1: NSArray<GKPlayer> | null, p2: NSError | null) => void | null): void;

	playerDidModifySavedGame(player: GKPlayer, savedGame: GKSavedGame): void;

	playerHasConflictingSavedGames(player: GKPlayer, savedGames: NSArray<GKSavedGame> | GKSavedGame[]): void;

	/**
	 * @since 15.0
	 */
	presentFriendRequestCreatorFromViewControllerError(viewController: UIViewController, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 7.0
	 */
	registerListener(listener: GKLocalPlayerListener): void;

	/**
	 * @since 8.0
	 */
	resolveConflictingSavedGamesWithDataCompletionHandler(conflictingSavedGames: NSArray<GKSavedGame> | GKSavedGame[], data: NSData, handler: (p1: NSArray<GKSavedGame> | null, p2: NSError | null) => void | null): void;

	/**
	 * @since 8.0
	 */
	saveGameDataWithNameCompletionHandler(data: NSData, name: string, handler: (p1: GKSavedGame | null, p2: NSError | null) => void | null): void;

	/**
	 * @since 6.0
	 * @deprecated 7.0
	 */
	setDefaultLeaderboardCategoryIDCompletionHandler(categoryID: string | null, completionHandler: (p1: NSError | null) => void | null): void;

	/**
	 * @since 7.0
	 * @deprecated 26.2
	 */
	setDefaultLeaderboardIdentifierCompletionHandler(leaderboardIdentifier: string, completionHandler: (p1: NSError | null) => void | null): void;

	/**
	 * @since 7.0
	 */
	unregisterAllListeners(): void;

	/**
	 * @since 7.0
	 */
	unregisterListener(listener: GKLocalPlayerListener): void;
}

export namespace GKLocalPlayer {
	/** The initializer token objects GKLocalPlayer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 7.0
 */
export interface GKLocalPlayerListener extends GKChallengeListener, GKGameActivityListener, GKInviteEventListener, GKSavedGameListener, GKTurnBasedEventListener {
}
export var GKLocalPlayerListener: {

	prototype: GKLocalPlayerListener;
};

/**
 * @since 4.1
 */
export class GKMatch extends NSObject {

	delegate: GKMatchDelegate | null;

	readonly expectedPlayerCount: number;

	/**
	 * @since 4.1
	 * @deprecated 8.0
	 */
	readonly playerIDs: NSArray<string> | null;

	/**
	 * @since 17.2
	 */
	readonly playerProperties: NSDictionary<GKPlayer, NSDictionary<string, any>> | null;

	/**
	 * @since 8.0
	 */
	readonly players: NSArray<GKPlayer>;

	/**
	 * @since 17.2
	 */
	readonly properties: NSDictionary<string, any> | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GKMatch.Initializers>);

	/**
	 * @since 6.0
	 * @deprecated 8.0
	 */
	chooseBestHostPlayerWithCompletionHandler(completionHandler: (p1: string | null) => void): void;

	/**
	 * @since 8.0
	 */
	chooseBestHostingPlayerWithCompletionHandler(completionHandler: (p1: GKPlayer | null) => void): void;

	disconnect(): void;

	/**
	 * @since 6.0
	 */
	rematchWithCompletionHandler(completionHandler: (p1: GKMatch | null, p2: NSError | null) => void | null): void;

	sendDataToAllPlayersWithDataModeError(data: NSData, mode: GKMatchSendDataMode, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 8.0
	 */
	sendDataToPlayersDataModeError(data: NSData, players: NSArray<GKPlayer> | GKPlayer[], mode: GKMatchSendDataMode, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 4.1
	 * @deprecated 8.0
	 */
	sendDataToPlayersWithDataModeError(data: NSData, playerIDs: NSArray<string> | string[], mode: GKMatchSendDataMode, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 4.1
	 * @deprecated 18.0
	 */
	voiceChatWithName(name: string): GKVoiceChat | null;
}

export namespace GKMatch {
	/** The initializer token objects GKMatch answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 4.0
 */
export interface GKMatchDelegate extends NSObjectProtocol {

	/**
	 * @since 4.1
	 */
	matchDidFailWithError?(match: GKMatch, error: NSError | null): void;

	/**
	 * @since 9.0
	 */
	matchDidReceiveDataForRecipientFromRemotePlayer?(match: GKMatch, data: NSData, recipient: GKPlayer, player: GKPlayer): void;

	/**
	 * @since 4.1
	 * @deprecated 8.0
	 */
	matchDidReceiveDataFromPlayer?(match: GKMatch, data: NSData, playerID: string): void;

	/**
	 * @since 8.0
	 */
	matchDidReceiveDataFromRemotePlayer?(match: GKMatch, data: NSData, player: GKPlayer): void;

	/**
	 * @since 4.1
	 */
	matchPlayerDidChangeConnectionState?(match: GKMatch, player: GKPlayer, state: GKPlayerConnectionState): void;

	/**
	 * @since 4.1
	 * @deprecated 8.0
	 */
	matchPlayerDidChangeState?(match: GKMatch, playerID: string, state: GKPlayerConnectionState): void;

	/**
	 * @since 8.0
	 */
	matchShouldReinviteDisconnectedPlayer?(match: GKMatch, player: GKPlayer): boolean;

	/**
	 * @since 5.0
	 * @deprecated 8.0
	 */
	matchShouldReinvitePlayer?(match: GKMatch, playerID: string): boolean;
}
export var GKMatchDelegate: {

	prototype: GKMatchDelegate;
};

/**
 * @since 4.1
 */
export class GKMatchRequest extends NSObject {

	/**
	 * @since 6.0
	 */
	static maxPlayersAllowedForMatchOfType(matchType: GKMatchType): number;

	/**
	 * @since 6.0
	 */
	defaultNumberOfPlayers: number;

	/**
	 * @since 6.0
	 */
	inviteMessage: string | null;

	/**
	 * @since 6.0
	 * @deprecated 8.0
	 */
	inviteeResponseHandler: (p1: string, p2: GKInviteRecipientResponse) => void | null;

	maxPlayers: number;

	minPlayers: number;

	playerAttributes: number;

	playerGroup: number;

	/**
	 * @since 4.1
	 * @deprecated 8.0
	 */
	playersToInvite: NSArray<string> | null;

	/**
	 * @since 17.2
	 */
	properties: NSDictionary<string, any> | null;

	/**
	 * @since 17.2
	 */
	queueName: string | null;

	/**
	 * @since 17.2
	 */
	recipientProperties: NSDictionary<GKPlayer, NSDictionary<string, any>> | null;

	/**
	 * @since 8.0
	 */
	recipientResponseHandler: (p1: GKPlayer, p2: GKInviteRecipientResponse) => void | null;

	/**
	 * @since 8.0
	 */
	recipients: NSArray<GKPlayer> | null;

	/**
	 * @since 13.0
	 * @deprecated 14.0
	 */
	restrictToAutomatch: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GKMatchRequest.Initializers>);
}

export namespace GKMatchRequest {
	/** The initializer token objects GKMatchRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 4.0
 */
export const enum GKMatchSendDataMode {

	Reliable = 0,

	Unreliable = 1
}

/**
 * @since 6.0
 */
export const enum GKMatchType {

	PeerToPeer = 0,

	Hosted = 1,

	TurnBased = 2
}

/**
 * @since 17.2
 */
export class GKMatchedPlayers extends NSObject {

	readonly playerProperties: NSDictionary<GKPlayer, NSDictionary<string, any>> | null;

	readonly players: NSArray<GKPlayer>;

	readonly properties: NSDictionary<string, any> | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GKMatchedPlayers.Initializers>);
}

export namespace GKMatchedPlayers {
	/** The initializer token objects GKMatchedPlayers answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 4.1
 */
export class GKMatchmaker extends NSObject {

	static sharedMatchmaker(): GKMatchmaker;

	/**
	 * @since 4.1
	 * @deprecated 7.0
	 */
	inviteHandler: (p1: GKInvite, p2: NSArray<any> | null) => void | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GKMatchmaker.Initializers>);

	addPlayersToMatchMatchRequestCompletionHandler(match: GKMatch, matchRequest: GKMatchRequest, completionHandler: (p1: NSError | null) => void | null): void;

	cancel(): void;

	/**
	 * @since 6.0
	 * @deprecated 8.0
	 */
	cancelInviteToPlayer(playerID: string): void;

	/**
	 * @since 8.0
	 */
	cancelPendingInviteToPlayer(player: GKPlayer): void;

	findMatchForRequestWithCompletionHandler(request: GKMatchRequest, completionHandler: (p1: GKMatch | null, p2: NSError | null) => void | null): void;

	/**
	 * @since 17.2
	 */
	findMatchedPlayersWithCompletionHandler(request: GKMatchRequest, completionHandler: (p1: GKMatchedPlayers | null, p2: NSError | null) => void): void;

	/**
	 * @since 4.1
	 * @deprecated 8.0
	 */
	findPlayersForHostedMatchRequestWithCompletionHandler(request: GKMatchRequest, completionHandler: (p1: NSArray<string> | null, p2: NSError | null) => void | null): void;

	/**
	 * @since 8.0
	 */
	findPlayersForHostedRequestWithCompletionHandler(request: GKMatchRequest, completionHandler: (p1: NSArray<GKPlayer> | null, p2: NSError | null) => void | null): void;

	/**
	 * @since 6.0
	 */
	finishMatchmakingForMatch(match: GKMatch): void;

	/**
	 * @since 6.0
	 */
	matchForInviteCompletionHandler(invite: GKInvite, completionHandler: (p1: GKMatch | null, p2: NSError | null) => void | null): void;

	queryActivityWithCompletionHandler(completionHandler: (p1: number, p2: NSError | null) => void | null): void;

	queryPlayerGroupActivityWithCompletionHandler(playerGroup: number, completionHandler: (p1: number, p2: NSError | null) => void | null): void;

	/**
	 * @since 17.2
	 */
	queryQueueActivityWithCompletionHandler(queueName: string, completionHandler: (p1: number, p2: NSError | null) => void | null): void;

	/**
	 * @since 8.0
	 */
	startBrowsingForNearbyPlayersWithHandler(reachableHandler: (p1: GKPlayer, p2: boolean) => void | null): void;

	/**
	 * @since 6.0
	 * @deprecated 8.0
	 */
	startBrowsingForNearbyPlayersWithReachableHandler(reachableHandler: (p1: string, p2: boolean) => void | null): void;

	/**
	 * @since 16.2
	 */
	startGroupActivityWithPlayerHandler(handler: (p1: GKPlayer) => void): void;

	/**
	 * @since 6.0
	 */
	stopBrowsingForNearbyPlayers(): void;

	/**
	 * @since 16.2
	 */
	stopGroupActivity(): void;
}

export namespace GKMatchmaker {
	/** The initializer token objects GKMatchmaker answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 4.1
 */
export class GKMatchmakerViewController extends UINavigationController {

	/**
	 * @since 15.0
	 */
	canStartWithMinimumPlayers: boolean;

	/**
	 * @since 5.0
	 * @deprecated 7.0
	 */
	defaultInvitationMessage: string | null;

	hosted: boolean;

	readonly matchRequest: GKMatchRequest;

	matchmakerDelegate: GKMatchmakerViewControllerDelegate | null;

	/**
	 * @since 14.0
	 */
	matchmakingMode: GKMatchmakingMode;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { invite: GKInvite; });

	constructor(o: { matchRequest: GKMatchRequest; });

	/**
	 * @since 5.0
	 */
	constructor(o: { navigationBarClass: typeof NSObject | null; toolbarClass: typeof NSObject | null; }); // inherited from UINavigationController

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(o: { rootViewController: UIViewController; }); // inherited from UINavigationController

	constructor(args: interop.Args<{}, GKMatchmakerViewController.Initializers>);

	/**
	 * @since 5.0
	 */
	addPlayersToMatch(match: GKMatch): void;

	initWithInvite(invite: GKInvite): this;

	initWithMatchRequest(request: GKMatchRequest): this;

	/**
	 * @since 5.0
	 * @deprecated 8.0
	 */
	setHostedPlayerConnected(playerID: string, connected: boolean): void;

	/**
	 * @since 8.0
	 */
	setHostedPlayerDidConnect(player: GKPlayer, connected: boolean): void;

	/**
	 * @since 4.1
	 * @deprecated 5.0
	 */
	setHostedPlayerReady(playerID: string): void;
}

export namespace GKMatchmakerViewController {
	/** The initializer token objects GKMatchmakerViewController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { invite: GKInvite; } | { matchRequest: GKMatchRequest; } | { navigationBarClass: typeof NSObject | null; toolbarClass: typeof NSObject | null; } | { nibName: string | null; bundle: NSBundle | null; } | { rootViewController: UIViewController; };
}

/**
 * @since 4.0
 */
export interface GKMatchmakerViewControllerDelegate extends NSObjectProtocol {

	/**
	 * @since 4.1
	 */
	matchmakerViewControllerDidFailWithError(viewController: GKMatchmakerViewController, error: NSError): void;

	/**
	 * @since 8.0
	 */
	matchmakerViewControllerDidFindHostedPlayers?(viewController: GKMatchmakerViewController, players: NSArray<GKPlayer> | GKPlayer[]): void;

	/**
	 * @since 4.1
	 */
	matchmakerViewControllerDidFindMatch?(viewController: GKMatchmakerViewController, match: GKMatch): void;

	/**
	 * @since 4.1
	 * @deprecated 8.0
	 */
	matchmakerViewControllerDidFindPlayers?(viewController: GKMatchmakerViewController, playerIDs: NSArray<string> | string[]): void;

	/**
	 * @since 5.0
	 * @deprecated 8.0
	 */
	matchmakerViewControllerDidReceiveAcceptFromHostedPlayer?(viewController: GKMatchmakerViewController, playerID: string): void;

	/**
	 * @since 17.2
	 */
	matchmakerViewControllerGetMatchPropertiesForRecipientWithCompletionHandler?(viewController: GKMatchmakerViewController, recipient: GKPlayer, completionHandler: (p1: NSDictionary<string, any>) => void): void;

	/**
	 * @since 8.0
	 */
	matchmakerViewControllerHostedPlayerDidAccept?(viewController: GKMatchmakerViewController, player: GKPlayer): void;

	/**
	 * @since 4.1
	 */
	matchmakerViewControllerWasCancelled(viewController: GKMatchmakerViewController): void;
}
export var GKMatchmakerViewControllerDelegate: {

	prototype: GKMatchmakerViewControllerDelegate;
};

/**
 * @since 14.0
 */
export const enum GKMatchmakingMode {

	Default = 0,

	NearbyOnly = 1,

	AutomatchOnly = 2,

	InviteOnly = 3
}

/**
 * @since 5.0
 * @deprecated 17.0
 */
export class GKNotificationBanner extends NSObject {

	/**
	 * @since 5.0
	 * @deprecated 16.1
	 */
	static showBannerWithTitleMessageCompletionHandler(title: string | null, message: string | null, completionHandler: () => void | null): void;

	/**
	 * @since 5.0
	 * @deprecated 16.1
	 */
	static showBannerWithTitleMessageDurationCompletionHandler(title: string | null, message: string | null, duration: number, completionHandler: () => void | null): void;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GKNotificationBanner.Initializers>);
}

export namespace GKNotificationBanner {
	/** The initializer token objects GKNotificationBanner answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 3.0
 * @deprecated 7.0
 */
export const enum GKPeerConnectionState {

	StateAvailable = 0,

	StateUnavailable = 1,

	StateConnected = 2,

	StateDisconnected = 3,

	StateConnecting = 4,

	StateConnectedRelay = 5
}

/**
 * @since 3.0
 * @deprecated 7.0
 */
export const enum GKPeerPickerConnectionType {

	Online = 1,

	Nearby = 2
}

/**
 * @since 3.0
 * @deprecated 7.0
 */
export class GKPeerPickerController extends NSObject {

	connectionTypesMask: GKPeerPickerConnectionType;

	/**
	 * @since 3.0
	 * @deprecated 7.0
	 */
	delegate: GKPeerPickerControllerDelegate | null;

	readonly visible: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GKPeerPickerController.Initializers>);

	dismiss(): void;

	show(): void;
}

export namespace GKPeerPickerController {
	/** The initializer token objects GKPeerPickerController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 3.0
 * @deprecated 7.0
 */
export interface GKPeerPickerControllerDelegate extends NSObjectProtocol {

	peerPickerControllerDidCancel?(picker: GKPeerPickerController): void;

	peerPickerControllerDidConnectPeerToSession?(picker: GKPeerPickerController, peerID: string, session: GKSession): void;

	peerPickerControllerDidSelectConnectionType?(picker: GKPeerPickerController, type: GKPeerPickerConnectionType): void;

	peerPickerControllerSessionForConnectionType?(picker: GKPeerPickerController, type: GKPeerPickerConnectionType): GKSession;
}
export var GKPeerPickerControllerDelegate: {

	prototype: GKPeerPickerControllerDelegate;
};

/**
 * @since 5.0
 */
export const enum GKPhotoSize {

	Small = 0,

	Normal = 1
}

/**
 * @since 4.1
 */
export class GKPlayer extends GKBasePlayer {

	/**
	 * @since 9.0
	 */
	static anonymousGuestPlayerWithIdentifier(guestIdentifier: string): GKPlayer;

	/**
	 * @since 4.1
	 * @deprecated 14.5
	 */
	static loadPlayersForIdentifiersWithCompletionHandler(identifiers: NSArray<string> | string[], completionHandler: (p1: NSArray<GKPlayer> | null, p2: NSError | null) => void | null): void;

	readonly alias: string;

	/**
	 * @since 12.4
	 */
	readonly gamePlayerID: string;

	/**
	 * @since 9.0
	 */
	readonly guestIdentifier: string | null;

	/**
	 * @since 4.1
	 * @deprecated 8.0
	 */
	readonly isFriend: boolean;

	/**
	 * @since 14.0
	 */
	readonly isInvitable: boolean;

	/**
	 * @since 12.4
	 */
	readonly teamPlayerID: string;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GKPlayer.Initializers>);

	/**
	 * @since 5.0
	 */
	loadPhotoForSizeWithCompletionHandler(size: GKPhotoSize, completionHandler: (p1: UIImage | null, p2: NSError | null) => void | null): void;

	/**
	 * @since 13.0
	 */
	scopedIDsArePersistent(): boolean;
}

export namespace GKPlayer {
	/** The initializer token objects GKPlayer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 4.1
 */
export var GKPlayerAuthenticationDidChangeNotificationName: string;

/**
 * @since 4.0
 */
export const enum GKPlayerConnectionState {

	StateUnknown = 0,

	StateConnected = 1,

	StateDisconnected = 2
}

/**
 * @since 4.0
 */
export var GKPlayerDidChangeNotificationName: string;

/**
 * @since 14.0
 */
export var GKPlayerIDNoLongerAvailable: string;

/**
 * @since 18.4
 */
export const enum GKReleaseState {

	Unknown = 0,

	Released = 1,

	Prereleased = 2
}

/**
 * @since 8.0
 */
export class GKSavedGame extends NSObject implements NSCopying {

	readonly deviceName: string | null;

	readonly modificationDate: Date | null;

	readonly name: string | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GKSavedGame.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	loadDataWithCompletionHandler(handler: (p1: NSData | null, p2: NSError | null) => void | null): void;
}

export namespace GKSavedGame {
	/** The initializer token objects GKSavedGame answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export interface GKSavedGameListener extends NSObjectProtocol {

	playerDidModifySavedGame?(player: GKPlayer, savedGame: GKSavedGame): void;

	playerHasConflictingSavedGames?(player: GKPlayer, savedGames: NSArray<GKSavedGame> | GKSavedGame[]): void;
}
export var GKSavedGameListener: {

	prototype: GKSavedGameListener;
};

/**
 * @since 4.1
 * @deprecated 14.0
 */
export class GKScore extends NSObject implements NSCoding, NSSecureCoding {

	/**
	 * @since 14.0
	 * @deprecated 26.0
	 */
	static reportLeaderboardScoresWithEligibleChallengesWithCompletionHandler(scores: NSArray<GKLeaderboardScore> | GKLeaderboardScore[], challenges: NSArray<GKChallenge> | GKChallenge[], completionHandler: (p1: NSError | null) => void | null): void;

	/**
	 * @since 6.0
	 * @deprecated 14.0
	 */
	static reportScoresWithCompletionHandler(scores: NSArray<GKScore> | GKScore[], completionHandler: (p1: NSError | null) => void | null): void;

	/**
	 * @since 6.0
	 * @deprecated 14.0
	 */
	static reportScoresWithEligibleChallengesWithCompletionHandler(scores: NSArray<GKScore> | GKScore[], challenges: NSArray<GKChallenge> | GKChallenge[], completionHandler: (p1: NSError | null) => void | null): void;

	/**
	 * @since 4.1
	 * @deprecated 7.0
	 */
	category: string | null;

	/**
	 * @since 5.0
	 * @deprecated 14.0
	 */
	context: number;

	readonly date: Date;

	readonly formattedValue: string | null;

	/**
	 * @since 7.0
	 * @deprecated 14.0
	 */
	leaderboardIdentifier: string;

	/**
	 * @since 8.0
	 * @deprecated 14.0
	 */
	readonly player: GKPlayer | null;

	/**
	 * @since 4.1
	 * @deprecated 8.0
	 */
	readonly playerID: string | null;

	readonly rank: number;

	/**
	 * @since 5.0
	 * @deprecated 14.0
	 */
	shouldSetDefaultLeaderboard: boolean;

	value: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	/**
	 * @since 4.1
	 * @deprecated 7.0
	 */
	constructor(o: { category: string | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { leaderboardIdentifier: string; });

	/**
	 * @since 7.0
	 * @deprecated 8.0
	 */
	constructor(o: { leaderboardIdentifier: string; forPlayer: string; });

	/**
	 * @since 8.0
	 * @deprecated 14.0
	 */
	constructor(o: { leaderboardIdentifier: string; player: GKPlayer; });

	constructor(args: interop.Args<{}, GKScore.Initializers>);

	/**
	 * @since 17.0
	 * @deprecated 26.0
	 */
	challengeComposeControllerWithMessagePlayersCompletion(message: string | null, players: NSArray<GKPlayer> | GKPlayer[] | null, completionHandler: (p1: UIViewController, p2: boolean, p3: NSArray<GKPlayer> | null) => void | null): UIViewController;

	/**
	 * @since 8.0
	 * @deprecated 17.0
	 */
	challengeComposeControllerWithMessagePlayersCompletionHandler(message: string | null, players: NSArray<GKPlayer> | GKPlayer[] | null, completionHandler: (p1: UIViewController, p2: boolean, p3: NSArray<string> | null) => void | null): UIViewController;

	/**
	 * @since 7.0
	 * @deprecated 8.0
	 */
	challengeComposeControllerWithPlayersMessageCompletionHandler(playerIDs: NSArray<string> | string[] | null, message: string | null, completionHandler: (p1: UIViewController, p2: boolean, p3: NSArray<string> | null) => void | null): UIViewController | null;

	encodeWithCoder(coder: NSCoder): void;

	/**
	 * @since 4.1
	 * @deprecated 7.0
	 */
	initWithCategory(category: string | null): this;

	initWithCoder(coder: NSCoder): this;

	initWithLeaderboardIdentifier(identifier: string): this;

	/**
	 * @since 7.0
	 * @deprecated 8.0
	 */
	initWithLeaderboardIdentifierForPlayer(identifier: string, playerID: string): this;

	/**
	 * @since 8.0
	 * @deprecated 14.0
	 */
	initWithLeaderboardIdentifierPlayer(identifier: string, player: GKPlayer): this;

	/**
	 * @since 6.0
	 * @deprecated 7.0
	 */
	issueChallengeToPlayersMessage(playerIDs: NSArray<string> | string[] | null, message: string | null): void;

	/**
	 * @since 4.1
	 * @deprecated 7.0
	 */
	reportScoreWithCompletionHandler(completionHandler: (p1: NSError | null) => void | null): void;
}

export namespace GKScore {
	/** The initializer token objects GKScore answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { category: string | null; } | { coder: NSCoder; } | { leaderboardIdentifier: string; } | { leaderboardIdentifier: string; forPlayer: string; } | { leaderboardIdentifier: string; player: GKPlayer; };
}

/**
 * @since 6.0
 * @deprecated 26.0
 */
export class GKScoreChallenge extends GKChallenge {

	/**
	 * @since 17.4
	 */
	readonly leaderboardEntry: GKLeaderboardEntry | null;

	/**
	 * @since 6.0
	 * @deprecated 17.4
	 */
	readonly score: GKScore | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, GKScoreChallenge.Initializers>);
}

export namespace GKScoreChallenge {
	/** The initializer token objects GKScoreChallenge answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 3.0
 * @deprecated 7.0
 */
export const enum GKSendDataMode {

	Reliable = 0,

	Unreliable = 1
}

/**
 * @since 3.0
 * @deprecated 7.0
 */
export class GKSession extends NSObject {

	available: boolean;

	/**
	 * @since 3.0
	 * @deprecated 7.0
	 */
	delegate: GKSessionDelegate;

	disconnectTimeout: number;

	readonly displayName: string;

	readonly peerID: string;

	readonly sessionID: string;

	/**
	 * @since 3.0
	 * @deprecated 7.0
	 */
	readonly sessionMode: GKSessionMode;

	constructor(); // inherited from NSObject

	/**
	 * @since 3.0
	 * @deprecated 7.0
	 */
	constructor(o: { sessionID: string; displayName: string; sessionMode: GKSessionMode; });

	constructor(args: interop.Args<{}, GKSession.Initializers>);

	acceptConnectionFromPeerError(peerID: string, error?: interop.Reference<NSError>): boolean;

	cancelConnectToPeer(peerID: string): void;

	connectToPeerWithTimeout(peerID: string, timeout: number): void;

	denyConnectionFromPeer(peerID: string): void;

	disconnectFromAllPeers(): void;

	disconnectPeerFromAllPeers(peerID: string): void;

	displayNameForPeer(peerID: string): string;

	/**
	 * @since 3.0
	 * @deprecated 7.0
	 */
	initWithSessionIDDisplayNameSessionMode(sessionID: string, name: string, mode: GKSessionMode): this;

	/**
	 * @since 3.0
	 * @deprecated 7.0
	 */
	peersWithConnectionState(state: GKPeerConnectionState): NSArray<any>;

	/**
	 * @since 3.0
	 * @deprecated 7.0
	 */
	sendDataToAllPeersWithDataModeError(data: NSData, mode: GKSendDataMode, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 3.0
	 * @deprecated 7.0
	 */
	sendDataToPeersWithDataModeError(data: NSData, peers: NSArray<any> | any[], mode: GKSendDataMode, error?: interop.Reference<NSError>): boolean;

	setDataReceiveHandlerWithContext(handler: any, context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;
}

export namespace GKSession {
	/** The initializer token objects GKSession answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { sessionID: string; displayName: string; sessionMode: GKSessionMode; };
}

/**
 * @since 3.0
 * @deprecated 7.0
 */
export interface GKSessionDelegate extends NSObjectProtocol {

	sessionConnectionWithPeerFailedWithError?(session: GKSession, peerID: string, error: NSError): void;

	sessionDidFailWithError?(session: GKSession, error: NSError): void;

	sessionDidReceiveConnectionRequestFromPeer?(session: GKSession, peerID: string): void;

	sessionPeerDidChangeState?(session: GKSession, peerID: string, state: GKPeerConnectionState): void;
}
export var GKSessionDelegate: {

	prototype: GKSessionDelegate;
};

/**
 * @since 3.0
 * @deprecated 7.0
 */
export const enum GKSessionError {

	InvalidParameterError = 30500,

	PeerNotFoundError = 30501,

	DeclinedError = 30502,

	TimedOutError = 30503,

	CancelledError = 30504,

	ConnectionFailedError = 30505,

	ConnectionClosedError = 30506,

	DataTooBigError = 30507,

	NotConnectedError = 30508,

	CannotEnableError = 30509,

	InProgressError = 30510,

	ConnectivityError = 30201,

	TransportError = 30202,

	InternalError = 30203,

	UnknownError = 30204,

	SystemError = 30205
}

/**
 * @since 3.0
 * @deprecated 18.4
 */
export var GKSessionErrorDomain: string;

/**
 * @since 3.0
 * @deprecated 7.0
 */
export const enum GKSessionMode {

	Server = 0,

	Client = 1,

	Peer = 2
}

/**
 * @since 10.0
 */
export const enum GKTransportType {

	Unreliable = 0,

	Reliable = 1
}

/**
 * @since 5.0
 * @deprecated 7.0
 */
export class GKTurnBasedEventHandler extends NSObject {

	/**
	 * @since 5.0
	 * @deprecated 7.0
	 */
	static sharedTurnBasedEventHandler(): GKTurnBasedEventHandler;

	/**
	 * @since 5.0
	 * @deprecated 7.0
	 */
	delegate: NSObject & GKTurnBasedEventHandlerDelegate | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GKTurnBasedEventHandler.Initializers>);
}

export namespace GKTurnBasedEventHandler {
	/** The initializer token objects GKTurnBasedEventHandler answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 5.0
 * @deprecated 7.0
 */
export interface GKTurnBasedEventHandlerDelegate {

	/**
	 * @since 5.0
	 * @deprecated 7.0
	 */
	handleInviteFromGameCenter(playersToInvite: NSArray<string> | string[]): void;

	/**
	 * @since 6.0
	 * @deprecated 7.0
	 */
	handleMatchEnded?(match: GKTurnBasedMatch): void;

	/**
	 * @since 5.0
	 * @deprecated 7.0
	 */
	handleTurnEventForMatch?(match: GKTurnBasedMatch): void;

	/**
	 * @since 6.0
	 * @deprecated 7.0
	 */
	handleTurnEventForMatchDidBecomeActive(match: GKTurnBasedMatch, didBecomeActive: boolean): void;
}
export var GKTurnBasedEventHandlerDelegate: {

	prototype: GKTurnBasedEventHandlerDelegate;
};

/**
 * @since 7.0
 */
export interface GKTurnBasedEventListener {

	/**
	 * @since 8.0
	 */
	playerDidRequestMatchWithOtherPlayers?(player: GKPlayer, playersToInvite: NSArray<GKPlayer> | GKPlayer[]): void;

	/**
	 * @since 7.0
	 * @deprecated 8.0
	 */
	playerDidRequestMatchWithPlayers?(player: GKPlayer, playerIDsToInvite: NSArray<string> | string[]): void;

	playerMatchEnded?(player: GKPlayer, match: GKTurnBasedMatch): void;

	/**
	 * @since 7.0
	 */
	playerReceivedExchangeCancellationForMatch?(player: GKPlayer, exchange: GKTurnBasedExchange, match: GKTurnBasedMatch): void;

	/**
	 * @since 7.0
	 */
	playerReceivedExchangeRepliesForCompletedExchangeForMatch?(player: GKPlayer, replies: NSArray<GKTurnBasedExchangeReply> | GKTurnBasedExchangeReply[], exchange: GKTurnBasedExchange, match: GKTurnBasedMatch): void;

	/**
	 * @since 7.0
	 */
	playerReceivedExchangeRequestForMatch?(player: GKPlayer, exchange: GKTurnBasedExchange, match: GKTurnBasedMatch): void;

	/**
	 * @since 7.0
	 */
	playerReceivedTurnEventForMatchDidBecomeActive?(player: GKPlayer, match: GKTurnBasedMatch, didBecomeActive: boolean): void;

	/**
	 * @since 9.0
	 */
	playerWantsToQuitMatch?(player: GKPlayer, match: GKTurnBasedMatch): void;
}
export var GKTurnBasedEventListener: {

	prototype: GKTurnBasedEventListener;
};

/**
 * @since 7.0
 */
export class GKTurnBasedExchange extends NSObject {

	readonly completionDate: Date | null;

	readonly data: NSData | null;

	readonly exchangeID: string | null;

	readonly message: string | null;

	readonly recipients: NSArray<GKTurnBasedParticipant> | null;

	readonly replies: NSArray<GKTurnBasedExchangeReply> | null;

	readonly sendDate: Date | null;

	readonly sender: GKTurnBasedParticipant | null;

	readonly status: GKTurnBasedExchangeStatus;

	readonly timeoutDate: Date | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GKTurnBasedExchange.Initializers>);

	/**
	 * @since 7.0
	 */
	cancelWithLocalizableMessageKeyArgumentsCompletionHandler(key: string, _arguments: NSArray<string> | string[], completionHandler: (p1: NSError | null) => void | null): void;

	/**
	 * @since 7.0
	 */
	replyWithLocalizableMessageKeyArgumentsDataCompletionHandler(key: string, _arguments: NSArray<string> | string[], data: NSData, completionHandler: (p1: NSError | null) => void | null): void;
}

export namespace GKTurnBasedExchange {
	/** The initializer token objects GKTurnBasedExchange answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 7.0
 */
export class GKTurnBasedExchangeReply extends NSObject {

	readonly data: NSData | null;

	readonly message: string | null;

	readonly recipient: GKTurnBasedParticipant | null;

	/**
	 * @since 8.0
	 */
	readonly replyDate: Date | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GKTurnBasedExchangeReply.Initializers>);
}

export namespace GKTurnBasedExchangeReply {
	/** The initializer token objects GKTurnBasedExchangeReply answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 7.0
 */
export const enum GKTurnBasedExchangeStatus {

	Unknown = 0,

	Active = 1,

	Complete = 2,

	Resolved = 3,

	Canceled = 4
}

/**
 * @since 5.0
 */
export class GKTurnBasedMatch extends NSObject {

	static findMatchForRequestWithCompletionHandler(request: GKMatchRequest, completionHandler: (p1: GKTurnBasedMatch | null, p2: NSError | null) => void): void;

	/**
	 * @since 5.0
	 */
	static loadMatchWithIDWithCompletionHandler(matchID: string, completionHandler: (p1: GKTurnBasedMatch | null, p2: NSError | null) => void | null): void;

	static loadMatchesWithCompletionHandler(completionHandler: (p1: NSArray<GKTurnBasedMatch> | null, p2: NSError | null) => void | null): void;

	/**
	 * @since 7.0
	 */
	readonly activeExchanges: NSArray<GKTurnBasedExchange> | null;

	/**
	 * @since 7.0
	 */
	readonly completedExchanges: NSArray<GKTurnBasedExchange> | null;

	readonly creationDate: Date | null;

	readonly currentParticipant: GKTurnBasedParticipant | null;

	/**
	 * @since 7.0
	 */
	readonly exchangeDataMaximumSize: number;

	/**
	 * @since 7.0
	 */
	readonly exchangeMaxInitiatedExchangesPerPlayer: number;

	/**
	 * @since 7.0
	 */
	readonly exchanges: NSArray<GKTurnBasedExchange> | null;

	readonly matchData: NSData | null;

	/**
	 * @since 6.0
	 */
	readonly matchDataMaximumSize: number;

	readonly matchID: string | null;

	message: string | null;

	readonly participants: NSArray<GKTurnBasedParticipant> | null;

	readonly status: GKTurnBasedMatchStatus;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GKTurnBasedMatch.Initializers>);

	/**
	 * @since 5.0
	 */
	acceptInviteWithCompletionHandler(completionHandler: (p1: GKTurnBasedMatch | null, p2: NSError | null) => void | null): void;

	/**
	 * @since 5.0
	 */
	declineInviteWithCompletionHandler(completionHandler: (p1: NSError | null) => void | null): void;

	endMatchInTurnWithMatchDataCompletionHandler(matchData: NSData, completionHandler: (p1: NSError | null) => void | null): void;

	/**
	 * @since 14.0
	 */
	endMatchInTurnWithMatchDataLeaderboardScoresAchievementsCompletionHandler(matchData: NSData, scores: NSArray<GKLeaderboardScore> | GKLeaderboardScore[], achievements: NSArray<any> | any[], completionHandler: (p1: NSError | null) => void): void;

	/**
	 * @since 6.0
	 * @deprecated 14.0
	 */
	endMatchInTurnWithMatchDataScoresAchievementsCompletionHandler(matchData: NSData, scores: NSArray<GKScore> | GKScore[] | null, achievements: NSArray<GKAchievement> | GKAchievement[] | null, completionHandler: (p1: NSError | null) => void | null): void;

	/**
	 * @since 5.0
	 * @deprecated 6.0
	 */
	endTurnWithNextParticipantMatchDataCompletionHandler(nextParticipant: GKTurnBasedParticipant, matchData: NSData, completionHandler: (p1: NSError | null) => void | null): void;

	/**
	 * @since 6.0
	 */
	endTurnWithNextParticipantsTurnTimeoutMatchDataCompletionHandler(nextParticipants: NSArray<GKTurnBasedParticipant> | GKTurnBasedParticipant[], timeout: number, matchData: NSData, completionHandler: (p1: NSError | null) => void | null): void;

	loadMatchDataWithCompletionHandler(completionHandler: (p1: NSData, p2: NSError | null) => void | null): void;

	/**
	 * @since 5.0
	 * @deprecated 6.0
	 */
	participantQuitInTurnWithOutcomeNextParticipantMatchDataCompletionHandler(matchOutcome: GKTurnBasedMatchOutcome, nextParticipant: GKTurnBasedParticipant, matchData: NSData, completionHandler: (p1: NSError | null) => void | null): void;

	/**
	 * @since 6.0
	 */
	participantQuitInTurnWithOutcomeNextParticipantsTurnTimeoutMatchDataCompletionHandler(matchOutcome: GKTurnBasedMatchOutcome, nextParticipants: NSArray<GKTurnBasedParticipant> | GKTurnBasedParticipant[], timeout: number, matchData: NSData, completionHandler: (p1: NSError | null) => void | null): void;

	participantQuitOutOfTurnWithOutcomeWithCompletionHandler(matchOutcome: GKTurnBasedMatchOutcome, completionHandler: (p1: NSError | null) => void | null): void;

	/**
	 * @since 6.0
	 */
	rematchWithCompletionHandler(completionHandler: (p1: GKTurnBasedMatch | null, p2: NSError | null) => void | null): void;

	removeWithCompletionHandler(completionHandler: (p1: NSError | null) => void | null): void;

	/**
	 * @since 6.0
	 */
	saveCurrentTurnWithMatchDataCompletionHandler(matchData: NSData, completionHandler: (p1: NSError | null) => void | null): void;

	/**
	 * @since 7.0
	 */
	saveMergedMatchDataWithResolvedExchangesCompletionHandler(matchData: NSData, exchanges: NSArray<GKTurnBasedExchange> | GKTurnBasedExchange[], completionHandler: (p1: NSError | null) => void | null): void;

	/**
	 * @since 7.0
	 */
	sendExchangeToParticipantsDataLocalizableMessageKeyArgumentsTimeoutCompletionHandler(participants: NSArray<GKTurnBasedParticipant> | GKTurnBasedParticipant[], data: NSData, key: string, _arguments: NSArray<string> | string[], timeout: number, completionHandler: (p1: GKTurnBasedExchange | null, p2: NSError | null) => void | null): void;

	/**
	 * @since 7.0
	 */
	sendReminderToParticipantsLocalizableMessageKeyArgumentsCompletionHandler(participants: NSArray<GKTurnBasedParticipant> | GKTurnBasedParticipant[], key: string, _arguments: NSArray<string> | string[], completionHandler: (p1: NSError | null) => void | null): void;

	/**
	 * @since 7.0
	 */
	setLocalizableMessageWithKeyArguments(key: string, _arguments: NSArray<string> | string[] | null): void;
}

export namespace GKTurnBasedMatch {
	/** The initializer token objects GKTurnBasedMatch answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 5.0
 */
export const enum GKTurnBasedMatchOutcome {

	None = 0,

	Quit = 1,

	Won = 2,

	Lost = 3,

	Tied = 4,

	TimeExpired = 5,

	First = 6,

	Second = 7,

	Third = 8,

	Fourth = 9,

	CustomRange = 16711680
}

/**
 * @since 5.0
 */
export const enum GKTurnBasedMatchStatus {

	Unknown = 0,

	Open = 1,

	Ended = 2,

	Matching = 3
}

/**
 * @since 5.0
 */
export class GKTurnBasedMatchmakerViewController extends UINavigationController {

	/**
	 * @since 15.0
	 */
	matchmakingMode: GKMatchmakingMode;

	showExistingMatches: boolean;

	turnBasedMatchmakerDelegate: GKTurnBasedMatchmakerViewControllerDelegate | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { matchRequest: GKMatchRequest; });

	/**
	 * @since 5.0
	 */
	constructor(o: { navigationBarClass: typeof NSObject | null; toolbarClass: typeof NSObject | null; }); // inherited from UINavigationController

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(o: { rootViewController: UIViewController; }); // inherited from UINavigationController

	constructor(args: interop.Args<{}, GKTurnBasedMatchmakerViewController.Initializers>);

	initWithMatchRequest(request: GKMatchRequest): this;
}

export namespace GKTurnBasedMatchmakerViewController {
	/** The initializer token objects GKTurnBasedMatchmakerViewController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { matchRequest: GKMatchRequest; } | { navigationBarClass: typeof NSObject | null; toolbarClass: typeof NSObject | null; } | { nibName: string | null; bundle: NSBundle | null; } | { rootViewController: UIViewController; };
}

/**
 * @since 5.0
 */
export interface GKTurnBasedMatchmakerViewControllerDelegate extends NSObjectProtocol {

	/**
	 * @since 5.0
	 */
	turnBasedMatchmakerViewControllerDidFailWithError(viewController: GKTurnBasedMatchmakerViewController, error: NSError): void;

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	turnBasedMatchmakerViewControllerDidFindMatch?(viewController: GKTurnBasedMatchmakerViewController, match: GKTurnBasedMatch): void;

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	turnBasedMatchmakerViewControllerPlayerQuitForMatch?(viewController: GKTurnBasedMatchmakerViewController, match: GKTurnBasedMatch): void;

	/**
	 * @since 5.0
	 */
	turnBasedMatchmakerViewControllerWasCancelled(viewController: GKTurnBasedMatchmakerViewController): void;
}
export var GKTurnBasedMatchmakerViewControllerDelegate: {

	prototype: GKTurnBasedMatchmakerViewControllerDelegate;
};

/**
 * @since 5.0
 */
export class GKTurnBasedParticipant extends NSObject {

	readonly lastTurnDate: Date | null;

	matchOutcome: GKTurnBasedMatchOutcome;

	/**
	 * @since 8.0
	 */
	readonly player: GKPlayer | null;

	/**
	 * @since 5.0
	 * @deprecated 8.0
	 */
	readonly playerID: string | null;

	readonly status: GKTurnBasedParticipantStatus;

	/**
	 * @since 6.0
	 */
	readonly timeoutDate: Date | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GKTurnBasedParticipant.Initializers>);
}

export namespace GKTurnBasedParticipant {
	/** The initializer token objects GKTurnBasedParticipant answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 5.0
 */
export const enum GKTurnBasedParticipantStatus {

	Unknown = 0,

	Invited = 1,

	Declined = 2,

	Matching = 3,

	Active = 4,

	Done = 5
}

/**
 * @since 6.0
 */
export var GKTurnTimeoutDefault: number;

/**
 * @since 6.0
 */
export var GKTurnTimeoutNone: number;

/**
 * @since 4.1
 * @deprecated 18.0
 */
export class GKVoiceChat extends NSObject {

	static isVoIPAllowed(): boolean;

	active: boolean;

	readonly name: string;

	/**
	 * @since 5.0
	 * @deprecated 8.0
	 */
	readonly playerIDs: NSArray<string> | null;

	/**
	 * @since 4.1
	 * @deprecated 8.0
	 */
	playerStateUpdateHandler: (p1: string, p2: GKVoiceChatPlayerState) => void;

	/**
	 * @since 8.0
	 * @deprecated 18.0
	 */
	playerVoiceChatStateDidChangeHandler: (p1: GKPlayer, p2: GKVoiceChatPlayerState) => void;

	/**
	 * @since 8.0
	 * @deprecated 18.0
	 */
	readonly players: NSArray<GKPlayer>;

	volume: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GKVoiceChat.Initializers>);

	/**
	 * @since 5.0
	 * @deprecated 8.0
	 */
	setMuteForPlayer(isMuted: boolean, playerID: string): void;

	/**
	 * @since 8.0
	 * @deprecated 18.0
	 */
	setPlayerMuted(player: GKPlayer, isMuted: boolean): void;

	start(): void;

	stop(): void;
}

export namespace GKVoiceChat {
	/** The initializer token objects GKVoiceChat answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 3.0
 * @deprecated 7.0
 */
export interface GKVoiceChatClient extends NSObjectProtocol {

	participantID(): string;

	voiceChatServiceDidNotStartWithParticipantIDError?(voiceChatService: GKVoiceChatService, participantID: string, error: NSError | null): void;

	voiceChatServiceDidReceiveInvitationFromParticipantIDCallID?(voiceChatService: GKVoiceChatService, participantID: string, callID: number): void;

	voiceChatServiceDidStartWithParticipantID?(voiceChatService: GKVoiceChatService, participantID: string): void;

	voiceChatServiceDidStopWithParticipantIDError?(voiceChatService: GKVoiceChatService, participantID: string, error: NSError | null): void;

	voiceChatServiceSendDataToParticipantID(voiceChatService: GKVoiceChatService, data: NSData, participantID: string): void;

	voiceChatServiceSendRealTimeDataToParticipantID?(voiceChatService: GKVoiceChatService, data: NSData, participantID: string): void;
}
export var GKVoiceChatClient: {

	prototype: GKVoiceChatClient;
};

/**
 * @since 4.1
 * @deprecated 18.0
 */
export const enum GKVoiceChatPlayerState {

	Connected = 0,

	Disconnected = 1,

	Speaking = 2,

	Silent = 3,

	Connecting = 4
}

/**
 * @since 3.0
 * @deprecated 7.0
 */
export class GKVoiceChatService extends NSObject {

	static defaultVoiceChatService(): GKVoiceChatService;

	static isVoIPAllowed(): boolean;

	/**
	 * @since 3.0
	 * @deprecated 7.0
	 */
	client: GKVoiceChatClient;

	readonly inputMeterLevel: number;

	inputMeteringEnabled: boolean;

	microphoneMuted: boolean;

	readonly outputMeterLevel: number;

	outputMeteringEnabled: boolean;

	remoteParticipantVolume: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GKVoiceChatService.Initializers>);

	acceptCallIDError(callID: number, error?: interop.Reference<NSError>): boolean;

	denyCallID(callID: number): void;

	receivedDataFromParticipantID(arbitraryData: NSData, participantID: string): void;

	receivedRealTimeDataFromParticipantID(audio: NSData, participantID: string): void;

	startVoiceChatWithParticipantIDError(participantID: string, error?: interop.Reference<NSError>): boolean;

	stopVoiceChatWithParticipantID(participantID: string): void;
}

export namespace GKVoiceChatService {
	/** The initializer token objects GKVoiceChatService answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 3.0
 * @deprecated 7.0
 */
export const enum GKVoiceChatServiceError {

	InternalError = 32000,

	NoRemotePacketsError = 32001,

	UnableToConnectError = 32002,

	RemoteParticipantHangupError = 32003,

	InvalidCallIDError = 32004,

	AudioUnavailableError = 32005,

	UninitializedClientError = 32006,

	ClientMissingRequiredMethodsError = 32007,

	RemoteParticipantBusyError = 32008,

	RemoteParticipantCancelledError = 32009,

	RemoteParticipantResponseInvalidError = 32010,

	RemoteParticipantDeclinedInviteError = 32011,

	MethodCurrentlyInvalidError = 32012,

	NetworkConfigurationError = 32013,

	UnsupportedRemoteVersionError = 32014,

	OutOfMemoryError = 32015,

	InvalidParameterError = 32016
}

/**
 * @since 3.0
 * @deprecated 18.4
 */
export var GKVoiceChatServiceErrorDomain: string;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/GameKit": typeof import("ns:native/ios/GameKit");
	}
}

/// <reference path="./ns!GameKit.d.ts" />
/// <reference path="./global!Contacts.d.ts" />
/// <reference path="./global!UIKit.d.ts" />
declare var GKAccessPoint: typeof import("ns:native/ios/GameKit").GKAccessPoint;
type GKAccessPoint = import("ns:native/ios/GameKit").GKAccessPoint;
declare namespace GKAccessPoint { type Initializers = import("ns:native/ios/GameKit").GKAccessPoint.Initializers; }
declare var GKAccessPointLocation: typeof import("ns:native/ios/GameKit").GKAccessPointLocation;
type GKAccessPointLocation = import("ns:native/ios/GameKit").GKAccessPointLocation;
declare namespace GKAccessPointLocation { type TopLeading = import("ns:native/ios/GameKit").GKAccessPointLocation.TopLeading; type TopTrailing = import("ns:native/ios/GameKit").GKAccessPointLocation.TopTrailing; type BottomLeading = import("ns:native/ios/GameKit").GKAccessPointLocation.BottomLeading; type BottomTrailing = import("ns:native/ios/GameKit").GKAccessPointLocation.BottomTrailing; }
declare var GKAchievement: typeof import("ns:native/ios/GameKit").GKAchievement;
type GKAchievement = import("ns:native/ios/GameKit").GKAchievement;
declare namespace GKAchievement { type Initializers = import("ns:native/ios/GameKit").GKAchievement.Initializers; }
declare var GKAchievementChallenge: typeof import("ns:native/ios/GameKit").GKAchievementChallenge;
type GKAchievementChallenge = import("ns:native/ios/GameKit").GKAchievementChallenge;
declare namespace GKAchievementChallenge { type Initializers = import("ns:native/ios/GameKit").GKAchievementChallenge.Initializers; }
declare var GKAchievementDescription: typeof import("ns:native/ios/GameKit").GKAchievementDescription;
type GKAchievementDescription = import("ns:native/ios/GameKit").GKAchievementDescription;
declare namespace GKAchievementDescription { type Initializers = import("ns:native/ios/GameKit").GKAchievementDescription.Initializers; }
declare var GKAchievementViewController: typeof import("ns:native/ios/GameKit").GKAchievementViewController;
type GKAchievementViewController = import("ns:native/ios/GameKit").GKAchievementViewController;
declare namespace GKAchievementViewController { type Initializers = import("ns:native/ios/GameKit").GKAchievementViewController.Initializers; }
declare var GKAchievementViewControllerDelegate: typeof import("ns:native/ios/GameKit").GKAchievementViewControllerDelegate;
type GKAchievementViewControllerDelegate = import("ns:native/ios/GameKit").GKAchievementViewControllerDelegate;
declare var GKBasePlayer: typeof import("ns:native/ios/GameKit").GKBasePlayer;
type GKBasePlayer = import("ns:native/ios/GameKit").GKBasePlayer;
declare namespace GKBasePlayer { type Initializers = import("ns:native/ios/GameKit").GKBasePlayer.Initializers; }
declare var GKChallenge: typeof import("ns:native/ios/GameKit").GKChallenge;
type GKChallenge = import("ns:native/ios/GameKit").GKChallenge;
declare namespace GKChallenge { type Initializers = import("ns:native/ios/GameKit").GKChallenge.Initializers; }
declare var GKChallengeDefinition: typeof import("ns:native/ios/GameKit").GKChallengeDefinition;
type GKChallengeDefinition = import("ns:native/ios/GameKit").GKChallengeDefinition;
declare namespace GKChallengeDefinition { type Initializers = import("ns:native/ios/GameKit").GKChallengeDefinition.Initializers; }
declare var GKChallengeEventHandler: typeof import("ns:native/ios/GameKit").GKChallengeEventHandler;
type GKChallengeEventHandler = import("ns:native/ios/GameKit").GKChallengeEventHandler;
declare namespace GKChallengeEventHandler { type Initializers = import("ns:native/ios/GameKit").GKChallengeEventHandler.Initializers; }
declare var GKChallengeEventHandlerDelegate: typeof import("ns:native/ios/GameKit").GKChallengeEventHandlerDelegate;
type GKChallengeEventHandlerDelegate = import("ns:native/ios/GameKit").GKChallengeEventHandlerDelegate;
declare var GKChallengeListener: typeof import("ns:native/ios/GameKit").GKChallengeListener;
type GKChallengeListener = import("ns:native/ios/GameKit").GKChallengeListener;
declare var GKChallengeState: typeof import("ns:native/ios/GameKit").GKChallengeState;
type GKChallengeState = import("ns:native/ios/GameKit").GKChallengeState;
declare namespace GKChallengeState { type Invalid = import("ns:native/ios/GameKit").GKChallengeState.Invalid; type Pending = import("ns:native/ios/GameKit").GKChallengeState.Pending; type Completed = import("ns:native/ios/GameKit").GKChallengeState.Completed; type Declined = import("ns:native/ios/GameKit").GKChallengeState.Declined; }
declare var GKCloudPlayer: typeof import("ns:native/ios/GameKit").GKCloudPlayer;
type GKCloudPlayer = import("ns:native/ios/GameKit").GKCloudPlayer;
declare namespace GKCloudPlayer { type Initializers = import("ns:native/ios/GameKit").GKCloudPlayer.Initializers; }
declare var GKConnectionState: typeof import("ns:native/ios/GameKit").GKConnectionState;
type GKConnectionState = import("ns:native/ios/GameKit").GKConnectionState;
declare namespace GKConnectionState { type NotConnected = import("ns:native/ios/GameKit").GKConnectionState.NotConnected; type Connected = import("ns:native/ios/GameKit").GKConnectionState.Connected; }
declare var GKErrorCode: typeof import("ns:native/ios/GameKit").GKErrorCode;
type GKErrorCode = import("ns:native/ios/GameKit").GKErrorCode;
declare namespace GKErrorCode { type Unknown = import("ns:native/ios/GameKit").GKErrorCode.Unknown; type Cancelled = import("ns:native/ios/GameKit").GKErrorCode.Cancelled; type CommunicationsFailure = import("ns:native/ios/GameKit").GKErrorCode.CommunicationsFailure; type UserDenied = import("ns:native/ios/GameKit").GKErrorCode.UserDenied; type InvalidCredentials = import("ns:native/ios/GameKit").GKErrorCode.InvalidCredentials; type NotAuthenticated = import("ns:native/ios/GameKit").GKErrorCode.NotAuthenticated; type AuthenticationInProgress = import("ns:native/ios/GameKit").GKErrorCode.AuthenticationInProgress; type InvalidPlayer = import("ns:native/ios/GameKit").GKErrorCode.InvalidPlayer; type ScoreNotSet = import("ns:native/ios/GameKit").GKErrorCode.ScoreNotSet; type ParentalControlsBlocked = import("ns:native/ios/GameKit").GKErrorCode.ParentalControlsBlocked; type PlayerStatusExceedsMaximumLength = import("ns:native/ios/GameKit").GKErrorCode.PlayerStatusExceedsMaximumLength; type PlayerStatusInvalid = import("ns:native/ios/GameKit").GKErrorCode.PlayerStatusInvalid; type MatchRequestInvalid = import("ns:native/ios/GameKit").GKErrorCode.MatchRequestInvalid; type Underage = import("ns:native/ios/GameKit").GKErrorCode.Underage; type GameUnrecognized = import("ns:native/ios/GameKit").GKErrorCode.GameUnrecognized; type NotSupported = import("ns:native/ios/GameKit").GKErrorCode.NotSupported; type InvalidParameter = import("ns:native/ios/GameKit").GKErrorCode.InvalidParameter; type UnexpectedConnection = import("ns:native/ios/GameKit").GKErrorCode.UnexpectedConnection; type ChallengeInvalid = import("ns:native/ios/GameKit").GKErrorCode.ChallengeInvalid; type TurnBasedMatchDataTooLarge = import("ns:native/ios/GameKit").GKErrorCode.TurnBasedMatchDataTooLarge; type TurnBasedTooManySessions = import("ns:native/ios/GameKit").GKErrorCode.TurnBasedTooManySessions; type TurnBasedInvalidParticipant = import("ns:native/ios/GameKit").GKErrorCode.TurnBasedInvalidParticipant; type TurnBasedInvalidTurn = import("ns:native/ios/GameKit").GKErrorCode.TurnBasedInvalidTurn; type TurnBasedInvalidState = import("ns:native/ios/GameKit").GKErrorCode.TurnBasedInvalidState; type InvitationsDisabled = import("ns:native/ios/GameKit").GKErrorCode.InvitationsDisabled; type PlayerPhotoFailure = import("ns:native/ios/GameKit").GKErrorCode.PlayerPhotoFailure; type UbiquityContainerUnavailable = import("ns:native/ios/GameKit").GKErrorCode.UbiquityContainerUnavailable; type MatchNotConnected = import("ns:native/ios/GameKit").GKErrorCode.MatchNotConnected; type GameSessionRequestInvalid = import("ns:native/ios/GameKit").GKErrorCode.GameSessionRequestInvalid; type RestrictedToAutomatch = import("ns:native/ios/GameKit").GKErrorCode.RestrictedToAutomatch; type APINotAvailable = import("ns:native/ios/GameKit").GKErrorCode.APINotAvailable; type NotAuthorized = import("ns:native/ios/GameKit").GKErrorCode.NotAuthorized; type ConnectionTimeout = import("ns:native/ios/GameKit").GKErrorCode.ConnectionTimeout; type APIObsolete = import("ns:native/ios/GameKit").GKErrorCode.APIObsolete; type ICloudUnavailable = import("ns:native/ios/GameKit").GKErrorCode.ICloudUnavailable; type LockdownMode = import("ns:native/ios/GameKit").GKErrorCode.LockdownMode; type AppUnlisted = import("ns:native/ios/GameKit").GKErrorCode.AppUnlisted; type DebugMode = import("ns:native/ios/GameKit").GKErrorCode.DebugMode; type FriendListDescriptionMissing = import("ns:native/ios/GameKit").GKErrorCode.FriendListDescriptionMissing; type FriendListRestricted = import("ns:native/ios/GameKit").GKErrorCode.FriendListRestricted; type FriendListDenied = import("ns:native/ios/GameKit").GKErrorCode.FriendListDenied; type FriendRequestNotAvailable = import("ns:native/ios/GameKit").GKErrorCode.FriendRequestNotAvailable; }
declare var GKErrorDomain: typeof import("ns:native/ios/GameKit").GKErrorDomain;
declare var GKExchangeTimeoutDefault: typeof import("ns:native/ios/GameKit").GKExchangeTimeoutDefault;
declare var GKExchangeTimeoutNone: typeof import("ns:native/ios/GameKit").GKExchangeTimeoutNone;
declare var GKFriendRequestComposeViewController: typeof import("ns:native/ios/GameKit").GKFriendRequestComposeViewController;
type GKFriendRequestComposeViewController = import("ns:native/ios/GameKit").GKFriendRequestComposeViewController;
declare namespace GKFriendRequestComposeViewController { type Initializers = import("ns:native/ios/GameKit").GKFriendRequestComposeViewController.Initializers; }
declare var GKFriendRequestComposeViewControllerDelegate: typeof import("ns:native/ios/GameKit").GKFriendRequestComposeViewControllerDelegate;
type GKFriendRequestComposeViewControllerDelegate = import("ns:native/ios/GameKit").GKFriendRequestComposeViewControllerDelegate;
declare var GKFriendsAuthorizationStatus: typeof import("ns:native/ios/GameKit").GKFriendsAuthorizationStatus;
type GKFriendsAuthorizationStatus = import("ns:native/ios/GameKit").GKFriendsAuthorizationStatus;
declare namespace GKFriendsAuthorizationStatus { type NotDetermined = import("ns:native/ios/GameKit").GKFriendsAuthorizationStatus.NotDetermined; type Restricted = import("ns:native/ios/GameKit").GKFriendsAuthorizationStatus.Restricted; type Denied = import("ns:native/ios/GameKit").GKFriendsAuthorizationStatus.Denied; type Authorized = import("ns:native/ios/GameKit").GKFriendsAuthorizationStatus.Authorized; }
declare var GKGameActivity: typeof import("ns:native/ios/GameKit").GKGameActivity;
type GKGameActivity = import("ns:native/ios/GameKit").GKGameActivity;
declare namespace GKGameActivity { type Initializers = import("ns:native/ios/GameKit").GKGameActivity.Initializers; }
declare var GKGameActivityDefinition: typeof import("ns:native/ios/GameKit").GKGameActivityDefinition;
type GKGameActivityDefinition = import("ns:native/ios/GameKit").GKGameActivityDefinition;
declare namespace GKGameActivityDefinition { type Initializers = import("ns:native/ios/GameKit").GKGameActivityDefinition.Initializers; }
declare var GKGameActivityListener: typeof import("ns:native/ios/GameKit").GKGameActivityListener;
type GKGameActivityListener = import("ns:native/ios/GameKit").GKGameActivityListener;
declare var GKGameActivityPlayStyle: typeof import("ns:native/ios/GameKit").GKGameActivityPlayStyle;
type GKGameActivityPlayStyle = import("ns:native/ios/GameKit").GKGameActivityPlayStyle;
declare namespace GKGameActivityPlayStyle { type Unspecified = import("ns:native/ios/GameKit").GKGameActivityPlayStyle.Unspecified; type Synchronous = import("ns:native/ios/GameKit").GKGameActivityPlayStyle.Synchronous; type Asynchronous = import("ns:native/ios/GameKit").GKGameActivityPlayStyle.Asynchronous; }
declare var GKGameActivityState: typeof import("ns:native/ios/GameKit").GKGameActivityState;
type GKGameActivityState = import("ns:native/ios/GameKit").GKGameActivityState;
declare namespace GKGameActivityState { type Initialized = import("ns:native/ios/GameKit").GKGameActivityState.Initialized; type Active = import("ns:native/ios/GameKit").GKGameActivityState.Active; type Paused = import("ns:native/ios/GameKit").GKGameActivityState.Paused; type Ended = import("ns:native/ios/GameKit").GKGameActivityState.Ended; }
declare var GKGameCenterControllerDelegate: typeof import("ns:native/ios/GameKit").GKGameCenterControllerDelegate;
type GKGameCenterControllerDelegate = import("ns:native/ios/GameKit").GKGameCenterControllerDelegate;
declare var GKGameCenterViewController: typeof import("ns:native/ios/GameKit").GKGameCenterViewController;
type GKGameCenterViewController = import("ns:native/ios/GameKit").GKGameCenterViewController;
declare namespace GKGameCenterViewController { type Initializers = import("ns:native/ios/GameKit").GKGameCenterViewController.Initializers; }
declare var GKGameCenterViewControllerState: typeof import("ns:native/ios/GameKit").GKGameCenterViewControllerState;
type GKGameCenterViewControllerState = import("ns:native/ios/GameKit").GKGameCenterViewControllerState;
declare namespace GKGameCenterViewControllerState { type Default = import("ns:native/ios/GameKit").GKGameCenterViewControllerState.Default; type Leaderboards = import("ns:native/ios/GameKit").GKGameCenterViewControllerState.Leaderboards; type Achievements = import("ns:native/ios/GameKit").GKGameCenterViewControllerState.Achievements; type Challenges = import("ns:native/ios/GameKit").GKGameCenterViewControllerState.Challenges; type LocalPlayerProfile = import("ns:native/ios/GameKit").GKGameCenterViewControllerState.LocalPlayerProfile; type Dashboard = import("ns:native/ios/GameKit").GKGameCenterViewControllerState.Dashboard; type LocalPlayerFriendsList = import("ns:native/ios/GameKit").GKGameCenterViewControllerState.LocalPlayerFriendsList; }
declare var GKGameSession: typeof import("ns:native/ios/GameKit").GKGameSession;
type GKGameSession = import("ns:native/ios/GameKit").GKGameSession;
declare namespace GKGameSession { type Initializers = import("ns:native/ios/GameKit").GKGameSession.Initializers; }
declare var GKGameSessionErrorCode: typeof import("ns:native/ios/GameKit").GKGameSessionErrorCode;
type GKGameSessionErrorCode = import("ns:native/ios/GameKit").GKGameSessionErrorCode;
declare namespace GKGameSessionErrorCode { type Unknown = import("ns:native/ios/GameKit").GKGameSessionErrorCode.Unknown; type NotAuthenticated = import("ns:native/ios/GameKit").GKGameSessionErrorCode.NotAuthenticated; type SessionConflict = import("ns:native/ios/GameKit").GKGameSessionErrorCode.SessionConflict; type SessionNotShared = import("ns:native/ios/GameKit").GKGameSessionErrorCode.SessionNotShared; type ConnectionCancelledByUser = import("ns:native/ios/GameKit").GKGameSessionErrorCode.ConnectionCancelledByUser; type ConnectionFailed = import("ns:native/ios/GameKit").GKGameSessionErrorCode.ConnectionFailed; type SessionHasMaxConnectedPlayers = import("ns:native/ios/GameKit").GKGameSessionErrorCode.SessionHasMaxConnectedPlayers; type SendDataNotConnected = import("ns:native/ios/GameKit").GKGameSessionErrorCode.SendDataNotConnected; type SendDataNoRecipients = import("ns:native/ios/GameKit").GKGameSessionErrorCode.SendDataNoRecipients; type SendDataNotReachable = import("ns:native/ios/GameKit").GKGameSessionErrorCode.SendDataNotReachable; type SendRateLimitReached = import("ns:native/ios/GameKit").GKGameSessionErrorCode.SendRateLimitReached; type BadContainer = import("ns:native/ios/GameKit").GKGameSessionErrorCode.BadContainer; type CloudQuotaExceeded = import("ns:native/ios/GameKit").GKGameSessionErrorCode.CloudQuotaExceeded; type NetworkFailure = import("ns:native/ios/GameKit").GKGameSessionErrorCode.NetworkFailure; type CloudDriveDisabled = import("ns:native/ios/GameKit").GKGameSessionErrorCode.CloudDriveDisabled; type InvalidSession = import("ns:native/ios/GameKit").GKGameSessionErrorCode.InvalidSession; }
declare var GKGameSessionErrorDomain: typeof import("ns:native/ios/GameKit").GKGameSessionErrorDomain;
declare var GKGameSessionEventListener: typeof import("ns:native/ios/GameKit").GKGameSessionEventListener;
type GKGameSessionEventListener = import("ns:native/ios/GameKit").GKGameSessionEventListener;
declare var GKInvite: typeof import("ns:native/ios/GameKit").GKInvite;
type GKInvite = import("ns:native/ios/GameKit").GKInvite;
declare namespace GKInvite { type Initializers = import("ns:native/ios/GameKit").GKInvite.Initializers; }
declare var GKInviteEventListener: typeof import("ns:native/ios/GameKit").GKInviteEventListener;
type GKInviteEventListener = import("ns:native/ios/GameKit").GKInviteEventListener;
declare var GKInviteRecipientResponse: typeof import("ns:native/ios/GameKit").GKInviteRecipientResponse;
type GKInviteRecipientResponse = import("ns:native/ios/GameKit").GKInviteRecipientResponse;
declare namespace GKInviteRecipientResponse { type InviteRecipientResponseAccepted = import("ns:native/ios/GameKit").GKInviteRecipientResponse.InviteRecipientResponseAccepted; type InviteRecipientResponseDeclined = import("ns:native/ios/GameKit").GKInviteRecipientResponse.InviteRecipientResponseDeclined; type InviteRecipientResponseFailed = import("ns:native/ios/GameKit").GKInviteRecipientResponse.InviteRecipientResponseFailed; type InviteRecipientResponseIncompatible = import("ns:native/ios/GameKit").GKInviteRecipientResponse.InviteRecipientResponseIncompatible; type InviteRecipientResponseUnableToConnect = import("ns:native/ios/GameKit").GKInviteRecipientResponse.InviteRecipientResponseUnableToConnect; type InviteRecipientResponseNoAnswer = import("ns:native/ios/GameKit").GKInviteRecipientResponse.InviteRecipientResponseNoAnswer; type InviteeResponseAccepted = import("ns:native/ios/GameKit").GKInviteRecipientResponse.InviteeResponseAccepted; type InviteeResponseDeclined = import("ns:native/ios/GameKit").GKInviteRecipientResponse.InviteeResponseDeclined; type InviteeResponseFailed = import("ns:native/ios/GameKit").GKInviteRecipientResponse.InviteeResponseFailed; type InviteeResponseIncompatible = import("ns:native/ios/GameKit").GKInviteRecipientResponse.InviteeResponseIncompatible; type InviteeResponseUnableToConnect = import("ns:native/ios/GameKit").GKInviteRecipientResponse.InviteeResponseUnableToConnect; type InviteeResponseNoAnswer = import("ns:native/ios/GameKit").GKInviteRecipientResponse.InviteeResponseNoAnswer; }
declare var GKLeaderboard: typeof import("ns:native/ios/GameKit").GKLeaderboard;
type GKLeaderboard = import("ns:native/ios/GameKit").GKLeaderboard;
declare namespace GKLeaderboard { type Initializers = import("ns:native/ios/GameKit").GKLeaderboard.Initializers; }
declare var GKLeaderboardEntry: typeof import("ns:native/ios/GameKit").GKLeaderboardEntry;
type GKLeaderboardEntry = import("ns:native/ios/GameKit").GKLeaderboardEntry;
declare namespace GKLeaderboardEntry { type Initializers = import("ns:native/ios/GameKit").GKLeaderboardEntry.Initializers; }
declare var GKLeaderboardPlayerScope: typeof import("ns:native/ios/GameKit").GKLeaderboardPlayerScope;
type GKLeaderboardPlayerScope = import("ns:native/ios/GameKit").GKLeaderboardPlayerScope;
declare namespace GKLeaderboardPlayerScope { type Global = import("ns:native/ios/GameKit").GKLeaderboardPlayerScope.Global; type FriendsOnly = import("ns:native/ios/GameKit").GKLeaderboardPlayerScope.FriendsOnly; }
declare var GKLeaderboardScore: typeof import("ns:native/ios/GameKit").GKLeaderboardScore;
type GKLeaderboardScore = import("ns:native/ios/GameKit").GKLeaderboardScore;
declare namespace GKLeaderboardScore { type Initializers = import("ns:native/ios/GameKit").GKLeaderboardScore.Initializers; }
declare var GKLeaderboardSet: typeof import("ns:native/ios/GameKit").GKLeaderboardSet;
type GKLeaderboardSet = import("ns:native/ios/GameKit").GKLeaderboardSet;
declare namespace GKLeaderboardSet { type Initializers = import("ns:native/ios/GameKit").GKLeaderboardSet.Initializers; }
declare var GKLeaderboardTimeScope: typeof import("ns:native/ios/GameKit").GKLeaderboardTimeScope;
type GKLeaderboardTimeScope = import("ns:native/ios/GameKit").GKLeaderboardTimeScope;
declare namespace GKLeaderboardTimeScope { type Today = import("ns:native/ios/GameKit").GKLeaderboardTimeScope.Today; type Week = import("ns:native/ios/GameKit").GKLeaderboardTimeScope.Week; type AllTime = import("ns:native/ios/GameKit").GKLeaderboardTimeScope.AllTime; }
declare var GKLeaderboardType: typeof import("ns:native/ios/GameKit").GKLeaderboardType;
type GKLeaderboardType = import("ns:native/ios/GameKit").GKLeaderboardType;
declare namespace GKLeaderboardType { type Classic = import("ns:native/ios/GameKit").GKLeaderboardType.Classic; type Recurring = import("ns:native/ios/GameKit").GKLeaderboardType.Recurring; }
declare var GKLeaderboardViewController: typeof import("ns:native/ios/GameKit").GKLeaderboardViewController;
type GKLeaderboardViewController = import("ns:native/ios/GameKit").GKLeaderboardViewController;
declare namespace GKLeaderboardViewController { type Initializers = import("ns:native/ios/GameKit").GKLeaderboardViewController.Initializers; }
declare var GKLeaderboardViewControllerDelegate: typeof import("ns:native/ios/GameKit").GKLeaderboardViewControllerDelegate;
type GKLeaderboardViewControllerDelegate = import("ns:native/ios/GameKit").GKLeaderboardViewControllerDelegate;
declare var GKLocalPlayer: typeof import("ns:native/ios/GameKit").GKLocalPlayer;
type GKLocalPlayer = import("ns:native/ios/GameKit").GKLocalPlayer;
declare namespace GKLocalPlayer { type Initializers = import("ns:native/ios/GameKit").GKLocalPlayer.Initializers; }
declare var GKLocalPlayerListener: typeof import("ns:native/ios/GameKit").GKLocalPlayerListener;
type GKLocalPlayerListener = import("ns:native/ios/GameKit").GKLocalPlayerListener;
declare var GKMatch: typeof import("ns:native/ios/GameKit").GKMatch;
type GKMatch = import("ns:native/ios/GameKit").GKMatch;
declare namespace GKMatch { type Initializers = import("ns:native/ios/GameKit").GKMatch.Initializers; }
declare var GKMatchDelegate: typeof import("ns:native/ios/GameKit").GKMatchDelegate;
type GKMatchDelegate = import("ns:native/ios/GameKit").GKMatchDelegate;
declare var GKMatchRequest: typeof import("ns:native/ios/GameKit").GKMatchRequest;
type GKMatchRequest = import("ns:native/ios/GameKit").GKMatchRequest;
declare namespace GKMatchRequest { type Initializers = import("ns:native/ios/GameKit").GKMatchRequest.Initializers; }
declare var GKMatchSendDataMode: typeof import("ns:native/ios/GameKit").GKMatchSendDataMode;
type GKMatchSendDataMode = import("ns:native/ios/GameKit").GKMatchSendDataMode;
declare namespace GKMatchSendDataMode { type Reliable = import("ns:native/ios/GameKit").GKMatchSendDataMode.Reliable; type Unreliable = import("ns:native/ios/GameKit").GKMatchSendDataMode.Unreliable; }
declare var GKMatchType: typeof import("ns:native/ios/GameKit").GKMatchType;
type GKMatchType = import("ns:native/ios/GameKit").GKMatchType;
declare namespace GKMatchType { type PeerToPeer = import("ns:native/ios/GameKit").GKMatchType.PeerToPeer; type Hosted = import("ns:native/ios/GameKit").GKMatchType.Hosted; type TurnBased = import("ns:native/ios/GameKit").GKMatchType.TurnBased; }
declare var GKMatchedPlayers: typeof import("ns:native/ios/GameKit").GKMatchedPlayers;
type GKMatchedPlayers = import("ns:native/ios/GameKit").GKMatchedPlayers;
declare namespace GKMatchedPlayers { type Initializers = import("ns:native/ios/GameKit").GKMatchedPlayers.Initializers; }
declare var GKMatchmaker: typeof import("ns:native/ios/GameKit").GKMatchmaker;
type GKMatchmaker = import("ns:native/ios/GameKit").GKMatchmaker;
declare namespace GKMatchmaker { type Initializers = import("ns:native/ios/GameKit").GKMatchmaker.Initializers; }
declare var GKMatchmakerViewController: typeof import("ns:native/ios/GameKit").GKMatchmakerViewController;
type GKMatchmakerViewController = import("ns:native/ios/GameKit").GKMatchmakerViewController;
declare namespace GKMatchmakerViewController { type Initializers = import("ns:native/ios/GameKit").GKMatchmakerViewController.Initializers; }
declare var GKMatchmakerViewControllerDelegate: typeof import("ns:native/ios/GameKit").GKMatchmakerViewControllerDelegate;
type GKMatchmakerViewControllerDelegate = import("ns:native/ios/GameKit").GKMatchmakerViewControllerDelegate;
declare var GKMatchmakingMode: typeof import("ns:native/ios/GameKit").GKMatchmakingMode;
type GKMatchmakingMode = import("ns:native/ios/GameKit").GKMatchmakingMode;
declare namespace GKMatchmakingMode { type Default = import("ns:native/ios/GameKit").GKMatchmakingMode.Default; type NearbyOnly = import("ns:native/ios/GameKit").GKMatchmakingMode.NearbyOnly; type AutomatchOnly = import("ns:native/ios/GameKit").GKMatchmakingMode.AutomatchOnly; type InviteOnly = import("ns:native/ios/GameKit").GKMatchmakingMode.InviteOnly; }
declare var GKNotificationBanner: typeof import("ns:native/ios/GameKit").GKNotificationBanner;
type GKNotificationBanner = import("ns:native/ios/GameKit").GKNotificationBanner;
declare namespace GKNotificationBanner { type Initializers = import("ns:native/ios/GameKit").GKNotificationBanner.Initializers; }
declare var GKPeerConnectionState: typeof import("ns:native/ios/GameKit").GKPeerConnectionState;
type GKPeerConnectionState = import("ns:native/ios/GameKit").GKPeerConnectionState;
declare namespace GKPeerConnectionState { type StateAvailable = import("ns:native/ios/GameKit").GKPeerConnectionState.StateAvailable; type StateUnavailable = import("ns:native/ios/GameKit").GKPeerConnectionState.StateUnavailable; type StateConnected = import("ns:native/ios/GameKit").GKPeerConnectionState.StateConnected; type StateDisconnected = import("ns:native/ios/GameKit").GKPeerConnectionState.StateDisconnected; type StateConnecting = import("ns:native/ios/GameKit").GKPeerConnectionState.StateConnecting; type StateConnectedRelay = import("ns:native/ios/GameKit").GKPeerConnectionState.StateConnectedRelay; }
declare var GKPeerPickerConnectionType: typeof import("ns:native/ios/GameKit").GKPeerPickerConnectionType;
type GKPeerPickerConnectionType = import("ns:native/ios/GameKit").GKPeerPickerConnectionType;
declare namespace GKPeerPickerConnectionType { type Online = import("ns:native/ios/GameKit").GKPeerPickerConnectionType.Online; type Nearby = import("ns:native/ios/GameKit").GKPeerPickerConnectionType.Nearby; }
declare var GKPeerPickerController: typeof import("ns:native/ios/GameKit").GKPeerPickerController;
type GKPeerPickerController = import("ns:native/ios/GameKit").GKPeerPickerController;
declare namespace GKPeerPickerController { type Initializers = import("ns:native/ios/GameKit").GKPeerPickerController.Initializers; }
declare var GKPeerPickerControllerDelegate: typeof import("ns:native/ios/GameKit").GKPeerPickerControllerDelegate;
type GKPeerPickerControllerDelegate = import("ns:native/ios/GameKit").GKPeerPickerControllerDelegate;
declare var GKPhotoSize: typeof import("ns:native/ios/GameKit").GKPhotoSize;
type GKPhotoSize = import("ns:native/ios/GameKit").GKPhotoSize;
declare namespace GKPhotoSize { type Small = import("ns:native/ios/GameKit").GKPhotoSize.Small; type Normal = import("ns:native/ios/GameKit").GKPhotoSize.Normal; }
declare var GKPlayer: typeof import("ns:native/ios/GameKit").GKPlayer;
type GKPlayer = import("ns:native/ios/GameKit").GKPlayer;
declare namespace GKPlayer { type Initializers = import("ns:native/ios/GameKit").GKPlayer.Initializers; }
declare var GKPlayerAuthenticationDidChangeNotificationName: typeof import("ns:native/ios/GameKit").GKPlayerAuthenticationDidChangeNotificationName;
declare var GKPlayerConnectionState: typeof import("ns:native/ios/GameKit").GKPlayerConnectionState;
type GKPlayerConnectionState = import("ns:native/ios/GameKit").GKPlayerConnectionState;
declare namespace GKPlayerConnectionState { type StateUnknown = import("ns:native/ios/GameKit").GKPlayerConnectionState.StateUnknown; type StateConnected = import("ns:native/ios/GameKit").GKPlayerConnectionState.StateConnected; type StateDisconnected = import("ns:native/ios/GameKit").GKPlayerConnectionState.StateDisconnected; }
declare var GKPlayerDidChangeNotificationName: typeof import("ns:native/ios/GameKit").GKPlayerDidChangeNotificationName;
declare var GKPlayerIDNoLongerAvailable: typeof import("ns:native/ios/GameKit").GKPlayerIDNoLongerAvailable;
declare var GKReleaseState: typeof import("ns:native/ios/GameKit").GKReleaseState;
type GKReleaseState = import("ns:native/ios/GameKit").GKReleaseState;
declare namespace GKReleaseState { type Unknown = import("ns:native/ios/GameKit").GKReleaseState.Unknown; type Released = import("ns:native/ios/GameKit").GKReleaseState.Released; type Prereleased = import("ns:native/ios/GameKit").GKReleaseState.Prereleased; }
declare var GKSavedGame: typeof import("ns:native/ios/GameKit").GKSavedGame;
type GKSavedGame = import("ns:native/ios/GameKit").GKSavedGame;
declare namespace GKSavedGame { type Initializers = import("ns:native/ios/GameKit").GKSavedGame.Initializers; }
declare var GKSavedGameListener: typeof import("ns:native/ios/GameKit").GKSavedGameListener;
type GKSavedGameListener = import("ns:native/ios/GameKit").GKSavedGameListener;
declare var GKScore: typeof import("ns:native/ios/GameKit").GKScore;
type GKScore = import("ns:native/ios/GameKit").GKScore;
declare namespace GKScore { type Initializers = import("ns:native/ios/GameKit").GKScore.Initializers; }
declare var GKScoreChallenge: typeof import("ns:native/ios/GameKit").GKScoreChallenge;
type GKScoreChallenge = import("ns:native/ios/GameKit").GKScoreChallenge;
declare namespace GKScoreChallenge { type Initializers = import("ns:native/ios/GameKit").GKScoreChallenge.Initializers; }
declare var GKSendDataMode: typeof import("ns:native/ios/GameKit").GKSendDataMode;
type GKSendDataMode = import("ns:native/ios/GameKit").GKSendDataMode;
declare namespace GKSendDataMode { type Reliable = import("ns:native/ios/GameKit").GKSendDataMode.Reliable; type Unreliable = import("ns:native/ios/GameKit").GKSendDataMode.Unreliable; }
declare var GKSession: typeof import("ns:native/ios/GameKit").GKSession;
type GKSession = import("ns:native/ios/GameKit").GKSession;
declare namespace GKSession { type Initializers = import("ns:native/ios/GameKit").GKSession.Initializers; }
declare var GKSessionDelegate: typeof import("ns:native/ios/GameKit").GKSessionDelegate;
type GKSessionDelegate = import("ns:native/ios/GameKit").GKSessionDelegate;
declare var GKSessionError: typeof import("ns:native/ios/GameKit").GKSessionError;
type GKSessionError = import("ns:native/ios/GameKit").GKSessionError;
declare namespace GKSessionError { type InvalidParameterError = import("ns:native/ios/GameKit").GKSessionError.InvalidParameterError; type PeerNotFoundError = import("ns:native/ios/GameKit").GKSessionError.PeerNotFoundError; type DeclinedError = import("ns:native/ios/GameKit").GKSessionError.DeclinedError; type TimedOutError = import("ns:native/ios/GameKit").GKSessionError.TimedOutError; type CancelledError = import("ns:native/ios/GameKit").GKSessionError.CancelledError; type ConnectionFailedError = import("ns:native/ios/GameKit").GKSessionError.ConnectionFailedError; type ConnectionClosedError = import("ns:native/ios/GameKit").GKSessionError.ConnectionClosedError; type DataTooBigError = import("ns:native/ios/GameKit").GKSessionError.DataTooBigError; type NotConnectedError = import("ns:native/ios/GameKit").GKSessionError.NotConnectedError; type CannotEnableError = import("ns:native/ios/GameKit").GKSessionError.CannotEnableError; type InProgressError = import("ns:native/ios/GameKit").GKSessionError.InProgressError; type ConnectivityError = import("ns:native/ios/GameKit").GKSessionError.ConnectivityError; type TransportError = import("ns:native/ios/GameKit").GKSessionError.TransportError; type InternalError = import("ns:native/ios/GameKit").GKSessionError.InternalError; type UnknownError = import("ns:native/ios/GameKit").GKSessionError.UnknownError; type SystemError = import("ns:native/ios/GameKit").GKSessionError.SystemError; }
declare var GKSessionErrorDomain: typeof import("ns:native/ios/GameKit").GKSessionErrorDomain;
declare var GKSessionMode: typeof import("ns:native/ios/GameKit").GKSessionMode;
type GKSessionMode = import("ns:native/ios/GameKit").GKSessionMode;
declare namespace GKSessionMode { type Server = import("ns:native/ios/GameKit").GKSessionMode.Server; type Client = import("ns:native/ios/GameKit").GKSessionMode.Client; type Peer = import("ns:native/ios/GameKit").GKSessionMode.Peer; }
declare var GKTransportType: typeof import("ns:native/ios/GameKit").GKTransportType;
type GKTransportType = import("ns:native/ios/GameKit").GKTransportType;
declare namespace GKTransportType { type Unreliable = import("ns:native/ios/GameKit").GKTransportType.Unreliable; type Reliable = import("ns:native/ios/GameKit").GKTransportType.Reliable; }
declare var GKTurnBasedEventHandler: typeof import("ns:native/ios/GameKit").GKTurnBasedEventHandler;
type GKTurnBasedEventHandler = import("ns:native/ios/GameKit").GKTurnBasedEventHandler;
declare namespace GKTurnBasedEventHandler { type Initializers = import("ns:native/ios/GameKit").GKTurnBasedEventHandler.Initializers; }
declare var GKTurnBasedEventHandlerDelegate: typeof import("ns:native/ios/GameKit").GKTurnBasedEventHandlerDelegate;
type GKTurnBasedEventHandlerDelegate = import("ns:native/ios/GameKit").GKTurnBasedEventHandlerDelegate;
declare var GKTurnBasedEventListener: typeof import("ns:native/ios/GameKit").GKTurnBasedEventListener;
type GKTurnBasedEventListener = import("ns:native/ios/GameKit").GKTurnBasedEventListener;
declare var GKTurnBasedExchange: typeof import("ns:native/ios/GameKit").GKTurnBasedExchange;
type GKTurnBasedExchange = import("ns:native/ios/GameKit").GKTurnBasedExchange;
declare namespace GKTurnBasedExchange { type Initializers = import("ns:native/ios/GameKit").GKTurnBasedExchange.Initializers; }
declare var GKTurnBasedExchangeReply: typeof import("ns:native/ios/GameKit").GKTurnBasedExchangeReply;
type GKTurnBasedExchangeReply = import("ns:native/ios/GameKit").GKTurnBasedExchangeReply;
declare namespace GKTurnBasedExchangeReply { type Initializers = import("ns:native/ios/GameKit").GKTurnBasedExchangeReply.Initializers; }
declare var GKTurnBasedExchangeStatus: typeof import("ns:native/ios/GameKit").GKTurnBasedExchangeStatus;
type GKTurnBasedExchangeStatus = import("ns:native/ios/GameKit").GKTurnBasedExchangeStatus;
declare namespace GKTurnBasedExchangeStatus { type Unknown = import("ns:native/ios/GameKit").GKTurnBasedExchangeStatus.Unknown; type Active = import("ns:native/ios/GameKit").GKTurnBasedExchangeStatus.Active; type Complete = import("ns:native/ios/GameKit").GKTurnBasedExchangeStatus.Complete; type Resolved = import("ns:native/ios/GameKit").GKTurnBasedExchangeStatus.Resolved; type Canceled = import("ns:native/ios/GameKit").GKTurnBasedExchangeStatus.Canceled; }
declare var GKTurnBasedMatch: typeof import("ns:native/ios/GameKit").GKTurnBasedMatch;
type GKTurnBasedMatch = import("ns:native/ios/GameKit").GKTurnBasedMatch;
declare namespace GKTurnBasedMatch { type Initializers = import("ns:native/ios/GameKit").GKTurnBasedMatch.Initializers; }
declare var GKTurnBasedMatchOutcome: typeof import("ns:native/ios/GameKit").GKTurnBasedMatchOutcome;
type GKTurnBasedMatchOutcome = import("ns:native/ios/GameKit").GKTurnBasedMatchOutcome;
declare namespace GKTurnBasedMatchOutcome { type None = import("ns:native/ios/GameKit").GKTurnBasedMatchOutcome.None; type Quit = import("ns:native/ios/GameKit").GKTurnBasedMatchOutcome.Quit; type Won = import("ns:native/ios/GameKit").GKTurnBasedMatchOutcome.Won; type Lost = import("ns:native/ios/GameKit").GKTurnBasedMatchOutcome.Lost; type Tied = import("ns:native/ios/GameKit").GKTurnBasedMatchOutcome.Tied; type TimeExpired = import("ns:native/ios/GameKit").GKTurnBasedMatchOutcome.TimeExpired; type First = import("ns:native/ios/GameKit").GKTurnBasedMatchOutcome.First; type Second = import("ns:native/ios/GameKit").GKTurnBasedMatchOutcome.Second; type Third = import("ns:native/ios/GameKit").GKTurnBasedMatchOutcome.Third; type Fourth = import("ns:native/ios/GameKit").GKTurnBasedMatchOutcome.Fourth; type CustomRange = import("ns:native/ios/GameKit").GKTurnBasedMatchOutcome.CustomRange; }
declare var GKTurnBasedMatchStatus: typeof import("ns:native/ios/GameKit").GKTurnBasedMatchStatus;
type GKTurnBasedMatchStatus = import("ns:native/ios/GameKit").GKTurnBasedMatchStatus;
declare namespace GKTurnBasedMatchStatus { type Unknown = import("ns:native/ios/GameKit").GKTurnBasedMatchStatus.Unknown; type Open = import("ns:native/ios/GameKit").GKTurnBasedMatchStatus.Open; type Ended = import("ns:native/ios/GameKit").GKTurnBasedMatchStatus.Ended; type Matching = import("ns:native/ios/GameKit").GKTurnBasedMatchStatus.Matching; }
declare var GKTurnBasedMatchmakerViewController: typeof import("ns:native/ios/GameKit").GKTurnBasedMatchmakerViewController;
type GKTurnBasedMatchmakerViewController = import("ns:native/ios/GameKit").GKTurnBasedMatchmakerViewController;
declare namespace GKTurnBasedMatchmakerViewController { type Initializers = import("ns:native/ios/GameKit").GKTurnBasedMatchmakerViewController.Initializers; }
declare var GKTurnBasedMatchmakerViewControllerDelegate: typeof import("ns:native/ios/GameKit").GKTurnBasedMatchmakerViewControllerDelegate;
type GKTurnBasedMatchmakerViewControllerDelegate = import("ns:native/ios/GameKit").GKTurnBasedMatchmakerViewControllerDelegate;
declare var GKTurnBasedParticipant: typeof import("ns:native/ios/GameKit").GKTurnBasedParticipant;
type GKTurnBasedParticipant = import("ns:native/ios/GameKit").GKTurnBasedParticipant;
declare namespace GKTurnBasedParticipant { type Initializers = import("ns:native/ios/GameKit").GKTurnBasedParticipant.Initializers; }
declare var GKTurnBasedParticipantStatus: typeof import("ns:native/ios/GameKit").GKTurnBasedParticipantStatus;
type GKTurnBasedParticipantStatus = import("ns:native/ios/GameKit").GKTurnBasedParticipantStatus;
declare namespace GKTurnBasedParticipantStatus { type Unknown = import("ns:native/ios/GameKit").GKTurnBasedParticipantStatus.Unknown; type Invited = import("ns:native/ios/GameKit").GKTurnBasedParticipantStatus.Invited; type Declined = import("ns:native/ios/GameKit").GKTurnBasedParticipantStatus.Declined; type Matching = import("ns:native/ios/GameKit").GKTurnBasedParticipantStatus.Matching; type Active = import("ns:native/ios/GameKit").GKTurnBasedParticipantStatus.Active; type Done = import("ns:native/ios/GameKit").GKTurnBasedParticipantStatus.Done; }
declare var GKTurnTimeoutDefault: typeof import("ns:native/ios/GameKit").GKTurnTimeoutDefault;
declare var GKTurnTimeoutNone: typeof import("ns:native/ios/GameKit").GKTurnTimeoutNone;
declare var GKVoiceChat: typeof import("ns:native/ios/GameKit").GKVoiceChat;
type GKVoiceChat = import("ns:native/ios/GameKit").GKVoiceChat;
declare namespace GKVoiceChat { type Initializers = import("ns:native/ios/GameKit").GKVoiceChat.Initializers; }
declare var GKVoiceChatClient: typeof import("ns:native/ios/GameKit").GKVoiceChatClient;
type GKVoiceChatClient = import("ns:native/ios/GameKit").GKVoiceChatClient;
declare var GKVoiceChatPlayerState: typeof import("ns:native/ios/GameKit").GKVoiceChatPlayerState;
type GKVoiceChatPlayerState = import("ns:native/ios/GameKit").GKVoiceChatPlayerState;
declare namespace GKVoiceChatPlayerState { type Connected = import("ns:native/ios/GameKit").GKVoiceChatPlayerState.Connected; type Disconnected = import("ns:native/ios/GameKit").GKVoiceChatPlayerState.Disconnected; type Speaking = import("ns:native/ios/GameKit").GKVoiceChatPlayerState.Speaking; type Silent = import("ns:native/ios/GameKit").GKVoiceChatPlayerState.Silent; type Connecting = import("ns:native/ios/GameKit").GKVoiceChatPlayerState.Connecting; }
declare var GKVoiceChatService: typeof import("ns:native/ios/GameKit").GKVoiceChatService;
type GKVoiceChatService = import("ns:native/ios/GameKit").GKVoiceChatService;
declare namespace GKVoiceChatService { type Initializers = import("ns:native/ios/GameKit").GKVoiceChatService.Initializers; }
declare var GKVoiceChatServiceError: typeof import("ns:native/ios/GameKit").GKVoiceChatServiceError;
type GKVoiceChatServiceError = import("ns:native/ios/GameKit").GKVoiceChatServiceError;
declare namespace GKVoiceChatServiceError { type InternalError = import("ns:native/ios/GameKit").GKVoiceChatServiceError.InternalError; type NoRemotePacketsError = import("ns:native/ios/GameKit").GKVoiceChatServiceError.NoRemotePacketsError; type UnableToConnectError = import("ns:native/ios/GameKit").GKVoiceChatServiceError.UnableToConnectError; type RemoteParticipantHangupError = import("ns:native/ios/GameKit").GKVoiceChatServiceError.RemoteParticipantHangupError; type InvalidCallIDError = import("ns:native/ios/GameKit").GKVoiceChatServiceError.InvalidCallIDError; type AudioUnavailableError = import("ns:native/ios/GameKit").GKVoiceChatServiceError.AudioUnavailableError; type UninitializedClientError = import("ns:native/ios/GameKit").GKVoiceChatServiceError.UninitializedClientError; type ClientMissingRequiredMethodsError = import("ns:native/ios/GameKit").GKVoiceChatServiceError.ClientMissingRequiredMethodsError; type RemoteParticipantBusyError = import("ns:native/ios/GameKit").GKVoiceChatServiceError.RemoteParticipantBusyError; type RemoteParticipantCancelledError = import("ns:native/ios/GameKit").GKVoiceChatServiceError.RemoteParticipantCancelledError; type RemoteParticipantResponseInvalidError = import("ns:native/ios/GameKit").GKVoiceChatServiceError.RemoteParticipantResponseInvalidError; type RemoteParticipantDeclinedInviteError = import("ns:native/ios/GameKit").GKVoiceChatServiceError.RemoteParticipantDeclinedInviteError; type MethodCurrentlyInvalidError = import("ns:native/ios/GameKit").GKVoiceChatServiceError.MethodCurrentlyInvalidError; type NetworkConfigurationError = import("ns:native/ios/GameKit").GKVoiceChatServiceError.NetworkConfigurationError; type UnsupportedRemoteVersionError = import("ns:native/ios/GameKit").GKVoiceChatServiceError.UnsupportedRemoteVersionError; type OutOfMemoryError = import("ns:native/ios/GameKit").GKVoiceChatServiceError.OutOfMemoryError; type InvalidParameterError = import("ns:native/ios/GameKit").GKVoiceChatServiceError.InvalidParameterError; }
declare var GKVoiceChatServiceErrorDomain: typeof import("ns:native/ios/GameKit").GKVoiceChatServiceErrorDomain;

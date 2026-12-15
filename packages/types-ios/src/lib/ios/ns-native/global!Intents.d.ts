/// <reference path="./ns!Intents.d.ts" />
/// <reference path="./global!CoreGraphics.d.ts" />
/// <reference path="./global!CoreLocation.d.ts" />
/// <reference path="./global!UserNotifications.d.ts" />
declare var INAccountType: typeof import("ns:native/ios/Intents").INAccountType;
type INAccountType = import("ns:native/ios/Intents").INAccountType;
declare namespace INAccountType { type Unknown = import("ns:native/ios/Intents").INAccountType.Unknown; type Checking = import("ns:native/ios/Intents").INAccountType.Checking; type Credit = import("ns:native/ios/Intents").INAccountType.Credit; type Debit = import("ns:native/ios/Intents").INAccountType.Debit; type Investment = import("ns:native/ios/Intents").INAccountType.Investment; type Mortgage = import("ns:native/ios/Intents").INAccountType.Mortgage; type Prepaid = import("ns:native/ios/Intents").INAccountType.Prepaid; type Saving = import("ns:native/ios/Intents").INAccountType.Saving; }
declare var INAccountTypeResolutionResult: typeof import("ns:native/ios/Intents").INAccountTypeResolutionResult;
type INAccountTypeResolutionResult = import("ns:native/ios/Intents").INAccountTypeResolutionResult;
declare namespace INAccountTypeResolutionResult { type Initializers = import("ns:native/ios/Intents").INAccountTypeResolutionResult.Initializers; }
declare var INActivateCarSignalIntent: typeof import("ns:native/ios/Intents").INActivateCarSignalIntent;
type INActivateCarSignalIntent = import("ns:native/ios/Intents").INActivateCarSignalIntent;
declare namespace INActivateCarSignalIntent { type Initializers = import("ns:native/ios/Intents").INActivateCarSignalIntent.Initializers; }
declare var INActivateCarSignalIntentHandling: typeof import("ns:native/ios/Intents").INActivateCarSignalIntentHandling;
type INActivateCarSignalIntentHandling = import("ns:native/ios/Intents").INActivateCarSignalIntentHandling;
declare var INActivateCarSignalIntentResponse: typeof import("ns:native/ios/Intents").INActivateCarSignalIntentResponse;
type INActivateCarSignalIntentResponse = import("ns:native/ios/Intents").INActivateCarSignalIntentResponse;
declare namespace INActivateCarSignalIntentResponse { type Initializers = import("ns:native/ios/Intents").INActivateCarSignalIntentResponse.Initializers; }
declare var INActivateCarSignalIntentResponseCode: typeof import("ns:native/ios/Intents").INActivateCarSignalIntentResponseCode;
type INActivateCarSignalIntentResponseCode = import("ns:native/ios/Intents").INActivateCarSignalIntentResponseCode;
declare namespace INActivateCarSignalIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INActivateCarSignalIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INActivateCarSignalIntentResponseCode.Ready; type InProgress = import("ns:native/ios/Intents").INActivateCarSignalIntentResponseCode.InProgress; type Success = import("ns:native/ios/Intents").INActivateCarSignalIntentResponseCode.Success; type Failure = import("ns:native/ios/Intents").INActivateCarSignalIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INActivateCarSignalIntentResponseCode.FailureRequiringAppLaunch; }
declare var INAddMediaIntent: typeof import("ns:native/ios/Intents").INAddMediaIntent;
type INAddMediaIntent = import("ns:native/ios/Intents").INAddMediaIntent;
declare namespace INAddMediaIntent { type Initializers = import("ns:native/ios/Intents").INAddMediaIntent.Initializers; }
declare var INAddMediaIntentHandling: typeof import("ns:native/ios/Intents").INAddMediaIntentHandling;
type INAddMediaIntentHandling = import("ns:native/ios/Intents").INAddMediaIntentHandling;
declare var INAddMediaIntentResponse: typeof import("ns:native/ios/Intents").INAddMediaIntentResponse;
type INAddMediaIntentResponse = import("ns:native/ios/Intents").INAddMediaIntentResponse;
declare namespace INAddMediaIntentResponse { type Initializers = import("ns:native/ios/Intents").INAddMediaIntentResponse.Initializers; }
declare var INAddMediaIntentResponseCode: typeof import("ns:native/ios/Intents").INAddMediaIntentResponseCode;
type INAddMediaIntentResponseCode = import("ns:native/ios/Intents").INAddMediaIntentResponseCode;
declare namespace INAddMediaIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INAddMediaIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INAddMediaIntentResponseCode.Ready; type InProgress = import("ns:native/ios/Intents").INAddMediaIntentResponseCode.InProgress; type Success = import("ns:native/ios/Intents").INAddMediaIntentResponseCode.Success; type HandleInApp = import("ns:native/ios/Intents").INAddMediaIntentResponseCode.HandleInApp; type Failure = import("ns:native/ios/Intents").INAddMediaIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INAddMediaIntentResponseCode.FailureRequiringAppLaunch; }
declare var INAddMediaMediaDestinationResolutionResult: typeof import("ns:native/ios/Intents").INAddMediaMediaDestinationResolutionResult;
type INAddMediaMediaDestinationResolutionResult = import("ns:native/ios/Intents").INAddMediaMediaDestinationResolutionResult;
declare namespace INAddMediaMediaDestinationResolutionResult { type Initializers = import("ns:native/ios/Intents").INAddMediaMediaDestinationResolutionResult.Initializers; }
declare var INAddMediaMediaDestinationUnsupportedReason: typeof import("ns:native/ios/Intents").INAddMediaMediaDestinationUnsupportedReason;
type INAddMediaMediaDestinationUnsupportedReason = import("ns:native/ios/Intents").INAddMediaMediaDestinationUnsupportedReason;
declare namespace INAddMediaMediaDestinationUnsupportedReason { type PlaylistNameNotFound = import("ns:native/ios/Intents").INAddMediaMediaDestinationUnsupportedReason.PlaylistNameNotFound; type PlaylistNotEditable = import("ns:native/ios/Intents").INAddMediaMediaDestinationUnsupportedReason.PlaylistNotEditable; }
declare var INAddMediaMediaItemResolutionResult: typeof import("ns:native/ios/Intents").INAddMediaMediaItemResolutionResult;
type INAddMediaMediaItemResolutionResult = import("ns:native/ios/Intents").INAddMediaMediaItemResolutionResult;
declare namespace INAddMediaMediaItemResolutionResult { type Initializers = import("ns:native/ios/Intents").INAddMediaMediaItemResolutionResult.Initializers; }
declare var INAddMediaMediaItemUnsupportedReason: typeof import("ns:native/ios/Intents").INAddMediaMediaItemUnsupportedReason;
type INAddMediaMediaItemUnsupportedReason = import("ns:native/ios/Intents").INAddMediaMediaItemUnsupportedReason;
declare namespace INAddMediaMediaItemUnsupportedReason { type LoginRequired = import("ns:native/ios/Intents").INAddMediaMediaItemUnsupportedReason.LoginRequired; type SubscriptionRequired = import("ns:native/ios/Intents").INAddMediaMediaItemUnsupportedReason.SubscriptionRequired; type UnsupportedMediaType = import("ns:native/ios/Intents").INAddMediaMediaItemUnsupportedReason.UnsupportedMediaType; type ExplicitContentSettings = import("ns:native/ios/Intents").INAddMediaMediaItemUnsupportedReason.ExplicitContentSettings; type CellularDataSettings = import("ns:native/ios/Intents").INAddMediaMediaItemUnsupportedReason.CellularDataSettings; type RestrictedContent = import("ns:native/ios/Intents").INAddMediaMediaItemUnsupportedReason.RestrictedContent; type ServiceUnavailable = import("ns:native/ios/Intents").INAddMediaMediaItemUnsupportedReason.ServiceUnavailable; type RegionRestriction = import("ns:native/ios/Intents").INAddMediaMediaItemUnsupportedReason.RegionRestriction; }
declare var INAddTasksIntent: typeof import("ns:native/ios/Intents").INAddTasksIntent;
type INAddTasksIntent = import("ns:native/ios/Intents").INAddTasksIntent;
declare namespace INAddTasksIntent { type Initializers = import("ns:native/ios/Intents").INAddTasksIntent.Initializers; }
declare var INAddTasksIntentHandling: typeof import("ns:native/ios/Intents").INAddTasksIntentHandling;
type INAddTasksIntentHandling = import("ns:native/ios/Intents").INAddTasksIntentHandling;
declare var INAddTasksIntentResponse: typeof import("ns:native/ios/Intents").INAddTasksIntentResponse;
type INAddTasksIntentResponse = import("ns:native/ios/Intents").INAddTasksIntentResponse;
declare namespace INAddTasksIntentResponse { type Initializers = import("ns:native/ios/Intents").INAddTasksIntentResponse.Initializers; }
declare var INAddTasksIntentResponseCode: typeof import("ns:native/ios/Intents").INAddTasksIntentResponseCode;
type INAddTasksIntentResponseCode = import("ns:native/ios/Intents").INAddTasksIntentResponseCode;
declare namespace INAddTasksIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INAddTasksIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INAddTasksIntentResponseCode.Ready; type InProgress = import("ns:native/ios/Intents").INAddTasksIntentResponseCode.InProgress; type Success = import("ns:native/ios/Intents").INAddTasksIntentResponseCode.Success; type Failure = import("ns:native/ios/Intents").INAddTasksIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INAddTasksIntentResponseCode.FailureRequiringAppLaunch; }
declare var INAddTasksTargetTaskListConfirmationReason: typeof import("ns:native/ios/Intents").INAddTasksTargetTaskListConfirmationReason;
type INAddTasksTargetTaskListConfirmationReason = import("ns:native/ios/Intents").INAddTasksTargetTaskListConfirmationReason;
declare namespace INAddTasksTargetTaskListConfirmationReason { type ListShouldBeCreated = import("ns:native/ios/Intents").INAddTasksTargetTaskListConfirmationReason.ListShouldBeCreated; }
declare var INAddTasksTargetTaskListResolutionResult: typeof import("ns:native/ios/Intents").INAddTasksTargetTaskListResolutionResult;
type INAddTasksTargetTaskListResolutionResult = import("ns:native/ios/Intents").INAddTasksTargetTaskListResolutionResult;
declare namespace INAddTasksTargetTaskListResolutionResult { type Initializers = import("ns:native/ios/Intents").INAddTasksTargetTaskListResolutionResult.Initializers; }
declare var INAddTasksTemporalEventTriggerResolutionResult: typeof import("ns:native/ios/Intents").INAddTasksTemporalEventTriggerResolutionResult;
type INAddTasksTemporalEventTriggerResolutionResult = import("ns:native/ios/Intents").INAddTasksTemporalEventTriggerResolutionResult;
declare namespace INAddTasksTemporalEventTriggerResolutionResult { type Initializers = import("ns:native/ios/Intents").INAddTasksTemporalEventTriggerResolutionResult.Initializers; }
declare var INAddTasksTemporalEventTriggerUnsupportedReason: typeof import("ns:native/ios/Intents").INAddTasksTemporalEventTriggerUnsupportedReason;
type INAddTasksTemporalEventTriggerUnsupportedReason = import("ns:native/ios/Intents").INAddTasksTemporalEventTriggerUnsupportedReason;
declare namespace INAddTasksTemporalEventTriggerUnsupportedReason { type TimeInPast = import("ns:native/ios/Intents").INAddTasksTemporalEventTriggerUnsupportedReason.TimeInPast; type InvalidRecurrence = import("ns:native/ios/Intents").INAddTasksTemporalEventTriggerUnsupportedReason.InvalidRecurrence; }
declare var INAirline: typeof import("ns:native/ios/Intents").INAirline;
type INAirline = import("ns:native/ios/Intents").INAirline;
declare namespace INAirline { type Initializers = import("ns:native/ios/Intents").INAirline.Initializers; }
declare var INAirport: typeof import("ns:native/ios/Intents").INAirport;
type INAirport = import("ns:native/ios/Intents").INAirport;
declare namespace INAirport { type Initializers = import("ns:native/ios/Intents").INAirport.Initializers; }
declare var INAirportGate: typeof import("ns:native/ios/Intents").INAirportGate;
type INAirportGate = import("ns:native/ios/Intents").INAirportGate;
declare namespace INAirportGate { type Initializers = import("ns:native/ios/Intents").INAirportGate.Initializers; }
declare var INAmountType: typeof import("ns:native/ios/Intents").INAmountType;
type INAmountType = import("ns:native/ios/Intents").INAmountType;
declare namespace INAmountType { type Unknown = import("ns:native/ios/Intents").INAmountType.Unknown; type MinimumDue = import("ns:native/ios/Intents").INAmountType.MinimumDue; type AmountDue = import("ns:native/ios/Intents").INAmountType.AmountDue; type CurrentBalance = import("ns:native/ios/Intents").INAmountType.CurrentBalance; type MaximumTransferAmount = import("ns:native/ios/Intents").INAmountType.MaximumTransferAmount; type MinimumTransferAmount = import("ns:native/ios/Intents").INAmountType.MinimumTransferAmount; type StatementBalance = import("ns:native/ios/Intents").INAmountType.StatementBalance; }
declare var INAnswerCallIntent: typeof import("ns:native/ios/Intents").INAnswerCallIntent;
type INAnswerCallIntent = import("ns:native/ios/Intents").INAnswerCallIntent;
declare namespace INAnswerCallIntent { type Initializers = import("ns:native/ios/Intents").INAnswerCallIntent.Initializers; }
declare var INAnswerCallIntentHandling: typeof import("ns:native/ios/Intents").INAnswerCallIntentHandling;
type INAnswerCallIntentHandling = import("ns:native/ios/Intents").INAnswerCallIntentHandling;
declare var INAnswerCallIntentIdentifier: typeof import("ns:native/ios/Intents").INAnswerCallIntentIdentifier;
declare var INAnswerCallIntentResponse: typeof import("ns:native/ios/Intents").INAnswerCallIntentResponse;
type INAnswerCallIntentResponse = import("ns:native/ios/Intents").INAnswerCallIntentResponse;
declare namespace INAnswerCallIntentResponse { type Initializers = import("ns:native/ios/Intents").INAnswerCallIntentResponse.Initializers; }
declare var INAnswerCallIntentResponseCode: typeof import("ns:native/ios/Intents").INAnswerCallIntentResponseCode;
type INAnswerCallIntentResponseCode = import("ns:native/ios/Intents").INAnswerCallIntentResponseCode;
declare namespace INAnswerCallIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INAnswerCallIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INAnswerCallIntentResponseCode.Ready; type ContinueInApp = import("ns:native/ios/Intents").INAnswerCallIntentResponseCode.ContinueInApp; type InProgress = import("ns:native/ios/Intents").INAnswerCallIntentResponseCode.InProgress; type Success = import("ns:native/ios/Intents").INAnswerCallIntentResponseCode.Success; type Failure = import("ns:native/ios/Intents").INAnswerCallIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INAnswerCallIntentResponseCode.FailureRequiringAppLaunch; }
declare var INAppendToNoteIntent: typeof import("ns:native/ios/Intents").INAppendToNoteIntent;
type INAppendToNoteIntent = import("ns:native/ios/Intents").INAppendToNoteIntent;
declare namespace INAppendToNoteIntent { type Initializers = import("ns:native/ios/Intents").INAppendToNoteIntent.Initializers; }
declare var INAppendToNoteIntentHandling: typeof import("ns:native/ios/Intents").INAppendToNoteIntentHandling;
type INAppendToNoteIntentHandling = import("ns:native/ios/Intents").INAppendToNoteIntentHandling;
declare var INAppendToNoteIntentResponse: typeof import("ns:native/ios/Intents").INAppendToNoteIntentResponse;
type INAppendToNoteIntentResponse = import("ns:native/ios/Intents").INAppendToNoteIntentResponse;
declare namespace INAppendToNoteIntentResponse { type Initializers = import("ns:native/ios/Intents").INAppendToNoteIntentResponse.Initializers; }
declare var INAppendToNoteIntentResponseCode: typeof import("ns:native/ios/Intents").INAppendToNoteIntentResponseCode;
type INAppendToNoteIntentResponseCode = import("ns:native/ios/Intents").INAppendToNoteIntentResponseCode;
declare namespace INAppendToNoteIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INAppendToNoteIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INAppendToNoteIntentResponseCode.Ready; type InProgress = import("ns:native/ios/Intents").INAppendToNoteIntentResponseCode.InProgress; type Success = import("ns:native/ios/Intents").INAppendToNoteIntentResponseCode.Success; type Failure = import("ns:native/ios/Intents").INAppendToNoteIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INAppendToNoteIntentResponseCode.FailureRequiringAppLaunch; type FailureCannotUpdatePasswordProtectedNote = import("ns:native/ios/Intents").INAppendToNoteIntentResponseCode.FailureCannotUpdatePasswordProtectedNote; }
declare var INBalanceAmount: typeof import("ns:native/ios/Intents").INBalanceAmount;
type INBalanceAmount = import("ns:native/ios/Intents").INBalanceAmount;
declare namespace INBalanceAmount { type Initializers = import("ns:native/ios/Intents").INBalanceAmount.Initializers; }
declare var INBalanceType: typeof import("ns:native/ios/Intents").INBalanceType;
type INBalanceType = import("ns:native/ios/Intents").INBalanceType;
declare namespace INBalanceType { type Unknown = import("ns:native/ios/Intents").INBalanceType.Unknown; type Money = import("ns:native/ios/Intents").INBalanceType.Money; type Points = import("ns:native/ios/Intents").INBalanceType.Points; type Miles = import("ns:native/ios/Intents").INBalanceType.Miles; }
declare var INBalanceTypeResolutionResult: typeof import("ns:native/ios/Intents").INBalanceTypeResolutionResult;
type INBalanceTypeResolutionResult = import("ns:native/ios/Intents").INBalanceTypeResolutionResult;
declare namespace INBalanceTypeResolutionResult { type Initializers = import("ns:native/ios/Intents").INBalanceTypeResolutionResult.Initializers; }
declare var INBillDetails: typeof import("ns:native/ios/Intents").INBillDetails;
type INBillDetails = import("ns:native/ios/Intents").INBillDetails;
declare namespace INBillDetails { type Initializers = import("ns:native/ios/Intents").INBillDetails.Initializers; }
declare var INBillPayee: typeof import("ns:native/ios/Intents").INBillPayee;
type INBillPayee = import("ns:native/ios/Intents").INBillPayee;
declare namespace INBillPayee { type Initializers = import("ns:native/ios/Intents").INBillPayee.Initializers; }
declare var INBillPayeeResolutionResult: typeof import("ns:native/ios/Intents").INBillPayeeResolutionResult;
type INBillPayeeResolutionResult = import("ns:native/ios/Intents").INBillPayeeResolutionResult;
declare namespace INBillPayeeResolutionResult { type Initializers = import("ns:native/ios/Intents").INBillPayeeResolutionResult.Initializers; }
declare var INBillType: typeof import("ns:native/ios/Intents").INBillType;
type INBillType = import("ns:native/ios/Intents").INBillType;
declare namespace INBillType { type Unknown = import("ns:native/ios/Intents").INBillType.Unknown; type AutoInsurance = import("ns:native/ios/Intents").INBillType.AutoInsurance; type Cable = import("ns:native/ios/Intents").INBillType.Cable; type CarLease = import("ns:native/ios/Intents").INBillType.CarLease; type CarLoan = import("ns:native/ios/Intents").INBillType.CarLoan; type CreditCard = import("ns:native/ios/Intents").INBillType.CreditCard; type Electricity = import("ns:native/ios/Intents").INBillType.Electricity; type Gas = import("ns:native/ios/Intents").INBillType.Gas; type GarbageAndRecycling = import("ns:native/ios/Intents").INBillType.GarbageAndRecycling; type HealthInsurance = import("ns:native/ios/Intents").INBillType.HealthInsurance; type HomeInsurance = import("ns:native/ios/Intents").INBillType.HomeInsurance; type Internet = import("ns:native/ios/Intents").INBillType.Internet; type LifeInsurance = import("ns:native/ios/Intents").INBillType.LifeInsurance; type Mortgage = import("ns:native/ios/Intents").INBillType.Mortgage; type MusicStreaming = import("ns:native/ios/Intents").INBillType.MusicStreaming; type Phone = import("ns:native/ios/Intents").INBillType.Phone; type Rent = import("ns:native/ios/Intents").INBillType.Rent; type Sewer = import("ns:native/ios/Intents").INBillType.Sewer; type StudentLoan = import("ns:native/ios/Intents").INBillType.StudentLoan; type TrafficTicket = import("ns:native/ios/Intents").INBillType.TrafficTicket; type Tuition = import("ns:native/ios/Intents").INBillType.Tuition; type Utilities = import("ns:native/ios/Intents").INBillType.Utilities; type Water = import("ns:native/ios/Intents").INBillType.Water; }
declare var INBillTypeResolutionResult: typeof import("ns:native/ios/Intents").INBillTypeResolutionResult;
type INBillTypeResolutionResult = import("ns:native/ios/Intents").INBillTypeResolutionResult;
declare namespace INBillTypeResolutionResult { type Initializers = import("ns:native/ios/Intents").INBillTypeResolutionResult.Initializers; }
declare var INBoatReservation: typeof import("ns:native/ios/Intents").INBoatReservation;
type INBoatReservation = import("ns:native/ios/Intents").INBoatReservation;
declare namespace INBoatReservation { type Initializers = import("ns:native/ios/Intents").INBoatReservation.Initializers; }
declare var INBoatTrip: typeof import("ns:native/ios/Intents").INBoatTrip;
type INBoatTrip = import("ns:native/ios/Intents").INBoatTrip;
declare namespace INBoatTrip { type Initializers = import("ns:native/ios/Intents").INBoatTrip.Initializers; }
declare var INBookRestaurantReservationIntent: typeof import("ns:native/ios/Intents").INBookRestaurantReservationIntent;
type INBookRestaurantReservationIntent = import("ns:native/ios/Intents").INBookRestaurantReservationIntent;
declare namespace INBookRestaurantReservationIntent { type Initializers = import("ns:native/ios/Intents").INBookRestaurantReservationIntent.Initializers; }
declare var INBookRestaurantReservationIntentCode: typeof import("ns:native/ios/Intents").INBookRestaurantReservationIntentCode;
type INBookRestaurantReservationIntentCode = import("ns:native/ios/Intents").INBookRestaurantReservationIntentCode;
declare namespace INBookRestaurantReservationIntentCode { type Success = import("ns:native/ios/Intents").INBookRestaurantReservationIntentCode.Success; type Denied = import("ns:native/ios/Intents").INBookRestaurantReservationIntentCode.Denied; type Failure = import("ns:native/ios/Intents").INBookRestaurantReservationIntentCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INBookRestaurantReservationIntentCode.FailureRequiringAppLaunch; type FailureRequiringAppLaunchMustVerifyCredentials = import("ns:native/ios/Intents").INBookRestaurantReservationIntentCode.FailureRequiringAppLaunchMustVerifyCredentials; type FailureRequiringAppLaunchServiceTemporarilyUnavailable = import("ns:native/ios/Intents").INBookRestaurantReservationIntentCode.FailureRequiringAppLaunchServiceTemporarilyUnavailable; }
declare var INBookRestaurantReservationIntentHandling: typeof import("ns:native/ios/Intents").INBookRestaurantReservationIntentHandling;
type INBookRestaurantReservationIntentHandling = import("ns:native/ios/Intents").INBookRestaurantReservationIntentHandling;
declare var INBookRestaurantReservationIntentResponse: typeof import("ns:native/ios/Intents").INBookRestaurantReservationIntentResponse;
type INBookRestaurantReservationIntentResponse = import("ns:native/ios/Intents").INBookRestaurantReservationIntentResponse;
declare namespace INBookRestaurantReservationIntentResponse { type Initializers = import("ns:native/ios/Intents").INBookRestaurantReservationIntentResponse.Initializers; }
declare var INBooleanResolutionResult: typeof import("ns:native/ios/Intents").INBooleanResolutionResult;
type INBooleanResolutionResult = import("ns:native/ios/Intents").INBooleanResolutionResult;
declare namespace INBooleanResolutionResult { type Initializers = import("ns:native/ios/Intents").INBooleanResolutionResult.Initializers; }
declare var INBusReservation: typeof import("ns:native/ios/Intents").INBusReservation;
type INBusReservation = import("ns:native/ios/Intents").INBusReservation;
declare namespace INBusReservation { type Initializers = import("ns:native/ios/Intents").INBusReservation.Initializers; }
declare var INBusTrip: typeof import("ns:native/ios/Intents").INBusTrip;
type INBusTrip = import("ns:native/ios/Intents").INBusTrip;
declare namespace INBusTrip { type Initializers = import("ns:native/ios/Intents").INBusTrip.Initializers; }
declare var INCallAudioRoute: typeof import("ns:native/ios/Intents").INCallAudioRoute;
type INCallAudioRoute = import("ns:native/ios/Intents").INCallAudioRoute;
declare namespace INCallAudioRoute { type Unknown = import("ns:native/ios/Intents").INCallAudioRoute.Unknown; type SpeakerphoneAudioRoute = import("ns:native/ios/Intents").INCallAudioRoute.SpeakerphoneAudioRoute; type BluetoothAudioRoute = import("ns:native/ios/Intents").INCallAudioRoute.BluetoothAudioRoute; }
declare var INCallCapability: typeof import("ns:native/ios/Intents").INCallCapability;
type INCallCapability = import("ns:native/ios/Intents").INCallCapability;
declare namespace INCallCapability { type Unknown = import("ns:native/ios/Intents").INCallCapability.Unknown; type AudioCall = import("ns:native/ios/Intents").INCallCapability.AudioCall; type VideoCall = import("ns:native/ios/Intents").INCallCapability.VideoCall; }
declare var INCallCapabilityOptions: typeof import("ns:native/ios/Intents").INCallCapabilityOptions;
type INCallCapabilityOptions = import("ns:native/ios/Intents").INCallCapabilityOptions;
declare namespace INCallCapabilityOptions { type AudioCall = import("ns:native/ios/Intents").INCallCapabilityOptions.AudioCall; type VideoCall = import("ns:native/ios/Intents").INCallCapabilityOptions.VideoCall; }
declare var INCallCapabilityResolutionResult: typeof import("ns:native/ios/Intents").INCallCapabilityResolutionResult;
type INCallCapabilityResolutionResult = import("ns:native/ios/Intents").INCallCapabilityResolutionResult;
declare namespace INCallCapabilityResolutionResult { type Initializers = import("ns:native/ios/Intents").INCallCapabilityResolutionResult.Initializers; }
declare var INCallDestinationType: typeof import("ns:native/ios/Intents").INCallDestinationType;
type INCallDestinationType = import("ns:native/ios/Intents").INCallDestinationType;
declare namespace INCallDestinationType { type Unknown = import("ns:native/ios/Intents").INCallDestinationType.Unknown; type Normal = import("ns:native/ios/Intents").INCallDestinationType.Normal; type Emergency = import("ns:native/ios/Intents").INCallDestinationType.Emergency; type Voicemail = import("ns:native/ios/Intents").INCallDestinationType.Voicemail; type Redial = import("ns:native/ios/Intents").INCallDestinationType.Redial; type CallBack = import("ns:native/ios/Intents").INCallDestinationType.CallBack; type NormalDestination = import("ns:native/ios/Intents").INCallDestinationType.NormalDestination; type EmergencyDestination = import("ns:native/ios/Intents").INCallDestinationType.EmergencyDestination; type VoicemailDestination = import("ns:native/ios/Intents").INCallDestinationType.VoicemailDestination; type RedialDestination = import("ns:native/ios/Intents").INCallDestinationType.RedialDestination; }
declare var INCallDestinationTypeResolutionResult: typeof import("ns:native/ios/Intents").INCallDestinationTypeResolutionResult;
type INCallDestinationTypeResolutionResult = import("ns:native/ios/Intents").INCallDestinationTypeResolutionResult;
declare namespace INCallDestinationTypeResolutionResult { type Initializers = import("ns:native/ios/Intents").INCallDestinationTypeResolutionResult.Initializers; }
declare var INCallGroup: typeof import("ns:native/ios/Intents").INCallGroup;
type INCallGroup = import("ns:native/ios/Intents").INCallGroup;
declare namespace INCallGroup { type Initializers = import("ns:native/ios/Intents").INCallGroup.Initializers; }
declare var INCallRecord: typeof import("ns:native/ios/Intents").INCallRecord;
type INCallRecord = import("ns:native/ios/Intents").INCallRecord;
declare namespace INCallRecord { type Initializers = import("ns:native/ios/Intents").INCallRecord.Initializers; }
declare var INCallRecordFilter: typeof import("ns:native/ios/Intents").INCallRecordFilter;
type INCallRecordFilter = import("ns:native/ios/Intents").INCallRecordFilter;
declare namespace INCallRecordFilter { type Initializers = import("ns:native/ios/Intents").INCallRecordFilter.Initializers; }
declare var INCallRecordResolutionResult: typeof import("ns:native/ios/Intents").INCallRecordResolutionResult;
type INCallRecordResolutionResult = import("ns:native/ios/Intents").INCallRecordResolutionResult;
declare namespace INCallRecordResolutionResult { type Initializers = import("ns:native/ios/Intents").INCallRecordResolutionResult.Initializers; }
declare var INCallRecordType: typeof import("ns:native/ios/Intents").INCallRecordType;
type INCallRecordType = import("ns:native/ios/Intents").INCallRecordType;
declare namespace INCallRecordType { type Unknown = import("ns:native/ios/Intents").INCallRecordType.Unknown; type Outgoing = import("ns:native/ios/Intents").INCallRecordType.Outgoing; type Missed = import("ns:native/ios/Intents").INCallRecordType.Missed; type Received = import("ns:native/ios/Intents").INCallRecordType.Received; type Latest = import("ns:native/ios/Intents").INCallRecordType.Latest; type Voicemail = import("ns:native/ios/Intents").INCallRecordType.Voicemail; type Ringing = import("ns:native/ios/Intents").INCallRecordType.Ringing; type InProgress = import("ns:native/ios/Intents").INCallRecordType.InProgress; type OnHold = import("ns:native/ios/Intents").INCallRecordType.OnHold; }
declare var INCallRecordTypeOptions: typeof import("ns:native/ios/Intents").INCallRecordTypeOptions;
type INCallRecordTypeOptions = import("ns:native/ios/Intents").INCallRecordTypeOptions;
declare namespace INCallRecordTypeOptions { type Outgoing = import("ns:native/ios/Intents").INCallRecordTypeOptions.Outgoing; type Missed = import("ns:native/ios/Intents").INCallRecordTypeOptions.Missed; type Received = import("ns:native/ios/Intents").INCallRecordTypeOptions.Received; type Latest = import("ns:native/ios/Intents").INCallRecordTypeOptions.Latest; type Voicemail = import("ns:native/ios/Intents").INCallRecordTypeOptions.Voicemail; type Ringing = import("ns:native/ios/Intents").INCallRecordTypeOptions.Ringing; type InProgress = import("ns:native/ios/Intents").INCallRecordTypeOptions.InProgress; type OnHold = import("ns:native/ios/Intents").INCallRecordTypeOptions.OnHold; }
declare var INCallRecordTypeOptionsResolutionResult: typeof import("ns:native/ios/Intents").INCallRecordTypeOptionsResolutionResult;
type INCallRecordTypeOptionsResolutionResult = import("ns:native/ios/Intents").INCallRecordTypeOptionsResolutionResult;
declare namespace INCallRecordTypeOptionsResolutionResult { type Initializers = import("ns:native/ios/Intents").INCallRecordTypeOptionsResolutionResult.Initializers; }
declare var INCallRecordTypeResolutionResult: typeof import("ns:native/ios/Intents").INCallRecordTypeResolutionResult;
type INCallRecordTypeResolutionResult = import("ns:native/ios/Intents").INCallRecordTypeResolutionResult;
declare namespace INCallRecordTypeResolutionResult { type Initializers = import("ns:native/ios/Intents").INCallRecordTypeResolutionResult.Initializers; }
declare var INCallsDomainHandling: typeof import("ns:native/ios/Intents").INCallsDomainHandling;
type INCallsDomainHandling = import("ns:native/ios/Intents").INCallsDomainHandling;
declare var INCancelRideIntent: typeof import("ns:native/ios/Intents").INCancelRideIntent;
type INCancelRideIntent = import("ns:native/ios/Intents").INCancelRideIntent;
declare namespace INCancelRideIntent { type Initializers = import("ns:native/ios/Intents").INCancelRideIntent.Initializers; }
declare var INCancelRideIntentHandling: typeof import("ns:native/ios/Intents").INCancelRideIntentHandling;
type INCancelRideIntentHandling = import("ns:native/ios/Intents").INCancelRideIntentHandling;
declare var INCancelRideIntentResponse: typeof import("ns:native/ios/Intents").INCancelRideIntentResponse;
type INCancelRideIntentResponse = import("ns:native/ios/Intents").INCancelRideIntentResponse;
declare namespace INCancelRideIntentResponse { type Initializers = import("ns:native/ios/Intents").INCancelRideIntentResponse.Initializers; }
declare var INCancelRideIntentResponseCode: typeof import("ns:native/ios/Intents").INCancelRideIntentResponseCode;
type INCancelRideIntentResponseCode = import("ns:native/ios/Intents").INCancelRideIntentResponseCode;
declare namespace INCancelRideIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INCancelRideIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INCancelRideIntentResponseCode.Ready; type Success = import("ns:native/ios/Intents").INCancelRideIntentResponseCode.Success; type Failure = import("ns:native/ios/Intents").INCancelRideIntentResponseCode.Failure; }
declare var INCancelWorkoutIntent: typeof import("ns:native/ios/Intents").INCancelWorkoutIntent;
type INCancelWorkoutIntent = import("ns:native/ios/Intents").INCancelWorkoutIntent;
declare namespace INCancelWorkoutIntent { type Initializers = import("ns:native/ios/Intents").INCancelWorkoutIntent.Initializers; }
declare var INCancelWorkoutIntentHandling: typeof import("ns:native/ios/Intents").INCancelWorkoutIntentHandling;
type INCancelWorkoutIntentHandling = import("ns:native/ios/Intents").INCancelWorkoutIntentHandling;
declare var INCancelWorkoutIntentIdentifier: typeof import("ns:native/ios/Intents").INCancelWorkoutIntentIdentifier;
declare var INCancelWorkoutIntentResponse: typeof import("ns:native/ios/Intents").INCancelWorkoutIntentResponse;
type INCancelWorkoutIntentResponse = import("ns:native/ios/Intents").INCancelWorkoutIntentResponse;
declare namespace INCancelWorkoutIntentResponse { type Initializers = import("ns:native/ios/Intents").INCancelWorkoutIntentResponse.Initializers; }
declare var INCancelWorkoutIntentResponseCode: typeof import("ns:native/ios/Intents").INCancelWorkoutIntentResponseCode;
type INCancelWorkoutIntentResponseCode = import("ns:native/ios/Intents").INCancelWorkoutIntentResponseCode;
declare namespace INCancelWorkoutIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INCancelWorkoutIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INCancelWorkoutIntentResponseCode.Ready; type ContinueInApp = import("ns:native/ios/Intents").INCancelWorkoutIntentResponseCode.ContinueInApp; type Failure = import("ns:native/ios/Intents").INCancelWorkoutIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INCancelWorkoutIntentResponseCode.FailureRequiringAppLaunch; type FailureNoMatchingWorkout = import("ns:native/ios/Intents").INCancelWorkoutIntentResponseCode.FailureNoMatchingWorkout; type HandleInApp = import("ns:native/ios/Intents").INCancelWorkoutIntentResponseCode.HandleInApp; type Success = import("ns:native/ios/Intents").INCancelWorkoutIntentResponseCode.Success; }
declare var INCar: typeof import("ns:native/ios/Intents").INCar;
type INCar = import("ns:native/ios/Intents").INCar;
declare namespace INCar { type Initializers = import("ns:native/ios/Intents").INCar.Initializers; }
declare var INCarAirCirculationMode: typeof import("ns:native/ios/Intents").INCarAirCirculationMode;
type INCarAirCirculationMode = import("ns:native/ios/Intents").INCarAirCirculationMode;
declare namespace INCarAirCirculationMode { type Unknown = import("ns:native/ios/Intents").INCarAirCirculationMode.Unknown; type FreshAir = import("ns:native/ios/Intents").INCarAirCirculationMode.FreshAir; type RecirculateAir = import("ns:native/ios/Intents").INCarAirCirculationMode.RecirculateAir; }
declare var INCarAirCirculationModeResolutionResult: typeof import("ns:native/ios/Intents").INCarAirCirculationModeResolutionResult;
type INCarAirCirculationModeResolutionResult = import("ns:native/ios/Intents").INCarAirCirculationModeResolutionResult;
declare namespace INCarAirCirculationModeResolutionResult { type Initializers = import("ns:native/ios/Intents").INCarAirCirculationModeResolutionResult.Initializers; }
declare var INCarAudioSource: typeof import("ns:native/ios/Intents").INCarAudioSource;
type INCarAudioSource = import("ns:native/ios/Intents").INCarAudioSource;
declare namespace INCarAudioSource { type Unknown = import("ns:native/ios/Intents").INCarAudioSource.Unknown; type CarPlay = import("ns:native/ios/Intents").INCarAudioSource.CarPlay; type iPod = import("ns:native/ios/Intents").INCarAudioSource.iPod; type Radio = import("ns:native/ios/Intents").INCarAudioSource.Radio; type Bluetooth = import("ns:native/ios/Intents").INCarAudioSource.Bluetooth; type AUX = import("ns:native/ios/Intents").INCarAudioSource.AUX; type USB = import("ns:native/ios/Intents").INCarAudioSource.USB; type MemoryCard = import("ns:native/ios/Intents").INCarAudioSource.MemoryCard; type OpticalDrive = import("ns:native/ios/Intents").INCarAudioSource.OpticalDrive; type HardDrive = import("ns:native/ios/Intents").INCarAudioSource.HardDrive; }
declare var INCarAudioSourceResolutionResult: typeof import("ns:native/ios/Intents").INCarAudioSourceResolutionResult;
type INCarAudioSourceResolutionResult = import("ns:native/ios/Intents").INCarAudioSourceResolutionResult;
declare namespace INCarAudioSourceResolutionResult { type Initializers = import("ns:native/ios/Intents").INCarAudioSourceResolutionResult.Initializers; }
declare var INCarChargingConnectorTypeCCS1: typeof import("ns:native/ios/Intents").INCarChargingConnectorTypeCCS1;
declare var INCarChargingConnectorTypeCCS2: typeof import("ns:native/ios/Intents").INCarChargingConnectorTypeCCS2;
declare var INCarChargingConnectorTypeCHAdeMO: typeof import("ns:native/ios/Intents").INCarChargingConnectorTypeCHAdeMO;
declare var INCarChargingConnectorTypeGBTAC: typeof import("ns:native/ios/Intents").INCarChargingConnectorTypeGBTAC;
declare var INCarChargingConnectorTypeGBTDC: typeof import("ns:native/ios/Intents").INCarChargingConnectorTypeGBTDC;
declare var INCarChargingConnectorTypeJ1772: typeof import("ns:native/ios/Intents").INCarChargingConnectorTypeJ1772;
declare var INCarChargingConnectorTypeMennekes: typeof import("ns:native/ios/Intents").INCarChargingConnectorTypeMennekes;
declare var INCarChargingConnectorTypeNACSAC: typeof import("ns:native/ios/Intents").INCarChargingConnectorTypeNACSAC;
declare var INCarChargingConnectorTypeNACSDC: typeof import("ns:native/ios/Intents").INCarChargingConnectorTypeNACSDC;
declare var INCarChargingConnectorTypeTesla: typeof import("ns:native/ios/Intents").INCarChargingConnectorTypeTesla;
declare var INCarCommandsDomainHandling: typeof import("ns:native/ios/Intents").INCarCommandsDomainHandling;
type INCarCommandsDomainHandling = import("ns:native/ios/Intents").INCarCommandsDomainHandling;
declare var INCarDefroster: typeof import("ns:native/ios/Intents").INCarDefroster;
type INCarDefroster = import("ns:native/ios/Intents").INCarDefroster;
declare namespace INCarDefroster { type Unknown = import("ns:native/ios/Intents").INCarDefroster.Unknown; type Front = import("ns:native/ios/Intents").INCarDefroster.Front; type Rear = import("ns:native/ios/Intents").INCarDefroster.Rear; type All = import("ns:native/ios/Intents").INCarDefroster.All; }
declare var INCarDefrosterResolutionResult: typeof import("ns:native/ios/Intents").INCarDefrosterResolutionResult;
type INCarDefrosterResolutionResult = import("ns:native/ios/Intents").INCarDefrosterResolutionResult;
declare namespace INCarDefrosterResolutionResult { type Initializers = import("ns:native/ios/Intents").INCarDefrosterResolutionResult.Initializers; }
declare var INCarHeadUnit: typeof import("ns:native/ios/Intents").INCarHeadUnit;
type INCarHeadUnit = import("ns:native/ios/Intents").INCarHeadUnit;
declare namespace INCarHeadUnit { type Initializers = import("ns:native/ios/Intents").INCarHeadUnit.Initializers; }
declare var INCarPlayDomainHandling: typeof import("ns:native/ios/Intents").INCarPlayDomainHandling;
type INCarPlayDomainHandling = import("ns:native/ios/Intents").INCarPlayDomainHandling;
declare var INCarSeat: typeof import("ns:native/ios/Intents").INCarSeat;
type INCarSeat = import("ns:native/ios/Intents").INCarSeat;
declare namespace INCarSeat { type Unknown = import("ns:native/ios/Intents").INCarSeat.Unknown; type Driver = import("ns:native/ios/Intents").INCarSeat.Driver; type Passenger = import("ns:native/ios/Intents").INCarSeat.Passenger; type FrontLeft = import("ns:native/ios/Intents").INCarSeat.FrontLeft; type FrontRight = import("ns:native/ios/Intents").INCarSeat.FrontRight; type Front = import("ns:native/ios/Intents").INCarSeat.Front; type RearLeft = import("ns:native/ios/Intents").INCarSeat.RearLeft; type RearRight = import("ns:native/ios/Intents").INCarSeat.RearRight; type Rear = import("ns:native/ios/Intents").INCarSeat.Rear; type ThirdRowLeft = import("ns:native/ios/Intents").INCarSeat.ThirdRowLeft; type ThirdRowRight = import("ns:native/ios/Intents").INCarSeat.ThirdRowRight; type ThirdRow = import("ns:native/ios/Intents").INCarSeat.ThirdRow; type All = import("ns:native/ios/Intents").INCarSeat.All; }
declare var INCarSeatResolutionResult: typeof import("ns:native/ios/Intents").INCarSeatResolutionResult;
type INCarSeatResolutionResult = import("ns:native/ios/Intents").INCarSeatResolutionResult;
declare namespace INCarSeatResolutionResult { type Initializers = import("ns:native/ios/Intents").INCarSeatResolutionResult.Initializers; }
declare var INCarSignalOptions: typeof import("ns:native/ios/Intents").INCarSignalOptions;
type INCarSignalOptions = import("ns:native/ios/Intents").INCarSignalOptions;
declare namespace INCarSignalOptions { type Audible = import("ns:native/ios/Intents").INCarSignalOptions.Audible; type Visible = import("ns:native/ios/Intents").INCarSignalOptions.Visible; }
declare var INCarSignalOptionsResolutionResult: typeof import("ns:native/ios/Intents").INCarSignalOptionsResolutionResult;
type INCarSignalOptionsResolutionResult = import("ns:native/ios/Intents").INCarSignalOptionsResolutionResult;
declare namespace INCarSignalOptionsResolutionResult { type Initializers = import("ns:native/ios/Intents").INCarSignalOptionsResolutionResult.Initializers; }
declare var INConditionalOperator: typeof import("ns:native/ios/Intents").INConditionalOperator;
type INConditionalOperator = import("ns:native/ios/Intents").INConditionalOperator;
declare namespace INConditionalOperator { type All = import("ns:native/ios/Intents").INConditionalOperator.All; type Any = import("ns:native/ios/Intents").INConditionalOperator.Any; type None = import("ns:native/ios/Intents").INConditionalOperator.None; }
declare var INCreateNoteIntent: typeof import("ns:native/ios/Intents").INCreateNoteIntent;
type INCreateNoteIntent = import("ns:native/ios/Intents").INCreateNoteIntent;
declare namespace INCreateNoteIntent { type Initializers = import("ns:native/ios/Intents").INCreateNoteIntent.Initializers; }
declare var INCreateNoteIntentHandling: typeof import("ns:native/ios/Intents").INCreateNoteIntentHandling;
type INCreateNoteIntentHandling = import("ns:native/ios/Intents").INCreateNoteIntentHandling;
declare var INCreateNoteIntentResponse: typeof import("ns:native/ios/Intents").INCreateNoteIntentResponse;
type INCreateNoteIntentResponse = import("ns:native/ios/Intents").INCreateNoteIntentResponse;
declare namespace INCreateNoteIntentResponse { type Initializers = import("ns:native/ios/Intents").INCreateNoteIntentResponse.Initializers; }
declare var INCreateNoteIntentResponseCode: typeof import("ns:native/ios/Intents").INCreateNoteIntentResponseCode;
type INCreateNoteIntentResponseCode = import("ns:native/ios/Intents").INCreateNoteIntentResponseCode;
declare namespace INCreateNoteIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INCreateNoteIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INCreateNoteIntentResponseCode.Ready; type InProgress = import("ns:native/ios/Intents").INCreateNoteIntentResponseCode.InProgress; type Success = import("ns:native/ios/Intents").INCreateNoteIntentResponseCode.Success; type Failure = import("ns:native/ios/Intents").INCreateNoteIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INCreateNoteIntentResponseCode.FailureRequiringAppLaunch; }
declare var INCreateTaskListIntent: typeof import("ns:native/ios/Intents").INCreateTaskListIntent;
type INCreateTaskListIntent = import("ns:native/ios/Intents").INCreateTaskListIntent;
declare namespace INCreateTaskListIntent { type Initializers = import("ns:native/ios/Intents").INCreateTaskListIntent.Initializers; }
declare var INCreateTaskListIntentHandling: typeof import("ns:native/ios/Intents").INCreateTaskListIntentHandling;
type INCreateTaskListIntentHandling = import("ns:native/ios/Intents").INCreateTaskListIntentHandling;
declare var INCreateTaskListIntentResponse: typeof import("ns:native/ios/Intents").INCreateTaskListIntentResponse;
type INCreateTaskListIntentResponse = import("ns:native/ios/Intents").INCreateTaskListIntentResponse;
declare namespace INCreateTaskListIntentResponse { type Initializers = import("ns:native/ios/Intents").INCreateTaskListIntentResponse.Initializers; }
declare var INCreateTaskListIntentResponseCode: typeof import("ns:native/ios/Intents").INCreateTaskListIntentResponseCode;
type INCreateTaskListIntentResponseCode = import("ns:native/ios/Intents").INCreateTaskListIntentResponseCode;
declare namespace INCreateTaskListIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INCreateTaskListIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INCreateTaskListIntentResponseCode.Ready; type InProgress = import("ns:native/ios/Intents").INCreateTaskListIntentResponseCode.InProgress; type Success = import("ns:native/ios/Intents").INCreateTaskListIntentResponseCode.Success; type Failure = import("ns:native/ios/Intents").INCreateTaskListIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INCreateTaskListIntentResponseCode.FailureRequiringAppLaunch; }
declare var INCurrencyAmount: typeof import("ns:native/ios/Intents").INCurrencyAmount;
type INCurrencyAmount = import("ns:native/ios/Intents").INCurrencyAmount;
declare namespace INCurrencyAmount { type Initializers = import("ns:native/ios/Intents").INCurrencyAmount.Initializers; }
declare var INCurrencyAmountResolutionResult: typeof import("ns:native/ios/Intents").INCurrencyAmountResolutionResult;
type INCurrencyAmountResolutionResult = import("ns:native/ios/Intents").INCurrencyAmountResolutionResult;
declare namespace INCurrencyAmountResolutionResult { type Initializers = import("ns:native/ios/Intents").INCurrencyAmountResolutionResult.Initializers; }
declare var INDailyRoutineRelevanceProvider: typeof import("ns:native/ios/Intents").INDailyRoutineRelevanceProvider;
type INDailyRoutineRelevanceProvider = import("ns:native/ios/Intents").INDailyRoutineRelevanceProvider;
declare namespace INDailyRoutineRelevanceProvider { type Initializers = import("ns:native/ios/Intents").INDailyRoutineRelevanceProvider.Initializers; }
declare var INDailyRoutineSituation: typeof import("ns:native/ios/Intents").INDailyRoutineSituation;
type INDailyRoutineSituation = import("ns:native/ios/Intents").INDailyRoutineSituation;
declare namespace INDailyRoutineSituation { type Morning = import("ns:native/ios/Intents").INDailyRoutineSituation.Morning; type Evening = import("ns:native/ios/Intents").INDailyRoutineSituation.Evening; type Home = import("ns:native/ios/Intents").INDailyRoutineSituation.Home; type Work = import("ns:native/ios/Intents").INDailyRoutineSituation.Work; type School = import("ns:native/ios/Intents").INDailyRoutineSituation.School; type Gym = import("ns:native/ios/Intents").INDailyRoutineSituation.Gym; type Commute = import("ns:native/ios/Intents").INDailyRoutineSituation.Commute; type HeadphonesConnected = import("ns:native/ios/Intents").INDailyRoutineSituation.HeadphonesConnected; type ActiveWorkout = import("ns:native/ios/Intents").INDailyRoutineSituation.ActiveWorkout; type PhysicalActivityIncomplete = import("ns:native/ios/Intents").INDailyRoutineSituation.PhysicalActivityIncomplete; }
declare var INDateComponentsRange: typeof import("ns:native/ios/Intents").INDateComponentsRange;
type INDateComponentsRange = import("ns:native/ios/Intents").INDateComponentsRange;
declare namespace INDateComponentsRange { type Initializers = import("ns:native/ios/Intents").INDateComponentsRange.Initializers; }
declare var INDateComponentsRangeResolutionResult: typeof import("ns:native/ios/Intents").INDateComponentsRangeResolutionResult;
type INDateComponentsRangeResolutionResult = import("ns:native/ios/Intents").INDateComponentsRangeResolutionResult;
declare namespace INDateComponentsRangeResolutionResult { type Initializers = import("ns:native/ios/Intents").INDateComponentsRangeResolutionResult.Initializers; }
declare var INDateComponentsResolutionResult: typeof import("ns:native/ios/Intents").INDateComponentsResolutionResult;
type INDateComponentsResolutionResult = import("ns:native/ios/Intents").INDateComponentsResolutionResult;
declare namespace INDateComponentsResolutionResult { type Initializers = import("ns:native/ios/Intents").INDateComponentsResolutionResult.Initializers; }
declare var INDateRelevanceProvider: typeof import("ns:native/ios/Intents").INDateRelevanceProvider;
type INDateRelevanceProvider = import("ns:native/ios/Intents").INDateRelevanceProvider;
declare namespace INDateRelevanceProvider { type Initializers = import("ns:native/ios/Intents").INDateRelevanceProvider.Initializers; }
declare var INDateSearchType: typeof import("ns:native/ios/Intents").INDateSearchType;
type INDateSearchType = import("ns:native/ios/Intents").INDateSearchType;
declare namespace INDateSearchType { type Unknown = import("ns:native/ios/Intents").INDateSearchType.Unknown; type ByDueDate = import("ns:native/ios/Intents").INDateSearchType.ByDueDate; type ByModifiedDate = import("ns:native/ios/Intents").INDateSearchType.ByModifiedDate; type ByCreatedDate = import("ns:native/ios/Intents").INDateSearchType.ByCreatedDate; }
declare var INDateSearchTypeResolutionResult: typeof import("ns:native/ios/Intents").INDateSearchTypeResolutionResult;
type INDateSearchTypeResolutionResult = import("ns:native/ios/Intents").INDateSearchTypeResolutionResult;
declare namespace INDateSearchTypeResolutionResult { type Initializers = import("ns:native/ios/Intents").INDateSearchTypeResolutionResult.Initializers; }
declare var INDayOfWeekOptions: typeof import("ns:native/ios/Intents").INDayOfWeekOptions;
type INDayOfWeekOptions = import("ns:native/ios/Intents").INDayOfWeekOptions;
declare namespace INDayOfWeekOptions { type Monday = import("ns:native/ios/Intents").INDayOfWeekOptions.Monday; type Tuesday = import("ns:native/ios/Intents").INDayOfWeekOptions.Tuesday; type Wednesday = import("ns:native/ios/Intents").INDayOfWeekOptions.Wednesday; type Thursday = import("ns:native/ios/Intents").INDayOfWeekOptions.Thursday; type Friday = import("ns:native/ios/Intents").INDayOfWeekOptions.Friday; type Saturday = import("ns:native/ios/Intents").INDayOfWeekOptions.Saturday; type Sunday = import("ns:native/ios/Intents").INDayOfWeekOptions.Sunday; }
declare var INDefaultCardTemplate: typeof import("ns:native/ios/Intents").INDefaultCardTemplate;
type INDefaultCardTemplate = import("ns:native/ios/Intents").INDefaultCardTemplate;
declare namespace INDefaultCardTemplate { type Initializers = import("ns:native/ios/Intents").INDefaultCardTemplate.Initializers; }
declare var INDeleteTasksIntent: typeof import("ns:native/ios/Intents").INDeleteTasksIntent;
type INDeleteTasksIntent = import("ns:native/ios/Intents").INDeleteTasksIntent;
declare namespace INDeleteTasksIntent { type Initializers = import("ns:native/ios/Intents").INDeleteTasksIntent.Initializers; }
declare var INDeleteTasksIntentHandling: typeof import("ns:native/ios/Intents").INDeleteTasksIntentHandling;
type INDeleteTasksIntentHandling = import("ns:native/ios/Intents").INDeleteTasksIntentHandling;
declare var INDeleteTasksIntentResponse: typeof import("ns:native/ios/Intents").INDeleteTasksIntentResponse;
type INDeleteTasksIntentResponse = import("ns:native/ios/Intents").INDeleteTasksIntentResponse;
declare namespace INDeleteTasksIntentResponse { type Initializers = import("ns:native/ios/Intents").INDeleteTasksIntentResponse.Initializers; }
declare var INDeleteTasksIntentResponseCode: typeof import("ns:native/ios/Intents").INDeleteTasksIntentResponseCode;
type INDeleteTasksIntentResponseCode = import("ns:native/ios/Intents").INDeleteTasksIntentResponseCode;
declare namespace INDeleteTasksIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INDeleteTasksIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INDeleteTasksIntentResponseCode.Ready; type InProgress = import("ns:native/ios/Intents").INDeleteTasksIntentResponseCode.InProgress; type Success = import("ns:native/ios/Intents").INDeleteTasksIntentResponseCode.Success; type Failure = import("ns:native/ios/Intents").INDeleteTasksIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INDeleteTasksIntentResponseCode.FailureRequiringAppLaunch; }
declare var INDeleteTasksTaskListResolutionResult: typeof import("ns:native/ios/Intents").INDeleteTasksTaskListResolutionResult;
type INDeleteTasksTaskListResolutionResult = import("ns:native/ios/Intents").INDeleteTasksTaskListResolutionResult;
declare namespace INDeleteTasksTaskListResolutionResult { type Initializers = import("ns:native/ios/Intents").INDeleteTasksTaskListResolutionResult.Initializers; }
declare var INDeleteTasksTaskListUnsupportedReason: typeof import("ns:native/ios/Intents").INDeleteTasksTaskListUnsupportedReason;
type INDeleteTasksTaskListUnsupportedReason = import("ns:native/ios/Intents").INDeleteTasksTaskListUnsupportedReason;
declare namespace INDeleteTasksTaskListUnsupportedReason { type NoTaskListFound = import("ns:native/ios/Intents").INDeleteTasksTaskListUnsupportedReason.NoTaskListFound; }
declare var INDeleteTasksTaskResolutionResult: typeof import("ns:native/ios/Intents").INDeleteTasksTaskResolutionResult;
type INDeleteTasksTaskResolutionResult = import("ns:native/ios/Intents").INDeleteTasksTaskResolutionResult;
declare namespace INDeleteTasksTaskResolutionResult { type Initializers = import("ns:native/ios/Intents").INDeleteTasksTaskResolutionResult.Initializers; }
declare var INDeleteTasksTaskUnsupportedReason: typeof import("ns:native/ios/Intents").INDeleteTasksTaskUnsupportedReason;
type INDeleteTasksTaskUnsupportedReason = import("ns:native/ios/Intents").INDeleteTasksTaskUnsupportedReason;
declare namespace INDeleteTasksTaskUnsupportedReason { type NoTasksFound = import("ns:native/ios/Intents").INDeleteTasksTaskUnsupportedReason.NoTasksFound; type NoTasksInApp = import("ns:native/ios/Intents").INDeleteTasksTaskUnsupportedReason.NoTasksInApp; }
declare var INDoubleResolutionResult: typeof import("ns:native/ios/Intents").INDoubleResolutionResult;
type INDoubleResolutionResult = import("ns:native/ios/Intents").INDoubleResolutionResult;
declare namespace INDoubleResolutionResult { type Initializers = import("ns:native/ios/Intents").INDoubleResolutionResult.Initializers; }
declare var INEditMessageIntent: typeof import("ns:native/ios/Intents").INEditMessageIntent;
type INEditMessageIntent = import("ns:native/ios/Intents").INEditMessageIntent;
declare namespace INEditMessageIntent { type Initializers = import("ns:native/ios/Intents").INEditMessageIntent.Initializers; }
declare var INEditMessageIntentHandling: typeof import("ns:native/ios/Intents").INEditMessageIntentHandling;
type INEditMessageIntentHandling = import("ns:native/ios/Intents").INEditMessageIntentHandling;
declare var INEditMessageIntentResponse: typeof import("ns:native/ios/Intents").INEditMessageIntentResponse;
type INEditMessageIntentResponse = import("ns:native/ios/Intents").INEditMessageIntentResponse;
declare namespace INEditMessageIntentResponse { type Initializers = import("ns:native/ios/Intents").INEditMessageIntentResponse.Initializers; }
declare var INEditMessageIntentResponseCode: typeof import("ns:native/ios/Intents").INEditMessageIntentResponseCode;
type INEditMessageIntentResponseCode = import("ns:native/ios/Intents").INEditMessageIntentResponseCode;
declare namespace INEditMessageIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INEditMessageIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INEditMessageIntentResponseCode.Ready; type InProgress = import("ns:native/ios/Intents").INEditMessageIntentResponseCode.InProgress; type Success = import("ns:native/ios/Intents").INEditMessageIntentResponseCode.Success; type Failure = import("ns:native/ios/Intents").INEditMessageIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INEditMessageIntentResponseCode.FailureRequiringAppLaunch; type FailureMessageNotFound = import("ns:native/ios/Intents").INEditMessageIntentResponseCode.FailureMessageNotFound; type FailurePastEditTimeLimit = import("ns:native/ios/Intents").INEditMessageIntentResponseCode.FailurePastEditTimeLimit; type FailureMessageTypeUnsupported = import("ns:native/ios/Intents").INEditMessageIntentResponseCode.FailureMessageTypeUnsupported; type FailureUnsupportedOnService = import("ns:native/ios/Intents").INEditMessageIntentResponseCode.FailureUnsupportedOnService; type FailureMessageServiceNotAvailable = import("ns:native/ios/Intents").INEditMessageIntentResponseCode.FailureMessageServiceNotAvailable; type FailureRequiringInAppAuthentication = import("ns:native/ios/Intents").INEditMessageIntentResponseCode.FailureRequiringInAppAuthentication; }
declare var INEndWorkoutIntent: typeof import("ns:native/ios/Intents").INEndWorkoutIntent;
type INEndWorkoutIntent = import("ns:native/ios/Intents").INEndWorkoutIntent;
declare namespace INEndWorkoutIntent { type Initializers = import("ns:native/ios/Intents").INEndWorkoutIntent.Initializers; }
declare var INEndWorkoutIntentHandling: typeof import("ns:native/ios/Intents").INEndWorkoutIntentHandling;
type INEndWorkoutIntentHandling = import("ns:native/ios/Intents").INEndWorkoutIntentHandling;
declare var INEndWorkoutIntentIdentifier: typeof import("ns:native/ios/Intents").INEndWorkoutIntentIdentifier;
declare var INEndWorkoutIntentResponse: typeof import("ns:native/ios/Intents").INEndWorkoutIntentResponse;
type INEndWorkoutIntentResponse = import("ns:native/ios/Intents").INEndWorkoutIntentResponse;
declare namespace INEndWorkoutIntentResponse { type Initializers = import("ns:native/ios/Intents").INEndWorkoutIntentResponse.Initializers; }
declare var INEndWorkoutIntentResponseCode: typeof import("ns:native/ios/Intents").INEndWorkoutIntentResponseCode;
type INEndWorkoutIntentResponseCode = import("ns:native/ios/Intents").INEndWorkoutIntentResponseCode;
declare namespace INEndWorkoutIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INEndWorkoutIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INEndWorkoutIntentResponseCode.Ready; type ContinueInApp = import("ns:native/ios/Intents").INEndWorkoutIntentResponseCode.ContinueInApp; type Failure = import("ns:native/ios/Intents").INEndWorkoutIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INEndWorkoutIntentResponseCode.FailureRequiringAppLaunch; type FailureNoMatchingWorkout = import("ns:native/ios/Intents").INEndWorkoutIntentResponseCode.FailureNoMatchingWorkout; type HandleInApp = import("ns:native/ios/Intents").INEndWorkoutIntentResponseCode.HandleInApp; type Success = import("ns:native/ios/Intents").INEndWorkoutIntentResponseCode.Success; }
declare var INEnergyResolutionResult: typeof import("ns:native/ios/Intents").INEnergyResolutionResult;
type INEnergyResolutionResult = import("ns:native/ios/Intents").INEnergyResolutionResult;
declare namespace INEnergyResolutionResult { type Initializers = import("ns:native/ios/Intents").INEnergyResolutionResult.Initializers; }
declare var INEnumResolutionResult: typeof import("ns:native/ios/Intents").INEnumResolutionResult;
type INEnumResolutionResult = import("ns:native/ios/Intents").INEnumResolutionResult;
declare namespace INEnumResolutionResult { type Initializers = import("ns:native/ios/Intents").INEnumResolutionResult.Initializers; }
declare var INExtension: typeof import("ns:native/ios/Intents").INExtension;
type INExtension = import("ns:native/ios/Intents").INExtension;
declare namespace INExtension { type Initializers = import("ns:native/ios/Intents").INExtension.Initializers; }
declare var INFile: typeof import("ns:native/ios/Intents").INFile;
type INFile = import("ns:native/ios/Intents").INFile;
declare namespace INFile { type Initializers = import("ns:native/ios/Intents").INFile.Initializers; }
declare var INFileResolutionResult: typeof import("ns:native/ios/Intents").INFileResolutionResult;
type INFileResolutionResult = import("ns:native/ios/Intents").INFileResolutionResult;
declare namespace INFileResolutionResult { type Initializers = import("ns:native/ios/Intents").INFileResolutionResult.Initializers; }
declare var INFlight: typeof import("ns:native/ios/Intents").INFlight;
type INFlight = import("ns:native/ios/Intents").INFlight;
declare namespace INFlight { type Initializers = import("ns:native/ios/Intents").INFlight.Initializers; }
declare var INFlightReservation: typeof import("ns:native/ios/Intents").INFlightReservation;
type INFlightReservation = import("ns:native/ios/Intents").INFlightReservation;
declare namespace INFlightReservation { type Initializers = import("ns:native/ios/Intents").INFlightReservation.Initializers; }
declare var INFocusStatus: typeof import("ns:native/ios/Intents").INFocusStatus;
type INFocusStatus = import("ns:native/ios/Intents").INFocusStatus;
declare namespace INFocusStatus { type Initializers = import("ns:native/ios/Intents").INFocusStatus.Initializers; }
declare var INFocusStatusAuthorizationStatus: typeof import("ns:native/ios/Intents").INFocusStatusAuthorizationStatus;
type INFocusStatusAuthorizationStatus = import("ns:native/ios/Intents").INFocusStatusAuthorizationStatus;
declare namespace INFocusStatusAuthorizationStatus { type NotDetermined = import("ns:native/ios/Intents").INFocusStatusAuthorizationStatus.NotDetermined; type Restricted = import("ns:native/ios/Intents").INFocusStatusAuthorizationStatus.Restricted; type Denied = import("ns:native/ios/Intents").INFocusStatusAuthorizationStatus.Denied; type Authorized = import("ns:native/ios/Intents").INFocusStatusAuthorizationStatus.Authorized; }
declare var INFocusStatusCenter: typeof import("ns:native/ios/Intents").INFocusStatusCenter;
type INFocusStatusCenter = import("ns:native/ios/Intents").INFocusStatusCenter;
declare namespace INFocusStatusCenter { type Initializers = import("ns:native/ios/Intents").INFocusStatusCenter.Initializers; }
declare var INGetAvailableRestaurantReservationBookingDefaultsIntent: typeof import("ns:native/ios/Intents").INGetAvailableRestaurantReservationBookingDefaultsIntent;
type INGetAvailableRestaurantReservationBookingDefaultsIntent = import("ns:native/ios/Intents").INGetAvailableRestaurantReservationBookingDefaultsIntent;
declare namespace INGetAvailableRestaurantReservationBookingDefaultsIntent { type Initializers = import("ns:native/ios/Intents").INGetAvailableRestaurantReservationBookingDefaultsIntent.Initializers; }
declare var INGetAvailableRestaurantReservationBookingDefaultsIntentHandling: typeof import("ns:native/ios/Intents").INGetAvailableRestaurantReservationBookingDefaultsIntentHandling;
type INGetAvailableRestaurantReservationBookingDefaultsIntentHandling = import("ns:native/ios/Intents").INGetAvailableRestaurantReservationBookingDefaultsIntentHandling;
declare var INGetAvailableRestaurantReservationBookingDefaultsIntentResponse: typeof import("ns:native/ios/Intents").INGetAvailableRestaurantReservationBookingDefaultsIntentResponse;
type INGetAvailableRestaurantReservationBookingDefaultsIntentResponse = import("ns:native/ios/Intents").INGetAvailableRestaurantReservationBookingDefaultsIntentResponse;
declare namespace INGetAvailableRestaurantReservationBookingDefaultsIntentResponse { type Initializers = import("ns:native/ios/Intents").INGetAvailableRestaurantReservationBookingDefaultsIntentResponse.Initializers; }
declare var INGetAvailableRestaurantReservationBookingDefaultsIntentResponseCode: typeof import("ns:native/ios/Intents").INGetAvailableRestaurantReservationBookingDefaultsIntentResponseCode;
type INGetAvailableRestaurantReservationBookingDefaultsIntentResponseCode = import("ns:native/ios/Intents").INGetAvailableRestaurantReservationBookingDefaultsIntentResponseCode;
declare namespace INGetAvailableRestaurantReservationBookingDefaultsIntentResponseCode { type Success = import("ns:native/ios/Intents").INGetAvailableRestaurantReservationBookingDefaultsIntentResponseCode.Success; type Failure = import("ns:native/ios/Intents").INGetAvailableRestaurantReservationBookingDefaultsIntentResponseCode.Failure; type Unspecified = import("ns:native/ios/Intents").INGetAvailableRestaurantReservationBookingDefaultsIntentResponseCode.Unspecified; }
declare var INGetAvailableRestaurantReservationBookingsIntent: typeof import("ns:native/ios/Intents").INGetAvailableRestaurantReservationBookingsIntent;
type INGetAvailableRestaurantReservationBookingsIntent = import("ns:native/ios/Intents").INGetAvailableRestaurantReservationBookingsIntent;
declare namespace INGetAvailableRestaurantReservationBookingsIntent { type Initializers = import("ns:native/ios/Intents").INGetAvailableRestaurantReservationBookingsIntent.Initializers; }
declare var INGetAvailableRestaurantReservationBookingsIntentCode: typeof import("ns:native/ios/Intents").INGetAvailableRestaurantReservationBookingsIntentCode;
type INGetAvailableRestaurantReservationBookingsIntentCode = import("ns:native/ios/Intents").INGetAvailableRestaurantReservationBookingsIntentCode;
declare namespace INGetAvailableRestaurantReservationBookingsIntentCode { type Success = import("ns:native/ios/Intents").INGetAvailableRestaurantReservationBookingsIntentCode.Success; type Failure = import("ns:native/ios/Intents").INGetAvailableRestaurantReservationBookingsIntentCode.Failure; type FailureRequestUnsatisfiable = import("ns:native/ios/Intents").INGetAvailableRestaurantReservationBookingsIntentCode.FailureRequestUnsatisfiable; type FailureRequestUnspecified = import("ns:native/ios/Intents").INGetAvailableRestaurantReservationBookingsIntentCode.FailureRequestUnspecified; }
declare var INGetAvailableRestaurantReservationBookingsIntentHandling: typeof import("ns:native/ios/Intents").INGetAvailableRestaurantReservationBookingsIntentHandling;
type INGetAvailableRestaurantReservationBookingsIntentHandling = import("ns:native/ios/Intents").INGetAvailableRestaurantReservationBookingsIntentHandling;
declare var INGetAvailableRestaurantReservationBookingsIntentResponse: typeof import("ns:native/ios/Intents").INGetAvailableRestaurantReservationBookingsIntentResponse;
type INGetAvailableRestaurantReservationBookingsIntentResponse = import("ns:native/ios/Intents").INGetAvailableRestaurantReservationBookingsIntentResponse;
declare namespace INGetAvailableRestaurantReservationBookingsIntentResponse { type Initializers = import("ns:native/ios/Intents").INGetAvailableRestaurantReservationBookingsIntentResponse.Initializers; }
declare var INGetCarLockStatusIntent: typeof import("ns:native/ios/Intents").INGetCarLockStatusIntent;
type INGetCarLockStatusIntent = import("ns:native/ios/Intents").INGetCarLockStatusIntent;
declare namespace INGetCarLockStatusIntent { type Initializers = import("ns:native/ios/Intents").INGetCarLockStatusIntent.Initializers; }
declare var INGetCarLockStatusIntentHandling: typeof import("ns:native/ios/Intents").INGetCarLockStatusIntentHandling;
type INGetCarLockStatusIntentHandling = import("ns:native/ios/Intents").INGetCarLockStatusIntentHandling;
declare var INGetCarLockStatusIntentResponse: typeof import("ns:native/ios/Intents").INGetCarLockStatusIntentResponse;
type INGetCarLockStatusIntentResponse = import("ns:native/ios/Intents").INGetCarLockStatusIntentResponse;
declare namespace INGetCarLockStatusIntentResponse { type Initializers = import("ns:native/ios/Intents").INGetCarLockStatusIntentResponse.Initializers; }
declare var INGetCarLockStatusIntentResponseCode: typeof import("ns:native/ios/Intents").INGetCarLockStatusIntentResponseCode;
type INGetCarLockStatusIntentResponseCode = import("ns:native/ios/Intents").INGetCarLockStatusIntentResponseCode;
declare namespace INGetCarLockStatusIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INGetCarLockStatusIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INGetCarLockStatusIntentResponseCode.Ready; type InProgress = import("ns:native/ios/Intents").INGetCarLockStatusIntentResponseCode.InProgress; type Success = import("ns:native/ios/Intents").INGetCarLockStatusIntentResponseCode.Success; type Failure = import("ns:native/ios/Intents").INGetCarLockStatusIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INGetCarLockStatusIntentResponseCode.FailureRequiringAppLaunch; }
declare var INGetCarPowerLevelStatusIntent: typeof import("ns:native/ios/Intents").INGetCarPowerLevelStatusIntent;
type INGetCarPowerLevelStatusIntent = import("ns:native/ios/Intents").INGetCarPowerLevelStatusIntent;
declare namespace INGetCarPowerLevelStatusIntent { type Initializers = import("ns:native/ios/Intents").INGetCarPowerLevelStatusIntent.Initializers; }
declare var INGetCarPowerLevelStatusIntentHandling: typeof import("ns:native/ios/Intents").INGetCarPowerLevelStatusIntentHandling;
type INGetCarPowerLevelStatusIntentHandling = import("ns:native/ios/Intents").INGetCarPowerLevelStatusIntentHandling;
declare var INGetCarPowerLevelStatusIntentResponse: typeof import("ns:native/ios/Intents").INGetCarPowerLevelStatusIntentResponse;
type INGetCarPowerLevelStatusIntentResponse = import("ns:native/ios/Intents").INGetCarPowerLevelStatusIntentResponse;
declare namespace INGetCarPowerLevelStatusIntentResponse { type Initializers = import("ns:native/ios/Intents").INGetCarPowerLevelStatusIntentResponse.Initializers; }
declare var INGetCarPowerLevelStatusIntentResponseCode: typeof import("ns:native/ios/Intents").INGetCarPowerLevelStatusIntentResponseCode;
type INGetCarPowerLevelStatusIntentResponseCode = import("ns:native/ios/Intents").INGetCarPowerLevelStatusIntentResponseCode;
declare namespace INGetCarPowerLevelStatusIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INGetCarPowerLevelStatusIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INGetCarPowerLevelStatusIntentResponseCode.Ready; type InProgress = import("ns:native/ios/Intents").INGetCarPowerLevelStatusIntentResponseCode.InProgress; type Success = import("ns:native/ios/Intents").INGetCarPowerLevelStatusIntentResponseCode.Success; type Failure = import("ns:native/ios/Intents").INGetCarPowerLevelStatusIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INGetCarPowerLevelStatusIntentResponseCode.FailureRequiringAppLaunch; }
declare var INGetCarPowerLevelStatusIntentResponseObserver: typeof import("ns:native/ios/Intents").INGetCarPowerLevelStatusIntentResponseObserver;
type INGetCarPowerLevelStatusIntentResponseObserver = import("ns:native/ios/Intents").INGetCarPowerLevelStatusIntentResponseObserver;
declare var INGetReservationDetailsIntent: typeof import("ns:native/ios/Intents").INGetReservationDetailsIntent;
type INGetReservationDetailsIntent = import("ns:native/ios/Intents").INGetReservationDetailsIntent;
declare namespace INGetReservationDetailsIntent { type Initializers = import("ns:native/ios/Intents").INGetReservationDetailsIntent.Initializers; }
declare var INGetReservationDetailsIntentResponse: typeof import("ns:native/ios/Intents").INGetReservationDetailsIntentResponse;
type INGetReservationDetailsIntentResponse = import("ns:native/ios/Intents").INGetReservationDetailsIntentResponse;
declare namespace INGetReservationDetailsIntentResponse { type Initializers = import("ns:native/ios/Intents").INGetReservationDetailsIntentResponse.Initializers; }
declare var INGetReservationDetailsIntentResponseCode: typeof import("ns:native/ios/Intents").INGetReservationDetailsIntentResponseCode;
type INGetReservationDetailsIntentResponseCode = import("ns:native/ios/Intents").INGetReservationDetailsIntentResponseCode;
declare namespace INGetReservationDetailsIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INGetReservationDetailsIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INGetReservationDetailsIntentResponseCode.Ready; type InProgress = import("ns:native/ios/Intents").INGetReservationDetailsIntentResponseCode.InProgress; type Success = import("ns:native/ios/Intents").INGetReservationDetailsIntentResponseCode.Success; type Failure = import("ns:native/ios/Intents").INGetReservationDetailsIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INGetReservationDetailsIntentResponseCode.FailureRequiringAppLaunch; }
declare var INGetRestaurantGuestIntent: typeof import("ns:native/ios/Intents").INGetRestaurantGuestIntent;
type INGetRestaurantGuestIntent = import("ns:native/ios/Intents").INGetRestaurantGuestIntent;
declare namespace INGetRestaurantGuestIntent { type Initializers = import("ns:native/ios/Intents").INGetRestaurantGuestIntent.Initializers; }
declare var INGetRestaurantGuestIntentHandling: typeof import("ns:native/ios/Intents").INGetRestaurantGuestIntentHandling;
type INGetRestaurantGuestIntentHandling = import("ns:native/ios/Intents").INGetRestaurantGuestIntentHandling;
declare var INGetRestaurantGuestIntentResponse: typeof import("ns:native/ios/Intents").INGetRestaurantGuestIntentResponse;
type INGetRestaurantGuestIntentResponse = import("ns:native/ios/Intents").INGetRestaurantGuestIntentResponse;
declare namespace INGetRestaurantGuestIntentResponse { type Initializers = import("ns:native/ios/Intents").INGetRestaurantGuestIntentResponse.Initializers; }
declare var INGetRestaurantGuestIntentResponseCode: typeof import("ns:native/ios/Intents").INGetRestaurantGuestIntentResponseCode;
type INGetRestaurantGuestIntentResponseCode = import("ns:native/ios/Intents").INGetRestaurantGuestIntentResponseCode;
declare namespace INGetRestaurantGuestIntentResponseCode { type Success = import("ns:native/ios/Intents").INGetRestaurantGuestIntentResponseCode.Success; type Failure = import("ns:native/ios/Intents").INGetRestaurantGuestIntentResponseCode.Failure; }
declare var INGetRideStatusIntent: typeof import("ns:native/ios/Intents").INGetRideStatusIntent;
type INGetRideStatusIntent = import("ns:native/ios/Intents").INGetRideStatusIntent;
declare namespace INGetRideStatusIntent { type Initializers = import("ns:native/ios/Intents").INGetRideStatusIntent.Initializers; }
declare var INGetRideStatusIntentHandling: typeof import("ns:native/ios/Intents").INGetRideStatusIntentHandling;
type INGetRideStatusIntentHandling = import("ns:native/ios/Intents").INGetRideStatusIntentHandling;
declare var INGetRideStatusIntentIdentifier: typeof import("ns:native/ios/Intents").INGetRideStatusIntentIdentifier;
declare var INGetRideStatusIntentResponse: typeof import("ns:native/ios/Intents").INGetRideStatusIntentResponse;
type INGetRideStatusIntentResponse = import("ns:native/ios/Intents").INGetRideStatusIntentResponse;
declare namespace INGetRideStatusIntentResponse { type Initializers = import("ns:native/ios/Intents").INGetRideStatusIntentResponse.Initializers; }
declare var INGetRideStatusIntentResponseCode: typeof import("ns:native/ios/Intents").INGetRideStatusIntentResponseCode;
type INGetRideStatusIntentResponseCode = import("ns:native/ios/Intents").INGetRideStatusIntentResponseCode;
declare namespace INGetRideStatusIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INGetRideStatusIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INGetRideStatusIntentResponseCode.Ready; type InProgress = import("ns:native/ios/Intents").INGetRideStatusIntentResponseCode.InProgress; type Success = import("ns:native/ios/Intents").INGetRideStatusIntentResponseCode.Success; type Failure = import("ns:native/ios/Intents").INGetRideStatusIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INGetRideStatusIntentResponseCode.FailureRequiringAppLaunch; type FailureRequiringAppLaunchMustVerifyCredentials = import("ns:native/ios/Intents").INGetRideStatusIntentResponseCode.FailureRequiringAppLaunchMustVerifyCredentials; type FailureRequiringAppLaunchServiceTemporarilyUnavailable = import("ns:native/ios/Intents").INGetRideStatusIntentResponseCode.FailureRequiringAppLaunchServiceTemporarilyUnavailable; }
declare var INGetRideStatusIntentResponseObserver: typeof import("ns:native/ios/Intents").INGetRideStatusIntentResponseObserver;
type INGetRideStatusIntentResponseObserver = import("ns:native/ios/Intents").INGetRideStatusIntentResponseObserver;
declare var INGetUserCurrentRestaurantReservationBookingsIntent: typeof import("ns:native/ios/Intents").INGetUserCurrentRestaurantReservationBookingsIntent;
type INGetUserCurrentRestaurantReservationBookingsIntent = import("ns:native/ios/Intents").INGetUserCurrentRestaurantReservationBookingsIntent;
declare namespace INGetUserCurrentRestaurantReservationBookingsIntent { type Initializers = import("ns:native/ios/Intents").INGetUserCurrentRestaurantReservationBookingsIntent.Initializers; }
declare var INGetUserCurrentRestaurantReservationBookingsIntentHandling: typeof import("ns:native/ios/Intents").INGetUserCurrentRestaurantReservationBookingsIntentHandling;
type INGetUserCurrentRestaurantReservationBookingsIntentHandling = import("ns:native/ios/Intents").INGetUserCurrentRestaurantReservationBookingsIntentHandling;
declare var INGetUserCurrentRestaurantReservationBookingsIntentResponse: typeof import("ns:native/ios/Intents").INGetUserCurrentRestaurantReservationBookingsIntentResponse;
type INGetUserCurrentRestaurantReservationBookingsIntentResponse = import("ns:native/ios/Intents").INGetUserCurrentRestaurantReservationBookingsIntentResponse;
declare namespace INGetUserCurrentRestaurantReservationBookingsIntentResponse { type Initializers = import("ns:native/ios/Intents").INGetUserCurrentRestaurantReservationBookingsIntentResponse.Initializers; }
declare var INGetUserCurrentRestaurantReservationBookingsIntentResponseCode: typeof import("ns:native/ios/Intents").INGetUserCurrentRestaurantReservationBookingsIntentResponseCode;
type INGetUserCurrentRestaurantReservationBookingsIntentResponseCode = import("ns:native/ios/Intents").INGetUserCurrentRestaurantReservationBookingsIntentResponseCode;
declare namespace INGetUserCurrentRestaurantReservationBookingsIntentResponseCode { type Success = import("ns:native/ios/Intents").INGetUserCurrentRestaurantReservationBookingsIntentResponseCode.Success; type Failure = import("ns:native/ios/Intents").INGetUserCurrentRestaurantReservationBookingsIntentResponseCode.Failure; type FailureRequestUnsatisfiable = import("ns:native/ios/Intents").INGetUserCurrentRestaurantReservationBookingsIntentResponseCode.FailureRequestUnsatisfiable; type Unspecified = import("ns:native/ios/Intents").INGetUserCurrentRestaurantReservationBookingsIntentResponseCode.Unspecified; }
declare var INGetVisualCodeIntent: typeof import("ns:native/ios/Intents").INGetVisualCodeIntent;
type INGetVisualCodeIntent = import("ns:native/ios/Intents").INGetVisualCodeIntent;
declare namespace INGetVisualCodeIntent { type Initializers = import("ns:native/ios/Intents").INGetVisualCodeIntent.Initializers; }
declare var INGetVisualCodeIntentHandling: typeof import("ns:native/ios/Intents").INGetVisualCodeIntentHandling;
type INGetVisualCodeIntentHandling = import("ns:native/ios/Intents").INGetVisualCodeIntentHandling;
declare var INGetVisualCodeIntentResponse: typeof import("ns:native/ios/Intents").INGetVisualCodeIntentResponse;
type INGetVisualCodeIntentResponse = import("ns:native/ios/Intents").INGetVisualCodeIntentResponse;
declare namespace INGetVisualCodeIntentResponse { type Initializers = import("ns:native/ios/Intents").INGetVisualCodeIntentResponse.Initializers; }
declare var INGetVisualCodeIntentResponseCode: typeof import("ns:native/ios/Intents").INGetVisualCodeIntentResponseCode;
type INGetVisualCodeIntentResponseCode = import("ns:native/ios/Intents").INGetVisualCodeIntentResponseCode;
declare namespace INGetVisualCodeIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INGetVisualCodeIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INGetVisualCodeIntentResponseCode.Ready; type ContinueInApp = import("ns:native/ios/Intents").INGetVisualCodeIntentResponseCode.ContinueInApp; type InProgress = import("ns:native/ios/Intents").INGetVisualCodeIntentResponseCode.InProgress; type Success = import("ns:native/ios/Intents").INGetVisualCodeIntentResponseCode.Success; type Failure = import("ns:native/ios/Intents").INGetVisualCodeIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INGetVisualCodeIntentResponseCode.FailureRequiringAppLaunch; type FailureAppConfigurationRequired = import("ns:native/ios/Intents").INGetVisualCodeIntentResponseCode.FailureAppConfigurationRequired; }
declare var INHangUpCallIntent: typeof import("ns:native/ios/Intents").INHangUpCallIntent;
type INHangUpCallIntent = import("ns:native/ios/Intents").INHangUpCallIntent;
declare namespace INHangUpCallIntent { type Initializers = import("ns:native/ios/Intents").INHangUpCallIntent.Initializers; }
declare var INHangUpCallIntentHandling: typeof import("ns:native/ios/Intents").INHangUpCallIntentHandling;
type INHangUpCallIntentHandling = import("ns:native/ios/Intents").INHangUpCallIntentHandling;
declare var INHangUpCallIntentIdentifier: typeof import("ns:native/ios/Intents").INHangUpCallIntentIdentifier;
declare var INHangUpCallIntentResponse: typeof import("ns:native/ios/Intents").INHangUpCallIntentResponse;
type INHangUpCallIntentResponse = import("ns:native/ios/Intents").INHangUpCallIntentResponse;
declare namespace INHangUpCallIntentResponse { type Initializers = import("ns:native/ios/Intents").INHangUpCallIntentResponse.Initializers; }
declare var INHangUpCallIntentResponseCode: typeof import("ns:native/ios/Intents").INHangUpCallIntentResponseCode;
type INHangUpCallIntentResponseCode = import("ns:native/ios/Intents").INHangUpCallIntentResponseCode;
declare namespace INHangUpCallIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INHangUpCallIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INHangUpCallIntentResponseCode.Ready; type InProgress = import("ns:native/ios/Intents").INHangUpCallIntentResponseCode.InProgress; type Success = import("ns:native/ios/Intents").INHangUpCallIntentResponseCode.Success; type Failure = import("ns:native/ios/Intents").INHangUpCallIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INHangUpCallIntentResponseCode.FailureRequiringAppLaunch; type FailureNoCallToHangUp = import("ns:native/ios/Intents").INHangUpCallIntentResponseCode.FailureNoCallToHangUp; }
declare var INImage: typeof import("ns:native/ios/Intents").INImage;
type INImage = import("ns:native/ios/Intents").INImage;
declare namespace INImage { type Initializers = import("ns:native/ios/Intents").INImage.Initializers; }
declare var INImageNoteContent: typeof import("ns:native/ios/Intents").INImageNoteContent;
type INImageNoteContent = import("ns:native/ios/Intents").INImageNoteContent;
declare namespace INImageNoteContent { type Initializers = import("ns:native/ios/Intents").INImageNoteContent.Initializers; }
declare var INIntegerResolutionResult: typeof import("ns:native/ios/Intents").INIntegerResolutionResult;
type INIntegerResolutionResult = import("ns:native/ios/Intents").INIntegerResolutionResult;
declare namespace INIntegerResolutionResult { type Initializers = import("ns:native/ios/Intents").INIntegerResolutionResult.Initializers; }
declare var INIntent: typeof import("ns:native/ios/Intents").INIntent;
type INIntent = import("ns:native/ios/Intents").INIntent;
declare namespace INIntent { type Initializers = import("ns:native/ios/Intents").INIntent.Initializers; }
declare var INIntentDonationMetadata: typeof import("ns:native/ios/Intents").INIntentDonationMetadata;
type INIntentDonationMetadata = import("ns:native/ios/Intents").INIntentDonationMetadata;
declare namespace INIntentDonationMetadata { type Initializers = import("ns:native/ios/Intents").INIntentDonationMetadata.Initializers; }
declare var INIntentErrorCode: typeof import("ns:native/ios/Intents").INIntentErrorCode;
type INIntentErrorCode = import("ns:native/ios/Intents").INIntentErrorCode;
declare namespace INIntentErrorCode { type InteractionOperationNotSupported = import("ns:native/ios/Intents").INIntentErrorCode.InteractionOperationNotSupported; type DonatingInteraction = import("ns:native/ios/Intents").INIntentErrorCode.DonatingInteraction; type DeletingAllInteractions = import("ns:native/ios/Intents").INIntentErrorCode.DeletingAllInteractions; type DeletingInteractionWithIdentifiers = import("ns:native/ios/Intents").INIntentErrorCode.DeletingInteractionWithIdentifiers; type DeletingInteractionWithGroupIdentifier = import("ns:native/ios/Intents").INIntentErrorCode.DeletingInteractionWithGroupIdentifier; type IntentSupportedByMultipleExtension = import("ns:native/ios/Intents").INIntentErrorCode.IntentSupportedByMultipleExtension; type RestrictedIntentsNotSupportedByExtension = import("ns:native/ios/Intents").INIntentErrorCode.RestrictedIntentsNotSupportedByExtension; type NoHandlerProvidedForIntent = import("ns:native/ios/Intents").INIntentErrorCode.NoHandlerProvidedForIntent; type InvalidIntentName = import("ns:native/ios/Intents").INIntentErrorCode.InvalidIntentName; type NoAppAvailable = import("ns:native/ios/Intents").INIntentErrorCode.NoAppAvailable; type RequestTimedOut = import("ns:native/ios/Intents").INIntentErrorCode.RequestTimedOut; type MissingInformation = import("ns:native/ios/Intents").INIntentErrorCode.MissingInformation; type InvalidUserVocabularyFileLocation = import("ns:native/ios/Intents").INIntentErrorCode.InvalidUserVocabularyFileLocation; type ExtensionLaunchingTimeout = import("ns:native/ios/Intents").INIntentErrorCode.ExtensionLaunchingTimeout; type ExtensionBringUpFailed = import("ns:native/ios/Intents").INIntentErrorCode.ExtensionBringUpFailed; type ImageGeneric = import("ns:native/ios/Intents").INIntentErrorCode.ImageGeneric; type ImageNoServiceAvailable = import("ns:native/ios/Intents").INIntentErrorCode.ImageNoServiceAvailable; type ImageStorageFailed = import("ns:native/ios/Intents").INIntentErrorCode.ImageStorageFailed; type ImageLoadingFailed = import("ns:native/ios/Intents").INIntentErrorCode.ImageLoadingFailed; type ImageRetrievalFailed = import("ns:native/ios/Intents").INIntentErrorCode.ImageRetrievalFailed; type ImageProxyLoop = import("ns:native/ios/Intents").INIntentErrorCode.ImageProxyLoop; type ImageProxyInvalid = import("ns:native/ios/Intents").INIntentErrorCode.ImageProxyInvalid; type ImageProxyTimeout = import("ns:native/ios/Intents").INIntentErrorCode.ImageProxyTimeout; type ImageServiceFailure = import("ns:native/ios/Intents").INIntentErrorCode.ImageServiceFailure; type ImageScalingFailed = import("ns:native/ios/Intents").INIntentErrorCode.ImageScalingFailed; type PermissionDenied = import("ns:native/ios/Intents").INIntentErrorCode.PermissionDenied; type VoiceShortcutCreationFailed = import("ns:native/ios/Intents").INIntentErrorCode.VoiceShortcutCreationFailed; type VoiceShortcutGetFailed = import("ns:native/ios/Intents").INIntentErrorCode.VoiceShortcutGetFailed; type VoiceShortcutDeleteFailed = import("ns:native/ios/Intents").INIntentErrorCode.VoiceShortcutDeleteFailed; type EncodingGeneric = import("ns:native/ios/Intents").INIntentErrorCode.EncodingGeneric; type EncodingFailed = import("ns:native/ios/Intents").INIntentErrorCode.EncodingFailed; type DecodingGeneric = import("ns:native/ios/Intents").INIntentErrorCode.DecodingGeneric; type UnableToCreateAppIntentRepresentation = import("ns:native/ios/Intents").INIntentErrorCode.UnableToCreateAppIntentRepresentation; type NoAppIntent = import("ns:native/ios/Intents").INIntentErrorCode.NoAppIntent; }
declare var INIntentErrorDomain: typeof import("ns:native/ios/Intents").INIntentErrorDomain;
declare var INIntentHandlerProviding: typeof import("ns:native/ios/Intents").INIntentHandlerProviding;
type INIntentHandlerProviding = import("ns:native/ios/Intents").INIntentHandlerProviding;
declare var INIntentHandlingStatus: typeof import("ns:native/ios/Intents").INIntentHandlingStatus;
type INIntentHandlingStatus = import("ns:native/ios/Intents").INIntentHandlingStatus;
declare namespace INIntentHandlingStatus { type Unspecified = import("ns:native/ios/Intents").INIntentHandlingStatus.Unspecified; type Ready = import("ns:native/ios/Intents").INIntentHandlingStatus.Ready; type InProgress = import("ns:native/ios/Intents").INIntentHandlingStatus.InProgress; type Success = import("ns:native/ios/Intents").INIntentHandlingStatus.Success; type Failure = import("ns:native/ios/Intents").INIntentHandlingStatus.Failure; type DeferredToApplication = import("ns:native/ios/Intents").INIntentHandlingStatus.DeferredToApplication; type UserConfirmationRequired = import("ns:native/ios/Intents").INIntentHandlingStatus.UserConfirmationRequired; }
declare var INIntentResolutionResult: typeof import("ns:native/ios/Intents").INIntentResolutionResult;
type INIntentResolutionResult = import("ns:native/ios/Intents").INIntentResolutionResult;
declare namespace INIntentResolutionResult { type Initializers = import("ns:native/ios/Intents").INIntentResolutionResult.Initializers; }
declare var INIntentResponse: typeof import("ns:native/ios/Intents").INIntentResponse;
type INIntentResponse = import("ns:native/ios/Intents").INIntentResponse;
declare namespace INIntentResponse { type Initializers = import("ns:native/ios/Intents").INIntentResponse.Initializers; }
declare var INInteraction: typeof import("ns:native/ios/Intents").INInteraction;
type INInteraction = import("ns:native/ios/Intents").INInteraction;
declare namespace INInteraction { type Initializers = import("ns:native/ios/Intents").INInteraction.Initializers; }
declare var INInteractionDirection: typeof import("ns:native/ios/Intents").INInteractionDirection;
type INInteractionDirection = import("ns:native/ios/Intents").INInteractionDirection;
declare namespace INInteractionDirection { type Unspecified = import("ns:native/ios/Intents").INInteractionDirection.Unspecified; type Outgoing = import("ns:native/ios/Intents").INInteractionDirection.Outgoing; type Incoming = import("ns:native/ios/Intents").INInteractionDirection.Incoming; }
declare var INLengthResolutionResult: typeof import("ns:native/ios/Intents").INLengthResolutionResult;
type INLengthResolutionResult = import("ns:native/ios/Intents").INLengthResolutionResult;
declare namespace INLengthResolutionResult { type Initializers = import("ns:native/ios/Intents").INLengthResolutionResult.Initializers; }
declare var INListCarsIntent: typeof import("ns:native/ios/Intents").INListCarsIntent;
type INListCarsIntent = import("ns:native/ios/Intents").INListCarsIntent;
declare namespace INListCarsIntent { type Initializers = import("ns:native/ios/Intents").INListCarsIntent.Initializers; }
declare var INListCarsIntentHandling: typeof import("ns:native/ios/Intents").INListCarsIntentHandling;
type INListCarsIntentHandling = import("ns:native/ios/Intents").INListCarsIntentHandling;
declare var INListCarsIntentResponse: typeof import("ns:native/ios/Intents").INListCarsIntentResponse;
type INListCarsIntentResponse = import("ns:native/ios/Intents").INListCarsIntentResponse;
declare namespace INListCarsIntentResponse { type Initializers = import("ns:native/ios/Intents").INListCarsIntentResponse.Initializers; }
declare var INListCarsIntentResponseCode: typeof import("ns:native/ios/Intents").INListCarsIntentResponseCode;
type INListCarsIntentResponseCode = import("ns:native/ios/Intents").INListCarsIntentResponseCode;
declare namespace INListCarsIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INListCarsIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INListCarsIntentResponseCode.Ready; type InProgress = import("ns:native/ios/Intents").INListCarsIntentResponseCode.InProgress; type Success = import("ns:native/ios/Intents").INListCarsIntentResponseCode.Success; type Failure = import("ns:native/ios/Intents").INListCarsIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INListCarsIntentResponseCode.FailureRequiringAppLaunch; }
declare var INListRideOptionsIntent: typeof import("ns:native/ios/Intents").INListRideOptionsIntent;
type INListRideOptionsIntent = import("ns:native/ios/Intents").INListRideOptionsIntent;
declare namespace INListRideOptionsIntent { type Initializers = import("ns:native/ios/Intents").INListRideOptionsIntent.Initializers; }
declare var INListRideOptionsIntentHandling: typeof import("ns:native/ios/Intents").INListRideOptionsIntentHandling;
type INListRideOptionsIntentHandling = import("ns:native/ios/Intents").INListRideOptionsIntentHandling;
declare var INListRideOptionsIntentIdentifier: typeof import("ns:native/ios/Intents").INListRideOptionsIntentIdentifier;
declare var INListRideOptionsIntentResponse: typeof import("ns:native/ios/Intents").INListRideOptionsIntentResponse;
type INListRideOptionsIntentResponse = import("ns:native/ios/Intents").INListRideOptionsIntentResponse;
declare namespace INListRideOptionsIntentResponse { type Initializers = import("ns:native/ios/Intents").INListRideOptionsIntentResponse.Initializers; }
declare var INListRideOptionsIntentResponseCode: typeof import("ns:native/ios/Intents").INListRideOptionsIntentResponseCode;
type INListRideOptionsIntentResponseCode = import("ns:native/ios/Intents").INListRideOptionsIntentResponseCode;
declare namespace INListRideOptionsIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INListRideOptionsIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INListRideOptionsIntentResponseCode.Ready; type InProgress = import("ns:native/ios/Intents").INListRideOptionsIntentResponseCode.InProgress; type Success = import("ns:native/ios/Intents").INListRideOptionsIntentResponseCode.Success; type Failure = import("ns:native/ios/Intents").INListRideOptionsIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INListRideOptionsIntentResponseCode.FailureRequiringAppLaunch; type FailureRequiringAppLaunchMustVerifyCredentials = import("ns:native/ios/Intents").INListRideOptionsIntentResponseCode.FailureRequiringAppLaunchMustVerifyCredentials; type FailureRequiringAppLaunchNoServiceInArea = import("ns:native/ios/Intents").INListRideOptionsIntentResponseCode.FailureRequiringAppLaunchNoServiceInArea; type FailureRequiringAppLaunchServiceTemporarilyUnavailable = import("ns:native/ios/Intents").INListRideOptionsIntentResponseCode.FailureRequiringAppLaunchServiceTemporarilyUnavailable; type FailureRequiringAppLaunchPreviousRideNeedsCompletion = import("ns:native/ios/Intents").INListRideOptionsIntentResponseCode.FailureRequiringAppLaunchPreviousRideNeedsCompletion; type FailurePreviousRideNeedsFeedback = import("ns:native/ios/Intents").INListRideOptionsIntentResponseCode.FailurePreviousRideNeedsFeedback; }
declare var INLocationRelevanceProvider: typeof import("ns:native/ios/Intents").INLocationRelevanceProvider;
type INLocationRelevanceProvider = import("ns:native/ios/Intents").INLocationRelevanceProvider;
declare namespace INLocationRelevanceProvider { type Initializers = import("ns:native/ios/Intents").INLocationRelevanceProvider.Initializers; }
declare var INLocationSearchType: typeof import("ns:native/ios/Intents").INLocationSearchType;
type INLocationSearchType = import("ns:native/ios/Intents").INLocationSearchType;
declare namespace INLocationSearchType { type Unknown = import("ns:native/ios/Intents").INLocationSearchType.Unknown; type ByLocationTrigger = import("ns:native/ios/Intents").INLocationSearchType.ByLocationTrigger; }
declare var INLocationSearchTypeResolutionResult: typeof import("ns:native/ios/Intents").INLocationSearchTypeResolutionResult;
type INLocationSearchTypeResolutionResult = import("ns:native/ios/Intents").INLocationSearchTypeResolutionResult;
declare namespace INLocationSearchTypeResolutionResult { type Initializers = import("ns:native/ios/Intents").INLocationSearchTypeResolutionResult.Initializers; }
declare var INLodgingReservation: typeof import("ns:native/ios/Intents").INLodgingReservation;
type INLodgingReservation = import("ns:native/ios/Intents").INLodgingReservation;
declare namespace INLodgingReservation { type Initializers = import("ns:native/ios/Intents").INLodgingReservation.Initializers; }
declare var INMassResolutionResult: typeof import("ns:native/ios/Intents").INMassResolutionResult;
type INMassResolutionResult = import("ns:native/ios/Intents").INMassResolutionResult;
declare namespace INMassResolutionResult { type Initializers = import("ns:native/ios/Intents").INMassResolutionResult.Initializers; }
declare var INMediaAffinityType: typeof import("ns:native/ios/Intents").INMediaAffinityType;
type INMediaAffinityType = import("ns:native/ios/Intents").INMediaAffinityType;
declare namespace INMediaAffinityType { type Unknown = import("ns:native/ios/Intents").INMediaAffinityType.Unknown; type Like = import("ns:native/ios/Intents").INMediaAffinityType.Like; type Dislike = import("ns:native/ios/Intents").INMediaAffinityType.Dislike; }
declare var INMediaAffinityTypeResolutionResult: typeof import("ns:native/ios/Intents").INMediaAffinityTypeResolutionResult;
type INMediaAffinityTypeResolutionResult = import("ns:native/ios/Intents").INMediaAffinityTypeResolutionResult;
declare namespace INMediaAffinityTypeResolutionResult { type Initializers = import("ns:native/ios/Intents").INMediaAffinityTypeResolutionResult.Initializers; }
declare var INMediaDestination: typeof import("ns:native/ios/Intents").INMediaDestination;
type INMediaDestination = import("ns:native/ios/Intents").INMediaDestination;
declare namespace INMediaDestination { type Initializers = import("ns:native/ios/Intents").INMediaDestination.Initializers; }
declare var INMediaDestinationResolutionResult: typeof import("ns:native/ios/Intents").INMediaDestinationResolutionResult;
type INMediaDestinationResolutionResult = import("ns:native/ios/Intents").INMediaDestinationResolutionResult;
declare namespace INMediaDestinationResolutionResult { type Initializers = import("ns:native/ios/Intents").INMediaDestinationResolutionResult.Initializers; }
declare var INMediaDestinationType: typeof import("ns:native/ios/Intents").INMediaDestinationType;
type INMediaDestinationType = import("ns:native/ios/Intents").INMediaDestinationType;
declare namespace INMediaDestinationType { type Unknown = import("ns:native/ios/Intents").INMediaDestinationType.Unknown; type Library = import("ns:native/ios/Intents").INMediaDestinationType.Library; type Playlist = import("ns:native/ios/Intents").INMediaDestinationType.Playlist; }
declare var INMediaItem: typeof import("ns:native/ios/Intents").INMediaItem;
type INMediaItem = import("ns:native/ios/Intents").INMediaItem;
declare namespace INMediaItem { type Initializers = import("ns:native/ios/Intents").INMediaItem.Initializers; }
declare var INMediaItemResolutionResult: typeof import("ns:native/ios/Intents").INMediaItemResolutionResult;
type INMediaItemResolutionResult = import("ns:native/ios/Intents").INMediaItemResolutionResult;
declare namespace INMediaItemResolutionResult { type Initializers = import("ns:native/ios/Intents").INMediaItemResolutionResult.Initializers; }
declare var INMediaItemType: typeof import("ns:native/ios/Intents").INMediaItemType;
type INMediaItemType = import("ns:native/ios/Intents").INMediaItemType;
declare namespace INMediaItemType { type Unknown = import("ns:native/ios/Intents").INMediaItemType.Unknown; type Song = import("ns:native/ios/Intents").INMediaItemType.Song; type Album = import("ns:native/ios/Intents").INMediaItemType.Album; type Artist = import("ns:native/ios/Intents").INMediaItemType.Artist; type Genre = import("ns:native/ios/Intents").INMediaItemType.Genre; type Playlist = import("ns:native/ios/Intents").INMediaItemType.Playlist; type PodcastShow = import("ns:native/ios/Intents").INMediaItemType.PodcastShow; type PodcastEpisode = import("ns:native/ios/Intents").INMediaItemType.PodcastEpisode; type PodcastPlaylist = import("ns:native/ios/Intents").INMediaItemType.PodcastPlaylist; type MusicStation = import("ns:native/ios/Intents").INMediaItemType.MusicStation; type AudioBook = import("ns:native/ios/Intents").INMediaItemType.AudioBook; type Movie = import("ns:native/ios/Intents").INMediaItemType.Movie; type TVShow = import("ns:native/ios/Intents").INMediaItemType.TVShow; type TVShowEpisode = import("ns:native/ios/Intents").INMediaItemType.TVShowEpisode; type MusicVideo = import("ns:native/ios/Intents").INMediaItemType.MusicVideo; type PodcastStation = import("ns:native/ios/Intents").INMediaItemType.PodcastStation; type RadioStation = import("ns:native/ios/Intents").INMediaItemType.RadioStation; type Station = import("ns:native/ios/Intents").INMediaItemType.Station; type Music = import("ns:native/ios/Intents").INMediaItemType.Music; type AlgorithmicRadioStation = import("ns:native/ios/Intents").INMediaItemType.AlgorithmicRadioStation; type News = import("ns:native/ios/Intents").INMediaItemType.News; }
declare var INMediaReference: typeof import("ns:native/ios/Intents").INMediaReference;
type INMediaReference = import("ns:native/ios/Intents").INMediaReference;
declare namespace INMediaReference { type Unknown = import("ns:native/ios/Intents").INMediaReference.Unknown; type CurrentlyPlaying = import("ns:native/ios/Intents").INMediaReference.CurrentlyPlaying; type My = import("ns:native/ios/Intents").INMediaReference.My; }
declare var INMediaSearch: typeof import("ns:native/ios/Intents").INMediaSearch;
type INMediaSearch = import("ns:native/ios/Intents").INMediaSearch;
declare namespace INMediaSearch { type Initializers = import("ns:native/ios/Intents").INMediaSearch.Initializers; }
declare var INMediaSortOrder: typeof import("ns:native/ios/Intents").INMediaSortOrder;
type INMediaSortOrder = import("ns:native/ios/Intents").INMediaSortOrder;
declare namespace INMediaSortOrder { type Unknown = import("ns:native/ios/Intents").INMediaSortOrder.Unknown; type Newest = import("ns:native/ios/Intents").INMediaSortOrder.Newest; type Oldest = import("ns:native/ios/Intents").INMediaSortOrder.Oldest; type Best = import("ns:native/ios/Intents").INMediaSortOrder.Best; type Worst = import("ns:native/ios/Intents").INMediaSortOrder.Worst; type Popular = import("ns:native/ios/Intents").INMediaSortOrder.Popular; type Unpopular = import("ns:native/ios/Intents").INMediaSortOrder.Unpopular; type Trending = import("ns:native/ios/Intents").INMediaSortOrder.Trending; type Recommended = import("ns:native/ios/Intents").INMediaSortOrder.Recommended; }
declare var INMediaUserContext: typeof import("ns:native/ios/Intents").INMediaUserContext;
type INMediaUserContext = import("ns:native/ios/Intents").INMediaUserContext;
declare namespace INMediaUserContext { type Initializers = import("ns:native/ios/Intents").INMediaUserContext.Initializers; }
declare var INMediaUserContextSubscriptionStatus: typeof import("ns:native/ios/Intents").INMediaUserContextSubscriptionStatus;
type INMediaUserContextSubscriptionStatus = import("ns:native/ios/Intents").INMediaUserContextSubscriptionStatus;
declare namespace INMediaUserContextSubscriptionStatus { type Unknown = import("ns:native/ios/Intents").INMediaUserContextSubscriptionStatus.Unknown; type NotSubscribed = import("ns:native/ios/Intents").INMediaUserContextSubscriptionStatus.NotSubscribed; type Subscribed = import("ns:native/ios/Intents").INMediaUserContextSubscriptionStatus.Subscribed; }
declare var INMessage: typeof import("ns:native/ios/Intents").INMessage;
type INMessage = import("ns:native/ios/Intents").INMessage;
declare namespace INMessage { type Initializers = import("ns:native/ios/Intents").INMessage.Initializers; }
declare var INMessageAttribute: typeof import("ns:native/ios/Intents").INMessageAttribute;
type INMessageAttribute = import("ns:native/ios/Intents").INMessageAttribute;
declare namespace INMessageAttribute { type Unknown = import("ns:native/ios/Intents").INMessageAttribute.Unknown; type Read = import("ns:native/ios/Intents").INMessageAttribute.Read; type Unread = import("ns:native/ios/Intents").INMessageAttribute.Unread; type Flagged = import("ns:native/ios/Intents").INMessageAttribute.Flagged; type Unflagged = import("ns:native/ios/Intents").INMessageAttribute.Unflagged; type Played = import("ns:native/ios/Intents").INMessageAttribute.Played; }
declare var INMessageAttributeOptions: typeof import("ns:native/ios/Intents").INMessageAttributeOptions;
type INMessageAttributeOptions = import("ns:native/ios/Intents").INMessageAttributeOptions;
declare namespace INMessageAttributeOptions { type Read = import("ns:native/ios/Intents").INMessageAttributeOptions.Read; type Unread = import("ns:native/ios/Intents").INMessageAttributeOptions.Unread; type Flagged = import("ns:native/ios/Intents").INMessageAttributeOptions.Flagged; type Unflagged = import("ns:native/ios/Intents").INMessageAttributeOptions.Unflagged; type Played = import("ns:native/ios/Intents").INMessageAttributeOptions.Played; }
declare var INMessageAttributeOptionsResolutionResult: typeof import("ns:native/ios/Intents").INMessageAttributeOptionsResolutionResult;
type INMessageAttributeOptionsResolutionResult = import("ns:native/ios/Intents").INMessageAttributeOptionsResolutionResult;
declare namespace INMessageAttributeOptionsResolutionResult { type Initializers = import("ns:native/ios/Intents").INMessageAttributeOptionsResolutionResult.Initializers; }
declare var INMessageAttributeResolutionResult: typeof import("ns:native/ios/Intents").INMessageAttributeResolutionResult;
type INMessageAttributeResolutionResult = import("ns:native/ios/Intents").INMessageAttributeResolutionResult;
declare namespace INMessageAttributeResolutionResult { type Initializers = import("ns:native/ios/Intents").INMessageAttributeResolutionResult.Initializers; }
declare var INMessageLinkMetadata: typeof import("ns:native/ios/Intents").INMessageLinkMetadata;
type INMessageLinkMetadata = import("ns:native/ios/Intents").INMessageLinkMetadata;
declare namespace INMessageLinkMetadata { type Initializers = import("ns:native/ios/Intents").INMessageLinkMetadata.Initializers; }
declare var INMessageReaction: typeof import("ns:native/ios/Intents").INMessageReaction;
type INMessageReaction = import("ns:native/ios/Intents").INMessageReaction;
declare namespace INMessageReaction { type Initializers = import("ns:native/ios/Intents").INMessageReaction.Initializers; }
declare var INMessageReactionType: typeof import("ns:native/ios/Intents").INMessageReactionType;
type INMessageReactionType = import("ns:native/ios/Intents").INMessageReactionType;
declare namespace INMessageReactionType { type Unknown = import("ns:native/ios/Intents").INMessageReactionType.Unknown; type Emoji = import("ns:native/ios/Intents").INMessageReactionType.Emoji; type Generic = import("ns:native/ios/Intents").INMessageReactionType.Generic; }
declare var INMessageType: typeof import("ns:native/ios/Intents").INMessageType;
type INMessageType = import("ns:native/ios/Intents").INMessageType;
declare namespace INMessageType { type Unspecified = import("ns:native/ios/Intents").INMessageType.Unspecified; type Text = import("ns:native/ios/Intents").INMessageType.Text; type Audio = import("ns:native/ios/Intents").INMessageType.Audio; type DigitalTouch = import("ns:native/ios/Intents").INMessageType.DigitalTouch; type Handwriting = import("ns:native/ios/Intents").INMessageType.Handwriting; type Sticker = import("ns:native/ios/Intents").INMessageType.Sticker; type TapbackLiked = import("ns:native/ios/Intents").INMessageType.TapbackLiked; type TapbackDisliked = import("ns:native/ios/Intents").INMessageType.TapbackDisliked; type TapbackEmphasized = import("ns:native/ios/Intents").INMessageType.TapbackEmphasized; type TapbackLoved = import("ns:native/ios/Intents").INMessageType.TapbackLoved; type TapbackQuestioned = import("ns:native/ios/Intents").INMessageType.TapbackQuestioned; type TapbackLaughed = import("ns:native/ios/Intents").INMessageType.TapbackLaughed; type MediaCalendar = import("ns:native/ios/Intents").INMessageType.MediaCalendar; type MediaLocation = import("ns:native/ios/Intents").INMessageType.MediaLocation; type MediaAddressCard = import("ns:native/ios/Intents").INMessageType.MediaAddressCard; type MediaImage = import("ns:native/ios/Intents").INMessageType.MediaImage; type MediaVideo = import("ns:native/ios/Intents").INMessageType.MediaVideo; type MediaPass = import("ns:native/ios/Intents").INMessageType.MediaPass; type MediaAudio = import("ns:native/ios/Intents").INMessageType.MediaAudio; type PaymentSent = import("ns:native/ios/Intents").INMessageType.PaymentSent; type PaymentRequest = import("ns:native/ios/Intents").INMessageType.PaymentRequest; type PaymentNote = import("ns:native/ios/Intents").INMessageType.PaymentNote; type Animoji = import("ns:native/ios/Intents").INMessageType.Animoji; type ActivitySnippet = import("ns:native/ios/Intents").INMessageType.ActivitySnippet; type File = import("ns:native/ios/Intents").INMessageType.File; type Link = import("ns:native/ios/Intents").INMessageType.Link; type Reaction = import("ns:native/ios/Intents").INMessageType.Reaction; type MediaAnimatedImage = import("ns:native/ios/Intents").INMessageType.MediaAnimatedImage; type ThirdPartyAttachment = import("ns:native/ios/Intents").INMessageType.ThirdPartyAttachment; }
declare var INMessagesDomainHandling: typeof import("ns:native/ios/Intents").INMessagesDomainHandling;
type INMessagesDomainHandling = import("ns:native/ios/Intents").INMessagesDomainHandling;
declare var INNote: typeof import("ns:native/ios/Intents").INNote;
type INNote = import("ns:native/ios/Intents").INNote;
declare namespace INNote { type Initializers = import("ns:native/ios/Intents").INNote.Initializers; }
declare var INNoteContent: typeof import("ns:native/ios/Intents").INNoteContent;
type INNoteContent = import("ns:native/ios/Intents").INNoteContent;
declare namespace INNoteContent { type Initializers = import("ns:native/ios/Intents").INNoteContent.Initializers; }
declare var INNoteContentResolutionResult: typeof import("ns:native/ios/Intents").INNoteContentResolutionResult;
type INNoteContentResolutionResult = import("ns:native/ios/Intents").INNoteContentResolutionResult;
declare namespace INNoteContentResolutionResult { type Initializers = import("ns:native/ios/Intents").INNoteContentResolutionResult.Initializers; }
declare var INNoteContentType: typeof import("ns:native/ios/Intents").INNoteContentType;
type INNoteContentType = import("ns:native/ios/Intents").INNoteContentType;
declare namespace INNoteContentType { type Unknown = import("ns:native/ios/Intents").INNoteContentType.Unknown; type Text = import("ns:native/ios/Intents").INNoteContentType.Text; type Image = import("ns:native/ios/Intents").INNoteContentType.Image; }
declare var INNoteContentTypeResolutionResult: typeof import("ns:native/ios/Intents").INNoteContentTypeResolutionResult;
type INNoteContentTypeResolutionResult = import("ns:native/ios/Intents").INNoteContentTypeResolutionResult;
declare namespace INNoteContentTypeResolutionResult { type Initializers = import("ns:native/ios/Intents").INNoteContentTypeResolutionResult.Initializers; }
declare var INNoteResolutionResult: typeof import("ns:native/ios/Intents").INNoteResolutionResult;
type INNoteResolutionResult = import("ns:native/ios/Intents").INNoteResolutionResult;
declare namespace INNoteResolutionResult { type Initializers = import("ns:native/ios/Intents").INNoteResolutionResult.Initializers; }
declare var INNotebookDomainHandling: typeof import("ns:native/ios/Intents").INNotebookDomainHandling;
type INNotebookDomainHandling = import("ns:native/ios/Intents").INNotebookDomainHandling;
declare var INNotebookItemType: typeof import("ns:native/ios/Intents").INNotebookItemType;
type INNotebookItemType = import("ns:native/ios/Intents").INNotebookItemType;
declare namespace INNotebookItemType { type Unknown = import("ns:native/ios/Intents").INNotebookItemType.Unknown; type Note = import("ns:native/ios/Intents").INNotebookItemType.Note; type TaskList = import("ns:native/ios/Intents").INNotebookItemType.TaskList; type Task = import("ns:native/ios/Intents").INNotebookItemType.Task; }
declare var INNotebookItemTypeResolutionResult: typeof import("ns:native/ios/Intents").INNotebookItemTypeResolutionResult;
type INNotebookItemTypeResolutionResult = import("ns:native/ios/Intents").INNotebookItemTypeResolutionResult;
declare namespace INNotebookItemTypeResolutionResult { type Initializers = import("ns:native/ios/Intents").INNotebookItemTypeResolutionResult.Initializers; }
declare var INObject: typeof import("ns:native/ios/Intents").INObject;
type INObject = import("ns:native/ios/Intents").INObject;
declare namespace INObject { type Initializers = import("ns:native/ios/Intents").INObject.Initializers; }
declare var INObjectCollection: typeof import("ns:native/ios/Intents").INObjectCollection;
type INObjectCollection<ObjectType = any> = import("ns:native/ios/Intents").INObjectCollection<ObjectType>;
declare namespace INObjectCollection { type Initializers<ObjectType = any> = import("ns:native/ios/Intents").INObjectCollection.Initializers<ObjectType>; }
declare var INObjectResolutionResult: typeof import("ns:native/ios/Intents").INObjectResolutionResult;
type INObjectResolutionResult = import("ns:native/ios/Intents").INObjectResolutionResult;
declare namespace INObjectResolutionResult { type Initializers = import("ns:native/ios/Intents").INObjectResolutionResult.Initializers; }
declare var INObjectSection: typeof import("ns:native/ios/Intents").INObjectSection;
type INObjectSection<ObjectType = any> = import("ns:native/ios/Intents").INObjectSection<ObjectType>;
declare namespace INObjectSection { type Initializers<ObjectType = any> = import("ns:native/ios/Intents").INObjectSection.Initializers<ObjectType>; }
declare var INOutgoingMessageType: typeof import("ns:native/ios/Intents").INOutgoingMessageType;
type INOutgoingMessageType = import("ns:native/ios/Intents").INOutgoingMessageType;
declare namespace INOutgoingMessageType { type Unknown = import("ns:native/ios/Intents").INOutgoingMessageType.Unknown; type OutgoingMessageText = import("ns:native/ios/Intents").INOutgoingMessageType.OutgoingMessageText; type OutgoingMessageAudio = import("ns:native/ios/Intents").INOutgoingMessageType.OutgoingMessageAudio; }
declare var INOutgoingMessageTypeResolutionResult: typeof import("ns:native/ios/Intents").INOutgoingMessageTypeResolutionResult;
type INOutgoingMessageTypeResolutionResult = import("ns:native/ios/Intents").INOutgoingMessageTypeResolutionResult;
declare namespace INOutgoingMessageTypeResolutionResult { type Initializers = import("ns:native/ios/Intents").INOutgoingMessageTypeResolutionResult.Initializers; }
declare var INParameter: typeof import("ns:native/ios/Intents").INParameter;
type INParameter = import("ns:native/ios/Intents").INParameter;
declare namespace INParameter { type Initializers = import("ns:native/ios/Intents").INParameter.Initializers; }
declare var INPauseWorkoutIntent: typeof import("ns:native/ios/Intents").INPauseWorkoutIntent;
type INPauseWorkoutIntent = import("ns:native/ios/Intents").INPauseWorkoutIntent;
declare namespace INPauseWorkoutIntent { type Initializers = import("ns:native/ios/Intents").INPauseWorkoutIntent.Initializers; }
declare var INPauseWorkoutIntentHandling: typeof import("ns:native/ios/Intents").INPauseWorkoutIntentHandling;
type INPauseWorkoutIntentHandling = import("ns:native/ios/Intents").INPauseWorkoutIntentHandling;
declare var INPauseWorkoutIntentIdentifier: typeof import("ns:native/ios/Intents").INPauseWorkoutIntentIdentifier;
declare var INPauseWorkoutIntentResponse: typeof import("ns:native/ios/Intents").INPauseWorkoutIntentResponse;
type INPauseWorkoutIntentResponse = import("ns:native/ios/Intents").INPauseWorkoutIntentResponse;
declare namespace INPauseWorkoutIntentResponse { type Initializers = import("ns:native/ios/Intents").INPauseWorkoutIntentResponse.Initializers; }
declare var INPauseWorkoutIntentResponseCode: typeof import("ns:native/ios/Intents").INPauseWorkoutIntentResponseCode;
type INPauseWorkoutIntentResponseCode = import("ns:native/ios/Intents").INPauseWorkoutIntentResponseCode;
declare namespace INPauseWorkoutIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INPauseWorkoutIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INPauseWorkoutIntentResponseCode.Ready; type ContinueInApp = import("ns:native/ios/Intents").INPauseWorkoutIntentResponseCode.ContinueInApp; type Failure = import("ns:native/ios/Intents").INPauseWorkoutIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INPauseWorkoutIntentResponseCode.FailureRequiringAppLaunch; type FailureNoMatchingWorkout = import("ns:native/ios/Intents").INPauseWorkoutIntentResponseCode.FailureNoMatchingWorkout; type HandleInApp = import("ns:native/ios/Intents").INPauseWorkoutIntentResponseCode.HandleInApp; type Success = import("ns:native/ios/Intents").INPauseWorkoutIntentResponseCode.Success; }
declare var INPayBillIntent: typeof import("ns:native/ios/Intents").INPayBillIntent;
type INPayBillIntent = import("ns:native/ios/Intents").INPayBillIntent;
declare namespace INPayBillIntent { type Initializers = import("ns:native/ios/Intents").INPayBillIntent.Initializers; }
declare var INPayBillIntentHandling: typeof import("ns:native/ios/Intents").INPayBillIntentHandling;
type INPayBillIntentHandling = import("ns:native/ios/Intents").INPayBillIntentHandling;
declare var INPayBillIntentResponse: typeof import("ns:native/ios/Intents").INPayBillIntentResponse;
type INPayBillIntentResponse = import("ns:native/ios/Intents").INPayBillIntentResponse;
declare namespace INPayBillIntentResponse { type Initializers = import("ns:native/ios/Intents").INPayBillIntentResponse.Initializers; }
declare var INPayBillIntentResponseCode: typeof import("ns:native/ios/Intents").INPayBillIntentResponseCode;
type INPayBillIntentResponseCode = import("ns:native/ios/Intents").INPayBillIntentResponseCode;
declare namespace INPayBillIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INPayBillIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INPayBillIntentResponseCode.Ready; type InProgress = import("ns:native/ios/Intents").INPayBillIntentResponseCode.InProgress; type Success = import("ns:native/ios/Intents").INPayBillIntentResponseCode.Success; type Failure = import("ns:native/ios/Intents").INPayBillIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INPayBillIntentResponseCode.FailureRequiringAppLaunch; type FailureCredentialsUnverified = import("ns:native/ios/Intents").INPayBillIntentResponseCode.FailureCredentialsUnverified; type FailureInsufficientFunds = import("ns:native/ios/Intents").INPayBillIntentResponseCode.FailureInsufficientFunds; }
declare var INPaymentAccount: typeof import("ns:native/ios/Intents").INPaymentAccount;
type INPaymentAccount = import("ns:native/ios/Intents").INPaymentAccount;
declare namespace INPaymentAccount { type Initializers = import("ns:native/ios/Intents").INPaymentAccount.Initializers; }
declare var INPaymentAccountResolutionResult: typeof import("ns:native/ios/Intents").INPaymentAccountResolutionResult;
type INPaymentAccountResolutionResult = import("ns:native/ios/Intents").INPaymentAccountResolutionResult;
declare namespace INPaymentAccountResolutionResult { type Initializers = import("ns:native/ios/Intents").INPaymentAccountResolutionResult.Initializers; }
declare var INPaymentAmount: typeof import("ns:native/ios/Intents").INPaymentAmount;
type INPaymentAmount = import("ns:native/ios/Intents").INPaymentAmount;
declare namespace INPaymentAmount { type Initializers = import("ns:native/ios/Intents").INPaymentAmount.Initializers; }
declare var INPaymentAmountResolutionResult: typeof import("ns:native/ios/Intents").INPaymentAmountResolutionResult;
type INPaymentAmountResolutionResult = import("ns:native/ios/Intents").INPaymentAmountResolutionResult;
declare namespace INPaymentAmountResolutionResult { type Initializers = import("ns:native/ios/Intents").INPaymentAmountResolutionResult.Initializers; }
declare var INPaymentMethod: typeof import("ns:native/ios/Intents").INPaymentMethod;
type INPaymentMethod = import("ns:native/ios/Intents").INPaymentMethod;
declare namespace INPaymentMethod { type Initializers = import("ns:native/ios/Intents").INPaymentMethod.Initializers; }
declare var INPaymentMethodResolutionResult: typeof import("ns:native/ios/Intents").INPaymentMethodResolutionResult;
type INPaymentMethodResolutionResult = import("ns:native/ios/Intents").INPaymentMethodResolutionResult;
declare namespace INPaymentMethodResolutionResult { type Initializers = import("ns:native/ios/Intents").INPaymentMethodResolutionResult.Initializers; }
declare var INPaymentMethodType: typeof import("ns:native/ios/Intents").INPaymentMethodType;
type INPaymentMethodType = import("ns:native/ios/Intents").INPaymentMethodType;
declare namespace INPaymentMethodType { type Unknown = import("ns:native/ios/Intents").INPaymentMethodType.Unknown; type Checking = import("ns:native/ios/Intents").INPaymentMethodType.Checking; type Savings = import("ns:native/ios/Intents").INPaymentMethodType.Savings; type Brokerage = import("ns:native/ios/Intents").INPaymentMethodType.Brokerage; type Debit = import("ns:native/ios/Intents").INPaymentMethodType.Debit; type Credit = import("ns:native/ios/Intents").INPaymentMethodType.Credit; type Prepaid = import("ns:native/ios/Intents").INPaymentMethodType.Prepaid; type Store = import("ns:native/ios/Intents").INPaymentMethodType.Store; type ApplePay = import("ns:native/ios/Intents").INPaymentMethodType.ApplePay; }
declare var INPaymentRecord: typeof import("ns:native/ios/Intents").INPaymentRecord;
type INPaymentRecord = import("ns:native/ios/Intents").INPaymentRecord;
declare namespace INPaymentRecord { type Initializers = import("ns:native/ios/Intents").INPaymentRecord.Initializers; }
declare var INPaymentStatus: typeof import("ns:native/ios/Intents").INPaymentStatus;
type INPaymentStatus = import("ns:native/ios/Intents").INPaymentStatus;
declare namespace INPaymentStatus { type Unknown = import("ns:native/ios/Intents").INPaymentStatus.Unknown; type Pending = import("ns:native/ios/Intents").INPaymentStatus.Pending; type Completed = import("ns:native/ios/Intents").INPaymentStatus.Completed; type Canceled = import("ns:native/ios/Intents").INPaymentStatus.Canceled; type Failed = import("ns:native/ios/Intents").INPaymentStatus.Failed; type Unpaid = import("ns:native/ios/Intents").INPaymentStatus.Unpaid; }
declare var INPaymentStatusResolutionResult: typeof import("ns:native/ios/Intents").INPaymentStatusResolutionResult;
type INPaymentStatusResolutionResult = import("ns:native/ios/Intents").INPaymentStatusResolutionResult;
declare namespace INPaymentStatusResolutionResult { type Initializers = import("ns:native/ios/Intents").INPaymentStatusResolutionResult.Initializers; }
declare var INPaymentsDomainHandling: typeof import("ns:native/ios/Intents").INPaymentsDomainHandling;
type INPaymentsDomainHandling = import("ns:native/ios/Intents").INPaymentsDomainHandling;
declare var INPerson: typeof import("ns:native/ios/Intents").INPerson;
type INPerson = import("ns:native/ios/Intents").INPerson;
declare namespace INPerson { type Initializers = import("ns:native/ios/Intents").INPerson.Initializers; }
declare var INPersonHandle: typeof import("ns:native/ios/Intents").INPersonHandle;
type INPersonHandle = import("ns:native/ios/Intents").INPersonHandle;
declare namespace INPersonHandle { type Initializers = import("ns:native/ios/Intents").INPersonHandle.Initializers; }
declare var INPersonHandleLabelHome: typeof import("ns:native/ios/Intents").INPersonHandleLabelHome;
declare var INPersonHandleLabelHomeFax: typeof import("ns:native/ios/Intents").INPersonHandleLabelHomeFax;
declare var INPersonHandleLabelMain: typeof import("ns:native/ios/Intents").INPersonHandleLabelMain;
declare var INPersonHandleLabelMobile: typeof import("ns:native/ios/Intents").INPersonHandleLabelMobile;
declare var INPersonHandleLabelOther: typeof import("ns:native/ios/Intents").INPersonHandleLabelOther;
declare var INPersonHandleLabelPager: typeof import("ns:native/ios/Intents").INPersonHandleLabelPager;
declare var INPersonHandleLabelSchool: typeof import("ns:native/ios/Intents").INPersonHandleLabelSchool;
declare var INPersonHandleLabelWork: typeof import("ns:native/ios/Intents").INPersonHandleLabelWork;
declare var INPersonHandleLabelWorkFax: typeof import("ns:native/ios/Intents").INPersonHandleLabelWorkFax;
declare var INPersonHandleLabeliPhone: typeof import("ns:native/ios/Intents").INPersonHandleLabeliPhone;
declare var INPersonHandleType: typeof import("ns:native/ios/Intents").INPersonHandleType;
type INPersonHandleType = import("ns:native/ios/Intents").INPersonHandleType;
declare namespace INPersonHandleType { type Unknown = import("ns:native/ios/Intents").INPersonHandleType.Unknown; type EmailAddress = import("ns:native/ios/Intents").INPersonHandleType.EmailAddress; type PhoneNumber = import("ns:native/ios/Intents").INPersonHandleType.PhoneNumber; }
declare var INPersonRelationshipAssistant: typeof import("ns:native/ios/Intents").INPersonRelationshipAssistant;
declare var INPersonRelationshipBrother: typeof import("ns:native/ios/Intents").INPersonRelationshipBrother;
declare var INPersonRelationshipChild: typeof import("ns:native/ios/Intents").INPersonRelationshipChild;
declare var INPersonRelationshipDaughter: typeof import("ns:native/ios/Intents").INPersonRelationshipDaughter;
declare var INPersonRelationshipFather: typeof import("ns:native/ios/Intents").INPersonRelationshipFather;
declare var INPersonRelationshipFriend: typeof import("ns:native/ios/Intents").INPersonRelationshipFriend;
declare var INPersonRelationshipManager: typeof import("ns:native/ios/Intents").INPersonRelationshipManager;
declare var INPersonRelationshipMother: typeof import("ns:native/ios/Intents").INPersonRelationshipMother;
declare var INPersonRelationshipParent: typeof import("ns:native/ios/Intents").INPersonRelationshipParent;
declare var INPersonRelationshipPartner: typeof import("ns:native/ios/Intents").INPersonRelationshipPartner;
declare var INPersonRelationshipSister: typeof import("ns:native/ios/Intents").INPersonRelationshipSister;
declare var INPersonRelationshipSon: typeof import("ns:native/ios/Intents").INPersonRelationshipSon;
declare var INPersonRelationshipSpouse: typeof import("ns:native/ios/Intents").INPersonRelationshipSpouse;
declare var INPersonResolutionResult: typeof import("ns:native/ios/Intents").INPersonResolutionResult;
type INPersonResolutionResult = import("ns:native/ios/Intents").INPersonResolutionResult;
declare namespace INPersonResolutionResult { type Initializers = import("ns:native/ios/Intents").INPersonResolutionResult.Initializers; }
declare var INPersonSuggestionType: typeof import("ns:native/ios/Intents").INPersonSuggestionType;
type INPersonSuggestionType = import("ns:native/ios/Intents").INPersonSuggestionType;
declare namespace INPersonSuggestionType { type None = import("ns:native/ios/Intents").INPersonSuggestionType.None; type SocialProfile = import("ns:native/ios/Intents").INPersonSuggestionType.SocialProfile; type InstantMessageAddress = import("ns:native/ios/Intents").INPersonSuggestionType.InstantMessageAddress; }
declare var INPhotoAttributeOptions: typeof import("ns:native/ios/Intents").INPhotoAttributeOptions;
type INPhotoAttributeOptions = import("ns:native/ios/Intents").INPhotoAttributeOptions;
declare namespace INPhotoAttributeOptions { type Photo = import("ns:native/ios/Intents").INPhotoAttributeOptions.Photo; type Video = import("ns:native/ios/Intents").INPhotoAttributeOptions.Video; type GIF = import("ns:native/ios/Intents").INPhotoAttributeOptions.GIF; type Flash = import("ns:native/ios/Intents").INPhotoAttributeOptions.Flash; type LandscapeOrientation = import("ns:native/ios/Intents").INPhotoAttributeOptions.LandscapeOrientation; type PortraitOrientation = import("ns:native/ios/Intents").INPhotoAttributeOptions.PortraitOrientation; type Favorite = import("ns:native/ios/Intents").INPhotoAttributeOptions.Favorite; type Selfie = import("ns:native/ios/Intents").INPhotoAttributeOptions.Selfie; type FrontFacingCamera = import("ns:native/ios/Intents").INPhotoAttributeOptions.FrontFacingCamera; type Screenshot = import("ns:native/ios/Intents").INPhotoAttributeOptions.Screenshot; type BurstPhoto = import("ns:native/ios/Intents").INPhotoAttributeOptions.BurstPhoto; type HDRPhoto = import("ns:native/ios/Intents").INPhotoAttributeOptions.HDRPhoto; type SquarePhoto = import("ns:native/ios/Intents").INPhotoAttributeOptions.SquarePhoto; type PanoramaPhoto = import("ns:native/ios/Intents").INPhotoAttributeOptions.PanoramaPhoto; type TimeLapseVideo = import("ns:native/ios/Intents").INPhotoAttributeOptions.TimeLapseVideo; type SlowMotionVideo = import("ns:native/ios/Intents").INPhotoAttributeOptions.SlowMotionVideo; type NoirFilter = import("ns:native/ios/Intents").INPhotoAttributeOptions.NoirFilter; type ChromeFilter = import("ns:native/ios/Intents").INPhotoAttributeOptions.ChromeFilter; type InstantFilter = import("ns:native/ios/Intents").INPhotoAttributeOptions.InstantFilter; type TonalFilter = import("ns:native/ios/Intents").INPhotoAttributeOptions.TonalFilter; type TransferFilter = import("ns:native/ios/Intents").INPhotoAttributeOptions.TransferFilter; type MonoFilter = import("ns:native/ios/Intents").INPhotoAttributeOptions.MonoFilter; type FadeFilter = import("ns:native/ios/Intents").INPhotoAttributeOptions.FadeFilter; type ProcessFilter = import("ns:native/ios/Intents").INPhotoAttributeOptions.ProcessFilter; type PortraitPhoto = import("ns:native/ios/Intents").INPhotoAttributeOptions.PortraitPhoto; type LivePhoto = import("ns:native/ios/Intents").INPhotoAttributeOptions.LivePhoto; type LoopPhoto = import("ns:native/ios/Intents").INPhotoAttributeOptions.LoopPhoto; type BouncePhoto = import("ns:native/ios/Intents").INPhotoAttributeOptions.BouncePhoto; type LongExposurePhoto = import("ns:native/ios/Intents").INPhotoAttributeOptions.LongExposurePhoto; }
declare var INPhotosDomainHandling: typeof import("ns:native/ios/Intents").INPhotosDomainHandling;
type INPhotosDomainHandling = import("ns:native/ios/Intents").INPhotosDomainHandling;
declare var INPlacemarkResolutionResult: typeof import("ns:native/ios/Intents").INPlacemarkResolutionResult;
type INPlacemarkResolutionResult = import("ns:native/ios/Intents").INPlacemarkResolutionResult;
declare namespace INPlacemarkResolutionResult { type Initializers = import("ns:native/ios/Intents").INPlacemarkResolutionResult.Initializers; }
declare var INPlayMediaIntent: typeof import("ns:native/ios/Intents").INPlayMediaIntent;
type INPlayMediaIntent = import("ns:native/ios/Intents").INPlayMediaIntent;
declare namespace INPlayMediaIntent { type Initializers = import("ns:native/ios/Intents").INPlayMediaIntent.Initializers; }
declare var INPlayMediaIntentHandling: typeof import("ns:native/ios/Intents").INPlayMediaIntentHandling;
type INPlayMediaIntentHandling = import("ns:native/ios/Intents").INPlayMediaIntentHandling;
declare var INPlayMediaIntentResponse: typeof import("ns:native/ios/Intents").INPlayMediaIntentResponse;
type INPlayMediaIntentResponse = import("ns:native/ios/Intents").INPlayMediaIntentResponse;
declare namespace INPlayMediaIntentResponse { type Initializers = import("ns:native/ios/Intents").INPlayMediaIntentResponse.Initializers; }
declare var INPlayMediaIntentResponseCode: typeof import("ns:native/ios/Intents").INPlayMediaIntentResponseCode;
type INPlayMediaIntentResponseCode = import("ns:native/ios/Intents").INPlayMediaIntentResponseCode;
declare namespace INPlayMediaIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INPlayMediaIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INPlayMediaIntentResponseCode.Ready; type ContinueInApp = import("ns:native/ios/Intents").INPlayMediaIntentResponseCode.ContinueInApp; type InProgress = import("ns:native/ios/Intents").INPlayMediaIntentResponseCode.InProgress; type Success = import("ns:native/ios/Intents").INPlayMediaIntentResponseCode.Success; type HandleInApp = import("ns:native/ios/Intents").INPlayMediaIntentResponseCode.HandleInApp; type Failure = import("ns:native/ios/Intents").INPlayMediaIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INPlayMediaIntentResponseCode.FailureRequiringAppLaunch; type FailureUnknownMediaType = import("ns:native/ios/Intents").INPlayMediaIntentResponseCode.FailureUnknownMediaType; type FailureNoUnplayedContent = import("ns:native/ios/Intents").INPlayMediaIntentResponseCode.FailureNoUnplayedContent; type FailureRestrictedContent = import("ns:native/ios/Intents").INPlayMediaIntentResponseCode.FailureRestrictedContent; type FailureMaxStreamLimitReached = import("ns:native/ios/Intents").INPlayMediaIntentResponseCode.FailureMaxStreamLimitReached; }
declare var INPlayMediaMediaItemResolutionResult: typeof import("ns:native/ios/Intents").INPlayMediaMediaItemResolutionResult;
type INPlayMediaMediaItemResolutionResult = import("ns:native/ios/Intents").INPlayMediaMediaItemResolutionResult;
declare namespace INPlayMediaMediaItemResolutionResult { type Initializers = import("ns:native/ios/Intents").INPlayMediaMediaItemResolutionResult.Initializers; }
declare var INPlayMediaMediaItemUnsupportedReason: typeof import("ns:native/ios/Intents").INPlayMediaMediaItemUnsupportedReason;
type INPlayMediaMediaItemUnsupportedReason = import("ns:native/ios/Intents").INPlayMediaMediaItemUnsupportedReason;
declare namespace INPlayMediaMediaItemUnsupportedReason { type LoginRequired = import("ns:native/ios/Intents").INPlayMediaMediaItemUnsupportedReason.LoginRequired; type SubscriptionRequired = import("ns:native/ios/Intents").INPlayMediaMediaItemUnsupportedReason.SubscriptionRequired; type UnsupportedMediaType = import("ns:native/ios/Intents").INPlayMediaMediaItemUnsupportedReason.UnsupportedMediaType; type ExplicitContentSettings = import("ns:native/ios/Intents").INPlayMediaMediaItemUnsupportedReason.ExplicitContentSettings; type CellularDataSettings = import("ns:native/ios/Intents").INPlayMediaMediaItemUnsupportedReason.CellularDataSettings; type RestrictedContent = import("ns:native/ios/Intents").INPlayMediaMediaItemUnsupportedReason.RestrictedContent; type ServiceUnavailable = import("ns:native/ios/Intents").INPlayMediaMediaItemUnsupportedReason.ServiceUnavailable; type RegionRestriction = import("ns:native/ios/Intents").INPlayMediaMediaItemUnsupportedReason.RegionRestriction; }
declare var INPlayMediaPlaybackSpeedResolutionResult: typeof import("ns:native/ios/Intents").INPlayMediaPlaybackSpeedResolutionResult;
type INPlayMediaPlaybackSpeedResolutionResult = import("ns:native/ios/Intents").INPlayMediaPlaybackSpeedResolutionResult;
declare namespace INPlayMediaPlaybackSpeedResolutionResult { type Initializers = import("ns:native/ios/Intents").INPlayMediaPlaybackSpeedResolutionResult.Initializers; }
declare var INPlayMediaPlaybackSpeedUnsupportedReason: typeof import("ns:native/ios/Intents").INPlayMediaPlaybackSpeedUnsupportedReason;
type INPlayMediaPlaybackSpeedUnsupportedReason = import("ns:native/ios/Intents").INPlayMediaPlaybackSpeedUnsupportedReason;
declare namespace INPlayMediaPlaybackSpeedUnsupportedReason { type BelowMinimum = import("ns:native/ios/Intents").INPlayMediaPlaybackSpeedUnsupportedReason.BelowMinimum; type AboveMaximum = import("ns:native/ios/Intents").INPlayMediaPlaybackSpeedUnsupportedReason.AboveMaximum; }
declare var INPlaybackQueueLocation: typeof import("ns:native/ios/Intents").INPlaybackQueueLocation;
type INPlaybackQueueLocation = import("ns:native/ios/Intents").INPlaybackQueueLocation;
declare namespace INPlaybackQueueLocation { type Unknown = import("ns:native/ios/Intents").INPlaybackQueueLocation.Unknown; type Now = import("ns:native/ios/Intents").INPlaybackQueueLocation.Now; type Next = import("ns:native/ios/Intents").INPlaybackQueueLocation.Next; type Later = import("ns:native/ios/Intents").INPlaybackQueueLocation.Later; }
declare var INPlaybackQueueLocationResolutionResult: typeof import("ns:native/ios/Intents").INPlaybackQueueLocationResolutionResult;
type INPlaybackQueueLocationResolutionResult = import("ns:native/ios/Intents").INPlaybackQueueLocationResolutionResult;
declare namespace INPlaybackQueueLocationResolutionResult { type Initializers = import("ns:native/ios/Intents").INPlaybackQueueLocationResolutionResult.Initializers; }
declare var INPlaybackRepeatMode: typeof import("ns:native/ios/Intents").INPlaybackRepeatMode;
type INPlaybackRepeatMode = import("ns:native/ios/Intents").INPlaybackRepeatMode;
declare namespace INPlaybackRepeatMode { type Unknown = import("ns:native/ios/Intents").INPlaybackRepeatMode.Unknown; type None = import("ns:native/ios/Intents").INPlaybackRepeatMode.None; type All = import("ns:native/ios/Intents").INPlaybackRepeatMode.All; type One = import("ns:native/ios/Intents").INPlaybackRepeatMode.One; }
declare var INPlaybackRepeatModeResolutionResult: typeof import("ns:native/ios/Intents").INPlaybackRepeatModeResolutionResult;
type INPlaybackRepeatModeResolutionResult = import("ns:native/ios/Intents").INPlaybackRepeatModeResolutionResult;
declare namespace INPlaybackRepeatModeResolutionResult { type Initializers = import("ns:native/ios/Intents").INPlaybackRepeatModeResolutionResult.Initializers; }
declare var INPreferences: typeof import("ns:native/ios/Intents").INPreferences;
type INPreferences = import("ns:native/ios/Intents").INPreferences;
declare namespace INPreferences { type Initializers = import("ns:native/ios/Intents").INPreferences.Initializers; }
declare var INPriceRange: typeof import("ns:native/ios/Intents").INPriceRange;
type INPriceRange = import("ns:native/ios/Intents").INPriceRange;
declare namespace INPriceRange { type Initializers = import("ns:native/ios/Intents").INPriceRange.Initializers; }
declare var INRadioDomainHandling: typeof import("ns:native/ios/Intents").INRadioDomainHandling;
type INRadioDomainHandling = import("ns:native/ios/Intents").INRadioDomainHandling;
declare var INRadioType: typeof import("ns:native/ios/Intents").INRadioType;
type INRadioType = import("ns:native/ios/Intents").INRadioType;
declare namespace INRadioType { type Unknown = import("ns:native/ios/Intents").INRadioType.Unknown; type AM = import("ns:native/ios/Intents").INRadioType.AM; type FM = import("ns:native/ios/Intents").INRadioType.FM; type HD = import("ns:native/ios/Intents").INRadioType.HD; type Satellite = import("ns:native/ios/Intents").INRadioType.Satellite; type DAB = import("ns:native/ios/Intents").INRadioType.DAB; }
declare var INRadioTypeResolutionResult: typeof import("ns:native/ios/Intents").INRadioTypeResolutionResult;
type INRadioTypeResolutionResult = import("ns:native/ios/Intents").INRadioTypeResolutionResult;
declare namespace INRadioTypeResolutionResult { type Initializers = import("ns:native/ios/Intents").INRadioTypeResolutionResult.Initializers; }
declare var INRecurrenceFrequency: typeof import("ns:native/ios/Intents").INRecurrenceFrequency;
type INRecurrenceFrequency = import("ns:native/ios/Intents").INRecurrenceFrequency;
declare namespace INRecurrenceFrequency { type Unknown = import("ns:native/ios/Intents").INRecurrenceFrequency.Unknown; type Minute = import("ns:native/ios/Intents").INRecurrenceFrequency.Minute; type Hourly = import("ns:native/ios/Intents").INRecurrenceFrequency.Hourly; type Daily = import("ns:native/ios/Intents").INRecurrenceFrequency.Daily; type Weekly = import("ns:native/ios/Intents").INRecurrenceFrequency.Weekly; type Monthly = import("ns:native/ios/Intents").INRecurrenceFrequency.Monthly; type Yearly = import("ns:native/ios/Intents").INRecurrenceFrequency.Yearly; }
declare var INRecurrenceRule: typeof import("ns:native/ios/Intents").INRecurrenceRule;
type INRecurrenceRule = import("ns:native/ios/Intents").INRecurrenceRule;
declare namespace INRecurrenceRule { type Initializers = import("ns:native/ios/Intents").INRecurrenceRule.Initializers; }
declare var INRelativeReference: typeof import("ns:native/ios/Intents").INRelativeReference;
type INRelativeReference = import("ns:native/ios/Intents").INRelativeReference;
declare namespace INRelativeReference { type Unknown = import("ns:native/ios/Intents").INRelativeReference.Unknown; type Next = import("ns:native/ios/Intents").INRelativeReference.Next; type Previous = import("ns:native/ios/Intents").INRelativeReference.Previous; }
declare var INRelativeReferenceResolutionResult: typeof import("ns:native/ios/Intents").INRelativeReferenceResolutionResult;
type INRelativeReferenceResolutionResult = import("ns:native/ios/Intents").INRelativeReferenceResolutionResult;
declare namespace INRelativeReferenceResolutionResult { type Initializers = import("ns:native/ios/Intents").INRelativeReferenceResolutionResult.Initializers; }
declare var INRelativeSetting: typeof import("ns:native/ios/Intents").INRelativeSetting;
type INRelativeSetting = import("ns:native/ios/Intents").INRelativeSetting;
declare namespace INRelativeSetting { type Unknown = import("ns:native/ios/Intents").INRelativeSetting.Unknown; type Lowest = import("ns:native/ios/Intents").INRelativeSetting.Lowest; type Lower = import("ns:native/ios/Intents").INRelativeSetting.Lower; type Higher = import("ns:native/ios/Intents").INRelativeSetting.Higher; type Highest = import("ns:native/ios/Intents").INRelativeSetting.Highest; }
declare var INRelativeSettingResolutionResult: typeof import("ns:native/ios/Intents").INRelativeSettingResolutionResult;
type INRelativeSettingResolutionResult = import("ns:native/ios/Intents").INRelativeSettingResolutionResult;
declare namespace INRelativeSettingResolutionResult { type Initializers = import("ns:native/ios/Intents").INRelativeSettingResolutionResult.Initializers; }
declare var INRelevanceProvider: typeof import("ns:native/ios/Intents").INRelevanceProvider;
type INRelevanceProvider = import("ns:native/ios/Intents").INRelevanceProvider;
declare namespace INRelevanceProvider { type Initializers = import("ns:native/ios/Intents").INRelevanceProvider.Initializers; }
declare var INRelevantShortcut: typeof import("ns:native/ios/Intents").INRelevantShortcut;
type INRelevantShortcut = import("ns:native/ios/Intents").INRelevantShortcut;
declare namespace INRelevantShortcut { type Initializers = import("ns:native/ios/Intents").INRelevantShortcut.Initializers; }
declare var INRelevantShortcutRole: typeof import("ns:native/ios/Intents").INRelevantShortcutRole;
type INRelevantShortcutRole = import("ns:native/ios/Intents").INRelevantShortcutRole;
declare namespace INRelevantShortcutRole { type Action = import("ns:native/ios/Intents").INRelevantShortcutRole.Action; type Information = import("ns:native/ios/Intents").INRelevantShortcutRole.Information; }
declare var INRelevantShortcutStore: typeof import("ns:native/ios/Intents").INRelevantShortcutStore;
type INRelevantShortcutStore = import("ns:native/ios/Intents").INRelevantShortcutStore;
declare namespace INRelevantShortcutStore { type Initializers = import("ns:native/ios/Intents").INRelevantShortcutStore.Initializers; }
declare var INRentalCar: typeof import("ns:native/ios/Intents").INRentalCar;
type INRentalCar = import("ns:native/ios/Intents").INRentalCar;
declare namespace INRentalCar { type Initializers = import("ns:native/ios/Intents").INRentalCar.Initializers; }
declare var INRentalCarReservation: typeof import("ns:native/ios/Intents").INRentalCarReservation;
type INRentalCarReservation = import("ns:native/ios/Intents").INRentalCarReservation;
declare namespace INRentalCarReservation { type Initializers = import("ns:native/ios/Intents").INRentalCarReservation.Initializers; }
declare var INRequestPaymentCurrencyAmountResolutionResult: typeof import("ns:native/ios/Intents").INRequestPaymentCurrencyAmountResolutionResult;
type INRequestPaymentCurrencyAmountResolutionResult = import("ns:native/ios/Intents").INRequestPaymentCurrencyAmountResolutionResult;
declare namespace INRequestPaymentCurrencyAmountResolutionResult { type Initializers = import("ns:native/ios/Intents").INRequestPaymentCurrencyAmountResolutionResult.Initializers; }
declare var INRequestPaymentCurrencyAmountUnsupportedReason: typeof import("ns:native/ios/Intents").INRequestPaymentCurrencyAmountUnsupportedReason;
type INRequestPaymentCurrencyAmountUnsupportedReason = import("ns:native/ios/Intents").INRequestPaymentCurrencyAmountUnsupportedReason;
declare namespace INRequestPaymentCurrencyAmountUnsupportedReason { type PaymentsAmountBelowMinimum = import("ns:native/ios/Intents").INRequestPaymentCurrencyAmountUnsupportedReason.PaymentsAmountBelowMinimum; type PaymentsAmountAboveMaximum = import("ns:native/ios/Intents").INRequestPaymentCurrencyAmountUnsupportedReason.PaymentsAmountAboveMaximum; type PaymentsCurrencyUnsupported = import("ns:native/ios/Intents").INRequestPaymentCurrencyAmountUnsupportedReason.PaymentsCurrencyUnsupported; }
declare var INRequestPaymentIntent: typeof import("ns:native/ios/Intents").INRequestPaymentIntent;
type INRequestPaymentIntent = import("ns:native/ios/Intents").INRequestPaymentIntent;
declare namespace INRequestPaymentIntent { type Initializers = import("ns:native/ios/Intents").INRequestPaymentIntent.Initializers; }
declare var INRequestPaymentIntentHandling: typeof import("ns:native/ios/Intents").INRequestPaymentIntentHandling;
type INRequestPaymentIntentHandling = import("ns:native/ios/Intents").INRequestPaymentIntentHandling;
declare var INRequestPaymentIntentIdentifier: typeof import("ns:native/ios/Intents").INRequestPaymentIntentIdentifier;
declare var INRequestPaymentIntentResponse: typeof import("ns:native/ios/Intents").INRequestPaymentIntentResponse;
type INRequestPaymentIntentResponse = import("ns:native/ios/Intents").INRequestPaymentIntentResponse;
declare namespace INRequestPaymentIntentResponse { type Initializers = import("ns:native/ios/Intents").INRequestPaymentIntentResponse.Initializers; }
declare var INRequestPaymentIntentResponseCode: typeof import("ns:native/ios/Intents").INRequestPaymentIntentResponseCode;
type INRequestPaymentIntentResponseCode = import("ns:native/ios/Intents").INRequestPaymentIntentResponseCode;
declare namespace INRequestPaymentIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INRequestPaymentIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INRequestPaymentIntentResponseCode.Ready; type InProgress = import("ns:native/ios/Intents").INRequestPaymentIntentResponseCode.InProgress; type Success = import("ns:native/ios/Intents").INRequestPaymentIntentResponseCode.Success; type Failure = import("ns:native/ios/Intents").INRequestPaymentIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INRequestPaymentIntentResponseCode.FailureRequiringAppLaunch; type FailureCredentialsUnverified = import("ns:native/ios/Intents").INRequestPaymentIntentResponseCode.FailureCredentialsUnverified; type FailurePaymentsAmountBelowMinimum = import("ns:native/ios/Intents").INRequestPaymentIntentResponseCode.FailurePaymentsAmountBelowMinimum; type FailurePaymentsAmountAboveMaximum = import("ns:native/ios/Intents").INRequestPaymentIntentResponseCode.FailurePaymentsAmountAboveMaximum; type FailurePaymentsCurrencyUnsupported = import("ns:native/ios/Intents").INRequestPaymentIntentResponseCode.FailurePaymentsCurrencyUnsupported; type FailureNoBankAccount = import("ns:native/ios/Intents").INRequestPaymentIntentResponseCode.FailureNoBankAccount; type FailureNotEligible = import("ns:native/ios/Intents").INRequestPaymentIntentResponseCode.FailureNotEligible; type FailureTermsAndConditionsAcceptanceRequired = import("ns:native/ios/Intents").INRequestPaymentIntentResponseCode.FailureTermsAndConditionsAcceptanceRequired; }
declare var INRequestPaymentPayerResolutionResult: typeof import("ns:native/ios/Intents").INRequestPaymentPayerResolutionResult;
type INRequestPaymentPayerResolutionResult = import("ns:native/ios/Intents").INRequestPaymentPayerResolutionResult;
declare namespace INRequestPaymentPayerResolutionResult { type Initializers = import("ns:native/ios/Intents").INRequestPaymentPayerResolutionResult.Initializers; }
declare var INRequestPaymentPayerUnsupportedReason: typeof import("ns:native/ios/Intents").INRequestPaymentPayerUnsupportedReason;
type INRequestPaymentPayerUnsupportedReason = import("ns:native/ios/Intents").INRequestPaymentPayerUnsupportedReason;
declare namespace INRequestPaymentPayerUnsupportedReason { type CredentialsUnverified = import("ns:native/ios/Intents").INRequestPaymentPayerUnsupportedReason.CredentialsUnverified; type NoAccount = import("ns:native/ios/Intents").INRequestPaymentPayerUnsupportedReason.NoAccount; type NoValidHandle = import("ns:native/ios/Intents").INRequestPaymentPayerUnsupportedReason.NoValidHandle; }
declare var INRequestRideIntent: typeof import("ns:native/ios/Intents").INRequestRideIntent;
type INRequestRideIntent = import("ns:native/ios/Intents").INRequestRideIntent;
declare namespace INRequestRideIntent { type Initializers = import("ns:native/ios/Intents").INRequestRideIntent.Initializers; }
declare var INRequestRideIntentHandling: typeof import("ns:native/ios/Intents").INRequestRideIntentHandling;
type INRequestRideIntentHandling = import("ns:native/ios/Intents").INRequestRideIntentHandling;
declare var INRequestRideIntentIdentifier: typeof import("ns:native/ios/Intents").INRequestRideIntentIdentifier;
declare var INRequestRideIntentResponse: typeof import("ns:native/ios/Intents").INRequestRideIntentResponse;
type INRequestRideIntentResponse = import("ns:native/ios/Intents").INRequestRideIntentResponse;
declare namespace INRequestRideIntentResponse { type Initializers = import("ns:native/ios/Intents").INRequestRideIntentResponse.Initializers; }
declare var INRequestRideIntentResponseCode: typeof import("ns:native/ios/Intents").INRequestRideIntentResponseCode;
type INRequestRideIntentResponseCode = import("ns:native/ios/Intents").INRequestRideIntentResponseCode;
declare namespace INRequestRideIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INRequestRideIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INRequestRideIntentResponseCode.Ready; type InProgress = import("ns:native/ios/Intents").INRequestRideIntentResponseCode.InProgress; type Success = import("ns:native/ios/Intents").INRequestRideIntentResponseCode.Success; type Failure = import("ns:native/ios/Intents").INRequestRideIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INRequestRideIntentResponseCode.FailureRequiringAppLaunch; type FailureRequiringAppLaunchMustVerifyCredentials = import("ns:native/ios/Intents").INRequestRideIntentResponseCode.FailureRequiringAppLaunchMustVerifyCredentials; type FailureRequiringAppLaunchNoServiceInArea = import("ns:native/ios/Intents").INRequestRideIntentResponseCode.FailureRequiringAppLaunchNoServiceInArea; type FailureRequiringAppLaunchServiceTemporarilyUnavailable = import("ns:native/ios/Intents").INRequestRideIntentResponseCode.FailureRequiringAppLaunchServiceTemporarilyUnavailable; type FailureRequiringAppLaunchPreviousRideNeedsCompletion = import("ns:native/ios/Intents").INRequestRideIntentResponseCode.FailureRequiringAppLaunchPreviousRideNeedsCompletion; type FailureRequiringAppLaunchRideScheduledTooFar = import("ns:native/ios/Intents").INRequestRideIntentResponseCode.FailureRequiringAppLaunchRideScheduledTooFar; }
declare var INReservation: typeof import("ns:native/ios/Intents").INReservation;
type INReservation = import("ns:native/ios/Intents").INReservation;
declare namespace INReservation { type Initializers = import("ns:native/ios/Intents").INReservation.Initializers; }
declare var INReservationAction: typeof import("ns:native/ios/Intents").INReservationAction;
type INReservationAction = import("ns:native/ios/Intents").INReservationAction;
declare namespace INReservationAction { type Initializers = import("ns:native/ios/Intents").INReservationAction.Initializers; }
declare var INReservationActionType: typeof import("ns:native/ios/Intents").INReservationActionType;
type INReservationActionType = import("ns:native/ios/Intents").INReservationActionType;
declare namespace INReservationActionType { type Unknown = import("ns:native/ios/Intents").INReservationActionType.Unknown; type CheckIn = import("ns:native/ios/Intents").INReservationActionType.CheckIn; }
declare var INReservationStatus: typeof import("ns:native/ios/Intents").INReservationStatus;
type INReservationStatus = import("ns:native/ios/Intents").INReservationStatus;
declare namespace INReservationStatus { type Unknown = import("ns:native/ios/Intents").INReservationStatus.Unknown; type Canceled = import("ns:native/ios/Intents").INReservationStatus.Canceled; type Pending = import("ns:native/ios/Intents").INReservationStatus.Pending; type Hold = import("ns:native/ios/Intents").INReservationStatus.Hold; type Confirmed = import("ns:native/ios/Intents").INReservationStatus.Confirmed; }
declare var INRestaurant: typeof import("ns:native/ios/Intents").INRestaurant;
type INRestaurant = import("ns:native/ios/Intents").INRestaurant;
declare namespace INRestaurant { type Initializers = import("ns:native/ios/Intents").INRestaurant.Initializers; }
declare var INRestaurantGuest: typeof import("ns:native/ios/Intents").INRestaurantGuest;
type INRestaurantGuest = import("ns:native/ios/Intents").INRestaurantGuest;
declare namespace INRestaurantGuest { type Initializers = import("ns:native/ios/Intents").INRestaurantGuest.Initializers; }
declare var INRestaurantGuestDisplayPreferences: typeof import("ns:native/ios/Intents").INRestaurantGuestDisplayPreferences;
type INRestaurantGuestDisplayPreferences = import("ns:native/ios/Intents").INRestaurantGuestDisplayPreferences;
declare namespace INRestaurantGuestDisplayPreferences { type Initializers = import("ns:native/ios/Intents").INRestaurantGuestDisplayPreferences.Initializers; }
declare var INRestaurantGuestResolutionResult: typeof import("ns:native/ios/Intents").INRestaurantGuestResolutionResult;
type INRestaurantGuestResolutionResult = import("ns:native/ios/Intents").INRestaurantGuestResolutionResult;
declare namespace INRestaurantGuestResolutionResult { type Initializers = import("ns:native/ios/Intents").INRestaurantGuestResolutionResult.Initializers; }
declare var INRestaurantOffer: typeof import("ns:native/ios/Intents").INRestaurantOffer;
type INRestaurantOffer = import("ns:native/ios/Intents").INRestaurantOffer;
declare namespace INRestaurantOffer { type Initializers = import("ns:native/ios/Intents").INRestaurantOffer.Initializers; }
declare var INRestaurantReservation: typeof import("ns:native/ios/Intents").INRestaurantReservation;
type INRestaurantReservation = import("ns:native/ios/Intents").INRestaurantReservation;
declare namespace INRestaurantReservation { type Initializers = import("ns:native/ios/Intents").INRestaurantReservation.Initializers; }
declare var INRestaurantReservationBooking: typeof import("ns:native/ios/Intents").INRestaurantReservationBooking;
type INRestaurantReservationBooking = import("ns:native/ios/Intents").INRestaurantReservationBooking;
declare namespace INRestaurantReservationBooking { type Initializers = import("ns:native/ios/Intents").INRestaurantReservationBooking.Initializers; }
declare var INRestaurantReservationUserBooking: typeof import("ns:native/ios/Intents").INRestaurantReservationUserBooking;
type INRestaurantReservationUserBooking = import("ns:native/ios/Intents").INRestaurantReservationUserBooking;
declare namespace INRestaurantReservationUserBooking { type Initializers = import("ns:native/ios/Intents").INRestaurantReservationUserBooking.Initializers; }
declare var INRestaurantReservationUserBookingStatus: typeof import("ns:native/ios/Intents").INRestaurantReservationUserBookingStatus;
type INRestaurantReservationUserBookingStatus = import("ns:native/ios/Intents").INRestaurantReservationUserBookingStatus;
declare namespace INRestaurantReservationUserBookingStatus { type Pending = import("ns:native/ios/Intents").INRestaurantReservationUserBookingStatus.Pending; type Confirmed = import("ns:native/ios/Intents").INRestaurantReservationUserBookingStatus.Confirmed; type Denied = import("ns:native/ios/Intents").INRestaurantReservationUserBookingStatus.Denied; }
declare var INRestaurantResolutionResult: typeof import("ns:native/ios/Intents").INRestaurantResolutionResult;
type INRestaurantResolutionResult = import("ns:native/ios/Intents").INRestaurantResolutionResult;
declare namespace INRestaurantResolutionResult { type Initializers = import("ns:native/ios/Intents").INRestaurantResolutionResult.Initializers; }
declare var INResumeWorkoutIntent: typeof import("ns:native/ios/Intents").INResumeWorkoutIntent;
type INResumeWorkoutIntent = import("ns:native/ios/Intents").INResumeWorkoutIntent;
declare namespace INResumeWorkoutIntent { type Initializers = import("ns:native/ios/Intents").INResumeWorkoutIntent.Initializers; }
declare var INResumeWorkoutIntentHandling: typeof import("ns:native/ios/Intents").INResumeWorkoutIntentHandling;
type INResumeWorkoutIntentHandling = import("ns:native/ios/Intents").INResumeWorkoutIntentHandling;
declare var INResumeWorkoutIntentIdentifier: typeof import("ns:native/ios/Intents").INResumeWorkoutIntentIdentifier;
declare var INResumeWorkoutIntentResponse: typeof import("ns:native/ios/Intents").INResumeWorkoutIntentResponse;
type INResumeWorkoutIntentResponse = import("ns:native/ios/Intents").INResumeWorkoutIntentResponse;
declare namespace INResumeWorkoutIntentResponse { type Initializers = import("ns:native/ios/Intents").INResumeWorkoutIntentResponse.Initializers; }
declare var INResumeWorkoutIntentResponseCode: typeof import("ns:native/ios/Intents").INResumeWorkoutIntentResponseCode;
type INResumeWorkoutIntentResponseCode = import("ns:native/ios/Intents").INResumeWorkoutIntentResponseCode;
declare namespace INResumeWorkoutIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INResumeWorkoutIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INResumeWorkoutIntentResponseCode.Ready; type ContinueInApp = import("ns:native/ios/Intents").INResumeWorkoutIntentResponseCode.ContinueInApp; type Failure = import("ns:native/ios/Intents").INResumeWorkoutIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INResumeWorkoutIntentResponseCode.FailureRequiringAppLaunch; type FailureNoMatchingWorkout = import("ns:native/ios/Intents").INResumeWorkoutIntentResponseCode.FailureNoMatchingWorkout; type HandleInApp = import("ns:native/ios/Intents").INResumeWorkoutIntentResponseCode.HandleInApp; type Success = import("ns:native/ios/Intents").INResumeWorkoutIntentResponseCode.Success; }
declare var INRideCompletionStatus: typeof import("ns:native/ios/Intents").INRideCompletionStatus;
type INRideCompletionStatus = import("ns:native/ios/Intents").INRideCompletionStatus;
declare namespace INRideCompletionStatus { type Initializers = import("ns:native/ios/Intents").INRideCompletionStatus.Initializers; }
declare var INRideDriver: typeof import("ns:native/ios/Intents").INRideDriver;
type INRideDriver = import("ns:native/ios/Intents").INRideDriver;
declare namespace INRideDriver { type Initializers = import("ns:native/ios/Intents").INRideDriver.Initializers; }
declare var INRideFareLineItem: typeof import("ns:native/ios/Intents").INRideFareLineItem;
type INRideFareLineItem = import("ns:native/ios/Intents").INRideFareLineItem;
declare namespace INRideFareLineItem { type Initializers = import("ns:native/ios/Intents").INRideFareLineItem.Initializers; }
declare var INRideFeedbackTypeOptions: typeof import("ns:native/ios/Intents").INRideFeedbackTypeOptions;
type INRideFeedbackTypeOptions = import("ns:native/ios/Intents").INRideFeedbackTypeOptions;
declare namespace INRideFeedbackTypeOptions { type Rate = import("ns:native/ios/Intents").INRideFeedbackTypeOptions.Rate; type Tip = import("ns:native/ios/Intents").INRideFeedbackTypeOptions.Tip; }
declare var INRideOption: typeof import("ns:native/ios/Intents").INRideOption;
type INRideOption = import("ns:native/ios/Intents").INRideOption;
declare namespace INRideOption { type Initializers = import("ns:native/ios/Intents").INRideOption.Initializers; }
declare var INRidePartySizeOption: typeof import("ns:native/ios/Intents").INRidePartySizeOption;
type INRidePartySizeOption = import("ns:native/ios/Intents").INRidePartySizeOption;
declare namespace INRidePartySizeOption { type Initializers = import("ns:native/ios/Intents").INRidePartySizeOption.Initializers; }
declare var INRidePhase: typeof import("ns:native/ios/Intents").INRidePhase;
type INRidePhase = import("ns:native/ios/Intents").INRidePhase;
declare namespace INRidePhase { type Unknown = import("ns:native/ios/Intents").INRidePhase.Unknown; type Received = import("ns:native/ios/Intents").INRidePhase.Received; type Confirmed = import("ns:native/ios/Intents").INRidePhase.Confirmed; type Ongoing = import("ns:native/ios/Intents").INRidePhase.Ongoing; type Completed = import("ns:native/ios/Intents").INRidePhase.Completed; type ApproachingPickup = import("ns:native/ios/Intents").INRidePhase.ApproachingPickup; type Pickup = import("ns:native/ios/Intents").INRidePhase.Pickup; }
declare var INRideStatus: typeof import("ns:native/ios/Intents").INRideStatus;
type INRideStatus = import("ns:native/ios/Intents").INRideStatus;
declare namespace INRideStatus { type Initializers = import("ns:native/ios/Intents").INRideStatus.Initializers; }
declare var INRideVehicle: typeof import("ns:native/ios/Intents").INRideVehicle;
type INRideVehicle = import("ns:native/ios/Intents").INRideVehicle;
declare namespace INRideVehicle { type Initializers = import("ns:native/ios/Intents").INRideVehicle.Initializers; }
declare var INRidesharingDomainHandling: typeof import("ns:native/ios/Intents").INRidesharingDomainHandling;
type INRidesharingDomainHandling = import("ns:native/ios/Intents").INRidesharingDomainHandling;
declare var INSaveProfileInCarIntent: typeof import("ns:native/ios/Intents").INSaveProfileInCarIntent;
type INSaveProfileInCarIntent = import("ns:native/ios/Intents").INSaveProfileInCarIntent;
declare namespace INSaveProfileInCarIntent { type Initializers = import("ns:native/ios/Intents").INSaveProfileInCarIntent.Initializers; }
declare var INSaveProfileInCarIntentHandling: typeof import("ns:native/ios/Intents").INSaveProfileInCarIntentHandling;
type INSaveProfileInCarIntentHandling = import("ns:native/ios/Intents").INSaveProfileInCarIntentHandling;
declare var INSaveProfileInCarIntentIdentifier: typeof import("ns:native/ios/Intents").INSaveProfileInCarIntentIdentifier;
declare var INSaveProfileInCarIntentResponse: typeof import("ns:native/ios/Intents").INSaveProfileInCarIntentResponse;
type INSaveProfileInCarIntentResponse = import("ns:native/ios/Intents").INSaveProfileInCarIntentResponse;
declare namespace INSaveProfileInCarIntentResponse { type Initializers = import("ns:native/ios/Intents").INSaveProfileInCarIntentResponse.Initializers; }
declare var INSaveProfileInCarIntentResponseCode: typeof import("ns:native/ios/Intents").INSaveProfileInCarIntentResponseCode;
type INSaveProfileInCarIntentResponseCode = import("ns:native/ios/Intents").INSaveProfileInCarIntentResponseCode;
declare namespace INSaveProfileInCarIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INSaveProfileInCarIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INSaveProfileInCarIntentResponseCode.Ready; type InProgress = import("ns:native/ios/Intents").INSaveProfileInCarIntentResponseCode.InProgress; type Success = import("ns:native/ios/Intents").INSaveProfileInCarIntentResponseCode.Success; type Failure = import("ns:native/ios/Intents").INSaveProfileInCarIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INSaveProfileInCarIntentResponseCode.FailureRequiringAppLaunch; }
declare var INSearchCallHistoryIntent: typeof import("ns:native/ios/Intents").INSearchCallHistoryIntent;
type INSearchCallHistoryIntent = import("ns:native/ios/Intents").INSearchCallHistoryIntent;
declare namespace INSearchCallHistoryIntent { type Initializers = import("ns:native/ios/Intents").INSearchCallHistoryIntent.Initializers; }
declare var INSearchCallHistoryIntentHandling: typeof import("ns:native/ios/Intents").INSearchCallHistoryIntentHandling;
type INSearchCallHistoryIntentHandling = import("ns:native/ios/Intents").INSearchCallHistoryIntentHandling;
declare var INSearchCallHistoryIntentIdentifier: typeof import("ns:native/ios/Intents").INSearchCallHistoryIntentIdentifier;
declare var INSearchCallHistoryIntentResponse: typeof import("ns:native/ios/Intents").INSearchCallHistoryIntentResponse;
type INSearchCallHistoryIntentResponse = import("ns:native/ios/Intents").INSearchCallHistoryIntentResponse;
declare namespace INSearchCallHistoryIntentResponse { type Initializers = import("ns:native/ios/Intents").INSearchCallHistoryIntentResponse.Initializers; }
declare var INSearchCallHistoryIntentResponseCode: typeof import("ns:native/ios/Intents").INSearchCallHistoryIntentResponseCode;
type INSearchCallHistoryIntentResponseCode = import("ns:native/ios/Intents").INSearchCallHistoryIntentResponseCode;
declare namespace INSearchCallHistoryIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INSearchCallHistoryIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INSearchCallHistoryIntentResponseCode.Ready; type ContinueInApp = import("ns:native/ios/Intents").INSearchCallHistoryIntentResponseCode.ContinueInApp; type Failure = import("ns:native/ios/Intents").INSearchCallHistoryIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INSearchCallHistoryIntentResponseCode.FailureRequiringAppLaunch; type FailureAppConfigurationRequired = import("ns:native/ios/Intents").INSearchCallHistoryIntentResponseCode.FailureAppConfigurationRequired; type InProgress = import("ns:native/ios/Intents").INSearchCallHistoryIntentResponseCode.InProgress; type Success = import("ns:native/ios/Intents").INSearchCallHistoryIntentResponseCode.Success; }
declare var INSearchForAccountsIntent: typeof import("ns:native/ios/Intents").INSearchForAccountsIntent;
type INSearchForAccountsIntent = import("ns:native/ios/Intents").INSearchForAccountsIntent;
declare namespace INSearchForAccountsIntent { type Initializers = import("ns:native/ios/Intents").INSearchForAccountsIntent.Initializers; }
declare var INSearchForAccountsIntentHandling: typeof import("ns:native/ios/Intents").INSearchForAccountsIntentHandling;
type INSearchForAccountsIntentHandling = import("ns:native/ios/Intents").INSearchForAccountsIntentHandling;
declare var INSearchForAccountsIntentResponse: typeof import("ns:native/ios/Intents").INSearchForAccountsIntentResponse;
type INSearchForAccountsIntentResponse = import("ns:native/ios/Intents").INSearchForAccountsIntentResponse;
declare namespace INSearchForAccountsIntentResponse { type Initializers = import("ns:native/ios/Intents").INSearchForAccountsIntentResponse.Initializers; }
declare var INSearchForAccountsIntentResponseCode: typeof import("ns:native/ios/Intents").INSearchForAccountsIntentResponseCode;
type INSearchForAccountsIntentResponseCode = import("ns:native/ios/Intents").INSearchForAccountsIntentResponseCode;
declare namespace INSearchForAccountsIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INSearchForAccountsIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INSearchForAccountsIntentResponseCode.Ready; type InProgress = import("ns:native/ios/Intents").INSearchForAccountsIntentResponseCode.InProgress; type Success = import("ns:native/ios/Intents").INSearchForAccountsIntentResponseCode.Success; type Failure = import("ns:native/ios/Intents").INSearchForAccountsIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INSearchForAccountsIntentResponseCode.FailureRequiringAppLaunch; type FailureCredentialsUnverified = import("ns:native/ios/Intents").INSearchForAccountsIntentResponseCode.FailureCredentialsUnverified; type FailureAccountNotFound = import("ns:native/ios/Intents").INSearchForAccountsIntentResponseCode.FailureAccountNotFound; type FailureTermsAndConditionsAcceptanceRequired = import("ns:native/ios/Intents").INSearchForAccountsIntentResponseCode.FailureTermsAndConditionsAcceptanceRequired; type FailureNotEligible = import("ns:native/ios/Intents").INSearchForAccountsIntentResponseCode.FailureNotEligible; }
declare var INSearchForBillsIntent: typeof import("ns:native/ios/Intents").INSearchForBillsIntent;
type INSearchForBillsIntent = import("ns:native/ios/Intents").INSearchForBillsIntent;
declare namespace INSearchForBillsIntent { type Initializers = import("ns:native/ios/Intents").INSearchForBillsIntent.Initializers; }
declare var INSearchForBillsIntentHandling: typeof import("ns:native/ios/Intents").INSearchForBillsIntentHandling;
type INSearchForBillsIntentHandling = import("ns:native/ios/Intents").INSearchForBillsIntentHandling;
declare var INSearchForBillsIntentResponse: typeof import("ns:native/ios/Intents").INSearchForBillsIntentResponse;
type INSearchForBillsIntentResponse = import("ns:native/ios/Intents").INSearchForBillsIntentResponse;
declare namespace INSearchForBillsIntentResponse { type Initializers = import("ns:native/ios/Intents").INSearchForBillsIntentResponse.Initializers; }
declare var INSearchForBillsIntentResponseCode: typeof import("ns:native/ios/Intents").INSearchForBillsIntentResponseCode;
type INSearchForBillsIntentResponseCode = import("ns:native/ios/Intents").INSearchForBillsIntentResponseCode;
declare namespace INSearchForBillsIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INSearchForBillsIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INSearchForBillsIntentResponseCode.Ready; type InProgress = import("ns:native/ios/Intents").INSearchForBillsIntentResponseCode.InProgress; type Success = import("ns:native/ios/Intents").INSearchForBillsIntentResponseCode.Success; type Failure = import("ns:native/ios/Intents").INSearchForBillsIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INSearchForBillsIntentResponseCode.FailureRequiringAppLaunch; type FailureCredentialsUnverified = import("ns:native/ios/Intents").INSearchForBillsIntentResponseCode.FailureCredentialsUnverified; type FailureBillNotFound = import("ns:native/ios/Intents").INSearchForBillsIntentResponseCode.FailureBillNotFound; }
declare var INSearchForMediaIntent: typeof import("ns:native/ios/Intents").INSearchForMediaIntent;
type INSearchForMediaIntent = import("ns:native/ios/Intents").INSearchForMediaIntent;
declare namespace INSearchForMediaIntent { type Initializers = import("ns:native/ios/Intents").INSearchForMediaIntent.Initializers; }
declare var INSearchForMediaIntentHandling: typeof import("ns:native/ios/Intents").INSearchForMediaIntentHandling;
type INSearchForMediaIntentHandling = import("ns:native/ios/Intents").INSearchForMediaIntentHandling;
declare var INSearchForMediaIntentResponse: typeof import("ns:native/ios/Intents").INSearchForMediaIntentResponse;
type INSearchForMediaIntentResponse = import("ns:native/ios/Intents").INSearchForMediaIntentResponse;
declare namespace INSearchForMediaIntentResponse { type Initializers = import("ns:native/ios/Intents").INSearchForMediaIntentResponse.Initializers; }
declare var INSearchForMediaIntentResponseCode: typeof import("ns:native/ios/Intents").INSearchForMediaIntentResponseCode;
type INSearchForMediaIntentResponseCode = import("ns:native/ios/Intents").INSearchForMediaIntentResponseCode;
declare namespace INSearchForMediaIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INSearchForMediaIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INSearchForMediaIntentResponseCode.Ready; type ContinueInApp = import("ns:native/ios/Intents").INSearchForMediaIntentResponseCode.ContinueInApp; type InProgress = import("ns:native/ios/Intents").INSearchForMediaIntentResponseCode.InProgress; type Success = import("ns:native/ios/Intents").INSearchForMediaIntentResponseCode.Success; type Failure = import("ns:native/ios/Intents").INSearchForMediaIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INSearchForMediaIntentResponseCode.FailureRequiringAppLaunch; }
declare var INSearchForMediaMediaItemResolutionResult: typeof import("ns:native/ios/Intents").INSearchForMediaMediaItemResolutionResult;
type INSearchForMediaMediaItemResolutionResult = import("ns:native/ios/Intents").INSearchForMediaMediaItemResolutionResult;
declare namespace INSearchForMediaMediaItemResolutionResult { type Initializers = import("ns:native/ios/Intents").INSearchForMediaMediaItemResolutionResult.Initializers; }
declare var INSearchForMediaMediaItemUnsupportedReason: typeof import("ns:native/ios/Intents").INSearchForMediaMediaItemUnsupportedReason;
type INSearchForMediaMediaItemUnsupportedReason = import("ns:native/ios/Intents").INSearchForMediaMediaItemUnsupportedReason;
declare namespace INSearchForMediaMediaItemUnsupportedReason { type LoginRequired = import("ns:native/ios/Intents").INSearchForMediaMediaItemUnsupportedReason.LoginRequired; type SubscriptionRequired = import("ns:native/ios/Intents").INSearchForMediaMediaItemUnsupportedReason.SubscriptionRequired; type UnsupportedMediaType = import("ns:native/ios/Intents").INSearchForMediaMediaItemUnsupportedReason.UnsupportedMediaType; type ExplicitContentSettings = import("ns:native/ios/Intents").INSearchForMediaMediaItemUnsupportedReason.ExplicitContentSettings; type CellularDataSettings = import("ns:native/ios/Intents").INSearchForMediaMediaItemUnsupportedReason.CellularDataSettings; type RestrictedContent = import("ns:native/ios/Intents").INSearchForMediaMediaItemUnsupportedReason.RestrictedContent; type ServiceUnavailable = import("ns:native/ios/Intents").INSearchForMediaMediaItemUnsupportedReason.ServiceUnavailable; type RegionRestriction = import("ns:native/ios/Intents").INSearchForMediaMediaItemUnsupportedReason.RegionRestriction; }
declare var INSearchForMessagesIntent: typeof import("ns:native/ios/Intents").INSearchForMessagesIntent;
type INSearchForMessagesIntent = import("ns:native/ios/Intents").INSearchForMessagesIntent;
declare namespace INSearchForMessagesIntent { type Initializers = import("ns:native/ios/Intents").INSearchForMessagesIntent.Initializers; }
declare var INSearchForMessagesIntentHandling: typeof import("ns:native/ios/Intents").INSearchForMessagesIntentHandling;
type INSearchForMessagesIntentHandling = import("ns:native/ios/Intents").INSearchForMessagesIntentHandling;
declare var INSearchForMessagesIntentIdentifier: typeof import("ns:native/ios/Intents").INSearchForMessagesIntentIdentifier;
declare var INSearchForMessagesIntentResponse: typeof import("ns:native/ios/Intents").INSearchForMessagesIntentResponse;
type INSearchForMessagesIntentResponse = import("ns:native/ios/Intents").INSearchForMessagesIntentResponse;
declare namespace INSearchForMessagesIntentResponse { type Initializers = import("ns:native/ios/Intents").INSearchForMessagesIntentResponse.Initializers; }
declare var INSearchForMessagesIntentResponseCode: typeof import("ns:native/ios/Intents").INSearchForMessagesIntentResponseCode;
type INSearchForMessagesIntentResponseCode = import("ns:native/ios/Intents").INSearchForMessagesIntentResponseCode;
declare namespace INSearchForMessagesIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INSearchForMessagesIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INSearchForMessagesIntentResponseCode.Ready; type InProgress = import("ns:native/ios/Intents").INSearchForMessagesIntentResponseCode.InProgress; type Success = import("ns:native/ios/Intents").INSearchForMessagesIntentResponseCode.Success; type Failure = import("ns:native/ios/Intents").INSearchForMessagesIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INSearchForMessagesIntentResponseCode.FailureRequiringAppLaunch; type FailureMessageServiceNotAvailable = import("ns:native/ios/Intents").INSearchForMessagesIntentResponseCode.FailureMessageServiceNotAvailable; type FailureMessageTooManyResults = import("ns:native/ios/Intents").INSearchForMessagesIntentResponseCode.FailureMessageTooManyResults; type FailureRequiringInAppAuthentication = import("ns:native/ios/Intents").INSearchForMessagesIntentResponseCode.FailureRequiringInAppAuthentication; }
declare var INSearchForNotebookItemsIntent: typeof import("ns:native/ios/Intents").INSearchForNotebookItemsIntent;
type INSearchForNotebookItemsIntent = import("ns:native/ios/Intents").INSearchForNotebookItemsIntent;
declare namespace INSearchForNotebookItemsIntent { type Initializers = import("ns:native/ios/Intents").INSearchForNotebookItemsIntent.Initializers; }
declare var INSearchForNotebookItemsIntentHandling: typeof import("ns:native/ios/Intents").INSearchForNotebookItemsIntentHandling;
type INSearchForNotebookItemsIntentHandling = import("ns:native/ios/Intents").INSearchForNotebookItemsIntentHandling;
declare var INSearchForNotebookItemsIntentResponse: typeof import("ns:native/ios/Intents").INSearchForNotebookItemsIntentResponse;
type INSearchForNotebookItemsIntentResponse = import("ns:native/ios/Intents").INSearchForNotebookItemsIntentResponse;
declare namespace INSearchForNotebookItemsIntentResponse { type Initializers = import("ns:native/ios/Intents").INSearchForNotebookItemsIntentResponse.Initializers; }
declare var INSearchForNotebookItemsIntentResponseCode: typeof import("ns:native/ios/Intents").INSearchForNotebookItemsIntentResponseCode;
type INSearchForNotebookItemsIntentResponseCode = import("ns:native/ios/Intents").INSearchForNotebookItemsIntentResponseCode;
declare namespace INSearchForNotebookItemsIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INSearchForNotebookItemsIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INSearchForNotebookItemsIntentResponseCode.Ready; type InProgress = import("ns:native/ios/Intents").INSearchForNotebookItemsIntentResponseCode.InProgress; type Success = import("ns:native/ios/Intents").INSearchForNotebookItemsIntentResponseCode.Success; type Failure = import("ns:native/ios/Intents").INSearchForNotebookItemsIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INSearchForNotebookItemsIntentResponseCode.FailureRequiringAppLaunch; }
declare var INSearchForPhotosIntent: typeof import("ns:native/ios/Intents").INSearchForPhotosIntent;
type INSearchForPhotosIntent = import("ns:native/ios/Intents").INSearchForPhotosIntent;
declare namespace INSearchForPhotosIntent { type Initializers = import("ns:native/ios/Intents").INSearchForPhotosIntent.Initializers; }
declare var INSearchForPhotosIntentHandling: typeof import("ns:native/ios/Intents").INSearchForPhotosIntentHandling;
type INSearchForPhotosIntentHandling = import("ns:native/ios/Intents").INSearchForPhotosIntentHandling;
declare var INSearchForPhotosIntentIdentifier: typeof import("ns:native/ios/Intents").INSearchForPhotosIntentIdentifier;
declare var INSearchForPhotosIntentResponse: typeof import("ns:native/ios/Intents").INSearchForPhotosIntentResponse;
type INSearchForPhotosIntentResponse = import("ns:native/ios/Intents").INSearchForPhotosIntentResponse;
declare namespace INSearchForPhotosIntentResponse { type Initializers = import("ns:native/ios/Intents").INSearchForPhotosIntentResponse.Initializers; }
declare var INSearchForPhotosIntentResponseCode: typeof import("ns:native/ios/Intents").INSearchForPhotosIntentResponseCode;
type INSearchForPhotosIntentResponseCode = import("ns:native/ios/Intents").INSearchForPhotosIntentResponseCode;
declare namespace INSearchForPhotosIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INSearchForPhotosIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INSearchForPhotosIntentResponseCode.Ready; type ContinueInApp = import("ns:native/ios/Intents").INSearchForPhotosIntentResponseCode.ContinueInApp; type Failure = import("ns:native/ios/Intents").INSearchForPhotosIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INSearchForPhotosIntentResponseCode.FailureRequiringAppLaunch; type FailureAppConfigurationRequired = import("ns:native/ios/Intents").INSearchForPhotosIntentResponseCode.FailureAppConfigurationRequired; }
declare var INSeat: typeof import("ns:native/ios/Intents").INSeat;
type INSeat = import("ns:native/ios/Intents").INSeat;
declare namespace INSeat { type Initializers = import("ns:native/ios/Intents").INSeat.Initializers; }
declare var INSendMessageAttachment: typeof import("ns:native/ios/Intents").INSendMessageAttachment;
type INSendMessageAttachment = import("ns:native/ios/Intents").INSendMessageAttachment;
declare namespace INSendMessageAttachment { type Initializers = import("ns:native/ios/Intents").INSendMessageAttachment.Initializers; }
declare var INSendMessageIntent: typeof import("ns:native/ios/Intents").INSendMessageIntent;
type INSendMessageIntent = import("ns:native/ios/Intents").INSendMessageIntent;
declare namespace INSendMessageIntent { type Initializers = import("ns:native/ios/Intents").INSendMessageIntent.Initializers; }
declare var INSendMessageIntentDonationMetadata: typeof import("ns:native/ios/Intents").INSendMessageIntentDonationMetadata;
type INSendMessageIntentDonationMetadata = import("ns:native/ios/Intents").INSendMessageIntentDonationMetadata;
declare namespace INSendMessageIntentDonationMetadata { type Initializers = import("ns:native/ios/Intents").INSendMessageIntentDonationMetadata.Initializers; }
declare var INSendMessageIntentHandling: typeof import("ns:native/ios/Intents").INSendMessageIntentHandling;
type INSendMessageIntentHandling = import("ns:native/ios/Intents").INSendMessageIntentHandling;
declare var INSendMessageIntentIdentifier: typeof import("ns:native/ios/Intents").INSendMessageIntentIdentifier;
declare var INSendMessageIntentResponse: typeof import("ns:native/ios/Intents").INSendMessageIntentResponse;
type INSendMessageIntentResponse = import("ns:native/ios/Intents").INSendMessageIntentResponse;
declare namespace INSendMessageIntentResponse { type Initializers = import("ns:native/ios/Intents").INSendMessageIntentResponse.Initializers; }
declare var INSendMessageIntentResponseCode: typeof import("ns:native/ios/Intents").INSendMessageIntentResponseCode;
type INSendMessageIntentResponseCode = import("ns:native/ios/Intents").INSendMessageIntentResponseCode;
declare namespace INSendMessageIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INSendMessageIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INSendMessageIntentResponseCode.Ready; type InProgress = import("ns:native/ios/Intents").INSendMessageIntentResponseCode.InProgress; type Success = import("ns:native/ios/Intents").INSendMessageIntentResponseCode.Success; type Failure = import("ns:native/ios/Intents").INSendMessageIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INSendMessageIntentResponseCode.FailureRequiringAppLaunch; type FailureMessageServiceNotAvailable = import("ns:native/ios/Intents").INSendMessageIntentResponseCode.FailureMessageServiceNotAvailable; type FailureRequiringInAppAuthentication = import("ns:native/ios/Intents").INSendMessageIntentResponseCode.FailureRequiringInAppAuthentication; }
declare var INSendMessageRecipientResolutionResult: typeof import("ns:native/ios/Intents").INSendMessageRecipientResolutionResult;
type INSendMessageRecipientResolutionResult = import("ns:native/ios/Intents").INSendMessageRecipientResolutionResult;
declare namespace INSendMessageRecipientResolutionResult { type Initializers = import("ns:native/ios/Intents").INSendMessageRecipientResolutionResult.Initializers; }
declare var INSendMessageRecipientUnsupportedReason: typeof import("ns:native/ios/Intents").INSendMessageRecipientUnsupportedReason;
type INSendMessageRecipientUnsupportedReason = import("ns:native/ios/Intents").INSendMessageRecipientUnsupportedReason;
declare namespace INSendMessageRecipientUnsupportedReason { type NoAccount = import("ns:native/ios/Intents").INSendMessageRecipientUnsupportedReason.NoAccount; type Offline = import("ns:native/ios/Intents").INSendMessageRecipientUnsupportedReason.Offline; type MessagingServiceNotEnabledForRecipient = import("ns:native/ios/Intents").INSendMessageRecipientUnsupportedReason.MessagingServiceNotEnabledForRecipient; type NoValidHandle = import("ns:native/ios/Intents").INSendMessageRecipientUnsupportedReason.NoValidHandle; type RequestedHandleInvalid = import("ns:native/ios/Intents").INSendMessageRecipientUnsupportedReason.RequestedHandleInvalid; type NoHandleForLabel = import("ns:native/ios/Intents").INSendMessageRecipientUnsupportedReason.NoHandleForLabel; type RequiringInAppAuthentication = import("ns:native/ios/Intents").INSendMessageRecipientUnsupportedReason.RequiringInAppAuthentication; }
declare var INSendPaymentCurrencyAmountResolutionResult: typeof import("ns:native/ios/Intents").INSendPaymentCurrencyAmountResolutionResult;
type INSendPaymentCurrencyAmountResolutionResult = import("ns:native/ios/Intents").INSendPaymentCurrencyAmountResolutionResult;
declare namespace INSendPaymentCurrencyAmountResolutionResult { type Initializers = import("ns:native/ios/Intents").INSendPaymentCurrencyAmountResolutionResult.Initializers; }
declare var INSendPaymentCurrencyAmountUnsupportedReason: typeof import("ns:native/ios/Intents").INSendPaymentCurrencyAmountUnsupportedReason;
type INSendPaymentCurrencyAmountUnsupportedReason = import("ns:native/ios/Intents").INSendPaymentCurrencyAmountUnsupportedReason;
declare namespace INSendPaymentCurrencyAmountUnsupportedReason { type PaymentsAmountBelowMinimum = import("ns:native/ios/Intents").INSendPaymentCurrencyAmountUnsupportedReason.PaymentsAmountBelowMinimum; type PaymentsAmountAboveMaximum = import("ns:native/ios/Intents").INSendPaymentCurrencyAmountUnsupportedReason.PaymentsAmountAboveMaximum; type PaymentsCurrencyUnsupported = import("ns:native/ios/Intents").INSendPaymentCurrencyAmountUnsupportedReason.PaymentsCurrencyUnsupported; }
declare var INSendPaymentIntent: typeof import("ns:native/ios/Intents").INSendPaymentIntent;
type INSendPaymentIntent = import("ns:native/ios/Intents").INSendPaymentIntent;
declare namespace INSendPaymentIntent { type Initializers = import("ns:native/ios/Intents").INSendPaymentIntent.Initializers; }
declare var INSendPaymentIntentHandling: typeof import("ns:native/ios/Intents").INSendPaymentIntentHandling;
type INSendPaymentIntentHandling = import("ns:native/ios/Intents").INSendPaymentIntentHandling;
declare var INSendPaymentIntentIdentifier: typeof import("ns:native/ios/Intents").INSendPaymentIntentIdentifier;
declare var INSendPaymentIntentResponse: typeof import("ns:native/ios/Intents").INSendPaymentIntentResponse;
type INSendPaymentIntentResponse = import("ns:native/ios/Intents").INSendPaymentIntentResponse;
declare namespace INSendPaymentIntentResponse { type Initializers = import("ns:native/ios/Intents").INSendPaymentIntentResponse.Initializers; }
declare var INSendPaymentIntentResponseCode: typeof import("ns:native/ios/Intents").INSendPaymentIntentResponseCode;
type INSendPaymentIntentResponseCode = import("ns:native/ios/Intents").INSendPaymentIntentResponseCode;
declare namespace INSendPaymentIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INSendPaymentIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INSendPaymentIntentResponseCode.Ready; type InProgress = import("ns:native/ios/Intents").INSendPaymentIntentResponseCode.InProgress; type Success = import("ns:native/ios/Intents").INSendPaymentIntentResponseCode.Success; type Failure = import("ns:native/ios/Intents").INSendPaymentIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INSendPaymentIntentResponseCode.FailureRequiringAppLaunch; type FailureCredentialsUnverified = import("ns:native/ios/Intents").INSendPaymentIntentResponseCode.FailureCredentialsUnverified; type FailurePaymentsAmountBelowMinimum = import("ns:native/ios/Intents").INSendPaymentIntentResponseCode.FailurePaymentsAmountBelowMinimum; type FailurePaymentsAmountAboveMaximum = import("ns:native/ios/Intents").INSendPaymentIntentResponseCode.FailurePaymentsAmountAboveMaximum; type FailurePaymentsCurrencyUnsupported = import("ns:native/ios/Intents").INSendPaymentIntentResponseCode.FailurePaymentsCurrencyUnsupported; type FailureInsufficientFunds = import("ns:native/ios/Intents").INSendPaymentIntentResponseCode.FailureInsufficientFunds; type FailureNoBankAccount = import("ns:native/ios/Intents").INSendPaymentIntentResponseCode.FailureNoBankAccount; type FailureNotEligible = import("ns:native/ios/Intents").INSendPaymentIntentResponseCode.FailureNotEligible; type FailureTermsAndConditionsAcceptanceRequired = import("ns:native/ios/Intents").INSendPaymentIntentResponseCode.FailureTermsAndConditionsAcceptanceRequired; }
declare var INSendPaymentPayeeResolutionResult: typeof import("ns:native/ios/Intents").INSendPaymentPayeeResolutionResult;
type INSendPaymentPayeeResolutionResult = import("ns:native/ios/Intents").INSendPaymentPayeeResolutionResult;
declare namespace INSendPaymentPayeeResolutionResult { type Initializers = import("ns:native/ios/Intents").INSendPaymentPayeeResolutionResult.Initializers; }
declare var INSendPaymentPayeeUnsupportedReason: typeof import("ns:native/ios/Intents").INSendPaymentPayeeUnsupportedReason;
type INSendPaymentPayeeUnsupportedReason = import("ns:native/ios/Intents").INSendPaymentPayeeUnsupportedReason;
declare namespace INSendPaymentPayeeUnsupportedReason { type CredentialsUnverified = import("ns:native/ios/Intents").INSendPaymentPayeeUnsupportedReason.CredentialsUnverified; type InsufficientFunds = import("ns:native/ios/Intents").INSendPaymentPayeeUnsupportedReason.InsufficientFunds; type NoAccount = import("ns:native/ios/Intents").INSendPaymentPayeeUnsupportedReason.NoAccount; type NoValidHandle = import("ns:native/ios/Intents").INSendPaymentPayeeUnsupportedReason.NoValidHandle; }
declare var INSendRideFeedbackIntent: typeof import("ns:native/ios/Intents").INSendRideFeedbackIntent;
type INSendRideFeedbackIntent = import("ns:native/ios/Intents").INSendRideFeedbackIntent;
declare namespace INSendRideFeedbackIntent { type Initializers = import("ns:native/ios/Intents").INSendRideFeedbackIntent.Initializers; }
declare var INSendRideFeedbackIntentHandling: typeof import("ns:native/ios/Intents").INSendRideFeedbackIntentHandling;
type INSendRideFeedbackIntentHandling = import("ns:native/ios/Intents").INSendRideFeedbackIntentHandling;
declare var INSendRideFeedbackIntentResponse: typeof import("ns:native/ios/Intents").INSendRideFeedbackIntentResponse;
type INSendRideFeedbackIntentResponse = import("ns:native/ios/Intents").INSendRideFeedbackIntentResponse;
declare namespace INSendRideFeedbackIntentResponse { type Initializers = import("ns:native/ios/Intents").INSendRideFeedbackIntentResponse.Initializers; }
declare var INSendRideFeedbackIntentResponseCode: typeof import("ns:native/ios/Intents").INSendRideFeedbackIntentResponseCode;
type INSendRideFeedbackIntentResponseCode = import("ns:native/ios/Intents").INSendRideFeedbackIntentResponseCode;
declare namespace INSendRideFeedbackIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INSendRideFeedbackIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INSendRideFeedbackIntentResponseCode.Ready; type Success = import("ns:native/ios/Intents").INSendRideFeedbackIntentResponseCode.Success; type Failure = import("ns:native/ios/Intents").INSendRideFeedbackIntentResponseCode.Failure; }
declare var INSetAudioSourceInCarIntent: typeof import("ns:native/ios/Intents").INSetAudioSourceInCarIntent;
type INSetAudioSourceInCarIntent = import("ns:native/ios/Intents").INSetAudioSourceInCarIntent;
declare namespace INSetAudioSourceInCarIntent { type Initializers = import("ns:native/ios/Intents").INSetAudioSourceInCarIntent.Initializers; }
declare var INSetAudioSourceInCarIntentHandling: typeof import("ns:native/ios/Intents").INSetAudioSourceInCarIntentHandling;
type INSetAudioSourceInCarIntentHandling = import("ns:native/ios/Intents").INSetAudioSourceInCarIntentHandling;
declare var INSetAudioSourceInCarIntentIdentifier: typeof import("ns:native/ios/Intents").INSetAudioSourceInCarIntentIdentifier;
declare var INSetAudioSourceInCarIntentResponse: typeof import("ns:native/ios/Intents").INSetAudioSourceInCarIntentResponse;
type INSetAudioSourceInCarIntentResponse = import("ns:native/ios/Intents").INSetAudioSourceInCarIntentResponse;
declare namespace INSetAudioSourceInCarIntentResponse { type Initializers = import("ns:native/ios/Intents").INSetAudioSourceInCarIntentResponse.Initializers; }
declare var INSetAudioSourceInCarIntentResponseCode: typeof import("ns:native/ios/Intents").INSetAudioSourceInCarIntentResponseCode;
type INSetAudioSourceInCarIntentResponseCode = import("ns:native/ios/Intents").INSetAudioSourceInCarIntentResponseCode;
declare namespace INSetAudioSourceInCarIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INSetAudioSourceInCarIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INSetAudioSourceInCarIntentResponseCode.Ready; type InProgress = import("ns:native/ios/Intents").INSetAudioSourceInCarIntentResponseCode.InProgress; type Success = import("ns:native/ios/Intents").INSetAudioSourceInCarIntentResponseCode.Success; type Failure = import("ns:native/ios/Intents").INSetAudioSourceInCarIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INSetAudioSourceInCarIntentResponseCode.FailureRequiringAppLaunch; }
declare var INSetCarLockStatusIntent: typeof import("ns:native/ios/Intents").INSetCarLockStatusIntent;
type INSetCarLockStatusIntent = import("ns:native/ios/Intents").INSetCarLockStatusIntent;
declare namespace INSetCarLockStatusIntent { type Initializers = import("ns:native/ios/Intents").INSetCarLockStatusIntent.Initializers; }
declare var INSetCarLockStatusIntentHandling: typeof import("ns:native/ios/Intents").INSetCarLockStatusIntentHandling;
type INSetCarLockStatusIntentHandling = import("ns:native/ios/Intents").INSetCarLockStatusIntentHandling;
declare var INSetCarLockStatusIntentResponse: typeof import("ns:native/ios/Intents").INSetCarLockStatusIntentResponse;
type INSetCarLockStatusIntentResponse = import("ns:native/ios/Intents").INSetCarLockStatusIntentResponse;
declare namespace INSetCarLockStatusIntentResponse { type Initializers = import("ns:native/ios/Intents").INSetCarLockStatusIntentResponse.Initializers; }
declare var INSetCarLockStatusIntentResponseCode: typeof import("ns:native/ios/Intents").INSetCarLockStatusIntentResponseCode;
type INSetCarLockStatusIntentResponseCode = import("ns:native/ios/Intents").INSetCarLockStatusIntentResponseCode;
declare namespace INSetCarLockStatusIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INSetCarLockStatusIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INSetCarLockStatusIntentResponseCode.Ready; type InProgress = import("ns:native/ios/Intents").INSetCarLockStatusIntentResponseCode.InProgress; type Success = import("ns:native/ios/Intents").INSetCarLockStatusIntentResponseCode.Success; type Failure = import("ns:native/ios/Intents").INSetCarLockStatusIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INSetCarLockStatusIntentResponseCode.FailureRequiringAppLaunch; }
declare var INSetClimateSettingsInCarIntent: typeof import("ns:native/ios/Intents").INSetClimateSettingsInCarIntent;
type INSetClimateSettingsInCarIntent = import("ns:native/ios/Intents").INSetClimateSettingsInCarIntent;
declare namespace INSetClimateSettingsInCarIntent { type Initializers = import("ns:native/ios/Intents").INSetClimateSettingsInCarIntent.Initializers; }
declare var INSetClimateSettingsInCarIntentHandling: typeof import("ns:native/ios/Intents").INSetClimateSettingsInCarIntentHandling;
type INSetClimateSettingsInCarIntentHandling = import("ns:native/ios/Intents").INSetClimateSettingsInCarIntentHandling;
declare var INSetClimateSettingsInCarIntentIdentifier: typeof import("ns:native/ios/Intents").INSetClimateSettingsInCarIntentIdentifier;
declare var INSetClimateSettingsInCarIntentResponse: typeof import("ns:native/ios/Intents").INSetClimateSettingsInCarIntentResponse;
type INSetClimateSettingsInCarIntentResponse = import("ns:native/ios/Intents").INSetClimateSettingsInCarIntentResponse;
declare namespace INSetClimateSettingsInCarIntentResponse { type Initializers = import("ns:native/ios/Intents").INSetClimateSettingsInCarIntentResponse.Initializers; }
declare var INSetClimateSettingsInCarIntentResponseCode: typeof import("ns:native/ios/Intents").INSetClimateSettingsInCarIntentResponseCode;
type INSetClimateSettingsInCarIntentResponseCode = import("ns:native/ios/Intents").INSetClimateSettingsInCarIntentResponseCode;
declare namespace INSetClimateSettingsInCarIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INSetClimateSettingsInCarIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INSetClimateSettingsInCarIntentResponseCode.Ready; type InProgress = import("ns:native/ios/Intents").INSetClimateSettingsInCarIntentResponseCode.InProgress; type Success = import("ns:native/ios/Intents").INSetClimateSettingsInCarIntentResponseCode.Success; type Failure = import("ns:native/ios/Intents").INSetClimateSettingsInCarIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INSetClimateSettingsInCarIntentResponseCode.FailureRequiringAppLaunch; }
declare var INSetDefrosterSettingsInCarIntent: typeof import("ns:native/ios/Intents").INSetDefrosterSettingsInCarIntent;
type INSetDefrosterSettingsInCarIntent = import("ns:native/ios/Intents").INSetDefrosterSettingsInCarIntent;
declare namespace INSetDefrosterSettingsInCarIntent { type Initializers = import("ns:native/ios/Intents").INSetDefrosterSettingsInCarIntent.Initializers; }
declare var INSetDefrosterSettingsInCarIntentHandling: typeof import("ns:native/ios/Intents").INSetDefrosterSettingsInCarIntentHandling;
type INSetDefrosterSettingsInCarIntentHandling = import("ns:native/ios/Intents").INSetDefrosterSettingsInCarIntentHandling;
declare var INSetDefrosterSettingsInCarIntentIdentifier: typeof import("ns:native/ios/Intents").INSetDefrosterSettingsInCarIntentIdentifier;
declare var INSetDefrosterSettingsInCarIntentResponse: typeof import("ns:native/ios/Intents").INSetDefrosterSettingsInCarIntentResponse;
type INSetDefrosterSettingsInCarIntentResponse = import("ns:native/ios/Intents").INSetDefrosterSettingsInCarIntentResponse;
declare namespace INSetDefrosterSettingsInCarIntentResponse { type Initializers = import("ns:native/ios/Intents").INSetDefrosterSettingsInCarIntentResponse.Initializers; }
declare var INSetDefrosterSettingsInCarIntentResponseCode: typeof import("ns:native/ios/Intents").INSetDefrosterSettingsInCarIntentResponseCode;
type INSetDefrosterSettingsInCarIntentResponseCode = import("ns:native/ios/Intents").INSetDefrosterSettingsInCarIntentResponseCode;
declare namespace INSetDefrosterSettingsInCarIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INSetDefrosterSettingsInCarIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INSetDefrosterSettingsInCarIntentResponseCode.Ready; type InProgress = import("ns:native/ios/Intents").INSetDefrosterSettingsInCarIntentResponseCode.InProgress; type Success = import("ns:native/ios/Intents").INSetDefrosterSettingsInCarIntentResponseCode.Success; type Failure = import("ns:native/ios/Intents").INSetDefrosterSettingsInCarIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INSetDefrosterSettingsInCarIntentResponseCode.FailureRequiringAppLaunch; }
declare var INSetMessageAttributeIntent: typeof import("ns:native/ios/Intents").INSetMessageAttributeIntent;
type INSetMessageAttributeIntent = import("ns:native/ios/Intents").INSetMessageAttributeIntent;
declare namespace INSetMessageAttributeIntent { type Initializers = import("ns:native/ios/Intents").INSetMessageAttributeIntent.Initializers; }
declare var INSetMessageAttributeIntentHandling: typeof import("ns:native/ios/Intents").INSetMessageAttributeIntentHandling;
type INSetMessageAttributeIntentHandling = import("ns:native/ios/Intents").INSetMessageAttributeIntentHandling;
declare var INSetMessageAttributeIntentIdentifier: typeof import("ns:native/ios/Intents").INSetMessageAttributeIntentIdentifier;
declare var INSetMessageAttributeIntentResponse: typeof import("ns:native/ios/Intents").INSetMessageAttributeIntentResponse;
type INSetMessageAttributeIntentResponse = import("ns:native/ios/Intents").INSetMessageAttributeIntentResponse;
declare namespace INSetMessageAttributeIntentResponse { type Initializers = import("ns:native/ios/Intents").INSetMessageAttributeIntentResponse.Initializers; }
declare var INSetMessageAttributeIntentResponseCode: typeof import("ns:native/ios/Intents").INSetMessageAttributeIntentResponseCode;
type INSetMessageAttributeIntentResponseCode = import("ns:native/ios/Intents").INSetMessageAttributeIntentResponseCode;
declare namespace INSetMessageAttributeIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INSetMessageAttributeIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INSetMessageAttributeIntentResponseCode.Ready; type InProgress = import("ns:native/ios/Intents").INSetMessageAttributeIntentResponseCode.InProgress; type Success = import("ns:native/ios/Intents").INSetMessageAttributeIntentResponseCode.Success; type Failure = import("ns:native/ios/Intents").INSetMessageAttributeIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INSetMessageAttributeIntentResponseCode.FailureRequiringAppLaunch; type FailureMessageNotFound = import("ns:native/ios/Intents").INSetMessageAttributeIntentResponseCode.FailureMessageNotFound; type FailureMessageAttributeNotSet = import("ns:native/ios/Intents").INSetMessageAttributeIntentResponseCode.FailureMessageAttributeNotSet; }
declare var INSetProfileInCarIntent: typeof import("ns:native/ios/Intents").INSetProfileInCarIntent;
type INSetProfileInCarIntent = import("ns:native/ios/Intents").INSetProfileInCarIntent;
declare namespace INSetProfileInCarIntent { type Initializers = import("ns:native/ios/Intents").INSetProfileInCarIntent.Initializers; }
declare var INSetProfileInCarIntentHandling: typeof import("ns:native/ios/Intents").INSetProfileInCarIntentHandling;
type INSetProfileInCarIntentHandling = import("ns:native/ios/Intents").INSetProfileInCarIntentHandling;
declare var INSetProfileInCarIntentIdentifier: typeof import("ns:native/ios/Intents").INSetProfileInCarIntentIdentifier;
declare var INSetProfileInCarIntentResponse: typeof import("ns:native/ios/Intents").INSetProfileInCarIntentResponse;
type INSetProfileInCarIntentResponse = import("ns:native/ios/Intents").INSetProfileInCarIntentResponse;
declare namespace INSetProfileInCarIntentResponse { type Initializers = import("ns:native/ios/Intents").INSetProfileInCarIntentResponse.Initializers; }
declare var INSetProfileInCarIntentResponseCode: typeof import("ns:native/ios/Intents").INSetProfileInCarIntentResponseCode;
type INSetProfileInCarIntentResponseCode = import("ns:native/ios/Intents").INSetProfileInCarIntentResponseCode;
declare namespace INSetProfileInCarIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INSetProfileInCarIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INSetProfileInCarIntentResponseCode.Ready; type InProgress = import("ns:native/ios/Intents").INSetProfileInCarIntentResponseCode.InProgress; type Success = import("ns:native/ios/Intents").INSetProfileInCarIntentResponseCode.Success; type Failure = import("ns:native/ios/Intents").INSetProfileInCarIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INSetProfileInCarIntentResponseCode.FailureRequiringAppLaunch; }
declare var INSetRadioStationIntent: typeof import("ns:native/ios/Intents").INSetRadioStationIntent;
type INSetRadioStationIntent = import("ns:native/ios/Intents").INSetRadioStationIntent;
declare namespace INSetRadioStationIntent { type Initializers = import("ns:native/ios/Intents").INSetRadioStationIntent.Initializers; }
declare var INSetRadioStationIntentHandling: typeof import("ns:native/ios/Intents").INSetRadioStationIntentHandling;
type INSetRadioStationIntentHandling = import("ns:native/ios/Intents").INSetRadioStationIntentHandling;
declare var INSetRadioStationIntentIdentifier: typeof import("ns:native/ios/Intents").INSetRadioStationIntentIdentifier;
declare var INSetRadioStationIntentResponse: typeof import("ns:native/ios/Intents").INSetRadioStationIntentResponse;
type INSetRadioStationIntentResponse = import("ns:native/ios/Intents").INSetRadioStationIntentResponse;
declare namespace INSetRadioStationIntentResponse { type Initializers = import("ns:native/ios/Intents").INSetRadioStationIntentResponse.Initializers; }
declare var INSetRadioStationIntentResponseCode: typeof import("ns:native/ios/Intents").INSetRadioStationIntentResponseCode;
type INSetRadioStationIntentResponseCode = import("ns:native/ios/Intents").INSetRadioStationIntentResponseCode;
declare namespace INSetRadioStationIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INSetRadioStationIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INSetRadioStationIntentResponseCode.Ready; type InProgress = import("ns:native/ios/Intents").INSetRadioStationIntentResponseCode.InProgress; type Success = import("ns:native/ios/Intents").INSetRadioStationIntentResponseCode.Success; type Failure = import("ns:native/ios/Intents").INSetRadioStationIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INSetRadioStationIntentResponseCode.FailureRequiringAppLaunch; type FailureNotSubscribed = import("ns:native/ios/Intents").INSetRadioStationIntentResponseCode.FailureNotSubscribed; }
declare var INSetSeatSettingsInCarIntent: typeof import("ns:native/ios/Intents").INSetSeatSettingsInCarIntent;
type INSetSeatSettingsInCarIntent = import("ns:native/ios/Intents").INSetSeatSettingsInCarIntent;
declare namespace INSetSeatSettingsInCarIntent { type Initializers = import("ns:native/ios/Intents").INSetSeatSettingsInCarIntent.Initializers; }
declare var INSetSeatSettingsInCarIntentHandling: typeof import("ns:native/ios/Intents").INSetSeatSettingsInCarIntentHandling;
type INSetSeatSettingsInCarIntentHandling = import("ns:native/ios/Intents").INSetSeatSettingsInCarIntentHandling;
declare var INSetSeatSettingsInCarIntentIdentifier: typeof import("ns:native/ios/Intents").INSetSeatSettingsInCarIntentIdentifier;
declare var INSetSeatSettingsInCarIntentResponse: typeof import("ns:native/ios/Intents").INSetSeatSettingsInCarIntentResponse;
type INSetSeatSettingsInCarIntentResponse = import("ns:native/ios/Intents").INSetSeatSettingsInCarIntentResponse;
declare namespace INSetSeatSettingsInCarIntentResponse { type Initializers = import("ns:native/ios/Intents").INSetSeatSettingsInCarIntentResponse.Initializers; }
declare var INSetSeatSettingsInCarIntentResponseCode: typeof import("ns:native/ios/Intents").INSetSeatSettingsInCarIntentResponseCode;
type INSetSeatSettingsInCarIntentResponseCode = import("ns:native/ios/Intents").INSetSeatSettingsInCarIntentResponseCode;
declare namespace INSetSeatSettingsInCarIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INSetSeatSettingsInCarIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INSetSeatSettingsInCarIntentResponseCode.Ready; type InProgress = import("ns:native/ios/Intents").INSetSeatSettingsInCarIntentResponseCode.InProgress; type Success = import("ns:native/ios/Intents").INSetSeatSettingsInCarIntentResponseCode.Success; type Failure = import("ns:native/ios/Intents").INSetSeatSettingsInCarIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INSetSeatSettingsInCarIntentResponseCode.FailureRequiringAppLaunch; }
declare var INSetTaskAttributeIntent: typeof import("ns:native/ios/Intents").INSetTaskAttributeIntent;
type INSetTaskAttributeIntent = import("ns:native/ios/Intents").INSetTaskAttributeIntent;
declare namespace INSetTaskAttributeIntent { type Initializers = import("ns:native/ios/Intents").INSetTaskAttributeIntent.Initializers; }
declare var INSetTaskAttributeIntentHandling: typeof import("ns:native/ios/Intents").INSetTaskAttributeIntentHandling;
type INSetTaskAttributeIntentHandling = import("ns:native/ios/Intents").INSetTaskAttributeIntentHandling;
declare var INSetTaskAttributeIntentResponse: typeof import("ns:native/ios/Intents").INSetTaskAttributeIntentResponse;
type INSetTaskAttributeIntentResponse = import("ns:native/ios/Intents").INSetTaskAttributeIntentResponse;
declare namespace INSetTaskAttributeIntentResponse { type Initializers = import("ns:native/ios/Intents").INSetTaskAttributeIntentResponse.Initializers; }
declare var INSetTaskAttributeIntentResponseCode: typeof import("ns:native/ios/Intents").INSetTaskAttributeIntentResponseCode;
type INSetTaskAttributeIntentResponseCode = import("ns:native/ios/Intents").INSetTaskAttributeIntentResponseCode;
declare namespace INSetTaskAttributeIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INSetTaskAttributeIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INSetTaskAttributeIntentResponseCode.Ready; type InProgress = import("ns:native/ios/Intents").INSetTaskAttributeIntentResponseCode.InProgress; type Success = import("ns:native/ios/Intents").INSetTaskAttributeIntentResponseCode.Success; type Failure = import("ns:native/ios/Intents").INSetTaskAttributeIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INSetTaskAttributeIntentResponseCode.FailureRequiringAppLaunch; }
declare var INSetTaskAttributeTemporalEventTriggerResolutionResult: typeof import("ns:native/ios/Intents").INSetTaskAttributeTemporalEventTriggerResolutionResult;
type INSetTaskAttributeTemporalEventTriggerResolutionResult = import("ns:native/ios/Intents").INSetTaskAttributeTemporalEventTriggerResolutionResult;
declare namespace INSetTaskAttributeTemporalEventTriggerResolutionResult { type Initializers = import("ns:native/ios/Intents").INSetTaskAttributeTemporalEventTriggerResolutionResult.Initializers; }
declare var INSetTaskAttributeTemporalEventTriggerUnsupportedReason: typeof import("ns:native/ios/Intents").INSetTaskAttributeTemporalEventTriggerUnsupportedReason;
type INSetTaskAttributeTemporalEventTriggerUnsupportedReason = import("ns:native/ios/Intents").INSetTaskAttributeTemporalEventTriggerUnsupportedReason;
declare namespace INSetTaskAttributeTemporalEventTriggerUnsupportedReason { type TimeInPast = import("ns:native/ios/Intents").INSetTaskAttributeTemporalEventTriggerUnsupportedReason.TimeInPast; type InvalidRecurrence = import("ns:native/ios/Intents").INSetTaskAttributeTemporalEventTriggerUnsupportedReason.InvalidRecurrence; }
declare var INShareFocusStatusIntent: typeof import("ns:native/ios/Intents").INShareFocusStatusIntent;
type INShareFocusStatusIntent = import("ns:native/ios/Intents").INShareFocusStatusIntent;
declare namespace INShareFocusStatusIntent { type Initializers = import("ns:native/ios/Intents").INShareFocusStatusIntent.Initializers; }
declare var INShareFocusStatusIntentHandling: typeof import("ns:native/ios/Intents").INShareFocusStatusIntentHandling;
type INShareFocusStatusIntentHandling = import("ns:native/ios/Intents").INShareFocusStatusIntentHandling;
declare var INShareFocusStatusIntentResponse: typeof import("ns:native/ios/Intents").INShareFocusStatusIntentResponse;
type INShareFocusStatusIntentResponse = import("ns:native/ios/Intents").INShareFocusStatusIntentResponse;
declare namespace INShareFocusStatusIntentResponse { type Initializers = import("ns:native/ios/Intents").INShareFocusStatusIntentResponse.Initializers; }
declare var INShareFocusStatusIntentResponseCode: typeof import("ns:native/ios/Intents").INShareFocusStatusIntentResponseCode;
type INShareFocusStatusIntentResponseCode = import("ns:native/ios/Intents").INShareFocusStatusIntentResponseCode;
declare namespace INShareFocusStatusIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INShareFocusStatusIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INShareFocusStatusIntentResponseCode.Ready; type InProgress = import("ns:native/ios/Intents").INShareFocusStatusIntentResponseCode.InProgress; type Success = import("ns:native/ios/Intents").INShareFocusStatusIntentResponseCode.Success; type Failure = import("ns:native/ios/Intents").INShareFocusStatusIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INShareFocusStatusIntentResponseCode.FailureRequiringAppLaunch; }
declare var INShortcut: typeof import("ns:native/ios/Intents").INShortcut;
type INShortcut = import("ns:native/ios/Intents").INShortcut;
declare namespace INShortcut { type Initializers = import("ns:native/ios/Intents").INShortcut.Initializers; }
declare var INShortcutAvailabilityOptions: typeof import("ns:native/ios/Intents").INShortcutAvailabilityOptions;
type INShortcutAvailabilityOptions = import("ns:native/ios/Intents").INShortcutAvailabilityOptions;
declare namespace INShortcutAvailabilityOptions { type SleepMindfulness = import("ns:native/ios/Intents").INShortcutAvailabilityOptions.SleepMindfulness; type SleepJournaling = import("ns:native/ios/Intents").INShortcutAvailabilityOptions.SleepJournaling; type SleepMusic = import("ns:native/ios/Intents").INShortcutAvailabilityOptions.SleepMusic; type SleepPodcasts = import("ns:native/ios/Intents").INShortcutAvailabilityOptions.SleepPodcasts; type SleepReading = import("ns:native/ios/Intents").INShortcutAvailabilityOptions.SleepReading; type SleepWrapUpYourDay = import("ns:native/ios/Intents").INShortcutAvailabilityOptions.SleepWrapUpYourDay; type SleepYogaAndStretching = import("ns:native/ios/Intents").INShortcutAvailabilityOptions.SleepYogaAndStretching; }
declare var INSiriAuthorizationStatus: typeof import("ns:native/ios/Intents").INSiriAuthorizationStatus;
type INSiriAuthorizationStatus = import("ns:native/ios/Intents").INSiriAuthorizationStatus;
declare namespace INSiriAuthorizationStatus { type NotDetermined = import("ns:native/ios/Intents").INSiriAuthorizationStatus.NotDetermined; type Restricted = import("ns:native/ios/Intents").INSiriAuthorizationStatus.Restricted; type Denied = import("ns:native/ios/Intents").INSiriAuthorizationStatus.Denied; type Authorized = import("ns:native/ios/Intents").INSiriAuthorizationStatus.Authorized; }
declare var INSnoozeTasksIntent: typeof import("ns:native/ios/Intents").INSnoozeTasksIntent;
type INSnoozeTasksIntent = import("ns:native/ios/Intents").INSnoozeTasksIntent;
declare namespace INSnoozeTasksIntent { type Initializers = import("ns:native/ios/Intents").INSnoozeTasksIntent.Initializers; }
declare var INSnoozeTasksIntentHandling: typeof import("ns:native/ios/Intents").INSnoozeTasksIntentHandling;
type INSnoozeTasksIntentHandling = import("ns:native/ios/Intents").INSnoozeTasksIntentHandling;
declare var INSnoozeTasksIntentResponse: typeof import("ns:native/ios/Intents").INSnoozeTasksIntentResponse;
type INSnoozeTasksIntentResponse = import("ns:native/ios/Intents").INSnoozeTasksIntentResponse;
declare namespace INSnoozeTasksIntentResponse { type Initializers = import("ns:native/ios/Intents").INSnoozeTasksIntentResponse.Initializers; }
declare var INSnoozeTasksIntentResponseCode: typeof import("ns:native/ios/Intents").INSnoozeTasksIntentResponseCode;
type INSnoozeTasksIntentResponseCode = import("ns:native/ios/Intents").INSnoozeTasksIntentResponseCode;
declare namespace INSnoozeTasksIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INSnoozeTasksIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INSnoozeTasksIntentResponseCode.Ready; type InProgress = import("ns:native/ios/Intents").INSnoozeTasksIntentResponseCode.InProgress; type Success = import("ns:native/ios/Intents").INSnoozeTasksIntentResponseCode.Success; type Failure = import("ns:native/ios/Intents").INSnoozeTasksIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INSnoozeTasksIntentResponseCode.FailureRequiringAppLaunch; }
declare var INSnoozeTasksTaskResolutionResult: typeof import("ns:native/ios/Intents").INSnoozeTasksTaskResolutionResult;
type INSnoozeTasksTaskResolutionResult = import("ns:native/ios/Intents").INSnoozeTasksTaskResolutionResult;
declare namespace INSnoozeTasksTaskResolutionResult { type Initializers = import("ns:native/ios/Intents").INSnoozeTasksTaskResolutionResult.Initializers; }
declare var INSnoozeTasksTaskUnsupportedReason: typeof import("ns:native/ios/Intents").INSnoozeTasksTaskUnsupportedReason;
type INSnoozeTasksTaskUnsupportedReason = import("ns:native/ios/Intents").INSnoozeTasksTaskUnsupportedReason;
declare namespace INSnoozeTasksTaskUnsupportedReason { type NoTasksFound = import("ns:native/ios/Intents").INSnoozeTasksTaskUnsupportedReason.NoTasksFound; }
declare var INSortType: typeof import("ns:native/ios/Intents").INSortType;
type INSortType = import("ns:native/ios/Intents").INSortType;
declare namespace INSortType { type Unknown = import("ns:native/ios/Intents").INSortType.Unknown; type AsIs = import("ns:native/ios/Intents").INSortType.AsIs; type ByDate = import("ns:native/ios/Intents").INSortType.ByDate; }
declare var INSpatialEvent: typeof import("ns:native/ios/Intents").INSpatialEvent;
type INSpatialEvent = import("ns:native/ios/Intents").INSpatialEvent;
declare namespace INSpatialEvent { type Unknown = import("ns:native/ios/Intents").INSpatialEvent.Unknown; type Arrive = import("ns:native/ios/Intents").INSpatialEvent.Arrive; type Depart = import("ns:native/ios/Intents").INSpatialEvent.Depart; }
declare var INSpatialEventTrigger: typeof import("ns:native/ios/Intents").INSpatialEventTrigger;
type INSpatialEventTrigger = import("ns:native/ios/Intents").INSpatialEventTrigger;
declare namespace INSpatialEventTrigger { type Initializers = import("ns:native/ios/Intents").INSpatialEventTrigger.Initializers; }
declare var INSpatialEventTriggerResolutionResult: typeof import("ns:native/ios/Intents").INSpatialEventTriggerResolutionResult;
type INSpatialEventTriggerResolutionResult = import("ns:native/ios/Intents").INSpatialEventTriggerResolutionResult;
declare namespace INSpatialEventTriggerResolutionResult { type Initializers = import("ns:native/ios/Intents").INSpatialEventTriggerResolutionResult.Initializers; }
declare var INSpeakable: typeof import("ns:native/ios/Intents").INSpeakable;
type INSpeakable = import("ns:native/ios/Intents").INSpeakable;
declare var INSpeakableString: typeof import("ns:native/ios/Intents").INSpeakableString;
type INSpeakableString = import("ns:native/ios/Intents").INSpeakableString;
declare namespace INSpeakableString { type Initializers = import("ns:native/ios/Intents").INSpeakableString.Initializers; }
declare var INSpeakableStringResolutionResult: typeof import("ns:native/ios/Intents").INSpeakableStringResolutionResult;
type INSpeakableStringResolutionResult = import("ns:native/ios/Intents").INSpeakableStringResolutionResult;
declare namespace INSpeakableStringResolutionResult { type Initializers = import("ns:native/ios/Intents").INSpeakableStringResolutionResult.Initializers; }
declare var INSpeedResolutionResult: typeof import("ns:native/ios/Intents").INSpeedResolutionResult;
type INSpeedResolutionResult = import("ns:native/ios/Intents").INSpeedResolutionResult;
declare namespace INSpeedResolutionResult { type Initializers = import("ns:native/ios/Intents").INSpeedResolutionResult.Initializers; }
declare var INStartAudioCallIntent: typeof import("ns:native/ios/Intents").INStartAudioCallIntent;
type INStartAudioCallIntent = import("ns:native/ios/Intents").INStartAudioCallIntent;
declare namespace INStartAudioCallIntent { type Initializers = import("ns:native/ios/Intents").INStartAudioCallIntent.Initializers; }
declare var INStartAudioCallIntentHandling: typeof import("ns:native/ios/Intents").INStartAudioCallIntentHandling;
type INStartAudioCallIntentHandling = import("ns:native/ios/Intents").INStartAudioCallIntentHandling;
declare var INStartAudioCallIntentIdentifier: typeof import("ns:native/ios/Intents").INStartAudioCallIntentIdentifier;
declare var INStartAudioCallIntentResponse: typeof import("ns:native/ios/Intents").INStartAudioCallIntentResponse;
type INStartAudioCallIntentResponse = import("ns:native/ios/Intents").INStartAudioCallIntentResponse;
declare namespace INStartAudioCallIntentResponse { type Initializers = import("ns:native/ios/Intents").INStartAudioCallIntentResponse.Initializers; }
declare var INStartAudioCallIntentResponseCode: typeof import("ns:native/ios/Intents").INStartAudioCallIntentResponseCode;
type INStartAudioCallIntentResponseCode = import("ns:native/ios/Intents").INStartAudioCallIntentResponseCode;
declare namespace INStartAudioCallIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INStartAudioCallIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INStartAudioCallIntentResponseCode.Ready; type ContinueInApp = import("ns:native/ios/Intents").INStartAudioCallIntentResponseCode.ContinueInApp; type Failure = import("ns:native/ios/Intents").INStartAudioCallIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INStartAudioCallIntentResponseCode.FailureRequiringAppLaunch; type FailureAppConfigurationRequired = import("ns:native/ios/Intents").INStartAudioCallIntentResponseCode.FailureAppConfigurationRequired; type FailureCallingServiceNotAvailable = import("ns:native/ios/Intents").INStartAudioCallIntentResponseCode.FailureCallingServiceNotAvailable; type FailureContactNotSupportedByApp = import("ns:native/ios/Intents").INStartAudioCallIntentResponseCode.FailureContactNotSupportedByApp; type FailureNoValidNumber = import("ns:native/ios/Intents").INStartAudioCallIntentResponseCode.FailureNoValidNumber; }
declare var INStartCallCallCapabilityResolutionResult: typeof import("ns:native/ios/Intents").INStartCallCallCapabilityResolutionResult;
type INStartCallCallCapabilityResolutionResult = import("ns:native/ios/Intents").INStartCallCallCapabilityResolutionResult;
declare namespace INStartCallCallCapabilityResolutionResult { type Initializers = import("ns:native/ios/Intents").INStartCallCallCapabilityResolutionResult.Initializers; }
declare var INStartCallCallCapabilityUnsupportedReason: typeof import("ns:native/ios/Intents").INStartCallCallCapabilityUnsupportedReason;
type INStartCallCallCapabilityUnsupportedReason = import("ns:native/ios/Intents").INStartCallCallCapabilityUnsupportedReason;
declare namespace INStartCallCallCapabilityUnsupportedReason { type VideoCallUnsupported = import("ns:native/ios/Intents").INStartCallCallCapabilityUnsupportedReason.VideoCallUnsupported; type MicrophoneNotAccessible = import("ns:native/ios/Intents").INStartCallCallCapabilityUnsupportedReason.MicrophoneNotAccessible; type CameraNotAccessible = import("ns:native/ios/Intents").INStartCallCallCapabilityUnsupportedReason.CameraNotAccessible; }
declare var INStartCallCallRecordToCallBackResolutionResult: typeof import("ns:native/ios/Intents").INStartCallCallRecordToCallBackResolutionResult;
type INStartCallCallRecordToCallBackResolutionResult = import("ns:native/ios/Intents").INStartCallCallRecordToCallBackResolutionResult;
declare namespace INStartCallCallRecordToCallBackResolutionResult { type Initializers = import("ns:native/ios/Intents").INStartCallCallRecordToCallBackResolutionResult.Initializers; }
declare var INStartCallCallRecordToCallBackUnsupportedReason: typeof import("ns:native/ios/Intents").INStartCallCallRecordToCallBackUnsupportedReason;
type INStartCallCallRecordToCallBackUnsupportedReason = import("ns:native/ios/Intents").INStartCallCallRecordToCallBackUnsupportedReason;
declare namespace INStartCallCallRecordToCallBackUnsupportedReason { type NoMatchingCall = import("ns:native/ios/Intents").INStartCallCallRecordToCallBackUnsupportedReason.NoMatchingCall; }
declare var INStartCallContactResolutionResult: typeof import("ns:native/ios/Intents").INStartCallContactResolutionResult;
type INStartCallContactResolutionResult = import("ns:native/ios/Intents").INStartCallContactResolutionResult;
declare namespace INStartCallContactResolutionResult { type Initializers = import("ns:native/ios/Intents").INStartCallContactResolutionResult.Initializers; }
declare var INStartCallContactUnsupportedReason: typeof import("ns:native/ios/Intents").INStartCallContactUnsupportedReason;
type INStartCallContactUnsupportedReason = import("ns:native/ios/Intents").INStartCallContactUnsupportedReason;
declare namespace INStartCallContactUnsupportedReason { type NoContactFound = import("ns:native/ios/Intents").INStartCallContactUnsupportedReason.NoContactFound; type MultipleContactsUnsupported = import("ns:native/ios/Intents").INStartCallContactUnsupportedReason.MultipleContactsUnsupported; type NoHandleForLabel = import("ns:native/ios/Intents").INStartCallContactUnsupportedReason.NoHandleForLabel; type InvalidHandle = import("ns:native/ios/Intents").INStartCallContactUnsupportedReason.InvalidHandle; type UnsupportedMmiUssd = import("ns:native/ios/Intents").INStartCallContactUnsupportedReason.UnsupportedMmiUssd; type NoCallHistoryForRedial = import("ns:native/ios/Intents").INStartCallContactUnsupportedReason.NoCallHistoryForRedial; type NoUsableHandleForRedial = import("ns:native/ios/Intents").INStartCallContactUnsupportedReason.NoUsableHandleForRedial; type RequiringInAppAuthentication = import("ns:native/ios/Intents").INStartCallContactUnsupportedReason.RequiringInAppAuthentication; }
declare var INStartCallIntent: typeof import("ns:native/ios/Intents").INStartCallIntent;
type INStartCallIntent = import("ns:native/ios/Intents").INStartCallIntent;
declare namespace INStartCallIntent { type Initializers = import("ns:native/ios/Intents").INStartCallIntent.Initializers; }
declare var INStartCallIntentHandling: typeof import("ns:native/ios/Intents").INStartCallIntentHandling;
type INStartCallIntentHandling = import("ns:native/ios/Intents").INStartCallIntentHandling;
declare var INStartCallIntentIdentifier: typeof import("ns:native/ios/Intents").INStartCallIntentIdentifier;
declare var INStartCallIntentResponse: typeof import("ns:native/ios/Intents").INStartCallIntentResponse;
type INStartCallIntentResponse = import("ns:native/ios/Intents").INStartCallIntentResponse;
declare namespace INStartCallIntentResponse { type Initializers = import("ns:native/ios/Intents").INStartCallIntentResponse.Initializers; }
declare var INStartCallIntentResponseCode: typeof import("ns:native/ios/Intents").INStartCallIntentResponseCode;
type INStartCallIntentResponseCode = import("ns:native/ios/Intents").INStartCallIntentResponseCode;
declare namespace INStartCallIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INStartCallIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INStartCallIntentResponseCode.Ready; type ContinueInApp = import("ns:native/ios/Intents").INStartCallIntentResponseCode.ContinueInApp; type UserConfirmationRequired = import("ns:native/ios/Intents").INStartCallIntentResponseCode.UserConfirmationRequired; type Failure = import("ns:native/ios/Intents").INStartCallIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INStartCallIntentResponseCode.FailureRequiringAppLaunch; type FailureCallingServiceNotAvailable = import("ns:native/ios/Intents").INStartCallIntentResponseCode.FailureCallingServiceNotAvailable; type FailureContactNotSupportedByApp = import("ns:native/ios/Intents").INStartCallIntentResponseCode.FailureContactNotSupportedByApp; type FailureAirplaneModeEnabled = import("ns:native/ios/Intents").INStartCallIntentResponseCode.FailureAirplaneModeEnabled; type FailureUnableToHandOff = import("ns:native/ios/Intents").INStartCallIntentResponseCode.FailureUnableToHandOff; type FailureAppConfigurationRequired = import("ns:native/ios/Intents").INStartCallIntentResponseCode.FailureAppConfigurationRequired; type FailureCallInProgress = import("ns:native/ios/Intents").INStartCallIntentResponseCode.FailureCallInProgress; type FailureCallRinging = import("ns:native/ios/Intents").INStartCallIntentResponseCode.FailureCallRinging; type FailureRequiringInAppAuthentication = import("ns:native/ios/Intents").INStartCallIntentResponseCode.FailureRequiringInAppAuthentication; }
declare var INStartPhotoPlaybackIntent: typeof import("ns:native/ios/Intents").INStartPhotoPlaybackIntent;
type INStartPhotoPlaybackIntent = import("ns:native/ios/Intents").INStartPhotoPlaybackIntent;
declare namespace INStartPhotoPlaybackIntent { type Initializers = import("ns:native/ios/Intents").INStartPhotoPlaybackIntent.Initializers; }
declare var INStartPhotoPlaybackIntentHandling: typeof import("ns:native/ios/Intents").INStartPhotoPlaybackIntentHandling;
type INStartPhotoPlaybackIntentHandling = import("ns:native/ios/Intents").INStartPhotoPlaybackIntentHandling;
declare var INStartPhotoPlaybackIntentIdentifier: typeof import("ns:native/ios/Intents").INStartPhotoPlaybackIntentIdentifier;
declare var INStartPhotoPlaybackIntentResponse: typeof import("ns:native/ios/Intents").INStartPhotoPlaybackIntentResponse;
type INStartPhotoPlaybackIntentResponse = import("ns:native/ios/Intents").INStartPhotoPlaybackIntentResponse;
declare namespace INStartPhotoPlaybackIntentResponse { type Initializers = import("ns:native/ios/Intents").INStartPhotoPlaybackIntentResponse.Initializers; }
declare var INStartPhotoPlaybackIntentResponseCode: typeof import("ns:native/ios/Intents").INStartPhotoPlaybackIntentResponseCode;
type INStartPhotoPlaybackIntentResponseCode = import("ns:native/ios/Intents").INStartPhotoPlaybackIntentResponseCode;
declare namespace INStartPhotoPlaybackIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INStartPhotoPlaybackIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INStartPhotoPlaybackIntentResponseCode.Ready; type ContinueInApp = import("ns:native/ios/Intents").INStartPhotoPlaybackIntentResponseCode.ContinueInApp; type Failure = import("ns:native/ios/Intents").INStartPhotoPlaybackIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INStartPhotoPlaybackIntentResponseCode.FailureRequiringAppLaunch; type FailureAppConfigurationRequired = import("ns:native/ios/Intents").INStartPhotoPlaybackIntentResponseCode.FailureAppConfigurationRequired; }
declare var INStartVideoCallIntent: typeof import("ns:native/ios/Intents").INStartVideoCallIntent;
type INStartVideoCallIntent = import("ns:native/ios/Intents").INStartVideoCallIntent;
declare namespace INStartVideoCallIntent { type Initializers = import("ns:native/ios/Intents").INStartVideoCallIntent.Initializers; }
declare var INStartVideoCallIntentHandling: typeof import("ns:native/ios/Intents").INStartVideoCallIntentHandling;
type INStartVideoCallIntentHandling = import("ns:native/ios/Intents").INStartVideoCallIntentHandling;
declare var INStartVideoCallIntentIdentifier: typeof import("ns:native/ios/Intents").INStartVideoCallIntentIdentifier;
declare var INStartVideoCallIntentResponse: typeof import("ns:native/ios/Intents").INStartVideoCallIntentResponse;
type INStartVideoCallIntentResponse = import("ns:native/ios/Intents").INStartVideoCallIntentResponse;
declare namespace INStartVideoCallIntentResponse { type Initializers = import("ns:native/ios/Intents").INStartVideoCallIntentResponse.Initializers; }
declare var INStartVideoCallIntentResponseCode: typeof import("ns:native/ios/Intents").INStartVideoCallIntentResponseCode;
type INStartVideoCallIntentResponseCode = import("ns:native/ios/Intents").INStartVideoCallIntentResponseCode;
declare namespace INStartVideoCallIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INStartVideoCallIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INStartVideoCallIntentResponseCode.Ready; type ContinueInApp = import("ns:native/ios/Intents").INStartVideoCallIntentResponseCode.ContinueInApp; type Failure = import("ns:native/ios/Intents").INStartVideoCallIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INStartVideoCallIntentResponseCode.FailureRequiringAppLaunch; type FailureAppConfigurationRequired = import("ns:native/ios/Intents").INStartVideoCallIntentResponseCode.FailureAppConfigurationRequired; type FailureCallingServiceNotAvailable = import("ns:native/ios/Intents").INStartVideoCallIntentResponseCode.FailureCallingServiceNotAvailable; type FailureContactNotSupportedByApp = import("ns:native/ios/Intents").INStartVideoCallIntentResponseCode.FailureContactNotSupportedByApp; type FailureInvalidNumber = import("ns:native/ios/Intents").INStartVideoCallIntentResponseCode.FailureInvalidNumber; }
declare var INStartWorkoutIntent: typeof import("ns:native/ios/Intents").INStartWorkoutIntent;
type INStartWorkoutIntent = import("ns:native/ios/Intents").INStartWorkoutIntent;
declare namespace INStartWorkoutIntent { type Initializers = import("ns:native/ios/Intents").INStartWorkoutIntent.Initializers; }
declare var INStartWorkoutIntentHandling: typeof import("ns:native/ios/Intents").INStartWorkoutIntentHandling;
type INStartWorkoutIntentHandling = import("ns:native/ios/Intents").INStartWorkoutIntentHandling;
declare var INStartWorkoutIntentIdentifier: typeof import("ns:native/ios/Intents").INStartWorkoutIntentIdentifier;
declare var INStartWorkoutIntentResponse: typeof import("ns:native/ios/Intents").INStartWorkoutIntentResponse;
type INStartWorkoutIntentResponse = import("ns:native/ios/Intents").INStartWorkoutIntentResponse;
declare namespace INStartWorkoutIntentResponse { type Initializers = import("ns:native/ios/Intents").INStartWorkoutIntentResponse.Initializers; }
declare var INStartWorkoutIntentResponseCode: typeof import("ns:native/ios/Intents").INStartWorkoutIntentResponseCode;
type INStartWorkoutIntentResponseCode = import("ns:native/ios/Intents").INStartWorkoutIntentResponseCode;
declare namespace INStartWorkoutIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INStartWorkoutIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INStartWorkoutIntentResponseCode.Ready; type ContinueInApp = import("ns:native/ios/Intents").INStartWorkoutIntentResponseCode.ContinueInApp; type Failure = import("ns:native/ios/Intents").INStartWorkoutIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INStartWorkoutIntentResponseCode.FailureRequiringAppLaunch; type FailureOngoingWorkout = import("ns:native/ios/Intents").INStartWorkoutIntentResponseCode.FailureOngoingWorkout; type FailureNoMatchingWorkout = import("ns:native/ios/Intents").INStartWorkoutIntentResponseCode.FailureNoMatchingWorkout; type HandleInApp = import("ns:native/ios/Intents").INStartWorkoutIntentResponseCode.HandleInApp; type Success = import("ns:native/ios/Intents").INStartWorkoutIntentResponseCode.Success; }
declare var INSticker: typeof import("ns:native/ios/Intents").INSticker;
type INSticker = import("ns:native/ios/Intents").INSticker;
declare namespace INSticker { type Initializers = import("ns:native/ios/Intents").INSticker.Initializers; }
declare var INStickerType: typeof import("ns:native/ios/Intents").INStickerType;
type INStickerType = import("ns:native/ios/Intents").INStickerType;
declare namespace INStickerType { type Unknown = import("ns:native/ios/Intents").INStickerType.Unknown; type Emoji = import("ns:native/ios/Intents").INStickerType.Emoji; type Generic = import("ns:native/ios/Intents").INStickerType.Generic; }
declare var INStringResolutionResult: typeof import("ns:native/ios/Intents").INStringResolutionResult;
type INStringResolutionResult = import("ns:native/ios/Intents").INStringResolutionResult;
declare namespace INStringResolutionResult { type Initializers = import("ns:native/ios/Intents").INStringResolutionResult.Initializers; }
declare var INTask: typeof import("ns:native/ios/Intents").INTask;
type INTask = import("ns:native/ios/Intents").INTask;
declare namespace INTask { type Initializers = import("ns:native/ios/Intents").INTask.Initializers; }
declare var INTaskList: typeof import("ns:native/ios/Intents").INTaskList;
type INTaskList = import("ns:native/ios/Intents").INTaskList;
declare namespace INTaskList { type Initializers = import("ns:native/ios/Intents").INTaskList.Initializers; }
declare var INTaskListResolutionResult: typeof import("ns:native/ios/Intents").INTaskListResolutionResult;
type INTaskListResolutionResult = import("ns:native/ios/Intents").INTaskListResolutionResult;
declare namespace INTaskListResolutionResult { type Initializers = import("ns:native/ios/Intents").INTaskListResolutionResult.Initializers; }
declare var INTaskPriority: typeof import("ns:native/ios/Intents").INTaskPriority;
type INTaskPriority = import("ns:native/ios/Intents").INTaskPriority;
declare namespace INTaskPriority { type Unknown = import("ns:native/ios/Intents").INTaskPriority.Unknown; type NotFlagged = import("ns:native/ios/Intents").INTaskPriority.NotFlagged; type Flagged = import("ns:native/ios/Intents").INTaskPriority.Flagged; }
declare var INTaskPriorityResolutionResult: typeof import("ns:native/ios/Intents").INTaskPriorityResolutionResult;
type INTaskPriorityResolutionResult = import("ns:native/ios/Intents").INTaskPriorityResolutionResult;
declare namespace INTaskPriorityResolutionResult { type Initializers = import("ns:native/ios/Intents").INTaskPriorityResolutionResult.Initializers; }
declare var INTaskResolutionResult: typeof import("ns:native/ios/Intents").INTaskResolutionResult;
type INTaskResolutionResult = import("ns:native/ios/Intents").INTaskResolutionResult;
declare namespace INTaskResolutionResult { type Initializers = import("ns:native/ios/Intents").INTaskResolutionResult.Initializers; }
declare var INTaskStatus: typeof import("ns:native/ios/Intents").INTaskStatus;
type INTaskStatus = import("ns:native/ios/Intents").INTaskStatus;
declare namespace INTaskStatus { type Unknown = import("ns:native/ios/Intents").INTaskStatus.Unknown; type NotCompleted = import("ns:native/ios/Intents").INTaskStatus.NotCompleted; type Completed = import("ns:native/ios/Intents").INTaskStatus.Completed; }
declare var INTaskStatusResolutionResult: typeof import("ns:native/ios/Intents").INTaskStatusResolutionResult;
type INTaskStatusResolutionResult = import("ns:native/ios/Intents").INTaskStatusResolutionResult;
declare namespace INTaskStatusResolutionResult { type Initializers = import("ns:native/ios/Intents").INTaskStatusResolutionResult.Initializers; }
declare var INTaskType: typeof import("ns:native/ios/Intents").INTaskType;
type INTaskType = import("ns:native/ios/Intents").INTaskType;
declare namespace INTaskType { type Unknown = import("ns:native/ios/Intents").INTaskType.Unknown; type NotCompletable = import("ns:native/ios/Intents").INTaskType.NotCompletable; type Completable = import("ns:native/ios/Intents").INTaskType.Completable; }
declare var INTemperatureResolutionResult: typeof import("ns:native/ios/Intents").INTemperatureResolutionResult;
type INTemperatureResolutionResult = import("ns:native/ios/Intents").INTemperatureResolutionResult;
declare namespace INTemperatureResolutionResult { type Initializers = import("ns:native/ios/Intents").INTemperatureResolutionResult.Initializers; }
declare var INTemporalEventTrigger: typeof import("ns:native/ios/Intents").INTemporalEventTrigger;
type INTemporalEventTrigger = import("ns:native/ios/Intents").INTemporalEventTrigger;
declare namespace INTemporalEventTrigger { type Initializers = import("ns:native/ios/Intents").INTemporalEventTrigger.Initializers; }
declare var INTemporalEventTriggerResolutionResult: typeof import("ns:native/ios/Intents").INTemporalEventTriggerResolutionResult;
type INTemporalEventTriggerResolutionResult = import("ns:native/ios/Intents").INTemporalEventTriggerResolutionResult;
declare namespace INTemporalEventTriggerResolutionResult { type Initializers = import("ns:native/ios/Intents").INTemporalEventTriggerResolutionResult.Initializers; }
declare var INTemporalEventTriggerTypeOptions: typeof import("ns:native/ios/Intents").INTemporalEventTriggerTypeOptions;
type INTemporalEventTriggerTypeOptions = import("ns:native/ios/Intents").INTemporalEventTriggerTypeOptions;
declare namespace INTemporalEventTriggerTypeOptions { type NotScheduled = import("ns:native/ios/Intents").INTemporalEventTriggerTypeOptions.NotScheduled; type ScheduledNonRecurring = import("ns:native/ios/Intents").INTemporalEventTriggerTypeOptions.ScheduledNonRecurring; type ScheduledRecurring = import("ns:native/ios/Intents").INTemporalEventTriggerTypeOptions.ScheduledRecurring; }
declare var INTemporalEventTriggerTypeOptionsResolutionResult: typeof import("ns:native/ios/Intents").INTemporalEventTriggerTypeOptionsResolutionResult;
type INTemporalEventTriggerTypeOptionsResolutionResult = import("ns:native/ios/Intents").INTemporalEventTriggerTypeOptionsResolutionResult;
declare namespace INTemporalEventTriggerTypeOptionsResolutionResult { type Initializers = import("ns:native/ios/Intents").INTemporalEventTriggerTypeOptionsResolutionResult.Initializers; }
declare var INTermsAndConditions: typeof import("ns:native/ios/Intents").INTermsAndConditions;
type INTermsAndConditions = import("ns:native/ios/Intents").INTermsAndConditions;
declare namespace INTermsAndConditions { type Initializers = import("ns:native/ios/Intents").INTermsAndConditions.Initializers; }
declare var INTextNoteContent: typeof import("ns:native/ios/Intents").INTextNoteContent;
type INTextNoteContent = import("ns:native/ios/Intents").INTextNoteContent;
declare namespace INTextNoteContent { type Initializers = import("ns:native/ios/Intents").INTextNoteContent.Initializers; }
declare var INTicketedEvent: typeof import("ns:native/ios/Intents").INTicketedEvent;
type INTicketedEvent = import("ns:native/ios/Intents").INTicketedEvent;
declare namespace INTicketedEvent { type Initializers = import("ns:native/ios/Intents").INTicketedEvent.Initializers; }
declare var INTicketedEventCategory: typeof import("ns:native/ios/Intents").INTicketedEventCategory;
type INTicketedEventCategory = import("ns:native/ios/Intents").INTicketedEventCategory;
declare namespace INTicketedEventCategory { type Unknown = import("ns:native/ios/Intents").INTicketedEventCategory.Unknown; type Movie = import("ns:native/ios/Intents").INTicketedEventCategory.Movie; }
declare var INTicketedEventReservation: typeof import("ns:native/ios/Intents").INTicketedEventReservation;
type INTicketedEventReservation = import("ns:native/ios/Intents").INTicketedEventReservation;
declare namespace INTicketedEventReservation { type Initializers = import("ns:native/ios/Intents").INTicketedEventReservation.Initializers; }
declare var INTimeIntervalResolutionResult: typeof import("ns:native/ios/Intents").INTimeIntervalResolutionResult;
type INTimeIntervalResolutionResult = import("ns:native/ios/Intents").INTimeIntervalResolutionResult;
declare namespace INTimeIntervalResolutionResult { type Initializers = import("ns:native/ios/Intents").INTimeIntervalResolutionResult.Initializers; }
declare var INTrainReservation: typeof import("ns:native/ios/Intents").INTrainReservation;
type INTrainReservation = import("ns:native/ios/Intents").INTrainReservation;
declare namespace INTrainReservation { type Initializers = import("ns:native/ios/Intents").INTrainReservation.Initializers; }
declare var INTrainTrip: typeof import("ns:native/ios/Intents").INTrainTrip;
type INTrainTrip = import("ns:native/ios/Intents").INTrainTrip;
declare namespace INTrainTrip { type Initializers = import("ns:native/ios/Intents").INTrainTrip.Initializers; }
declare var INTransferMoneyIntent: typeof import("ns:native/ios/Intents").INTransferMoneyIntent;
type INTransferMoneyIntent = import("ns:native/ios/Intents").INTransferMoneyIntent;
declare namespace INTransferMoneyIntent { type Initializers = import("ns:native/ios/Intents").INTransferMoneyIntent.Initializers; }
declare var INTransferMoneyIntentHandling: typeof import("ns:native/ios/Intents").INTransferMoneyIntentHandling;
type INTransferMoneyIntentHandling = import("ns:native/ios/Intents").INTransferMoneyIntentHandling;
declare var INTransferMoneyIntentResponse: typeof import("ns:native/ios/Intents").INTransferMoneyIntentResponse;
type INTransferMoneyIntentResponse = import("ns:native/ios/Intents").INTransferMoneyIntentResponse;
declare namespace INTransferMoneyIntentResponse { type Initializers = import("ns:native/ios/Intents").INTransferMoneyIntentResponse.Initializers; }
declare var INTransferMoneyIntentResponseCode: typeof import("ns:native/ios/Intents").INTransferMoneyIntentResponseCode;
type INTransferMoneyIntentResponseCode = import("ns:native/ios/Intents").INTransferMoneyIntentResponseCode;
declare namespace INTransferMoneyIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INTransferMoneyIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INTransferMoneyIntentResponseCode.Ready; type InProgress = import("ns:native/ios/Intents").INTransferMoneyIntentResponseCode.InProgress; type Success = import("ns:native/ios/Intents").INTransferMoneyIntentResponseCode.Success; type Failure = import("ns:native/ios/Intents").INTransferMoneyIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INTransferMoneyIntentResponseCode.FailureRequiringAppLaunch; type FailureCredentialsUnverified = import("ns:native/ios/Intents").INTransferMoneyIntentResponseCode.FailureCredentialsUnverified; type FailureInsufficientFunds = import("ns:native/ios/Intents").INTransferMoneyIntentResponseCode.FailureInsufficientFunds; }
declare var INURLResolutionResult: typeof import("ns:native/ios/Intents").INURLResolutionResult;
type INURLResolutionResult = import("ns:native/ios/Intents").INURLResolutionResult;
declare namespace INURLResolutionResult { type Initializers = import("ns:native/ios/Intents").INURLResolutionResult.Initializers; }
declare var INUnsendMessagesIntent: typeof import("ns:native/ios/Intents").INUnsendMessagesIntent;
type INUnsendMessagesIntent = import("ns:native/ios/Intents").INUnsendMessagesIntent;
declare namespace INUnsendMessagesIntent { type Initializers = import("ns:native/ios/Intents").INUnsendMessagesIntent.Initializers; }
declare var INUnsendMessagesIntentHandling: typeof import("ns:native/ios/Intents").INUnsendMessagesIntentHandling;
type INUnsendMessagesIntentHandling = import("ns:native/ios/Intents").INUnsendMessagesIntentHandling;
declare var INUnsendMessagesIntentResponse: typeof import("ns:native/ios/Intents").INUnsendMessagesIntentResponse;
type INUnsendMessagesIntentResponse = import("ns:native/ios/Intents").INUnsendMessagesIntentResponse;
declare namespace INUnsendMessagesIntentResponse { type Initializers = import("ns:native/ios/Intents").INUnsendMessagesIntentResponse.Initializers; }
declare var INUnsendMessagesIntentResponseCode: typeof import("ns:native/ios/Intents").INUnsendMessagesIntentResponseCode;
type INUnsendMessagesIntentResponseCode = import("ns:native/ios/Intents").INUnsendMessagesIntentResponseCode;
declare namespace INUnsendMessagesIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INUnsendMessagesIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INUnsendMessagesIntentResponseCode.Ready; type InProgress = import("ns:native/ios/Intents").INUnsendMessagesIntentResponseCode.InProgress; type Success = import("ns:native/ios/Intents").INUnsendMessagesIntentResponseCode.Success; type Failure = import("ns:native/ios/Intents").INUnsendMessagesIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INUnsendMessagesIntentResponseCode.FailureRequiringAppLaunch; type FailureMessageNotFound = import("ns:native/ios/Intents").INUnsendMessagesIntentResponseCode.FailureMessageNotFound; type FailurePastUnsendTimeLimit = import("ns:native/ios/Intents").INUnsendMessagesIntentResponseCode.FailurePastUnsendTimeLimit; type FailureMessageTypeUnsupported = import("ns:native/ios/Intents").INUnsendMessagesIntentResponseCode.FailureMessageTypeUnsupported; type FailureUnsupportedOnService = import("ns:native/ios/Intents").INUnsendMessagesIntentResponseCode.FailureUnsupportedOnService; type FailureMessageServiceNotAvailable = import("ns:native/ios/Intents").INUnsendMessagesIntentResponseCode.FailureMessageServiceNotAvailable; type FailureRequiringInAppAuthentication = import("ns:native/ios/Intents").INUnsendMessagesIntentResponseCode.FailureRequiringInAppAuthentication; }
declare var INUpcomingMediaManager: typeof import("ns:native/ios/Intents").INUpcomingMediaManager;
type INUpcomingMediaManager = import("ns:native/ios/Intents").INUpcomingMediaManager;
declare namespace INUpcomingMediaManager { type Initializers = import("ns:native/ios/Intents").INUpcomingMediaManager.Initializers; }
declare var INUpcomingMediaPredictionMode: typeof import("ns:native/ios/Intents").INUpcomingMediaPredictionMode;
type INUpcomingMediaPredictionMode = import("ns:native/ios/Intents").INUpcomingMediaPredictionMode;
declare namespace INUpcomingMediaPredictionMode { type Default = import("ns:native/ios/Intents").INUpcomingMediaPredictionMode.Default; type OnlyPredictSuggestedIntents = import("ns:native/ios/Intents").INUpcomingMediaPredictionMode.OnlyPredictSuggestedIntents; }
declare var INUpdateMediaAffinityIntent: typeof import("ns:native/ios/Intents").INUpdateMediaAffinityIntent;
type INUpdateMediaAffinityIntent = import("ns:native/ios/Intents").INUpdateMediaAffinityIntent;
declare namespace INUpdateMediaAffinityIntent { type Initializers = import("ns:native/ios/Intents").INUpdateMediaAffinityIntent.Initializers; }
declare var INUpdateMediaAffinityIntentHandling: typeof import("ns:native/ios/Intents").INUpdateMediaAffinityIntentHandling;
type INUpdateMediaAffinityIntentHandling = import("ns:native/ios/Intents").INUpdateMediaAffinityIntentHandling;
declare var INUpdateMediaAffinityIntentResponse: typeof import("ns:native/ios/Intents").INUpdateMediaAffinityIntentResponse;
type INUpdateMediaAffinityIntentResponse = import("ns:native/ios/Intents").INUpdateMediaAffinityIntentResponse;
declare namespace INUpdateMediaAffinityIntentResponse { type Initializers = import("ns:native/ios/Intents").INUpdateMediaAffinityIntentResponse.Initializers; }
declare var INUpdateMediaAffinityIntentResponseCode: typeof import("ns:native/ios/Intents").INUpdateMediaAffinityIntentResponseCode;
type INUpdateMediaAffinityIntentResponseCode = import("ns:native/ios/Intents").INUpdateMediaAffinityIntentResponseCode;
declare namespace INUpdateMediaAffinityIntentResponseCode { type Unspecified = import("ns:native/ios/Intents").INUpdateMediaAffinityIntentResponseCode.Unspecified; type Ready = import("ns:native/ios/Intents").INUpdateMediaAffinityIntentResponseCode.Ready; type InProgress = import("ns:native/ios/Intents").INUpdateMediaAffinityIntentResponseCode.InProgress; type Success = import("ns:native/ios/Intents").INUpdateMediaAffinityIntentResponseCode.Success; type Failure = import("ns:native/ios/Intents").INUpdateMediaAffinityIntentResponseCode.Failure; type FailureRequiringAppLaunch = import("ns:native/ios/Intents").INUpdateMediaAffinityIntentResponseCode.FailureRequiringAppLaunch; }
declare var INUpdateMediaAffinityMediaItemResolutionResult: typeof import("ns:native/ios/Intents").INUpdateMediaAffinityMediaItemResolutionResult;
type INUpdateMediaAffinityMediaItemResolutionResult = import("ns:native/ios/Intents").INUpdateMediaAffinityMediaItemResolutionResult;
declare namespace INUpdateMediaAffinityMediaItemResolutionResult { type Initializers = import("ns:native/ios/Intents").INUpdateMediaAffinityMediaItemResolutionResult.Initializers; }
declare var INUpdateMediaAffinityMediaItemUnsupportedReason: typeof import("ns:native/ios/Intents").INUpdateMediaAffinityMediaItemUnsupportedReason;
type INUpdateMediaAffinityMediaItemUnsupportedReason = import("ns:native/ios/Intents").INUpdateMediaAffinityMediaItemUnsupportedReason;
declare namespace INUpdateMediaAffinityMediaItemUnsupportedReason { type LoginRequired = import("ns:native/ios/Intents").INUpdateMediaAffinityMediaItemUnsupportedReason.LoginRequired; type SubscriptionRequired = import("ns:native/ios/Intents").INUpdateMediaAffinityMediaItemUnsupportedReason.SubscriptionRequired; type UnsupportedMediaType = import("ns:native/ios/Intents").INUpdateMediaAffinityMediaItemUnsupportedReason.UnsupportedMediaType; type ExplicitContentSettings = import("ns:native/ios/Intents").INUpdateMediaAffinityMediaItemUnsupportedReason.ExplicitContentSettings; type CellularDataSettings = import("ns:native/ios/Intents").INUpdateMediaAffinityMediaItemUnsupportedReason.CellularDataSettings; type RestrictedContent = import("ns:native/ios/Intents").INUpdateMediaAffinityMediaItemUnsupportedReason.RestrictedContent; type ServiceUnavailable = import("ns:native/ios/Intents").INUpdateMediaAffinityMediaItemUnsupportedReason.ServiceUnavailable; type RegionRestriction = import("ns:native/ios/Intents").INUpdateMediaAffinityMediaItemUnsupportedReason.RegionRestriction; }
declare var INUserContext: typeof import("ns:native/ios/Intents").INUserContext;
type INUserContext = import("ns:native/ios/Intents").INUserContext;
declare namespace INUserContext { type Initializers = import("ns:native/ios/Intents").INUserContext.Initializers; }
declare var INVisualCodeDomainHandling: typeof import("ns:native/ios/Intents").INVisualCodeDomainHandling;
type INVisualCodeDomainHandling = import("ns:native/ios/Intents").INVisualCodeDomainHandling;
declare var INVisualCodeType: typeof import("ns:native/ios/Intents").INVisualCodeType;
type INVisualCodeType = import("ns:native/ios/Intents").INVisualCodeType;
declare namespace INVisualCodeType { type Unknown = import("ns:native/ios/Intents").INVisualCodeType.Unknown; type Contact = import("ns:native/ios/Intents").INVisualCodeType.Contact; type RequestPayment = import("ns:native/ios/Intents").INVisualCodeType.RequestPayment; type SendPayment = import("ns:native/ios/Intents").INVisualCodeType.SendPayment; type Transit = import("ns:native/ios/Intents").INVisualCodeType.Transit; type Bus = import("ns:native/ios/Intents").INVisualCodeType.Bus; type Subway = import("ns:native/ios/Intents").INVisualCodeType.Subway; }
declare var INVisualCodeTypeResolutionResult: typeof import("ns:native/ios/Intents").INVisualCodeTypeResolutionResult;
type INVisualCodeTypeResolutionResult = import("ns:native/ios/Intents").INVisualCodeTypeResolutionResult;
declare namespace INVisualCodeTypeResolutionResult { type Initializers = import("ns:native/ios/Intents").INVisualCodeTypeResolutionResult.Initializers; }
declare var INVocabulary: typeof import("ns:native/ios/Intents").INVocabulary;
type INVocabulary = import("ns:native/ios/Intents").INVocabulary;
declare namespace INVocabulary { type Initializers = import("ns:native/ios/Intents").INVocabulary.Initializers; }
declare var INVocabularyStringType: typeof import("ns:native/ios/Intents").INVocabularyStringType;
type INVocabularyStringType = import("ns:native/ios/Intents").INVocabularyStringType;
declare namespace INVocabularyStringType { type ContactName = import("ns:native/ios/Intents").INVocabularyStringType.ContactName; type ContactGroupName = import("ns:native/ios/Intents").INVocabularyStringType.ContactGroupName; type PhotoTag = import("ns:native/ios/Intents").INVocabularyStringType.PhotoTag; type PhotoAlbumName = import("ns:native/ios/Intents").INVocabularyStringType.PhotoAlbumName; type WorkoutActivityName = import("ns:native/ios/Intents").INVocabularyStringType.WorkoutActivityName; type CarProfileName = import("ns:native/ios/Intents").INVocabularyStringType.CarProfileName; type CarName = import("ns:native/ios/Intents").INVocabularyStringType.CarName; type PaymentsOrganizationName = import("ns:native/ios/Intents").INVocabularyStringType.PaymentsOrganizationName; type PaymentsAccountNickname = import("ns:native/ios/Intents").INVocabularyStringType.PaymentsAccountNickname; type NotebookItemTitle = import("ns:native/ios/Intents").INVocabularyStringType.NotebookItemTitle; type NotebookItemGroupName = import("ns:native/ios/Intents").INVocabularyStringType.NotebookItemGroupName; type MediaPlaylistTitle = import("ns:native/ios/Intents").INVocabularyStringType.MediaPlaylistTitle; type MediaMusicArtistName = import("ns:native/ios/Intents").INVocabularyStringType.MediaMusicArtistName; type MediaAudiobookTitle = import("ns:native/ios/Intents").INVocabularyStringType.MediaAudiobookTitle; type MediaAudiobookAuthorName = import("ns:native/ios/Intents").INVocabularyStringType.MediaAudiobookAuthorName; type MediaShowTitle = import("ns:native/ios/Intents").INVocabularyStringType.MediaShowTitle; }
declare var INVoiceShortcut: typeof import("ns:native/ios/Intents").INVoiceShortcut;
type INVoiceShortcut = import("ns:native/ios/Intents").INVoiceShortcut;
declare namespace INVoiceShortcut { type Initializers = import("ns:native/ios/Intents").INVoiceShortcut.Initializers; }
declare var INVoiceShortcutCenter: typeof import("ns:native/ios/Intents").INVoiceShortcutCenter;
type INVoiceShortcutCenter = import("ns:native/ios/Intents").INVoiceShortcutCenter;
declare namespace INVoiceShortcutCenter { type Initializers = import("ns:native/ios/Intents").INVoiceShortcutCenter.Initializers; }
declare var INVolumeResolutionResult: typeof import("ns:native/ios/Intents").INVolumeResolutionResult;
type INVolumeResolutionResult = import("ns:native/ios/Intents").INVolumeResolutionResult;
declare namespace INVolumeResolutionResult { type Initializers = import("ns:native/ios/Intents").INVolumeResolutionResult.Initializers; }
declare var INWorkoutGoalUnitType: typeof import("ns:native/ios/Intents").INWorkoutGoalUnitType;
type INWorkoutGoalUnitType = import("ns:native/ios/Intents").INWorkoutGoalUnitType;
declare namespace INWorkoutGoalUnitType { type Unknown = import("ns:native/ios/Intents").INWorkoutGoalUnitType.Unknown; type Inch = import("ns:native/ios/Intents").INWorkoutGoalUnitType.Inch; type Meter = import("ns:native/ios/Intents").INWorkoutGoalUnitType.Meter; type Foot = import("ns:native/ios/Intents").INWorkoutGoalUnitType.Foot; type Mile = import("ns:native/ios/Intents").INWorkoutGoalUnitType.Mile; type Yard = import("ns:native/ios/Intents").INWorkoutGoalUnitType.Yard; type Second = import("ns:native/ios/Intents").INWorkoutGoalUnitType.Second; type Minute = import("ns:native/ios/Intents").INWorkoutGoalUnitType.Minute; type Hour = import("ns:native/ios/Intents").INWorkoutGoalUnitType.Hour; type Joule = import("ns:native/ios/Intents").INWorkoutGoalUnitType.Joule; type KiloCalorie = import("ns:native/ios/Intents").INWorkoutGoalUnitType.KiloCalorie; }
declare var INWorkoutGoalUnitTypeResolutionResult: typeof import("ns:native/ios/Intents").INWorkoutGoalUnitTypeResolutionResult;
type INWorkoutGoalUnitTypeResolutionResult = import("ns:native/ios/Intents").INWorkoutGoalUnitTypeResolutionResult;
declare namespace INWorkoutGoalUnitTypeResolutionResult { type Initializers = import("ns:native/ios/Intents").INWorkoutGoalUnitTypeResolutionResult.Initializers; }
declare var INWorkoutLocationType: typeof import("ns:native/ios/Intents").INWorkoutLocationType;
type INWorkoutLocationType = import("ns:native/ios/Intents").INWorkoutLocationType;
declare namespace INWorkoutLocationType { type Unknown = import("ns:native/ios/Intents").INWorkoutLocationType.Unknown; type Outdoor = import("ns:native/ios/Intents").INWorkoutLocationType.Outdoor; type Indoor = import("ns:native/ios/Intents").INWorkoutLocationType.Indoor; }
declare var INWorkoutLocationTypeResolutionResult: typeof import("ns:native/ios/Intents").INWorkoutLocationTypeResolutionResult;
type INWorkoutLocationTypeResolutionResult = import("ns:native/ios/Intents").INWorkoutLocationTypeResolutionResult;
declare namespace INWorkoutLocationTypeResolutionResult { type Initializers = import("ns:native/ios/Intents").INWorkoutLocationTypeResolutionResult.Initializers; }
declare var INWorkoutNameIdentifierCrosstraining: typeof import("ns:native/ios/Intents").INWorkoutNameIdentifierCrosstraining;
declare var INWorkoutNameIdentifierCycle: typeof import("ns:native/ios/Intents").INWorkoutNameIdentifierCycle;
declare var INWorkoutNameIdentifierDance: typeof import("ns:native/ios/Intents").INWorkoutNameIdentifierDance;
declare var INWorkoutNameIdentifierElliptical: typeof import("ns:native/ios/Intents").INWorkoutNameIdentifierElliptical;
declare var INWorkoutNameIdentifierExercise: typeof import("ns:native/ios/Intents").INWorkoutNameIdentifierExercise;
declare var INWorkoutNameIdentifierHighIntensityIntervalTraining: typeof import("ns:native/ios/Intents").INWorkoutNameIdentifierHighIntensityIntervalTraining;
declare var INWorkoutNameIdentifierHike: typeof import("ns:native/ios/Intents").INWorkoutNameIdentifierHike;
declare var INWorkoutNameIdentifierIndoorcycle: typeof import("ns:native/ios/Intents").INWorkoutNameIdentifierIndoorcycle;
declare var INWorkoutNameIdentifierIndoorrun: typeof import("ns:native/ios/Intents").INWorkoutNameIdentifierIndoorrun;
declare var INWorkoutNameIdentifierIndoorwalk: typeof import("ns:native/ios/Intents").INWorkoutNameIdentifierIndoorwalk;
declare var INWorkoutNameIdentifierMove: typeof import("ns:native/ios/Intents").INWorkoutNameIdentifierMove;
declare var INWorkoutNameIdentifierOther: typeof import("ns:native/ios/Intents").INWorkoutNameIdentifierOther;
declare var INWorkoutNameIdentifierRower: typeof import("ns:native/ios/Intents").INWorkoutNameIdentifierRower;
declare var INWorkoutNameIdentifierRun: typeof import("ns:native/ios/Intents").INWorkoutNameIdentifierRun;
declare var INWorkoutNameIdentifierSit: typeof import("ns:native/ios/Intents").INWorkoutNameIdentifierSit;
declare var INWorkoutNameIdentifierStairs: typeof import("ns:native/ios/Intents").INWorkoutNameIdentifierStairs;
declare var INWorkoutNameIdentifierStand: typeof import("ns:native/ios/Intents").INWorkoutNameIdentifierStand;
declare var INWorkoutNameIdentifierSteps: typeof import("ns:native/ios/Intents").INWorkoutNameIdentifierSteps;
declare var INWorkoutNameIdentifierSwim: typeof import("ns:native/ios/Intents").INWorkoutNameIdentifierSwim;
declare var INWorkoutNameIdentifierWalk: typeof import("ns:native/ios/Intents").INWorkoutNameIdentifierWalk;
declare var INWorkoutNameIdentifierYoga: typeof import("ns:native/ios/Intents").INWorkoutNameIdentifierYoga;
declare var INWorkoutsDomainHandling: typeof import("ns:native/ios/Intents").INWorkoutsDomainHandling;
type INWorkoutsDomainHandling = import("ns:native/ios/Intents").INWorkoutsDomainHandling;
declare var IntentsVersionNumber: typeof import("ns:native/ios/Intents").IntentsVersionNumber;
declare var IntentsVersionString: typeof import("ns:native/ios/Intents").IntentsVersionString;

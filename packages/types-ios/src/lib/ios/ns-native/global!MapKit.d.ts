/// <reference path="./ns!MapKit.d.ts" />
/// <reference path="./global!UIKit.d.ts" />
declare var MKAddress: typeof import("ns:native/ios/MapKit").MKAddress;
type MKAddress = import("ns:native/ios/MapKit").MKAddress;
declare namespace MKAddress { type Initializers = import("ns:native/ios/MapKit").MKAddress.Initializers; }
declare var MKAddressFilter: typeof import("ns:native/ios/MapKit").MKAddressFilter;
type MKAddressFilter = import("ns:native/ios/MapKit").MKAddressFilter;
declare namespace MKAddressFilter { type Initializers = import("ns:native/ios/MapKit").MKAddressFilter.Initializers; }
declare var MKAddressFilterOption: typeof import("ns:native/ios/MapKit").MKAddressFilterOption;
type MKAddressFilterOption = import("ns:native/ios/MapKit").MKAddressFilterOption;
declare namespace MKAddressFilterOption { type Country = import("ns:native/ios/MapKit").MKAddressFilterOption.Country; type AdministrativeArea = import("ns:native/ios/MapKit").MKAddressFilterOption.AdministrativeArea; type SubAdministrativeArea = import("ns:native/ios/MapKit").MKAddressFilterOption.SubAdministrativeArea; type Locality = import("ns:native/ios/MapKit").MKAddressFilterOption.Locality; type SubLocality = import("ns:native/ios/MapKit").MKAddressFilterOption.SubLocality; type PostalCode = import("ns:native/ios/MapKit").MKAddressFilterOption.PostalCode; }
declare var MKAddressRepresentations: typeof import("ns:native/ios/MapKit").MKAddressRepresentations;
type MKAddressRepresentations = import("ns:native/ios/MapKit").MKAddressRepresentations;
declare namespace MKAddressRepresentations { type Initializers = import("ns:native/ios/MapKit").MKAddressRepresentations.Initializers; }
declare var MKAddressRepresentationsContextStyle: typeof import("ns:native/ios/MapKit").MKAddressRepresentationsContextStyle;
type MKAddressRepresentationsContextStyle = import("ns:native/ios/MapKit").MKAddressRepresentationsContextStyle;
declare namespace MKAddressRepresentationsContextStyle { type Automatic = import("ns:native/ios/MapKit").MKAddressRepresentationsContextStyle.Automatic; type Short = import("ns:native/ios/MapKit").MKAddressRepresentationsContextStyle.Short; type Full = import("ns:native/ios/MapKit").MKAddressRepresentationsContextStyle.Full; }
declare var MKAnnotation: typeof import("ns:native/ios/MapKit").MKAnnotation;
type MKAnnotation = import("ns:native/ios/MapKit").MKAnnotation;
declare var MKAnnotationCalloutInfoDidChangeNotification: typeof import("ns:native/ios/MapKit").MKAnnotationCalloutInfoDidChangeNotification;
declare var MKAnnotationView: typeof import("ns:native/ios/MapKit").MKAnnotationView;
type MKAnnotationView = import("ns:native/ios/MapKit").MKAnnotationView;
declare namespace MKAnnotationView { type Initializers = import("ns:native/ios/MapKit").MKAnnotationView.Initializers; }
declare var MKAnnotationViewCollisionMode: typeof import("ns:native/ios/MapKit").MKAnnotationViewCollisionMode;
type MKAnnotationViewCollisionMode = import("ns:native/ios/MapKit").MKAnnotationViewCollisionMode;
declare namespace MKAnnotationViewCollisionMode { type Rectangle = import("ns:native/ios/MapKit").MKAnnotationViewCollisionMode.Rectangle; type Circle = import("ns:native/ios/MapKit").MKAnnotationViewCollisionMode.Circle; type None = import("ns:native/ios/MapKit").MKAnnotationViewCollisionMode.None; }
declare var MKAnnotationViewDragState: typeof import("ns:native/ios/MapKit").MKAnnotationViewDragState;
type MKAnnotationViewDragState = import("ns:native/ios/MapKit").MKAnnotationViewDragState;
declare namespace MKAnnotationViewDragState { type None = import("ns:native/ios/MapKit").MKAnnotationViewDragState.None; type Starting = import("ns:native/ios/MapKit").MKAnnotationViewDragState.Starting; type Dragging = import("ns:native/ios/MapKit").MKAnnotationViewDragState.Dragging; type Canceling = import("ns:native/ios/MapKit").MKAnnotationViewDragState.Canceling; type Ending = import("ns:native/ios/MapKit").MKAnnotationViewDragState.Ending; }
declare var MKAnnotationViewZPriorityDefaultSelected: typeof import("ns:native/ios/MapKit").MKAnnotationViewZPriorityDefaultSelected;
declare var MKAnnotationViewZPriorityDefaultUnselected: typeof import("ns:native/ios/MapKit").MKAnnotationViewZPriorityDefaultUnselected;
declare var MKAnnotationViewZPriorityMax: typeof import("ns:native/ios/MapKit").MKAnnotationViewZPriorityMax;
declare var MKAnnotationViewZPriorityMin: typeof import("ns:native/ios/MapKit").MKAnnotationViewZPriorityMin;
declare var MKCircle: typeof import("ns:native/ios/MapKit").MKCircle;
type MKCircle = import("ns:native/ios/MapKit").MKCircle;
declare namespace MKCircle { type Initializers = import("ns:native/ios/MapKit").MKCircle.Initializers; }
declare var MKCircleRenderer: typeof import("ns:native/ios/MapKit").MKCircleRenderer;
type MKCircleRenderer = import("ns:native/ios/MapKit").MKCircleRenderer;
declare namespace MKCircleRenderer { type Initializers = import("ns:native/ios/MapKit").MKCircleRenderer.Initializers; }
declare var MKCircleView: typeof import("ns:native/ios/MapKit").MKCircleView;
type MKCircleView = import("ns:native/ios/MapKit").MKCircleView;
declare namespace MKCircleView { type Initializers = import("ns:native/ios/MapKit").MKCircleView.Initializers; }
declare var MKClusterAnnotation: typeof import("ns:native/ios/MapKit").MKClusterAnnotation;
type MKClusterAnnotation = import("ns:native/ios/MapKit").MKClusterAnnotation;
declare namespace MKClusterAnnotation { type Initializers = import("ns:native/ios/MapKit").MKClusterAnnotation.Initializers; }
declare var MKCompassButton: typeof import("ns:native/ios/MapKit").MKCompassButton;
type MKCompassButton = import("ns:native/ios/MapKit").MKCompassButton;
declare namespace MKCompassButton { type Initializers = import("ns:native/ios/MapKit").MKCompassButton.Initializers; }
declare function MKCoordinateForMapPoint(...args: Parameters<typeof import("ns:native/ios/MapKit").MKCoordinateForMapPoint>): ReturnType<typeof import("ns:native/ios/MapKit").MKCoordinateForMapPoint>;
declare var MKCoordinateRegion: typeof import("ns:native/ios/MapKit").MKCoordinateRegion;
type MKCoordinateRegion = import("ns:native/ios/MapKit").MKCoordinateRegion;
declare function MKCoordinateRegionForMapRect(...args: Parameters<typeof import("ns:native/ios/MapKit").MKCoordinateRegionForMapRect>): ReturnType<typeof import("ns:native/ios/MapKit").MKCoordinateRegionForMapRect>;
declare function MKCoordinateRegionMakeWithDistance(...args: Parameters<typeof import("ns:native/ios/MapKit").MKCoordinateRegionMakeWithDistance>): ReturnType<typeof import("ns:native/ios/MapKit").MKCoordinateRegionMakeWithDistance>;
declare var MKCoordinateSpan: typeof import("ns:native/ios/MapKit").MKCoordinateSpan;
type MKCoordinateSpan = import("ns:native/ios/MapKit").MKCoordinateSpan;
declare var MKDirections: typeof import("ns:native/ios/MapKit").MKDirections;
type MKDirections = import("ns:native/ios/MapKit").MKDirections;
declare namespace MKDirections { type Initializers = import("ns:native/ios/MapKit").MKDirections.Initializers; }
declare var MKDirectionsRequest: typeof import("ns:native/ios/MapKit").MKDirectionsRequest;
type MKDirectionsRequest = import("ns:native/ios/MapKit").MKDirectionsRequest;
declare namespace MKDirectionsRequest { type Initializers = import("ns:native/ios/MapKit").MKDirectionsRequest.Initializers; }
declare var MKDirectionsResponse: typeof import("ns:native/ios/MapKit").MKDirectionsResponse;
type MKDirectionsResponse = import("ns:native/ios/MapKit").MKDirectionsResponse;
declare namespace MKDirectionsResponse { type Initializers = import("ns:native/ios/MapKit").MKDirectionsResponse.Initializers; }
declare var MKDirectionsRoutePreference: typeof import("ns:native/ios/MapKit").MKDirectionsRoutePreference;
type MKDirectionsRoutePreference = import("ns:native/ios/MapKit").MKDirectionsRoutePreference;
declare namespace MKDirectionsRoutePreference { type Any = import("ns:native/ios/MapKit").MKDirectionsRoutePreference.Any; type Avoid = import("ns:native/ios/MapKit").MKDirectionsRoutePreference.Avoid; }
declare var MKDirectionsTransportType: typeof import("ns:native/ios/MapKit").MKDirectionsTransportType;
type MKDirectionsTransportType = import("ns:native/ios/MapKit").MKDirectionsTransportType;
declare namespace MKDirectionsTransportType { type Automobile = import("ns:native/ios/MapKit").MKDirectionsTransportType.Automobile; type Walking = import("ns:native/ios/MapKit").MKDirectionsTransportType.Walking; type Transit = import("ns:native/ios/MapKit").MKDirectionsTransportType.Transit; type Cycling = import("ns:native/ios/MapKit").MKDirectionsTransportType.Cycling; type Any = import("ns:native/ios/MapKit").MKDirectionsTransportType.Any; }
declare var MKDistanceFormatter: typeof import("ns:native/ios/MapKit").MKDistanceFormatter;
type MKDistanceFormatter = import("ns:native/ios/MapKit").MKDistanceFormatter;
declare namespace MKDistanceFormatter { type Initializers = import("ns:native/ios/MapKit").MKDistanceFormatter.Initializers; }
declare var MKDistanceFormatterUnitStyle: typeof import("ns:native/ios/MapKit").MKDistanceFormatterUnitStyle;
type MKDistanceFormatterUnitStyle = import("ns:native/ios/MapKit").MKDistanceFormatterUnitStyle;
declare namespace MKDistanceFormatterUnitStyle { type Default = import("ns:native/ios/MapKit").MKDistanceFormatterUnitStyle.Default; type Abbreviated = import("ns:native/ios/MapKit").MKDistanceFormatterUnitStyle.Abbreviated; type Full = import("ns:native/ios/MapKit").MKDistanceFormatterUnitStyle.Full; }
declare var MKDistanceFormatterUnits: typeof import("ns:native/ios/MapKit").MKDistanceFormatterUnits;
type MKDistanceFormatterUnits = import("ns:native/ios/MapKit").MKDistanceFormatterUnits;
declare namespace MKDistanceFormatterUnits { type Default = import("ns:native/ios/MapKit").MKDistanceFormatterUnits.Default; type Metric = import("ns:native/ios/MapKit").MKDistanceFormatterUnits.Metric; type Imperial = import("ns:native/ios/MapKit").MKDistanceFormatterUnits.Imperial; type ImperialWithYards = import("ns:native/ios/MapKit").MKDistanceFormatterUnits.ImperialWithYards; }
declare var MKETAResponse: typeof import("ns:native/ios/MapKit").MKETAResponse;
type MKETAResponse = import("ns:native/ios/MapKit").MKETAResponse;
declare namespace MKETAResponse { type Initializers = import("ns:native/ios/MapKit").MKETAResponse.Initializers; }
declare var MKErrorCode: typeof import("ns:native/ios/MapKit").MKErrorCode;
type MKErrorCode = import("ns:native/ios/MapKit").MKErrorCode;
declare namespace MKErrorCode { type Unknown = import("ns:native/ios/MapKit").MKErrorCode.Unknown; type ServerFailure = import("ns:native/ios/MapKit").MKErrorCode.ServerFailure; type LoadingThrottled = import("ns:native/ios/MapKit").MKErrorCode.LoadingThrottled; type PlacemarkNotFound = import("ns:native/ios/MapKit").MKErrorCode.PlacemarkNotFound; type DirectionsNotFound = import("ns:native/ios/MapKit").MKErrorCode.DirectionsNotFound; type DecodingFailed = import("ns:native/ios/MapKit").MKErrorCode.DecodingFailed; }
declare var MKErrorDomain: typeof import("ns:native/ios/MapKit").MKErrorDomain;
declare var MKFeatureDisplayPriorityDefaultHigh: typeof import("ns:native/ios/MapKit").MKFeatureDisplayPriorityDefaultHigh;
declare var MKFeatureDisplayPriorityDefaultLow: typeof import("ns:native/ios/MapKit").MKFeatureDisplayPriorityDefaultLow;
declare var MKFeatureDisplayPriorityRequired: typeof import("ns:native/ios/MapKit").MKFeatureDisplayPriorityRequired;
declare var MKFeatureVisibility: typeof import("ns:native/ios/MapKit").MKFeatureVisibility;
type MKFeatureVisibility = import("ns:native/ios/MapKit").MKFeatureVisibility;
declare namespace MKFeatureVisibility { type Adaptive = import("ns:native/ios/MapKit").MKFeatureVisibility.Adaptive; type Hidden = import("ns:native/ios/MapKit").MKFeatureVisibility.Hidden; type Visible = import("ns:native/ios/MapKit").MKFeatureVisibility.Visible; }
declare var MKGeoJSONDecoder: typeof import("ns:native/ios/MapKit").MKGeoJSONDecoder;
type MKGeoJSONDecoder = import("ns:native/ios/MapKit").MKGeoJSONDecoder;
declare namespace MKGeoJSONDecoder { type Initializers = import("ns:native/ios/MapKit").MKGeoJSONDecoder.Initializers; }
declare var MKGeoJSONFeature: typeof import("ns:native/ios/MapKit").MKGeoJSONFeature;
type MKGeoJSONFeature = import("ns:native/ios/MapKit").MKGeoJSONFeature;
declare namespace MKGeoJSONFeature { type Initializers = import("ns:native/ios/MapKit").MKGeoJSONFeature.Initializers; }
declare var MKGeoJSONObject: typeof import("ns:native/ios/MapKit").MKGeoJSONObject;
type MKGeoJSONObject = import("ns:native/ios/MapKit").MKGeoJSONObject;
declare var MKGeocodingRequest: typeof import("ns:native/ios/MapKit").MKGeocodingRequest;
type MKGeocodingRequest = import("ns:native/ios/MapKit").MKGeocodingRequest;
declare namespace MKGeocodingRequest { type Initializers = import("ns:native/ios/MapKit").MKGeocodingRequest.Initializers; }
declare var MKGeodesicPolyline: typeof import("ns:native/ios/MapKit").MKGeodesicPolyline;
type MKGeodesicPolyline = import("ns:native/ios/MapKit").MKGeodesicPolyline;
declare namespace MKGeodesicPolyline { type Initializers = import("ns:native/ios/MapKit").MKGeodesicPolyline.Initializers; }
declare var MKGradientPolylineRenderer: typeof import("ns:native/ios/MapKit").MKGradientPolylineRenderer;
type MKGradientPolylineRenderer = import("ns:native/ios/MapKit").MKGradientPolylineRenderer;
declare namespace MKGradientPolylineRenderer { type Initializers = import("ns:native/ios/MapKit").MKGradientPolylineRenderer.Initializers; }
declare var MKHybridMapConfiguration: typeof import("ns:native/ios/MapKit").MKHybridMapConfiguration;
type MKHybridMapConfiguration = import("ns:native/ios/MapKit").MKHybridMapConfiguration;
declare namespace MKHybridMapConfiguration { type Initializers = import("ns:native/ios/MapKit").MKHybridMapConfiguration.Initializers; }
declare var MKIconStyle: typeof import("ns:native/ios/MapKit").MKIconStyle;
type MKIconStyle = import("ns:native/ios/MapKit").MKIconStyle;
declare namespace MKIconStyle { type Initializers = import("ns:native/ios/MapKit").MKIconStyle.Initializers; }
declare var MKImageryMapConfiguration: typeof import("ns:native/ios/MapKit").MKImageryMapConfiguration;
type MKImageryMapConfiguration = import("ns:native/ios/MapKit").MKImageryMapConfiguration;
declare namespace MKImageryMapConfiguration { type Initializers = import("ns:native/ios/MapKit").MKImageryMapConfiguration.Initializers; }
declare var MKLaunchOptionsCameraKey: typeof import("ns:native/ios/MapKit").MKLaunchOptionsCameraKey;
declare var MKLaunchOptionsDirectionsModeCycling: typeof import("ns:native/ios/MapKit").MKLaunchOptionsDirectionsModeCycling;
declare var MKLaunchOptionsDirectionsModeDefault: typeof import("ns:native/ios/MapKit").MKLaunchOptionsDirectionsModeDefault;
declare var MKLaunchOptionsDirectionsModeDriving: typeof import("ns:native/ios/MapKit").MKLaunchOptionsDirectionsModeDriving;
declare var MKLaunchOptionsDirectionsModeKey: typeof import("ns:native/ios/MapKit").MKLaunchOptionsDirectionsModeKey;
declare var MKLaunchOptionsDirectionsModeTransit: typeof import("ns:native/ios/MapKit").MKLaunchOptionsDirectionsModeTransit;
declare var MKLaunchOptionsDirectionsModeWalking: typeof import("ns:native/ios/MapKit").MKLaunchOptionsDirectionsModeWalking;
declare var MKLaunchOptionsMapCenterKey: typeof import("ns:native/ios/MapKit").MKLaunchOptionsMapCenterKey;
declare var MKLaunchOptionsMapSpanKey: typeof import("ns:native/ios/MapKit").MKLaunchOptionsMapSpanKey;
declare var MKLaunchOptionsMapTypeKey: typeof import("ns:native/ios/MapKit").MKLaunchOptionsMapTypeKey;
declare var MKLaunchOptionsShowsTrafficKey: typeof import("ns:native/ios/MapKit").MKLaunchOptionsShowsTrafficKey;
declare var MKLocalPointsOfInterestRequest: typeof import("ns:native/ios/MapKit").MKLocalPointsOfInterestRequest;
type MKLocalPointsOfInterestRequest = import("ns:native/ios/MapKit").MKLocalPointsOfInterestRequest;
declare namespace MKLocalPointsOfInterestRequest { type Initializers = import("ns:native/ios/MapKit").MKLocalPointsOfInterestRequest.Initializers; }
declare var MKLocalSearch: typeof import("ns:native/ios/MapKit").MKLocalSearch;
type MKLocalSearch = import("ns:native/ios/MapKit").MKLocalSearch;
declare namespace MKLocalSearch { type Initializers = import("ns:native/ios/MapKit").MKLocalSearch.Initializers; }
declare var MKLocalSearchCompleter: typeof import("ns:native/ios/MapKit").MKLocalSearchCompleter;
type MKLocalSearchCompleter = import("ns:native/ios/MapKit").MKLocalSearchCompleter;
declare namespace MKLocalSearchCompleter { type Initializers = import("ns:native/ios/MapKit").MKLocalSearchCompleter.Initializers; }
declare var MKLocalSearchCompleterDelegate: typeof import("ns:native/ios/MapKit").MKLocalSearchCompleterDelegate;
type MKLocalSearchCompleterDelegate = import("ns:native/ios/MapKit").MKLocalSearchCompleterDelegate;
declare var MKLocalSearchCompleterResultType: typeof import("ns:native/ios/MapKit").MKLocalSearchCompleterResultType;
type MKLocalSearchCompleterResultType = import("ns:native/ios/MapKit").MKLocalSearchCompleterResultType;
declare namespace MKLocalSearchCompleterResultType { type Address = import("ns:native/ios/MapKit").MKLocalSearchCompleterResultType.Address; type PointOfInterest = import("ns:native/ios/MapKit").MKLocalSearchCompleterResultType.PointOfInterest; type Query = import("ns:native/ios/MapKit").MKLocalSearchCompleterResultType.Query; type PhysicalFeature = import("ns:native/ios/MapKit").MKLocalSearchCompleterResultType.PhysicalFeature; }
declare var MKLocalSearchCompletion: typeof import("ns:native/ios/MapKit").MKLocalSearchCompletion;
type MKLocalSearchCompletion = import("ns:native/ios/MapKit").MKLocalSearchCompletion;
declare namespace MKLocalSearchCompletion { type Initializers = import("ns:native/ios/MapKit").MKLocalSearchCompletion.Initializers; }
declare var MKLocalSearchRegionPriority: typeof import("ns:native/ios/MapKit").MKLocalSearchRegionPriority;
type MKLocalSearchRegionPriority = import("ns:native/ios/MapKit").MKLocalSearchRegionPriority;
declare namespace MKLocalSearchRegionPriority { type Default = import("ns:native/ios/MapKit").MKLocalSearchRegionPriority.Default; type Required = import("ns:native/ios/MapKit").MKLocalSearchRegionPriority.Required; }
declare var MKLocalSearchRequest: typeof import("ns:native/ios/MapKit").MKLocalSearchRequest;
type MKLocalSearchRequest = import("ns:native/ios/MapKit").MKLocalSearchRequest;
declare namespace MKLocalSearchRequest { type Initializers = import("ns:native/ios/MapKit").MKLocalSearchRequest.Initializers; }
declare var MKLocalSearchResponse: typeof import("ns:native/ios/MapKit").MKLocalSearchResponse;
type MKLocalSearchResponse = import("ns:native/ios/MapKit").MKLocalSearchResponse;
declare namespace MKLocalSearchResponse { type Initializers = import("ns:native/ios/MapKit").MKLocalSearchResponse.Initializers; }
declare var MKLocalSearchResultType: typeof import("ns:native/ios/MapKit").MKLocalSearchResultType;
type MKLocalSearchResultType = import("ns:native/ios/MapKit").MKLocalSearchResultType;
declare namespace MKLocalSearchResultType { type Address = import("ns:native/ios/MapKit").MKLocalSearchResultType.Address; type PointOfInterest = import("ns:native/ios/MapKit").MKLocalSearchResultType.PointOfInterest; type PhysicalFeature = import("ns:native/ios/MapKit").MKLocalSearchResultType.PhysicalFeature; }
declare var MKLookAroundBadgePosition: typeof import("ns:native/ios/MapKit").MKLookAroundBadgePosition;
type MKLookAroundBadgePosition = import("ns:native/ios/MapKit").MKLookAroundBadgePosition;
declare namespace MKLookAroundBadgePosition { type TopLeading = import("ns:native/ios/MapKit").MKLookAroundBadgePosition.TopLeading; type TopTrailing = import("ns:native/ios/MapKit").MKLookAroundBadgePosition.TopTrailing; type BottomTrailing = import("ns:native/ios/MapKit").MKLookAroundBadgePosition.BottomTrailing; }
declare var MKLookAroundScene: typeof import("ns:native/ios/MapKit").MKLookAroundScene;
type MKLookAroundScene = import("ns:native/ios/MapKit").MKLookAroundScene;
declare namespace MKLookAroundScene { type Initializers = import("ns:native/ios/MapKit").MKLookAroundScene.Initializers; }
declare var MKLookAroundSceneRequest: typeof import("ns:native/ios/MapKit").MKLookAroundSceneRequest;
type MKLookAroundSceneRequest = import("ns:native/ios/MapKit").MKLookAroundSceneRequest;
declare namespace MKLookAroundSceneRequest { type Initializers = import("ns:native/ios/MapKit").MKLookAroundSceneRequest.Initializers; }
declare var MKLookAroundSnapshot: typeof import("ns:native/ios/MapKit").MKLookAroundSnapshot;
type MKLookAroundSnapshot = import("ns:native/ios/MapKit").MKLookAroundSnapshot;
declare namespace MKLookAroundSnapshot { type Initializers = import("ns:native/ios/MapKit").MKLookAroundSnapshot.Initializers; }
declare var MKLookAroundSnapshotOptions: typeof import("ns:native/ios/MapKit").MKLookAroundSnapshotOptions;
type MKLookAroundSnapshotOptions = import("ns:native/ios/MapKit").MKLookAroundSnapshotOptions;
declare namespace MKLookAroundSnapshotOptions { type Initializers = import("ns:native/ios/MapKit").MKLookAroundSnapshotOptions.Initializers; }
declare var MKLookAroundSnapshotter: typeof import("ns:native/ios/MapKit").MKLookAroundSnapshotter;
type MKLookAroundSnapshotter = import("ns:native/ios/MapKit").MKLookAroundSnapshotter;
declare namespace MKLookAroundSnapshotter { type Initializers = import("ns:native/ios/MapKit").MKLookAroundSnapshotter.Initializers; }
declare var MKLookAroundViewController: typeof import("ns:native/ios/MapKit").MKLookAroundViewController;
type MKLookAroundViewController = import("ns:native/ios/MapKit").MKLookAroundViewController;
declare namespace MKLookAroundViewController { type Initializers = import("ns:native/ios/MapKit").MKLookAroundViewController.Initializers; }
declare var MKLookAroundViewControllerDelegate: typeof import("ns:native/ios/MapKit").MKLookAroundViewControllerDelegate;
type MKLookAroundViewControllerDelegate = import("ns:native/ios/MapKit").MKLookAroundViewControllerDelegate;
declare var MKMapCamera: typeof import("ns:native/ios/MapKit").MKMapCamera;
type MKMapCamera = import("ns:native/ios/MapKit").MKMapCamera;
declare namespace MKMapCamera { type Initializers = import("ns:native/ios/MapKit").MKMapCamera.Initializers; }
declare var MKMapCameraBoundary: typeof import("ns:native/ios/MapKit").MKMapCameraBoundary;
type MKMapCameraBoundary = import("ns:native/ios/MapKit").MKMapCameraBoundary;
declare namespace MKMapCameraBoundary { type Initializers = import("ns:native/ios/MapKit").MKMapCameraBoundary.Initializers; }
declare var MKMapCameraZoomDefault: typeof import("ns:native/ios/MapKit").MKMapCameraZoomDefault;
declare var MKMapCameraZoomRange: typeof import("ns:native/ios/MapKit").MKMapCameraZoomRange;
type MKMapCameraZoomRange = import("ns:native/ios/MapKit").MKMapCameraZoomRange;
declare namespace MKMapCameraZoomRange { type Initializers = import("ns:native/ios/MapKit").MKMapCameraZoomRange.Initializers; }
declare var MKMapConfiguration: typeof import("ns:native/ios/MapKit").MKMapConfiguration;
type MKMapConfiguration = import("ns:native/ios/MapKit").MKMapConfiguration;
declare namespace MKMapConfiguration { type Initializers = import("ns:native/ios/MapKit").MKMapConfiguration.Initializers; }
declare var MKMapElevationStyle: typeof import("ns:native/ios/MapKit").MKMapElevationStyle;
type MKMapElevationStyle = import("ns:native/ios/MapKit").MKMapElevationStyle;
declare namespace MKMapElevationStyle { type Flat = import("ns:native/ios/MapKit").MKMapElevationStyle.Flat; type Realistic = import("ns:native/ios/MapKit").MKMapElevationStyle.Realistic; }
declare var MKMapFeatureAnnotation: typeof import("ns:native/ios/MapKit").MKMapFeatureAnnotation;
type MKMapFeatureAnnotation = import("ns:native/ios/MapKit").MKMapFeatureAnnotation;
declare namespace MKMapFeatureAnnotation { type Initializers = import("ns:native/ios/MapKit").MKMapFeatureAnnotation.Initializers; }
declare var MKMapFeatureOptions: typeof import("ns:native/ios/MapKit").MKMapFeatureOptions;
type MKMapFeatureOptions = import("ns:native/ios/MapKit").MKMapFeatureOptions;
declare namespace MKMapFeatureOptions { type PointsOfInterest = import("ns:native/ios/MapKit").MKMapFeatureOptions.PointsOfInterest; type Territories = import("ns:native/ios/MapKit").MKMapFeatureOptions.Territories; type PhysicalFeatures = import("ns:native/ios/MapKit").MKMapFeatureOptions.PhysicalFeatures; }
declare var MKMapFeatureType: typeof import("ns:native/ios/MapKit").MKMapFeatureType;
type MKMapFeatureType = import("ns:native/ios/MapKit").MKMapFeatureType;
declare namespace MKMapFeatureType { type PointOfInterest = import("ns:native/ios/MapKit").MKMapFeatureType.PointOfInterest; type Territory = import("ns:native/ios/MapKit").MKMapFeatureType.Territory; type PhysicalFeature = import("ns:native/ios/MapKit").MKMapFeatureType.PhysicalFeature; }
declare var MKMapItem: typeof import("ns:native/ios/MapKit").MKMapItem;
type MKMapItem = import("ns:native/ios/MapKit").MKMapItem;
declare namespace MKMapItem { type Initializers = import("ns:native/ios/MapKit").MKMapItem.Initializers; }
declare var MKMapItemAnnotation: typeof import("ns:native/ios/MapKit").MKMapItemAnnotation;
type MKMapItemAnnotation = import("ns:native/ios/MapKit").MKMapItemAnnotation;
declare namespace MKMapItemAnnotation { type Initializers = import("ns:native/ios/MapKit").MKMapItemAnnotation.Initializers; }
declare var MKMapItemDetailSelectionAccessoryCalloutStyle: typeof import("ns:native/ios/MapKit").MKMapItemDetailSelectionAccessoryCalloutStyle;
type MKMapItemDetailSelectionAccessoryCalloutStyle = import("ns:native/ios/MapKit").MKMapItemDetailSelectionAccessoryCalloutStyle;
declare namespace MKMapItemDetailSelectionAccessoryCalloutStyle { type Automatic = import("ns:native/ios/MapKit").MKMapItemDetailSelectionAccessoryCalloutStyle.Automatic; type Full = import("ns:native/ios/MapKit").MKMapItemDetailSelectionAccessoryCalloutStyle.Full; type Compact = import("ns:native/ios/MapKit").MKMapItemDetailSelectionAccessoryCalloutStyle.Compact; }
declare var MKMapItemDetailSelectionAccessoryPresentationStyle: typeof import("ns:native/ios/MapKit").MKMapItemDetailSelectionAccessoryPresentationStyle;
type MKMapItemDetailSelectionAccessoryPresentationStyle = import("ns:native/ios/MapKit").MKMapItemDetailSelectionAccessoryPresentationStyle;
declare namespace MKMapItemDetailSelectionAccessoryPresentationStyle { type Initializers = import("ns:native/ios/MapKit").MKMapItemDetailSelectionAccessoryPresentationStyle.Initializers; }
declare var MKMapItemDetailViewController: typeof import("ns:native/ios/MapKit").MKMapItemDetailViewController;
type MKMapItemDetailViewController = import("ns:native/ios/MapKit").MKMapItemDetailViewController;
declare namespace MKMapItemDetailViewController { type Initializers = import("ns:native/ios/MapKit").MKMapItemDetailViewController.Initializers; }
declare var MKMapItemDetailViewControllerDelegate: typeof import("ns:native/ios/MapKit").MKMapItemDetailViewControllerDelegate;
type MKMapItemDetailViewControllerDelegate = import("ns:native/ios/MapKit").MKMapItemDetailViewControllerDelegate;
declare var MKMapItemIdentifier: typeof import("ns:native/ios/MapKit").MKMapItemIdentifier;
type MKMapItemIdentifier = import("ns:native/ios/MapKit").MKMapItemIdentifier;
declare namespace MKMapItemIdentifier { type Initializers = import("ns:native/ios/MapKit").MKMapItemIdentifier.Initializers; }
declare var MKMapItemRequest: typeof import("ns:native/ios/MapKit").MKMapItemRequest;
type MKMapItemRequest = import("ns:native/ios/MapKit").MKMapItemRequest;
declare namespace MKMapItemRequest { type Initializers = import("ns:native/ios/MapKit").MKMapItemRequest.Initializers; }
declare var MKMapItemTypeIdentifier: typeof import("ns:native/ios/MapKit").MKMapItemTypeIdentifier;
declare var MKMapPoint: typeof import("ns:native/ios/MapKit").MKMapPoint;
type MKMapPoint = import("ns:native/ios/MapKit").MKMapPoint;
declare function MKMapPointForCoordinate(...args: Parameters<typeof import("ns:native/ios/MapKit").MKMapPointForCoordinate>): ReturnType<typeof import("ns:native/ios/MapKit").MKMapPointForCoordinate>;
declare function MKMapPointsPerMeterAtLatitude(...args: Parameters<typeof import("ns:native/ios/MapKit").MKMapPointsPerMeterAtLatitude>): ReturnType<typeof import("ns:native/ios/MapKit").MKMapPointsPerMeterAtLatitude>;
declare var MKMapRect: typeof import("ns:native/ios/MapKit").MKMapRect;
type MKMapRect = import("ns:native/ios/MapKit").MKMapRect;
declare function MKMapRectContainsPoint(...args: Parameters<typeof import("ns:native/ios/MapKit").MKMapRectContainsPoint>): ReturnType<typeof import("ns:native/ios/MapKit").MKMapRectContainsPoint>;
declare function MKMapRectContainsRect(...args: Parameters<typeof import("ns:native/ios/MapKit").MKMapRectContainsRect>): ReturnType<typeof import("ns:native/ios/MapKit").MKMapRectContainsRect>;
declare function MKMapRectDivide(...args: Parameters<typeof import("ns:native/ios/MapKit").MKMapRectDivide>): ReturnType<typeof import("ns:native/ios/MapKit").MKMapRectDivide>;
declare function MKMapRectInset(...args: Parameters<typeof import("ns:native/ios/MapKit").MKMapRectInset>): ReturnType<typeof import("ns:native/ios/MapKit").MKMapRectInset>;
declare function MKMapRectIntersection(...args: Parameters<typeof import("ns:native/ios/MapKit").MKMapRectIntersection>): ReturnType<typeof import("ns:native/ios/MapKit").MKMapRectIntersection>;
declare function MKMapRectIntersectsRect(...args: Parameters<typeof import("ns:native/ios/MapKit").MKMapRectIntersectsRect>): ReturnType<typeof import("ns:native/ios/MapKit").MKMapRectIntersectsRect>;
declare var MKMapRectNull: typeof import("ns:native/ios/MapKit").MKMapRectNull;
declare function MKMapRectOffset(...args: Parameters<typeof import("ns:native/ios/MapKit").MKMapRectOffset>): ReturnType<typeof import("ns:native/ios/MapKit").MKMapRectOffset>;
declare function MKMapRectRemainder(...args: Parameters<typeof import("ns:native/ios/MapKit").MKMapRectRemainder>): ReturnType<typeof import("ns:native/ios/MapKit").MKMapRectRemainder>;
declare function MKMapRectSpans180thMeridian(...args: Parameters<typeof import("ns:native/ios/MapKit").MKMapRectSpans180thMeridian>): ReturnType<typeof import("ns:native/ios/MapKit").MKMapRectSpans180thMeridian>;
declare function MKMapRectUnion(...args: Parameters<typeof import("ns:native/ios/MapKit").MKMapRectUnion>): ReturnType<typeof import("ns:native/ios/MapKit").MKMapRectUnion>;
declare var MKMapRectWorld: typeof import("ns:native/ios/MapKit").MKMapRectWorld;
declare var MKMapSize: typeof import("ns:native/ios/MapKit").MKMapSize;
type MKMapSize = import("ns:native/ios/MapKit").MKMapSize;
declare var MKMapSizeWorld: typeof import("ns:native/ios/MapKit").MKMapSizeWorld;
declare var MKMapSnapshot: typeof import("ns:native/ios/MapKit").MKMapSnapshot;
type MKMapSnapshot = import("ns:native/ios/MapKit").MKMapSnapshot;
declare namespace MKMapSnapshot { type Initializers = import("ns:native/ios/MapKit").MKMapSnapshot.Initializers; }
declare var MKMapSnapshotOptions: typeof import("ns:native/ios/MapKit").MKMapSnapshotOptions;
type MKMapSnapshotOptions = import("ns:native/ios/MapKit").MKMapSnapshotOptions;
declare namespace MKMapSnapshotOptions { type Initializers = import("ns:native/ios/MapKit").MKMapSnapshotOptions.Initializers; }
declare var MKMapSnapshotter: typeof import("ns:native/ios/MapKit").MKMapSnapshotter;
type MKMapSnapshotter = import("ns:native/ios/MapKit").MKMapSnapshotter;
declare namespace MKMapSnapshotter { type Initializers = import("ns:native/ios/MapKit").MKMapSnapshotter.Initializers; }
declare var MKMapType: typeof import("ns:native/ios/MapKit").MKMapType;
type MKMapType = import("ns:native/ios/MapKit").MKMapType;
declare namespace MKMapType { type Standard = import("ns:native/ios/MapKit").MKMapType.Standard; type Satellite = import("ns:native/ios/MapKit").MKMapType.Satellite; type Hybrid = import("ns:native/ios/MapKit").MKMapType.Hybrid; type SatelliteFlyover = import("ns:native/ios/MapKit").MKMapType.SatelliteFlyover; type HybridFlyover = import("ns:native/ios/MapKit").MKMapType.HybridFlyover; type MutedStandard = import("ns:native/ios/MapKit").MKMapType.MutedStandard; }
declare var MKMapView: typeof import("ns:native/ios/MapKit").MKMapView;
type MKMapView = import("ns:native/ios/MapKit").MKMapView;
declare namespace MKMapView { type Initializers = import("ns:native/ios/MapKit").MKMapView.Initializers; }
declare var MKMapViewDefaultAnnotationViewReuseIdentifier: typeof import("ns:native/ios/MapKit").MKMapViewDefaultAnnotationViewReuseIdentifier;
declare var MKMapViewDefaultClusterAnnotationViewReuseIdentifier: typeof import("ns:native/ios/MapKit").MKMapViewDefaultClusterAnnotationViewReuseIdentifier;
declare var MKMapViewDelegate: typeof import("ns:native/ios/MapKit").MKMapViewDelegate;
type MKMapViewDelegate = import("ns:native/ios/MapKit").MKMapViewDelegate;
declare var MKMarkerAnnotationView: typeof import("ns:native/ios/MapKit").MKMarkerAnnotationView;
type MKMarkerAnnotationView = import("ns:native/ios/MapKit").MKMarkerAnnotationView;
declare namespace MKMarkerAnnotationView { type Initializers = import("ns:native/ios/MapKit").MKMarkerAnnotationView.Initializers; }
declare function MKMetersBetweenMapPoints(...args: Parameters<typeof import("ns:native/ios/MapKit").MKMetersBetweenMapPoints>): ReturnType<typeof import("ns:native/ios/MapKit").MKMetersBetweenMapPoints>;
declare function MKMetersPerMapPointAtLatitude(...args: Parameters<typeof import("ns:native/ios/MapKit").MKMetersPerMapPointAtLatitude>): ReturnType<typeof import("ns:native/ios/MapKit").MKMetersPerMapPointAtLatitude>;
declare var MKMultiPoint: typeof import("ns:native/ios/MapKit").MKMultiPoint;
type MKMultiPoint = import("ns:native/ios/MapKit").MKMultiPoint;
declare namespace MKMultiPoint { type Initializers = import("ns:native/ios/MapKit").MKMultiPoint.Initializers; }
declare var MKMultiPolygon: typeof import("ns:native/ios/MapKit").MKMultiPolygon;
type MKMultiPolygon = import("ns:native/ios/MapKit").MKMultiPolygon;
declare namespace MKMultiPolygon { type Initializers = import("ns:native/ios/MapKit").MKMultiPolygon.Initializers; }
declare var MKMultiPolygonRenderer: typeof import("ns:native/ios/MapKit").MKMultiPolygonRenderer;
type MKMultiPolygonRenderer = import("ns:native/ios/MapKit").MKMultiPolygonRenderer;
declare namespace MKMultiPolygonRenderer { type Initializers = import("ns:native/ios/MapKit").MKMultiPolygonRenderer.Initializers; }
declare var MKMultiPolyline: typeof import("ns:native/ios/MapKit").MKMultiPolyline;
type MKMultiPolyline = import("ns:native/ios/MapKit").MKMultiPolyline;
declare namespace MKMultiPolyline { type Initializers = import("ns:native/ios/MapKit").MKMultiPolyline.Initializers; }
declare var MKMultiPolylineRenderer: typeof import("ns:native/ios/MapKit").MKMultiPolylineRenderer;
type MKMultiPolylineRenderer = import("ns:native/ios/MapKit").MKMultiPolylineRenderer;
declare namespace MKMultiPolylineRenderer { type Initializers = import("ns:native/ios/MapKit").MKMultiPolylineRenderer.Initializers; }
declare var MKOverlay: typeof import("ns:native/ios/MapKit").MKOverlay;
type MKOverlay = import("ns:native/ios/MapKit").MKOverlay;
declare var MKOverlayLevel: typeof import("ns:native/ios/MapKit").MKOverlayLevel;
type MKOverlayLevel = import("ns:native/ios/MapKit").MKOverlayLevel;
declare namespace MKOverlayLevel { type AboveRoads = import("ns:native/ios/MapKit").MKOverlayLevel.AboveRoads; type AboveLabels = import("ns:native/ios/MapKit").MKOverlayLevel.AboveLabels; }
declare var MKOverlayPathRenderer: typeof import("ns:native/ios/MapKit").MKOverlayPathRenderer;
type MKOverlayPathRenderer = import("ns:native/ios/MapKit").MKOverlayPathRenderer;
declare namespace MKOverlayPathRenderer { type Initializers = import("ns:native/ios/MapKit").MKOverlayPathRenderer.Initializers; }
declare var MKOverlayPathView: typeof import("ns:native/ios/MapKit").MKOverlayPathView;
type MKOverlayPathView = import("ns:native/ios/MapKit").MKOverlayPathView;
declare namespace MKOverlayPathView { type Initializers = import("ns:native/ios/MapKit").MKOverlayPathView.Initializers; }
declare var MKOverlayRenderer: typeof import("ns:native/ios/MapKit").MKOverlayRenderer;
type MKOverlayRenderer = import("ns:native/ios/MapKit").MKOverlayRenderer;
declare namespace MKOverlayRenderer { type Initializers = import("ns:native/ios/MapKit").MKOverlayRenderer.Initializers; }
declare var MKOverlayView: typeof import("ns:native/ios/MapKit").MKOverlayView;
type MKOverlayView = import("ns:native/ios/MapKit").MKOverlayView;
declare namespace MKOverlayView { type Initializers = import("ns:native/ios/MapKit").MKOverlayView.Initializers; }
declare var MKPinAnnotationColor: typeof import("ns:native/ios/MapKit").MKPinAnnotationColor;
type MKPinAnnotationColor = import("ns:native/ios/MapKit").MKPinAnnotationColor;
declare namespace MKPinAnnotationColor { type Red = import("ns:native/ios/MapKit").MKPinAnnotationColor.Red; type Green = import("ns:native/ios/MapKit").MKPinAnnotationColor.Green; type Purple = import("ns:native/ios/MapKit").MKPinAnnotationColor.Purple; }
declare var MKPinAnnotationView: typeof import("ns:native/ios/MapKit").MKPinAnnotationView;
type MKPinAnnotationView = import("ns:native/ios/MapKit").MKPinAnnotationView;
declare namespace MKPinAnnotationView { type Initializers = import("ns:native/ios/MapKit").MKPinAnnotationView.Initializers; }
declare var MKPlacemark: typeof import("ns:native/ios/MapKit").MKPlacemark;
type MKPlacemark = import("ns:native/ios/MapKit").MKPlacemark;
declare namespace MKPlacemark { type Initializers = import("ns:native/ios/MapKit").MKPlacemark.Initializers; }
declare var MKPointAnnotation: typeof import("ns:native/ios/MapKit").MKPointAnnotation;
type MKPointAnnotation = import("ns:native/ios/MapKit").MKPointAnnotation;
declare namespace MKPointAnnotation { type Initializers = import("ns:native/ios/MapKit").MKPointAnnotation.Initializers; }
declare var MKPointOfInterestCategoryATM: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryATM;
declare var MKPointOfInterestCategoryAirport: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryAirport;
declare var MKPointOfInterestCategoryAirportTerminal: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryAirportTerminal;
declare var MKPointOfInterestCategoryAmusementPark: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryAmusementPark;
declare var MKPointOfInterestCategoryAnimalService: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryAnimalService;
declare var MKPointOfInterestCategoryAquarium: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryAquarium;
declare var MKPointOfInterestCategoryAutomotiveDealership: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryAutomotiveDealership;
declare var MKPointOfInterestCategoryAutomotiveRepair: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryAutomotiveRepair;
declare var MKPointOfInterestCategoryBakery: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryBakery;
declare var MKPointOfInterestCategoryBank: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryBank;
declare var MKPointOfInterestCategoryBaseball: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryBaseball;
declare var MKPointOfInterestCategoryBasketball: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryBasketball;
declare var MKPointOfInterestCategoryBeach: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryBeach;
declare var MKPointOfInterestCategoryBeauty: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryBeauty;
declare var MKPointOfInterestCategoryBowling: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryBowling;
declare var MKPointOfInterestCategoryBrewery: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryBrewery;
declare var MKPointOfInterestCategoryCafe: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryCafe;
declare var MKPointOfInterestCategoryCampground: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryCampground;
declare var MKPointOfInterestCategoryCarRental: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryCarRental;
declare var MKPointOfInterestCategoryCastle: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryCastle;
declare var MKPointOfInterestCategoryCommercialVehicleDealership: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryCommercialVehicleDealership;
declare var MKPointOfInterestCategoryConventionCenter: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryConventionCenter;
declare var MKPointOfInterestCategoryDistillery: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryDistillery;
declare var MKPointOfInterestCategoryEVCharger: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryEVCharger;
declare var MKPointOfInterestCategoryFairground: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryFairground;
declare var MKPointOfInterestCategoryFireStation: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryFireStation;
declare var MKPointOfInterestCategoryFishing: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryFishing;
declare var MKPointOfInterestCategoryFitnessCenter: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryFitnessCenter;
declare var MKPointOfInterestCategoryFoodMarket: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryFoodMarket;
declare var MKPointOfInterestCategoryFortress: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryFortress;
declare var MKPointOfInterestCategoryGasStation: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryGasStation;
declare var MKPointOfInterestCategoryGoKart: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryGoKart;
declare var MKPointOfInterestCategoryGolf: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryGolf;
declare var MKPointOfInterestCategoryHiking: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryHiking;
declare var MKPointOfInterestCategoryHospital: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryHospital;
declare var MKPointOfInterestCategoryHotel: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryHotel;
declare var MKPointOfInterestCategoryInformationBooth: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryInformationBooth;
declare var MKPointOfInterestCategoryKayaking: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryKayaking;
declare var MKPointOfInterestCategoryLandmark: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryLandmark;
declare var MKPointOfInterestCategoryLaundry: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryLaundry;
declare var MKPointOfInterestCategoryLibrary: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryLibrary;
declare var MKPointOfInterestCategoryMailbox: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryMailbox;
declare var MKPointOfInterestCategoryMarina: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryMarina;
declare var MKPointOfInterestCategoryMiniGolf: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryMiniGolf;
declare var MKPointOfInterestCategoryMotorbikeDealership: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryMotorbikeDealership;
declare var MKPointOfInterestCategoryMovieTheater: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryMovieTheater;
declare var MKPointOfInterestCategoryMuseum: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryMuseum;
declare var MKPointOfInterestCategoryMusicVenue: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryMusicVenue;
declare var MKPointOfInterestCategoryNationalMonument: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryNationalMonument;
declare var MKPointOfInterestCategoryNationalPark: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryNationalPark;
declare var MKPointOfInterestCategoryNightlife: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryNightlife;
declare var MKPointOfInterestCategoryPark: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryPark;
declare var MKPointOfInterestCategoryParking: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryParking;
declare var MKPointOfInterestCategoryPharmacy: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryPharmacy;
declare var MKPointOfInterestCategoryPicnicArea: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryPicnicArea;
declare var MKPointOfInterestCategoryPlanetarium: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryPlanetarium;
declare var MKPointOfInterestCategoryPolice: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryPolice;
declare var MKPointOfInterestCategoryPostOffice: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryPostOffice;
declare var MKPointOfInterestCategoryPublicTransport: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryPublicTransport;
declare var MKPointOfInterestCategoryRVPark: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryRVPark;
declare var MKPointOfInterestCategoryRangerStation: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryRangerStation;
declare var MKPointOfInterestCategoryRestArea: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryRestArea;
declare var MKPointOfInterestCategoryRestaurant: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryRestaurant;
declare var MKPointOfInterestCategoryRestroom: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryRestroom;
declare var MKPointOfInterestCategoryRockClimbing: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryRockClimbing;
declare var MKPointOfInterestCategoryScenicView: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryScenicView;
declare var MKPointOfInterestCategorySchool: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategorySchool;
declare var MKPointOfInterestCategorySkatePark: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategorySkatePark;
declare var MKPointOfInterestCategorySkating: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategorySkating;
declare var MKPointOfInterestCategorySkiing: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategorySkiing;
declare var MKPointOfInterestCategorySoccer: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategorySoccer;
declare var MKPointOfInterestCategorySpa: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategorySpa;
declare var MKPointOfInterestCategoryStadium: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryStadium;
declare var MKPointOfInterestCategoryStore: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryStore;
declare var MKPointOfInterestCategorySurfing: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategorySurfing;
declare var MKPointOfInterestCategorySwimming: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategorySwimming;
declare var MKPointOfInterestCategoryTennis: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryTennis;
declare var MKPointOfInterestCategoryTheater: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryTheater;
declare var MKPointOfInterestCategoryTicketOffice: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryTicketOffice;
declare var MKPointOfInterestCategoryUniversity: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryUniversity;
declare var MKPointOfInterestCategoryVisitorCenter: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryVisitorCenter;
declare var MKPointOfInterestCategoryVolleyball: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryVolleyball;
declare var MKPointOfInterestCategoryWinery: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryWinery;
declare var MKPointOfInterestCategoryZoo: typeof import("ns:native/ios/MapKit").MKPointOfInterestCategoryZoo;
declare var MKPointOfInterestFilter: typeof import("ns:native/ios/MapKit").MKPointOfInterestFilter;
type MKPointOfInterestFilter = import("ns:native/ios/MapKit").MKPointOfInterestFilter;
declare namespace MKPointOfInterestFilter { type Initializers = import("ns:native/ios/MapKit").MKPointOfInterestFilter.Initializers; }
declare var MKPointsOfInterestRequestMaxRadius: typeof import("ns:native/ios/MapKit").MKPointsOfInterestRequestMaxRadius;
declare var MKPolygon: typeof import("ns:native/ios/MapKit").MKPolygon;
type MKPolygon = import("ns:native/ios/MapKit").MKPolygon;
declare namespace MKPolygon { type Initializers = import("ns:native/ios/MapKit").MKPolygon.Initializers; }
declare var MKPolygonRenderer: typeof import("ns:native/ios/MapKit").MKPolygonRenderer;
type MKPolygonRenderer = import("ns:native/ios/MapKit").MKPolygonRenderer;
declare namespace MKPolygonRenderer { type Initializers = import("ns:native/ios/MapKit").MKPolygonRenderer.Initializers; }
declare var MKPolygonView: typeof import("ns:native/ios/MapKit").MKPolygonView;
type MKPolygonView = import("ns:native/ios/MapKit").MKPolygonView;
declare namespace MKPolygonView { type Initializers = import("ns:native/ios/MapKit").MKPolygonView.Initializers; }
declare var MKPolyline: typeof import("ns:native/ios/MapKit").MKPolyline;
type MKPolyline = import("ns:native/ios/MapKit").MKPolyline;
declare namespace MKPolyline { type Initializers = import("ns:native/ios/MapKit").MKPolyline.Initializers; }
declare var MKPolylineRenderer: typeof import("ns:native/ios/MapKit").MKPolylineRenderer;
type MKPolylineRenderer = import("ns:native/ios/MapKit").MKPolylineRenderer;
declare namespace MKPolylineRenderer { type Initializers = import("ns:native/ios/MapKit").MKPolylineRenderer.Initializers; }
declare var MKPolylineView: typeof import("ns:native/ios/MapKit").MKPolylineView;
type MKPolylineView = import("ns:native/ios/MapKit").MKPolylineView;
declare namespace MKPolylineView { type Initializers = import("ns:native/ios/MapKit").MKPolylineView.Initializers; }
declare var MKReverseGeocoder: typeof import("ns:native/ios/MapKit").MKReverseGeocoder;
type MKReverseGeocoder = import("ns:native/ios/MapKit").MKReverseGeocoder;
declare namespace MKReverseGeocoder { type Initializers = import("ns:native/ios/MapKit").MKReverseGeocoder.Initializers; }
declare var MKReverseGeocoderDelegate: typeof import("ns:native/ios/MapKit").MKReverseGeocoderDelegate;
type MKReverseGeocoderDelegate = import("ns:native/ios/MapKit").MKReverseGeocoderDelegate;
declare var MKReverseGeocodingRequest: typeof import("ns:native/ios/MapKit").MKReverseGeocodingRequest;
type MKReverseGeocodingRequest = import("ns:native/ios/MapKit").MKReverseGeocodingRequest;
declare namespace MKReverseGeocodingRequest { type Initializers = import("ns:native/ios/MapKit").MKReverseGeocodingRequest.Initializers; }
declare function MKRoadWidthAtZoomScale(...args: Parameters<typeof import("ns:native/ios/MapKit").MKRoadWidthAtZoomScale>): ReturnType<typeof import("ns:native/ios/MapKit").MKRoadWidthAtZoomScale>;
declare function MKRoadWidthAtZoomScaleFunction(...args: Parameters<typeof import("ns:native/ios/MapKit").MKRoadWidthAtZoomScaleFunction>): ReturnType<typeof import("ns:native/ios/MapKit").MKRoadWidthAtZoomScaleFunction>;
declare var MKRoute: typeof import("ns:native/ios/MapKit").MKRoute;
type MKRoute = import("ns:native/ios/MapKit").MKRoute;
declare namespace MKRoute { type Initializers = import("ns:native/ios/MapKit").MKRoute.Initializers; }
declare var MKRouteStep: typeof import("ns:native/ios/MapKit").MKRouteStep;
type MKRouteStep = import("ns:native/ios/MapKit").MKRouteStep;
declare namespace MKRouteStep { type Initializers = import("ns:native/ios/MapKit").MKRouteStep.Initializers; }
declare var MKScaleView: typeof import("ns:native/ios/MapKit").MKScaleView;
type MKScaleView = import("ns:native/ios/MapKit").MKScaleView;
declare namespace MKScaleView { type Initializers = import("ns:native/ios/MapKit").MKScaleView.Initializers; }
declare var MKScaleViewAlignment: typeof import("ns:native/ios/MapKit").MKScaleViewAlignment;
type MKScaleViewAlignment = import("ns:native/ios/MapKit").MKScaleViewAlignment;
declare namespace MKScaleViewAlignment { type Leading = import("ns:native/ios/MapKit").MKScaleViewAlignment.Leading; type Trailing = import("ns:native/ios/MapKit").MKScaleViewAlignment.Trailing; type Center = import("ns:native/ios/MapKit").MKScaleViewAlignment.Center; }
declare var MKSearchCompletionFilterType: typeof import("ns:native/ios/MapKit").MKSearchCompletionFilterType;
type MKSearchCompletionFilterType = import("ns:native/ios/MapKit").MKSearchCompletionFilterType;
declare namespace MKSearchCompletionFilterType { type LocationsAndQueries = import("ns:native/ios/MapKit").MKSearchCompletionFilterType.LocationsAndQueries; type LocationsOnly = import("ns:native/ios/MapKit").MKSearchCompletionFilterType.LocationsOnly; }
declare var MKSelectionAccessory: typeof import("ns:native/ios/MapKit").MKSelectionAccessory;
type MKSelectionAccessory = import("ns:native/ios/MapKit").MKSelectionAccessory;
declare namespace MKSelectionAccessory { type Initializers = import("ns:native/ios/MapKit").MKSelectionAccessory.Initializers; }
declare var MKShape: typeof import("ns:native/ios/MapKit").MKShape;
type MKShape = import("ns:native/ios/MapKit").MKShape;
declare namespace MKShape { type Initializers = import("ns:native/ios/MapKit").MKShape.Initializers; }
declare var MKStandardMapConfiguration: typeof import("ns:native/ios/MapKit").MKStandardMapConfiguration;
type MKStandardMapConfiguration = import("ns:native/ios/MapKit").MKStandardMapConfiguration;
declare namespace MKStandardMapConfiguration { type Initializers = import("ns:native/ios/MapKit").MKStandardMapConfiguration.Initializers; }
declare var MKStandardMapEmphasisStyle: typeof import("ns:native/ios/MapKit").MKStandardMapEmphasisStyle;
type MKStandardMapEmphasisStyle = import("ns:native/ios/MapKit").MKStandardMapEmphasisStyle;
declare namespace MKStandardMapEmphasisStyle { type Default = import("ns:native/ios/MapKit").MKStandardMapEmphasisStyle.Default; type Muted = import("ns:native/ios/MapKit").MKStandardMapEmphasisStyle.Muted; }
declare var MKTileOverlay: typeof import("ns:native/ios/MapKit").MKTileOverlay;
type MKTileOverlay = import("ns:native/ios/MapKit").MKTileOverlay;
declare namespace MKTileOverlay { type Initializers = import("ns:native/ios/MapKit").MKTileOverlay.Initializers; }
declare var MKTileOverlayPath: typeof import("ns:native/ios/MapKit").MKTileOverlayPath;
type MKTileOverlayPath = import("ns:native/ios/MapKit").MKTileOverlayPath;
declare var MKTileOverlayRenderer: typeof import("ns:native/ios/MapKit").MKTileOverlayRenderer;
type MKTileOverlayRenderer = import("ns:native/ios/MapKit").MKTileOverlayRenderer;
declare namespace MKTileOverlayRenderer { type Initializers = import("ns:native/ios/MapKit").MKTileOverlayRenderer.Initializers; }
declare var MKUserLocation: typeof import("ns:native/ios/MapKit").MKUserLocation;
type MKUserLocation = import("ns:native/ios/MapKit").MKUserLocation;
declare namespace MKUserLocation { type Initializers = import("ns:native/ios/MapKit").MKUserLocation.Initializers; }
declare var MKUserLocationView: typeof import("ns:native/ios/MapKit").MKUserLocationView;
type MKUserLocationView = import("ns:native/ios/MapKit").MKUserLocationView;
declare namespace MKUserLocationView { type Initializers = import("ns:native/ios/MapKit").MKUserLocationView.Initializers; }
declare var MKUserTrackingBarButtonItem: typeof import("ns:native/ios/MapKit").MKUserTrackingBarButtonItem;
type MKUserTrackingBarButtonItem = import("ns:native/ios/MapKit").MKUserTrackingBarButtonItem;
declare namespace MKUserTrackingBarButtonItem { type Initializers = import("ns:native/ios/MapKit").MKUserTrackingBarButtonItem.Initializers; }
declare var MKUserTrackingButton: typeof import("ns:native/ios/MapKit").MKUserTrackingButton;
type MKUserTrackingButton = import("ns:native/ios/MapKit").MKUserTrackingButton;
declare namespace MKUserTrackingButton { type Initializers = import("ns:native/ios/MapKit").MKUserTrackingButton.Initializers; }
declare var MKUserTrackingMode: typeof import("ns:native/ios/MapKit").MKUserTrackingMode;
type MKUserTrackingMode = import("ns:native/ios/MapKit").MKUserTrackingMode;
declare namespace MKUserTrackingMode { type None = import("ns:native/ios/MapKit").MKUserTrackingMode.None; type Follow = import("ns:native/ios/MapKit").MKUserTrackingMode.Follow; type FollowWithHeading = import("ns:native/ios/MapKit").MKUserTrackingMode.FollowWithHeading; }

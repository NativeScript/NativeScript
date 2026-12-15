/// <reference path="./ns!Contacts.d.ts" />
/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!CoreGraphics.d.ts" />
/// <reference path="./ns!CoreLocation.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Dispatch.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
/// <reference path="./ns!_LocationEssentials.d.ts" />
declare module "ns:native/ios/MapKit" {
import type * as interop from "ns:interop";
import { CNPostalAddress } from "ns:native/ios/Contacts";
import { CGPoint, CGRect, CGRectEdge, CGSize } from "ns:native/ios/CoreFoundation";
import { CGBlendMode, CGLineCap, CGLineJoin } from "ns:native/ios/CoreGraphics";
import { CLHeading, CLPlacemark } from "ns:native/ios/CoreLocation";
import { OS_dispatch_queue } from "ns:native/ios/Dispatch";
import { NSArray, NSBundle, NSCoder, NSCoding, NSCopying, NSData, NSDictionary, NSError, NSFormatter, NSIndexSet, NSItemProviderReading, NSItemProviderRepresentationVisibility, NSItemProviderWriting, NSLocale, NSProgress, NSRange, NSSecureCoding, NSSet, NSTimeZone, NSURL, NSValue } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { UIAction, UIBarButtonItem, UIBarButtonItemStyle, UIBarButtonSystemItem, UIColor, UIControl, UIEdgeInsets, UIImage, UIMenu, UIScene, UITraitCollection, UIView, UIViewController } from "ns:native/ios/UIKit";
import { CLLocation, CLLocationCoordinate2D } from "ns:native/ios/_LocationEssentials";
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
 * @since 26.0
 */
export class MKAddress extends NSObject {

	readonly fullAddress: string;

	readonly shortAddress: string | null;

	constructor(o: { fullAddress: string; shortAddress: string | null; });

	constructor(args: interop.Args<{}, MKAddress.Initializers>);

	initWithFullAddressShortAddress(fullAddress: string, shortAddress: string | null): this;
}

export namespace MKAddress {
	/** The initializer token objects MKAddress answers to, for [interop.initializer.args]. */
	type Initializers = { fullAddress: string; shortAddress: string | null; };
}

/**
 * @since 18.0
 */
export class MKAddressFilter extends NSObject implements NSCopying, NSSecureCoding {

	static readonly filterExcludingAll: MKAddressFilter;

	static readonly filterIncludingAll: MKAddressFilter;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { excludingOptions: MKAddressFilterOption; });

	constructor(o: { includingOptions: MKAddressFilterOption; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MKAddressFilter.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	excludesOptions(options: MKAddressFilterOption): boolean;

	includesOptions(options: MKAddressFilterOption): boolean;

	initExcludingOptions(options: MKAddressFilterOption): this;

	initIncludingOptions(options: MKAddressFilterOption): this;

	initWithCoder(coder: NSCoder): this;
}

export namespace MKAddressFilter {
	/** The initializer token objects MKAddressFilter answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { excludingOptions: MKAddressFilterOption; } | { includingOptions: MKAddressFilterOption; } | { coder: NSCoder; };
}

/**
 * @since 18.0
 */
export const enum MKAddressFilterOption {

	Country = 1,

	AdministrativeArea = 2,

	SubAdministrativeArea = 4,

	Locality = 8,

	SubLocality = 16,

	PostalCode = 32
}

/**
 * @since 26.0
 */
export class MKAddressRepresentations extends NSObject {

	readonly cityName: string | null;

	readonly cityWithContext: string | null;

	readonly regionCode: string | null;

	readonly regionName: string | null;

	cityWithContextUsingStyle(style: MKAddressRepresentationsContextStyle): string | null;

	fullAddressIncludingRegionSingleLine(includingRegion: boolean, singleLine: boolean): string | null;
}

export namespace MKAddressRepresentations {
	/** The initializer token objects MKAddressRepresentations answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 26.0
 */
export const enum MKAddressRepresentationsContextStyle {

	Automatic = 0,

	Short = 1,

	Full = 2
}

export interface MKAnnotation extends NSObjectProtocol {

	coordinate: CLLocationCoordinate2D;

	subtitle?: string | null;

	title?: string | null;

	/**
	 * @since 4.0
	 */
	setCoordinate?(newCoordinate: CLLocationCoordinate2D): void;
}
export var MKAnnotation: {

	prototype: MKAnnotation;
};

export var MKAnnotationCalloutInfoDidChangeNotification: string;

/**
 * @since 3.0
 */
export class MKAnnotationView extends UIView {

	static appearance(): MKAnnotationView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	static appearanceForTraitCollection(trait: UITraitCollection): MKAnnotationView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static appearanceForTraitCollectionWhenContainedIn(trait: UITraitCollection, ContainerClass: typeof NSObject | null): MKAnnotationView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceForTraitCollectionWhenContainedInInstancesOfClasses(trait: UITraitCollection, containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): MKAnnotationView; // inherited from UIAppearance

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static appearanceWhenContainedIn(ContainerClass: typeof NSObject | null): MKAnnotationView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceWhenContainedInInstancesOfClasses(containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): MKAnnotationView; // inherited from UIAppearance

	/**
	 * @since 18.0
	 */
	accessoryOffset: CGPoint;

	annotation: MKAnnotation | null;

	calloutOffset: CGPoint;

	canShowCallout: boolean;

	centerOffset: CGPoint;

	/**
	 * @since 11.0
	 */
	readonly clusterAnnotationView: MKAnnotationView | null;

	/**
	 * @since 11.0
	 */
	clusteringIdentifier: string | null;

	/**
	 * @since 11.0
	 */
	collisionMode: MKAnnotationViewCollisionMode;

	/**
	 * @since 9.0
	 */
	detailCalloutAccessoryView: UIView | null;

	/**
	 * @since 11.0
	 */
	displayPriority: number;

	/**
	 * @since 4.0
	 */
	dragState: MKAnnotationViewDragState;

	/**
	 * @since 4.0
	 */
	draggable: boolean;

	enabled: boolean;

	highlighted: boolean;

	image: UIImage | null;

	leftCalloutAccessoryView: UIView | null;

	readonly reuseIdentifier: string | null;

	rightCalloutAccessoryView: UIView | null;

	selected: boolean;

	/**
	 * @since 14.0
	 */
	selectedZPriority: number;

	/**
	 * @since 14.0
	 */
	zPriority: number;

	constructor(); // inherited from NSObject

	constructor(o: { annotation: MKAnnotation | null; reuseIdentifier: string | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { frame: CGRect; }); // inherited from UIView

	constructor(args: interop.Args<{}, MKAnnotationView.Initializers>);

	initWithAnnotationReuseIdentifier(annotation: MKAnnotation | null, reuseIdentifier: string | null): this;

	/**
	 * @since 11.0
	 */
	prepareForDisplay(): void;

	prepareForReuse(): void;

	/**
	 * @since 4.2
	 */
	setDragStateAnimated(newDragState: MKAnnotationViewDragState, animated: boolean): void;

	setSelectedAnimated(selected: boolean, animated: boolean): void;
}

export namespace MKAnnotationView {
	/** The initializer token objects MKAnnotationView answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { annotation: MKAnnotation | null; reuseIdentifier: string | null; } | { coder: NSCoder; } | { frame: CGRect; };
}

/**
 * @since 11.0
 */
export const enum MKAnnotationViewCollisionMode {

	Rectangle = 0,

	Circle = 1,

	None = 2
}

/**
 * @since 4.0
 */
export const enum MKAnnotationViewDragState {

	None = 0,

	Starting = 1,

	Dragging = 2,

	Canceling = 3,

	Ending = 4
}

/**
 * @since 14.0
 */
export var MKAnnotationViewZPriorityDefaultSelected: number;

/**
 * @since 14.0
 */
export var MKAnnotationViewZPriorityDefaultUnselected: number;

/**
 * @since 14.0
 */
export var MKAnnotationViewZPriorityMax: number;

/**
 * @since 14.0
 */
export var MKAnnotationViewZPriorityMin: number;

/**
 * @since 4.0
 */
export class MKCircle extends MKShape implements MKOverlay {

	static circleWithCenterCoordinateRadius(coord: CLLocationCoordinate2D, radius: number): MKCircle;

	static circleWithMapRect(mapRect: MKMapRect): MKCircle;

	readonly radius: number;

	readonly boundingMapRect: MKMapRect; // inherited from MKOverlay

	readonly canReplaceMapContent: boolean; // inherited from MKOverlay

	readonly subtitle: string | null; // inherited from MKAnnotation

	readonly title: string | null; // inherited from MKAnnotation

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MKCircle.Initializers>);

	intersectsMapRect(mapRect: MKMapRect): boolean;
}

export namespace MKCircle {
	/** The initializer token objects MKCircle answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 7.0
 */
export class MKCircleRenderer extends MKOverlayPathRenderer {

	readonly circle: MKCircle;

	/**
	 * @since 14.0
	 */
	strokeEnd: number;

	/**
	 * @since 14.0
	 */
	strokeStart: number;

	constructor(); // inherited from NSObject

	constructor(o: { circle: MKCircle; });

	constructor(o: { overlay: MKOverlay; }); // inherited from MKOverlayRenderer

	constructor(args: interop.Args<{}, MKCircleRenderer.Initializers>);

	initWithCircle(circle: MKCircle): this;
}

export namespace MKCircleRenderer {
	/** The initializer token objects MKCircleRenderer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { circle: MKCircle; } | { overlay: MKOverlay; };
}

/**
 * @since 4.0
 * @deprecated 13.0
 */
export class MKCircleView extends MKOverlayPathView {

	static appearance(): MKCircleView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	static appearanceForTraitCollection(trait: UITraitCollection): MKCircleView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static appearanceForTraitCollectionWhenContainedIn(trait: UITraitCollection, ContainerClass: typeof NSObject | null): MKCircleView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceForTraitCollectionWhenContainedInInstancesOfClasses(trait: UITraitCollection, containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): MKCircleView; // inherited from UIAppearance

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static appearanceWhenContainedIn(ContainerClass: typeof NSObject | null): MKCircleView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceWhenContainedInInstancesOfClasses(containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): MKCircleView; // inherited from UIAppearance

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	readonly circle: MKCircle;

	constructor(); // inherited from NSObject

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	constructor(o: { circle: MKCircle; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { frame: CGRect; }); // inherited from UIView

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	constructor(o: { overlay: MKOverlay; }); // inherited from MKOverlayView

	constructor(args: interop.Args<{}, MKCircleView.Initializers>);

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	initWithCircle(circle: MKCircle): this;
}

export namespace MKCircleView {
	/** The initializer token objects MKCircleView answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { circle: MKCircle; } | { coder: NSCoder; } | { frame: CGRect; } | { overlay: MKOverlay; };
}

/**
 * @since 11.0
 */
export class MKClusterAnnotation extends NSObject implements MKAnnotation {

	readonly memberAnnotations: NSArray<MKAnnotation>;

	subtitle: string | null;

	title: string | null;

	readonly coordinate: CLLocationCoordinate2D; // inherited from MKAnnotation

	constructor(o: { memberAnnotations: NSArray<MKAnnotation> | MKAnnotation[]; });

	constructor(args: interop.Args<{}, MKClusterAnnotation.Initializers>);

	initWithMemberAnnotations(memberAnnotations: NSArray<MKAnnotation> | MKAnnotation[]): this;

	/**
	 * @since 4.0
	 */
	setCoordinate(newCoordinate: CLLocationCoordinate2D): void;
}

export namespace MKClusterAnnotation {
	/** The initializer token objects MKClusterAnnotation answers to, for [interop.initializer.args]. */
	type Initializers = { memberAnnotations: NSArray<MKAnnotation> | MKAnnotation[]; };
}

/**
 * @since 11
 */
export class MKCompassButton extends UIView {

	static appearance(): MKCompassButton; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	static appearanceForTraitCollection(trait: UITraitCollection): MKCompassButton; // inherited from UIAppearance

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static appearanceForTraitCollectionWhenContainedIn(trait: UITraitCollection, ContainerClass: typeof NSObject | null): MKCompassButton; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceForTraitCollectionWhenContainedInInstancesOfClasses(trait: UITraitCollection, containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): MKCompassButton; // inherited from UIAppearance

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static appearanceWhenContainedIn(ContainerClass: typeof NSObject | null): MKCompassButton; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceWhenContainedInInstancesOfClasses(containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): MKCompassButton; // inherited from UIAppearance

	static compassButtonWithMapView(mapView: MKMapView | null): MKCompassButton;

	compassVisibility: MKFeatureVisibility;

	mapView: MKMapView | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { frame: CGRect; }); // inherited from UIView

	constructor(args: interop.Args<{}, MKCompassButton.Initializers>);
}

export namespace MKCompassButton {
	/** The initializer token objects MKCompassButton answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { frame: CGRect; };
}

/**
 * @since 4.0
 */
export function MKCoordinateForMapPoint(mapPoint: MKMapPoint): CLLocationCoordinate2D;

export interface MKCoordinateRegion {
	center: CLLocationCoordinate2D;
	span: MKCoordinateSpan;
}
export var MKCoordinateRegion: interop.StructType<MKCoordinateRegion>;

/**
 * @since 4.0
 */
export function MKCoordinateRegionForMapRect(rect: MKMapRect): MKCoordinateRegion;

export function MKCoordinateRegionMakeWithDistance(centerCoordinate: CLLocationCoordinate2D, latitudinalMeters: number, longitudinalMeters: number): MKCoordinateRegion;

export interface MKCoordinateSpan {
	latitudeDelta: number;
	longitudeDelta: number;
}
export var MKCoordinateSpan: interop.StructType<MKCoordinateSpan>;

/**
 * @since 7.0
 */
export class MKDirections extends NSObject {

	readonly calculating: boolean;

	constructor(); // inherited from NSObject

	constructor(o: { request: MKDirectionsRequest; });

	constructor(args: interop.Args<{}, MKDirections.Initializers>);

	calculateDirectionsWithCompletionHandler(completionHandler: (p1: MKDirectionsResponse | null, p2: NSError | null) => void): void;

	calculateETAWithCompletionHandler(completionHandler: (p1: MKETAResponse | null, p2: NSError | null) => void): void;

	cancel(): void;

	initWithRequest(request: MKDirectionsRequest): this;
}

export namespace MKDirections {
	/** The initializer token objects MKDirections answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { request: MKDirectionsRequest; };
}

/**
 * @since 6.0
 */
export class MKDirectionsRequest extends NSObject {

	/**
	 * @since 6.0
	 */
	static isDirectionsRequestURL(url: NSURL): boolean;

	/**
	 * @since 7.0
	 */
	arrivalDate: Date | null;

	/**
	 * @since 7.0
	 */
	departureDate: Date | null;

	destination: MKMapItem | null;

	/**
	 * @since 16.0
	 */
	highwayPreference: MKDirectionsRoutePreference;

	/**
	 * @since 7.0
	 */
	requestsAlternateRoutes: boolean;

	source: MKMapItem | null;

	/**
	 * @since 16.0
	 */
	tollPreference: MKDirectionsRoutePreference;

	/**
	 * @since 7.0
	 */
	transportType: MKDirectionsTransportType;

	constructor(); // inherited from NSObject

	/**
	 * @since 6.0
	 */
	constructor(o: { contentsOfURL: NSURL; });

	constructor(args: interop.Args<{}, MKDirectionsRequest.Initializers>);

	/**
	 * @since 6.0
	 */
	initWithContentsOfURL(url: NSURL): this;

	/**
	 * @since 7.0
	 */
	setDestination(destination: MKMapItem | null): void;

	/**
	 * @since 7.0
	 */
	setSource(source: MKMapItem | null): void;
}

export namespace MKDirectionsRequest {
	/** The initializer token objects MKDirectionsRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { contentsOfURL: NSURL; };
}

/**
 * @since 7.0
 */
export class MKDirectionsResponse extends NSObject {

	readonly destination: MKMapItem;

	readonly routes: NSArray<MKRoute>;

	readonly source: MKMapItem;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MKDirectionsResponse.Initializers>);
}

export namespace MKDirectionsResponse {
	/** The initializer token objects MKDirectionsResponse answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const enum MKDirectionsRoutePreference {

	Any = 0,

	Avoid = 1
}

/**
 * @since 7.0
 */
export const enum MKDirectionsTransportType {

	Automobile = 1,

	Walking = 2,

	Transit = 4,

	Cycling = 8,

	Any = 268435455
}

/**
 * @since 7.0
 */
export class MKDistanceFormatter extends NSFormatter {

	locale: NSLocale;

	unitStyle: MKDistanceFormatterUnitStyle;

	units: MKDistanceFormatterUnits;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MKDistanceFormatter.Initializers>);

	distanceFromString(distance: string): number;

	stringFromDistance(distance: number): string;
}

export namespace MKDistanceFormatter {
	/** The initializer token objects MKDistanceFormatter answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 7.0
 */
export const enum MKDistanceFormatterUnitStyle {

	Default = 0,

	Abbreviated = 1,

	Full = 2
}

/**
 * @since 7.0
 */
export const enum MKDistanceFormatterUnits {

	Default = 0,

	Metric = 1,

	Imperial = 2,

	ImperialWithYards = 3
}

/**
 * @since 7.0
 */
export class MKETAResponse extends NSObject {

	readonly destination: MKMapItem;

	/**
	 * @since 9.0
	 */
	readonly distance: number;

	/**
	 * @since 9.0
	 */
	readonly expectedArrivalDate: Date;

	/**
	 * @since 9.0
	 */
	readonly expectedDepartureDate: Date;

	readonly expectedTravelTime: number;

	readonly source: MKMapItem;

	/**
	 * @since 9.0
	 */
	readonly transportType: MKDirectionsTransportType;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MKETAResponse.Initializers>);
}

export namespace MKETAResponse {
	/** The initializer token objects MKETAResponse answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 3.0
 */
export const enum MKErrorCode {

	Unknown = 1,

	ServerFailure = 2,

	LoadingThrottled = 3,

	PlacemarkNotFound = 4,

	DirectionsNotFound = 5,

	DecodingFailed = 6
}

export var MKErrorDomain: string;

/**
 * @since 11.0
 */
export var MKFeatureDisplayPriorityDefaultHigh: number;

/**
 * @since 11.0
 */
export var MKFeatureDisplayPriorityDefaultLow: number;

/**
 * @since 11.0
 */
export var MKFeatureDisplayPriorityRequired: number;

/**
 * @since 11.0
 */
export const enum MKFeatureVisibility {

	Adaptive = 0,

	Hidden = 1,

	Visible = 2
}

/**
 * @since 13.0
 */
export class MKGeoJSONDecoder extends NSObject {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MKGeoJSONDecoder.Initializers>);

	geoJSONObjectsWithDataError(data: NSData, error?: interop.Reference<NSError>): NSArray<MKGeoJSONObject> | null;
}

export namespace MKGeoJSONDecoder {
	/** The initializer token objects MKGeoJSONDecoder answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 13.0
 */
export class MKGeoJSONFeature extends NSObject implements MKGeoJSONObject {

	readonly geometry: NSArray<MKShape & MKGeoJSONObject>;

	readonly identifier: string | null;

	readonly properties: NSData | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MKGeoJSONFeature.Initializers>);
}

export namespace MKGeoJSONFeature {
	/** The initializer token objects MKGeoJSONFeature answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 13.0
 */
export interface MKGeoJSONObject extends NSObjectProtocol {
}
export var MKGeoJSONObject: {

	prototype: MKGeoJSONObject;
};

/**
 * @since 26.0
 */
export class MKGeocodingRequest extends NSObject {

	readonly addressString: string;

	readonly cancelled: boolean;

	readonly loading: boolean;

	preferredLocale: NSLocale | null;

	region: MKCoordinateRegion;

	constructor(o: { addressString: string; });

	constructor(args: interop.Args<{}, MKGeocodingRequest.Initializers>);

	cancel(): void;

	getMapItemsWithCompletionHandler(completionHandler: (p1: NSArray<MKMapItem> | null, p2: NSError | null) => void): void;

	initWithAddressString(addressString: string): this;
}

export namespace MKGeocodingRequest {
	/** The initializer token objects MKGeocodingRequest answers to, for [interop.initializer.args]. */
	type Initializers = { addressString: string; };
}

/**
 * @since 7.0
 */
export class MKGeodesicPolyline extends MKPolyline {

	static polylineWithCoordinatesCount(coords: interop.Pointer | interop.Reference<CLLocationCoordinate2D> | ArrayBufferLike | ArrayBufferView, count: number): MKGeodesicPolyline; // inherited from MKPolyline

	static polylineWithPointsCount(points: interop.Pointer | interop.Reference<MKMapPoint> | ArrayBufferLike | ArrayBufferView, count: number): MKGeodesicPolyline; // inherited from MKPolyline

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MKGeodesicPolyline.Initializers>);
}

export namespace MKGeodesicPolyline {
	/** The initializer token objects MKGeodesicPolyline answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export class MKGradientPolylineRenderer extends MKPolylineRenderer {

	readonly colors: NSArray<UIColor>;

	readonly locations: NSArray<number>;

	constructor(); // inherited from NSObject

	constructor(o: { overlay: MKOverlay; }); // inherited from MKOverlayRenderer

	constructor(o: { polyline: MKPolyline; }); // inherited from MKPolylineRenderer

	constructor(args: interop.Args<{}, MKGradientPolylineRenderer.Initializers>);

	setColorsAtLocations(colors: NSArray<UIColor> | UIColor[], locations: NSArray<number> | number[]): void;
}

export namespace MKGradientPolylineRenderer {
	/** The initializer token objects MKGradientPolylineRenderer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { overlay: MKOverlay; } | { polyline: MKPolyline; };
}

/**
 * @since 16.0
 */
export class MKHybridMapConfiguration extends MKMapConfiguration {

	pointOfInterestFilter: MKPointOfInterestFilter | null;

	showsTraffic: boolean;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { elevationStyle: MKMapElevationStyle; });

	constructor(args: interop.Args<{}, MKHybridMapConfiguration.Initializers>);

	initWithElevationStyle(elevationStyle: MKMapElevationStyle): this;
}

export namespace MKHybridMapConfiguration {
	/** The initializer token objects MKHybridMapConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { elevationStyle: MKMapElevationStyle; };
}

/**
 * @since 16.0
 */
export class MKIconStyle extends NSObject {

	readonly backgroundColor: UIColor;

	readonly image: UIImage;
}

export namespace MKIconStyle {
	/** The initializer token objects MKIconStyle answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 16.0
 */
export class MKImageryMapConfiguration extends MKMapConfiguration {

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { elevationStyle: MKMapElevationStyle; });

	constructor(args: interop.Args<{}, MKImageryMapConfiguration.Initializers>);

	initWithElevationStyle(elevationStyle: MKMapElevationStyle): this;
}

export namespace MKImageryMapConfiguration {
	/** The initializer token objects MKImageryMapConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { elevationStyle: MKMapElevationStyle; };
}

/**
 * @since 7.1
 */
export var MKLaunchOptionsCameraKey: string;

/**
 * @since 14.0
 */
export var MKLaunchOptionsDirectionsModeCycling: string;

/**
 * @since 10.0
 */
export var MKLaunchOptionsDirectionsModeDefault: string;

/**
 * @since 6.0
 */
export var MKLaunchOptionsDirectionsModeDriving: string;

/**
 * @since 6.0
 */
export var MKLaunchOptionsDirectionsModeKey: string;

/**
 * @since 9.0
 */
export var MKLaunchOptionsDirectionsModeTransit: string;

/**
 * @since 6.0
 */
export var MKLaunchOptionsDirectionsModeWalking: string;

/**
 * @since 6.0
 */
export var MKLaunchOptionsMapCenterKey: string;

/**
 * @since 6.0
 */
export var MKLaunchOptionsMapSpanKey: string;

/**
 * @since 6.0
 */
export var MKLaunchOptionsMapTypeKey: string;

/**
 * @since 6.0
 */
export var MKLaunchOptionsShowsTrafficKey: string;

/**
 * @since 14.0
 */
export class MKLocalPointsOfInterestRequest extends NSObject implements NSCopying {

	readonly coordinate: CLLocationCoordinate2D;

	pointOfInterestFilter: MKPointOfInterestFilter | null;

	readonly radius: number;

	readonly region: MKCoordinateRegion;

	constructor(o: { centerCoordinate: CLLocationCoordinate2D; radius: number; });

	constructor(o: { coordinateRegion: MKCoordinateRegion; });

	constructor(args: interop.Args<{}, MKLocalPointsOfInterestRequest.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithCenterCoordinateRadius(coordinate: CLLocationCoordinate2D, radius: number): this;

	initWithCoordinateRegion(region: MKCoordinateRegion): this;
}

export namespace MKLocalPointsOfInterestRequest {
	/** The initializer token objects MKLocalPointsOfInterestRequest answers to, for [interop.initializer.args]. */
	type Initializers = { centerCoordinate: CLLocationCoordinate2D; radius: number; } | { coordinateRegion: MKCoordinateRegion; };
}

/**
 * @since 6.1
 */
export class MKLocalSearch extends NSObject {

	readonly searching: boolean;

	constructor(); // inherited from NSObject

	/**
	 * @since 14.0
	 */
	constructor(o: { pointsOfInterestRequest: MKLocalPointsOfInterestRequest; });

	constructor(o: { request: MKLocalSearchRequest; });

	constructor(args: interop.Args<{}, MKLocalSearch.Initializers>);

	cancel(): void;

	/**
	 * @since 14.0
	 */
	initWithPointsOfInterestRequest(request: MKLocalPointsOfInterestRequest): this;

	initWithRequest(request: MKLocalSearchRequest): this;

	startWithCompletionHandler(completionHandler: (p1: MKLocalSearchResponse | null, p2: NSError | null) => void): void;
}

export namespace MKLocalSearch {
	/** The initializer token objects MKLocalSearch answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { pointsOfInterestRequest: MKLocalPointsOfInterestRequest; } | { request: MKLocalSearchRequest; };
}

/**
 * @since 9.3
 */
export class MKLocalSearchCompleter extends NSObject {

	/**
	 * @since 18.0
	 */
	addressFilter: MKAddressFilter | null;

	delegate: MKLocalSearchCompleterDelegate | null;

	/**
	 * @since 9.3
	 * @deprecated 13.0
	 */
	filterType: MKSearchCompletionFilterType;

	/**
	 * @since 13.0
	 */
	pointOfInterestFilter: MKPointOfInterestFilter | null;

	queryFragment: string;

	region: MKCoordinateRegion;

	/**
	 * @since 18.0
	 */
	regionPriority: MKLocalSearchRegionPriority;

	/**
	 * @since 13.0
	 */
	resultTypes: MKLocalSearchCompleterResultType;

	readonly results: NSArray<MKLocalSearchCompletion>;

	readonly searching: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MKLocalSearchCompleter.Initializers>);

	cancel(): void;
}

export namespace MKLocalSearchCompleter {
	/** The initializer token objects MKLocalSearchCompleter answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.3
 */
export interface MKLocalSearchCompleterDelegate extends NSObjectProtocol {

	completerDidFailWithError?(completer: MKLocalSearchCompleter, error: NSError): void;

	completerDidUpdateResults?(completer: MKLocalSearchCompleter): void;
}
export var MKLocalSearchCompleterDelegate: {

	prototype: MKLocalSearchCompleterDelegate;
};

/**
 * @since 13.0
 */
export const enum MKLocalSearchCompleterResultType {

	Address = 1,

	PointOfInterest = 2,

	Query = 4,

	PhysicalFeature = 8
}

/**
 * @since 9.3
 */
export class MKLocalSearchCompletion extends NSObject {

	readonly subtitle: string;

	readonly subtitleHighlightRanges: NSArray<NSValue>;

	readonly title: string;

	readonly titleHighlightRanges: NSArray<NSValue>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MKLocalSearchCompletion.Initializers>);
}

export namespace MKLocalSearchCompletion {
	/** The initializer token objects MKLocalSearchCompletion answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 18.0
 */
export const enum MKLocalSearchRegionPriority {

	Default = 0,

	Required = 1
}

/**
 * @since 6.1
 */
export class MKLocalSearchRequest extends NSObject implements NSCopying {

	/**
	 * @since 18.0
	 */
	addressFilter: MKAddressFilter | null;

	naturalLanguageQuery: string | null;

	/**
	 * @since 13.0
	 */
	pointOfInterestFilter: MKPointOfInterestFilter | null;

	region: MKCoordinateRegion;

	/**
	 * @since 18.0
	 */
	regionPriority: MKLocalSearchRegionPriority;

	/**
	 * @since 13.0
	 */
	resultTypes: MKLocalSearchResultType;

	constructor(); // inherited from NSObject

	/**
	 * @since 9.3
	 */
	constructor(o: { completion: MKLocalSearchCompletion; });

	/**
	 * @since 13.0
	 */
	constructor(o: { naturalLanguageQuery: string; });

	/**
	 * @since 13.0
	 */
	constructor(o: { naturalLanguageQuery: string; region: MKCoordinateRegion; });

	constructor(args: interop.Args<{}, MKLocalSearchRequest.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	/**
	 * @since 9.3
	 */
	initWithCompletion(completion: MKLocalSearchCompletion): this;

	/**
	 * @since 13.0
	 */
	initWithNaturalLanguageQuery(naturalLanguageQuery: string): this;

	/**
	 * @since 13.0
	 */
	initWithNaturalLanguageQueryRegion(naturalLanguageQuery: string, region: MKCoordinateRegion): this;
}

export namespace MKLocalSearchRequest {
	/** The initializer token objects MKLocalSearchRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { completion: MKLocalSearchCompletion; } | { naturalLanguageQuery: string; } | { naturalLanguageQuery: string; region: MKCoordinateRegion; };
}

/**
 * @since 6.1
 */
export class MKLocalSearchResponse extends NSObject {

	readonly boundingRegion: MKCoordinateRegion;

	readonly mapItems: NSArray<MKMapItem>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MKLocalSearchResponse.Initializers>);
}

export namespace MKLocalSearchResponse {
	/** The initializer token objects MKLocalSearchResponse answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 13.0
 */
export const enum MKLocalSearchResultType {

	Address = 1,

	PointOfInterest = 2,

	PhysicalFeature = 4
}

/**
 * @since 16.0
 */
export const enum MKLookAroundBadgePosition {

	TopLeading = 0,

	TopTrailing = 1,

	BottomTrailing = 2
}

/**
 * @since 16.0
 */
export class MKLookAroundScene extends NSObject implements NSCopying {

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace MKLookAroundScene {
	/** The initializer token objects MKLookAroundScene answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 16.0
 */
export class MKLookAroundSceneRequest extends NSObject {

	readonly cancelled: boolean;

	readonly coordinate: CLLocationCoordinate2D;

	readonly loading: boolean;

	readonly mapItem: MKMapItem | null;

	constructor(o: { coordinate: CLLocationCoordinate2D; });

	constructor(o: { mapItem: MKMapItem; });

	constructor(args: interop.Args<{}, MKLookAroundSceneRequest.Initializers>);

	cancel(): void;

	getSceneWithCompletionHandler(completionHandler: (p1: MKLookAroundScene, p2: NSError | null) => void): void;

	initWithCoordinate(coordinate: CLLocationCoordinate2D): this;

	initWithMapItem(mapItem: MKMapItem): this;
}

export namespace MKLookAroundSceneRequest {
	/** The initializer token objects MKLookAroundSceneRequest answers to, for [interop.initializer.args]. */
	type Initializers = { coordinate: CLLocationCoordinate2D; } | { mapItem: MKMapItem; };
}

/**
 * @since 16.0
 */
export class MKLookAroundSnapshot extends NSObject {

	readonly image: UIImage;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MKLookAroundSnapshot.Initializers>);
}

export namespace MKLookAroundSnapshot {
	/** The initializer token objects MKLookAroundSnapshot answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 16.0
 */
export class MKLookAroundSnapshotOptions extends NSObject {

	pointOfInterestFilter: MKPointOfInterestFilter | null;

	size: CGSize;

	traitCollection: UITraitCollection;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MKLookAroundSnapshotOptions.Initializers>);
}

export namespace MKLookAroundSnapshotOptions {
	/** The initializer token objects MKLookAroundSnapshotOptions answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 16.0
 */
export class MKLookAroundSnapshotter extends NSObject {

	readonly loading: boolean;

	constructor(o: { scene: MKLookAroundScene; options: MKLookAroundSnapshotOptions; });

	constructor(args: interop.Args<{}, MKLookAroundSnapshotter.Initializers>);

	cancel(): void;

	getSnapshotWithCompletionHandler(completionHandler: (p1: MKLookAroundSnapshot | null, p2: NSError | null) => void): void;

	initWithSceneOptions(scene: MKLookAroundScene, options: MKLookAroundSnapshotOptions): this;
}

export namespace MKLookAroundSnapshotter {
	/** The initializer token objects MKLookAroundSnapshotter answers to, for [interop.initializer.args]. */
	type Initializers = { scene: MKLookAroundScene; options: MKLookAroundSnapshotOptions; };
}

/**
 * @since 16.0
 */
export class MKLookAroundViewController extends UIViewController implements NSCoding, NSSecureCoding {

	badgePosition: MKLookAroundBadgePosition;

	delegate: MKLookAroundViewControllerDelegate | null;

	navigationEnabled: boolean;

	pointOfInterestFilter: MKPointOfInterestFilter | null;

	scene: MKLookAroundScene | null;

	showsRoadLabels: boolean;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(o: { scene: MKLookAroundScene; });

	constructor(args: interop.Args<{}, MKLookAroundViewController.Initializers>);

	initWithScene(scene: MKLookAroundScene): this;
}

export namespace MKLookAroundViewController {
	/** The initializer token objects MKLookAroundViewController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { nibName: string | null; bundle: NSBundle | null; } | { scene: MKLookAroundScene; };
}

/**
 * @since 16.0
 */
export interface MKLookAroundViewControllerDelegate extends NSObjectProtocol {

	lookAroundViewControllerDidDismissFullScreen?(viewController: MKLookAroundViewController): void;

	lookAroundViewControllerDidPresentFullScreen?(viewController: MKLookAroundViewController): void;

	lookAroundViewControllerDidUpdateScene?(viewController: MKLookAroundViewController): void;

	lookAroundViewControllerWillDismissFullScreen?(viewController: MKLookAroundViewController): void;

	lookAroundViewControllerWillPresentFullScreen?(viewController: MKLookAroundViewController): void;

	lookAroundViewControllerWillUpdateScene?(viewController: MKLookAroundViewController): void;
}
export var MKLookAroundViewControllerDelegate: {

	prototype: MKLookAroundViewControllerDelegate;
};

/**
 * @since 7.0
 */
export class MKMapCamera extends NSObject implements NSCopying, NSSecureCoding {

	static camera(): MKMapCamera;

	/**
	 * @since 9.0
	 */
	static cameraLookingAtCenterCoordinateFromDistancePitchHeading(centerCoordinate: CLLocationCoordinate2D, distance: number, pitch: number, heading: number): MKMapCamera;

	static cameraLookingAtCenterCoordinateFromEyeCoordinateEyeAltitude(centerCoordinate: CLLocationCoordinate2D, eyeCoordinate: CLLocationCoordinate2D, eyeAltitude: number): MKMapCamera;

	/**
	 * @since 16.0
	 */
	static cameraLookingAtMapItemForViewSizeAllowPitch(mapItem: MKMapItem, viewSize: CGSize, allowPitch: boolean): MKMapCamera;

	/**
	 * @since 7.0
	 * @deprecated 100000
	 */
	altitude: number;

	centerCoordinate: CLLocationCoordinate2D;

	/**
	 * @since 13.0
	 */
	centerCoordinateDistance: number;

	heading: number;

	pitch: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MKMapCamera.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace MKMapCamera {
	/** The initializer token objects MKMapCamera answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export class MKMapCameraBoundary extends NSObject implements NSCopying, NSSecureCoding {

	readonly mapRect: MKMapRect;

	readonly region: MKCoordinateRegion;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { coordinateRegion: MKCoordinateRegion; });

	constructor(o: { mapRect: MKMapRect; });

	constructor(args: interop.Args<{}, MKMapCameraBoundary.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithCoordinateRegion(region: MKCoordinateRegion): this;

	initWithMapRect(mapRect: MKMapRect): this;
}

export namespace MKMapCameraBoundary {
	/** The initializer token objects MKMapCameraBoundary answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { coordinateRegion: MKCoordinateRegion; } | { mapRect: MKMapRect; };
}

/**
 * @since 13.0
 */
export var MKMapCameraZoomDefault: number;

/**
 * @since 13.0
 */
export class MKMapCameraZoomRange extends NSObject implements NSCopying, NSSecureCoding {

	readonly maxCenterCoordinateDistance: number;

	readonly minCenterCoordinateDistance: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { maxCenterCoordinateDistance: number; });

	constructor(o: { minCenterCoordinateDistance: number; });

	constructor(o: { minCenterCoordinateDistance: number; maxCenterCoordinateDistance: number; });

	constructor(args: interop.Args<{}, MKMapCameraZoomRange.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithMaxCenterCoordinateDistance(maxDistance: number): this;

	initWithMinCenterCoordinateDistance(minDistance: number): this;

	initWithMinCenterCoordinateDistanceMaxCenterCoordinateDistance(minDistance: number, maxDistance: number): this;
}

export namespace MKMapCameraZoomRange {
	/** The initializer token objects MKMapCameraZoomRange answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { maxCenterCoordinateDistance: number; } | { minCenterCoordinateDistance: number; } | { minCenterCoordinateDistance: number; maxCenterCoordinateDistance: number; };
}

/**
 * @since 16.0
 */
export class MKMapConfiguration extends NSObject implements NSCopying, NSSecureCoding {

	elevationStyle: MKMapElevationStyle;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MKMapConfiguration.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace MKMapConfiguration {
	/** The initializer token objects MKMapConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

export const enum MKMapElevationStyle {

	Flat = 0,

	Realistic = 1
}

/**
 * @since 16.0
 */
export class MKMapFeatureAnnotation extends NSObject implements MKAnnotation {

	readonly featureType: MKMapFeatureType;

	readonly iconStyle: MKIconStyle | null;

	readonly pointOfInterestCategory: string | null;

	readonly coordinate: CLLocationCoordinate2D; // inherited from MKAnnotation

	readonly subtitle: string | null; // inherited from MKAnnotation

	readonly title: string | null; // inherited from MKAnnotation

	/**
	 * @since 4.0
	 */
	setCoordinate(newCoordinate: CLLocationCoordinate2D): void;
}

export namespace MKMapFeatureAnnotation {
	/** The initializer token objects MKMapFeatureAnnotation answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 16.0
 */
export const enum MKMapFeatureOptions {

	PointsOfInterest = 1,

	Territories = 2,

	PhysicalFeatures = 4
}

/**
 * @since 16.0
 */
export const enum MKMapFeatureType {

	PointOfInterest = 0,

	Territory = 1,

	PhysicalFeature = 2
}

/**
 * @since 6.0
 */
export class MKMapItem extends NSObject implements NSItemProviderReading, NSItemProviderWriting, NSSecureCoding {

	static itemProviderVisibilityForRepresentationWithTypeIdentifier(typeIdentifier: string): NSItemProviderRepresentationVisibility;

	static mapItemForCurrentLocation(): MKMapItem;

	static objectWithItemProviderDataTypeIdentifierError(data: NSData, typeIdentifier: string, error?: interop.Reference<NSError>): MKMapItem;

	static openMapsWithItemsLaunchOptions(mapItems: NSArray<MKMapItem> | MKMapItem[], launchOptions: NSDictionary<string, any> | null): boolean;

	/**
	 * @since 13.2
	 */
	static openMapsWithItemsLaunchOptionsFromSceneCompletionHandler(mapItems: NSArray<MKMapItem> | MKMapItem[], launchOptions: NSDictionary<string, any> | null, scene: UIScene | null, completion: (p1: boolean) => void | null): void;

	/**
	 * @since 26.0
	 */
	readonly address: MKAddress | null;

	/**
	 * @since 26.0
	 */
	readonly addressRepresentations: MKAddressRepresentations | null;

	/**
	 * @since 18.0
	 */
	readonly alternateIdentifiers: NSSet<MKMapItemIdentifier>;

	/**
	 * @since 18.0
	 */
	readonly identifier: MKMapItemIdentifier | null;

	readonly isCurrentLocation: boolean;

	/**
	 * @since 26.0
	 */
	readonly location: CLLocation;

	name: string | null;

	phoneNumber: string | null;

	/**
	 * @since 6.0
	 * @deprecated 26.0
	 */
	readonly placemark: MKPlacemark;

	/**
	 * @since 13.0
	 */
	pointOfInterestCategory: string | null;

	/**
	 * @since 9.0
	 */
	timeZone: NSTimeZone | null;

	url: NSURL | null;

	readonly writableTypeIdentifiersForItemProvider: NSArray<string>; // inherited from NSItemProviderWriting

	static readonly readableTypeIdentifiersForItemProvider: NSArray<string>; // inherited from NSItemProviderReading

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	static readonly writableTypeIdentifiersForItemProvider: NSArray<string>; // inherited from NSItemProviderWriting

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 26.0
	 */
	constructor(o: { location: CLLocation; address: MKAddress | null; });

	/**
	 * @since 6.0
	 * @deprecated 26.0
	 */
	constructor(o: { placemark: MKPlacemark; });

	constructor(args: interop.Args<{}, MKMapItem.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 26.0
	 */
	initWithLocationAddress(location: CLLocation, address: MKAddress | null): this;

	/**
	 * @since 6.0
	 * @deprecated 26.0
	 */
	initWithPlacemark(placemark: MKPlacemark): this;

	itemProviderVisibilityForRepresentationWithTypeIdentifier(typeIdentifier: string): NSItemProviderRepresentationVisibility;

	loadDataWithTypeIdentifierForItemProviderCompletionHandler(typeIdentifier: string, completionHandler: (p1: NSData | null, p2: NSError | null) => void): NSProgress | null;

	openInMapsWithLaunchOptions(launchOptions: NSDictionary<string, any> | null): boolean;

	/**
	 * @since 13.2
	 */
	openInMapsWithLaunchOptionsFromSceneCompletionHandler(launchOptions: NSDictionary<string, any> | null, scene: UIScene | null, completion: (p1: boolean) => void | null): void;
}

export namespace MKMapItem {
	/** The initializer token objects MKMapItem answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { location: CLLocation; address: MKAddress | null; } | { placemark: MKPlacemark; };
}

/**
 * @since 18.0
 */
export class MKMapItemAnnotation extends NSObject implements MKAnnotation {

	readonly mapItem: MKMapItem;

	readonly coordinate: CLLocationCoordinate2D; // inherited from MKAnnotation

	readonly subtitle: string | null; // inherited from MKAnnotation

	readonly title: string | null; // inherited from MKAnnotation

	constructor(o: { mapItem: MKMapItem; });

	constructor(args: interop.Args<{}, MKMapItemAnnotation.Initializers>);

	initWithMapItem(mapItem: MKMapItem): this;

	/**
	 * @since 4.0
	 */
	setCoordinate(newCoordinate: CLLocationCoordinate2D): void;
}

export namespace MKMapItemAnnotation {
	/** The initializer token objects MKMapItemAnnotation answers to, for [interop.initializer.args]. */
	type Initializers = { mapItem: MKMapItem; };
}

/**
 * @since 18.0
 */
export const enum MKMapItemDetailSelectionAccessoryCalloutStyle {

	Automatic = 0,

	Full = 1,

	Compact = 2
}

/**
 * @since 18.0
 */
export class MKMapItemDetailSelectionAccessoryPresentationStyle extends NSObject {

	static automaticWithPresentationViewController(presentationViewController: UIViewController | null): MKMapItemDetailSelectionAccessoryPresentationStyle;

	static calloutWithCalloutStyle(style: MKMapItemDetailSelectionAccessoryCalloutStyle): MKMapItemDetailSelectionAccessoryPresentationStyle;

	static sheetPresentedFromViewController(viewController: UIViewController): MKMapItemDetailSelectionAccessoryPresentationStyle;

	static readonly callout: MKMapItemDetailSelectionAccessoryPresentationStyle;

	static readonly openInMaps: MKMapItemDetailSelectionAccessoryPresentationStyle;
}

export namespace MKMapItemDetailSelectionAccessoryPresentationStyle {
	/** The initializer token objects MKMapItemDetailSelectionAccessoryPresentationStyle answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 18.0
 */
export class MKMapItemDetailViewController extends UIViewController {

	delegate: MKMapItemDetailViewControllerDelegate | null;

	mapItem: MKMapItem | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { mapItem: MKMapItem | null; });

	constructor(o: { mapItem: MKMapItem | null; displaysMap: boolean; });

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(args: interop.Args<{}, MKMapItemDetailViewController.Initializers>);

	initWithMapItem(mapItem: MKMapItem | null): this;

	initWithMapItemDisplaysMap(mapItem: MKMapItem | null, displaysMap: boolean): this;
}

export namespace MKMapItemDetailViewController {
	/** The initializer token objects MKMapItemDetailViewController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { mapItem: MKMapItem | null; } | { mapItem: MKMapItem | null; displaysMap: boolean; } | { nibName: string | null; bundle: NSBundle | null; };
}

/**
 * @since 18.0
 */
export interface MKMapItemDetailViewControllerDelegate extends NSObjectProtocol {

	mapItemDetailViewControllerDidFinish(detailViewController: MKMapItemDetailViewController): void;
}
export var MKMapItemDetailViewControllerDelegate: {

	prototype: MKMapItemDetailViewControllerDelegate;
};

/**
 * @since 18.0
 */
export class MKMapItemIdentifier extends NSObject implements NSCopying, NSSecureCoding {

	readonly identifierString: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { identifierString: string; });

	constructor(args: interop.Args<{}, MKMapItemIdentifier.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithIdentifierString(string: string): this;
}

export namespace MKMapItemIdentifier {
	/** The initializer token objects MKMapItemIdentifier answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { identifierString: string; };
}

/**
 * @since 16.0
 */
export class MKMapItemRequest extends NSObject {

	readonly cancelled: boolean;

	/**
	 * @since 16.0
	 * @deprecated 18.0
	 */
	readonly featureAnnotation: MKMapFeatureAnnotation;

	readonly loading: boolean;

	/**
	 * @since 18.0
	 */
	readonly mapFeatureAnnotation: MKMapFeatureAnnotation | null;

	/**
	 * @since 18.0
	 */
	readonly mapItemIdentifier: MKMapItemIdentifier | null;

	/**
	 * @since 16.0
	 */
	constructor(o: { mapFeatureAnnotation: MKMapFeatureAnnotation; });

	/**
	 * @since 18.0
	 */
	constructor(o: { mapItemIdentifier: MKMapItemIdentifier; });

	constructor(args: interop.Args<{}, MKMapItemRequest.Initializers>);

	cancel(): void;

	getMapItemWithCompletionHandler(completionHandler: (p1: MKMapItem | null, p2: NSError | null) => void): void;

	/**
	 * @since 16.0
	 */
	initWithMapFeatureAnnotation(mapFeatureAnnotation: MKMapFeatureAnnotation): this;

	/**
	 * @since 18.0
	 */
	initWithMapItemIdentifier(identifier: MKMapItemIdentifier): this;
}

export namespace MKMapItemRequest {
	/** The initializer token objects MKMapItemRequest answers to, for [interop.initializer.args]. */
	type Initializers = { mapFeatureAnnotation: MKMapFeatureAnnotation; } | { mapItemIdentifier: MKMapItemIdentifier; };
}

/**
 * @since 11.0
 */
export var MKMapItemTypeIdentifier: string;

export interface MKMapPoint {
	x: number;
	y: number;
}
export var MKMapPoint: interop.StructType<MKMapPoint>;

/**
 * @since 4.0
 */
export function MKMapPointForCoordinate(coordinate: CLLocationCoordinate2D): MKMapPoint;

/**
 * @since 4.0
 */
export function MKMapPointsPerMeterAtLatitude(latitude: number): number;

export interface MKMapRect {
	origin: MKMapPoint;
	size: MKMapSize;
}
export var MKMapRect: interop.StructType<MKMapRect>;

/**
 * @since 4.0
 */
export function MKMapRectContainsPoint(rect: MKMapRect, point: MKMapPoint): boolean;

/**
 * @since 4.0
 */
export function MKMapRectContainsRect(rect1: MKMapRect, rect2: MKMapRect): boolean;

/**
 * @since 4.0
 */
export function MKMapRectDivide(rect: MKMapRect, slice: interop.Pointer | interop.Reference<MKMapRect> | ArrayBufferLike | ArrayBufferView, remainder: interop.Pointer | interop.Reference<MKMapRect> | ArrayBufferLike | ArrayBufferView, amount: number, edge: CGRectEdge): void;

/**
 * @since 4.0
 */
export function MKMapRectInset(rect: MKMapRect, dx: number, dy: number): MKMapRect;

/**
 * @since 4.0
 */
export function MKMapRectIntersection(rect1: MKMapRect, rect2: MKMapRect): MKMapRect;

/**
 * @since 4.0
 */
export function MKMapRectIntersectsRect(rect1: MKMapRect, rect2: MKMapRect): boolean;

/**
 * @since 4.0
 */
export var MKMapRectNull: MKMapRect;

/**
 * @since 4.0
 */
export function MKMapRectOffset(rect: MKMapRect, dx: number, dy: number): MKMapRect;

/**
 * @since 4.0
 */
export function MKMapRectRemainder(rect: MKMapRect): MKMapRect;

/**
 * @since 4.0
 */
export function MKMapRectSpans180thMeridian(rect: MKMapRect): boolean;

/**
 * @since 4.0
 */
export function MKMapRectUnion(rect1: MKMapRect, rect2: MKMapRect): MKMapRect;

/**
 * @since 4.0
 */
export var MKMapRectWorld: MKMapRect;

export interface MKMapSize {
	width: number;
	height: number;
}
export var MKMapSize: interop.StructType<MKMapSize>;

/**
 * @since 4.0
 */
export var MKMapSizeWorld: MKMapSize;

/**
 * @since 7.0
 */
export class MKMapSnapshot extends NSObject {

	readonly image: UIImage;

	/**
	 * @since 13.0
	 */
	readonly traitCollection: UITraitCollection;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MKMapSnapshot.Initializers>);

	pointForCoordinate(coordinate: CLLocationCoordinate2D): CGPoint;
}

export namespace MKMapSnapshot {
	/** The initializer token objects MKMapSnapshot answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 7.0
 */
export class MKMapSnapshotOptions extends NSObject implements NSCopying {

	camera: MKMapCamera;

	mapRect: MKMapRect;

	/**
	 * @since 7.0
	 * @deprecated 100000
	 */
	mapType: MKMapType;

	/**
	 * @since 13.0
	 * @deprecated 100000
	 */
	pointOfInterestFilter: MKPointOfInterestFilter | null;

	/**
	 * @since 17.0
	 */
	preferredConfiguration: MKMapConfiguration;

	region: MKCoordinateRegion;

	/**
	 * @since 7.0
	 * @deprecated 100000
	 */
	scale: number;

	/**
	 * @since 7.0
	 * @deprecated 100000
	 */
	showsBuildings: boolean;

	/**
	 * @since 7.0
	 * @deprecated 13.0
	 */
	showsPointsOfInterest: boolean;

	size: CGSize;

	/**
	 * @since 13.0
	 */
	traitCollection: UITraitCollection;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MKMapSnapshotOptions.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace MKMapSnapshotOptions {
	/** The initializer token objects MKMapSnapshotOptions answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 7.0
 */
export class MKMapSnapshotter extends NSObject {

	readonly loading: boolean;

	constructor(); // inherited from NSObject

	constructor(o: { options: MKMapSnapshotOptions; });

	constructor(args: interop.Args<{}, MKMapSnapshotter.Initializers>);

	cancel(): void;

	initWithOptions(options: MKMapSnapshotOptions): this;

	startWithCompletionHandler(completionHandler: (p1: MKMapSnapshot | null, p2: NSError | null) => void): void;

	startWithQueueCompletionHandler(queue: NSObject & OS_dispatch_queue, completionHandler: (p1: MKMapSnapshot | null, p2: NSError | null) => void): void;
}

export namespace MKMapSnapshotter {
	/** The initializer token objects MKMapSnapshotter answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { options: MKMapSnapshotOptions; };
}

/**
 * @since 3.0
 */
export const enum MKMapType {

	Standard = 0,

	Satellite = 1,

	Hybrid = 2,

	SatelliteFlyover = 3,

	HybridFlyover = 4,

	MutedStandard = 5
}

/**
 * @since 3.0
 */
export class MKMapView extends UIView implements NSCoding {

	static appearance(): MKMapView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	static appearanceForTraitCollection(trait: UITraitCollection): MKMapView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static appearanceForTraitCollectionWhenContainedIn(trait: UITraitCollection, ContainerClass: typeof NSObject | null): MKMapView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceForTraitCollectionWhenContainedInInstancesOfClasses(trait: UITraitCollection, containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): MKMapView; // inherited from UIAppearance

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static appearanceWhenContainedIn(ContainerClass: typeof NSObject | null): MKMapView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceWhenContainedInInstancesOfClasses(containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): MKMapView; // inherited from UIAppearance

	readonly annotationVisibleRect: CGRect;

	readonly annotations: NSArray<MKAnnotation>;

	/**
	 * @since 7.0
	 */
	camera: MKMapCamera;

	/**
	 * @since 13.0
	 */
	cameraBoundary: MKMapCameraBoundary | null;

	/**
	 * @since 13.0
	 */
	cameraZoomRange: MKMapCameraZoomRange;

	centerCoordinate: CLLocationCoordinate2D;

	delegate: MKMapViewDelegate | null;

	/**
	 * @since 3.0
	 * @deprecated 100000
	 */
	mapType: MKMapType;

	/**
	 * @since 4.0
	 */
	readonly overlays: NSArray<MKOverlay>;

	/**
	 * @since 17.0
	 */
	pitchButtonVisibility: MKFeatureVisibility;

	/**
	 * @since 7.0
	 */
	pitchEnabled: boolean;

	/**
	 * @since 13.0
	 * @deprecated 100000
	 */
	pointOfInterestFilter: MKPointOfInterestFilter | null;

	/**
	 * @since 16.0
	 */
	preferredConfiguration: MKMapConfiguration;

	region: MKCoordinateRegion;

	/**
	 * @since 7.0
	 */
	rotateEnabled: boolean;

	scrollEnabled: boolean;

	/**
	 * @since 16.0
	 */
	selectableMapFeatures: MKMapFeatureOptions;

	selectedAnnotations: NSArray<MKAnnotation>;

	/**
	 * @since 7.0
	 * @deprecated 100000
	 */
	showsBuildings: boolean;

	/**
	 * @since 9.0
	 */
	showsCompass: boolean;

	/**
	 * @since 7.0
	 * @deprecated 13.0
	 */
	showsPointsOfInterest: boolean;

	/**
	 * @since 9.0
	 */
	showsScale: boolean;

	/**
	 * @since 9.0
	 * @deprecated 100000
	 */
	showsTraffic: boolean;

	showsUserLocation: boolean;

	/**
	 * @since 17.0
	 */
	showsUserTrackingButton: boolean;

	readonly userLocation: MKUserLocation;

	readonly userLocationVisible: boolean;

	/**
	 * @since 5.0
	 */
	userTrackingMode: MKUserTrackingMode;

	visibleMapRect: MKMapRect;

	zoomEnabled: boolean;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { frame: CGRect; }); // inherited from UIView

	constructor(args: interop.Args<{}, MKMapView.Initializers>);

	addAnnotation(annotation: MKAnnotation): void;

	addAnnotations(annotations: NSArray<MKAnnotation> | MKAnnotation[]): void;

	/**
	 * @since 4.0
	 */
	addOverlay(overlay: MKOverlay): void;

	/**
	 * @since 7.0
	 */
	addOverlayLevel(overlay: MKOverlay, level: MKOverlayLevel): void;

	/**
	 * @since 4.0
	 */
	addOverlays(overlays: NSArray<MKOverlay> | MKOverlay[]): void;

	/**
	 * @since 7.0
	 */
	addOverlaysLevel(overlays: NSArray<MKOverlay> | MKOverlay[], level: MKOverlayLevel): void;

	/**
	 * @since 4.2
	 */
	annotationsInMapRect(mapRect: MKMapRect): NSSet<MKAnnotation>;

	convertCoordinateToPointToView(coordinate: CLLocationCoordinate2D, view: UIView | null): CGPoint;

	convertPointToCoordinateFromView(point: CGPoint, view: UIView | null): CLLocationCoordinate2D;

	convertRectToRegionFromView(rect: CGRect, view: UIView | null): MKCoordinateRegion;

	convertRegionToRectToView(region: MKCoordinateRegion, view: UIView | null): CGRect;

	dequeueReusableAnnotationViewWithIdentifier(identifier: string): MKAnnotationView | null;

	/**
	 * @since 11.0
	 */
	dequeueReusableAnnotationViewWithIdentifierForAnnotation(identifier: string, annotation: MKAnnotation): MKAnnotationView;

	deselectAnnotationAnimated(annotation: MKAnnotation | null, animated: boolean): void;

	/**
	 * @since 4.0
	 */
	exchangeOverlayAtIndexWithOverlayAtIndex(index1: number, index2: number): void;

	/**
	 * @since 7.0
	 */
	exchangeOverlayWithOverlay(overlay1: MKOverlay, overlay2: MKOverlay): void;

	/**
	 * @since 4.0
	 */
	insertOverlayAboveOverlay(overlay: MKOverlay, sibling: MKOverlay): void;

	/**
	 * @since 4.0
	 */
	insertOverlayAtIndex(overlay: MKOverlay, index: number): void;

	/**
	 * @since 7.0
	 */
	insertOverlayAtIndexLevel(overlay: MKOverlay, index: number, level: MKOverlayLevel): void;

	/**
	 * @since 4.0
	 */
	insertOverlayBelowOverlay(overlay: MKOverlay, sibling: MKOverlay): void;

	mapRectThatFits(mapRect: MKMapRect): MKMapRect;

	mapRectThatFitsEdgePadding(mapRect: MKMapRect, insets: UIEdgeInsets): MKMapRect;

	/**
	 * @since 7.0
	 */
	overlaysInLevel(level: MKOverlayLevel): NSArray<MKOverlay>;

	regionThatFits(region: MKCoordinateRegion): MKCoordinateRegion;

	/**
	 * @since 11.0
	 */
	registerClassForAnnotationViewWithReuseIdentifier(viewClass: typeof NSObject | null, identifier: string): void;

	removeAnnotation(annotation: MKAnnotation): void;

	removeAnnotations(annotations: NSArray<MKAnnotation> | MKAnnotation[]): void;

	/**
	 * @since 4.0
	 */
	removeOverlay(overlay: MKOverlay): void;

	/**
	 * @since 4.0
	 */
	removeOverlays(overlays: NSArray<MKOverlay> | MKOverlay[]): void;

	/**
	 * @since 7.0
	 */
	rendererForOverlay(overlay: MKOverlay): MKOverlayRenderer | null;

	selectAnnotationAnimated(annotation: MKAnnotation, animated: boolean): void;

	/**
	 * @since 7.0
	 */
	setCameraAnimated(camera: MKMapCamera, animated: boolean): void;

	/**
	 * @since 13.0
	 */
	setCameraBoundaryAnimated(cameraBoundary: MKMapCameraBoundary | null, animated: boolean): void;

	/**
	 * @since 13.0
	 */
	setCameraZoomRangeAnimated(cameraZoomRange: MKMapCameraZoomRange | null, animated: boolean): void;

	setCenterCoordinateAnimated(coordinate: CLLocationCoordinate2D, animated: boolean): void;

	setRegionAnimated(region: MKCoordinateRegion, animated: boolean): void;

	/**
	 * @since 5.0
	 */
	setUserTrackingModeAnimated(mode: MKUserTrackingMode, animated: boolean): void;

	setVisibleMapRectAnimated(mapRect: MKMapRect, animate: boolean): void;

	setVisibleMapRectEdgePaddingAnimated(mapRect: MKMapRect, insets: UIEdgeInsets, animate: boolean): void;

	/**
	 * @since 7.0
	 */
	showAnnotationsAnimated(annotations: NSArray<MKAnnotation> | MKAnnotation[], animated: boolean): void;

	viewForAnnotation(annotation: MKAnnotation): MKAnnotationView | null;

	/**
	 * @since 4.0
	 * @deprecated 13.0
	 */
	viewForOverlay(overlay: MKOverlay): MKOverlayView;
}

export namespace MKMapView {
	/** The initializer token objects MKMapView answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { frame: CGRect; };
}

/**
 * @since 11.0
 */
export var MKMapViewDefaultAnnotationViewReuseIdentifier: string;

/**
 * @since 11.0
 */
export var MKMapViewDefaultClusterAnnotationViewReuseIdentifier: string;

export interface MKMapViewDelegate extends NSObjectProtocol {

	mapViewAnnotationViewCalloutAccessoryControlTapped?(mapView: MKMapView, view: MKAnnotationView, control: UIControl): void;

	/**
	 * @since 4.0
	 */
	mapViewAnnotationViewDidChangeDragStateFromOldState?(mapView: MKMapView, view: MKAnnotationView, newState: MKAnnotationViewDragState, oldState: MKAnnotationViewDragState): void;

	/**
	 * @since 11.0
	 */
	mapViewClusterAnnotationForMemberAnnotations?(mapView: MKMapView, memberAnnotations: NSArray<MKAnnotation> | MKAnnotation[]): MKClusterAnnotation;

	mapViewDidAddAnnotationViews?(mapView: MKMapView, views: NSArray<MKAnnotationView> | MKAnnotationView[]): void;

	/**
	 * @since 7.0
	 */
	mapViewDidAddOverlayRenderers?(mapView: MKMapView, renderers: NSArray<MKOverlayRenderer> | MKOverlayRenderer[]): void;

	/**
	 * @since 4.0
	 * @deprecated 13.0
	 */
	mapViewDidAddOverlayViews?(mapView: MKMapView, overlayViews: NSArray<any> | any[]): void;

	/**
	 * @since 5.0
	 */
	mapViewDidChangeUserTrackingModeAnimated?(mapView: MKMapView, mode: MKUserTrackingMode, animated: boolean): void;

	/**
	 * @since 11
	 */
	mapViewDidChangeVisibleRegion?(mapView: MKMapView): void;

	/**
	 * @since 16.0
	 */
	mapViewDidDeselectAnnotation?(mapView: MKMapView, annotation: MKAnnotation): void;

	/**
	 * @since 4.0
	 */
	mapViewDidDeselectAnnotationView?(mapView: MKMapView, view: MKAnnotationView): void;

	mapViewDidFailLoadingMapWithError?(mapView: MKMapView, error: NSError): void;

	/**
	 * @since 4.0
	 */
	mapViewDidFailToLocateUserWithError?(mapView: MKMapView, error: NSError): void;

	mapViewDidFinishLoadingMap?(mapView: MKMapView): void;

	/**
	 * @since 7.0
	 */
	mapViewDidFinishRenderingMapFullyRendered?(mapView: MKMapView, fullyRendered: boolean): void;

	/**
	 * @since 16.0
	 */
	mapViewDidSelectAnnotation?(mapView: MKMapView, annotation: MKAnnotation): void;

	/**
	 * @since 4.0
	 */
	mapViewDidSelectAnnotationView?(mapView: MKMapView, view: MKAnnotationView): void;

	/**
	 * @since 4.0
	 */
	mapViewDidStopLocatingUser?(mapView: MKMapView): void;

	/**
	 * @since 4.0
	 */
	mapViewDidUpdateUserLocation?(mapView: MKMapView, userLocation: MKUserLocation): void;

	mapViewRegionDidChangeAnimated?(mapView: MKMapView, animated: boolean): void;

	mapViewRegionWillChangeAnimated?(mapView: MKMapView, animated: boolean): void;

	/**
	 * @since 7.0
	 */
	mapViewRendererForOverlay?(mapView: MKMapView, overlay: MKOverlay): MKOverlayRenderer;

	/**
	 * @since 18.0
	 */
	mapViewSelectionAccessoryForAnnotation?(mapView: MKMapView, annotation: MKAnnotation): MKSelectionAccessory | null;

	mapViewViewForAnnotation?(mapView: MKMapView, annotation: MKAnnotation): MKAnnotationView | null;

	/**
	 * @since 4.0
	 * @deprecated 13.0
	 */
	mapViewViewForOverlay?(mapView: MKMapView, overlay: MKOverlay): MKOverlayView;

	mapViewWillStartLoadingMap?(mapView: MKMapView): void;

	/**
	 * @since 4.0
	 */
	mapViewWillStartLocatingUser?(mapView: MKMapView): void;

	/**
	 * @since 7.0
	 */
	mapViewWillStartRenderingMap?(mapView: MKMapView): void;
}
export var MKMapViewDelegate: {

	prototype: MKMapViewDelegate;
};

/**
 * @since 11.0
 */
export class MKMarkerAnnotationView extends MKAnnotationView {

	static appearance(): MKMarkerAnnotationView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	static appearanceForTraitCollection(trait: UITraitCollection): MKMarkerAnnotationView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static appearanceForTraitCollectionWhenContainedIn(trait: UITraitCollection, ContainerClass: typeof NSObject | null): MKMarkerAnnotationView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceForTraitCollectionWhenContainedInInstancesOfClasses(trait: UITraitCollection, containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): MKMarkerAnnotationView; // inherited from UIAppearance

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static appearanceWhenContainedIn(ContainerClass: typeof NSObject | null): MKMarkerAnnotationView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceWhenContainedInInstancesOfClasses(containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): MKMarkerAnnotationView; // inherited from UIAppearance

	animatesWhenAdded: boolean;

	glyphImage: UIImage | null;

	glyphText: string | null;

	glyphTintColor: UIColor | null;

	markerTintColor: UIColor | null;

	selectedGlyphImage: UIImage | null;

	subtitleVisibility: MKFeatureVisibility;

	titleVisibility: MKFeatureVisibility;

	constructor(); // inherited from NSObject

	constructor(o: { annotation: MKAnnotation | null; reuseIdentifier: string | null; }); // inherited from MKAnnotationView

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { frame: CGRect; }); // inherited from UIView

	constructor(args: interop.Args<{}, MKMarkerAnnotationView.Initializers>);
}

export namespace MKMarkerAnnotationView {
	/** The initializer token objects MKMarkerAnnotationView answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { annotation: MKAnnotation | null; reuseIdentifier: string | null; } | { coder: NSCoder; } | { frame: CGRect; };
}

/**
 * @since 4.0
 */
export function MKMetersBetweenMapPoints(a: MKMapPoint, b: MKMapPoint): number;

/**
 * @since 4.0
 */
export function MKMetersPerMapPointAtLatitude(latitude: number): number;

/**
 * @since 4.0
 */
export class MKMultiPoint extends MKShape implements MKGeoJSONObject {

	readonly pointCount: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MKMultiPoint.Initializers>);

	getCoordinatesRange(coords: interop.Pointer | interop.Reference<CLLocationCoordinate2D> | ArrayBufferLike | ArrayBufferView, range: NSRange): void;

	/**
	 * @since 14.0
	 */
	locationAtPointIndex(index: number): number;

	/**
	 * @since 14.0
	 */
	locationsAtPointIndexes(indexes: NSIndexSet): NSArray<number>;

	points(): interop.Pointer | interop.Reference<MKMapPoint> | null;
}

export namespace MKMultiPoint {
	/** The initializer token objects MKMultiPoint answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 13.0
 */
export class MKMultiPolygon extends MKShape implements MKGeoJSONObject, MKOverlay {

	readonly polygons: NSArray<MKPolygon>;

	readonly boundingMapRect: MKMapRect; // inherited from MKOverlay

	readonly canReplaceMapContent: boolean; // inherited from MKOverlay

	readonly subtitle: string | null; // inherited from MKAnnotation

	readonly title: string | null; // inherited from MKAnnotation

	constructor(); // inherited from NSObject

	constructor(o: { polygons: NSArray<MKPolygon> | MKPolygon[]; });

	constructor(args: interop.Args<{}, MKMultiPolygon.Initializers>);

	initWithPolygons(polygons: NSArray<MKPolygon> | MKPolygon[]): this;

	intersectsMapRect(mapRect: MKMapRect): boolean;
}

export namespace MKMultiPolygon {
	/** The initializer token objects MKMultiPolygon answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { polygons: NSArray<MKPolygon> | MKPolygon[]; };
}

/**
 * @since 13.0
 */
export class MKMultiPolygonRenderer extends MKOverlayPathRenderer {

	readonly multiPolygon: MKMultiPolygon;

	constructor(); // inherited from NSObject

	constructor(o: { multiPolygon: MKMultiPolygon; });

	constructor(o: { overlay: MKOverlay; }); // inherited from MKOverlayRenderer

	constructor(args: interop.Args<{}, MKMultiPolygonRenderer.Initializers>);

	initWithMultiPolygon(multiPolygon: MKMultiPolygon): this;
}

export namespace MKMultiPolygonRenderer {
	/** The initializer token objects MKMultiPolygonRenderer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { multiPolygon: MKMultiPolygon; } | { overlay: MKOverlay; };
}

/**
 * @since 13.0
 */
export class MKMultiPolyline extends MKShape implements MKGeoJSONObject, MKOverlay {

	readonly polylines: NSArray<MKPolyline>;

	readonly boundingMapRect: MKMapRect; // inherited from MKOverlay

	readonly canReplaceMapContent: boolean; // inherited from MKOverlay

	readonly subtitle: string | null; // inherited from MKAnnotation

	readonly title: string | null; // inherited from MKAnnotation

	constructor(); // inherited from NSObject

	constructor(o: { polylines: NSArray<MKPolyline> | MKPolyline[]; });

	constructor(args: interop.Args<{}, MKMultiPolyline.Initializers>);

	initWithPolylines(polylines: NSArray<MKPolyline> | MKPolyline[]): this;

	intersectsMapRect(mapRect: MKMapRect): boolean;
}

export namespace MKMultiPolyline {
	/** The initializer token objects MKMultiPolyline answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { polylines: NSArray<MKPolyline> | MKPolyline[]; };
}

/**
 * @since 13.0
 */
export class MKMultiPolylineRenderer extends MKOverlayPathRenderer {

	readonly multiPolyline: MKMultiPolyline;

	constructor(); // inherited from NSObject

	constructor(o: { multiPolyline: MKMultiPolyline; });

	constructor(o: { overlay: MKOverlay; }); // inherited from MKOverlayRenderer

	constructor(args: interop.Args<{}, MKMultiPolylineRenderer.Initializers>);

	initWithMultiPolyline(multiPolyline: MKMultiPolyline): this;
}

export namespace MKMultiPolylineRenderer {
	/** The initializer token objects MKMultiPolylineRenderer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { multiPolyline: MKMultiPolyline; } | { overlay: MKOverlay; };
}

/**
 * @since 4.0
 */
export interface MKOverlay extends MKAnnotation {

	boundingMapRect: MKMapRect;

	canReplaceMapContent: boolean;

	intersectsMapRect?(mapRect: MKMapRect): boolean;
}
export var MKOverlay: {

	prototype: MKOverlay;
};

/**
 * @since 7.0
 */
export const enum MKOverlayLevel {

	AboveRoads = 0,

	AboveLabels = 1
}

/**
 * @since 7.0
 */
export class MKOverlayPathRenderer extends MKOverlayRenderer {

	fillColor: UIColor | null;

	lineCap: CGLineCap;

	lineDashPattern: NSArray<number> | null;

	lineDashPhase: number;

	lineJoin: CGLineJoin;

	lineWidth: number;

	miterLimit: number;

	path: any;

	/**
	 * @since 13.0
	 */
	shouldRasterize: boolean;

	strokeColor: UIColor | null;

	constructor(); // inherited from NSObject

	constructor(o: { overlay: MKOverlay; }); // inherited from MKOverlayRenderer

	constructor(args: interop.Args<{}, MKOverlayPathRenderer.Initializers>);

	applyFillPropertiesToContextAtZoomScale(context: any, zoomScale: number): void;

	applyStrokePropertiesToContextAtZoomScale(context: any, zoomScale: number): void;

	createPath(): void;

	fillPathInContext(path: any, context: any): void;

	invalidatePath(): void;

	strokePathInContext(path: any, context: any): void;
}

export namespace MKOverlayPathRenderer {
	/** The initializer token objects MKOverlayPathRenderer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { overlay: MKOverlay; };
}

/**
 * @since 4.0
 * @deprecated 13.0
 */
export class MKOverlayPathView extends MKOverlayView {

	static appearance(): MKOverlayPathView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	static appearanceForTraitCollection(trait: UITraitCollection): MKOverlayPathView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static appearanceForTraitCollectionWhenContainedIn(trait: UITraitCollection, ContainerClass: typeof NSObject | null): MKOverlayPathView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceForTraitCollectionWhenContainedInInstancesOfClasses(trait: UITraitCollection, containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): MKOverlayPathView; // inherited from UIAppearance

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static appearanceWhenContainedIn(ContainerClass: typeof NSObject | null): MKOverlayPathView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceWhenContainedInInstancesOfClasses(containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): MKOverlayPathView; // inherited from UIAppearance

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	fillColor: UIColor;

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	lineCap: CGLineCap;

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	lineDashPattern: NSArray<any>;

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	lineDashPhase: number;

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	lineJoin: CGLineJoin;

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	lineWidth: number;

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	miterLimit: number;

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	path: any;

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	strokeColor: UIColor;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { frame: CGRect; }); // inherited from UIView

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	constructor(o: { overlay: MKOverlay; }); // inherited from MKOverlayView

	constructor(args: interop.Args<{}, MKOverlayPathView.Initializers>);

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	applyFillPropertiesToContextAtZoomScale(context: any, zoomScale: number): void;

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	applyStrokePropertiesToContextAtZoomScale(context: any, zoomScale: number): void;

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	createPath(): void;

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	fillPathInContext(path: any, context: any): void;

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	invalidatePath(): void;

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	strokePathInContext(path: any, context: any): void;
}

export namespace MKOverlayPathView {
	/** The initializer token objects MKOverlayPathView answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { frame: CGRect; } | { overlay: MKOverlay; };
}

/**
 * @since 7.0
 */
export class MKOverlayRenderer extends NSObject {

	alpha: number;

	/**
	 * @since 16.0
	 */
	blendMode: CGBlendMode;

	readonly contentScaleFactor: number;

	readonly overlay: MKOverlay;

	constructor(); // inherited from NSObject

	constructor(o: { overlay: MKOverlay; });

	constructor(args: interop.Args<{}, MKOverlayRenderer.Initializers>);

	canDrawMapRectZoomScale(mapRect: MKMapRect, zoomScale: number): boolean;

	drawMapRectZoomScaleInContext(mapRect: MKMapRect, zoomScale: number, context: any): void;

	initWithOverlay(overlay: MKOverlay): this;

	mapPointForPoint(point: CGPoint): MKMapPoint;

	mapRectForRect(rect: CGRect): MKMapRect;

	pointForMapPoint(mapPoint: MKMapPoint): CGPoint;

	rectForMapRect(mapRect: MKMapRect): CGRect;

	setNeedsDisplay(): void;

	setNeedsDisplayInMapRect(mapRect: MKMapRect): void;

	setNeedsDisplayInMapRectZoomScale(mapRect: MKMapRect, zoomScale: number): void;
}

export namespace MKOverlayRenderer {
	/** The initializer token objects MKOverlayRenderer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { overlay: MKOverlay; };
}

/**
 * @since 4.0
 * @deprecated 13.0
 */
export class MKOverlayView extends UIView {

	static appearance(): MKOverlayView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	static appearanceForTraitCollection(trait: UITraitCollection): MKOverlayView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static appearanceForTraitCollectionWhenContainedIn(trait: UITraitCollection, ContainerClass: typeof NSObject | null): MKOverlayView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceForTraitCollectionWhenContainedInInstancesOfClasses(trait: UITraitCollection, containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): MKOverlayView; // inherited from UIAppearance

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static appearanceWhenContainedIn(ContainerClass: typeof NSObject | null): MKOverlayView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceWhenContainedInInstancesOfClasses(containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): MKOverlayView; // inherited from UIAppearance

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	readonly overlay: MKOverlay;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { frame: CGRect; }); // inherited from UIView

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	constructor(o: { overlay: MKOverlay; });

	constructor(args: interop.Args<{}, MKOverlayView.Initializers>);

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	canDrawMapRectZoomScale(mapRect: MKMapRect, zoomScale: number): boolean;

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	drawMapRectZoomScaleInContext(mapRect: MKMapRect, zoomScale: number, context: any): void;

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	initWithOverlay(overlay: MKOverlay): this;

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	mapPointForPoint(point: CGPoint): MKMapPoint;

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	mapRectForRect(rect: CGRect): MKMapRect;

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	pointForMapPoint(mapPoint: MKMapPoint): CGPoint;

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	rectForMapRect(mapRect: MKMapRect): CGRect;

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	setNeedsDisplayInMapRect(mapRect: MKMapRect): void;

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	setNeedsDisplayInMapRectZoomScale(mapRect: MKMapRect, zoomScale: number): void;
}

export namespace MKOverlayView {
	/** The initializer token objects MKOverlayView answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { frame: CGRect; } | { overlay: MKOverlay; };
}

/**
 * @since 3.0
 * @deprecated 9.0
 */
export const enum MKPinAnnotationColor {

	Red = 0,

	Green = 1,

	Purple = 2
}

/**
 * @since 3.0
 * @deprecated 16.0
 */
export class MKPinAnnotationView extends MKAnnotationView {

	static appearance(): MKPinAnnotationView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	static appearanceForTraitCollection(trait: UITraitCollection): MKPinAnnotationView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static appearanceForTraitCollectionWhenContainedIn(trait: UITraitCollection, ContainerClass: typeof NSObject | null): MKPinAnnotationView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceForTraitCollectionWhenContainedInInstancesOfClasses(trait: UITraitCollection, containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): MKPinAnnotationView; // inherited from UIAppearance

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static appearanceWhenContainedIn(ContainerClass: typeof NSObject | null): MKPinAnnotationView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceWhenContainedInInstancesOfClasses(containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): MKPinAnnotationView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static greenPinColor(): UIColor;

	/**
	 * @since 9.0
	 */
	static purplePinColor(): UIColor;

	/**
	 * @since 9.0
	 */
	static redPinColor(): UIColor;

	animatesDrop: boolean;

	/**
	 * @since 3.0
	 * @deprecated 9.0
	 */
	pinColor: MKPinAnnotationColor;

	/**
	 * @since 9.0
	 */
	pinTintColor: UIColor;

	constructor(); // inherited from NSObject

	constructor(o: { annotation: MKAnnotation | null; reuseIdentifier: string | null; }); // inherited from MKAnnotationView

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { frame: CGRect; }); // inherited from UIView

	constructor(args: interop.Args<{}, MKPinAnnotationView.Initializers>);
}

export namespace MKPinAnnotationView {
	/** The initializer token objects MKPinAnnotationView answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { annotation: MKAnnotation | null; reuseIdentifier: string | null; } | { coder: NSCoder; } | { frame: CGRect; };
}

/**
 * @since 3.0
 * @deprecated 26.0
 */
export class MKPlacemark extends CLPlacemark implements MKAnnotation {

	readonly countryCode: string | null;

	readonly coordinate: CLLocationCoordinate2D; // inherited from MKAnnotation

	readonly subtitle: string | null; // inherited from MKAnnotation

	readonly title: string | null; // inherited from MKAnnotation

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 10.0
	 */
	constructor(o: { coordinate: CLLocationCoordinate2D; });

	constructor(o: { coordinate: CLLocationCoordinate2D; addressDictionary: NSDictionary<string, any> | null; });

	/**
	 * @since 10.0
	 */
	constructor(o: { coordinate: CLLocationCoordinate2D; postalAddress: CNPostalAddress; });

	constructor(o: { placemark: CLPlacemark; }); // inherited from CLPlacemark

	constructor(args: interop.Args<{}, MKPlacemark.Initializers>);

	/**
	 * @since 10.0
	 */
	initWithCoordinate(coordinate: CLLocationCoordinate2D): this;

	initWithCoordinateAddressDictionary(coordinate: CLLocationCoordinate2D, addressDictionary: NSDictionary<string, any> | null): this;

	/**
	 * @since 10.0
	 */
	initWithCoordinatePostalAddress(coordinate: CLLocationCoordinate2D, postalAddress: CNPostalAddress): this;

	/**
	 * @since 4.0
	 */
	setCoordinate(newCoordinate: CLLocationCoordinate2D): void;
}

export namespace MKPlacemark {
	/** The initializer token objects MKPlacemark answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { coordinate: CLLocationCoordinate2D; } | { coordinate: CLLocationCoordinate2D; addressDictionary: NSDictionary<string, any> | null; } | { coordinate: CLLocationCoordinate2D; postalAddress: CNPostalAddress; } | { placemark: CLPlacemark; };
}

/**
 * @since 4.0
 */
export class MKPointAnnotation extends MKShape implements MKGeoJSONObject {

	coordinate: CLLocationCoordinate2D;

	constructor(); // inherited from NSObject

	/**
	 * @since 13.0
	 */
	constructor(o: { coordinate: CLLocationCoordinate2D; });

	/**
	 * @since 13.0
	 */
	constructor(o: { coordinate: CLLocationCoordinate2D; title: string | null; subtitle: string | null; });

	constructor(args: interop.Args<{}, MKPointAnnotation.Initializers>);

	/**
	 * @since 13.0
	 */
	initWithCoordinate(coordinate: CLLocationCoordinate2D): this;

	/**
	 * @since 13.0
	 */
	initWithCoordinateTitleSubtitle(coordinate: CLLocationCoordinate2D, title: string | null, subtitle: string | null): this;
}

export namespace MKPointAnnotation {
	/** The initializer token objects MKPointAnnotation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coordinate: CLLocationCoordinate2D; } | { coordinate: CLLocationCoordinate2D; title: string | null; subtitle: string | null; };
}

/**
 * @since 13.0
 */
export var MKPointOfInterestCategoryATM: string;

/**
 * @since 13.0
 */
export var MKPointOfInterestCategoryAirport: string;

/**
 * @since 27.0
 */
export var MKPointOfInterestCategoryAirportTerminal: string;

/**
 * @since 13.0
 */
export var MKPointOfInterestCategoryAmusementPark: string;

/**
 * @since 18.0
 */
export var MKPointOfInterestCategoryAnimalService: string;

/**
 * @since 13.0
 */
export var MKPointOfInterestCategoryAquarium: string;

/**
 * @since 27.0
 */
export var MKPointOfInterestCategoryAutomotiveDealership: string;

/**
 * @since 18.0
 */
export var MKPointOfInterestCategoryAutomotiveRepair: string;

/**
 * @since 13.0
 */
export var MKPointOfInterestCategoryBakery: string;

/**
 * @since 13.0
 */
export var MKPointOfInterestCategoryBank: string;

/**
 * @since 18.0
 */
export var MKPointOfInterestCategoryBaseball: string;

/**
 * @since 18.0
 */
export var MKPointOfInterestCategoryBasketball: string;

/**
 * @since 13.0
 */
export var MKPointOfInterestCategoryBeach: string;

/**
 * @since 18.0
 */
export var MKPointOfInterestCategoryBeauty: string;

/**
 * @since 18.0
 */
export var MKPointOfInterestCategoryBowling: string;

/**
 * @since 13.0
 */
export var MKPointOfInterestCategoryBrewery: string;

/**
 * @since 13.0
 */
export var MKPointOfInterestCategoryCafe: string;

/**
 * @since 13.0
 */
export var MKPointOfInterestCategoryCampground: string;

/**
 * @since 13.0
 */
export var MKPointOfInterestCategoryCarRental: string;

/**
 * @since 18.0
 */
export var MKPointOfInterestCategoryCastle: string;

/**
 * @since 27.0
 */
export var MKPointOfInterestCategoryCommercialVehicleDealership: string;

/**
 * @since 18.0
 */
export var MKPointOfInterestCategoryConventionCenter: string;

/**
 * @since 18.0
 */
export var MKPointOfInterestCategoryDistillery: string;

/**
 * @since 13.0
 */
export var MKPointOfInterestCategoryEVCharger: string;

/**
 * @since 18.0
 */
export var MKPointOfInterestCategoryFairground: string;

/**
 * @since 13.0
 */
export var MKPointOfInterestCategoryFireStation: string;

/**
 * @since 18.0
 */
export var MKPointOfInterestCategoryFishing: string;

/**
 * @since 13.0
 */
export var MKPointOfInterestCategoryFitnessCenter: string;

/**
 * @since 13.0
 */
export var MKPointOfInterestCategoryFoodMarket: string;

/**
 * @since 18.0
 */
export var MKPointOfInterestCategoryFortress: string;

/**
 * @since 13.0
 */
export var MKPointOfInterestCategoryGasStation: string;

/**
 * @since 18.0
 */
export var MKPointOfInterestCategoryGoKart: string;

/**
 * @since 18.0
 */
export var MKPointOfInterestCategoryGolf: string;

/**
 * @since 18.0
 */
export var MKPointOfInterestCategoryHiking: string;

/**
 * @since 13.0
 */
export var MKPointOfInterestCategoryHospital: string;

/**
 * @since 13.0
 */
export var MKPointOfInterestCategoryHotel: string;

/**
 * @since 27.0
 */
export var MKPointOfInterestCategoryInformationBooth: string;

/**
 * @since 18.0
 */
export var MKPointOfInterestCategoryKayaking: string;

/**
 * @since 18.0
 */
export var MKPointOfInterestCategoryLandmark: string;

/**
 * @since 13.0
 */
export var MKPointOfInterestCategoryLaundry: string;

/**
 * @since 13.0
 */
export var MKPointOfInterestCategoryLibrary: string;

/**
 * @since 18.0
 */
export var MKPointOfInterestCategoryMailbox: string;

/**
 * @since 13.0
 */
export var MKPointOfInterestCategoryMarina: string;

/**
 * @since 18.0
 */
export var MKPointOfInterestCategoryMiniGolf: string;

/**
 * @since 27.0
 */
export var MKPointOfInterestCategoryMotorbikeDealership: string;

/**
 * @since 13.0
 */
export var MKPointOfInterestCategoryMovieTheater: string;

/**
 * @since 13.0
 */
export var MKPointOfInterestCategoryMuseum: string;

/**
 * @since 18.0
 */
export var MKPointOfInterestCategoryMusicVenue: string;

/**
 * @since 18.0
 */
export var MKPointOfInterestCategoryNationalMonument: string;

/**
 * @since 13.0
 */
export var MKPointOfInterestCategoryNationalPark: string;

/**
 * @since 13.0
 */
export var MKPointOfInterestCategoryNightlife: string;

/**
 * @since 13.0
 */
export var MKPointOfInterestCategoryPark: string;

/**
 * @since 13.0
 */
export var MKPointOfInterestCategoryParking: string;

/**
 * @since 13.0
 */
export var MKPointOfInterestCategoryPharmacy: string;

/**
 * @since 27.0
 */
export var MKPointOfInterestCategoryPicnicArea: string;

/**
 * @since 18.0
 */
export var MKPointOfInterestCategoryPlanetarium: string;

/**
 * @since 13.0
 */
export var MKPointOfInterestCategoryPolice: string;

/**
 * @since 13.0
 */
export var MKPointOfInterestCategoryPostOffice: string;

/**
 * @since 13.0
 */
export var MKPointOfInterestCategoryPublicTransport: string;

/**
 * @since 18.0
 */
export var MKPointOfInterestCategoryRVPark: string;

/**
 * @since 27.0
 */
export var MKPointOfInterestCategoryRangerStation: string;

/**
 * @since 27.0
 */
export var MKPointOfInterestCategoryRestArea: string;

/**
 * @since 13.0
 */
export var MKPointOfInterestCategoryRestaurant: string;

/**
 * @since 13.0
 */
export var MKPointOfInterestCategoryRestroom: string;

/**
 * @since 18.0
 */
export var MKPointOfInterestCategoryRockClimbing: string;

/**
 * @since 27.0
 */
export var MKPointOfInterestCategoryScenicView: string;

/**
 * @since 13.0
 */
export var MKPointOfInterestCategorySchool: string;

/**
 * @since 18.0
 */
export var MKPointOfInterestCategorySkatePark: string;

/**
 * @since 18.0
 */
export var MKPointOfInterestCategorySkating: string;

/**
 * @since 18.0
 */
export var MKPointOfInterestCategorySkiing: string;

/**
 * @since 18.0
 */
export var MKPointOfInterestCategorySoccer: string;

/**
 * @since 18.0
 */
export var MKPointOfInterestCategorySpa: string;

/**
 * @since 13.0
 */
export var MKPointOfInterestCategoryStadium: string;

/**
 * @since 13.0
 */
export var MKPointOfInterestCategoryStore: string;

/**
 * @since 18.0
 */
export var MKPointOfInterestCategorySurfing: string;

/**
 * @since 18.0
 */
export var MKPointOfInterestCategorySwimming: string;

/**
 * @since 18.0
 */
export var MKPointOfInterestCategoryTennis: string;

/**
 * @since 13.0
 */
export var MKPointOfInterestCategoryTheater: string;

/**
 * @since 27.0
 */
export var MKPointOfInterestCategoryTicketOffice: string;

/**
 * @since 13.0
 */
export var MKPointOfInterestCategoryUniversity: string;

/**
 * @since 27.0
 */
export var MKPointOfInterestCategoryVisitorCenter: string;

/**
 * @since 18.0
 */
export var MKPointOfInterestCategoryVolleyball: string;

/**
 * @since 13.0
 */
export var MKPointOfInterestCategoryWinery: string;

/**
 * @since 13.0
 */
export var MKPointOfInterestCategoryZoo: string;

/**
 * @since 13.0
 */
export class MKPointOfInterestFilter extends NSObject implements NSCopying, NSSecureCoding {

	static readonly filterExcludingAllCategories: MKPointOfInterestFilter;

	static readonly filterIncludingAllCategories: MKPointOfInterestFilter;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { excludingCategories: NSArray<string> | string[]; });

	constructor(o: { includingCategories: NSArray<string> | string[]; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MKPointOfInterestFilter.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	excludesCategory(category: string): boolean;

	includesCategory(category: string): boolean;

	initExcludingCategories(categories: NSArray<string> | string[]): this;

	initIncludingCategories(categories: NSArray<string> | string[]): this;

	initWithCoder(coder: NSCoder): this;
}

export namespace MKPointOfInterestFilter {
	/** The initializer token objects MKPointOfInterestFilter answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { excludingCategories: NSArray<string> | string[]; } | { includingCategories: NSArray<string> | string[]; } | { coder: NSCoder; };
}

/**
 * @since 14.0
 */
export var MKPointsOfInterestRequestMaxRadius: number;

/**
 * @since 4.0
 */
export class MKPolygon extends MKMultiPoint implements MKGeoJSONObject, MKOverlay {

	static polygonWithCoordinatesCount(coords: interop.Pointer | interop.Reference<CLLocationCoordinate2D> | ArrayBufferLike | ArrayBufferView, count: number): MKPolygon;

	static polygonWithCoordinatesCountInteriorPolygons(coords: interop.Pointer | interop.Reference<CLLocationCoordinate2D> | ArrayBufferLike | ArrayBufferView, count: number, interiorPolygons: NSArray<MKPolygon> | MKPolygon[] | null): MKPolygon;

	static polygonWithPointsCount(points: interop.Pointer | interop.Reference<MKMapPoint> | ArrayBufferLike | ArrayBufferView, count: number): MKPolygon;

	static polygonWithPointsCountInteriorPolygons(points: interop.Pointer | interop.Reference<MKMapPoint> | ArrayBufferLike | ArrayBufferView, count: number, interiorPolygons: NSArray<MKPolygon> | MKPolygon[] | null): MKPolygon;

	readonly interiorPolygons: NSArray<MKPolygon> | null;

	readonly boundingMapRect: MKMapRect; // inherited from MKOverlay

	readonly canReplaceMapContent: boolean; // inherited from MKOverlay

	readonly subtitle: string | null; // inherited from MKAnnotation

	readonly title: string | null; // inherited from MKAnnotation

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MKPolygon.Initializers>);

	intersectsMapRect(mapRect: MKMapRect): boolean;
}

export namespace MKPolygon {
	/** The initializer token objects MKPolygon answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 7.0
 */
export class MKPolygonRenderer extends MKOverlayPathRenderer {

	readonly polygon: MKPolygon;

	/**
	 * @since 14.0
	 */
	strokeEnd: number;

	/**
	 * @since 14.0
	 */
	strokeStart: number;

	constructor(); // inherited from NSObject

	constructor(o: { overlay: MKOverlay; }); // inherited from MKOverlayRenderer

	constructor(o: { polygon: MKPolygon; });

	constructor(args: interop.Args<{}, MKPolygonRenderer.Initializers>);

	initWithPolygon(polygon: MKPolygon): this;
}

export namespace MKPolygonRenderer {
	/** The initializer token objects MKPolygonRenderer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { overlay: MKOverlay; } | { polygon: MKPolygon; };
}

/**
 * @since 4.0
 * @deprecated 13.0
 */
export class MKPolygonView extends MKOverlayPathView {

	static appearance(): MKPolygonView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	static appearanceForTraitCollection(trait: UITraitCollection): MKPolygonView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static appearanceForTraitCollectionWhenContainedIn(trait: UITraitCollection, ContainerClass: typeof NSObject | null): MKPolygonView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceForTraitCollectionWhenContainedInInstancesOfClasses(trait: UITraitCollection, containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): MKPolygonView; // inherited from UIAppearance

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static appearanceWhenContainedIn(ContainerClass: typeof NSObject | null): MKPolygonView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceWhenContainedInInstancesOfClasses(containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): MKPolygonView; // inherited from UIAppearance

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	readonly polygon: MKPolygon;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { frame: CGRect; }); // inherited from UIView

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	constructor(o: { overlay: MKOverlay; }); // inherited from MKOverlayView

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	constructor(o: { polygon: MKPolygon; });

	constructor(args: interop.Args<{}, MKPolygonView.Initializers>);

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	initWithPolygon(polygon: MKPolygon): this;
}

export namespace MKPolygonView {
	/** The initializer token objects MKPolygonView answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { frame: CGRect; } | { overlay: MKOverlay; } | { polygon: MKPolygon; };
}

/**
 * @since 4.0
 */
export class MKPolyline extends MKMultiPoint implements MKGeoJSONObject, MKOverlay {

	static polylineWithCoordinatesCount(coords: interop.Pointer | interop.Reference<CLLocationCoordinate2D> | ArrayBufferLike | ArrayBufferView, count: number): MKPolyline;

	static polylineWithPointsCount(points: interop.Pointer | interop.Reference<MKMapPoint> | ArrayBufferLike | ArrayBufferView, count: number): MKPolyline;

	readonly boundingMapRect: MKMapRect; // inherited from MKOverlay

	readonly canReplaceMapContent: boolean; // inherited from MKOverlay

	readonly subtitle: string | null; // inherited from MKAnnotation

	readonly title: string | null; // inherited from MKAnnotation

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MKPolyline.Initializers>);

	intersectsMapRect(mapRect: MKMapRect): boolean;
}

export namespace MKPolyline {
	/** The initializer token objects MKPolyline answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 7.0
 */
export class MKPolylineRenderer extends MKOverlayPathRenderer {

	readonly polyline: MKPolyline;

	/**
	 * @since 14.0
	 */
	strokeEnd: number;

	/**
	 * @since 14.0
	 */
	strokeStart: number;

	constructor(); // inherited from NSObject

	constructor(o: { overlay: MKOverlay; }); // inherited from MKOverlayRenderer

	constructor(o: { polyline: MKPolyline; });

	constructor(args: interop.Args<{}, MKPolylineRenderer.Initializers>);

	initWithPolyline(polyline: MKPolyline): this;
}

export namespace MKPolylineRenderer {
	/** The initializer token objects MKPolylineRenderer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { overlay: MKOverlay; } | { polyline: MKPolyline; };
}

/**
 * @since 4.0
 * @deprecated 13.0
 */
export class MKPolylineView extends MKOverlayPathView {

	static appearance(): MKPolylineView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	static appearanceForTraitCollection(trait: UITraitCollection): MKPolylineView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static appearanceForTraitCollectionWhenContainedIn(trait: UITraitCollection, ContainerClass: typeof NSObject | null): MKPolylineView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceForTraitCollectionWhenContainedInInstancesOfClasses(trait: UITraitCollection, containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): MKPolylineView; // inherited from UIAppearance

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static appearanceWhenContainedIn(ContainerClass: typeof NSObject | null): MKPolylineView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceWhenContainedInInstancesOfClasses(containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): MKPolylineView; // inherited from UIAppearance

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	readonly polyline: MKPolyline;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { frame: CGRect; }); // inherited from UIView

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	constructor(o: { overlay: MKOverlay; }); // inherited from MKOverlayView

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	constructor(o: { polyline: MKPolyline; });

	constructor(args: interop.Args<{}, MKPolylineView.Initializers>);

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	initWithPolyline(polyline: MKPolyline): this;
}

export namespace MKPolylineView {
	/** The initializer token objects MKPolylineView answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { frame: CGRect; } | { overlay: MKOverlay; } | { polyline: MKPolyline; };
}

/**
 * @since 3.0
 * @deprecated 5.0
 */
export class MKReverseGeocoder extends NSObject {

	/**
	 * @since 3.0
	 * @deprecated 5.0
	 */
	readonly coordinate: CLLocationCoordinate2D;

	/**
	 * @since 3.0
	 * @deprecated 5.0
	 */
	delegate: MKReverseGeocoderDelegate;

	/**
	 * @since 3.2
	 * @deprecated 5.0
	 */
	readonly placemark: MKPlacemark;

	/**
	 * @since 3.0
	 * @deprecated 5.0
	 */
	readonly querying: boolean;

	constructor(); // inherited from NSObject

	/**
	 * @since 3.0
	 * @deprecated 5.0
	 */
	constructor(o: { coordinate: CLLocationCoordinate2D; });

	constructor(args: interop.Args<{}, MKReverseGeocoder.Initializers>);

	/**
	 * @since 3.0
	 * @deprecated 5.0
	 */
	cancel(): void;

	/**
	 * @since 3.0
	 * @deprecated 5.0
	 */
	initWithCoordinate(coordinate: CLLocationCoordinate2D): this;

	/**
	 * @since 3.0
	 * @deprecated 5.0
	 */
	start(): void;
}

export namespace MKReverseGeocoder {
	/** The initializer token objects MKReverseGeocoder answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coordinate: CLLocationCoordinate2D; };
}

/**
 * @since 3.0
 * @deprecated 5.0
 */
export interface MKReverseGeocoderDelegate extends NSObjectProtocol {

	/**
	 * @since 3.0
	 * @deprecated 5.0
	 */
	reverseGeocoderDidFailWithError(geocoder: MKReverseGeocoder, error: NSError): void;

	/**
	 * @since 3.0
	 * @deprecated 5.0
	 */
	reverseGeocoderDidFindPlacemark(geocoder: MKReverseGeocoder, placemark: MKPlacemark): void;
}
export var MKReverseGeocoderDelegate: {

	prototype: MKReverseGeocoderDelegate;
};

/**
 * @since 26.0
 */
export class MKReverseGeocodingRequest extends NSObject {

	readonly cancelled: boolean;

	readonly loading: boolean;

	readonly location: CLLocation;

	preferredLocale: NSLocale | null;

	constructor(o: { location: CLLocation; });

	constructor(args: interop.Args<{}, MKReverseGeocodingRequest.Initializers>);

	cancel(): void;

	getMapItemsWithCompletionHandler(completionHandler: (p1: NSArray<MKMapItem> | null, p2: NSError | null) => void): void;

	initWithLocation(location: CLLocation): this;
}

export namespace MKReverseGeocodingRequest {
	/** The initializer token objects MKReverseGeocodingRequest answers to, for [interop.initializer.args]. */
	type Initializers = { location: CLLocation; };
}

/**
 * @since 4.0
 */
export function MKRoadWidthAtZoomScale(zoomScale: number): number;

/**
 * @since 4.0
 */
export function MKRoadWidthAtZoomScaleFunction(zoomScale: number): number;

/**
 * @since 7.0
 */
export class MKRoute extends NSObject {

	readonly advisoryNotices: NSArray<string>;

	readonly distance: number;

	readonly expectedTravelTime: number;

	/**
	 * @since 16.0
	 */
	readonly hasHighways: boolean;

	/**
	 * @since 16.0
	 */
	readonly hasTolls: boolean;

	readonly name: string;

	readonly polyline: MKPolyline;

	readonly steps: NSArray<MKRouteStep>;

	readonly transportType: MKDirectionsTransportType;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MKRoute.Initializers>);
}

export namespace MKRoute {
	/** The initializer token objects MKRoute answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 7.0
 */
export class MKRouteStep extends NSObject {

	readonly distance: number;

	readonly instructions: string;

	readonly notice: string | null;

	readonly polyline: MKPolyline;

	readonly transportType: MKDirectionsTransportType;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MKRouteStep.Initializers>);
}

export namespace MKRouteStep {
	/** The initializer token objects MKRouteStep answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export class MKScaleView extends UIView {

	static appearance(): MKScaleView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	static appearanceForTraitCollection(trait: UITraitCollection): MKScaleView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static appearanceForTraitCollectionWhenContainedIn(trait: UITraitCollection, ContainerClass: typeof NSObject | null): MKScaleView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceForTraitCollectionWhenContainedInInstancesOfClasses(trait: UITraitCollection, containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): MKScaleView; // inherited from UIAppearance

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static appearanceWhenContainedIn(ContainerClass: typeof NSObject | null): MKScaleView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceWhenContainedInInstancesOfClasses(containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): MKScaleView; // inherited from UIAppearance

	static scaleViewWithMapView(mapView: MKMapView | null): MKScaleView;

	legendAlignment: MKScaleViewAlignment;

	mapView: MKMapView | null;

	scaleVisibility: MKFeatureVisibility;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { frame: CGRect; }); // inherited from UIView

	constructor(args: interop.Args<{}, MKScaleView.Initializers>);
}

export namespace MKScaleView {
	/** The initializer token objects MKScaleView answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { frame: CGRect; };
}

/**
 * @since 11.0
 */
export const enum MKScaleViewAlignment {

	Leading = 0,

	Trailing = 1,

	Center = 2
}

/**
 * @since 9.3
 * @deprecated 13.0
 */
export const enum MKSearchCompletionFilterType {

	LocationsAndQueries = 0,

	LocationsOnly = 1
}

/**
 * @since 18.0
 */
export class MKSelectionAccessory extends NSObject {

	static mapItemDetailWithPresentationStyle(presentationStyle: MKMapItemDetailSelectionAccessoryPresentationStyle): MKSelectionAccessory;
}

export namespace MKSelectionAccessory {
	/** The initializer token objects MKSelectionAccessory answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 4.0
 */
export class MKShape extends NSObject implements MKAnnotation {

	subtitle: string | null;

	title: string | null;

	readonly coordinate: CLLocationCoordinate2D; // inherited from MKAnnotation

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MKShape.Initializers>);

	/**
	 * @since 4.0
	 */
	setCoordinate(newCoordinate: CLLocationCoordinate2D): void;
}

export namespace MKShape {
	/** The initializer token objects MKShape answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 16.0
 */
export class MKStandardMapConfiguration extends MKMapConfiguration {

	emphasisStyle: MKStandardMapEmphasisStyle;

	pointOfInterestFilter: MKPointOfInterestFilter | null;

	showsTraffic: boolean;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { elevationStyle: MKMapElevationStyle; });

	constructor(o: { elevationStyle: MKMapElevationStyle; emphasisStyle: MKStandardMapEmphasisStyle; });

	constructor(o: { emphasisStyle: MKStandardMapEmphasisStyle; });

	constructor(args: interop.Args<{}, MKStandardMapConfiguration.Initializers>);

	initWithElevationStyle(elevationStyle: MKMapElevationStyle): this;

	initWithElevationStyleEmphasisStyle(elevationStyle: MKMapElevationStyle, emphasisStyle: MKStandardMapEmphasisStyle): this;

	initWithEmphasisStyle(emphasisStyle: MKStandardMapEmphasisStyle): this;
}

export namespace MKStandardMapConfiguration {
	/** The initializer token objects MKStandardMapConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { elevationStyle: MKMapElevationStyle; } | { elevationStyle: MKMapElevationStyle; emphasisStyle: MKStandardMapEmphasisStyle; } | { emphasisStyle: MKStandardMapEmphasisStyle; };
}

export const enum MKStandardMapEmphasisStyle {

	Default = 0,

	Muted = 1
}

/**
 * @since 7.0
 */
export class MKTileOverlay extends NSObject implements MKOverlay {

	readonly URLTemplate: string | null;

	canReplaceMapContent: boolean;

	geometryFlipped: boolean;

	maximumZ: number;

	minimumZ: number;

	tileSize: CGSize;

	readonly boundingMapRect: MKMapRect; // inherited from MKOverlay

	readonly coordinate: CLLocationCoordinate2D; // inherited from MKAnnotation

	readonly subtitle: string | null; // inherited from MKAnnotation

	readonly title: string | null; // inherited from MKAnnotation

	constructor(); // inherited from NSObject

	constructor(o: { URLTemplate: string | null; });

	constructor(args: interop.Args<{}, MKTileOverlay.Initializers>);

	URLForTilePath(path: MKTileOverlayPath): NSURL;

	initWithURLTemplate(URLTemplate: string | null): this;

	intersectsMapRect(mapRect: MKMapRect): boolean;

	loadTileAtPathResult(path: MKTileOverlayPath, result: (p1: NSData | null, p2: NSError | null) => void): void;

	/**
	 * @since 4.0
	 */
	setCoordinate(newCoordinate: CLLocationCoordinate2D): void;
}

export namespace MKTileOverlay {
	/** The initializer token objects MKTileOverlay answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { URLTemplate: string | null; };
}

export interface MKTileOverlayPath {
	x: number;
	y: number;
	z: number;
	contentScaleFactor: number;
}
export var MKTileOverlayPath: interop.StructType<MKTileOverlayPath>;

/**
 * @since 7.0
 */
export class MKTileOverlayRenderer extends MKOverlayRenderer {

	constructor(); // inherited from NSObject

	constructor(o: { overlay: MKOverlay; }); // inherited from MKOverlayRenderer

	constructor(o: { tileOverlay: MKTileOverlay; });

	constructor(args: interop.Args<{}, MKTileOverlayRenderer.Initializers>);

	initWithTileOverlay(overlay: MKTileOverlay): this;

	reloadData(): void;
}

export namespace MKTileOverlayRenderer {
	/** The initializer token objects MKTileOverlayRenderer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { overlay: MKOverlay; } | { tileOverlay: MKTileOverlay; };
}

/**
 * @since 3.0
 */
export class MKUserLocation extends NSObject implements MKAnnotation {

	/**
	 * @since 5.0
	 */
	readonly heading: CLHeading | null;

	readonly location: CLLocation | null;

	subtitle: string | null;

	title: string | null;

	readonly updating: boolean;

	readonly coordinate: CLLocationCoordinate2D; // inherited from MKAnnotation

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MKUserLocation.Initializers>);

	/**
	 * @since 4.0
	 */
	setCoordinate(newCoordinate: CLLocationCoordinate2D): void;
}

export namespace MKUserLocation {
	/** The initializer token objects MKUserLocation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export class MKUserLocationView extends MKAnnotationView {

	static appearance(): MKUserLocationView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	static appearanceForTraitCollection(trait: UITraitCollection): MKUserLocationView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static appearanceForTraitCollectionWhenContainedIn(trait: UITraitCollection, ContainerClass: typeof NSObject | null): MKUserLocationView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceForTraitCollectionWhenContainedInInstancesOfClasses(trait: UITraitCollection, containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): MKUserLocationView; // inherited from UIAppearance

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static appearanceWhenContainedIn(ContainerClass: typeof NSObject | null): MKUserLocationView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceWhenContainedInInstancesOfClasses(containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): MKUserLocationView; // inherited from UIAppearance

	constructor(); // inherited from NSObject

	constructor(o: { annotation: MKAnnotation | null; reuseIdentifier: string | null; }); // inherited from MKAnnotationView

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { frame: CGRect; }); // inherited from UIView

	constructor(args: interop.Args<{}, MKUserLocationView.Initializers>);
}

export namespace MKUserLocationView {
	/** The initializer token objects MKUserLocationView answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { annotation: MKAnnotation | null; reuseIdentifier: string | null; } | { coder: NSCoder; } | { frame: CGRect; };
}

/**
 * @since 5.0
 */
export class MKUserTrackingBarButtonItem extends UIBarButtonItem {

	static appearance(): MKUserTrackingBarButtonItem; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	static appearanceForTraitCollection(trait: UITraitCollection): MKUserTrackingBarButtonItem; // inherited from UIAppearance

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static appearanceForTraitCollectionWhenContainedIn(trait: UITraitCollection, ContainerClass: typeof NSObject | null): MKUserTrackingBarButtonItem; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceForTraitCollectionWhenContainedInInstancesOfClasses(trait: UITraitCollection, containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): MKUserTrackingBarButtonItem; // inherited from UIAppearance

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static appearanceWhenContainedIn(ContainerClass: typeof NSObject | null): MKUserTrackingBarButtonItem; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceWhenContainedInInstancesOfClasses(containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): MKUserTrackingBarButtonItem; // inherited from UIAppearance

	/**
	 * @since 26.0
	 */
	static fixedSpaceItem(): MKUserTrackingBarButtonItem; // inherited from UIBarButtonItem

	/**
	 * @since 14.0
	 */
	static fixedSpaceItemOfWidth(width: number): MKUserTrackingBarButtonItem; // inherited from UIBarButtonItem

	/**
	 * @since 14.0
	 */
	static flexibleSpaceItem(): MKUserTrackingBarButtonItem; // inherited from UIBarButtonItem

	mapView: MKMapView | null;

	constructor(); // inherited from NSObject

	/**
	 * @since 14.0
	 */
	constructor(o: { barButtonSystemItem: UIBarButtonSystemItem; menu: UIMenu | null; }); // inherited from UIBarButtonItem

	/**
	 * @since 14.0
	 */
	constructor(o: { barButtonSystemItem: UIBarButtonSystemItem; primaryAction: UIAction | null; }); // inherited from UIBarButtonItem

	/**
	 * @since 16.0
	 */
	constructor(o: { barButtonSystemItem: UIBarButtonSystemItem; primaryAction: UIAction | null; menu: UIMenu | null; }); // inherited from UIBarButtonItem

	constructor(o: { barButtonSystemItem: UIBarButtonSystemItem; target: any | null; action: string | null; }); // inherited from UIBarButtonItem

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { customView: UIView; }); // inherited from UIBarButtonItem

	/**
	 * @since 5.0
	 */
	constructor(o: { image: UIImage | null; landscapeImagePhone: UIImage | null; style: UIBarButtonItemStyle; target: any | null; action: string | null; }); // inherited from UIBarButtonItem

	/**
	 * @since 14.0
	 */
	constructor(o: { image: UIImage | null; menu: UIMenu | null; }); // inherited from UIBarButtonItem

	constructor(o: { image: UIImage | null; style: UIBarButtonItemStyle; target: any | null; action: string | null; }); // inherited from UIBarButtonItem

	constructor(o: { mapView: MKMapView | null; });

	/**
	 * @since 14.0
	 */
	constructor(o: { primaryAction: UIAction | null; }); // inherited from UIBarButtonItem

	/**
	 * @since 16.0
	 */
	constructor(o: { primaryAction: UIAction | null; menu: UIMenu | null; }); // inherited from UIBarButtonItem

	/**
	 * @since 16.0
	 */
	constructor(o: { title: string | null; image: UIImage | null; target: any | null; action: string | null; menu: UIMenu | null; }); // inherited from UIBarButtonItem

	/**
	 * @since 14.0
	 */
	constructor(o: { title: string | null; menu: UIMenu | null; }); // inherited from UIBarButtonItem

	constructor(o: { title: string | null; style: UIBarButtonItemStyle; target: any | null; action: string | null; }); // inherited from UIBarButtonItem

	constructor(args: interop.Args<{}, MKUserTrackingBarButtonItem.Initializers>);

	initWithMapView(mapView: MKMapView | null): this;
}

export namespace MKUserTrackingBarButtonItem {
	/** The initializer token objects MKUserTrackingBarButtonItem answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { barButtonSystemItem: UIBarButtonSystemItem; menu: UIMenu | null; } | { barButtonSystemItem: UIBarButtonSystemItem; primaryAction: UIAction | null; } | { barButtonSystemItem: UIBarButtonSystemItem; primaryAction: UIAction | null; menu: UIMenu | null; } | { barButtonSystemItem: UIBarButtonSystemItem; target: any | null; action: string | null; } | { coder: NSCoder; } | { customView: UIView; } | { image: UIImage | null; landscapeImagePhone: UIImage | null; style: UIBarButtonItemStyle; target: any | null; action: string | null; } | { image: UIImage | null; menu: UIMenu | null; } | { image: UIImage | null; style: UIBarButtonItemStyle; target: any | null; action: string | null; } | { mapView: MKMapView | null; } | { primaryAction: UIAction | null; } | { primaryAction: UIAction | null; menu: UIMenu | null; } | { title: string | null; image: UIImage | null; target: any | null; action: string | null; menu: UIMenu | null; } | { title: string | null; menu: UIMenu | null; } | { title: string | null; style: UIBarButtonItemStyle; target: any | null; action: string | null; };
}

/**
 * @since 11.0
 */
export class MKUserTrackingButton extends UIView {

	static appearance(): MKUserTrackingButton; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	static appearanceForTraitCollection(trait: UITraitCollection): MKUserTrackingButton; // inherited from UIAppearance

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static appearanceForTraitCollectionWhenContainedIn(trait: UITraitCollection, ContainerClass: typeof NSObject | null): MKUserTrackingButton; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceForTraitCollectionWhenContainedInInstancesOfClasses(trait: UITraitCollection, containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): MKUserTrackingButton; // inherited from UIAppearance

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static appearanceWhenContainedIn(ContainerClass: typeof NSObject | null): MKUserTrackingButton; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceWhenContainedInInstancesOfClasses(containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): MKUserTrackingButton; // inherited from UIAppearance

	static userTrackingButtonWithMapView(mapView: MKMapView | null): MKUserTrackingButton;

	mapView: MKMapView | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { frame: CGRect; }); // inherited from UIView

	constructor(args: interop.Args<{}, MKUserTrackingButton.Initializers>);
}

export namespace MKUserTrackingButton {
	/** The initializer token objects MKUserTrackingButton answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { frame: CGRect; };
}

/**
 * @since 5.0
 */
export const enum MKUserTrackingMode {

	None = 0,

	Follow = 1,

	FollowWithHeading = 2
}
}

declare module "ns:native/ios/Foundation" {
import type * as interop from "ns:interop";
import { MKCoordinateSpan, MKMapItem } from "ns:native/ios/MapKit";
import { CLLocationCoordinate2D } from "ns:native/ios/_LocationEssentials";

export interface NSUserActivity {

	/**
	 * @since 10.0
	 */
	mapItem: MKMapItem;
}

export interface NSValue {

	readonly MKCoordinateSpanValue: MKCoordinateSpan;

	readonly MKCoordinateValue: CLLocationCoordinate2D;
}

export namespace NSValue {

	function valueWithMKCoordinate(coordinate: CLLocationCoordinate2D): NSValue;

	function valueWithMKCoordinateSpan(span: MKCoordinateSpan): NSValue;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/MapKit": typeof import("ns:native/ios/MapKit");
	}
}

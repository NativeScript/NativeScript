/// <reference path="./ns!PDFKit.d.ts" />
/// <reference path="./global!UIKit.d.ts" />
declare var PDFAccessPermissions: typeof import("ns:native/ios/PDFKit").PDFAccessPermissions;
type PDFAccessPermissions = import("ns:native/ios/PDFKit").PDFAccessPermissions;
declare namespace PDFAccessPermissions { type AllowsLowQualityPrinting = import("ns:native/ios/PDFKit").PDFAccessPermissions.AllowsLowQualityPrinting; type AllowsHighQualityPrinting = import("ns:native/ios/PDFKit").PDFAccessPermissions.AllowsHighQualityPrinting; type AllowsDocumentChanges = import("ns:native/ios/PDFKit").PDFAccessPermissions.AllowsDocumentChanges; type AllowsDocumentAssembly = import("ns:native/ios/PDFKit").PDFAccessPermissions.AllowsDocumentAssembly; type AllowsContentCopying = import("ns:native/ios/PDFKit").PDFAccessPermissions.AllowsContentCopying; type AllowsContentAccessibility = import("ns:native/ios/PDFKit").PDFAccessPermissions.AllowsContentAccessibility; type AllowsCommenting = import("ns:native/ios/PDFKit").PDFAccessPermissions.AllowsCommenting; type AllowsFormFieldEntry = import("ns:native/ios/PDFKit").PDFAccessPermissions.AllowsFormFieldEntry; }
declare var PDFAction: typeof import("ns:native/ios/PDFKit").PDFAction;
type PDFAction = import("ns:native/ios/PDFKit").PDFAction;
declare namespace PDFAction { type Initializers = import("ns:native/ios/PDFKit").PDFAction.Initializers; }
declare var PDFActionGoTo: typeof import("ns:native/ios/PDFKit").PDFActionGoTo;
type PDFActionGoTo = import("ns:native/ios/PDFKit").PDFActionGoTo;
declare namespace PDFActionGoTo { type Initializers = import("ns:native/ios/PDFKit").PDFActionGoTo.Initializers; }
declare var PDFActionNamed: typeof import("ns:native/ios/PDFKit").PDFActionNamed;
type PDFActionNamed = import("ns:native/ios/PDFKit").PDFActionNamed;
declare namespace PDFActionNamed { type Initializers = import("ns:native/ios/PDFKit").PDFActionNamed.Initializers; }
declare var PDFActionNamedName: typeof import("ns:native/ios/PDFKit").PDFActionNamedName;
type PDFActionNamedName = import("ns:native/ios/PDFKit").PDFActionNamedName;
declare namespace PDFActionNamedName { type kPDFActionNamedNone = import("ns:native/ios/PDFKit").PDFActionNamedName.kPDFActionNamedNone; type kPDFActionNamedNextPage = import("ns:native/ios/PDFKit").PDFActionNamedName.kPDFActionNamedNextPage; type kPDFActionNamedPreviousPage = import("ns:native/ios/PDFKit").PDFActionNamedName.kPDFActionNamedPreviousPage; type kPDFActionNamedFirstPage = import("ns:native/ios/PDFKit").PDFActionNamedName.kPDFActionNamedFirstPage; type kPDFActionNamedLastPage = import("ns:native/ios/PDFKit").PDFActionNamedName.kPDFActionNamedLastPage; type kPDFActionNamedGoBack = import("ns:native/ios/PDFKit").PDFActionNamedName.kPDFActionNamedGoBack; type kPDFActionNamedGoForward = import("ns:native/ios/PDFKit").PDFActionNamedName.kPDFActionNamedGoForward; type kPDFActionNamedGoToPage = import("ns:native/ios/PDFKit").PDFActionNamedName.kPDFActionNamedGoToPage; type kPDFActionNamedFind = import("ns:native/ios/PDFKit").PDFActionNamedName.kPDFActionNamedFind; type kPDFActionNamedPrint = import("ns:native/ios/PDFKit").PDFActionNamedName.kPDFActionNamedPrint; type kPDFActionNamedZoomIn = import("ns:native/ios/PDFKit").PDFActionNamedName.kPDFActionNamedZoomIn; type kPDFActionNamedZoomOut = import("ns:native/ios/PDFKit").PDFActionNamedName.kPDFActionNamedZoomOut; }
declare var PDFActionRemoteGoTo: typeof import("ns:native/ios/PDFKit").PDFActionRemoteGoTo;
type PDFActionRemoteGoTo = import("ns:native/ios/PDFKit").PDFActionRemoteGoTo;
declare namespace PDFActionRemoteGoTo { type Initializers = import("ns:native/ios/PDFKit").PDFActionRemoteGoTo.Initializers; }
declare var PDFActionResetForm: typeof import("ns:native/ios/PDFKit").PDFActionResetForm;
type PDFActionResetForm = import("ns:native/ios/PDFKit").PDFActionResetForm;
declare namespace PDFActionResetForm { type Initializers = import("ns:native/ios/PDFKit").PDFActionResetForm.Initializers; }
declare var PDFActionURL: typeof import("ns:native/ios/PDFKit").PDFActionURL;
type PDFActionURL = import("ns:native/ios/PDFKit").PDFActionURL;
declare namespace PDFActionURL { type Initializers = import("ns:native/ios/PDFKit").PDFActionURL.Initializers; }
declare var PDFAnnotation: typeof import("ns:native/ios/PDFKit").PDFAnnotation;
type PDFAnnotation = import("ns:native/ios/PDFKit").PDFAnnotation;
declare namespace PDFAnnotation { type Initializers = import("ns:native/ios/PDFKit").PDFAnnotation.Initializers; }
declare var PDFAnnotationHighlightingModeInvert: typeof import("ns:native/ios/PDFKit").PDFAnnotationHighlightingModeInvert;
declare var PDFAnnotationHighlightingModeNone: typeof import("ns:native/ios/PDFKit").PDFAnnotationHighlightingModeNone;
declare var PDFAnnotationHighlightingModeOutline: typeof import("ns:native/ios/PDFKit").PDFAnnotationHighlightingModeOutline;
declare var PDFAnnotationHighlightingModePush: typeof import("ns:native/ios/PDFKit").PDFAnnotationHighlightingModePush;
declare var PDFAnnotationKeyAction: typeof import("ns:native/ios/PDFKit").PDFAnnotationKeyAction;
declare var PDFAnnotationKeyAdditionalActions: typeof import("ns:native/ios/PDFKit").PDFAnnotationKeyAdditionalActions;
declare var PDFAnnotationKeyAppearanceDictionary: typeof import("ns:native/ios/PDFKit").PDFAnnotationKeyAppearanceDictionary;
declare var PDFAnnotationKeyAppearanceState: typeof import("ns:native/ios/PDFKit").PDFAnnotationKeyAppearanceState;
declare var PDFAnnotationKeyBorder: typeof import("ns:native/ios/PDFKit").PDFAnnotationKeyBorder;
declare var PDFAnnotationKeyBorderStyle: typeof import("ns:native/ios/PDFKit").PDFAnnotationKeyBorderStyle;
declare var PDFAnnotationKeyColor: typeof import("ns:native/ios/PDFKit").PDFAnnotationKeyColor;
declare var PDFAnnotationKeyContents: typeof import("ns:native/ios/PDFKit").PDFAnnotationKeyContents;
declare var PDFAnnotationKeyDate: typeof import("ns:native/ios/PDFKit").PDFAnnotationKeyDate;
declare var PDFAnnotationKeyDefaultAppearance: typeof import("ns:native/ios/PDFKit").PDFAnnotationKeyDefaultAppearance;
declare var PDFAnnotationKeyDestination: typeof import("ns:native/ios/PDFKit").PDFAnnotationKeyDestination;
declare var PDFAnnotationKeyFlags: typeof import("ns:native/ios/PDFKit").PDFAnnotationKeyFlags;
declare var PDFAnnotationKeyHighlightingMode: typeof import("ns:native/ios/PDFKit").PDFAnnotationKeyHighlightingMode;
declare var PDFAnnotationKeyIconName: typeof import("ns:native/ios/PDFKit").PDFAnnotationKeyIconName;
declare var PDFAnnotationKeyInklist: typeof import("ns:native/ios/PDFKit").PDFAnnotationKeyInklist;
declare var PDFAnnotationKeyInteriorColor: typeof import("ns:native/ios/PDFKit").PDFAnnotationKeyInteriorColor;
declare var PDFAnnotationKeyLineEndingStyles: typeof import("ns:native/ios/PDFKit").PDFAnnotationKeyLineEndingStyles;
declare var PDFAnnotationKeyLinePoints: typeof import("ns:native/ios/PDFKit").PDFAnnotationKeyLinePoints;
declare var PDFAnnotationKeyName: typeof import("ns:native/ios/PDFKit").PDFAnnotationKeyName;
declare var PDFAnnotationKeyOpen: typeof import("ns:native/ios/PDFKit").PDFAnnotationKeyOpen;
declare var PDFAnnotationKeyPage: typeof import("ns:native/ios/PDFKit").PDFAnnotationKeyPage;
declare var PDFAnnotationKeyParent: typeof import("ns:native/ios/PDFKit").PDFAnnotationKeyParent;
declare var PDFAnnotationKeyPopup: typeof import("ns:native/ios/PDFKit").PDFAnnotationKeyPopup;
declare var PDFAnnotationKeyQuadPoints: typeof import("ns:native/ios/PDFKit").PDFAnnotationKeyQuadPoints;
declare var PDFAnnotationKeyQuadding: typeof import("ns:native/ios/PDFKit").PDFAnnotationKeyQuadding;
declare var PDFAnnotationKeyRect: typeof import("ns:native/ios/PDFKit").PDFAnnotationKeyRect;
declare var PDFAnnotationKeySubtype: typeof import("ns:native/ios/PDFKit").PDFAnnotationKeySubtype;
declare var PDFAnnotationKeyTextLabel: typeof import("ns:native/ios/PDFKit").PDFAnnotationKeyTextLabel;
declare var PDFAnnotationKeyWidgetAppearanceDictionary: typeof import("ns:native/ios/PDFKit").PDFAnnotationKeyWidgetAppearanceDictionary;
declare var PDFAnnotationKeyWidgetBackgroundColor: typeof import("ns:native/ios/PDFKit").PDFAnnotationKeyWidgetBackgroundColor;
declare var PDFAnnotationKeyWidgetBorderColor: typeof import("ns:native/ios/PDFKit").PDFAnnotationKeyWidgetBorderColor;
declare var PDFAnnotationKeyWidgetCaption: typeof import("ns:native/ios/PDFKit").PDFAnnotationKeyWidgetCaption;
declare var PDFAnnotationKeyWidgetDefaultValue: typeof import("ns:native/ios/PDFKit").PDFAnnotationKeyWidgetDefaultValue;
declare var PDFAnnotationKeyWidgetDownCaption: typeof import("ns:native/ios/PDFKit").PDFAnnotationKeyWidgetDownCaption;
declare var PDFAnnotationKeyWidgetFieldFlags: typeof import("ns:native/ios/PDFKit").PDFAnnotationKeyWidgetFieldFlags;
declare var PDFAnnotationKeyWidgetFieldType: typeof import("ns:native/ios/PDFKit").PDFAnnotationKeyWidgetFieldType;
declare var PDFAnnotationKeyWidgetMaxLen: typeof import("ns:native/ios/PDFKit").PDFAnnotationKeyWidgetMaxLen;
declare var PDFAnnotationKeyWidgetOptions: typeof import("ns:native/ios/PDFKit").PDFAnnotationKeyWidgetOptions;
declare var PDFAnnotationKeyWidgetRolloverCaption: typeof import("ns:native/ios/PDFKit").PDFAnnotationKeyWidgetRolloverCaption;
declare var PDFAnnotationKeyWidgetRotation: typeof import("ns:native/ios/PDFKit").PDFAnnotationKeyWidgetRotation;
declare var PDFAnnotationKeyWidgetTextLabelUI: typeof import("ns:native/ios/PDFKit").PDFAnnotationKeyWidgetTextLabelUI;
declare var PDFAnnotationKeyWidgetValue: typeof import("ns:native/ios/PDFKit").PDFAnnotationKeyWidgetValue;
declare var PDFAnnotationLineEndingStyleCircle: typeof import("ns:native/ios/PDFKit").PDFAnnotationLineEndingStyleCircle;
declare var PDFAnnotationLineEndingStyleClosedArrow: typeof import("ns:native/ios/PDFKit").PDFAnnotationLineEndingStyleClosedArrow;
declare var PDFAnnotationLineEndingStyleDiamond: typeof import("ns:native/ios/PDFKit").PDFAnnotationLineEndingStyleDiamond;
declare var PDFAnnotationLineEndingStyleNone: typeof import("ns:native/ios/PDFKit").PDFAnnotationLineEndingStyleNone;
declare var PDFAnnotationLineEndingStyleOpenArrow: typeof import("ns:native/ios/PDFKit").PDFAnnotationLineEndingStyleOpenArrow;
declare var PDFAnnotationLineEndingStyleSquare: typeof import("ns:native/ios/PDFKit").PDFAnnotationLineEndingStyleSquare;
declare var PDFAnnotationSubtypeCircle: typeof import("ns:native/ios/PDFKit").PDFAnnotationSubtypeCircle;
declare var PDFAnnotationSubtypeFreeText: typeof import("ns:native/ios/PDFKit").PDFAnnotationSubtypeFreeText;
declare var PDFAnnotationSubtypeHighlight: typeof import("ns:native/ios/PDFKit").PDFAnnotationSubtypeHighlight;
declare var PDFAnnotationSubtypeInk: typeof import("ns:native/ios/PDFKit").PDFAnnotationSubtypeInk;
declare var PDFAnnotationSubtypeLine: typeof import("ns:native/ios/PDFKit").PDFAnnotationSubtypeLine;
declare var PDFAnnotationSubtypeLink: typeof import("ns:native/ios/PDFKit").PDFAnnotationSubtypeLink;
declare var PDFAnnotationSubtypePopup: typeof import("ns:native/ios/PDFKit").PDFAnnotationSubtypePopup;
declare var PDFAnnotationSubtypeSquare: typeof import("ns:native/ios/PDFKit").PDFAnnotationSubtypeSquare;
declare var PDFAnnotationSubtypeStamp: typeof import("ns:native/ios/PDFKit").PDFAnnotationSubtypeStamp;
declare var PDFAnnotationSubtypeStrikeOut: typeof import("ns:native/ios/PDFKit").PDFAnnotationSubtypeStrikeOut;
declare var PDFAnnotationSubtypeText: typeof import("ns:native/ios/PDFKit").PDFAnnotationSubtypeText;
declare var PDFAnnotationSubtypeUnderline: typeof import("ns:native/ios/PDFKit").PDFAnnotationSubtypeUnderline;
declare var PDFAnnotationSubtypeWidget: typeof import("ns:native/ios/PDFKit").PDFAnnotationSubtypeWidget;
declare var PDFAnnotationTextIconTypeComment: typeof import("ns:native/ios/PDFKit").PDFAnnotationTextIconTypeComment;
declare var PDFAnnotationTextIconTypeHelp: typeof import("ns:native/ios/PDFKit").PDFAnnotationTextIconTypeHelp;
declare var PDFAnnotationTextIconTypeInsert: typeof import("ns:native/ios/PDFKit").PDFAnnotationTextIconTypeInsert;
declare var PDFAnnotationTextIconTypeKey: typeof import("ns:native/ios/PDFKit").PDFAnnotationTextIconTypeKey;
declare var PDFAnnotationTextIconTypeNewParagraph: typeof import("ns:native/ios/PDFKit").PDFAnnotationTextIconTypeNewParagraph;
declare var PDFAnnotationTextIconTypeNote: typeof import("ns:native/ios/PDFKit").PDFAnnotationTextIconTypeNote;
declare var PDFAnnotationTextIconTypeParagraph: typeof import("ns:native/ios/PDFKit").PDFAnnotationTextIconTypeParagraph;
declare var PDFAnnotationWidgetSubtypeButton: typeof import("ns:native/ios/PDFKit").PDFAnnotationWidgetSubtypeButton;
declare var PDFAnnotationWidgetSubtypeChoice: typeof import("ns:native/ios/PDFKit").PDFAnnotationWidgetSubtypeChoice;
declare var PDFAnnotationWidgetSubtypeSignature: typeof import("ns:native/ios/PDFKit").PDFAnnotationWidgetSubtypeSignature;
declare var PDFAnnotationWidgetSubtypeText: typeof import("ns:native/ios/PDFKit").PDFAnnotationWidgetSubtypeText;
declare var PDFAppearanceCharacteristics: typeof import("ns:native/ios/PDFKit").PDFAppearanceCharacteristics;
type PDFAppearanceCharacteristics = import("ns:native/ios/PDFKit").PDFAppearanceCharacteristics;
declare namespace PDFAppearanceCharacteristics { type Initializers = import("ns:native/ios/PDFKit").PDFAppearanceCharacteristics.Initializers; }
declare var PDFAppearanceCharacteristicsKeyBackgroundColor: typeof import("ns:native/ios/PDFKit").PDFAppearanceCharacteristicsKeyBackgroundColor;
declare var PDFAppearanceCharacteristicsKeyBorderColor: typeof import("ns:native/ios/PDFKit").PDFAppearanceCharacteristicsKeyBorderColor;
declare var PDFAppearanceCharacteristicsKeyCaption: typeof import("ns:native/ios/PDFKit").PDFAppearanceCharacteristicsKeyCaption;
declare var PDFAppearanceCharacteristicsKeyDownCaption: typeof import("ns:native/ios/PDFKit").PDFAppearanceCharacteristicsKeyDownCaption;
declare var PDFAppearanceCharacteristicsKeyRolloverCaption: typeof import("ns:native/ios/PDFKit").PDFAppearanceCharacteristicsKeyRolloverCaption;
declare var PDFAppearanceCharacteristicsKeyRotation: typeof import("ns:native/ios/PDFKit").PDFAppearanceCharacteristicsKeyRotation;
declare var PDFAreaOfInterest: typeof import("ns:native/ios/PDFKit").PDFAreaOfInterest;
type PDFAreaOfInterest = import("ns:native/ios/PDFKit").PDFAreaOfInterest;
declare namespace PDFAreaOfInterest { type kPDFNoArea = import("ns:native/ios/PDFKit").PDFAreaOfInterest.kPDFNoArea; type kPDFPageArea = import("ns:native/ios/PDFKit").PDFAreaOfInterest.kPDFPageArea; type kPDFTextArea = import("ns:native/ios/PDFKit").PDFAreaOfInterest.kPDFTextArea; type kPDFAnnotationArea = import("ns:native/ios/PDFKit").PDFAreaOfInterest.kPDFAnnotationArea; type kPDFLinkArea = import("ns:native/ios/PDFKit").PDFAreaOfInterest.kPDFLinkArea; type kPDFControlArea = import("ns:native/ios/PDFKit").PDFAreaOfInterest.kPDFControlArea; type kPDFTextFieldArea = import("ns:native/ios/PDFKit").PDFAreaOfInterest.kPDFTextFieldArea; type kPDFIconArea = import("ns:native/ios/PDFKit").PDFAreaOfInterest.kPDFIconArea; type kPDFPopupArea = import("ns:native/ios/PDFKit").PDFAreaOfInterest.kPDFPopupArea; type kPDFImageArea = import("ns:native/ios/PDFKit").PDFAreaOfInterest.kPDFImageArea; type kPDFAnyArea = import("ns:native/ios/PDFKit").PDFAreaOfInterest.kPDFAnyArea; }
declare var PDFBorder: typeof import("ns:native/ios/PDFKit").PDFBorder;
type PDFBorder = import("ns:native/ios/PDFKit").PDFBorder;
declare namespace PDFBorder { type Initializers = import("ns:native/ios/PDFKit").PDFBorder.Initializers; }
declare var PDFBorderKeyDashPattern: typeof import("ns:native/ios/PDFKit").PDFBorderKeyDashPattern;
declare var PDFBorderKeyLineWidth: typeof import("ns:native/ios/PDFKit").PDFBorderKeyLineWidth;
declare var PDFBorderKeyStyle: typeof import("ns:native/ios/PDFKit").PDFBorderKeyStyle;
declare var PDFBorderStyle: typeof import("ns:native/ios/PDFKit").PDFBorderStyle;
type PDFBorderStyle = import("ns:native/ios/PDFKit").PDFBorderStyle;
declare namespace PDFBorderStyle { type kPDFBorderStyleSolid = import("ns:native/ios/PDFKit").PDFBorderStyle.kPDFBorderStyleSolid; type kPDFBorderStyleDashed = import("ns:native/ios/PDFKit").PDFBorderStyle.kPDFBorderStyleDashed; type kPDFBorderStyleBeveled = import("ns:native/ios/PDFKit").PDFBorderStyle.kPDFBorderStyleBeveled; type kPDFBorderStyleInset = import("ns:native/ios/PDFKit").PDFBorderStyle.kPDFBorderStyleInset; type kPDFBorderStyleUnderline = import("ns:native/ios/PDFKit").PDFBorderStyle.kPDFBorderStyleUnderline; }
declare var PDFDestination: typeof import("ns:native/ios/PDFKit").PDFDestination;
type PDFDestination = import("ns:native/ios/PDFKit").PDFDestination;
declare namespace PDFDestination { type Initializers = import("ns:native/ios/PDFKit").PDFDestination.Initializers; }
declare var PDFDisplayBox: typeof import("ns:native/ios/PDFKit").PDFDisplayBox;
type PDFDisplayBox = import("ns:native/ios/PDFKit").PDFDisplayBox;
declare namespace PDFDisplayBox { type kPDFDisplayBoxMediaBox = import("ns:native/ios/PDFKit").PDFDisplayBox.kPDFDisplayBoxMediaBox; type kPDFDisplayBoxCropBox = import("ns:native/ios/PDFKit").PDFDisplayBox.kPDFDisplayBoxCropBox; type kPDFDisplayBoxBleedBox = import("ns:native/ios/PDFKit").PDFDisplayBox.kPDFDisplayBoxBleedBox; type kPDFDisplayBoxTrimBox = import("ns:native/ios/PDFKit").PDFDisplayBox.kPDFDisplayBoxTrimBox; type kPDFDisplayBoxArtBox = import("ns:native/ios/PDFKit").PDFDisplayBox.kPDFDisplayBoxArtBox; }
declare var PDFDisplayDirection: typeof import("ns:native/ios/PDFKit").PDFDisplayDirection;
type PDFDisplayDirection = import("ns:native/ios/PDFKit").PDFDisplayDirection;
declare namespace PDFDisplayDirection { type kPDFDisplayDirectionVertical = import("ns:native/ios/PDFKit").PDFDisplayDirection.kPDFDisplayDirectionVertical; type kPDFDisplayDirectionHorizontal = import("ns:native/ios/PDFKit").PDFDisplayDirection.kPDFDisplayDirectionHorizontal; }
declare var PDFDisplayMode: typeof import("ns:native/ios/PDFKit").PDFDisplayMode;
type PDFDisplayMode = import("ns:native/ios/PDFKit").PDFDisplayMode;
declare namespace PDFDisplayMode { type kPDFDisplaySinglePage = import("ns:native/ios/PDFKit").PDFDisplayMode.kPDFDisplaySinglePage; type kPDFDisplaySinglePageContinuous = import("ns:native/ios/PDFKit").PDFDisplayMode.kPDFDisplaySinglePageContinuous; type kPDFDisplayTwoUp = import("ns:native/ios/PDFKit").PDFDisplayMode.kPDFDisplayTwoUp; type kPDFDisplayTwoUpContinuous = import("ns:native/ios/PDFKit").PDFDisplayMode.kPDFDisplayTwoUpContinuous; }
declare var PDFDocument: typeof import("ns:native/ios/PDFKit").PDFDocument;
type PDFDocument = import("ns:native/ios/PDFKit").PDFDocument;
declare namespace PDFDocument { type Initializers = import("ns:native/ios/PDFKit").PDFDocument.Initializers; }
declare var PDFDocumentAccessPermissionsOption: typeof import("ns:native/ios/PDFKit").PDFDocumentAccessPermissionsOption;
declare var PDFDocumentAuthorAttribute: typeof import("ns:native/ios/PDFKit").PDFDocumentAuthorAttribute;
declare var PDFDocumentBurnInAnnotationsOption: typeof import("ns:native/ios/PDFKit").PDFDocumentBurnInAnnotationsOption;
declare var PDFDocumentCreationDateAttribute: typeof import("ns:native/ios/PDFKit").PDFDocumentCreationDateAttribute;
declare var PDFDocumentCreatorAttribute: typeof import("ns:native/ios/PDFKit").PDFDocumentCreatorAttribute;
declare var PDFDocumentDelegate: typeof import("ns:native/ios/PDFKit").PDFDocumentDelegate;
type PDFDocumentDelegate = import("ns:native/ios/PDFKit").PDFDocumentDelegate;
declare var PDFDocumentDidBeginFindNotification: typeof import("ns:native/ios/PDFKit").PDFDocumentDidBeginFindNotification;
declare var PDFDocumentDidBeginPageFindNotification: typeof import("ns:native/ios/PDFKit").PDFDocumentDidBeginPageFindNotification;
declare var PDFDocumentDidBeginPageWriteNotification: typeof import("ns:native/ios/PDFKit").PDFDocumentDidBeginPageWriteNotification;
declare var PDFDocumentDidBeginWriteNotification: typeof import("ns:native/ios/PDFKit").PDFDocumentDidBeginWriteNotification;
declare var PDFDocumentDidEndFindNotification: typeof import("ns:native/ios/PDFKit").PDFDocumentDidEndFindNotification;
declare var PDFDocumentDidEndPageFindNotification: typeof import("ns:native/ios/PDFKit").PDFDocumentDidEndPageFindNotification;
declare var PDFDocumentDidEndPageWriteNotification: typeof import("ns:native/ios/PDFKit").PDFDocumentDidEndPageWriteNotification;
declare var PDFDocumentDidEndWriteNotification: typeof import("ns:native/ios/PDFKit").PDFDocumentDidEndWriteNotification;
declare var PDFDocumentDidFindMatchNotification: typeof import("ns:native/ios/PDFKit").PDFDocumentDidFindMatchNotification;
declare var PDFDocumentDidUnlockNotification: typeof import("ns:native/ios/PDFKit").PDFDocumentDidUnlockNotification;
declare var PDFDocumentFoundSelectionKey: typeof import("ns:native/ios/PDFKit").PDFDocumentFoundSelectionKey;
declare var PDFDocumentKeywordsAttribute: typeof import("ns:native/ios/PDFKit").PDFDocumentKeywordsAttribute;
declare var PDFDocumentModificationDateAttribute: typeof import("ns:native/ios/PDFKit").PDFDocumentModificationDateAttribute;
declare var PDFDocumentOptimizeImagesForScreenOption: typeof import("ns:native/ios/PDFKit").PDFDocumentOptimizeImagesForScreenOption;
declare var PDFDocumentOwnerPasswordOption: typeof import("ns:native/ios/PDFKit").PDFDocumentOwnerPasswordOption;
declare var PDFDocumentPageIndexKey: typeof import("ns:native/ios/PDFKit").PDFDocumentPageIndexKey;
declare var PDFDocumentPermissions: typeof import("ns:native/ios/PDFKit").PDFDocumentPermissions;
type PDFDocumentPermissions = import("ns:native/ios/PDFKit").PDFDocumentPermissions;
declare namespace PDFDocumentPermissions { type kPDFDocumentPermissionsNone = import("ns:native/ios/PDFKit").PDFDocumentPermissions.kPDFDocumentPermissionsNone; type kPDFDocumentPermissionsUser = import("ns:native/ios/PDFKit").PDFDocumentPermissions.kPDFDocumentPermissionsUser; type kPDFDocumentPermissionsOwner = import("ns:native/ios/PDFKit").PDFDocumentPermissions.kPDFDocumentPermissionsOwner; }
declare var PDFDocumentProducerAttribute: typeof import("ns:native/ios/PDFKit").PDFDocumentProducerAttribute;
declare var PDFDocumentSaveImagesAsJPEGOption: typeof import("ns:native/ios/PDFKit").PDFDocumentSaveImagesAsJPEGOption;
declare var PDFDocumentSaveTextFromOCROption: typeof import("ns:native/ios/PDFKit").PDFDocumentSaveTextFromOCROption;
declare var PDFDocumentSubjectAttribute: typeof import("ns:native/ios/PDFKit").PDFDocumentSubjectAttribute;
declare var PDFDocumentTitleAttribute: typeof import("ns:native/ios/PDFKit").PDFDocumentTitleAttribute;
declare var PDFDocumentUserPasswordOption: typeof import("ns:native/ios/PDFKit").PDFDocumentUserPasswordOption;
declare var PDFInterpolationQuality: typeof import("ns:native/ios/PDFKit").PDFInterpolationQuality;
type PDFInterpolationQuality = import("ns:native/ios/PDFKit").PDFInterpolationQuality;
declare namespace PDFInterpolationQuality { type kPDFInterpolationQualityNone = import("ns:native/ios/PDFKit").PDFInterpolationQuality.kPDFInterpolationQualityNone; type kPDFInterpolationQualityLow = import("ns:native/ios/PDFKit").PDFInterpolationQuality.kPDFInterpolationQualityLow; type kPDFInterpolationQualityHigh = import("ns:native/ios/PDFKit").PDFInterpolationQuality.kPDFInterpolationQualityHigh; }
declare var PDFLineStyle: typeof import("ns:native/ios/PDFKit").PDFLineStyle;
type PDFLineStyle = import("ns:native/ios/PDFKit").PDFLineStyle;
declare namespace PDFLineStyle { type kPDFLineStyleNone = import("ns:native/ios/PDFKit").PDFLineStyle.kPDFLineStyleNone; type kPDFLineStyleSquare = import("ns:native/ios/PDFKit").PDFLineStyle.kPDFLineStyleSquare; type kPDFLineStyleCircle = import("ns:native/ios/PDFKit").PDFLineStyle.kPDFLineStyleCircle; type kPDFLineStyleDiamond = import("ns:native/ios/PDFKit").PDFLineStyle.kPDFLineStyleDiamond; type kPDFLineStyleOpenArrow = import("ns:native/ios/PDFKit").PDFLineStyle.kPDFLineStyleOpenArrow; type kPDFLineStyleClosedArrow = import("ns:native/ios/PDFKit").PDFLineStyle.kPDFLineStyleClosedArrow; }
declare var PDFMarkupType: typeof import("ns:native/ios/PDFKit").PDFMarkupType;
type PDFMarkupType = import("ns:native/ios/PDFKit").PDFMarkupType;
declare namespace PDFMarkupType { type kPDFMarkupTypeHighlight = import("ns:native/ios/PDFKit").PDFMarkupType.kPDFMarkupTypeHighlight; type kPDFMarkupTypeStrikeOut = import("ns:native/ios/PDFKit").PDFMarkupType.kPDFMarkupTypeStrikeOut; type kPDFMarkupTypeUnderline = import("ns:native/ios/PDFKit").PDFMarkupType.kPDFMarkupTypeUnderline; type kPDFMarkupTypeRedact = import("ns:native/ios/PDFKit").PDFMarkupType.kPDFMarkupTypeRedact; }
declare var PDFOutline: typeof import("ns:native/ios/PDFKit").PDFOutline;
type PDFOutline = import("ns:native/ios/PDFKit").PDFOutline;
declare namespace PDFOutline { type Initializers = import("ns:native/ios/PDFKit").PDFOutline.Initializers; }
declare var PDFPage: typeof import("ns:native/ios/PDFKit").PDFPage;
type PDFPage = import("ns:native/ios/PDFKit").PDFPage;
declare namespace PDFPage { type Initializers = import("ns:native/ios/PDFKit").PDFPage.Initializers; }
declare var PDFPageImageInitializationOptionCompressionQuality: typeof import("ns:native/ios/PDFKit").PDFPageImageInitializationOptionCompressionQuality;
declare var PDFPageImageInitializationOptionMediaBox: typeof import("ns:native/ios/PDFKit").PDFPageImageInitializationOptionMediaBox;
declare var PDFPageImageInitializationOptionRotation: typeof import("ns:native/ios/PDFKit").PDFPageImageInitializationOptionRotation;
declare var PDFPageImageInitializationOptionUpscaleIfSmaller: typeof import("ns:native/ios/PDFKit").PDFPageImageInitializationOptionUpscaleIfSmaller;
declare var PDFPageOverlayViewProvider: typeof import("ns:native/ios/PDFKit").PDFPageOverlayViewProvider;
type PDFPageOverlayViewProvider = import("ns:native/ios/PDFKit").PDFPageOverlayViewProvider;
declare var PDFSelection: typeof import("ns:native/ios/PDFKit").PDFSelection;
type PDFSelection = import("ns:native/ios/PDFKit").PDFSelection;
declare namespace PDFSelection { type Initializers = import("ns:native/ios/PDFKit").PDFSelection.Initializers; }
declare var PDFSelectionGranularity: typeof import("ns:native/ios/PDFKit").PDFSelectionGranularity;
type PDFSelectionGranularity = import("ns:native/ios/PDFKit").PDFSelectionGranularity;
declare namespace PDFSelectionGranularity { type Character = import("ns:native/ios/PDFKit").PDFSelectionGranularity.Character; type Word = import("ns:native/ios/PDFKit").PDFSelectionGranularity.Word; type Line = import("ns:native/ios/PDFKit").PDFSelectionGranularity.Line; }
declare var PDFTextAnnotationIconType: typeof import("ns:native/ios/PDFKit").PDFTextAnnotationIconType;
type PDFTextAnnotationIconType = import("ns:native/ios/PDFKit").PDFTextAnnotationIconType;
declare namespace PDFTextAnnotationIconType { type kPDFTextAnnotationIconComment = import("ns:native/ios/PDFKit").PDFTextAnnotationIconType.kPDFTextAnnotationIconComment; type kPDFTextAnnotationIconKey = import("ns:native/ios/PDFKit").PDFTextAnnotationIconType.kPDFTextAnnotationIconKey; type kPDFTextAnnotationIconNote = import("ns:native/ios/PDFKit").PDFTextAnnotationIconType.kPDFTextAnnotationIconNote; type kPDFTextAnnotationIconHelp = import("ns:native/ios/PDFKit").PDFTextAnnotationIconType.kPDFTextAnnotationIconHelp; type kPDFTextAnnotationIconNewParagraph = import("ns:native/ios/PDFKit").PDFTextAnnotationIconType.kPDFTextAnnotationIconNewParagraph; type kPDFTextAnnotationIconParagraph = import("ns:native/ios/PDFKit").PDFTextAnnotationIconType.kPDFTextAnnotationIconParagraph; type kPDFTextAnnotationIconInsert = import("ns:native/ios/PDFKit").PDFTextAnnotationIconType.kPDFTextAnnotationIconInsert; }
declare var PDFThumbnailLayoutMode: typeof import("ns:native/ios/PDFKit").PDFThumbnailLayoutMode;
type PDFThumbnailLayoutMode = import("ns:native/ios/PDFKit").PDFThumbnailLayoutMode;
declare namespace PDFThumbnailLayoutMode { type Vertical = import("ns:native/ios/PDFKit").PDFThumbnailLayoutMode.Vertical; type Horizontal = import("ns:native/ios/PDFKit").PDFThumbnailLayoutMode.Horizontal; }
declare var PDFThumbnailView: typeof import("ns:native/ios/PDFKit").PDFThumbnailView;
type PDFThumbnailView = import("ns:native/ios/PDFKit").PDFThumbnailView;
declare namespace PDFThumbnailView { type Initializers = import("ns:native/ios/PDFKit").PDFThumbnailView.Initializers; }
declare var PDFThumbnailViewDocumentEditedNotification: typeof import("ns:native/ios/PDFKit").PDFThumbnailViewDocumentEditedNotification;
declare var PDFView: typeof import("ns:native/ios/PDFKit").PDFView;
type PDFView = import("ns:native/ios/PDFKit").PDFView;
declare namespace PDFView { type Initializers = import("ns:native/ios/PDFKit").PDFView.Initializers; }
declare var PDFViewAnnotationHitNotification: typeof import("ns:native/ios/PDFKit").PDFViewAnnotationHitNotification;
declare var PDFViewAnnotationWillHitNotification: typeof import("ns:native/ios/PDFKit").PDFViewAnnotationWillHitNotification;
declare var PDFViewChangedHistoryNotification: typeof import("ns:native/ios/PDFKit").PDFViewChangedHistoryNotification;
declare var PDFViewCopyPermissionNotification: typeof import("ns:native/ios/PDFKit").PDFViewCopyPermissionNotification;
declare var PDFViewDelegate: typeof import("ns:native/ios/PDFKit").PDFViewDelegate;
type PDFViewDelegate = import("ns:native/ios/PDFKit").PDFViewDelegate;
declare var PDFViewDisplayBoxChangedNotification: typeof import("ns:native/ios/PDFKit").PDFViewDisplayBoxChangedNotification;
declare var PDFViewDisplayModeChangedNotification: typeof import("ns:native/ios/PDFKit").PDFViewDisplayModeChangedNotification;
declare var PDFViewDocumentChangedNotification: typeof import("ns:native/ios/PDFKit").PDFViewDocumentChangedNotification;
declare var PDFViewPageChangedNotification: typeof import("ns:native/ios/PDFKit").PDFViewPageChangedNotification;
declare var PDFViewPrintPermissionNotification: typeof import("ns:native/ios/PDFKit").PDFViewPrintPermissionNotification;
declare var PDFViewScaleChangedNotification: typeof import("ns:native/ios/PDFKit").PDFViewScaleChangedNotification;
declare var PDFViewSelectionChangedNotification: typeof import("ns:native/ios/PDFKit").PDFViewSelectionChangedNotification;
declare var PDFViewVisiblePagesChangedNotification: typeof import("ns:native/ios/PDFKit").PDFViewVisiblePagesChangedNotification;
declare var PDFWidgetCellState: typeof import("ns:native/ios/PDFKit").PDFWidgetCellState;
type PDFWidgetCellState = import("ns:native/ios/PDFKit").PDFWidgetCellState;
declare namespace PDFWidgetCellState { type kPDFWidgetMixedState = import("ns:native/ios/PDFKit").PDFWidgetCellState.kPDFWidgetMixedState; type kPDFWidgetOffState = import("ns:native/ios/PDFKit").PDFWidgetCellState.kPDFWidgetOffState; type kPDFWidgetOnState = import("ns:native/ios/PDFKit").PDFWidgetCellState.kPDFWidgetOnState; }
declare var PDFWidgetControlType: typeof import("ns:native/ios/PDFKit").PDFWidgetControlType;
type PDFWidgetControlType = import("ns:native/ios/PDFKit").PDFWidgetControlType;
declare namespace PDFWidgetControlType { type kPDFWidgetUnknownControl = import("ns:native/ios/PDFKit").PDFWidgetControlType.kPDFWidgetUnknownControl; type kPDFWidgetPushButtonControl = import("ns:native/ios/PDFKit").PDFWidgetControlType.kPDFWidgetPushButtonControl; type kPDFWidgetRadioButtonControl = import("ns:native/ios/PDFKit").PDFWidgetControlType.kPDFWidgetRadioButtonControl; type kPDFWidgetCheckBoxControl = import("ns:native/ios/PDFKit").PDFWidgetControlType.kPDFWidgetCheckBoxControl; }
declare var kPDFDestinationUnspecifiedValue: typeof import("ns:native/ios/PDFKit").kPDFDestinationUnspecifiedValue;


interface ARKUI_TextPickerCascadeRangeContent {
	text: string | null;
	children: interop.Pointer | interop.Reference<ARKUI_TextPickerRangeContent> | null;
	size: number;
}
declare var ARKUI_TextPickerCascadeRangeContent: interop.StructType<ARKUI_TextPickerCascadeRangeContent>;

interface ARKUI_TextPickerRangeContent {
	icon: string | null;
	text: string | null;
}
declare var ARKUI_TextPickerRangeContent: interop.StructType<ARKUI_TextPickerRangeContent>;

interface AbilityBase_Want {
}
declare var AbilityBase_Want: interop.StructType<AbilityBase_Want>;

interface ArkUI_AccessibilityActionArguments {
}
declare var ArkUI_AccessibilityActionArguments: interop.StructType<ArkUI_AccessibilityActionArguments>;

declare const enum ArkUI_AccessibilityActionType {

	CLICK = 1,

	LONG_CLICK = 2,

	CUT = 4,

	COPY = 8,

	PASTE = 16
}

declare const enum ArkUI_AccessibilityCheckedState {

	UNCHECKED = 0,

	CHECKED = 1
}

interface ArkUI_AccessibilityElementInfo {
}
declare var ArkUI_AccessibilityElementInfo: interop.StructType<ArkUI_AccessibilityElementInfo>;

interface ArkUI_AccessibilityElementInfoList {
}
declare var ArkUI_AccessibilityElementInfoList: interop.StructType<ArkUI_AccessibilityElementInfoList>;

interface ArkUI_AccessibilityEventInfo {
}
declare var ArkUI_AccessibilityEventInfo: interop.StructType<ArkUI_AccessibilityEventInfo>;

declare const enum ArkUI_AccessibilityEventType {

	INVALID = 0,

	CLICKED = 1,

	LONG_CLICKED = 2,

	SELECTED = 4,

	TEXT_UPDATE = 16,

	PAGE_STATE_UPDATE = 32,

	PAGE_CONTENT_UPDATE = 2048,

	SCROLLED = 4096,

	ACCESSIBILITY_FOCUSED = 32768,

	ACCESSIBILITY_FOCUS_CLEARED = 65536,

	REQUEST_ACCESSIBILITY_FOCUS = 33554432,

	PAGE_OPEN = 536870912,

	PAGE_CLOSE = 134217728,

	ANNOUNCE_FOR_ACCESSIBILITY = 268435456,

	FOCUS_NODE_UPDATE = 268435457
}

declare const enum ArkUI_AccessibilityFocusMoveDirection {

	INVALID = 0,

	UP = 1,

	DOWN = 2,

	LEFT = 4,

	RIGHT = 8,

	FORWARD = 16,

	BACKWARD = 32
}

declare const enum ArkUI_AccessibilityFocusType {

	INVALID = -1,

	INPUT = 1,

	ACCESSIBILITY = 2
}

declare const enum ArkUI_AccessibilityMode {

	AUTO = 0,

	ENABLED = 1,

	DISABLED = 2,

	DISABLED_FOR_DESCENDANTS = 3
}

interface ArkUI_AccessibilityProvider {
}
declare var ArkUI_AccessibilityProvider: interop.StructType<ArkUI_AccessibilityProvider>;

interface ArkUI_AccessibilityProviderCallbacks {
	findAccessibilityNodeInfosById: interop.FunctionReference<(p1: number, p2: ArkUI_AccessibilitySearchMode, p3: number, p4: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfoList> | null) => number>;
	findAccessibilityNodeInfosByText: interop.FunctionReference<(p1: number, p2: string | null, p3: number, p4: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfoList> | null) => number>;
	findFocusedAccessibilityNode: interop.FunctionReference<(p1: number, p2: ArkUI_AccessibilityFocusType, p3: number, p4: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | null) => number>;
	findNextFocusAccessibilityNode: interop.FunctionReference<(p1: number, p2: ArkUI_AccessibilityFocusMoveDirection, p3: number, p4: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | null) => number>;
	executeAccessibilityAction: interop.FunctionReference<(p1: number, p2: ArkUI_Accessibility_ActionType, p3: interop.Pointer | interop.Reference<ArkUI_AccessibilityActionArguments> | null, p4: number) => number>;
	clearFocusedFocusAccessibilityNode: interop.FunctionReference<() => number>;
	getAccessibilityNodeCursorPosition: interop.FunctionReference<(p1: number, p2: number, p3: interop.Pointer | interop.Reference<number> | null) => number>;
}
declare var ArkUI_AccessibilityProviderCallbacks: interop.StructType<ArkUI_AccessibilityProviderCallbacks>;

interface ArkUI_AccessibilityProviderCallbacksWithInstance {
	findAccessibilityNodeInfosById: interop.FunctionReference<(p1: string | null, p2: number, p3: ArkUI_AccessibilitySearchMode, p4: number, p5: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfoList> | null) => number>;
	findAccessibilityNodeInfosByText: interop.FunctionReference<(p1: string | null, p2: number, p3: string | null, p4: number, p5: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfoList> | null) => number>;
	findFocusedAccessibilityNode: interop.FunctionReference<(p1: string | null, p2: number, p3: ArkUI_AccessibilityFocusType, p4: number, p5: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | null) => number>;
	findNextFocusAccessibilityNode: interop.FunctionReference<(p1: string | null, p2: number, p3: ArkUI_AccessibilityFocusMoveDirection, p4: number, p5: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | null) => number>;
	executeAccessibilityAction: interop.FunctionReference<(p1: string | null, p2: number, p3: ArkUI_Accessibility_ActionType, p4: interop.Pointer | interop.Reference<ArkUI_AccessibilityActionArguments> | null, p5: number) => number>;
	clearFocusedFocusAccessibilityNode: interop.FunctionReference<(p1: string | null) => number>;
	getAccessibilityNodeCursorPosition: interop.FunctionReference<(p1: string | null, p2: number, p3: number, p4: interop.Pointer | interop.Reference<number> | null) => number>;
}
declare var ArkUI_AccessibilityProviderCallbacksWithInstance: interop.StructType<ArkUI_AccessibilityProviderCallbacksWithInstance>;

declare const enum ArkUI_AccessibilitySearchMode {

	CURRENT = 0,

	PREDECESSORS = 1,

	SIBLINGS = 2,

	CHILDREN = 4,

	RECURSIVE_CHILDREN = 8
}

interface ArkUI_AccessibilityState {
}
declare var ArkUI_AccessibilityState: interop.StructType<ArkUI_AccessibilityState>;

interface ArkUI_AccessibilityValue {
}
declare var ArkUI_AccessibilityValue: interop.StructType<ArkUI_AccessibilityValue>;

declare const enum ArkUI_Accessibility_ActionType {

	INVALID = 0,

	CLICK = 16,

	LONG_CLICK = 32,

	GAIN_ACCESSIBILITY_FOCUS = 64,

	CLEAR_ACCESSIBILITY_FOCUS = 128,

	SCROLL_FORWARD = 256,

	SCROLL_BACKWARD = 512,

	COPY = 1024,

	PASTE = 2048,

	CUT = 4096,

	SELECT_TEXT = 8192,

	SET_TEXT = 16384,

	SET_CURSOR_POSITION = 1048576,

	NEXT_HTML_ITEM = 33554432,

	PREVIOUS_HTML_ITEM = 67108864
}

interface ArkUI_AccessibleAction {
	actionType: ArkUI_Accessibility_ActionType;
	description: string | null;
}
declare var ArkUI_AccessibleAction: interop.StructType<ArkUI_AccessibleAction>;

interface ArkUI_AccessibleGridInfo {
	rowCount: number;
	columnCount: number;
	selectionMode: number;
}
declare var ArkUI_AccessibleGridInfo: interop.StructType<ArkUI_AccessibleGridInfo>;

interface ArkUI_AccessibleGridItemInfo {
	heading: boolean;
	selected: boolean;
	columnIndex: number;
	rowIndex: number;
	columnSpan: number;
	rowSpan: number;
}
declare var ArkUI_AccessibleGridItemInfo: interop.StructType<ArkUI_AccessibleGridItemInfo>;

interface ArkUI_AccessibleRangeInfo {
	min: number;
	max: number;
	current: number;
}
declare var ArkUI_AccessibleRangeInfo: interop.StructType<ArkUI_AccessibleRangeInfo>;

interface ArkUI_AccessibleRect {
	leftTopX: number;
	leftTopY: number;
	rightBottomX: number;
	rightBottomY: number;
}
declare var ArkUI_AccessibleRect: interop.StructType<ArkUI_AccessibleRect>;

declare const enum ArkUI_AcessbilityErrorCode {

	SUCCESSFUL = 0,

	FAILED = -1,

	BAD_PARAMETER = -2,

	OUT_OF_MEMORY = -3
}

interface ArkUI_ActiveChildrenInfo {
}
declare var ArkUI_ActiveChildrenInfo: interop.StructType<ArkUI_ActiveChildrenInfo>;

declare const enum ArkUI_AdaptiveColor {

	DEFAULT = 0,

	AVERAGE = 1
}

declare const enum ArkUI_Alignment {

	TOP_START = 0,

	TOP = 1,

	TOP_END = 2,

	START = 3,

	CENTER = 4,

	END = 5,

	BOTTOM_START = 6,

	BOTTOM = 7,

	BOTTOM_END = 8
}

interface ArkUI_AlignmentRuleOption {
}
declare var ArkUI_AlignmentRuleOption: interop.StructType<ArkUI_AlignmentRuleOption>;

interface ArkUI_AnimateCompleteCallback {
	type: ArkUI_FinishCallbackType;
	callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>;
	userData: interop.Pointer | interop.Reference<any> | null;
}
declare var ArkUI_AnimateCompleteCallback: interop.StructType<ArkUI_AnimateCompleteCallback>;

interface ArkUI_AnimateOption {
}
declare var ArkUI_AnimateOption: interop.StructType<ArkUI_AnimateOption>;

declare const enum ArkUI_AnimationCurve {

	LINEAR = 0,

	EASE = 1,

	EASE_IN = 2,

	EASE_OUT = 3,

	EASE_IN_OUT = 4,

	FAST_OUT_SLOW_IN = 5,

	LINEAR_OUT_SLOW_IN = 6,

	FAST_OUT_LINEAR_IN = 7,

	EXTREME_DECELERATION = 8,

	SHARP = 9,

	RHYTHM = 10,

	SMOOTH = 11,

	FRICTION = 12
}

declare const enum ArkUI_AnimationDirection {

	NORMAL = 0,

	REVERSE = 1,

	ALTERNATE = 2,

	ALTERNATE_REVERSE = 3
}

declare const enum ArkUI_AnimationFillMode {

	NONE = 0,

	FORWARDS = 1,

	BACKWARDS = 2,

	BOTH = 3
}

declare const enum ArkUI_AnimationPlayMode {

	NORMAL = 0,

	REVERSE = 1,

	ALTERNATE = 2,

	ALTERNATE_REVERSE = 3
}

declare const enum ArkUI_AnimationStatus {

	INITIAL = 0,

	RUNNING = 1,

	PAUSED = 2,

	STOPPED = 3
}

interface ArkUI_Animator {
}
declare var ArkUI_Animator: interop.StructType<ArkUI_Animator>;

interface ArkUI_AnimatorEvent {
}
declare var ArkUI_AnimatorEvent: interop.StructType<ArkUI_AnimatorEvent>;

interface ArkUI_AnimatorOnFrameEvent {
}
declare var ArkUI_AnimatorOnFrameEvent: interop.StructType<ArkUI_AnimatorOnFrameEvent>;

interface ArkUI_AnimatorOption {
}
declare var ArkUI_AnimatorOption: interop.StructType<ArkUI_AnimatorOption>;

interface ArkUI_AttributeItem {
	value: interop.Pointer | interop.Reference<ArkUI_NumberValue> | null;
	size: number;
	string: string | null;
	object: interop.Pointer | interop.Reference<any> | null;
}
declare var ArkUI_AttributeItem: interop.StructType<ArkUI_AttributeItem>;

declare const enum ArkUI_Axis {

	VERTICAL = 0,

	HORIZONTAL = 1
}

declare const enum ArkUI_BarState {

	OFF = 0,

	AUTO = 1,

	ON = 2
}

declare const enum ArkUI_BarrierDirection {

	START = 0,

	END = 1,

	TOP = 2,

	BOTTOM = 3
}

interface ArkUI_BarrierOption {
}
declare var ArkUI_BarrierOption: interop.StructType<ArkUI_BarrierOption>;

declare const enum ArkUI_BlendApplyType {

	FAST = 0,

	OFFSCREEN = 1
}

declare const enum ArkUI_BlendMode {

	NONE = 0,

	CLEAR = 1,

	SRC = 2,

	DST = 3,

	SRC_OVER = 4,

	DST_OVER = 5,

	SRC_IN = 6,

	DST_IN = 7,

	SRC_OUT = 8,

	DST_OUT = 9,

	SRC_ATOP = 10,

	DST_ATOP = 11,

	XOR = 12,

	PLUS = 13,

	MODULATE = 14,

	SCREEN = 15,

	OVERLAY = 16,

	DARKEN = 17,

	LIGHTEN = 18,

	COLOR_DODGE = 19,

	COLOR_BURN = 20,

	HARD_LIGHT = 21,

	SOFT_LIGHT = 22,

	DIFFERENCE = 23,

	EXCLUSION = 24,

	MULTIPLY = 25,

	HUE = 26,

	SATURATION = 27,

	COLOR = 28,

	LUMINOSITY = 29
}

declare const enum ArkUI_BlurStyle {

	THIN = 0,

	REGULAR = 1,

	THICK = 2,

	BACKGROUND_THIN = 3,

	BACKGROUND_REGULAR = 4,

	BACKGROUND_THICK = 5,

	BACKGROUND_ULTRA_THICK = 6,

	NONE = 7,

	COMPONENT_ULTRA_THIN = 8,

	COMPONENT_THIN = 9,

	COMPONENT_REGULAR = 10,

	COMPONENT_THICK = 11,

	COMPONENT_ULTRA_THICK = 12
}

declare const enum ArkUI_BlurStyleActivePolicy {

	FOLLOWS_WINDOW_ACTIVE_STATE = 0,

	ALWAYS_ACTIVE = 1,

	ALWAYS_INACTIVE = 2
}

declare const enum ArkUI_BorderStyle {

	SOLID = 0,

	DASHED = 1,

	DOTTED = 2
}

declare const enum ArkUI_ButtonType {

	TYPE_NORMAL = 0,

	TYPE_CAPSULE = 1,

	TYPE_CIRCLE = 2,

	ROUNDED_RECTANGLE = 8
}

declare const enum ArkUI_CalendarAlignment {

	START = 0,

	CENTER = 1,

	END = 2
}

declare const enum ArkUI_CancelButtonStyle {

	CONSTANT = 0,

	INVISIBLE = 1,

	INPUT = 2
}

declare const enum ArkUI_CheckboxShape {

	CIRCLE = 0,

	ROUNDED_SQUARE = 1
}

interface ArkUI_CircleShapeOption {
}
declare var ArkUI_CircleShapeOption: interop.StructType<ArkUI_CircleShapeOption>;

declare const enum ArkUI_ClipType {

	RECTANGLE = 0,

	CIRCLE = 1,

	ELLIPSE = 2,

	PATH = 3
}

interface ArkUI_CoastingAxisEvent {
}
declare var ArkUI_CoastingAxisEvent: interop.StructType<ArkUI_CoastingAxisEvent>;

declare const enum ArkUI_CoastingAxisEventPhase {

	NONE = 0,

	BEGIN = 1,

	UPDATE = 2,

	END = 3
}

interface ArkUI_ColorAnimatableProperty {
}
declare var ArkUI_ColorAnimatableProperty: interop.StructType<ArkUI_ColorAnimatableProperty>;

declare const enum ArkUI_ColorMode {

	SYSTEM = 0,

	LIGHT = 1,

	DARK = 2
}

interface ArkUI_ColorProperty {
}
declare var ArkUI_ColorProperty: interop.StructType<ArkUI_ColorProperty>;

interface ArkUI_ColorStop {
	colors: interop.Pointer | interop.Reference<number> | null;
	stops: interop.Pointer | interop.Reference<number> | null;
	size: number;
}
declare var ArkUI_ColorStop: interop.StructType<ArkUI_ColorStop>;

declare const enum ArkUI_ColorStrategy {

	INVERT = 0,

	AVERAGE = 1,

	PRIMARY = 2
}

interface ArkUI_CommandPathOption {
}
declare var ArkUI_CommandPathOption: interop.StructType<ArkUI_CommandPathOption>;

declare const enum ArkUI_CompetitionStrategy {

	DEFAULT = 0,

	COMPETITION = 1
}

declare const enum ArkUI_ContentClipMode {

	CONTENT_ONLY = 0,

	BOUNDARY = 1,

	SAFE_AREA = 2
}

interface ArkUI_ContentTransitionEffect {
}
declare var ArkUI_ContentTransitionEffect: interop.StructType<ArkUI_ContentTransitionEffect>;

interface ArkUI_Context {
}
declare var ArkUI_Context: interop.StructType<ArkUI_Context>;

interface ArkUI_ContextCallback {
	userData: interop.Pointer | interop.Reference<any> | null;
	callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>;
}
declare var ArkUI_ContextCallback: interop.StructType<ArkUI_ContextCallback>;

declare const enum ArkUI_CopyOptions {

	NONE = 0,

	IN_APP = 1,

	LOCAL_DEVICE = 2,

	CROSS_DEVICE = 3
}

declare const enum ArkUI_CornerDirection {

	ALL = 0,

	TOP_LEFT = 1,

	TOP_RIGHT = 2,

	BOTTOM_LEFT = 3,

	BOTTOM_RIGHT = 4
}

interface ArkUI_CrossLanguageOption {
}
declare var ArkUI_CrossLanguageOption: interop.StructType<ArkUI_CrossLanguageOption>;

declare const enum ArkUI_CrownEvent_Action {

	UNKNOWN = 0,

	UPDATE = 1,

	END = 2
}

interface ArkUI_Curve {
}
declare var ArkUI_Curve: interop.StructType<ArkUI_Curve>;

interface ArkUI_CustomDialogOptions {
}
declare var ArkUI_CustomDialogOptions: interop.StructType<ArkUI_CustomDialogOptions>;

interface ArkUI_CustomProperty {
}
declare var ArkUI_CustomProperty: interop.StructType<ArkUI_CustomProperty>;

interface ArkUI_CustomSpanDrawInfo {
}
declare var ArkUI_CustomSpanDrawInfo: interop.StructType<ArkUI_CustomSpanDrawInfo>;

interface ArkUI_CustomSpanMeasureInfo {
}
declare var ArkUI_CustomSpanMeasureInfo: interop.StructType<ArkUI_CustomSpanMeasureInfo>;

interface ArkUI_CustomSpanMetrics {
}
declare var ArkUI_CustomSpanMetrics: interop.StructType<ArkUI_CustomSpanMetrics>;

declare const enum ArkUI_DatePickerMode {

	MODE_DATE = 0,

	YEAR_AND_MONTH = 1,

	MONTH_AND_DAY = 2
}

interface ArkUI_DialogDismissEvent {
}
declare var ArkUI_DialogDismissEvent: interop.StructType<ArkUI_DialogDismissEvent>;

declare const enum ArkUI_DialogState {

	UNINITIALIZED = 0,

	INITIALIZED = 1,

	APPEARING = 2,

	APPEARED = 3,

	DISAPPEARING = 4,

	DISAPPEARED = 5
}

declare const enum ArkUI_Direction {

	LTR = 0,

	RTL = 1,

	AUTO = 3
}

declare const enum ArkUI_DismissReason {

	BACK_PRESS = 0,

	TOUCH_OUTSIDE = 1,

	CLOSE_BUTTON = 2,

	SLIDE_DOWN = 3
}

interface ArkUI_DragAction {
}
declare var ArkUI_DragAction: interop.StructType<ArkUI_DragAction>;

interface ArkUI_DragAndDropInfo {
}
declare var ArkUI_DragAndDropInfo: interop.StructType<ArkUI_DragAndDropInfo>;

interface ArkUI_DragEvent {
}
declare var ArkUI_DragEvent: interop.StructType<ArkUI_DragEvent>;

interface ArkUI_DragPreviewOption {
}
declare var ArkUI_DragPreviewOption: interop.StructType<ArkUI_DragPreviewOption>;

declare const enum ArkUI_DragPreviewScaleMode {

	AUTO = 0,

	DISABLED = 1
}

declare const enum ArkUI_DragResult {

	SUCCESSFUL = 0,

	FAILED = 1,

	CANCELED = 2
}

declare const enum ArkUI_DragStatus {

	UNKNOWN = -1,

	STARTED = 0,

	ENDED = 1
}

interface ArkUI_DrawContext {
}
declare var ArkUI_DrawContext: interop.StructType<ArkUI_DrawContext>;

interface ArkUI_DrawableDescriptor {
}
declare var ArkUI_DrawableDescriptor: interop.StructType<ArkUI_DrawableDescriptor>;

interface ArkUI_DrawableDescriptor_AnimationController {
}
declare var ArkUI_DrawableDescriptor_AnimationController: interop.StructType<ArkUI_DrawableDescriptor_AnimationController>;

declare const enum ArkUI_DropOperation {

	COPY = 0,

	MOVE = 1
}

declare const enum ArkUI_DynamicRangeMode {

	HIGH = 0,

	CONSTRAINT = 1,

	STANDARD = 2
}

declare const enum ArkUI_EdgeDirection {

	ALL = 0,

	LEFT = 1,

	RIGHT = 2,

	TOP = 3,

	BOTTOM = 4
}

declare const enum ArkUI_EdgeEffect {

	SPRING = 0,

	FADE = 1,

	NONE = 2
}

declare const enum ArkUI_EffectEdge {

	START = 1,

	END = 2
}

declare const enum ArkUI_EllipsisMode {

	START = 0,

	CENTER = 1,

	END = 2,

	MULTILINE_START = 3,

	MULTILINE_CENTER = 4
}

interface ArkUI_EmbeddedComponentOption {
}
declare var ArkUI_EmbeddedComponentOption: interop.StructType<ArkUI_EmbeddedComponentOption>;

declare const enum ArkUI_EnterKeyType {

	GO = 2,

	SEARCH = 3,

	SEND = 4,

	NEXT = 5,

	DONE = 6,

	PREVIOUS = 7,

	NEW_LINE = 8
}

declare const enum ArkUI_ErrorCode {

	CODE_NO_ERROR = 0,

	CODE_PARAM_INVALID = 401,

	CODE_CAPI_INIT_ERROR = 500,

	CODE_INTERNAL_ERROR = 100001,

	CODE_XCOMPONENT_STATE_INVALID = 103501,

	CODE_ATTRIBUTE_OR_EVENT_NOT_SUPPORTED = 106102,

	CODE_ARKTS_NODE_NOT_SUPPORTED = 106103,

	CODE_ADAPTER_NOT_BOUND = 106104,

	CODE_ADAPTER_EXIST = 106105,

	CODE_CHILD_NODE_EXIST = 106106,

	CODE_NODE_EVENT_PARAM_INDEX_OUT_OF_RANGE = 106107,

	CODE_NODE_EVENT_PARAM_INVALID = 106108,

	CODE_NODE_EVENT_NO_RETURN = 106109,

	CODE_NODE_UNSUPPORTED_EVENT_TYPE = 106110,

	CODE_NODE_INDEX_INVALID = 106200,

	CODE_GET_INFO_FAILED = 106201,

	CODE_BUFFER_SIZE_ERROR = 106202,

	CODE_NODE_NOT_ON_MAIN_TREE = 106203,

	CODE_NODE_ON_INVALID_THREAD = 106204,

	CODE_FORCE_DARK_CONFIG_INVALID = 106205,

	CODE_NODE_IS_ADOPTED = 106206,

	CODE_NODE_HAS_PARENT = 106207,

	CODE_NODE_CAN_NOT_BE_ADOPTED = 106208,

	CODE_NODE_CAN_NOT_ADOPT_TO = 106209,

	CODE_NODE_IS_NOT_IN_ADOPTED_CHILDREN = 106210,

	CODE_NOT_CUSTOM_NODE = 106401,

	CODE_CHILD_EXISTED = 106402,

	CODE_RENDER_PARENT_EXISTED = 106403,

	CODE_RENDER_CHILD_NOT_EXIST = 106404,

	CODE_PARAM_OUT_OF_RANGE = 106405,

	CODE_RENDER_IS_FROM_FRAME_NODE = 106406,

	CODE_RENDER_HAS_INVALID_FRAME_NODE = 106407,

	CODE_RENDER_NOT_ADOPTED_NODE = 106408,

	CODE_FOCUS_NON_FOCUSABLE = 150001,

	CODE_FOCUS_NON_FOCUSABLE_ANCESTOR = 150002,

	CODE_FOCUS_NON_EXISTENT = 150003,

	CODE_COMPONENT_SNAPSHOT_TIMEOUT = 160002,

	CODE_COMPONENT_SNAPSHOT_MODE_NOT_SUPPORTED = 160003,

	CODE_COMPONENT_SNAPSHOT_AUTO_NOT_SUPPORTED = 160004,

	CODE_NON_SCROLLABLE_CONTAINER = 180001,

	CODE_BUFFER_SIZE_NOT_ENOUGH = 180002,

	CODE_NOT_CLONED_POINTER_EVENT = 180003,

	CODE_POST_CLONED_COMPONENT_STATUS_ABNORMAL = 180004,

	CODE_POST_CLONED_NO_COMPONENT_HIT_TO_RESPOND_TO_THE_EVENT = 180005,

	INPUT_EVENT_TYPE_NOT_SUPPORTED = 180006,

	CODE_INVALID_STYLED_STRING = 180101,

	CODE_RECOGNIZER_TYPE_NOT_SUPPORTED = 180102,

	CODE_UI_CONTEXT_INVALID = 190001,

	CODE_CALLBACK_INVALID = 190002,

	CODE_DRAG_DROP_OPERATION_NOT_ALLOWED = 190004,

	CODE_PARAM_ERROR = 100023
}

declare const enum ArkUI_ExpandMode {

	NOT_EXPAND = 0,

	EXPAND = 1,

	LAZY_EXPAND = 2
}

interface ArkUI_ExpectedFrameRateRange {
	min: number;
	max: number;
	expected: number;
}
declare var ArkUI_ExpectedFrameRateRange: interop.StructType<ArkUI_ExpectedFrameRateRange>;

declare const enum ArkUI_FinishCallbackType {

	REMOVED = 0,

	LOGICALLY = 1
}

declare const enum ArkUI_FlexAlignment {

	START = 1,

	CENTER = 2,

	END = 3,

	SPACE_BETWEEN = 6,

	SPACE_AROUND = 7,

	SPACE_EVENLY = 8
}

declare const enum ArkUI_FlexDirection {

	ROW = 0,

	COLUMN = 1,

	ROW_REVERSE = 2,

	COLUMN_REVERSE = 3
}

declare const enum ArkUI_FlexWrap {

	NO_WRAP = 0,

	WRAP = 1,

	WRAP_REVERSE = 2
}

interface ArkUI_FloatAnimatableProperty {
}
declare var ArkUI_FloatAnimatableProperty: interop.StructType<ArkUI_FloatAnimatableProperty>;

interface ArkUI_FloatProperty {
}
declare var ArkUI_FloatProperty: interop.StructType<ArkUI_FloatProperty>;

declare const enum ArkUI_FocusMove {

	FORWARD = 0,

	BACKWARD = 1,

	UP = 2,

	DOWN = 3,

	LEFT = 4,

	RIGHT = 5
}

declare const enum ArkUI_FocusPriority {

	AUTO = 0,

	PRIOR = 2000,

	PREVIOUS = 3000
}

declare const enum ArkUI_FocusWrapMode {

	MODE_DEFAULT = 0,

	WITH_ARROW = 1
}

declare const enum ArkUI_FontStyle {

	NORMAL = 0,

	ITALIC = 1
}

declare const enum ArkUI_FontWeight {

	W100 = 0,

	W200 = 1,

	W300 = 2,

	W400 = 3,

	W500 = 4,

	W600 = 5,

	W700 = 6,

	W800 = 7,

	W900 = 8,

	BOLD = 9,

	NORMAL = 10,

	BOLDER = 11,

	LIGHTER = 12,

	MEDIUM = 13,

	REGULAR = 14
}

declare const enum ArkUI_GestureDirection {

	ALL = 15,

	HORIZONTAL = 3,

	VERTICAL = 12,

	LEFT = 1,

	RIGHT = 2,

	UP = 4,

	DOWN = 8,

	NONE = 0
}

interface ArkUI_GestureEvent {
}
declare var ArkUI_GestureEvent: interop.StructType<ArkUI_GestureEvent>;

declare const enum ArkUI_GestureEventActionType {

	ACCEPT = 1,

	UPDATE = 2,

	END = 4,

	CANCEL = 8
}

interface ArkUI_GestureEventTargetInfo {
}
declare var ArkUI_GestureEventTargetInfo: interop.StructType<ArkUI_GestureEventTargetInfo>;

interface ArkUI_GestureInterruptInfo {
}
declare var ArkUI_GestureInterruptInfo: interop.StructType<ArkUI_GestureInterruptInfo>;

declare const enum ArkUI_GestureInterruptResult {

	CONTINUE = 0,

	REJECT = 1
}

declare const enum ArkUI_GestureMask {

	NORMAL_GESTURE_MASK = 0,

	IGNORE_INTERNAL_GESTURE_MASK = 1
}

declare const enum ArkUI_GesturePriority {

	PRIORITY = 1,

	PARALLEL = 2
}

interface ArkUI_GestureRecognizer {
}
declare var ArkUI_GestureRecognizer: interop.StructType<ArkUI_GestureRecognizer>;

declare const enum ArkUI_GestureRecognizerState {

	READY = 0,

	DETECTING = 1,

	PENDING = 2,

	BLOCKED = 3,

	SUCCESSFUL = 4,

	FAILED = 5
}

declare const enum ArkUI_GestureRecognizerType {

	TAP_GESTURE = 0,

	LONG_PRESS_GESTURE = 1,

	PAN_GESTURE = 2,

	PINCH_GESTURE = 3,

	ROTATION_GESTURE = 4,

	SWIPE_GESTURE = 5,

	GROUP_GESTURE = 6,

	CLICK_GESTURE = 7,

	DRAG_DROP = 8
}

declare const enum ArkUI_GridItemAlignment {

	DEFAULT = 0,

	STRETCH = 1
}

interface ArkUI_GridItemRect {
	rowStart: number;
	columnStart: number;
	rowSpan: number;
	columnSpan: number;
}
declare var ArkUI_GridItemRect: interop.StructType<ArkUI_GridItemRect>;

interface ArkUI_GridItemSize {
	rowSpan: number;
	columnSpan: number;
}
declare var ArkUI_GridItemSize: interop.StructType<ArkUI_GridItemSize>;

declare const enum ArkUI_GridItemStyle {

	NONE = 0,

	PLAIN = 1
}

interface ArkUI_GridLayoutOptions {
}
declare var ArkUI_GridLayoutOptions: interop.StructType<ArkUI_GridLayoutOptions>;

declare const enum ArkUI_GroupGestureMode {

	SEQUENTIAL_GROUP = 0,

	PARALLEL_GROUP = 1,

	EXCLUSIVE_GROUP = 2
}

interface ArkUI_GuidelineOption {
}
declare var ArkUI_GuidelineOption: interop.StructType<ArkUI_GuidelineOption>;

declare const enum ArkUI_HitTestMode {

	DEFAULT = 0,

	BLOCK = 1,

	TRANSPARENT = 2,

	NONE = 3,

	BLOCK_HIERARCHY = 4,

	BLOCK_DESCENDANTS = 5
}

declare const enum ArkUI_HorizontalAlignment {

	START = 0,

	CENTER = 1,

	END = 2
}

interface ArkUI_HostWindowInfo {
}
declare var ArkUI_HostWindowInfo: interop.StructType<ArkUI_HostWindowInfo>;

declare const enum ArkUI_HoverEffect {

	AUTO = 0,

	SCALE = 1,

	HIGHLIGHT = 2,

	NONE = 3
}

declare const enum ArkUI_HoverModeAreaType {

	TOP = 0,

	BOTTOM = 1
}

interface ArkUI_ImageAnimatorFrameInfo {
}
declare var ArkUI_ImageAnimatorFrameInfo: interop.StructType<ArkUI_ImageAnimatorFrameInfo>;

declare const enum ArkUI_ImageInterpolation {

	NONE = 0,

	LOW = 1,

	MEDIUM = 2,

	HIGH = 3
}

declare const enum ArkUI_ImageRenderMode {

	ORIGINAL = 0,

	TEMPLATE = 1
}

declare const enum ArkUI_ImageRepeat {

	NONE = 0,

	X = 1,

	Y = 2,

	XY = 3
}

declare const enum ArkUI_ImageRotateOrientation {

	AUTO = 0,

	UP = 1,

	RIGHT = 2,

	DOWN = 3,

	LEFT = 4,

	UP_MIRRORED = 5,

	RIGHT_MIRRORED = 6,

	DOWN_MIRRORED = 7,

	LEFT_MIRRORED = 8
}

declare const enum ArkUI_ImageSize {

	AUTO = 0,

	COVER = 1,

	CONTAIN = 2
}

declare const enum ArkUI_ImageSpanAlignment {

	BASELINE = 0,

	BOTTOM = 1,

	CENTER = 2,

	TOP = 3,

	FOLLOW_PARAGRAPH = 4
}

declare const enum ArkUI_ImmersiveMode {

	DEFAULT = 0,

	EXTEND = 1
}

declare const enum ArkUI_InspectorErrorCode {

	SUCCESSFUL = 0,

	BAD_PARAMETER = -1
}

interface ArkUI_IntOffset {
	x: number;
	y: number;
}
declare var ArkUI_IntOffset: interop.StructType<ArkUI_IntOffset>;

interface ArkUI_IntSize {
	width: number;
	height: number;
}
declare var ArkUI_IntSize: interop.StructType<ArkUI_IntSize>;

declare const enum ArkUI_InteractionHand {

	NONE = 0,

	LEFT = 1,

	RIGHT = 2
}

declare const enum ArkUI_ItemAlignment {

	AUTO = 0,

	START = 1,

	CENTER = 2,

	END = 3,

	STRETCH = 4,

	BASELINE = 5
}

declare const enum ArkUI_ItemFillPolicy {

	NONE = -1,

	DEFAULT = 0,

	SM1MD2LG3 = 1,

	SM2MD3LG5 = 2
}

declare const enum ArkUI_KeyCode {

	KEYCODE_UNKNOWN = -1,

	KEYCODE_FN = 0,

	KEYCODE_VOLUME_UP = 16,

	KEYCODE_VOLUME_DOWN = 17,

	KEYCODE_POWER = 18,

	KEYCODE_CAMERA = 19,

	KEYCODE_VOLUME_MUTE = 22,

	KEYCODE_MUTE = 23,

	KEYCODE_BRIGHTNESS_UP = 40,

	KEYCODE_BRIGHTNESS_DOWN = 41,

	KEYCODE_0 = 2000,

	KEYCODE_1 = 2001,

	KEYCODE_2 = 2002,

	KEYCODE_3 = 2003,

	KEYCODE_4 = 2004,

	KEYCODE_5 = 2005,

	KEYCODE_6 = 2006,

	KEYCODE_7 = 2007,

	KEYCODE_8 = 2008,

	KEYCODE_9 = 2009,

	KEYCODE_STAR = 2010,

	KEYCODE_POUND = 2011,

	KEYCODE_DPAD_UP = 2012,

	KEYCODE_DPAD_DOWN = 2013,

	KEYCODE_DPAD_LEFT = 2014,

	KEYCODE_DPAD_RIGHT = 2015,

	KEYCODE_DPAD_CENTER = 2016,

	KEYCODE_A = 2017,

	KEYCODE_B = 2018,

	KEYCODE_C = 2019,

	KEYCODE_D = 2020,

	KEYCODE_E = 2021,

	KEYCODE_F = 2022,

	KEYCODE_G = 2023,

	KEYCODE_H = 2024,

	KEYCODE_I = 2025,

	KEYCODE_J = 2026,

	KEYCODE_K = 2027,

	KEYCODE_L = 2028,

	KEYCODE_M = 2029,

	KEYCODE_N = 2030,

	KEYCODE_O = 2031,

	KEYCODE_P = 2032,

	KEYCODE_Q = 2033,

	KEYCODE_R = 2034,

	KEYCODE_S = 2035,

	KEYCODE_T = 2036,

	KEYCODE_U = 2037,

	KEYCODE_V = 2038,

	KEYCODE_W = 2039,

	KEYCODE_X = 2040,

	KEYCODE_Y = 2041,

	KEYCODE_Z = 2042,

	KEYCODE_COMMA = 2043,

	KEYCODE_PERIOD = 2044,

	KEYCODE_ALT_LEFT = 2045,

	KEYCODE_ALT_RIGHT = 2046,

	KEYCODE_SHIFT_LEFT = 2047,

	KEYCODE_SHIFT_RIGHT = 2048,

	KEYCODE_TAB = 2049,

	KEYCODE_SPACE = 2050,

	KEYCODE_SYM = 2051,

	KEYCODE_EXPLORER = 2052,

	KEYCODE_ENVELOPE = 2053,

	KEYCODE_ENTER = 2054,

	KEYCODE_DEL = 2055,

	KEYCODE_GRAVE = 2056,

	KEYCODE_MINUS = 2057,

	KEYCODE_EQUALS = 2058,

	KEYCODE_LEFT_BRACKET = 2059,

	KEYCODE_RIGHT_BRACKET = 2060,

	KEYCODE_BACKSLASH = 2061,

	KEYCODE_SEMICOLON = 2062,

	KEYCODE_APOSTROPHE = 2063,

	KEYCODE_SLASH = 2064,

	KEYCODE_AT = 2065,

	KEYCODE_PLUS = 2066,

	KEYCODE_MENU = 2067,

	KEYCODE_PAGE_UP = 2068,

	KEYCODE_PAGE_DOWN = 2069,

	KEYCODE_ESCAPE = 2070,

	KEYCODE_FORWARD_DEL = 2071,

	KEYCODE_CTRL_LEFT = 2072,

	KEYCODE_CTRL_RIGHT = 2073,

	KEYCODE_CAPS_LOCK = 2074,

	KEYCODE_SCROLL_LOCK = 2075,

	KEYCODE_META_LEFT = 2076,

	KEYCODE_META_RIGHT = 2077,

	KEYCODE_FUNCTION = 2078,

	KEYCODE_SYSRQ = 2079,

	KEYCODE_BREAK = 2080,

	KEYCODE_MOVE_HOME = 2081,

	KEYCODE_MOVE_END = 2082,

	KEYCODE_INSERT = 2083,

	KEYCODE_FORWARD = 2084,

	KEYCODE_MEDIA_PLAY = 2085,

	KEYCODE_MEDIA_PAUSE = 2086,

	KEYCODE_MEDIA_CLOSE = 2087,

	KEYCODE_MEDIA_EJECT = 2088,

	KEYCODE_MEDIA_RECORD = 2089,

	KEYCODE_F1 = 2090,

	KEYCODE_F2 = 2091,

	KEYCODE_F3 = 2092,

	KEYCODE_F4 = 2093,

	KEYCODE_F5 = 2094,

	KEYCODE_F6 = 2095,

	KEYCODE_F7 = 2096,

	KEYCODE_F8 = 2097,

	KEYCODE_F9 = 2098,

	KEYCODE_F10 = 2099,

	KEYCODE_F11 = 2100,

	KEYCODE_F12 = 2101,

	KEYCODE_NUM_LOCK = 2102,

	KEYCODE_NUMPAD_0 = 2103,

	KEYCODE_NUMPAD_1 = 2104,

	KEYCODE_NUMPAD_2 = 2105,

	KEYCODE_NUMPAD_3 = 2106,

	KEYCODE_NUMPAD_4 = 2107,

	KEYCODE_NUMPAD_5 = 2108,

	KEYCODE_NUMPAD_6 = 2109,

	KEYCODE_NUMPAD_7 = 2110,

	KEYCODE_NUMPAD_8 = 2111,

	KEYCODE_NUMPAD_9 = 2112,

	KEYCODE_NUMPAD_DIVIDE = 2113,

	KEYCODE_NUMPAD_MULTIPLY = 2114,

	KEYCODE_NUMPAD_SUBTRACT = 2115,

	KEYCODE_NUMPAD_ADD = 2116,

	KEYCODE_NUMPAD_DOT = 2117,

	KEYCODE_NUMPAD_COMMA = 2118,

	KEYCODE_NUMPAD_ENTER = 2119,

	KEYCODE_NUMPAD_EQUALS = 2120,

	KEYCODE_NUMPAD_LEFT_PAREN = 2121,

	KEYCODE_NUMPAD_RIGHT_PAREN = 2122,

	KEYCODE_BUTTON_A = 2301,

	KEYCODE_BUTTON_B = 2302,

	KEYCODE_BUTTON_X = 2304,

	KEYCODE_BUTTON_Y = 2305,

	KEYCODE_BUTTON_L1 = 2307,

	KEYCODE_BUTTON_R1 = 2308,

	KEYCODE_BUTTON_L2 = 2309,

	KEYCODE_BUTTON_R2 = 2310,

	KEYCODE_BUTTON_SELECT = 2311,

	KEYCODE_BUTTON_START = 2312,

	KEYCODE_BUTTON_MODE = 2313,

	KEYCODE_BUTTON_THUMBL = 2314,

	KEYCODE_BUTTON_THUMBR = 2315
}

declare const enum ArkUI_KeyEventType {

	UNKNOWN = -1,

	DOWN = 0,

	UP = 1,

	LONG_PRESS = 2,

	CLICK = 3
}

declare const enum ArkUI_KeyIntension {

	INTENSION_UNKNOWN = -1,

	INTENSION_UP = 1,

	INTENSION_DOWN = 2,

	INTENSION_LEFT = 3,

	INTENSION_RIGHT = 4,

	INTENSION_SELECT = 5,

	INTENSION_ESCAPE = 6,

	INTENSION_BACK = 7,

	INTENSION_FORWARD = 8,

	INTENSION_MENU = 9,

	INTENSION_HOME = 10,

	INTENSION_PAGE_UP = 11,

	INTENSION_PAGE_DOWN = 12,

	INTENSION_ZOOM_OUT = 13,

	INTENSION_ZOOM_IN = 14,

	INTENTION_MEDIA_PLAY_PAUSE = 100,

	INTENTION_MEDIA_FAST_FORWARD = 101,

	INTENTION_MEDIA_FAST_PLAYBACK = 103,

	INTENTION_MEDIA_NEXT = 104,

	INTENTION_MEDIA_PREVIOUS = 105,

	INTENTION_MEDIA_MUTE = 106,

	INTENTION_VOLUME_UP = 107,

	INTENTION_VOLUME_DOWN = 108,

	INTENTION_CALL = 200,

	INTENTION_CAMERA = 300
}

declare const enum ArkUI_KeyProcessingMode {

	NAVIGATION = 0,

	ANCESTOR_EVENT = 1
}

declare const enum ArkUI_KeySourceType {

	UNKNOWN = 0,

	TYPE_MOUSE = 1,

	TYPE_KEYBOARD = 4,

	TYPE_JOYSTICK = 5
}

declare const enum ArkUI_KeyboardAppearance {

	NONE_IMMERSIVE = 0,

	IMMERSIVE = 1,

	LIGHT_IMMERSIVE = 2,

	DARK_IMMERSIVE = 3
}

declare const enum ArkUI_KeyboardAvoidMode {

	DEFAULT = 0,

	NONE = 1
}

interface ArkUI_KeyframeAnimateOption {
}
declare var ArkUI_KeyframeAnimateOption: interop.StructType<ArkUI_KeyframeAnimateOption>;

interface ArkUI_LayoutConstraint {
}
declare var ArkUI_LayoutConstraint: interop.StructType<ArkUI_LayoutConstraint>;

declare const enum ArkUI_LayoutPolicy {

	MATCHPARENT = 0,

	WRAPCONTENT = 1,

	FIXATIDEALSIZE = 2
}

declare const enum ArkUI_LayoutSafeAreaEdge {

	TOP = 1,

	BOTTOM = 2,

	START = 4,

	END = 8,

	VERTICAL = 3,

	HORIZONTAL = 12,

	ALL = 15
}

declare const enum ArkUI_LayoutSafeAreaType {

	ARKUI_LAYOUT_SAFE_AREA_TYPE_SYSTEM = 1
}

declare const enum ArkUI_LengthMetricUnit {

	DEFAULT = -1,

	PX = 0,

	VP = 1,

	FP = 2
}

declare const enum ArkUI_LevelMode {

	OVERLAY = 0,

	EMBEDDED = 1
}

declare const enum ArkUI_LinearGradientDirection {

	LEFT = 0,

	TOP = 1,

	RIGHT = 2,

	BOTTOM = 3,

	LEFT_TOP = 4,

	LEFT_BOTTOM = 5,

	RIGHT_TOP = 6,

	RIGHT_BOTTOM = 7,

	NONE = 8,

	CUSTOM = 9
}

interface ArkUI_ListChildrenMainSize {
}
declare var ArkUI_ListChildrenMainSize: interop.StructType<ArkUI_ListChildrenMainSize>;

declare const enum ArkUI_ListItemAlignment {

	START = 0,

	CENTER = 1,

	END = 2
}

declare const enum ArkUI_ListItemGroupArea {

	GROUP_AREA_OUTSIDE = 0,

	SWIPE_AREA_NONE = 1,

	SWIPE_AREA_ITEM = 2,

	SWIPE_AREA_HEADER = 3,

	SWIPE_AREA_FOOTER = 4
}

declare const enum ArkUI_ListItemSwipeActionDirection {

	START = 0,

	END = 1
}

interface ArkUI_ListItemSwipeActionItem {
}
declare var ArkUI_ListItemSwipeActionItem: interop.StructType<ArkUI_ListItemSwipeActionItem>;

interface ArkUI_ListItemSwipeActionOption {
}
declare var ArkUI_ListItemSwipeActionOption: interop.StructType<ArkUI_ListItemSwipeActionOption>;

declare const enum ArkUI_ListItemSwipeActionState {

	COLLAPSED = 0,

	EXPANDED = 1,

	ACTIONING = 2
}

declare const enum ArkUI_ListItemSwipeEdgeEffect {

	SPRING = 0,

	NONE = 1
}

declare const enum ArkUI_LocalizedAlignment {

	TOP_START = 0,

	TOP = 1,

	TOP_END = 2,

	START = 3,

	CENTER = 4,

	END = 5,

	BOTTOM_START = 6,

	BOTTOM = 7,

	BOTTOM_END = 8
}

interface ArkUI_Margin {
	top: number;
	right: number;
	bottom: number;
	left: number;
}
declare var ArkUI_Margin: interop.StructType<ArkUI_Margin>;

declare const enum ArkUI_MarqueeStartPolicy {

	DEFAULT = 0,

	ONFOCUS = 1
}

declare const enum ArkUI_MarqueeUpdatePolicy {

	DEFAULT = 0,

	PRESERVEPOSITION = 1
}

declare const enum ArkUI_MaskType {

	RECTANGLE = 0,

	CIRCLE = 1,

	ELLIPSE = 2,

	PATH = 3,

	PROGRESS = 4
}

interface ArkUI_Matrix4 {
}
declare var ArkUI_Matrix4: interop.StructType<ArkUI_Matrix4>;

interface ArkUI_Matrix4RotationOptions {
}
declare var ArkUI_Matrix4RotationOptions: interop.StructType<ArkUI_Matrix4RotationOptions>;

interface ArkUI_Matrix4ScaleOptions {
}
declare var ArkUI_Matrix4ScaleOptions: interop.StructType<ArkUI_Matrix4ScaleOptions>;

interface ArkUI_Matrix4TranslationOptions {
}
declare var ArkUI_Matrix4TranslationOptions: interop.StructType<ArkUI_Matrix4TranslationOptions>;

declare const enum ArkUI_MenuPolicy {

	DEFAULT = 0,

	HIDE = 1,

	SHOW = 2
}

declare const enum ArkUI_ModifierKeyName {

	CTRL = 1,

	SHIFT = 2,

	ALT = 4,

	FN = 8
}

interface ArkUI_MotionPathOptions {
}
declare var ArkUI_MotionPathOptions: interop.StructType<ArkUI_MotionPathOptions>;

declare const enum ArkUI_NativeAPIVariantKind {

	NATIVE_NODE = 0,

	NATIVE_DIALOG = 1,

	NATIVE_GESTURE = 2,

	NATIVE_ANIMATE = 3,

	MULTI_THREAD_NATIVE_NODE = 4
}

interface ArkUI_NativeAnimateAPI_1 {
	animateTo: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_Context> | null, p2: interop.Pointer | interop.Reference<ArkUI_AnimateOption> | null, p3: interop.Pointer | interop.Reference<ArkUI_ContextCallback> | null, p4: interop.Pointer | interop.Reference<ArkUI_AnimateCompleteCallback> | null) => number>;
	keyframeAnimateTo: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_Context> | null, p2: interop.Pointer | interop.Reference<ArkUI_KeyframeAnimateOption> | null) => number>;
	createAnimator: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_Context> | null, p2: interop.Pointer | interop.Reference<ArkUI_AnimatorOption> | null) => interop.Pointer | interop.Reference<ArkUI_Animator> | null>;
	disposeAnimator: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_Animator> | null) => void>;
}
declare var ArkUI_NativeAnimateAPI_1: interop.StructType<ArkUI_NativeAnimateAPI_1>;

interface ArkUI_NativeDialog {
}
declare var ArkUI_NativeDialog: interop.StructType<ArkUI_NativeDialog>;

interface ArkUI_NativeDialogAPI_1 {
	create: interop.FunctionReference<() => interop.Pointer | interop.Reference<ArkUI_NativeDialog> | null>;
	dispose: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NativeDialog> | null) => void>;
	setContent: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NativeDialog> | null, p2: interop.Pointer | interop.Reference<ArkUI_Node> | null) => number>;
	removeContent: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NativeDialog> | null) => number>;
	setContentAlignment: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NativeDialog> | null, p2: number, p3: number, p4: number) => number>;
	resetContentAlignment: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NativeDialog> | null) => number>;
	setModalMode: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NativeDialog> | null, p2: boolean) => number>;
	setAutoCancel: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NativeDialog> | null, p2: boolean) => number>;
	setMask: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NativeDialog> | null, p2: number, p3: interop.Pointer | interop.Reference<ArkUI_Rect> | null) => number>;
	setBackgroundColor: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NativeDialog> | null, p2: number) => number>;
	setCornerRadius: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NativeDialog> | null, p2: number, p3: number, p4: number, p5: number) => number>;
	setGridColumnCount: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NativeDialog> | null, p2: number) => number>;
	enableCustomStyle: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NativeDialog> | null, p2: boolean) => number>;
	enableCustomAnimation: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NativeDialog> | null, p2: boolean) => number>;
	registerOnWillDismiss: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NativeDialog> | null, p2: interop.FunctionReference<(p1: number) => boolean>) => number>;
	show: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NativeDialog> | null, p2: boolean) => number>;
	close: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NativeDialog> | null) => number>;
	registerOnWillDismissWithUserData: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NativeDialog> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_DialogDismissEvent> | null) => void>) => number>;
}
declare var ArkUI_NativeDialogAPI_1: interop.StructType<ArkUI_NativeDialogAPI_1>;

interface ArkUI_NativeDialogAPI_2 {
	nativeDialogAPI1: ArkUI_NativeDialogAPI_1;
	setKeyboardAvoidDistance: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NativeDialog> | null, p2: number, p3: ArkUI_LengthMetricUnit) => number>;
	setLevelMode: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NativeDialog> | null, p2: ArkUI_LevelMode) => number>;
	setLevelUniqueId: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NativeDialog> | null, p2: number) => number>;
	setImmersiveMode: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NativeDialog> | null, p2: ArkUI_ImmersiveMode) => number>;
}
declare var ArkUI_NativeDialogAPI_2: interop.StructType<ArkUI_NativeDialogAPI_2>;

interface ArkUI_NativeDialogAPI_3 {
	nativeDialogAPI1: ArkUI_NativeDialogAPI_1;
	nativeDialogAPI2: ArkUI_NativeDialogAPI_2;
	setLevelOrder: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NativeDialog> | null, p2: number) => number>;
	registerOnWillAppear: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NativeDialog> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>) => number>;
	registerOnDidAppear: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NativeDialog> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>) => number>;
	registerOnWillDisappear: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NativeDialog> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>) => number>;
	registerOnDidDisappear: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NativeDialog> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>) => number>;
	setBorderWidth: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NativeDialog> | null, p2: number, p3: number, p4: number, p5: number, p6: ArkUI_LengthMetricUnit) => number>;
	setBorderColor: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NativeDialog> | null, p2: number, p3: number, p4: number, p5: number) => number>;
	setBorderStyle: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NativeDialog> | null, p2: number, p3: number, p4: number, p5: number) => number>;
	setWidth: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NativeDialog> | null, p2: number, p3: ArkUI_LengthMetricUnit) => number>;
	setHeight: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NativeDialog> | null, p2: number, p3: ArkUI_LengthMetricUnit) => number>;
	setShadow: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NativeDialog> | null, p2: ArkUI_ShadowStyle) => number>;
	setCustomShadow: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NativeDialog> | null, p2: interop.Pointer | interop.Reference<ArkUI_AttributeItem> | null) => number>;
	setBackgroundBlurStyle: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NativeDialog> | null, p2: ArkUI_BlurStyle) => number>;
	setKeyboardAvoidMode: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NativeDialog> | null, p2: ArkUI_KeyboardAvoidMode) => number>;
	enableHoverMode: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NativeDialog> | null, p2: boolean) => number>;
	setHoverModeArea: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NativeDialog> | null, p2: ArkUI_HoverModeAreaType) => number>;
	setFocusable: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NativeDialog> | null, p2: boolean) => number>;
	setBackgroundBlurStyleOptions: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NativeDialog> | null, p2: interop.Pointer | interop.Reference<ArkUI_AttributeItem> | null) => number>;
	setBackgroundEffect: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NativeDialog> | null, p2: interop.Pointer | interop.Reference<ArkUI_AttributeItem> | null) => number>;
}
declare var ArkUI_NativeDialogAPI_3: interop.StructType<ArkUI_NativeDialogAPI_3>;

interface ArkUI_NativeGestureAPI_1 {
	version: number;
	createTapGesture: interop.FunctionReference<(p1: number, p2: number) => interop.Pointer | interop.Reference<ArkUI_GestureRecognizer> | null>;
	createLongPressGesture: interop.FunctionReference<(p1: number, p2: boolean, p3: number) => interop.Pointer | interop.Reference<ArkUI_GestureRecognizer> | null>;
	createPanGesture: interop.FunctionReference<(p1: number, p2: number, p3: number) => interop.Pointer | interop.Reference<ArkUI_GestureRecognizer> | null>;
	createPinchGesture: interop.FunctionReference<(p1: number, p2: number) => interop.Pointer | interop.Reference<ArkUI_GestureRecognizer> | null>;
	createRotationGesture: interop.FunctionReference<(p1: number, p2: number) => interop.Pointer | interop.Reference<ArkUI_GestureRecognizer> | null>;
	createSwipeGesture: interop.FunctionReference<(p1: number, p2: number, p3: number) => interop.Pointer | interop.Reference<ArkUI_GestureRecognizer> | null>;
	createGroupGesture: interop.FunctionReference<(p1: ArkUI_GroupGestureMode) => interop.Pointer | interop.Reference<ArkUI_GestureRecognizer> | null>;
	dispose: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_GestureRecognizer> | null) => void>;
	addChildGesture: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_GestureRecognizer> | null, p2: interop.Pointer | interop.Reference<ArkUI_GestureRecognizer> | null) => number>;
	removeChildGesture: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_GestureRecognizer> | null, p2: interop.Pointer | interop.Reference<ArkUI_GestureRecognizer> | null) => number>;
	setGestureEventTarget: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_GestureRecognizer> | null, p2: number, p3: interop.Pointer | interop.Reference<any> | null, p4: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_GestureEvent> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>) => number>;
	addGestureToNode: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_Node> | null, p2: interop.Pointer | interop.Reference<ArkUI_GestureRecognizer> | null, p3: ArkUI_GesturePriority, p4: ArkUI_GestureMask) => number>;
	removeGestureFromNode: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_Node> | null, p2: interop.Pointer | interop.Reference<ArkUI_GestureRecognizer> | null) => number>;
	setGestureInterrupterToNode: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_Node> | null, p2: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_GestureInterruptInfo> | null) => ArkUI_GestureInterruptResult>) => number>;
	getGestureType: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_GestureRecognizer> | null) => ArkUI_GestureRecognizerType>;
	setInnerGestureParallelTo: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_Node> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_ParallelInnerGestureEvent> | null) => interop.Pointer | interop.Reference<ArkUI_GestureRecognizer> | null>) => number>;
	createTapGestureWithDistanceThreshold: interop.FunctionReference<(p1: number, p2: number, p3: number) => interop.Pointer | interop.Reference<ArkUI_GestureRecognizer> | null>;
}
declare var ArkUI_NativeGestureAPI_1: interop.StructType<ArkUI_NativeGestureAPI_1>;

interface ArkUI_NativeGestureAPI_2 {
	gestureApi1: interop.Pointer | interop.Reference<ArkUI_NativeGestureAPI_1> | null;
	setGestureInterrupterToNode: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_Node> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_GestureInterruptInfo> | null) => ArkUI_GestureInterruptResult>) => number>;
}
declare var ArkUI_NativeGestureAPI_2: interop.StructType<ArkUI_NativeGestureAPI_2>;

interface ArkUI_NativeNodeAPI_1 {
	version: number;
	createNode: interop.FunctionReference<(p1: ArkUI_NodeType) => interop.Pointer | interop.Reference<ArkUI_Node> | null>;
	disposeNode: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_Node> | null) => void>;
	addChild: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_Node> | null, p2: interop.Pointer | interop.Reference<ArkUI_Node> | null) => number>;
	removeChild: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_Node> | null, p2: interop.Pointer | interop.Reference<ArkUI_Node> | null) => number>;
	insertChildAfter: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_Node> | null, p2: interop.Pointer | interop.Reference<ArkUI_Node> | null, p3: interop.Pointer | interop.Reference<ArkUI_Node> | null) => number>;
	insertChildBefore: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_Node> | null, p2: interop.Pointer | interop.Reference<ArkUI_Node> | null, p3: interop.Pointer | interop.Reference<ArkUI_Node> | null) => number>;
	insertChildAt: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_Node> | null, p2: interop.Pointer | interop.Reference<ArkUI_Node> | null, p3: number) => number>;
	setAttribute: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_Node> | null, p2: ArkUI_NodeAttributeType, p3: interop.Pointer | interop.Reference<ArkUI_AttributeItem> | null) => number>;
	getAttribute: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_Node> | null, p2: ArkUI_NodeAttributeType) => interop.Pointer | interop.Reference<ArkUI_AttributeItem> | null>;
	resetAttribute: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_Node> | null, p2: ArkUI_NodeAttributeType) => number>;
	registerNodeEvent: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_Node> | null, p2: ArkUI_NodeEventType, p3: number, p4: interop.Pointer | interop.Reference<any> | null) => number>;
	unregisterNodeEvent: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_Node> | null, p2: ArkUI_NodeEventType) => void>;
	registerNodeEventReceiver: interop.FunctionReference<(p1: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NodeEvent> | null) => void>) => void>;
	unregisterNodeEventReceiver: interop.FunctionReference<() => void>;
	markDirty: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_Node> | null, p2: ArkUI_NodeDirtyFlag) => void>;
	getTotalChildCount: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_Node> | null) => number>;
	getChildAt: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_Node> | null, p2: number) => interop.Pointer | interop.Reference<ArkUI_Node> | null>;
	getFirstChild: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_Node> | null) => interop.Pointer | interop.Reference<ArkUI_Node> | null>;
	getLastChild: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_Node> | null) => interop.Pointer | interop.Reference<ArkUI_Node> | null>;
	getPreviousSibling: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_Node> | null) => interop.Pointer | interop.Reference<ArkUI_Node> | null>;
	getNextSibling: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_Node> | null) => interop.Pointer | interop.Reference<ArkUI_Node> | null>;
	registerNodeCustomEvent: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_Node> | null, p2: ArkUI_NodeCustomEventType, p3: number, p4: interop.Pointer | interop.Reference<any> | null) => number>;
	unregisterNodeCustomEvent: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_Node> | null, p2: ArkUI_NodeCustomEventType) => void>;
	registerNodeCustomEventReceiver: interop.FunctionReference<(p1: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NodeCustomEvent> | null) => void>) => void>;
	unregisterNodeCustomEventReceiver: interop.FunctionReference<() => void>;
	setMeasuredSize: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_Node> | null, p2: number, p3: number) => number>;
	setLayoutPosition: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_Node> | null, p2: number, p3: number) => number>;
	getMeasuredSize: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_Node> | null) => ArkUI_IntSize>;
	getLayoutPosition: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_Node> | null) => ArkUI_IntOffset>;
	measureNode: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_Node> | null, p2: interop.Pointer | interop.Reference<ArkUI_LayoutConstraint> | null) => number>;
	layoutNode: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_Node> | null, p2: number, p3: number) => number>;
	addNodeEventReceiver: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_Node> | null, p2: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NodeEvent> | null) => void>) => number>;
	removeNodeEventReceiver: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_Node> | null, p2: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NodeEvent> | null) => void>) => number>;
	addNodeCustomEventReceiver: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_Node> | null, p2: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NodeCustomEvent> | null) => void>) => number>;
	removeNodeCustomEventReceiver: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_Node> | null, p2: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NodeCustomEvent> | null) => void>) => number>;
	setUserData: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_Node> | null, p2: interop.Pointer | interop.Reference<any> | null) => number>;
	getUserData: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_Node> | null) => interop.Pointer | interop.Reference<any> | null>;
	setLengthMetricUnit: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_Node> | null, p2: ArkUI_LengthMetricUnit) => number>;
	getParent: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_Node> | null) => interop.Pointer | interop.Reference<ArkUI_Node> | null>;
	removeAllChildren: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_Node> | null) => number>;
}
declare var ArkUI_NativeNodeAPI_1: interop.StructType<ArkUI_NativeNodeAPI_1>;

declare const enum ArkUI_NavDestinationState {

	SHOW = 0,

	HIDE = 1,

	APPEAR = 2,

	DISAPPEAR = 3,

	WILL_SHOW = 4,

	WILL_HIDE = 5,

	WILL_APPEAR = 6,

	WILL_DISAPPEAR = 7,

	BACK_PRESS = 100
}

interface ArkUI_Node {
}
declare var ArkUI_Node: interop.StructType<ArkUI_Node>;

interface ArkUI_NodeAdapter {
}
declare var ArkUI_NodeAdapter: interop.StructType<ArkUI_NodeAdapter>;

interface ArkUI_NodeAdapterEvent {
}
declare var ArkUI_NodeAdapterEvent: interop.StructType<ArkUI_NodeAdapterEvent>;

declare const enum ArkUI_NodeAdapterEventType {

	WILL_ATTACH_TO_NODE = 1,

	WILL_DETACH_FROM_NODE = 2,

	ON_GET_NODE_ID = 3,

	ON_ADD_NODE_TO_ADAPTER = 4,

	ON_REMOVE_NODE_FROM_ADAPTER = 5
}

declare const enum ArkUI_NodeAttributeType {

	WIDTH = 0,

	HEIGHT = 1,

	BACKGROUND_COLOR = 2,

	BACKGROUND_IMAGE = 3,

	PADDING = 4,

	ID = 5,

	ENABLED = 6,

	MARGIN = 7,

	TRANSLATE = 8,

	SCALE = 9,

	ROTATE = 10,

	BRIGHTNESS = 11,

	SATURATION = 12,

	BLUR = 13,

	LINEAR_GRADIENT = 14,

	ALIGNMENT = 15,

	OPACITY = 16,

	BORDER_WIDTH = 17,

	BORDER_RADIUS = 18,

	BORDER_COLOR = 19,

	BORDER_STYLE = 20,

	Z_INDEX = 21,

	VISIBILITY = 22,

	CLIP = 23,

	CLIP_SHAPE = 24,

	TRANSFORM = 25,

	HIT_TEST_BEHAVIOR = 26,

	POSITION = 27,

	SHADOW = 28,

	CUSTOM_SHADOW = 29,

	BACKGROUND_IMAGE_SIZE = 30,

	BACKGROUND_IMAGE_SIZE_WITH_STYLE = 31,

	BACKGROUND_BLUR_STYLE = 32,

	TRANSFORM_CENTER = 33,

	OPACITY_TRANSITION = 34,

	ROTATE_TRANSITION = 35,

	SCALE_TRANSITION = 36,

	TRANSLATE_TRANSITION = 37,

	MOVE_TRANSITION = 38,

	FOCUSABLE = 39,

	DEFAULT_FOCUS = 40,

	RESPONSE_REGION = 41,

	OVERLAY = 42,

	SWEEP_GRADIENT = 43,

	RADIAL_GRADIENT = 44,

	MASK = 45,

	BLEND_MODE = 46,

	DIRECTION = 47,

	CONSTRAINT_SIZE = 48,

	GRAY_SCALE = 49,

	INVERT = 50,

	SEPIA = 51,

	CONTRAST = 52,

	FOREGROUND_COLOR = 53,

	OFFSET = 54,

	MARK_ANCHOR = 55,

	BACKGROUND_IMAGE_POSITION = 56,

	ALIGN_RULES = 57,

	ALIGN_SELF = 58,

	FLEX_GROW = 59,

	FLEX_SHRINK = 60,

	FLEX_BASIS = 61,

	ACCESSIBILITY_GROUP = 62,

	ACCESSIBILITY_TEXT = 63,

	ACCESSIBILITY_MODE = 64,

	ACCESSIBILITY_DESCRIPTION = 65,

	FOCUS_STATUS = 66,

	ASPECT_RATIO = 67,

	LAYOUT_WEIGHT = 68,

	DISPLAY_PRIORITY = 69,

	OUTLINE_WIDTH = 70,

	WIDTH_PERCENT = 71,

	HEIGHT_PERCENT = 72,

	PADDING_PERCENT = 73,

	MARGIN_PERCENT = 74,

	GEOMETRY_TRANSITION = 75,

	RELATIVE_LAYOUT_CHAIN_MODE = 76,

	RENDER_FIT = 77,

	OUTLINE_COLOR = 78,

	SIZE = 79,

	RENDER_GROUP = 80,

	COLOR_BLEND = 81,

	FOREGROUND_BLUR_STYLE = 82,

	LAYOUT_RECT = 83,

	FOCUS_ON_TOUCH = 84,

	BORDER_WIDTH_PERCENT = 85,

	BORDER_RADIUS_PERCENT = 86,

	ACCESSIBILITY_ID = 87,

	ACCESSIBILITY_ACTIONS = 88,

	ACCESSIBILITY_ROLE = 89,

	ACCESSIBILITY_STATE = 90,

	ACCESSIBILITY_VALUE = 91,

	EXPAND_SAFE_AREA = 92,

	VISIBLE_AREA_CHANGE_RATIO = 93,

	TRANSITION = 94,

	UNIQUE_ID = 95,

	FOCUS_BOX = 96,

	CLICK_DISTANCE = 97,

	TAB_STOP = 98,

	BACKDROP_BLUR = 99,

	BACKGROUND_IMAGE_RESIZABLE_WITH_SLICE = 100,

	NEXT_FOCUS = 101,

	VISIBLE_AREA_APPROXIMATE_CHANGE_RATIO = 102,

	TRANSLATE_WITH_PERCENT = 103,

	ROTATE_ANGLE = 104,

	WIDTH_LAYOUTPOLICY = 105,

	HEIGHT_LAYOUTPOLICY = 106,

	POSITION_EDGES = 107,

	ALLOW_FORCE_DARK = 108,

	PIXEL_ROUND = 109,

	ENABLE_CLICK_SOUND_EFFECT = 110,

	MOTION_PATH = 111,

	HOVER_EFFECT = 112,

	FOCUS_SCOPE_ID = 113,

	FOCUS_SCOPE_PRIORITY = 114,

	ON_CLICK_EVENT_DISTANCE_THRESHOLD = 115,

	RESPONSE_REGION_LIST = 116,

	MONOPOLIZE_EVENTS = 117,

	CHAIN_WEIGHT = 118,

	IGNORE_LAYOUT_SAFE_AREA = 119,

	DASH_WIDTH = 120,

	DASH_GAP = 121,

	LAYOUT_GRAVITY = 122,

	BORDER_RADIUS_TYPE = 123,

	TEXT_CONTENT = 1000,

	FONT_COLOR = 1001,

	FONT_SIZE = 1002,

	FONT_STYLE = 1003,

	FONT_WEIGHT = 1004,

	TEXT_LINE_HEIGHT = 1005,

	TEXT_DECORATION = 1006,

	TEXT_CASE = 1007,

	TEXT_LETTER_SPACING = 1008,

	TEXT_MAX_LINES = 1009,

	TEXT_ALIGN = 1010,

	TEXT_OVERFLOW = 1011,

	FONT_FAMILY = 1012,

	TEXT_COPY_OPTION = 1013,

	TEXT_BASELINE_OFFSET = 1014,

	TEXT_TEXT_SHADOW = 1015,

	TEXT_MIN_FONT_SIZE = 1016,

	TEXT_MAX_FONT_SIZE = 1017,

	TEXT_FONT = 1018,

	TEXT_HEIGHT_ADAPTIVE_POLICY = 1019,

	TEXT_INDENT = 1020,

	TEXT_WORD_BREAK = 1021,

	TEXT_ELLIPSIS_MODE = 1022,

	TEXT_LINE_SPACING = 1023,

	FONT_FEATURE = 1024,

	TEXT_ENABLE_DATA_DETECTOR = 1025,

	TEXT_ENABLE_DATA_DETECTOR_CONFIG = 1026,

	TEXT_SELECTED_BACKGROUND_COLOR = 1027,

	TEXT_CONTENT_WITH_STYLED_STRING = 1028,

	TEXT_HALF_LEADING = 1029,

	IMMUTABLE_FONT_WEIGHT = 1030,

	TEXT_LINE_COUNT = 1031,

	TEXT_OPTIMIZE_TRAILING_SPACE = 1032,

	TEXT_LINEAR_GRADIENT = 1033,

	TEXT_RADIAL_GRADIENT = 1034,

	TEXT_VERTICAL_ALIGN = 1035,

	TEXT_CONTENT_ALIGN = 1036,

	TEXT_MIN_LINES = 1037,

	TEXT_ENABLE_SELECTED_DATA_DETECTOR = 1038,

	TEXT_MIN_LINE_HEIGHT = 1040,

	TEXT_MAX_LINE_HEIGHT = 1041,

	TEXT_LINE_HEIGHT_MULTIPLE = 1042,

	TEXT_LAYOUT_MANAGER = 1043,

	TEXT_EDIT_MENU_OPTIONS = 1044,

	TEXT_BIND_SELECTION_MENU = 1045,

	TEXT_TEXT_SELECTION = 1046,

	TEXT_COMPRESS_LEADING_PUNCTUATION = 1048,

	TEXT_INCLUDE_FONT_PADDING = 1049,

	TEXT_FALLBACK_LINE_SPACING = 1050,

	TEXT_MARQUEE_OPTIONS = 1051,

	TEXT_DIRECTION = 1052,

	TEXT_SELECTED_DRAG_PREVIEW_STYLE = 1053,

	SPAN_CONTENT = 2000,

	SPAN_TEXT_BACKGROUND_STYLE = 2001,

	SPAN_BASELINE_OFFSET = 2002,

	SPAN_FONT = 2003,

	SPAN_FONT_WEIGHT = 2004,

	IMAGE_SPAN_SRC = 3000,

	IMAGE_SPAN_VERTICAL_ALIGNMENT = 3001,

	IMAGE_SPAN_ALT = 3002,

	IMAGE_SPAN_BASELINE_OFFSET = 3003,

	IMAGE_SPAN_COLOR_FILTER = 3004,

	IMAGE_SPAN_SUPPORT_SVG2 = 3005,

	IMAGE_SRC = 4000,

	IMAGE_OBJECT_FIT = 4001,

	IMAGE_INTERPOLATION = 4002,

	IMAGE_OBJECT_REPEAT = 4003,

	IMAGE_COLOR_FILTER = 4004,

	IMAGE_AUTO_RESIZE = 4005,

	IMAGE_ALT = 4006,

	IMAGE_DRAGGABLE = 4007,

	IMAGE_RENDER_MODE = 4008,

	IMAGE_FIT_ORIGINAL_SIZE = 4009,

	IMAGE_FILL_COLOR = 4010,

	IMAGE_RESIZABLE = 4011,

	IMAGE_SYNC_LOAD = 4012,

	IMAGE_SOURCE_SIZE = 4013,

	IMAGE_IMAGE_MATRIX = 4014,

	IMAGE_MATCH_TEXT_DIRECTION = 4015,

	IMAGE_COPY_OPTION = 4016,

	IMAGE_ENABLE_ANALYZER = 4017,

	IMAGE_DYNAMIC_RANGE_MODE = 4018,

	IMAGE_HDR_BRIGHTNESS = 4019,

	IMAGE_ORIENTATION = 4020,

	IMAGE_SUPPORT_SVG2 = 4021,

	IMAGE_CONTENT_TRANSITION = 4022,

	IMAGE_ALT_PLACEHOLDER = 4023,

	IMAGE_ALT_ERROR = 4024,

	IMAGE_ANTIALIASED = 4025,

	TOGGLE_SELECTED_COLOR = 5000,

	TOGGLE_SWITCH_POINT_COLOR = 5001,

	TOGGLE_VALUE = 5002,

	TOGGLE_UNSELECTED_COLOR = 5003,

	LOADING_PROGRESS_COLOR = 6000,

	LOADING_PROGRESS_ENABLE_LOADING = 6001,

	TEXT_INPUT_PLACEHOLDER = 7000,

	TEXT_INPUT_TEXT = 7001,

	TEXT_INPUT_CARET_COLOR = 7002,

	TEXT_INPUT_CARET_STYLE = 7003,

	TEXT_INPUT_SHOW_UNDERLINE = 7004,

	TEXT_INPUT_MAX_LENGTH = 7005,

	TEXT_INPUT_ENTER_KEY_TYPE = 7006,

	TEXT_INPUT_PLACEHOLDER_COLOR = 7007,

	TEXT_INPUT_PLACEHOLDER_FONT = 7008,

	TEXT_INPUT_ENABLE_KEYBOARD_ON_FOCUS = 7009,

	TEXT_INPUT_TYPE = 7010,

	TEXT_INPUT_SELECTED_BACKGROUND_COLOR = 7011,

	TEXT_INPUT_SHOW_PASSWORD_ICON = 7012,

	TEXT_INPUT_EDITING = 7013,

	TEXT_INPUT_CANCEL_BUTTON = 7014,

	TEXT_INPUT_TEXT_SELECTION = 7015,

	TEXT_INPUT_UNDERLINE_COLOR = 7016,

	TEXT_INPUT_ENABLE_AUTO_FILL = 7017,

	TEXT_INPUT_CONTENT_TYPE = 7018,

	TEXT_INPUT_PASSWORD_RULES = 7019,

	TEXT_INPUT_SELECT_ALL = 7020,

	TEXT_INPUT_INPUT_FILTER = 7021,

	TEXT_INPUT_STYLE = 7022,

	TEXT_INPUT_CARET_OFFSET = 7023,

	TEXT_INPUT_CONTENT_RECT = 7024,

	TEXT_INPUT_CONTENT_LINE_COUNT = 7025,

	TEXT_INPUT_SELECTION_MENU_HIDDEN = 7026,

	TEXT_INPUT_BLUR_ON_SUBMIT = 7027,

	TEXT_INPUT_CUSTOM_KEYBOARD = 7028,

	TEXT_INPUT_WORD_BREAK = 7029,

	TEXT_INPUT_SHOW_KEYBOARD_ON_FOCUS = 7030,

	TEXT_INPUT_NUMBER_OF_LINES = 7031,

	TEXT_INPUT_LETTER_SPACING = 7032,

	TEXT_INPUT_ENABLE_PREVIEW_TEXT = 7033,

	TEXT_INPUT_HALF_LEADING = 7034,

	TEXT_INPUT_KEYBOARD_APPEARANCE = 7035,

	TEXT_INPUT_ENABLE_FILL_ANIMATION = 7036,

	TEXT_INPUT_LINE_HEIGHT = 7037,

	TEXT_INPUT_ENABLE_SELECTED_DATA_DETECTOR = 7038,

	TEXT_INPUT_SHOW_COUNTER = 7040,

	TEXT_INPUT_TEXT_CONTENT_CONTROLLER_BASE = 7041,

	TEXT_INPUT_ELLIPSIS_MODE = 7042,

	TEXT_INPUT_COMPRESS_LEADING_PUNCTUATION = 7044,

	TEXT_INPUT_INCLUDE_FONT_PADDING = 7045,

	TEXT_INPUT_FALLBACK_LINE_SPACING = 7046,

	TEXT_INPUT_DIRECTION = 7047,

	TEXT_INPUT_SELECTED_DRAG_PREVIEW_STYLE = 7048,

	TEXT_INPUT_TEXT_OVERFLOW = 7049,

	TEXT_AREA_PLACEHOLDER = 8000,

	TEXT_AREA_TEXT = 8001,

	TEXT_AREA_MAX_LENGTH = 8002,

	TEXT_AREA_PLACEHOLDER_COLOR = 8003,

	TEXT_AREA_PLACEHOLDER_FONT = 8004,

	TEXT_AREA_CARET_COLOR = 8005,

	TEXT_AREA_EDITING = 8006,

	TEXT_AREA_TYPE = 8007,

	TEXT_AREA_SHOW_COUNTER = 8008,

	TEXT_AREA_SELECTION_MENU_HIDDEN = 8009,

	TEXT_AREA_BLUR_ON_SUBMIT = 8010,

	TEXT_AREA_INPUT_FILTER = 8011,

	TEXT_AREA_SELECTED_BACKGROUND_COLOR = 8012,

	TEXT_AREA_ENTER_KEY_TYPE = 8013,

	TEXT_AREA_ENABLE_KEYBOARD_ON_FOCUS = 8014,

	TEXT_AREA_CARET_OFFSET = 8015,

	TEXT_AREA_CONTENT_RECT = 8016,

	TEXT_AREA_CONTENT_LINE_COUNT = 8017,

	TEXT_AREA_TEXT_SELECTION = 8018,

	TEXT_AREA_ENABLE_AUTO_FILL = 8019,

	TEXT_AREA_CONTENT_TYPE = 8020,

	TEXT_AREA_SHOW_KEYBOARD_ON_FOCUS = 8021,

	TEXT_AREA_NUMBER_OF_LINES = 8022,

	TEXT_AREA_LETTER_SPACING = 8023,

	TEXT_AREA_ENABLE_PREVIEW_TEXT = 8024,

	TEXT_AREA_HALF_LEADING = 8025,

	TEXT_AREA_KEYBOARD_APPEARANCE = 8026,

	TEXT_AREA_MAX_LINES = 8027,

	TEXT_AREA_LINE_SPACING = 8028,

	TEXT_AREA_MIN_LINES = 8029,

	TEXT_AREA_MAX_LINES_WITH_SCROLL = 8030,

	TEXT_AREA_LINE_HEIGHT = 8031,

	TEXT_AREA_BAR_STATE = 8032,

	TEXT_AREA_ENABLE_SELECTED_DATA_DETECTOR = 8033,

	TEXT_AREA_SCROLL_BAR_COLOR = 8035,

	TEXT_AREA_CUSTOM_KEYBOARD = 8036,

	TEXT_AREA_TEXT_CONTENT_CONTROLLER_BASE = 8037,

	TEXT_AREA_ELLIPSIS_MODE = 8038,

	TEXT_AREA_COMPRESS_LEADING_PUNCTUATION = 8040,

	TEXT_AREA_INCLUDE_FONT_PADDING = 8041,

	TEXT_AREA_FALLBACK_LINE_SPACING = 8042,

	TEXT_AREA_HORIZONTAL_SCROLLING = 8043,

	TEXT_AREA_DIRECTION = 8044,

	TEXT_AREA_SELECTED_DRAG_PREVIEW_STYLE = 8045,

	TEXT_AREA_TEXT_OVERFLOW = 8046,

	BUTTON_LABEL = 9000,

	BUTTON_TYPE = 9001,

	BUTTON_MIN_FONT_SCALE = 9002,

	BUTTON_MAX_FONT_SCALE = 9003,

	PROGRESS_VALUE = 10000,

	PROGRESS_TOTAL = 10001,

	PROGRESS_COLOR = 10002,

	PROGRESS_TYPE = 10003,

	PROGRESS_LINEAR_STYLE = 10004,

	CHECKBOX_SELECT = 11000,

	CHECKBOX_SELECT_COLOR = 11001,

	CHECKBOX_UNSELECT_COLOR = 11002,

	CHECKBOX_MARK = 11003,

	CHECKBOX_SHAPE = 11004,

	CHECKBOX_NAME = 11005,

	CHECKBOX_GROUP = 11006,

	XCOMPONENT_ID = 12000,

	XCOMPONENT_TYPE = 12001,

	XCOMPONENT_SURFACE_SIZE = 12002,

	XCOMPONENT_SURFACE_RECT = 12003,

	XCOMPONENT_ENABLE_ANALYZER = 12004,

	DATE_PICKER_LUNAR = 13000,

	DATE_PICKER_START = 13001,

	DATE_PICKER_END = 13002,

	DATE_PICKER_SELECTED = 13003,

	DATE_PICKER_DISAPPEAR_TEXT_STYLE = 13004,

	DATE_PICKER_TEXT_STYLE = 13005,

	DATE_PICKER_SELECTED_TEXT_STYLE = 13006,

	DATE_PICKER_MODE = 13007,

	DATE_PICKER_ENABLE_HAPTIC_FEEDBACK = 13008,

	DATE_PICKER_CAN_LOOP = 13009,

	TIME_PICKER_SELECTED = 14000,

	TIME_PICKER_USE_MILITARY_TIME = 14001,

	TIME_PICKER_DISAPPEAR_TEXT_STYLE = 14002,

	TIME_PICKER_TEXT_STYLE = 14003,

	TIME_PICKER_SELECTED_TEXT_STYLE = 14004,

	TIME_PICKER_START = 14005,

	TIME_PICKER_END = 14006,

	TIME_PICKER_ENABLE_CASCADE = 14007,

	TEXT_PICKER_OPTION_RANGE = 15000,

	TEXT_PICKER_OPTION_SELECTED = 15001,

	TEXT_PICKER_OPTION_VALUE = 15002,

	TEXT_PICKER_DISAPPEAR_TEXT_STYLE = 15003,

	TEXT_PICKER_TEXT_STYLE = 15004,

	TEXT_PICKER_SELECTED_TEXT_STYLE = 15005,

	TEXT_PICKER_SELECTED_INDEX = 15006,

	TEXT_PICKER_CAN_LOOP = 15007,

	TEXT_PICKER_DEFAULT_PICKER_ITEM_HEIGHT = 15008,

	TEXT_PICKER_ENABLE_HAPTIC_FEEDBACK = 15010,

	TEXT_PICKER_SELECTED_BACKGROUND_STYLE = 15011,

	CALENDAR_PICKER_HINT_RADIUS = 16000,

	CALENDAR_PICKER_SELECTED_DATE = 16001,

	CALENDAR_PICKER_EDGE_ALIGNMENT = 16002,

	CALENDAR_PICKER_TEXT_STYLE = 16003,

	CALENDAR_PICKER_START = 16004,

	CALENDAR_PICKER_END = 16005,

	SLIDER_BLOCK_COLOR = 17000,

	SLIDER_TRACK_COLOR = 17001,

	SLIDER_SELECTED_COLOR = 17002,

	SLIDER_SHOW_STEPS = 17003,

	SLIDER_BLOCK_STYLE = 17004,

	SLIDER_VALUE = 17005,

	SLIDER_MIN_VALUE = 17006,

	SLIDER_MAX_VALUE = 17007,

	SLIDER_STEP = 17008,

	SLIDER_DIRECTION = 17009,

	SLIDER_REVERSE = 17010,

	SLIDER_STYLE = 17011,

	SLIDER_TRACK_THICKNESS = 17012,

	SLIDER_ENABLE_HAPTIC_FEEDBACK = 17013,

	SLIDER_PREFIX = 17014,

	SLIDER_SUFFIX = 17015,

	SLIDER_BLOCK_LINEAR_GRADIENT_COLOR = 17016,

	SLIDER_TRACK_LINEAR_GRADIENT_COLOR = 17017,

	SLIDER_SELECTED_LINEAR_GRADIENT_COLOR = 17018,

	RADIO_CHECKED = 18000,

	RADIO_STYLE = 18001,

	RADIO_VALUE = 18002,

	RADIO_GROUP = 18003,

	IMAGE_ANIMATOR_IMAGES = 19000,

	IMAGE_ANIMATOR_STATE = 19001,

	IMAGE_ANIMATOR_DURATION = 19002,

	IMAGE_ANIMATOR_REVERSE = 19003,

	IMAGE_ANIMATOR_FIXED_SIZE = 19004,

	IMAGE_ANIMATOR_FILL_MODE = 19005,

	IMAGE_ANIMATOR_ITERATION = 19006,

	CHECKBOX_GROUP_NAME = 21000,

	CHECKBOX_GROUP_SELECT_ALL = 21001,

	CHECKBOX_GROUP_SELECTED_COLOR = 21002,

	CHECKBOX_GROUP_UNSELECTED_COLOR = 21003,

	CHECKBOX_GROUP_MARK = 21004,

	CHECKBOX_GROUP_SHAPE = 21005,

	TEXT_EDITOR_ENTER_KEY_TYPE = 22000,

	TEXT_EDITOR_CARET_COLOR = 22001,

	TEXT_EDITOR_SCROLL_BAR_COLOR = 22002,

	TEXT_EDITOR_BAR_STATE = 22003,

	TEXT_EDITOR_ENABLE_DATA_DETECTOR = 22004,

	TEXT_EDITOR_DATA_DETECTOR_CONFIG = 22005,

	TEXT_EDITOR_EDIT_MENU_OPTIONS = 22006,

	TEXT_EDITOR_PLACEHOLDER = 22007,

	TEXT_EDITOR_STYLED_STRING_CONTROLLER = 22008,

	TEXT_EDITOR_ENABLE_PREVIEW_TEXT = 22009,

	TEXT_EDITOR_LAYOUT_MANAGER = 22010,

	TEXT_EDITOR_ENABLE_SELECTED_DATA_DETECTOR = 22011,

	TEXT_EDITOR_SELECTED_BACKGROUND_COLOR = 22012,

	TEXT_EDITOR_ENABLE_KEYBOARD_ON_FOCUS = 22013,

	TEXT_EDITOR_MAX_LENGTH = 22014,

	TEXT_EDITOR_MAX_LINES = 22015,

	TEXT_EDITOR_ENABLE_HAPTIC_FEEDBACK = 22016,

	TEXT_EDITOR_COPY_OPTIONS = 22017,

	TEXT_EDITOR_KEYBOARD_APPEARANCE = 22018,

	TEXT_EDITOR_STOP_BACK_PRESS = 22019,

	TEXT_EDITOR_ENABLE_AUTO_SPACING = 22020,

	TEXT_EDITOR_CUSTOM_KEYBOARD = 22021,

	TEXT_EDITOR_BIND_SELECTION_MENU = 22022,

	TEXT_EDITOR_INCLUDE_FONT_PADDING = 22023,

	TEXT_EDITOR_FALLBACK_LINE_SPACING = 22024,

	TEXT_EDITOR_COMPRESS_LEADING_PUNCTUATION = 22025,

	TEXT_EDITOR_SELECTED_DRAG_PREVIEW_STYLE = 22026,

	TEXT_EDITOR_SINGLE_LINE = 22027,

	STACK_ALIGN_CONTENT = 1000000,

	SCROLL_BAR_DISPLAY_MODE = 1002000,

	SCROLL_BAR_WIDTH = 1002001,

	SCROLL_BAR_COLOR = 1002002,

	SCROLL_SCROLL_DIRECTION = 1002003,

	SCROLL_EDGE_EFFECT = 1002004,

	SCROLL_ENABLE_SCROLL_INTERACTION = 1002005,

	SCROLL_FRICTION = 1002006,

	SCROLL_SNAP = 1002007,

	SCROLL_NESTED_SCROLL = 1002008,

	SCROLL_OFFSET = 1002009,

	SCROLL_EDGE = 1002010,

	SCROLL_ENABLE_PAGING = 1002011,

	SCROLL_PAGE = 1002012,

	SCROLL_BY = 1002013,

	SCROLL_FLING = 1002014,

	SCROLL_FADING_EDGE = 1002015,

	SCROLL_SIZE = 1002016,

	SCROLL_CONTENT_START_OFFSET = 1002017,

	SCROLL_CONTENT_END_OFFSET = 1002018,

	SCROLL_FLING_SPEED_LIMIT = 1002019,

	SCROLL_CLIP_CONTENT = 1002020,

	SCROLL_BACK_TO_TOP = 1002021,

	SCROLL_BAR_MARGIN = 1002022,

	SCROLL_MAX_ZOOM_SCALE = 1002023,

	SCROLL_MIN_ZOOM_SCALE = 1002024,

	SCROLL_ZOOM_SCALE = 1002025,

	SCROLL_ENABLE_BOUNCES_ZOOM = 1002026,

	LIST_DIRECTION = 1003000,

	LIST_STICKY = 1003001,

	LIST_SPACE = 1003002,

	LIST_NODE_ADAPTER = 1003003,

	LIST_CACHED_COUNT = 1003004,

	LIST_SCROLL_TO_INDEX = 1003005,

	LIST_ALIGN_LIST_ITEM = 1003006,

	LIST_CHILDREN_MAIN_SIZE = 1003007,

	LIST_INITIAL_INDEX = 1003008,

	LIST_DIVIDER = 1003009,

	LIST_SCROLL_TO_INDEX_IN_GROUP = 1003010,

	LIST_LANES = 1003011,

	LIST_SCROLL_SNAP_ALIGN = 1003012,

	LIST_MAINTAIN_VISIBLE_CONTENT_POSITION = 1003013,

	LIST_STACK_FROM_END = 1003014,

	LIST_FOCUS_WRAP_MODE = 1003015,

	LIST_SYNC_LOAD = 1003016,

	LIST_SCROLL_SNAP_ANIMATION_SPEED = 1003017,

	LIST_LANES_ITEMFILLPOLICY = 1003018,

	LIST_SUPPORT_EMPTY_BRANCH_IN_LAZY_LOADING = 1003019,

	SWIPER_LOOP = 1001000,

	SWIPER_AUTO_PLAY = 1001001,

	SWIPER_SHOW_INDICATOR = 1001002,

	SWIPER_INTERVAL = 1001003,

	SWIPER_VERTICAL = 1001004,

	SWIPER_DURATION = 1001005,

	SWIPER_CURVE = 1001006,

	SWIPER_ITEM_SPACE = 1001007,

	SWIPER_INDEX = 1001008,

	SWIPER_DISPLAY_COUNT = 1001009,

	SWIPER_DISABLE_SWIPE = 1001010,

	SWIPER_SHOW_DISPLAY_ARROW = 1001011,

	SWIPER_EDGE_EFFECT_MODE = 1001012,

	SWIPER_NODE_ADAPTER = 1001013,

	SWIPER_CACHED_COUNT = 1001014,

	SWIPER_PREV_MARGIN = 1001015,

	SWIPER_NEXT_MARGIN = 1001016,

	SWIPER_INDICATOR = 1001017,

	SWIPER_NESTED_SCROLL = 1001018,

	SWIPER_SWIPE_TO_INDEX = 1001019,

	SWIPER_INDICATOR_INTERACTIVE = 1001020,

	SWIPER_PAGE_FLIP_MODE = 1001021,

	SWIPER_AUTO_FILL = 1001022,

	SWIPER_MAINTAIN_VISIBLE_CONTENT_POSITION = 1001023,

	SWIPER_ITEMFILLPOLICY = 1001024,

	LIST_ITEM_SWIPE_ACTION = 1004000,

	LIST_ITEM_GROUP_SET_HEADER = 1005000,

	LIST_ITEM_GROUP_SET_FOOTER = 1005001,

	LIST_ITEM_GROUP_SET_DIVIDER = 1005002,

	LIST_ITEM_GROUP_CHILDREN_MAIN_SIZE = 1005003,

	LIST_ITEM_GROUP_NODE_ADAPTER = 1005004,

	COLUMN_ALIGN_ITEMS = 1006000,

	COLUMN_JUSTIFY_CONTENT = 1006001,

	LINEAR_LAYOUT_SPACE = 1006002,

	LINEAR_LAYOUT_REVERSE = 1006003,

	ROW_ALIGN_ITEMS = 1007000,

	ROW_JUSTIFY_CONTENT = 1007001,

	FLEX_OPTION = 1008000,

	FLEX_SPACE = 1008001,

	REFRESH_REFRESHING = 1009000,

	REFRESH_CONTENT = 1009001,

	REFRESH_PULL_DOWN_RATIO = 1009002,

	REFRESH_OFFSET = 1009003,

	REFRESH_PULL_TO_REFRESH = 1009004,

	REFRESH_MAX_PULL_DOWN_DISTANCE = 1009005,

	REFRESH_PULL_UP_TO_CANCEL_REFRESH = 1009006,

	WATER_FLOW_LAYOUT_DIRECTION = 1010000,

	WATER_FLOW_COLUMN_TEMPLATE = 1010001,

	WATER_FLOW_ROW_TEMPLATE = 1010002,

	WATER_FLOW_COLUMN_GAP = 1010003,

	WATER_FLOW_ROW_GAP = 1010004,

	WATER_FLOW_SECTION_OPTION = 1010005,

	WATER_FLOW_NODE_ADAPTER = 1010006,

	WATER_FLOW_CACHED_COUNT = 1010007,

	WATER_FLOW_FOOTER = 1010008,

	WATER_FLOW_SCROLL_TO_INDEX = 1010009,

	WATER_FLOW_ITEM_CONSTRAINT_SIZE = 1010010,

	WATER_FLOW_LAYOUT_MODE = 1010011,

	WATER_FLOW_SYNC_LOAD = 1010012,

	WATER_FLOW_COLUMN_TEMPLATE_ITEMFILLPOLICY = 1010013,

	RELATIVE_CONTAINER_GUIDE_LINE = 1012000,

	RELATIVE_CONTAINER_BARRIER = 1012001,

	GRID_COLUMN_TEMPLATE = 1013000,

	GRID_ROW_TEMPLATE = 1013001,

	GRID_COLUMN_GAP = 1013002,

	GRID_ROW_GAP = 1013003,

	GRID_NODE_ADAPTER = 1013004,

	GRID_CACHED_COUNT = 1013005,

	GRID_FOCUS_WRAP_MODE = 1013006,

	GRID_SYNC_LOAD = 1013007,

	GRID_ALIGN_ITEMS = 1013008,

	GRID_LAYOUT_OPTIONS = 1013009,

	GRID_COLUMN_TEMPLATE_ITEMFILLPOLICY = 1013010,

	GRID_EDIT_MODE = 1013011,

	GRID_DRAG_ANIMATION = 1013012,

	GRID_MULTI_SELECTABLE = 1013013,

	GRID_SCROLL_TO_INDEX = 1013014,

	GRID_SUPPORT_EMPTY_BRANCH_IN_LAZY_LOADING = 1013015,

	GRID_ITEM_STYLE = 1014000,

	GRID_ITEM_SELECTABLE = 1014001,

	GRID_ITEM_SELECTED = 1014002,

	TEXT_PICKER_COLUMN_WIDTHS = 15009,

	CALENDAR_PICKER_DISABLED_DATE_RANGE = 16006,

	CALENDAR_PICKER_MARK_TODAY = 16007,

	EMBEDDED_COMPONENT_WANT = 1016000,

	EMBEDDED_COMPONENT_OPTION = 1016001,

	PICKER_OPTION_SELECTED_INDEX = 1018000,

	PICKER_ENABLE_HAPTIC_FEEDBACK = 1018001,

	PICKER_CAN_LOOP = 1018002,

	PICKER_SELECTION_INDICATOR = 1018003
}

interface ArkUI_NodeBorderColorOption {
}
declare var ArkUI_NodeBorderColorOption: interop.StructType<ArkUI_NodeBorderColorOption>;

interface ArkUI_NodeBorderRadiusOption {
}
declare var ArkUI_NodeBorderRadiusOption: interop.StructType<ArkUI_NodeBorderRadiusOption>;

interface ArkUI_NodeBorderStyleOption {
}
declare var ArkUI_NodeBorderStyleOption: interop.StructType<ArkUI_NodeBorderStyleOption>;

interface ArkUI_NodeBorderWidthOption {
}
declare var ArkUI_NodeBorderWidthOption: interop.StructType<ArkUI_NodeBorderWidthOption>;

interface ArkUI_NodeComponentEvent {
	data: ArkUI_NumberValue[];
}
declare var ArkUI_NodeComponentEvent: interop.StructType<ArkUI_NodeComponentEvent>;

interface ArkUI_NodeContent {
}
declare var ArkUI_NodeContent: interop.StructType<ArkUI_NodeContent>;

interface ArkUI_NodeContentEvent {
}
declare var ArkUI_NodeContentEvent: interop.StructType<ArkUI_NodeContentEvent>;

declare const enum ArkUI_NodeContentEventType {

	ATTACH_TO_WINDOW = 0,

	DETACH_FROM_WINDOW = 1
}

interface ArkUI_NodeCustomEvent {
}
declare var ArkUI_NodeCustomEvent: interop.StructType<ArkUI_NodeCustomEvent>;

declare const enum ArkUI_NodeCustomEventType {

	MEASURE = 1,

	LAYOUT = 2,

	DRAW = 4,

	FOREGROUND_DRAW = 8,

	OVERLAY_DRAW = 16,

	DRAW_FRONT = 32,

	DRAW_BEHIND = 64
}

declare const enum ArkUI_NodeDirtyFlag {

	MEASURE = 1,

	LAYOUT = 2,

	RENDER = 3
}

interface ArkUI_NodeEvent {
}
declare var ArkUI_NodeEvent: interop.StructType<ArkUI_NodeEvent>;

declare const enum ArkUI_NodeEventType {

	TOUCH_EVENT = 0,

	EVENT_ON_APPEAR = 1,

	EVENT_ON_DISAPPEAR = 2,

	EVENT_ON_AREA_CHANGE = 3,

	ON_FOCUS = 4,

	ON_BLUR = 5,

	ON_CLICK = 6,

	ON_TOUCH_INTERCEPT = 7,

	EVENT_ON_VISIBLE_AREA_CHANGE = 8,

	ON_HOVER = 9,

	ON_MOUSE = 10,

	EVENT_ON_ATTACH = 11,

	EVENT_ON_DETACH = 12,

	ON_ACCESSIBILITY_ACTIONS = 13,

	ON_PRE_DRAG = 14,

	ON_DRAG_START = 15,

	ON_DRAG_ENTER = 16,

	ON_DRAG_MOVE = 17,

	ON_DRAG_LEAVE = 18,

	ON_DROP = 19,

	ON_DRAG_END = 20,

	ON_KEY_EVENT = 21,

	ON_KEY_PRE_IME = 22,

	ON_FOCUS_AXIS = 23,

	DISPATCH_KEY_EVENT = 24,

	ON_AXIS = 25,

	ON_CLICK_EVENT = 26,

	ON_HOVER_EVENT = 27,

	VISIBLE_AREA_APPROXIMATE_CHANGE_EVENT = 28,

	ON_HOVER_MOVE = 29,

	ON_SIZE_CHANGE = 30,

	ON_COASTING_AXIS_EVENT = 31,

	ON_CHILD_TOUCH_TEST = 32,

	ON_DIGITAL_CROWN = 33,

	ON_CUSTOM_OVERFLOW_SCROLL = 34,

	ON_STACK_OVERFLOW_SCROLL = 35,

	ON_NEED_SOFTKEYBOARD = 36,

	TEXT_ON_DETECT_RESULT_UPDATE = 1000,

	TEXT_SPAN_ON_LONG_PRESS = 1001,

	IMAGE_ON_COMPLETE = 4000,

	IMAGE_ON_ERROR = 4001,

	IMAGE_ON_SVG_PLAY_FINISH = 4002,

	IMAGE_ON_DOWNLOAD_PROGRESS = 4003,

	TOGGLE_ON_CHANGE = 5000,

	TEXT_INPUT_ON_CHANGE = 7000,

	TEXT_INPUT_ON_SUBMIT = 7001,

	TEXT_INPUT_ON_CUT = 7002,

	TEXT_INPUT_ON_PASTE = 7003,

	TEXT_INPUT_ON_TEXT_SELECTION_CHANGE = 7004,

	TEXT_INPUT_ON_EDIT_CHANGE = 7005,

	TEXT_INPUT_ON_CONTENT_SIZE_CHANGE = 7006,

	TEXT_INPUT_ON_INPUT_FILTER_ERROR = 7007,

	TEXT_INPUT_ON_CONTENT_SCROLL = 7008,

	TEXT_INPUT_ON_WILL_INSERT = 7009,

	TEXT_INPUT_ON_DID_INSERT = 7010,

	TEXT_INPUT_ON_WILL_DELETE = 7011,

	TEXT_INPUT_ON_DID_DELETE = 7012,

	TEXT_INPUT_ON_CHANGE_WITH_PREVIEW_TEXT = 7013,

	TEXT_INPUT_ON_WILL_CHANGE = 7014,

	TEXT_AREA_ON_CHANGE = 8000,

	TEXT_AREA_ON_PASTE = 8001,

	TEXT_AREA_ON_TEXT_SELECTION_CHANGE = 8002,

	TEXT_AREA_ON_INPUT_FILTER_ERROR = 8003,

	TEXT_AREA_ON_CONTENT_SCROLL = 8004,

	TEXT_AREA_ON_EDIT_CHANGE = 8005,

	TEXT_AREA_ON_SUBMIT = 8006,

	TEXT_AREA_ON_CONTENT_SIZE_CHANGE = 8007,

	TEXT_AREA_ON_WILL_INSERT = 8008,

	TEXT_AREA_ON_DID_INSERT = 8009,

	TEXT_AREA_ON_WILL_DELETE = 8010,

	TEXT_AREA_ON_DID_DELETE = 8011,

	TEXT_AREA_ON_CHANGE_WITH_PREVIEW_TEXT = 8012,

	TEXT_AREA_ON_WILL_CHANGE = 8013,

	CHECKBOX_EVENT_ON_CHANGE = 11000,

	DATE_PICKER_EVENT_ON_DATE_CHANGE = 13000,

	TIME_PICKER_EVENT_ON_CHANGE = 14000,

	TEXT_PICKER_EVENT_ON_CHANGE = 15000,

	TEXT_PICKER_EVENT_ON_SCROLL_STOP = 15001,

	CALENDAR_PICKER_EVENT_ON_CHANGE = 16000,

	SLIDER_EVENT_ON_CHANGE = 17000,

	RADIO_EVENT_ON_CHANGE = 18000,

	IMAGE_ANIMATOR_EVENT_ON_START = 19000,

	IMAGE_ANIMATOR_EVENT_ON_PAUSE = 19001,

	IMAGE_ANIMATOR_EVENT_ON_REPEAT = 19002,

	IMAGE_ANIMATOR_EVENT_ON_CANCEL = 19003,

	IMAGE_ANIMATOR_EVENT_ON_FINISH = 19004,

	CHECKBOX_GROUP_EVENT_ON_CHANGE = 21000,

	TEXT_EDITOR_ON_SELECTION_CHANGE = 22000,

	TEXT_EDITOR_ON_READY = 22001,

	TEXT_EDITOR_ON_PASTE = 22002,

	TEXT_EDITOR_ON_EDITING_CHANGE = 22003,

	TEXT_EDITOR_ON_SUBMIT = 22004,

	TEXT_EDITOR_ON_CUT = 22005,

	TEXT_EDITOR_ON_COPY = 22006,

	TEXT_EDITOR_ON_WILL_CHANGE = 22007,

	TEXT_EDITOR_ON_DID_CHANGE = 22008,

	SWIPER_EVENT_ON_CHANGE = 1001000,

	SWIPER_EVENT_ON_ANIMATION_START = 1001001,

	SWIPER_EVENT_ON_ANIMATION_END = 1001002,

	SWIPER_EVENT_ON_GESTURE_SWIPE = 1001003,

	SWIPER_EVENT_ON_CONTENT_DID_SCROLL = 1001004,

	SWIPER_EVENT_ON_SELECTED = 1001005,

	SWIPER_EVENT_ON_UNSELECTED = 1001006,

	SWIPER_EVENT_ON_CONTENT_WILL_SCROLL = 1001007,

	SWIPER_EVENT_ON_SCROLL_STATE_CHANGED = 1001008,

	SCROLL_EVENT_ON_SCROLL = 1002000,

	SCROLL_EVENT_ON_SCROLL_FRAME_BEGIN = 1002001,

	SCROLL_EVENT_ON_WILL_SCROLL = 1002002,

	SCROLL_EVENT_ON_DID_SCROLL = 1002003,

	SCROLL_EVENT_ON_SCROLL_START = 1002004,

	SCROLL_EVENT_ON_SCROLL_STOP = 1002005,

	SCROLL_EVENT_ON_SCROLL_EDGE = 1002006,

	SCROLL_EVENT_ON_REACH_START = 1002007,

	SCROLL_EVENT_ON_REACH_END = 1002008,

	SCROLL_EVENT_ON_WILL_STOP_DRAGGING = 1002009,

	SCROLL_EVENT_ON_DID_ZOOM = 1002010,

	SCROLL_EVENT_ON_ZOOM_START = 1002011,

	SCROLL_EVENT_ON_ZOOM_STOP = 1002012,

	SCROLL_EVENT_ON_WILL_START_DRAGGING = 1002013,

	SCROLL_EVENT_ON_DID_STOP_DRAGGING = 1002014,

	SCROLL_EVENT_ON_WILL_START_FLING = 1002015,

	SCROLL_EVENT_ON_DID_STOP_FLING = 1002016,

	LIST_ON_SCROLL_INDEX = 1003000,

	LIST_ON_WILL_SCROLL = 1003001,

	LIST_ON_DID_SCROLL = 1003002,

	LIST_ON_SCROLL_VISIBLE_CONTENT_CHANGE = 1003003,

	REFRESH_STATE_CHANGE = 1009000,

	REFRESH_ON_REFRESH = 1009001,

	REFRESH_ON_OFFSET_CHANGE = 1009002,

	ON_WILL_SCROLL = 1010000,

	WATER_FLOW_ON_DID_SCROLL = 1010001,

	WATER_FLOW_ON_SCROLL_INDEX = 1010002,

	GRID_ON_SCROLL_INDEX = 1013000,

	GRID_ON_WILL_SCROLL = 1013001,

	GRID_ON_DID_SCROLL = 1013002,

	GRID_ON_SCROLL_BAR_UPDATE = 1013003,

	GRID_ON_ITEM_DRAG_START = 1013004,

	GRID_ON_ITEM_DRAG_ENTER = 1013005,

	GRID_ON_ITEM_DRAG_MOVE = 1013006,

	GRID_ON_ITEM_DRAG_LEAVE = 1013007,

	GRID_ON_ITEM_DROP = 1013008,

	GRID_ITEM_ON_SELECT = 1014000,

	PICKER_EVENT_ON_CHANGE = 1018000,

	PICKER_EVENT_ON_SCROLL_STOP = 1018001
}

declare const enum ArkUI_NodeType {

	CUSTOM = 0,

	TEXT = 1,

	SPAN = 2,

	IMAGE_SPAN = 3,

	IMAGE = 4,

	TOGGLE = 5,

	LOADING_PROGRESS = 6,

	TEXT_INPUT = 7,

	TEXT_AREA = 8,

	BUTTON = 9,

	PROGRESS = 10,

	CHECKBOX = 11,

	XCOMPONENT = 12,

	DATE_PICKER = 13,

	TIME_PICKER = 14,

	TEXT_PICKER = 15,

	CALENDAR_PICKER = 16,

	SLIDER = 17,

	RADIO = 18,

	IMAGE_ANIMATOR = 19,

	XCOMPONENT_TEXTURE = 20,

	CHECKBOX_GROUP = 21,

	TEXT_EDITOR = 22,

	STACK = 1000,

	SWIPER = 1001,

	SCROLL = 1002,

	LIST = 1003,

	LIST_ITEM = 1004,

	LIST_ITEM_GROUP = 1005,

	COLUMN = 1006,

	ROW = 1007,

	FLEX = 1008,

	REFRESH = 1009,

	WATER_FLOW = 1010,

	FLOW_ITEM = 1011,

	RELATIVE_CONTAINER = 1012,

	GRID = 1013,

	GRID_ITEM = 1014,

	CUSTOM_SPAN = 1015,

	EMBEDDED_COMPONENT = 1016,

	UNDEFINED = 1017,

	PICKER = 1018
}

interface ArkUI_NumberValue {
	f32: number;
	i32: number;
	u32: number;
}


declare const enum ArkUI_ObjectFit {

	CONTAIN = 0,

	COVER = 1,

	AUTO = 2,

	FILL = 3,

	SCALE_DOWN = 4,

	NONE = 5,

	NONE_AND_ALIGN_TOP_START = 6,

	NONE_AND_ALIGN_TOP = 7,

	NONE_AND_ALIGN_TOP_END = 8,

	NONE_AND_ALIGN_START = 9,

	NONE_AND_ALIGN_CENTER = 10,

	NONE_AND_ALIGN_END = 11,

	NONE_AND_ALIGN_BOTTOM_START = 12,

	NONE_AND_ALIGN_BOTTOM = 13,

	NONE_AND_ALIGN_BOTTOM_END = 14,

	NONE_MATRIX = 15
}

declare const enum ArkUI_PageFlipMode {

	CONTINUOUS = 0,

	SINGLE = 1
}

interface ArkUI_ParallelInnerGestureEvent {
}
declare var ArkUI_ParallelInnerGestureEvent: interop.StructType<ArkUI_ParallelInnerGestureEvent>;

interface ArkUI_PickerIndicatorBackground {
	backgroundColor: number;
	topLeftRadius: number;
	topRightRadius: number;
	bottomLeftRadius: number;
	bottomRightRadius: number;
}
declare var ArkUI_PickerIndicatorBackground: interop.StructType<ArkUI_PickerIndicatorBackground>;

interface ArkUI_PickerIndicatorDivider {
	strokeWidth: number;
	dividerColor: number;
	startMargin: number;
	endMargin: number;
}
declare var ArkUI_PickerIndicatorDivider: interop.StructType<ArkUI_PickerIndicatorDivider>;

interface ArkUI_PickerIndicatorStyle {
}
declare var ArkUI_PickerIndicatorStyle: interop.StructType<ArkUI_PickerIndicatorStyle>;

declare const enum ArkUI_PickerIndicatorType {

	BACKGROUND = 0,

	DIVIDER = 1
}

declare const enum ArkUI_PixelRoundCalcPolicy {

	NOFORCEROUND = 0,

	FORCECEIL = 1,

	FORCEFLOOR = 2
}

interface ArkUI_PixelRoundPolicy {
}
declare var ArkUI_PixelRoundPolicy: interop.StructType<ArkUI_PixelRoundPolicy>;

interface ArkUI_PointF {
	x: number;
	y: number;
}
declare var ArkUI_PointF: interop.StructType<ArkUI_PointF>;

interface ArkUI_PositionEdges {
}
declare var ArkUI_PositionEdges: interop.StructType<ArkUI_PositionEdges>;

declare const enum ArkUI_PreDragStatus {

	UNKNOWN = -1,

	ACTION_DETECTING = 0,

	READY_TO_TRIGGER_DRAG = 1,

	PREVIEW_LIFT_STARTED = 2,

	PREVIEW_LIFT_FINISHED = 3,

	PREVIEW_LANDING_STARTED = 4,

	PREVIEW_LANDING_FINISHED = 5,

	CANCELED_BEFORE_DRAG = 6
}

interface ArkUI_ProgressLinearStyleOption {
}
declare var ArkUI_ProgressLinearStyleOption: interop.StructType<ArkUI_ProgressLinearStyleOption>;

declare const enum ArkUI_ProgressType {

	LINEAR = 0,

	RING = 1,

	ECLIPSE = 2,

	SCALE_RING = 3,

	CAPSULE = 4
}

interface ArkUI_Rect {
	x: number;
	y: number;
	width: number;
	height: number;
}
declare var ArkUI_Rect: interop.StructType<ArkUI_Rect>;

interface ArkUI_RectShapeOption {
}
declare var ArkUI_RectShapeOption: interop.StructType<ArkUI_RectShapeOption>;

declare const enum ArkUI_RelativeLayoutChainStyle {

	SPREAD = 0,

	SPREAD_INSIDE = 1,

	PACKED = 2
}

interface ArkUI_RenderContentModifier {
}
declare var ArkUI_RenderContentModifier: interop.StructType<ArkUI_RenderContentModifier>;

declare const enum ArkUI_RenderFit {

	CENTER = 0,

	TOP = 1,

	BOTTOM = 2,

	LEFT = 3,

	RIGHT = 4,

	TOP_LEFT = 5,

	TOP_RIGHT = 6,

	BOTTOM_LEFT = 7,

	BOTTOM_RIGHT = 8,

	RESIZE_FILL = 9,

	RESIZE_CONTAIN = 10,

	RESIZE_CONTAIN_TOP_LEFT = 11,

	RESIZE_CONTAIN_BOTTOM_RIGHT = 12,

	RESIZE_COVER = 13,

	RESIZE_COVER_TOP_LEFT = 14,

	RESIZE_COVER_BOTTOM_RIGHT = 15
}

interface ArkUI_RenderNode {
}
declare var ArkUI_RenderNode: interop.StructType<ArkUI_RenderNode>;

interface ArkUI_RenderNodeClipOption {
}
declare var ArkUI_RenderNodeClipOption: interop.StructType<ArkUI_RenderNodeClipOption>;

interface ArkUI_RenderNodeMaskOption {
}
declare var ArkUI_RenderNodeMaskOption: interop.StructType<ArkUI_RenderNodeMaskOption>;

declare const enum ArkUI_RenderStrategy {

	FAST = 0,

	OFFSCREEN = 1
}

declare const enum ArkUI_ResponseRegionSupportedTool {

	ALL = 0,

	FINGER = 1,

	PEN = 2,

	MOUSE = 3
}

interface ArkUI_RotationOptions {
	x: number;
	y: number;
	z: number;
	angle: number;
	centerX: number;
	centerY: number;
	centerZ: number;
	perspective: number;
}
declare var ArkUI_RotationOptions: interop.StructType<ArkUI_RotationOptions>;

interface ArkUI_RoundRectShapeOption {
}
declare var ArkUI_RoundRectShapeOption: interop.StructType<ArkUI_RoundRectShapeOption>;

declare const enum ArkUI_RouterPageState {

	ABOUT_TO_APPEAR = 0,

	ABOUT_TO_DISAPPEAR = 1,

	ON_SHOW = 2,

	ON_HIDE = 3,

	ON_BACK_PRESS = 4
}

declare const enum ArkUI_SafeAreaEdge {

	TOP = 1,

	BOTTOM = 2,

	START = 4,

	END = 8
}

declare const enum ArkUI_SafeAreaType {

	SYSTEM = 1,

	CUTOUT = 2,

	KEYBOARD = 4
}

interface ArkUI_ScaleOptions {
	x: number;
	y: number;
	z: number;
	centerX: number;
	centerY: number;
}
declare var ArkUI_ScaleOptions: interop.StructType<ArkUI_ScaleOptions>;

declare const enum ArkUI_ScrollAlignment {

	START = 0,

	CENTER = 1,

	END = 2,

	AUTO = 3
}

declare const enum ArkUI_ScrollBarDisplayMode {

	OFF = 0,

	AUTO = 1,

	ON = 2
}

declare const enum ArkUI_ScrollDirection {

	VERTICAL = 0,

	HORIZONTAL = 1,

	NONE = 3,

	FREE = 4
}

declare const enum ArkUI_ScrollEdge {

	TOP = 0,

	BOTTOM = 1,

	START = 2,

	END = 3
}

declare const enum ArkUI_ScrollNestedMode {

	SELF_ONLY = 0,

	SELF_FIRST = 1,

	PARENT_FIRST = 2,

	PARALLEL = 3
}

declare const enum ArkUI_ScrollSnapAlign {

	NONE = 0,

	START = 1,

	CENTER = 2,

	END = 3
}

declare const enum ArkUI_ScrollSnapAnimationSpeed {

	NORMAL = 0,

	SLOW = 1
}

declare const enum ArkUI_ScrollSource {

	DRAG = 0,

	FLING = 1,

	EDGE_EFFECT = 2,

	OTHER_USER_INPUT = 3,

	SCROLL_BAR = 4,

	SCROLL_BAR_FLING = 5,

	SCROLLER = 6,

	ANIMATION = 7
}

declare const enum ArkUI_ScrollState {

	IDLE = 0,

	SCROLL = 1,

	FLING = 2
}

interface ArkUI_SelectedDragPreviewStyle {
}
declare var ArkUI_SelectedDragPreviewStyle: interop.StructType<ArkUI_SelectedDragPreviewStyle>;

interface ArkUI_SelectionOptions {
}
declare var ArkUI_SelectionOptions: interop.StructType<ArkUI_SelectionOptions>;

declare const enum ArkUI_ShadowStyle {

	DEFAULT_XS = 0,

	DEFAULT_SM = 1,

	DEFAULT_MD = 2,

	DEFAULT_LG = 3,

	FLOATING_SM = 4,

	FLOATING_MD = 5
}

declare const enum ArkUI_ShadowType {

	COLOR = 0,

	BLUR = 1
}

declare const enum ArkUI_ShapeType {

	RECTANGLE = 0,

	CIRCLE = 1,

	ELLIPSE = 2,

	PATH = 3
}

interface ArkUI_ShowCounterConfig {
}
declare var ArkUI_ShowCounterConfig: interop.StructType<ArkUI_ShowCounterConfig>;

declare const enum ArkUI_SliderBlockStyle {

	DEFAULT = 0,

	IMAGE = 1,

	SHAPE = 2
}

declare const enum ArkUI_SliderDirection {

	VERTICAL = 0,

	HORIZONTAL = 1
}

declare const enum ArkUI_SliderStyle {

	OUT_SET = 0,

	IN_SET = 1,

	NONE = 2
}

interface ArkUI_SnapshotOptions {
}
declare var ArkUI_SnapshotOptions: interop.StructType<ArkUI_SnapshotOptions>;

declare const enum ArkUI_StickyStyle {

	NONE = 0,

	HEADER = 1,

	FOOTER = 2,

	BOTH = 3
}

interface ArkUI_StringAsyncEvent {
	pStr: string | null;
}
declare var ArkUI_StringAsyncEvent: interop.StructType<ArkUI_StringAsyncEvent>;

interface ArkUI_StyledString {
}
declare var ArkUI_StyledString: interop.StructType<ArkUI_StyledString>;

interface ArkUI_StyledString_Descriptor {
}
declare var ArkUI_StyledString_Descriptor: interop.StructType<ArkUI_StyledString_Descriptor>;

declare const enum ArkUI_SwiperAnimationMode {

	NO_ANIMATION = 0,

	DEFAULT_ANIMATION = 1,

	FAST_ANIMATION = 2
}

declare const enum ArkUI_SwiperArrow {

	HIDE = 0,

	SHOW = 1,

	SHOW_ON_HOVER = 2
}

interface ArkUI_SwiperArrowStyle {
}
declare var ArkUI_SwiperArrowStyle: interop.StructType<ArkUI_SwiperArrowStyle>;

interface ArkUI_SwiperDigitIndicator {
}
declare var ArkUI_SwiperDigitIndicator: interop.StructType<ArkUI_SwiperDigitIndicator>;

interface ArkUI_SwiperIndicator {
}
declare var ArkUI_SwiperIndicator: interop.StructType<ArkUI_SwiperIndicator>;

declare const enum ArkUI_SwiperIndicatorType {

	DOT = 0,

	DIGIT = 1
}

declare const enum ArkUI_SwiperNestedScrollMode {

	ONLY = 0,

	FIRST = 1
}

declare const enum ArkUI_SystemColorMode {

	LIGHT = 0,

	DARK = 1
}

interface ArkUI_SystemFontStyleEvent {
}
declare var ArkUI_SystemFontStyleEvent: interop.StructType<ArkUI_SystemFontStyleEvent>;

declare const enum ArkUI_TextAlignment {

	START = 0,

	CENTER = 1,

	END = 2,

	JUSTIFY = 3,

	LEFT_TO_RIGHT = 4,

	RIGHT_TO_LEFT = 5
}

declare const enum ArkUI_TextAreaType {

	NORMAL = 0,

	NUMBER = 2,

	PHONE_NUMBER = 3,

	EMAIL = 5,

	ONE_TIME_CODE = 14
}

interface ArkUI_TextCascadePickerRangeContentArray {
}
declare var ArkUI_TextCascadePickerRangeContentArray: interop.StructType<ArkUI_TextCascadePickerRangeContentArray>;

declare const enum ArkUI_TextCase {

	NORMAL = 0,

	LOWER = 1,

	UPPER = 2
}

interface ArkUI_TextChangeEvent {
	pStr: string | null;
	pExtendStr: string | null;
	number: number;
}
declare var ArkUI_TextChangeEvent: interop.StructType<ArkUI_TextChangeEvent>;

declare const enum ArkUI_TextContentAlign {

	TOP = 0,

	CENTER = 1,

	BOTTOM = 2
}

interface ArkUI_TextContentBaseController {
}
declare var ArkUI_TextContentBaseController: interop.StructType<ArkUI_TextContentBaseController>;

declare const enum ArkUI_TextCopyOptions {

	NONE = 0,

	IN_APP = 1,

	LOCAL_DEVICE = 2,

	CROSS_DEVICE = 3
}

declare const enum ArkUI_TextDataDetectorType {

	PHONE_NUMBER = 0,

	URL = 1,

	EMAIL = 2,

	ADDRESS = 3
}

declare const enum ArkUI_TextDecorationStyle {

	SOLID = 0,

	DOUBLE = 1,

	DOTTED = 2,

	DASHED = 3,

	WAVY = 4
}

declare const enum ArkUI_TextDecorationType {

	NONE = 0,

	UNDERLINE = 1,

	OVERLINE = 2,

	LINE_THROUGH = 3
}

declare const enum ArkUI_TextDirection {

	LTR = 0,

	RTL = 1,

	DEFAULT = 2,

	AUTO = 3
}

interface ArkUI_TextEditMenuOptions {
}
declare var ArkUI_TextEditMenuOptions: interop.StructType<ArkUI_TextEditMenuOptions>;

declare const enum ArkUI_TextHeightAdaptivePolicy {

	MAX_LINES_FIRST = 0,

	MIN_FONT_SIZE_FIRST = 1,

	LAYOUT_CONSTRAINT_FIRST = 2
}

declare const enum ArkUI_TextInputContentType {

	TYPE_USER_NAME = 0,

	TYPE_PASSWORD = 1,

	TYPE_NEW_PASSWORD = 2,

	TYPE_FULL_STREET_ADDRESS = 3,

	TYPE_HOUSE_NUMBER = 4,

	TYPE_DISTRICT_ADDRESS = 5,

	TYPE_CITY_ADDRESS = 6,

	TYPE_PROVINCE_ADDRESS = 7,

	TYPE_COUNTRY_ADDRESS = 8,

	TYPE_PERSON_FULL_NAME = 9,

	TYPE_PERSON_LAST_NAME = 10,

	TYPE_PERSON_FIRST_NAME = 11,

	TYPE_PHONE_NUMBER = 12,

	TYPE_PHONE_COUNTRY_CODE = 13,

	TYPE_FULL_PHONE_NUMBER = 14,

	EMAIL_ADDRESS = 15,

	TYPE_BANK_CARD_NUMBER = 16,

	TYPE_ID_CARD_NUMBER = 17,

	TYPE_NICKNAME = 18,

	TYPE_DETAIL_INFO_WITHOUT_STREET = 19,

	TYPE_FORMAT_ADDRESS = 20,

	TYPE_PASSPORT_NUMBER = 21,

	TYPE_VALIDITY = 22,

	TYPE_ISSUE_AT = 23,

	TYPE_ORGANIZATION = 24,

	TYPE_TAX_ID = 25,

	TYPE_ADDRESS_CITY_AND_STATE = 26,

	TYPE_FLIGHT_NUMBER = 27,

	TYPE_LICENSE_NUMBER = 28,

	TYPE_LICENSE_FILE_NUMBER = 29,

	TYPE_LICENSE_PLATE = 30,

	TYPE_ENGINE_NUMBER = 31,

	TYPE_LICENSE_CHASSIS_NUMBER = 32
}

declare const enum ArkUI_TextInputStyle {

	DEFAULT = 0,

	INLINE = 1
}

declare const enum ArkUI_TextInputType {

	NORMAL = 0,

	NUMBER = 2,

	PHONE_NUMBER = 3,

	EMAIL = 5,

	PASSWORD = 7,

	NUMBER_PASSWORD = 8,

	SCREEN_LOCK_PASSWORD = 9,

	USER_NAME = 10,

	NEW_PASSWORD = 11,

	NUMBER_DECIMAL = 12,

	ONE_TIME_CODE = 14
}

interface ArkUI_TextLayoutManager {
}
declare var ArkUI_TextLayoutManager: interop.StructType<ArkUI_TextLayoutManager>;

interface ArkUI_TextMarqueeOptions {
}
declare var ArkUI_TextMarqueeOptions: interop.StructType<ArkUI_TextMarqueeOptions>;

interface ArkUI_TextMenuItem {
}
declare var ArkUI_TextMenuItem: interop.StructType<ArkUI_TextMenuItem>;

interface ArkUI_TextMenuItemArray {
}
declare var ArkUI_TextMenuItemArray: interop.StructType<ArkUI_TextMenuItemArray>;

declare const enum ArkUI_TextMenuItemId {

	CUT = 0,

	COPY = 1,

	PASTE = 2,

	SELECT_ALL = 3,

	COLLABORATION_SERVICE = 4,

	CAMERA_INPUT = 5,

	AI_WRITER = 6,

	TRANSLATE = 7,

	SEARCH = 8,

	SHARE = 9,

	URL = 10,

	EMAIL = 11,

	PHONE_NUMBER = 12,

	ADDRESS = 13,

	DATA_TIME = 14,

	ASK_AI = 15,

	AUTO_FILL = 16,

	PASSWORD_VAULT = 17,

	APP_RESERVED_BEGIN = 10000,

	APP_RESERVED_END = 20000
}

declare const enum ArkUI_TextOverflow {

	NONE = 0,

	CLIP = 1,

	ELLIPSIS = 2,

	MARQUEE = 3
}

interface ArkUI_TextPickerRangeContentArray {
}
declare var ArkUI_TextPickerRangeContentArray: interop.StructType<ArkUI_TextPickerRangeContentArray>;

declare const enum ArkUI_TextPickerRangeType {

	SINGLE = 0,

	MULTI = 1,

	RANGE_CONTENT = 2,

	CASCADE_RANGE_CONTENT = 3
}

declare const enum ArkUI_TextResponseType {

	RIGHT_CLICK = 0,

	LONG_PRESS = 1,

	SELECT = 2,

	DEFAULT = 3
}

interface ArkUI_TextSelectionMenuOptions {
}
declare var ArkUI_TextSelectionMenuOptions: interop.StructType<ArkUI_TextSelectionMenuOptions>;

declare const enum ArkUI_TextSpanType {

	TEXT = 0,

	IMAGE = 1,

	MIXED = 2,

	DEFAULT = 3
}

declare const enum ArkUI_TextVerticalAlignment {

	BASELINE = 0,

	BOTTOM = 1,

	CENTER = 2,

	TOP = 3
}

interface ArkUI_TouchRecognizer {
}
declare var ArkUI_TouchRecognizer: interop.StructType<ArkUI_TouchRecognizer>;

interface ArkUI_TouchTestInfo {
}
declare var ArkUI_TouchTestInfo: interop.StructType<ArkUI_TouchTestInfo>;

interface ArkUI_TouchTestInfoItem {
}
declare var ArkUI_TouchTestInfoItem: interop.StructType<ArkUI_TouchTestInfoItem>;

declare const enum ArkUI_TouchTestStrategy {

	DEFAULT = 0,

	FORWARD_COMPETITION = 1,

	FORWARD = 2
}

declare const enum ArkUI_TransitionEdge {

	TOP = 0,

	BOTTOM = 1,

	START = 2,

	END = 3
}

interface ArkUI_TransitionEffect {
}
declare var ArkUI_TransitionEffect: interop.StructType<ArkUI_TransitionEffect>;

interface ArkUI_TranslationOptions {
	x: number;
	y: number;
	z: number;
}
declare var ArkUI_TranslationOptions: interop.StructType<ArkUI_TranslationOptions>;

interface ArkUI_UIInputEvent {
}
declare var ArkUI_UIInputEvent: interop.StructType<ArkUI_UIInputEvent>;

declare const enum ArkUI_UIInputEvent_Type {

	UNKNOWN = 0,

	TOUCH = 1,

	AXIS = 2,

	MOUSE = 3,

	KEY = 4,

	DIGITAL_CROWN = 5
}

declare const enum ArkUI_UIState {

	NORMAL = 0,

	PRESSED = 1,

	FOCUSED = 2,

	DISABLED = 4,

	SELECTED = 8
}

interface ArkUI_Vector2AnimatableProperty {
}
declare var ArkUI_Vector2AnimatableProperty: interop.StructType<ArkUI_Vector2AnimatableProperty>;

interface ArkUI_Vector2Property {
}
declare var ArkUI_Vector2Property: interop.StructType<ArkUI_Vector2Property>;

declare const enum ArkUI_VerticalAlignment {

	TOP = 0,

	CENTER = 1,

	BOTTOM = 2
}

declare const enum ArkUI_Visibility {

	VISIBLE = 0,

	HIDDEN = 1,

	NONE = 2
}

interface ArkUI_VisibleAreaEventOptions {
}
declare var ArkUI_VisibleAreaEventOptions: interop.StructType<ArkUI_VisibleAreaEventOptions>;

declare const enum ArkUI_WaterFlowLayoutMode {

	ALWAYS_TOP_DOWN = 0,

	SLIDING_WINDOW = 1
}

interface ArkUI_WaterFlowSectionOption {
}
declare var ArkUI_WaterFlowSectionOption: interop.StructType<ArkUI_WaterFlowSectionOption>;

declare const enum ArkUI_WordBreak {

	NORMAL = 0,

	BREAK_ALL = 1,

	BREAK_WORD = 2,

	HYPHENATION = 3
}

declare const enum ArkUI_XComponentType {

	SURFACE = 0,

	TEXTURE = 2
}

declare const enum DrawableDescriptor_AnimationStatus {

	INITIAL = 0,

	RUNNING = 1,

	PAUSED = 2,

	STOPPED = 3
}

declare const enum DrawableDescriptor_AnimationStopMode {

	FIRST_FRAME = 0,

	LAST_FRAME = 1
}

declare const enum HitTestMode {

	DEFAULT = 0,

	BLOCK = 1,

	TRANSPARENT = 2,

	NONE = 3,

	BLOCK_HIERARCHY = 4,

	BLOCK_DESCENDANTS = 5
}

declare const MAX_COMPONENT_EVENT_ARG_NUM: number;

declare const MAX_NODE_SCOPE_NUM: number;

declare function OH_ArkUI_AccessibilityElementInfoSetAccessibilityDescription(elementInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityElementInfo | null, accessibilityDescription: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_AccessibilityElementInfoSetAccessibilityFocused(elementInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityElementInfo | null, accessibilityFocused: boolean): number;

declare function OH_ArkUI_AccessibilityElementInfoSetAccessibilityGroup(elementInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityElementInfo | null, accessibilityGroup: boolean): number;

declare function OH_ArkUI_AccessibilityElementInfoSetAccessibilityLevel(elementInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityElementInfo | null, accessibilityLevel: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_AccessibilityElementInfoSetAccessibilityOffset(elementInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityElementInfo | null, offset: number): number;

declare function OH_ArkUI_AccessibilityElementInfoSetAccessibilityOpacity(elementInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityElementInfo | null, opacity: number): number;

declare function OH_ArkUI_AccessibilityElementInfoSetAccessibilityText(elementInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityElementInfo | null, accessibilityText: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_AccessibilityElementInfoSetBackgroundColor(elementInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityElementInfo | null, backgroundColor: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_AccessibilityElementInfoSetBackgroundImage(elementInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityElementInfo | null, backgroundImage: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_AccessibilityElementInfoSetBlur(elementInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityElementInfo | null, blur: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_AccessibilityElementInfoSetCheckable(elementInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityElementInfo | null, checkable: boolean): number;

declare function OH_ArkUI_AccessibilityElementInfoSetChecked(elementInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityElementInfo | null, checked: boolean): number;

declare function OH_ArkUI_AccessibilityElementInfoSetChildNodeIds(elementInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityElementInfo | null, childCount: number, childNodeIds: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_AccessibilityElementInfoSetClickable(elementInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityElementInfo | null, clickable: boolean): number;

declare function OH_ArkUI_AccessibilityElementInfoSetComponentIdentifier(elementInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityElementInfo | null, identifier: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_AccessibilityElementInfoSetComponentType(elementInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityElementInfo | null, componentType: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_AccessibilityElementInfoSetContents(elementInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityElementInfo | null, contents: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_AccessibilityElementInfoSetCurrentItemIndex(elementInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityElementInfo | null, currentItemIndex: number): number;

declare function OH_ArkUI_AccessibilityElementInfoSetEditable(elementInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityElementInfo | null, editable: boolean): number;

declare function OH_ArkUI_AccessibilityElementInfoSetElementId(elementInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityElementInfo | null, elementId: number): number;

declare function OH_ArkUI_AccessibilityElementInfoSetEnabled(elementInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityElementInfo | null, isEnabled: boolean): number;

declare function OH_ArkUI_AccessibilityElementInfoSetEndItemIndex(elementInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityElementInfo | null, endItemIndex: number): number;

declare function OH_ArkUI_AccessibilityElementInfoSetFocusable(elementInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityElementInfo | null, focusable: boolean): number;

declare function OH_ArkUI_AccessibilityElementInfoSetFocused(elementInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityElementInfo | null, isFocused: boolean): number;

declare function OH_ArkUI_AccessibilityElementInfoSetGridInfo(elementInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityElementInfo | null, gridInfo: interop.Pointer | interop.Reference<ArkUI_AccessibleGridInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibleGridInfo | null): number;

declare function OH_ArkUI_AccessibilityElementInfoSetGridItemInfo(elementInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityElementInfo | null, gridItem: interop.Pointer | interop.Reference<ArkUI_AccessibleGridItemInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibleGridItemInfo | null): number;

declare function OH_ArkUI_AccessibilityElementInfoSetHintText(elementInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityElementInfo | null, hintText: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_AccessibilityElementInfoSetHitTestBehavior(elementInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityElementInfo | null, hitTestBehavior: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_AccessibilityElementInfoSetIsHint(elementInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityElementInfo | null, isHint: boolean): number;

declare function OH_ArkUI_AccessibilityElementInfoSetIsPassword(elementInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityElementInfo | null, isPassword: boolean): number;

declare function OH_ArkUI_AccessibilityElementInfoSetItemCount(elementInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityElementInfo | null, itemCount: number): number;

declare function OH_ArkUI_AccessibilityElementInfoSetLongClickable(elementInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityElementInfo | null, longClickable: boolean): number;

declare function OH_ArkUI_AccessibilityElementInfoSetOperationActions(elementInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityElementInfo | null, operationCount: number, operationActions: interop.Pointer | interop.Reference<ArkUI_AccessibleAction> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibleAction | null): number;

declare function OH_ArkUI_AccessibilityElementInfoSetParentId(elementInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityElementInfo | null, parentId: number): number;

declare function OH_ArkUI_AccessibilityElementInfoSetRangeInfo(elementInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityElementInfo | null, rangeInfo: interop.Pointer | interop.Reference<ArkUI_AccessibleRangeInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibleRangeInfo | null): number;

declare function OH_ArkUI_AccessibilityElementInfoSetScreenRect(elementInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityElementInfo | null, screenRect: interop.Pointer | interop.Reference<ArkUI_AccessibleRect> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibleRect | null): number;

declare function OH_ArkUI_AccessibilityElementInfoSetScrollable(elementInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityElementInfo | null, scrollable: boolean): number;

declare function OH_ArkUI_AccessibilityElementInfoSetSelected(elementInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityElementInfo | null, selected: boolean): number;

declare function OH_ArkUI_AccessibilityElementInfoSetSelectedTextEnd(elementInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityElementInfo | null, selectedTextEnd: number): number;

declare function OH_ArkUI_AccessibilityElementInfoSetSelectedTextStart(elementInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityElementInfo | null, selectedTextStart: number): number;

declare function OH_ArkUI_AccessibilityElementInfoSetStartItemIndex(elementInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityElementInfo | null, startItemIndex: number): number;

declare function OH_ArkUI_AccessibilityElementInfoSetVisible(elementInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityElementInfo | null, isVisible: boolean): number;

declare function OH_ArkUI_AccessibilityElementInfoSetZIndex(elementInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityElementInfo | null, zIndex: number): number;

declare function OH_ArkUI_AccessibilityEventSetElementInfo(eventInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityEventInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityEventInfo | null, elementInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityElementInfo | null): number;

declare function OH_ArkUI_AccessibilityEventSetEventType(eventInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityEventInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityEventInfo | null, eventType: ArkUI_AccessibilityEventType): number;

declare function OH_ArkUI_AccessibilityEventSetRequestFocusId(eventInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityEventInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityEventInfo | null, requestFocusId: number): number;

declare function OH_ArkUI_AccessibilityEventSetTextAnnouncedForAccessibility(eventInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityEventInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityEventInfo | null, textAnnouncedForAccessibility: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_AccessibilityProviderRegisterCallback(provider: interop.Pointer | interop.Reference<ArkUI_AccessibilityProvider> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityProvider | null, callbacks: interop.Pointer | interop.Reference<ArkUI_AccessibilityProviderCallbacks> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityProviderCallbacks | null): number;

declare function OH_ArkUI_AccessibilityProviderRegisterCallbackWithInstance(instanceId: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, provider: interop.Pointer | interop.Reference<ArkUI_AccessibilityProvider> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityProvider | null, callbacks: interop.Pointer | interop.Reference<ArkUI_AccessibilityProviderCallbacksWithInstance> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityProviderCallbacksWithInstance | null): number;

declare function OH_ArkUI_AccessibilityState_Create(): interop.Pointer | interop.Reference<ArkUI_AccessibilityState> | null;

declare function OH_ArkUI_AccessibilityState_Dispose(state: interop.Pointer | interop.Reference<ArkUI_AccessibilityState> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityState | null): void;

declare function OH_ArkUI_AccessibilityState_GetCheckedState(state: interop.Pointer | interop.Reference<ArkUI_AccessibilityState> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityState | null): number;

declare function OH_ArkUI_AccessibilityState_IsDisabled(state: interop.Pointer | interop.Reference<ArkUI_AccessibilityState> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityState | null): number;

declare function OH_ArkUI_AccessibilityState_IsSelected(state: interop.Pointer | interop.Reference<ArkUI_AccessibilityState> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityState | null): number;

declare function OH_ArkUI_AccessibilityState_SetCheckedState(state: interop.Pointer | interop.Reference<ArkUI_AccessibilityState> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityState | null, checkedState: number): void;

declare function OH_ArkUI_AccessibilityState_SetDisabled(state: interop.Pointer | interop.Reference<ArkUI_AccessibilityState> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityState | null, isDisabled: number): void;

declare function OH_ArkUI_AccessibilityState_SetSelected(state: interop.Pointer | interop.Reference<ArkUI_AccessibilityState> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityState | null, isSelected: number): void;

declare function OH_ArkUI_AccessibilityValue_Create(): interop.Pointer | interop.Reference<ArkUI_AccessibilityValue> | null;

declare function OH_ArkUI_AccessibilityValue_Dispose(value: interop.Pointer | interop.Reference<ArkUI_AccessibilityValue> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityValue | null): void;

declare function OH_ArkUI_AccessibilityValue_GetCurrent(value: interop.Pointer | interop.Reference<ArkUI_AccessibilityValue> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityValue | null): number;

declare function OH_ArkUI_AccessibilityValue_GetMax(value: interop.Pointer | interop.Reference<ArkUI_AccessibilityValue> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityValue | null): number;

declare function OH_ArkUI_AccessibilityValue_GetMin(value: interop.Pointer | interop.Reference<ArkUI_AccessibilityValue> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityValue | null): number;

declare function OH_ArkUI_AccessibilityValue_GetRangeCurrent(value: interop.Pointer | interop.Reference<ArkUI_AccessibilityValue> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityValue | null): number;

declare function OH_ArkUI_AccessibilityValue_GetRangeMax(value: interop.Pointer | interop.Reference<ArkUI_AccessibilityValue> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityValue | null): number;

declare function OH_ArkUI_AccessibilityValue_GetRangeMin(value: interop.Pointer | interop.Reference<ArkUI_AccessibilityValue> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityValue | null): number;

declare function OH_ArkUI_AccessibilityValue_GetText(value: interop.Pointer | interop.Reference<ArkUI_AccessibilityValue> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityValue | null): string | null;

declare function OH_ArkUI_AccessibilityValue_SetCurrent(value: interop.Pointer | interop.Reference<ArkUI_AccessibilityValue> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityValue | null, current: number): void;

declare function OH_ArkUI_AccessibilityValue_SetMax(value: interop.Pointer | interop.Reference<ArkUI_AccessibilityValue> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityValue | null, max: number): void;

declare function OH_ArkUI_AccessibilityValue_SetMin(value: interop.Pointer | interop.Reference<ArkUI_AccessibilityValue> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityValue | null, min: number): void;

declare function OH_ArkUI_AccessibilityValue_SetRangeCurrent(value: interop.Pointer | interop.Reference<ArkUI_AccessibilityValue> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityValue | null, rangeCurrent: number): void;

declare function OH_ArkUI_AccessibilityValue_SetRangeMax(value: interop.Pointer | interop.Reference<ArkUI_AccessibilityValue> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityValue | null, rangeMax: number): void;

declare function OH_ArkUI_AccessibilityValue_SetRangeMin(value: interop.Pointer | interop.Reference<ArkUI_AccessibilityValue> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityValue | null, rangeMin: number): void;

declare function OH_ArkUI_AccessibilityValue_SetText(value: interop.Pointer | interop.Reference<ArkUI_AccessibilityValue> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityValue | null, text: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function OH_ArkUI_ActiveChildrenInfo_Destroy(handle: interop.Pointer | interop.Reference<ArkUI_ActiveChildrenInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_ActiveChildrenInfo | null): void;

declare function OH_ArkUI_ActiveChildrenInfo_GetCount(handle: interop.Pointer | interop.Reference<ArkUI_ActiveChildrenInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_ActiveChildrenInfo | null): number;

declare function OH_ArkUI_ActiveChildrenInfo_GetNodeByIndex(handle: interop.Pointer | interop.Reference<ArkUI_ActiveChildrenInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_ActiveChildrenInfo | null, index: number): interop.Pointer | interop.Reference<ArkUI_Node> | null;

declare function OH_ArkUI_AddAndGetAccessibilityElementInfo(list: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfoList> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityElementInfoList | null): interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | null;

declare function OH_ArkUI_AddSupportedUIStates(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, uiStates: number, statesChangeHandler: interop.FunctionReference<(p1: number, p2: interop.Pointer | interop.Reference<any> | null) => void>, excludeInner: boolean, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_AlignmentRuleOption_Create(): interop.Pointer | interop.Reference<ArkUI_AlignmentRuleOption> | null;

declare function OH_ArkUI_AlignmentRuleOption_Dispose(option: interop.Pointer | interop.Reference<ArkUI_AlignmentRuleOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AlignmentRuleOption | null): void;

declare function OH_ArkUI_AlignmentRuleOption_GetBiasHorizontal(option: interop.Pointer | interop.Reference<ArkUI_AlignmentRuleOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AlignmentRuleOption | null): number;

declare function OH_ArkUI_AlignmentRuleOption_GetBiasVertical(option: interop.Pointer | interop.Reference<ArkUI_AlignmentRuleOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AlignmentRuleOption | null): number;

declare function OH_ArkUI_AlignmentRuleOption_GetBottomAlignment(option: interop.Pointer | interop.Reference<ArkUI_AlignmentRuleOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AlignmentRuleOption | null): ArkUI_VerticalAlignment;

declare function OH_ArkUI_AlignmentRuleOption_GetBottomId(option: interop.Pointer | interop.Reference<ArkUI_AlignmentRuleOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AlignmentRuleOption | null): string | null;

declare function OH_ArkUI_AlignmentRuleOption_GetCenterAlignmentHorizontal(option: interop.Pointer | interop.Reference<ArkUI_AlignmentRuleOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AlignmentRuleOption | null): ArkUI_HorizontalAlignment;

declare function OH_ArkUI_AlignmentRuleOption_GetCenterAlignmentVertical(option: interop.Pointer | interop.Reference<ArkUI_AlignmentRuleOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AlignmentRuleOption | null): ArkUI_VerticalAlignment;

declare function OH_ArkUI_AlignmentRuleOption_GetCenterIdHorizontal(option: interop.Pointer | interop.Reference<ArkUI_AlignmentRuleOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AlignmentRuleOption | null): string | null;

declare function OH_ArkUI_AlignmentRuleOption_GetCenterIdVertical(option: interop.Pointer | interop.Reference<ArkUI_AlignmentRuleOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AlignmentRuleOption | null): string | null;

declare function OH_ArkUI_AlignmentRuleOption_GetEndAlignment(option: interop.Pointer | interop.Reference<ArkUI_AlignmentRuleOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AlignmentRuleOption | null): ArkUI_HorizontalAlignment;

declare function OH_ArkUI_AlignmentRuleOption_GetEndId(option: interop.Pointer | interop.Reference<ArkUI_AlignmentRuleOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AlignmentRuleOption | null): string | null;

declare function OH_ArkUI_AlignmentRuleOption_GetStartAlignment(option: interop.Pointer | interop.Reference<ArkUI_AlignmentRuleOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AlignmentRuleOption | null): ArkUI_HorizontalAlignment;

declare function OH_ArkUI_AlignmentRuleOption_GetStartId(option: interop.Pointer | interop.Reference<ArkUI_AlignmentRuleOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AlignmentRuleOption | null): string | null;

declare function OH_ArkUI_AlignmentRuleOption_GetTopAlignment(option: interop.Pointer | interop.Reference<ArkUI_AlignmentRuleOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AlignmentRuleOption | null): ArkUI_VerticalAlignment;

declare function OH_ArkUI_AlignmentRuleOption_GetTopId(option: interop.Pointer | interop.Reference<ArkUI_AlignmentRuleOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AlignmentRuleOption | null): string | null;

declare function OH_ArkUI_AlignmentRuleOption_SetBiasHorizontal(option: interop.Pointer | interop.Reference<ArkUI_AlignmentRuleOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AlignmentRuleOption | null, horizontal: number): void;

declare function OH_ArkUI_AlignmentRuleOption_SetBiasVertical(option: interop.Pointer | interop.Reference<ArkUI_AlignmentRuleOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AlignmentRuleOption | null, vertical: number): void;

declare function OH_ArkUI_AlignmentRuleOption_SetBottom(option: interop.Pointer | interop.Reference<ArkUI_AlignmentRuleOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AlignmentRuleOption | null, id: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, alignment: ArkUI_VerticalAlignment): void;

declare function OH_ArkUI_AlignmentRuleOption_SetCenterHorizontal(option: interop.Pointer | interop.Reference<ArkUI_AlignmentRuleOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AlignmentRuleOption | null, id: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, alignment: ArkUI_HorizontalAlignment): void;

declare function OH_ArkUI_AlignmentRuleOption_SetCenterVertical(option: interop.Pointer | interop.Reference<ArkUI_AlignmentRuleOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AlignmentRuleOption | null, id: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, alignment: ArkUI_VerticalAlignment): void;

declare function OH_ArkUI_AlignmentRuleOption_SetEnd(option: interop.Pointer | interop.Reference<ArkUI_AlignmentRuleOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AlignmentRuleOption | null, id: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, alignment: ArkUI_HorizontalAlignment): void;

declare function OH_ArkUI_AlignmentRuleOption_SetStart(option: interop.Pointer | interop.Reference<ArkUI_AlignmentRuleOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AlignmentRuleOption | null, id: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, alignment: ArkUI_HorizontalAlignment): void;

declare function OH_ArkUI_AlignmentRuleOption_SetTop(option: interop.Pointer | interop.Reference<ArkUI_AlignmentRuleOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AlignmentRuleOption | null, id: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, alignment: ArkUI_VerticalAlignment): void;

declare function OH_ArkUI_AllowNodeAllDropDataTypes(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null): number;

declare function OH_ArkUI_AnimateOption_Create(): interop.Pointer | interop.Reference<ArkUI_AnimateOption> | null;

declare function OH_ArkUI_AnimateOption_Dispose(option: interop.Pointer | interop.Reference<ArkUI_AnimateOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AnimateOption | null): void;

declare function OH_ArkUI_AnimateOption_GetCurve(option: interop.Pointer | interop.Reference<ArkUI_AnimateOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AnimateOption | null): ArkUI_AnimationCurve;

declare function OH_ArkUI_AnimateOption_GetDelay(option: interop.Pointer | interop.Reference<ArkUI_AnimateOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AnimateOption | null): number;

declare function OH_ArkUI_AnimateOption_GetDuration(option: interop.Pointer | interop.Reference<ArkUI_AnimateOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AnimateOption | null): number;

declare function OH_ArkUI_AnimateOption_GetExpectedFrameRateRange(option: interop.Pointer | interop.Reference<ArkUI_AnimateOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AnimateOption | null): interop.Pointer | interop.Reference<ArkUI_ExpectedFrameRateRange> | null;

declare function OH_ArkUI_AnimateOption_GetICurve(option: interop.Pointer | interop.Reference<ArkUI_AnimateOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AnimateOption | null): interop.Pointer | interop.Reference<ArkUI_Curve> | null;

declare function OH_ArkUI_AnimateOption_GetIterations(option: interop.Pointer | interop.Reference<ArkUI_AnimateOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AnimateOption | null): number;

declare function OH_ArkUI_AnimateOption_GetPlayMode(option: interop.Pointer | interop.Reference<ArkUI_AnimateOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AnimateOption | null): ArkUI_AnimationPlayMode;

declare function OH_ArkUI_AnimateOption_GetTempo(option: interop.Pointer | interop.Reference<ArkUI_AnimateOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AnimateOption | null): number;

declare function OH_ArkUI_AnimateOption_SetCurve(option: interop.Pointer | interop.Reference<ArkUI_AnimateOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AnimateOption | null, value: ArkUI_AnimationCurve): void;

declare function OH_ArkUI_AnimateOption_SetDelay(option: interop.Pointer | interop.Reference<ArkUI_AnimateOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AnimateOption | null, value: number): void;

declare function OH_ArkUI_AnimateOption_SetDuration(option: interop.Pointer | interop.Reference<ArkUI_AnimateOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AnimateOption | null, value: number): void;

declare function OH_ArkUI_AnimateOption_SetExpectedFrameRateRange(option: interop.Pointer | interop.Reference<ArkUI_AnimateOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AnimateOption | null, value: interop.Pointer | interop.Reference<ArkUI_ExpectedFrameRateRange> | ArrayBufferLike | ArrayBufferView | ArkUI_ExpectedFrameRateRange | null): void;

declare function OH_ArkUI_AnimateOption_SetICurve(option: interop.Pointer | interop.Reference<ArkUI_AnimateOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AnimateOption | null, value: interop.Pointer | interop.Reference<ArkUI_Curve> | ArrayBufferLike | ArrayBufferView | ArkUI_Curve | null): void;

declare function OH_ArkUI_AnimateOption_SetIterations(option: interop.Pointer | interop.Reference<ArkUI_AnimateOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AnimateOption | null, value: number): void;

declare function OH_ArkUI_AnimateOption_SetPlayMode(option: interop.Pointer | interop.Reference<ArkUI_AnimateOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AnimateOption | null, value: ArkUI_AnimationPlayMode): void;

declare function OH_ArkUI_AnimateOption_SetTempo(option: interop.Pointer | interop.Reference<ArkUI_AnimateOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AnimateOption | null, value: number): void;

declare function OH_ArkUI_AnimatorEvent_GetUserData(event: interop.Pointer | interop.Reference<ArkUI_AnimatorEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_AnimatorEvent | null): interop.Pointer | interop.Reference<any> | null;

declare function OH_ArkUI_AnimatorOnFrameEvent_GetUserData(event: interop.Pointer | interop.Reference<ArkUI_AnimatorOnFrameEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_AnimatorOnFrameEvent | null): interop.Pointer | interop.Reference<any> | null;

declare function OH_ArkUI_AnimatorOnFrameEvent_GetValue(event: interop.Pointer | interop.Reference<ArkUI_AnimatorOnFrameEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_AnimatorOnFrameEvent | null): number;

declare function OH_ArkUI_AnimatorOption_Create(keyframeSize: number): interop.Pointer | interop.Reference<ArkUI_AnimatorOption> | null;

declare function OH_ArkUI_AnimatorOption_Dispose(option: interop.Pointer | interop.Reference<ArkUI_AnimatorOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AnimatorOption | null): void;

declare function OH_ArkUI_AnimatorOption_GetBegin(option: interop.Pointer | interop.Reference<ArkUI_AnimatorOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AnimatorOption | null): number;

declare function OH_ArkUI_AnimatorOption_GetCurve(option: interop.Pointer | interop.Reference<ArkUI_AnimatorOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AnimatorOption | null): interop.Pointer | interop.Reference<ArkUI_Curve> | null;

declare function OH_ArkUI_AnimatorOption_GetDelay(option: interop.Pointer | interop.Reference<ArkUI_AnimatorOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AnimatorOption | null): number;

declare function OH_ArkUI_AnimatorOption_GetDirection(option: interop.Pointer | interop.Reference<ArkUI_AnimatorOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AnimatorOption | null): ArkUI_AnimationDirection;

declare function OH_ArkUI_AnimatorOption_GetDuration(option: interop.Pointer | interop.Reference<ArkUI_AnimatorOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AnimatorOption | null): number;

declare function OH_ArkUI_AnimatorOption_GetEnd(option: interop.Pointer | interop.Reference<ArkUI_AnimatorOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AnimatorOption | null): number;

declare function OH_ArkUI_AnimatorOption_GetExpectedFrameRateRange(option: interop.Pointer | interop.Reference<ArkUI_AnimatorOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AnimatorOption | null): interop.Pointer | interop.Reference<ArkUI_ExpectedFrameRateRange> | null;

declare function OH_ArkUI_AnimatorOption_GetFill(option: interop.Pointer | interop.Reference<ArkUI_AnimatorOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AnimatorOption | null): ArkUI_AnimationFillMode;

declare function OH_ArkUI_AnimatorOption_GetIterations(option: interop.Pointer | interop.Reference<ArkUI_AnimatorOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AnimatorOption | null): number;

declare function OH_ArkUI_AnimatorOption_GetKeyframeCurve(option: interop.Pointer | interop.Reference<ArkUI_AnimatorOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AnimatorOption | null, index: number): interop.Pointer | interop.Reference<ArkUI_Curve> | null;

declare function OH_ArkUI_AnimatorOption_GetKeyframeTime(option: interop.Pointer | interop.Reference<ArkUI_AnimatorOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AnimatorOption | null, index: number): number;

declare function OH_ArkUI_AnimatorOption_GetKeyframeValue(option: interop.Pointer | interop.Reference<ArkUI_AnimatorOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AnimatorOption | null, index: number): number;

declare function OH_ArkUI_AnimatorOption_RegisterOnCancelCallback(option: interop.Pointer | interop.Reference<ArkUI_AnimatorOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AnimatorOption | null, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_AnimatorEvent> | null) => void>): number;

declare function OH_ArkUI_AnimatorOption_RegisterOnFinishCallback(option: interop.Pointer | interop.Reference<ArkUI_AnimatorOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AnimatorOption | null, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_AnimatorEvent> | null) => void>): number;

declare function OH_ArkUI_AnimatorOption_RegisterOnFrameCallback(option: interop.Pointer | interop.Reference<ArkUI_AnimatorOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AnimatorOption | null, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_AnimatorOnFrameEvent> | null) => void>): number;

declare function OH_ArkUI_AnimatorOption_RegisterOnRepeatCallback(option: interop.Pointer | interop.Reference<ArkUI_AnimatorOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AnimatorOption | null, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_AnimatorEvent> | null) => void>): number;

declare function OH_ArkUI_AnimatorOption_SetBegin(option: interop.Pointer | interop.Reference<ArkUI_AnimatorOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AnimatorOption | null, value: number): number;

declare function OH_ArkUI_AnimatorOption_SetCurve(option: interop.Pointer | interop.Reference<ArkUI_AnimatorOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AnimatorOption | null, value: interop.Pointer | interop.Reference<ArkUI_Curve> | ArrayBufferLike | ArrayBufferView | ArkUI_Curve | null): number;

declare function OH_ArkUI_AnimatorOption_SetDelay(option: interop.Pointer | interop.Reference<ArkUI_AnimatorOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AnimatorOption | null, value: number): number;

declare function OH_ArkUI_AnimatorOption_SetDirection(option: interop.Pointer | interop.Reference<ArkUI_AnimatorOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AnimatorOption | null, value: ArkUI_AnimationDirection): number;

declare function OH_ArkUI_AnimatorOption_SetDuration(option: interop.Pointer | interop.Reference<ArkUI_AnimatorOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AnimatorOption | null, value: number): number;

declare function OH_ArkUI_AnimatorOption_SetEnd(option: interop.Pointer | interop.Reference<ArkUI_AnimatorOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AnimatorOption | null, value: number): number;

declare function OH_ArkUI_AnimatorOption_SetExpectedFrameRateRange(option: interop.Pointer | interop.Reference<ArkUI_AnimatorOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AnimatorOption | null, value: interop.Pointer | interop.Reference<ArkUI_ExpectedFrameRateRange> | ArrayBufferLike | ArrayBufferView | ArkUI_ExpectedFrameRateRange | null): number;

declare function OH_ArkUI_AnimatorOption_SetFill(option: interop.Pointer | interop.Reference<ArkUI_AnimatorOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AnimatorOption | null, value: ArkUI_AnimationFillMode): number;

declare function OH_ArkUI_AnimatorOption_SetIterations(option: interop.Pointer | interop.Reference<ArkUI_AnimatorOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AnimatorOption | null, value: number): number;

declare function OH_ArkUI_AnimatorOption_SetKeyframe(option: interop.Pointer | interop.Reference<ArkUI_AnimatorOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AnimatorOption | null, time: number, value: number, index: number): number;

declare function OH_ArkUI_AnimatorOption_SetKeyframeCurve(option: interop.Pointer | interop.Reference<ArkUI_AnimatorOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AnimatorOption | null, value: interop.Pointer | interop.Reference<ArkUI_Curve> | ArrayBufferLike | ArrayBufferView | ArkUI_Curve | null, index: number): number;

declare function OH_ArkUI_Animator_Cancel(animatorHandle: interop.Pointer | interop.Reference<ArkUI_Animator> | ArrayBufferLike | ArrayBufferView | ArkUI_Animator | null): number;

declare function OH_ArkUI_Animator_Finish(animatorHandle: interop.Pointer | interop.Reference<ArkUI_Animator> | ArrayBufferLike | ArrayBufferView | ArkUI_Animator | null): number;

declare function OH_ArkUI_Animator_Pause(animatorHandle: interop.Pointer | interop.Reference<ArkUI_Animator> | ArrayBufferLike | ArrayBufferView | ArkUI_Animator | null): number;

declare function OH_ArkUI_Animator_Play(animatorHandle: interop.Pointer | interop.Reference<ArkUI_Animator> | ArrayBufferLike | ArrayBufferView | ArkUI_Animator | null): number;

declare function OH_ArkUI_Animator_ResetAnimatorOption(animatorHandle: interop.Pointer | interop.Reference<ArkUI_Animator> | ArrayBufferLike | ArrayBufferView | ArkUI_Animator | null, option: interop.Pointer | interop.Reference<ArkUI_AnimatorOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AnimatorOption | null): number;

declare function OH_ArkUI_Animator_Reverse(animatorHandle: interop.Pointer | interop.Reference<ArkUI_Animator> | ArrayBufferLike | ArrayBufferView | ArkUI_Animator | null): number;

declare function OH_ArkUI_AxisEvent_GetAxisAction(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null): number;

declare function OH_ArkUI_AxisEvent_GetHorizontalAxisValue(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null): number;

declare function OH_ArkUI_AxisEvent_GetPinchAxisScaleValue(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null): number;

declare function OH_ArkUI_AxisEvent_GetScrollStep(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null): number;

declare function OH_ArkUI_AxisEvent_GetVerticalAxisValue(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null): number;

declare function OH_ArkUI_AxisEvent_HasAxis(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, axis: number): number;

declare function OH_ArkUI_AxisEvent_SetPropagation(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, propagation: boolean): number;

interface OH_ArkUI_BackgroundColorStyle {
}
declare var OH_ArkUI_BackgroundColorStyle: interop.StructType<OH_ArkUI_BackgroundColorStyle>;

declare function OH_ArkUI_BackgroundColorStyle_Create(): interop.Pointer | interop.Reference<OH_ArkUI_BackgroundColorStyle> | null;

declare function OH_ArkUI_BackgroundColorStyle_Destroy(style: interop.Pointer | interop.Reference<OH_ArkUI_BackgroundColorStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_BackgroundColorStyle | null): void;

declare function OH_ArkUI_BackgroundColorStyle_GetColor(style: interop.Pointer | interop.Reference<OH_ArkUI_BackgroundColorStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_BackgroundColorStyle | null, color: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_BackgroundColorStyle_GetRadius(style: interop.Pointer | interop.Reference<OH_ArkUI_BackgroundColorStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_BackgroundColorStyle | null, topLeft: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, topRight: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, bottomLeft: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, bottomRight: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_BackgroundColorStyle_SetColor(style: interop.Pointer | interop.Reference<OH_ArkUI_BackgroundColorStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_BackgroundColorStyle | null, color: number): ArkUI_ErrorCode;

declare function OH_ArkUI_BackgroundColorStyle_SetRadius(style: interop.Pointer | interop.Reference<OH_ArkUI_BackgroundColorStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_BackgroundColorStyle | null, topLeft: number, topRight: number, bottomLeft: number, bottomRight: number): ArkUI_ErrorCode;

declare function OH_ArkUI_BarrierOption_Create(size: number): interop.Pointer | interop.Reference<ArkUI_BarrierOption> | null;

declare function OH_ArkUI_BarrierOption_Dispose(barrierStyle: interop.Pointer | interop.Reference<ArkUI_BarrierOption> | ArrayBufferLike | ArrayBufferView | ArkUI_BarrierOption | null): void;

declare function OH_ArkUI_BarrierOption_GetDirection(barrierStyle: interop.Pointer | interop.Reference<ArkUI_BarrierOption> | ArrayBufferLike | ArrayBufferView | ArkUI_BarrierOption | null, index: number): ArkUI_BarrierDirection;

declare function OH_ArkUI_BarrierOption_GetId(barrierStyle: interop.Pointer | interop.Reference<ArkUI_BarrierOption> | ArrayBufferLike | ArrayBufferView | ArkUI_BarrierOption | null, index: number): string | null;

declare function OH_ArkUI_BarrierOption_GetReferencedId(barrierStyle: interop.Pointer | interop.Reference<ArkUI_BarrierOption> | ArrayBufferLike | ArrayBufferView | ArkUI_BarrierOption | null, index: number, referencedIndex: number): string | null;

declare function OH_ArkUI_BarrierOption_GetReferencedIdSize(barrierStyle: interop.Pointer | interop.Reference<ArkUI_BarrierOption> | ArrayBufferLike | ArrayBufferView | ArkUI_BarrierOption | null, index: number): number;

declare function OH_ArkUI_BarrierOption_SetDirection(barrierStyle: interop.Pointer | interop.Reference<ArkUI_BarrierOption> | ArrayBufferLike | ArrayBufferView | ArkUI_BarrierOption | null, value: ArkUI_BarrierDirection, index: number): void;

declare function OH_ArkUI_BarrierOption_SetId(barrierStyle: interop.Pointer | interop.Reference<ArkUI_BarrierOption> | ArrayBufferLike | ArrayBufferView | ArkUI_BarrierOption | null, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, index: number): void;

declare function OH_ArkUI_BarrierOption_SetReferencedId(barrierStyle: interop.Pointer | interop.Reference<ArkUI_BarrierOption> | ArrayBufferLike | ArrayBufferView | ArkUI_BarrierOption | null, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, index: number): void;

interface OH_ArkUI_BaselineOffsetStyle {
}
declare var OH_ArkUI_BaselineOffsetStyle: interop.StructType<OH_ArkUI_BaselineOffsetStyle>;

declare function OH_ArkUI_BaselineOffsetStyle_Create(): interop.Pointer | interop.Reference<OH_ArkUI_BaselineOffsetStyle> | null;

declare function OH_ArkUI_BaselineOffsetStyle_Destroy(baselineOffsetStyle: interop.Pointer | interop.Reference<OH_ArkUI_BaselineOffsetStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_BaselineOffsetStyle | null): void;

declare function OH_ArkUI_BaselineOffsetStyle_GetBaselineOffset(baselineOffsetStyle: interop.Pointer | interop.Reference<OH_ArkUI_BaselineOffsetStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_BaselineOffsetStyle | null, baselineOffset: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_BaselineOffsetStyle_SetBaselineOffset(baselineOffsetStyle: interop.Pointer | interop.Reference<OH_ArkUI_BaselineOffsetStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_BaselineOffsetStyle | null, baselineOffset: number): ArkUI_ErrorCode;

declare function OH_ArkUI_CancelDataLoading(uiContext: interop.Pointer | interop.Reference<ArkUI_Context> | ArrayBufferLike | ArrayBufferView | ArkUI_Context | null, key: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_ClonedEvent_SetActionType(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, type: number): ArkUI_ErrorCode;

declare function OH_ArkUI_ClonedEvent_SetChangedFingerId(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, fingerId: number): ArkUI_ErrorCode;

declare function OH_ArkUI_ClonedEvent_SetChangedGlobalDisplayPosition(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, x: number, y: number): ArkUI_ErrorCode;

declare function OH_ArkUI_ClonedEvent_SetChangedInteractionHand(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, hand: number): ArkUI_ErrorCode;

declare function OH_ArkUI_ClonedEvent_SetChangedScreenPosition(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, x: number, y: number): ArkUI_ErrorCode;

declare function OH_ArkUI_ClonedEvent_SetChangedTouchArea(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, width: number, height: number): ArkUI_ErrorCode;

declare function OH_ArkUI_ClonedEvent_SetChangedWindowPosition(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, x: number, y: number): ArkUI_ErrorCode;

declare function OH_ArkUI_ClonedEvent_SetDeviceId(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, deviceId: number): ArkUI_ErrorCode;

declare function OH_ArkUI_ClonedEvent_SetEventTime(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, timestamp: number): ArkUI_ErrorCode;

declare function OH_ArkUI_ClonedEvent_SetFingerIdByIndex(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, fingerId: number, pointerIndex: number): ArkUI_ErrorCode;

declare function OH_ArkUI_ClonedEvent_SetGlobalDisplayPositionByIndex(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, x: number, y: number, pointerIndex: number): ArkUI_ErrorCode;

declare function OH_ArkUI_ClonedEvent_SetHandleId(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, eventHandleId: number): ArkUI_ErrorCode;

declare function OH_ArkUI_ClonedEvent_SetHorizontalAxisScaleValue(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, horizontalAxisScaleValue: number): ArkUI_ErrorCode;

declare function OH_ArkUI_ClonedEvent_SetInteractionHandByIndex(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, hand: number, pointerIndex: number): ArkUI_ErrorCode;

declare function OH_ArkUI_ClonedEvent_SetMouseButton(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, button: number): ArkUI_ErrorCode;

declare function OH_ArkUI_ClonedEvent_SetPinchAxisScaleValue(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, pinchAxisScaleValue: number): ArkUI_ErrorCode;

declare function OH_ArkUI_ClonedEvent_SetPressedButtons(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, pressedButtons: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, length: number): ArkUI_ErrorCode;

declare function OH_ArkUI_ClonedEvent_SetPressedKeys(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, pressedKeyCodes: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, length: number): ArkUI_ErrorCode;

declare function OH_ArkUI_ClonedEvent_SetPressedTimeByIndex(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, pressedTime: number, pointerIndex: number): ArkUI_ErrorCode;

declare function OH_ArkUI_ClonedEvent_SetPressure(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, pressure: number): ArkUI_ErrorCode;

declare function OH_ArkUI_ClonedEvent_SetPressureByIndex(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, pressure: number, pointerIndex: number): ArkUI_ErrorCode;

declare function OH_ArkUI_ClonedEvent_SetRawDeltaX(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, rawDeltaX: number): ArkUI_ErrorCode;

declare function OH_ArkUI_ClonedEvent_SetRawDeltaY(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, rawDeltaY: number): ArkUI_ErrorCode;

declare function OH_ArkUI_ClonedEvent_SetRollAngle(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, rollAngle: number): ArkUI_ErrorCode;

declare function OH_ArkUI_ClonedEvent_SetScreenPositionByIndex(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, x: number, y: number, pointerIndex: number): ArkUI_ErrorCode;

declare function OH_ArkUI_ClonedEvent_SetScrollStep(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, scrollStep: number): ArkUI_ErrorCode;

declare function OH_ArkUI_ClonedEvent_SetSourceType(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, sourceType: number): ArkUI_ErrorCode;

declare function OH_ArkUI_ClonedEvent_SetTargetDisplayId(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, targetDisplayId: number): ArkUI_ErrorCode;

declare function OH_ArkUI_ClonedEvent_SetTiltAngle(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, tiltX: number, tiltY: number): ArkUI_ErrorCode;

declare function OH_ArkUI_ClonedEvent_SetToolType(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, toolType: number): ArkUI_ErrorCode;

declare function OH_ArkUI_ClonedEvent_SetTouchAreaByIndex(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, width: number, height: number, pointerIndex: number): ArkUI_ErrorCode;

declare function OH_ArkUI_ClonedEvent_SetVerticalAxisScaleValue(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, verticalAxisScaleValue: number): ArkUI_ErrorCode;

declare function OH_ArkUI_ClonedEvent_SetWindowPositionByIndex(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, x: number, y: number, pointerIndex: number): ArkUI_ErrorCode;

declare function OH_ArkUI_CoastingAxisEvent_GetDeltaX(event: interop.Pointer | interop.Reference<ArkUI_CoastingAxisEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_CoastingAxisEvent | null): number;

declare function OH_ArkUI_CoastingAxisEvent_GetDeltaY(event: interop.Pointer | interop.Reference<ArkUI_CoastingAxisEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_CoastingAxisEvent | null): number;

declare function OH_ArkUI_CoastingAxisEvent_GetEventTime(event: interop.Pointer | interop.Reference<ArkUI_CoastingAxisEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_CoastingAxisEvent | null): number;

declare function OH_ArkUI_CoastingAxisEvent_GetPhase(event: interop.Pointer | interop.Reference<ArkUI_CoastingAxisEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_CoastingAxisEvent | null): ArkUI_CoastingAxisEventPhase;

declare function OH_ArkUI_CoastingAxisEvent_SetPropagation(event: interop.Pointer | interop.Reference<ArkUI_CoastingAxisEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_CoastingAxisEvent | null, propagation: boolean): number;

declare function OH_ArkUI_ContentTransitionEffect_Create(type: number): interop.Pointer | interop.Reference<ArkUI_ContentTransitionEffect> | null;

declare function OH_ArkUI_ConvertToHtml(descriptor: interop.Pointer | interop.Reference<ArkUI_StyledString_Descriptor> | ArrayBufferLike | ArrayBufferView | ArkUI_StyledString_Descriptor | null): string | null;

declare function OH_ArkUI_CreateAccessibilityElementInfo(): interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | null;

declare function OH_ArkUI_CreateAccessibilityEventInfo(): interop.Pointer | interop.Reference<ArkUI_AccessibilityEventInfo> | null;

declare function OH_ArkUI_CreateAsymmetricTransitionEffect(appear: interop.Pointer | interop.Reference<ArkUI_TransitionEffect> | ArrayBufferLike | ArrayBufferView | ArkUI_TransitionEffect | null, disappear: interop.Pointer | interop.Reference<ArkUI_TransitionEffect> | ArrayBufferLike | ArrayBufferView | ArkUI_TransitionEffect | null): interop.Pointer | interop.Reference<ArkUI_TransitionEffect> | null;

declare function OH_ArkUI_CreateDragActionWithContext(uiContext: interop.Pointer | interop.Reference<ArkUI_Context> | ArrayBufferLike | ArrayBufferView | ArkUI_Context | null): interop.Pointer | interop.Reference<ArkUI_DragAction> | null;

declare function OH_ArkUI_CreateDragActionWithNode(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null): interop.Pointer | interop.Reference<ArkUI_DragAction> | null;

declare function OH_ArkUI_CreateDragPreviewOption(): interop.Pointer | interop.Reference<ArkUI_DragPreviewOption> | null;

declare function OH_ArkUI_CreateMovementTransitionEffect(edge: ArkUI_TransitionEdge): interop.Pointer | interop.Reference<ArkUI_TransitionEffect> | null;

declare function OH_ArkUI_CreateOpacityTransitionEffect(opacity: number): interop.Pointer | interop.Reference<ArkUI_TransitionEffect> | null;

declare function OH_ArkUI_CreateRotationTransitionEffect(rotate: interop.Pointer | interop.Reference<ArkUI_RotationOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_RotationOptions | null): interop.Pointer | interop.Reference<ArkUI_TransitionEffect> | null;

declare function OH_ArkUI_CreateScaleTransitionEffect(scale: interop.Pointer | interop.Reference<ArkUI_ScaleOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_ScaleOptions | null): interop.Pointer | interop.Reference<ArkUI_TransitionEffect> | null;

declare function OH_ArkUI_CreateSnapshotOptions(): interop.Pointer | interop.Reference<ArkUI_SnapshotOptions> | null;

declare function OH_ArkUI_CreateTranslationTransitionEffect(translate: interop.Pointer | interop.Reference<ArkUI_TranslationOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_TranslationOptions | null): interop.Pointer | interop.Reference<ArkUI_TransitionEffect> | null;

declare function OH_ArkUI_CrossLanguageOption_Create(): interop.Pointer | interop.Reference<ArkUI_CrossLanguageOption> | null;

declare function OH_ArkUI_CrossLanguageOption_Destroy(option: interop.Pointer | interop.Reference<ArkUI_CrossLanguageOption> | ArrayBufferLike | ArrayBufferView | ArkUI_CrossLanguageOption | null): void;

declare function OH_ArkUI_CrossLanguageOption_GetAttributeSettingStatus(option: interop.Pointer | interop.Reference<ArkUI_CrossLanguageOption> | ArrayBufferLike | ArrayBufferView | ArkUI_CrossLanguageOption | null): boolean;

declare function OH_ArkUI_CrossLanguageOption_SetAttributeSettingStatus(option: interop.Pointer | interop.Reference<ArkUI_CrossLanguageOption> | ArrayBufferLike | ArrayBufferView | ArkUI_CrossLanguageOption | null, enabled: boolean): void;

declare function OH_ArkUI_Curve_CreateCubicBezierCurve(x1: number, y1: number, x2: number, y2: number): interop.Pointer | interop.Reference<ArkUI_Curve> | null;

declare function OH_ArkUI_Curve_CreateCurveByType(curve: ArkUI_AnimationCurve): interop.Pointer | interop.Reference<ArkUI_Curve> | null;

declare function OH_ArkUI_Curve_CreateCustomCurve(userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, interpolate: interop.FunctionReference<(p1: number, p2: interop.Pointer | interop.Reference<any> | null) => number>): interop.Pointer | interop.Reference<ArkUI_Curve> | null;

declare function OH_ArkUI_Curve_CreateInterpolatingSpring(velocity: number, mass: number, stiffness: number, damping: number): interop.Pointer | interop.Reference<ArkUI_Curve> | null;

declare function OH_ArkUI_Curve_CreateResponsiveSpringMotion(response: number, dampingFraction: number, overlapDuration: number): interop.Pointer | interop.Reference<ArkUI_Curve> | null;

declare function OH_ArkUI_Curve_CreateSpringCurve(velocity: number, mass: number, stiffness: number, damping: number): interop.Pointer | interop.Reference<ArkUI_Curve> | null;

declare function OH_ArkUI_Curve_CreateSpringMotion(response: number, dampingFraction: number, overlapDuration: number): interop.Pointer | interop.Reference<ArkUI_Curve> | null;

declare function OH_ArkUI_Curve_CreateStepsCurve(count: number, end: boolean): interop.Pointer | interop.Reference<ArkUI_Curve> | null;

declare function OH_ArkUI_Curve_DisposeCurve(curveHandle: interop.Pointer | interop.Reference<ArkUI_Curve> | ArrayBufferLike | ArrayBufferView | ArkUI_Curve | null): void;

declare function OH_ArkUI_CustomDialog_CloseDialog(dialogId: number): number;

declare function OH_ArkUI_CustomDialog_CreateOptions(content: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null): interop.Pointer | interop.Reference<ArkUI_CustomDialogOptions> | null;

declare function OH_ArkUI_CustomDialog_DisposeOptions(options: interop.Pointer | interop.Reference<ArkUI_CustomDialogOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_CustomDialogOptions | null): void;

declare function OH_ArkUI_CustomDialog_GetState(handle: interop.Pointer | interop.Reference<ArkUI_NativeDialog> | ArrayBufferLike | ArrayBufferView | ArkUI_NativeDialog | null, state: interop.Pointer | interop.Reference<ArkUI_DialogState> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_CustomDialog_OpenDialog(options: interop.Pointer | interop.Reference<ArkUI_CustomDialogOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_CustomDialogOptions | null, callback: interop.FunctionReference<(p1: number) => void>): number;

declare function OH_ArkUI_CustomDialog_RegisterOnDidAppearCallback(options: interop.Pointer | interop.Reference<ArkUI_CustomDialogOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_CustomDialogOptions | null, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>): number;

declare function OH_ArkUI_CustomDialog_RegisterOnDidDisappearCallback(options: interop.Pointer | interop.Reference<ArkUI_CustomDialogOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_CustomDialogOptions | null, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>): number;

declare function OH_ArkUI_CustomDialog_RegisterOnWillAppearCallback(options: interop.Pointer | interop.Reference<ArkUI_CustomDialogOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_CustomDialogOptions | null, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>): number;

declare function OH_ArkUI_CustomDialog_RegisterOnWillDisappearCallback(options: interop.Pointer | interop.Reference<ArkUI_CustomDialogOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_CustomDialogOptions | null, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>): number;

declare function OH_ArkUI_CustomDialog_RegisterOnWillDismissCallback(options: interop.Pointer | interop.Reference<ArkUI_CustomDialogOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_CustomDialogOptions | null, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_DialogDismissEvent> | null) => void>): number;

declare function OH_ArkUI_CustomDialog_SetAlignment(options: interop.Pointer | interop.Reference<ArkUI_CustomDialogOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_CustomDialogOptions | null, alignment: number, offsetX: number, offsetY: number): number;

declare function OH_ArkUI_CustomDialog_SetAutoCancel(options: interop.Pointer | interop.Reference<ArkUI_CustomDialogOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_CustomDialogOptions | null, autoCancel: boolean): number;

declare function OH_ArkUI_CustomDialog_SetBackgroundBlurStyle(options: interop.Pointer | interop.Reference<ArkUI_CustomDialogOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_CustomDialogOptions | null, blurStyle: ArkUI_BlurStyle): number;

declare function OH_ArkUI_CustomDialog_SetBackgroundBlurStyleOptions(options: interop.Pointer | interop.Reference<ArkUI_CustomDialogOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_CustomDialogOptions | null, backgroundBlurStyleOptions: interop.Pointer | interop.Reference<ArkUI_AttributeItem> | ArrayBufferLike | ArrayBufferView | ArkUI_AttributeItem | null): number;

declare function OH_ArkUI_CustomDialog_SetBackgroundColor(options: interop.Pointer | interop.Reference<ArkUI_CustomDialogOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_CustomDialogOptions | null, backgroundColor: number): number;

declare function OH_ArkUI_CustomDialog_SetBackgroundEffect(options: interop.Pointer | interop.Reference<ArkUI_CustomDialogOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_CustomDialogOptions | null, backgroundEffect: interop.Pointer | interop.Reference<ArkUI_AttributeItem> | ArrayBufferLike | ArrayBufferView | ArkUI_AttributeItem | null): number;

declare function OH_ArkUI_CustomDialog_SetBorderColor(options: interop.Pointer | interop.Reference<ArkUI_CustomDialogOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_CustomDialogOptions | null, top: number, right: number, bottom: number, left: number): number;

declare function OH_ArkUI_CustomDialog_SetBorderStyle(options: interop.Pointer | interop.Reference<ArkUI_CustomDialogOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_CustomDialogOptions | null, top: number, right: number, bottom: number, left: number): number;

declare function OH_ArkUI_CustomDialog_SetBorderWidth(options: interop.Pointer | interop.Reference<ArkUI_CustomDialogOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_CustomDialogOptions | null, top: number, right: number, bottom: number, left: number, unit: ArkUI_LengthMetricUnit): number;

declare function OH_ArkUI_CustomDialog_SetCornerRadius(options: interop.Pointer | interop.Reference<ArkUI_CustomDialogOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_CustomDialogOptions | null, topLeft: number, topRight: number, bottomLeft: number, bottomRight: number): number;

declare function OH_ArkUI_CustomDialog_SetCustomShadow(options: interop.Pointer | interop.Reference<ArkUI_CustomDialogOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_CustomDialogOptions | null, customShadow: interop.Pointer | interop.Reference<ArkUI_AttributeItem> | ArrayBufferLike | ArrayBufferView | ArkUI_AttributeItem | null): number;

declare function OH_ArkUI_CustomDialog_SetHeight(options: interop.Pointer | interop.Reference<ArkUI_CustomDialogOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_CustomDialogOptions | null, height: number, unit: ArkUI_LengthMetricUnit): number;

declare function OH_ArkUI_CustomDialog_SetHoverModeArea(options: interop.Pointer | interop.Reference<ArkUI_CustomDialogOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_CustomDialogOptions | null, hoverModeAreaType: ArkUI_HoverModeAreaType): number;

declare function OH_ArkUI_CustomDialog_SetHoverModeEnabled(options: interop.Pointer | interop.Reference<ArkUI_CustomDialogOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_CustomDialogOptions | null, enabled: boolean): number;

declare function OH_ArkUI_CustomDialog_SetImmersiveMode(options: interop.Pointer | interop.Reference<ArkUI_CustomDialogOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_CustomDialogOptions | null, immersiveMode: ArkUI_ImmersiveMode): number;

declare function OH_ArkUI_CustomDialog_SetKeyboardAvoidMode(options: interop.Pointer | interop.Reference<ArkUI_CustomDialogOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_CustomDialogOptions | null, keyboardAvoidMode: ArkUI_KeyboardAvoidMode): number;

declare function OH_ArkUI_CustomDialog_SetLevelMode(options: interop.Pointer | interop.Reference<ArkUI_CustomDialogOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_CustomDialogOptions | null, levelMode: ArkUI_LevelMode): number;

declare function OH_ArkUI_CustomDialog_SetLevelUniqueId(options: interop.Pointer | interop.Reference<ArkUI_CustomDialogOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_CustomDialogOptions | null, uniqueId: number): number;

declare function OH_ArkUI_CustomDialog_SetMask(options: interop.Pointer | interop.Reference<ArkUI_CustomDialogOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_CustomDialogOptions | null, maskColor: number, maskRect: interop.Pointer | interop.Reference<ArkUI_Rect> | ArrayBufferLike | ArrayBufferView | ArkUI_Rect | null): number;

declare function OH_ArkUI_CustomDialog_SetModalMode(options: interop.Pointer | interop.Reference<ArkUI_CustomDialogOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_CustomDialogOptions | null, isModal: boolean): number;

declare function OH_ArkUI_CustomDialog_SetShadow(options: interop.Pointer | interop.Reference<ArkUI_CustomDialogOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_CustomDialogOptions | null, shadow: ArkUI_ShadowStyle): number;

declare function OH_ArkUI_CustomDialog_SetSubwindowMode(options: interop.Pointer | interop.Reference<ArkUI_CustomDialogOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_CustomDialogOptions | null, showInSubwindow: boolean): number;

declare function OH_ArkUI_CustomDialog_SetWidth(options: interop.Pointer | interop.Reference<ArkUI_CustomDialogOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_CustomDialogOptions | null, width: number, unit: ArkUI_LengthMetricUnit): number;

declare function OH_ArkUI_CustomDialog_UpdateDialog(options: interop.Pointer | interop.Reference<ArkUI_CustomDialogOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_CustomDialogOptions | null, callback: interop.FunctionReference<(p1: number) => void>): number;

declare function OH_ArkUI_CustomProperty_Destroy(handle: interop.Pointer | interop.Reference<ArkUI_CustomProperty> | ArrayBufferLike | ArrayBufferView | ArkUI_CustomProperty | null): void;

declare function OH_ArkUI_CustomProperty_GetStringValue(handle: interop.Pointer | interop.Reference<ArkUI_CustomProperty> | ArrayBufferLike | ArrayBufferView | ArkUI_CustomProperty | null): string | null;

interface OH_ArkUI_CustomSpan {
}
declare var OH_ArkUI_CustomSpan: interop.StructType<OH_ArkUI_CustomSpan>;

declare function OH_ArkUI_CustomSpanDrawInfo_Create(): interop.Pointer | interop.Reference<ArkUI_CustomSpanDrawInfo> | null;

declare function OH_ArkUI_CustomSpanDrawInfo_Dispose(info: interop.Pointer | interop.Reference<ArkUI_CustomSpanDrawInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_CustomSpanDrawInfo | null): void;

declare function OH_ArkUI_CustomSpanDrawInfo_GetBaseline(info: interop.Pointer | interop.Reference<ArkUI_CustomSpanDrawInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_CustomSpanDrawInfo | null): number;

declare function OH_ArkUI_CustomSpanDrawInfo_GetLineBottom(info: interop.Pointer | interop.Reference<ArkUI_CustomSpanDrawInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_CustomSpanDrawInfo | null): number;

declare function OH_ArkUI_CustomSpanDrawInfo_GetLineTop(info: interop.Pointer | interop.Reference<ArkUI_CustomSpanDrawInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_CustomSpanDrawInfo | null): number;

declare function OH_ArkUI_CustomSpanDrawInfo_GetXOffset(info: interop.Pointer | interop.Reference<ArkUI_CustomSpanDrawInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_CustomSpanDrawInfo | null): number;

declare function OH_ArkUI_CustomSpanMeasureInfo_Create(): interop.Pointer | interop.Reference<ArkUI_CustomSpanMeasureInfo> | null;

declare function OH_ArkUI_CustomSpanMeasureInfo_Dispose(info: interop.Pointer | interop.Reference<ArkUI_CustomSpanMeasureInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_CustomSpanMeasureInfo | null): void;

declare function OH_ArkUI_CustomSpanMeasureInfo_GetFontSize(info: interop.Pointer | interop.Reference<ArkUI_CustomSpanMeasureInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_CustomSpanMeasureInfo | null): number;

declare function OH_ArkUI_CustomSpanMetrics_Create(): interop.Pointer | interop.Reference<ArkUI_CustomSpanMetrics> | null;

declare function OH_ArkUI_CustomSpanMetrics_Dispose(metrics: interop.Pointer | interop.Reference<ArkUI_CustomSpanMetrics> | ArrayBufferLike | ArrayBufferView | ArkUI_CustomSpanMetrics | null): void;

declare function OH_ArkUI_CustomSpanMetrics_SetHeight(metrics: interop.Pointer | interop.Reference<ArkUI_CustomSpanMetrics> | ArrayBufferLike | ArrayBufferView | ArkUI_CustomSpanMetrics | null, height: number): number;

declare function OH_ArkUI_CustomSpanMetrics_SetWidth(metrics: interop.Pointer | interop.Reference<ArkUI_CustomSpanMetrics> | ArrayBufferLike | ArrayBufferView | ArkUI_CustomSpanMetrics | null, width: number): number;

declare function OH_ArkUI_CustomSpan_Create(): interop.Pointer | interop.Reference<OH_ArkUI_CustomSpan> | null;

declare function OH_ArkUI_CustomSpan_Destroy(customSpan: interop.Pointer | interop.Reference<OH_ArkUI_CustomSpan> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_CustomSpan | null): void;

declare function OH_ArkUI_CustomSpan_RegisterOnDrawCallback(customSpan: interop.Pointer | interop.Reference<OH_ArkUI_CustomSpan> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_CustomSpan | null, onDraw: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_DrawContext> | null, p2: interop.Pointer | interop.Reference<ArkUI_CustomSpanDrawInfo> | null) => void>): ArkUI_ErrorCode;

declare function OH_ArkUI_CustomSpan_RegisterOnMeasureCallback(customSpan: interop.Pointer | interop.Reference<OH_ArkUI_CustomSpan> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_CustomSpan | null, onMeasure: interop.FunctionReference<(p1: number) => interop.Pointer | interop.Reference<ArkUI_CustomSpanMetrics> | null>): ArkUI_ErrorCode;

interface OH_ArkUI_DecorationStyle {
}
declare var OH_ArkUI_DecorationStyle: interop.StructType<OH_ArkUI_DecorationStyle>;

interface OH_ArkUI_DecorationStyleOptions {
}
declare var OH_ArkUI_DecorationStyleOptions: interop.StructType<OH_ArkUI_DecorationStyleOptions>;

declare function OH_ArkUI_DecorationStyleOptions_Create(): interop.Pointer | interop.Reference<OH_ArkUI_DecorationStyleOptions> | null;

declare function OH_ArkUI_DecorationStyleOptions_Destroy(options: interop.Pointer | interop.Reference<OH_ArkUI_DecorationStyleOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_DecorationStyleOptions | null): void;

declare function OH_ArkUI_DecorationStyleOptions_GetColor(options: interop.Pointer | interop.Reference<OH_ArkUI_DecorationStyleOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_DecorationStyleOptions | null, color: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_DecorationStyleOptions_GetTextDecorationStyle(options: interop.Pointer | interop.Reference<OH_ArkUI_DecorationStyleOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_DecorationStyleOptions | null, style: interop.Pointer | interop.Reference<ArkUI_TextDecorationStyle> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_DecorationStyleOptions_GetTextDecorationType(options: interop.Pointer | interop.Reference<OH_ArkUI_DecorationStyleOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_DecorationStyleOptions | null, type: interop.Pointer | interop.Reference<ArkUI_TextDecorationType> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_DecorationStyleOptions_GetThicknessScale(options: interop.Pointer | interop.Reference<OH_ArkUI_DecorationStyleOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_DecorationStyleOptions | null, thicknessScale: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_DecorationStyleOptions_SetColor(options: interop.Pointer | interop.Reference<OH_ArkUI_DecorationStyleOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_DecorationStyleOptions | null, color: number): ArkUI_ErrorCode;

declare function OH_ArkUI_DecorationStyleOptions_SetTextDecorationStyle(options: interop.Pointer | interop.Reference<OH_ArkUI_DecorationStyleOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_DecorationStyleOptions | null, style: ArkUI_TextDecorationStyle): ArkUI_ErrorCode;

declare function OH_ArkUI_DecorationStyleOptions_SetTextDecorationType(options: interop.Pointer | interop.Reference<OH_ArkUI_DecorationStyleOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_DecorationStyleOptions | null, type: ArkUI_TextDecorationType): ArkUI_ErrorCode;

declare function OH_ArkUI_DecorationStyleOptions_SetThicknessScale(options: interop.Pointer | interop.Reference<OH_ArkUI_DecorationStyleOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_DecorationStyleOptions | null, thicknessScale: number): ArkUI_ErrorCode;

declare function OH_ArkUI_DecorationStyle_Create(): interop.Pointer | interop.Reference<OH_ArkUI_DecorationStyle> | null;

declare function OH_ArkUI_DecorationStyle_Destroy(decorationStyle: interop.Pointer | interop.Reference<OH_ArkUI_DecorationStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_DecorationStyle | null): void;

declare function OH_ArkUI_DecorationStyle_GetColor(decorationStyle: interop.Pointer | interop.Reference<OH_ArkUI_DecorationStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_DecorationStyle | null, color: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_DecorationStyle_GetEnableMultiType(decorationStyle: interop.Pointer | interop.Reference<OH_ArkUI_DecorationStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_DecorationStyle | null, enableMultiType: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_DecorationStyle_GetTextDecorationStyle(decorationStyle: interop.Pointer | interop.Reference<OH_ArkUI_DecorationStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_DecorationStyle | null, style: interop.Pointer | interop.Reference<ArkUI_TextDecorationStyle> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_DecorationStyle_GetTextDecorationType(decorationStyle: interop.Pointer | interop.Reference<OH_ArkUI_DecorationStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_DecorationStyle | null, type: interop.Pointer | interop.Reference<ArkUI_TextDecorationType> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_DecorationStyle_GetThicknessScale(decorationStyle: interop.Pointer | interop.Reference<OH_ArkUI_DecorationStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_DecorationStyle | null, thicknessScale: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_DecorationStyle_SetColor(decorationStyle: interop.Pointer | interop.Reference<OH_ArkUI_DecorationStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_DecorationStyle | null, color: number): ArkUI_ErrorCode;

declare function OH_ArkUI_DecorationStyle_SetEnableMultiType(decorationStyle: interop.Pointer | interop.Reference<OH_ArkUI_DecorationStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_DecorationStyle | null, enableMultiType: boolean): ArkUI_ErrorCode;

declare function OH_ArkUI_DecorationStyle_SetTextDecorationStyle(decorationStyle: interop.Pointer | interop.Reference<OH_ArkUI_DecorationStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_DecorationStyle | null, style: ArkUI_TextDecorationStyle): ArkUI_ErrorCode;

declare function OH_ArkUI_DecorationStyle_SetTextDecorationType(decorationStyle: interop.Pointer | interop.Reference<OH_ArkUI_DecorationStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_DecorationStyle | null, type: ArkUI_TextDecorationType): ArkUI_ErrorCode;

declare function OH_ArkUI_DecorationStyle_SetThicknessScale(decorationStyle: interop.Pointer | interop.Reference<OH_ArkUI_DecorationStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_DecorationStyle | null, thicknessScale: number): ArkUI_ErrorCode;

declare function OH_ArkUI_DestoryAccessibilityElementInfo(elementInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityElementInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityElementInfo | null): void;

declare function OH_ArkUI_DestoryAccessibilityEventInfo(eventInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityEventInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityEventInfo | null): void;

declare function OH_ArkUI_DestroySnapshotOptions(snapshotOptions: interop.Pointer | interop.Reference<ArkUI_SnapshotOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_SnapshotOptions | null): void;

declare function OH_ArkUI_DialogDismissEvent_GetDismissReason(event: interop.Pointer | interop.Reference<ArkUI_DialogDismissEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_DialogDismissEvent | null): number;

declare function OH_ArkUI_DialogDismissEvent_GetUserData(event: interop.Pointer | interop.Reference<ArkUI_DialogDismissEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_DialogDismissEvent | null): interop.Pointer | interop.Reference<any> | null;

declare function OH_ArkUI_DialogDismissEvent_SetShouldBlockDismiss(event: interop.Pointer | interop.Reference<ArkUI_DialogDismissEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_DialogDismissEvent | null, shouldBlockDismiss: boolean): void;

declare function OH_ArkUI_DigitalCrownEvent_GetAction(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null): ArkUI_CrownEvent_Action;

declare function OH_ArkUI_DigitalCrownEvent_GetAngularVelocity(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null): number;

declare function OH_ArkUI_DigitalCrownEvent_GetDegree(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null): number;

declare function OH_ArkUI_DigitalCrownEvent_GetEventTime(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null): number;

declare function OH_ArkUI_DigitalCrownEvent_SetStopPropagation(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, stopPropagation: boolean): ArkUI_ErrorCode;

declare function OH_ArkUI_DisableDropDataPrefetchOnNode(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, disabled: boolean): number;

declare function OH_ArkUI_DisallowNodeAnyDropDataTypes(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null): number;

declare function OH_ArkUI_DragAction_Dispose(dragAction: interop.Pointer | interop.Reference<ArkUI_DragAction> | ArrayBufferLike | ArrayBufferView | ArkUI_DragAction | null): void;

declare function OH_ArkUI_DragAction_RegisterStatusListener(dragAction: interop.Pointer | interop.Reference<ArkUI_DragAction> | ArrayBufferLike | ArrayBufferView | ArkUI_DragAction | null, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, listener: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_DragAndDropInfo> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>): number;

declare function OH_ArkUI_DragAction_SetData(dragAction: interop.Pointer | interop.Reference<ArkUI_DragAction> | ArrayBufferLike | ArrayBufferView | ArkUI_DragAction | null, data: interop.Pointer | interop.Reference<OH_UdmfData> | ArrayBufferLike | ArrayBufferView | OH_UdmfData | null): number;

declare function OH_ArkUI_DragAction_SetDataLoadParams(dragAction: interop.Pointer | interop.Reference<ArkUI_DragAction> | ArrayBufferLike | ArrayBufferView | ArkUI_DragAction | null, dataLoadParams: interop.Pointer | interop.Reference<OH_UdmfDataLoadParams> | ArrayBufferLike | ArrayBufferView | OH_UdmfDataLoadParams | null): ArkUI_ErrorCode;

declare function OH_ArkUI_DragAction_SetDragPreviewOption(dragAction: interop.Pointer | interop.Reference<ArkUI_DragAction> | ArrayBufferLike | ArrayBufferView | ArkUI_DragAction | null, option: interop.Pointer | interop.Reference<ArkUI_DragPreviewOption> | ArrayBufferLike | ArrayBufferView | ArkUI_DragPreviewOption | null): number;

declare function OH_ArkUI_DragAction_SetPixelMaps(dragAction: interop.Pointer | interop.Reference<ArkUI_DragAction> | ArrayBufferLike | ArrayBufferView | ArkUI_DragAction | null, pixelmapArray: interop.Reference<interop.Pointer | interop.Reference<OH_PixelmapNative> | null>, size: number): number;

declare function OH_ArkUI_DragAction_SetPointerId(dragAction: interop.Pointer | interop.Reference<ArkUI_DragAction> | ArrayBufferLike | ArrayBufferView | ArkUI_DragAction | null, pointer: number): number;

declare function OH_ArkUI_DragAction_SetTouchPointX(dragAction: interop.Pointer | interop.Reference<ArkUI_DragAction> | ArrayBufferLike | ArrayBufferView | ArkUI_DragAction | null, x: number): number;

declare function OH_ArkUI_DragAction_SetTouchPointY(dragAction: interop.Pointer | interop.Reference<ArkUI_DragAction> | ArrayBufferLike | ArrayBufferView | ArkUI_DragAction | null, y: number): number;

declare function OH_ArkUI_DragAction_UnregisterStatusListener(dragAction: interop.Pointer | interop.Reference<ArkUI_DragAction> | ArrayBufferLike | ArrayBufferView | ArkUI_DragAction | null): void;

declare function OH_ArkUI_DragAndDropInfo_GetDragEvent(dragAndDropInfo: interop.Pointer | interop.Reference<ArkUI_DragAndDropInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_DragAndDropInfo | null): interop.Pointer | interop.Reference<ArkUI_DragEvent> | null;

declare function OH_ArkUI_DragAndDropInfo_GetDragStatus(dragAndDropInfo: interop.Pointer | interop.Reference<ArkUI_DragAndDropInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_DragAndDropInfo | null): ArkUI_DragStatus;

declare function OH_ArkUI_DragEvent_DisableDefaultDropAnimation(event: interop.Pointer | interop.Reference<ArkUI_DragEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_DragEvent | null, disable: boolean): number;

declare function OH_ArkUI_DragEvent_GetDataTypeCount(event: interop.Pointer | interop.Reference<ArkUI_DragEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_DragEvent | null, count: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_DragEvent_GetDataTypes(event: interop.Pointer | interop.Reference<ArkUI_DragEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_DragEvent | null, eventTypeArray: interop.Reference<interop.Pointer | interop.Reference<any> | null>, length: number, maxStrLen: number): number;

declare function OH_ArkUI_DragEvent_GetDisplayId(event: interop.Pointer | interop.Reference<ArkUI_DragEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_DragEvent | null, displayId: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_DragEvent_GetDragResult(event: interop.Pointer | interop.Reference<ArkUI_DragEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_DragEvent | null, result: interop.Pointer | interop.Reference<ArkUI_DragResult> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_DragEvent_GetDragSource(event: interop.Pointer | interop.Reference<ArkUI_DragEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_DragEvent | null, bundleName: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, length: number): ArkUI_ErrorCode;

declare function OH_ArkUI_DragEvent_GetDropOperation(event: interop.Pointer | interop.Reference<ArkUI_DragEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_DragEvent | null, operation: interop.Pointer | interop.Reference<ArkUI_DropOperation> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_DragEvent_GetModifierKeyStates(event: interop.Pointer | interop.Reference<ArkUI_DragEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_DragEvent | null, keys: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_DragEvent_GetPreviewRectHeight(event: interop.Pointer | interop.Reference<ArkUI_DragEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_DragEvent | null): number;

declare function OH_ArkUI_DragEvent_GetPreviewRectWidth(event: interop.Pointer | interop.Reference<ArkUI_DragEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_DragEvent | null): number;

declare function OH_ArkUI_DragEvent_GetPreviewTouchPointX(event: interop.Pointer | interop.Reference<ArkUI_DragEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_DragEvent | null): number;

declare function OH_ArkUI_DragEvent_GetPreviewTouchPointY(event: interop.Pointer | interop.Reference<ArkUI_DragEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_DragEvent | null): number;

declare function OH_ArkUI_DragEvent_GetTouchPointXToDisplay(event: interop.Pointer | interop.Reference<ArkUI_DragEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_DragEvent | null): number;

declare function OH_ArkUI_DragEvent_GetTouchPointXToGlobalDisplay(event: interop.Pointer | interop.Reference<ArkUI_DragEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_DragEvent | null): number;

declare function OH_ArkUI_DragEvent_GetTouchPointXToWindow(event: interop.Pointer | interop.Reference<ArkUI_DragEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_DragEvent | null): number;

declare function OH_ArkUI_DragEvent_GetTouchPointYToDisplay(event: interop.Pointer | interop.Reference<ArkUI_DragEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_DragEvent | null): number;

declare function OH_ArkUI_DragEvent_GetTouchPointYToGlobalDisplay(event: interop.Pointer | interop.Reference<ArkUI_DragEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_DragEvent | null): number;

declare function OH_ArkUI_DragEvent_GetTouchPointYToWindow(event: interop.Pointer | interop.Reference<ArkUI_DragEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_DragEvent | null): number;

declare function OH_ArkUI_DragEvent_GetUdmfData(event: interop.Pointer | interop.Reference<ArkUI_DragEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_DragEvent | null, data: interop.Pointer | interop.Reference<OH_UdmfData> | ArrayBufferLike | ArrayBufferView | OH_UdmfData | null): number;

declare function OH_ArkUI_DragEvent_GetVelocity(event: interop.Pointer | interop.Reference<ArkUI_DragEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_DragEvent | null): number;

declare function OH_ArkUI_DragEvent_GetVelocityX(event: interop.Pointer | interop.Reference<ArkUI_DragEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_DragEvent | null): number;

declare function OH_ArkUI_DragEvent_GetVelocityY(event: interop.Pointer | interop.Reference<ArkUI_DragEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_DragEvent | null): number;

declare function OH_ArkUI_DragEvent_IsRemote(event: interop.Pointer | interop.Reference<ArkUI_DragEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_DragEvent | null, isRemote: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_DragEvent_RequestDragEndPending(event: interop.Pointer | interop.Reference<ArkUI_DragEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_DragEvent | null, requestIdentify: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_DragEvent_SetData(event: interop.Pointer | interop.Reference<ArkUI_DragEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_DragEvent | null, data: interop.Pointer | interop.Reference<OH_UdmfData> | ArrayBufferLike | ArrayBufferView | OH_UdmfData | null): number;

declare function OH_ArkUI_DragEvent_SetDataLoadParams(event: interop.Pointer | interop.Reference<ArkUI_DragEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_DragEvent | null, dataLoadParams: interop.Pointer | interop.Reference<OH_UdmfDataLoadParams> | ArrayBufferLike | ArrayBufferView | OH_UdmfDataLoadParams | null): ArkUI_ErrorCode;

declare function OH_ArkUI_DragEvent_SetDragResult(event: interop.Pointer | interop.Reference<ArkUI_DragEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_DragEvent | null, result: ArkUI_DragResult): number;

declare function OH_ArkUI_DragEvent_SetSuggestedDropOperation(event: interop.Pointer | interop.Reference<ArkUI_DragEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_DragEvent | null, dropOperation: ArkUI_DropOperation): number;

declare function OH_ArkUI_DragEvent_StartDataLoading(event: interop.Pointer | interop.Reference<ArkUI_DragEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_DragEvent | null, options: interop.Pointer | interop.Reference<OH_UdmfGetDataParams> | ArrayBufferLike | ArrayBufferView | OH_UdmfGetDataParams | null, key: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, keyLen: number): number;

declare function OH_ArkUI_DragPreviewOption_Dispose(option: interop.Pointer | interop.Reference<ArkUI_DragPreviewOption> | ArrayBufferLike | ArrayBufferView | ArkUI_DragPreviewOption | null): void;

declare function OH_ArkUI_DragPreviewOption_SetBadgeNumber(option: interop.Pointer | interop.Reference<ArkUI_DragPreviewOption> | ArrayBufferLike | ArrayBufferView | ArkUI_DragPreviewOption | null, forcedNumber: number): number;

declare function OH_ArkUI_DragPreviewOption_SetDefaultAnimationBeforeLiftingEnabled(option: interop.Pointer | interop.Reference<ArkUI_DragPreviewOption> | ArrayBufferLike | ArrayBufferView | ArkUI_DragPreviewOption | null, enabled: boolean): number;

declare function OH_ArkUI_DragPreviewOption_SetDefaultRadiusEnabled(option: interop.Pointer | interop.Reference<ArkUI_DragPreviewOption> | ArrayBufferLike | ArrayBufferView | ArkUI_DragPreviewOption | null, enabled: boolean): number;

declare function OH_ArkUI_DragPreviewOption_SetDefaultShadowEnabled(option: interop.Pointer | interop.Reference<ArkUI_DragPreviewOption> | ArrayBufferLike | ArrayBufferView | ArkUI_DragPreviewOption | null, enabled: boolean): number;

declare function OH_ArkUI_DragPreviewOption_SetNumberBadgeEnabled(option: interop.Pointer | interop.Reference<ArkUI_DragPreviewOption> | ArrayBufferLike | ArrayBufferView | ArkUI_DragPreviewOption | null, enabled: boolean): number;

declare function OH_ArkUI_DragPreviewOption_SetScaleMode(option: interop.Pointer | interop.Reference<ArkUI_DragPreviewOption> | ArrayBufferLike | ArrayBufferView | ArkUI_DragPreviewOption | null, scaleMode: ArkUI_DragPreviewScaleMode): number;

declare function OH_ArkUI_DrawContext_GetCanvas(context: interop.Pointer | interop.Reference<ArkUI_DrawContext> | ArrayBufferLike | ArrayBufferView | ArkUI_DrawContext | null): interop.Pointer | interop.Reference<any> | null;

declare function OH_ArkUI_DrawContext_GetSize(context: interop.Pointer | interop.Reference<ArkUI_DrawContext> | ArrayBufferLike | ArrayBufferView | ArkUI_DrawContext | null): ArkUI_IntSize;

declare function OH_ArkUI_DrawableDescriptor_CreateAnimationController(drawableDescriptor: interop.Pointer | interop.Reference<ArkUI_DrawableDescriptor> | ArrayBufferLike | ArrayBufferView | ArkUI_DrawableDescriptor | null, node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, controller: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<ArkUI_DrawableDescriptor_AnimationController> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_DrawableDescriptor_CreateFromAnimatedPixelMap(array: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_PixelmapNative> | null> | ArrayBufferLike | ArrayBufferView | null, size: number): interop.Pointer | interop.Reference<ArkUI_DrawableDescriptor> | null;

declare function OH_ArkUI_DrawableDescriptor_CreateFromPixelMap(pixelMap: interop.Pointer | interop.Reference<OH_PixelmapNative> | ArrayBufferLike | ArrayBufferView | OH_PixelmapNative | null): interop.Pointer | interop.Reference<ArkUI_DrawableDescriptor> | null;

declare function OH_ArkUI_DrawableDescriptor_Dispose(drawableDescriptor: interop.Pointer | interop.Reference<ArkUI_DrawableDescriptor> | ArrayBufferLike | ArrayBufferView | ArkUI_DrawableDescriptor | null): void;

declare function OH_ArkUI_DrawableDescriptor_DisposeAnimationController(controller: interop.Pointer | interop.Reference<ArkUI_DrawableDescriptor_AnimationController> | ArrayBufferLike | ArrayBufferView | ArkUI_DrawableDescriptor_AnimationController | null): void;

declare function OH_ArkUI_DrawableDescriptor_GetAnimatedPixelMapArray(drawableDescriptor: interop.Pointer | interop.Reference<ArkUI_DrawableDescriptor> | ArrayBufferLike | ArrayBufferView | ArkUI_DrawableDescriptor | null): interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_PixelmapNative> | null> | null;

declare function OH_ArkUI_DrawableDescriptor_GetAnimatedPixelMapArraySize(drawableDescriptor: interop.Pointer | interop.Reference<ArkUI_DrawableDescriptor> | ArrayBufferLike | ArrayBufferView | ArkUI_DrawableDescriptor | null): number;

declare function OH_ArkUI_DrawableDescriptor_GetAnimationAutoPlay(drawableDescriptor: interop.Pointer | interop.Reference<ArkUI_DrawableDescriptor> | ArrayBufferLike | ArrayBufferView | ArkUI_DrawableDescriptor | null, autoPlay: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_DrawableDescriptor_GetAnimationDuration(drawableDescriptor: interop.Pointer | interop.Reference<ArkUI_DrawableDescriptor> | ArrayBufferLike | ArrayBufferView | ArkUI_DrawableDescriptor | null): number;

declare function OH_ArkUI_DrawableDescriptor_GetAnimationFrameDurations(drawableDescriptor: interop.Pointer | interop.Reference<ArkUI_DrawableDescriptor> | ArrayBufferLike | ArrayBufferView | ArkUI_DrawableDescriptor | null, durations: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, size: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_DrawableDescriptor_GetAnimationIteration(drawableDescriptor: interop.Pointer | interop.Reference<ArkUI_DrawableDescriptor> | ArrayBufferLike | ArrayBufferView | ArkUI_DrawableDescriptor | null): number;

declare function OH_ArkUI_DrawableDescriptor_GetAnimationStatus(controller: interop.Pointer | interop.Reference<ArkUI_DrawableDescriptor_AnimationController> | ArrayBufferLike | ArrayBufferView | ArkUI_DrawableDescriptor_AnimationController | null, status: interop.Pointer | interop.Reference<DrawableDescriptor_AnimationStatus> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_DrawableDescriptor_GetAnimationStopMode(drawableDescriptor: interop.Pointer | interop.Reference<ArkUI_DrawableDescriptor> | ArrayBufferLike | ArrayBufferView | ArkUI_DrawableDescriptor | null, mode: interop.Pointer | interop.Reference<DrawableDescriptor_AnimationStopMode> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_DrawableDescriptor_GetStaticPixelMap(drawableDescriptor: interop.Pointer | interop.Reference<ArkUI_DrawableDescriptor> | ArrayBufferLike | ArrayBufferView | ArkUI_DrawableDescriptor | null): interop.Pointer | interop.Reference<OH_PixelmapNative> | null;

declare function OH_ArkUI_DrawableDescriptor_PauseAnimation(controller: interop.Pointer | interop.Reference<ArkUI_DrawableDescriptor_AnimationController> | ArrayBufferLike | ArrayBufferView | ArkUI_DrawableDescriptor_AnimationController | null): number;

declare function OH_ArkUI_DrawableDescriptor_ResumeAnimation(controller: interop.Pointer | interop.Reference<ArkUI_DrawableDescriptor_AnimationController> | ArrayBufferLike | ArrayBufferView | ArkUI_DrawableDescriptor_AnimationController | null): number;

declare function OH_ArkUI_DrawableDescriptor_SetAnimationAutoPlay(drawableDescriptor: interop.Pointer | interop.Reference<ArkUI_DrawableDescriptor> | ArrayBufferLike | ArrayBufferView | ArkUI_DrawableDescriptor | null, autoPlay: number): number;

declare function OH_ArkUI_DrawableDescriptor_SetAnimationDuration(drawableDescriptor: interop.Pointer | interop.Reference<ArkUI_DrawableDescriptor> | ArrayBufferLike | ArrayBufferView | ArkUI_DrawableDescriptor | null, duration: number): void;

declare function OH_ArkUI_DrawableDescriptor_SetAnimationFrameDurations(drawableDescriptor: interop.Pointer | interop.Reference<ArkUI_DrawableDescriptor> | ArrayBufferLike | ArrayBufferView | ArkUI_DrawableDescriptor | null, durations: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, size: number): number;

declare function OH_ArkUI_DrawableDescriptor_SetAnimationIteration(drawableDescriptor: interop.Pointer | interop.Reference<ArkUI_DrawableDescriptor> | ArrayBufferLike | ArrayBufferView | ArkUI_DrawableDescriptor | null, iteration: number): void;

declare function OH_ArkUI_DrawableDescriptor_SetAnimationStopMode(drawableDescriptor: interop.Pointer | interop.Reference<ArkUI_DrawableDescriptor> | ArrayBufferLike | ArrayBufferView | ArkUI_DrawableDescriptor | null, mode: DrawableDescriptor_AnimationStopMode): number;

declare function OH_ArkUI_DrawableDescriptor_StartAnimation(controller: interop.Pointer | interop.Reference<ArkUI_DrawableDescriptor_AnimationController> | ArrayBufferLike | ArrayBufferView | ArkUI_DrawableDescriptor_AnimationController | null): number;

declare function OH_ArkUI_DrawableDescriptor_StopAnimation(controller: interop.Pointer | interop.Reference<ArkUI_DrawableDescriptor_AnimationController> | ArrayBufferLike | ArrayBufferView | ArkUI_DrawableDescriptor_AnimationController | null): number;

declare function OH_ArkUI_EmbeddedComponentOption_Create(): interop.Pointer | interop.Reference<ArkUI_EmbeddedComponentOption> | null;

declare function OH_ArkUI_EmbeddedComponentOption_Dispose(option: interop.Pointer | interop.Reference<ArkUI_EmbeddedComponentOption> | ArrayBufferLike | ArrayBufferView | ArkUI_EmbeddedComponentOption | null): void;

declare function OH_ArkUI_EmbeddedComponentOption_SetOnError(option: interop.Pointer | interop.Reference<ArkUI_EmbeddedComponentOption> | ArrayBufferLike | ArrayBufferView | ArkUI_EmbeddedComponentOption | null, callback: interop.FunctionReference<(p1: number, p2: string | null, p3: string | null) => void>): void;

declare function OH_ArkUI_EmbeddedComponentOption_SetOnTerminated(option: interop.Pointer | interop.Reference<ArkUI_EmbeddedComponentOption> | ArrayBufferLike | ArrayBufferView | ArkUI_EmbeddedComponentOption | null, callback: interop.FunctionReference<(p1: number, p2: interop.Pointer | interop.Reference<AbilityBase_Want> | null) => void>): void;

declare function OH_ArkUI_EnableDropDisallowedBadge(uiContext: interop.Pointer | interop.Reference<ArkUI_Context> | ArrayBufferLike | ArrayBufferView | ArkUI_Context | null, enabled: boolean): ArkUI_ErrorCode;

declare function OH_ArkUI_FindAccessibilityActionArgumentByKey(_arguments: interop.Pointer | interop.Reference<ArkUI_AccessibilityActionArguments> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityActionArguments | null, key: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_FocusActivate(uiContext: interop.Pointer | interop.Reference<ArkUI_Context> | ArrayBufferLike | ArrayBufferView | ArkUI_Context | null, isActive: boolean, isAutoInactive: boolean): void;

declare function OH_ArkUI_FocusAxisEvent_GetAxisValue(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, axis: number): number;

declare function OH_ArkUI_FocusAxisEvent_SetStopPropagation(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, stopPropagation: boolean): number;

declare function OH_ArkUI_FocusClear(uiContext: interop.Pointer | interop.Reference<ArkUI_Context> | ArrayBufferLike | ArrayBufferView | ArkUI_Context | null): void;

declare function OH_ArkUI_FocusRequest(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null): ArkUI_ErrorCode;

declare function OH_ArkUI_FocusSetAutoTransfer(uiContext: interop.Pointer | interop.Reference<ArkUI_Context> | ArrayBufferLike | ArrayBufferView | ArkUI_Context | null, autoTransfer: boolean): void;

declare function OH_ArkUI_FocusSetKeyProcessingMode(uiContext: interop.Pointer | interop.Reference<ArkUI_Context> | ArrayBufferLike | ArrayBufferView | ArkUI_Context | null, mode: ArkUI_KeyProcessingMode): void;

interface OH_ArkUI_FontConfigs {
}
declare var OH_ArkUI_FontConfigs: interop.StructType<OH_ArkUI_FontConfigs>;

declare function OH_ArkUI_FontConfigs_Create(): interop.Pointer | interop.Reference<OH_ArkUI_FontConfigs> | null;

declare function OH_ArkUI_FontConfigs_Destroy(option: interop.Pointer | interop.Reference<OH_ArkUI_FontConfigs> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_FontConfigs | null): void;

declare function OH_ArkUI_FontConfigs_GetFontWeightConfigs(option: interop.Pointer | interop.Reference<OH_ArkUI_FontConfigs> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_FontConfigs | null): interop.Pointer | interop.Reference<OH_ArkUI_FontWeightConfigs> | null;

declare function OH_ArkUI_FontConfigs_SetFontWeightConfigs(option: interop.Pointer | interop.Reference<OH_ArkUI_FontConfigs> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_FontConfigs | null, fontWeightConfigs: interop.Pointer | interop.Reference<OH_ArkUI_FontWeightConfigs> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_FontWeightConfigs | null): void;

interface OH_ArkUI_FontWeightConfigs {
}
declare var OH_ArkUI_FontWeightConfigs: interop.StructType<OH_ArkUI_FontWeightConfigs>;

declare function OH_ArkUI_FontWeightConfigs_Create(): interop.Pointer | interop.Reference<OH_ArkUI_FontWeightConfigs> | null;

declare function OH_ArkUI_FontWeightConfigs_Destroy(option: interop.Pointer | interop.Reference<OH_ArkUI_FontWeightConfigs> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_FontWeightConfigs | null): void;

declare function OH_ArkUI_FontWeightConfigs_GetEnableDeviceFontWeightCategory(option: interop.Pointer | interop.Reference<OH_ArkUI_FontWeightConfigs> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_FontWeightConfigs | null): boolean;

declare function OH_ArkUI_FontWeightConfigs_GetEnableVariableFontWeight(option: interop.Pointer | interop.Reference<OH_ArkUI_FontWeightConfigs> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_FontWeightConfigs | null): boolean;

declare function OH_ArkUI_FontWeightConfigs_SetEnableDeviceFontWeightCategory(option: interop.Pointer | interop.Reference<OH_ArkUI_FontWeightConfigs> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_FontWeightConfigs | null, enable: boolean): void;

declare function OH_ArkUI_FontWeightConfigs_SetEnableVariableFontWeight(option: interop.Pointer | interop.Reference<OH_ArkUI_FontWeightConfigs> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_FontWeightConfigs | null, enable: boolean): void;

declare function OH_ArkUI_GestureEventTargetInfo_IsScrollBegin(info: interop.Pointer | interop.Reference<ArkUI_GestureEventTargetInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_GestureEventTargetInfo | null, ret: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_GestureEventTargetInfo_IsScrollEnd(info: interop.Pointer | interop.Reference<ArkUI_GestureEventTargetInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_GestureEventTargetInfo | null, ret: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_GestureEvent_GetActionType(event: interop.Pointer | interop.Reference<ArkUI_GestureEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_GestureEvent | null): ArkUI_GestureEventActionType;

declare function OH_ArkUI_GestureEvent_GetNode(event: interop.Pointer | interop.Reference<ArkUI_GestureEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_GestureEvent | null): interop.Pointer | interop.Reference<ArkUI_Node> | null;

declare function OH_ArkUI_GestureEvent_GetRawInputEvent(event: interop.Pointer | interop.Reference<ArkUI_GestureEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_GestureEvent | null): interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | null;

declare function OH_ArkUI_GestureInterruptInfo_GetGestureEvent(event: interop.Pointer | interop.Reference<ArkUI_GestureInterruptInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_GestureInterruptInfo | null): interop.Pointer | interop.Reference<ArkUI_GestureEvent> | null;

declare function OH_ArkUI_GestureInterruptInfo_GetRecognizer(event: interop.Pointer | interop.Reference<ArkUI_GestureInterruptInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_GestureInterruptInfo | null): interop.Pointer | interop.Reference<ArkUI_GestureRecognizer> | null;

declare function OH_ArkUI_GestureInterruptInfo_GetSystemFlag(event: interop.Pointer | interop.Reference<ArkUI_GestureInterruptInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_GestureInterruptInfo | null): boolean;

declare function OH_ArkUI_GestureInterruptInfo_GetSystemRecognizerType(event: interop.Pointer | interop.Reference<ArkUI_GestureInterruptInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_GestureInterruptInfo | null): number;

declare function OH_ArkUI_GestureInterruptInfo_GetTouchRecognizers(info: interop.Pointer | interop.Reference<ArkUI_GestureInterruptInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_GestureInterruptInfo | null, recognizers: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<ArkUI_TouchRecognizer> | null> | null> | ArrayBufferLike | ArrayBufferView | null, size: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_GestureInterrupter_GetUserData(event: interop.Pointer | interop.Reference<ArkUI_GestureInterruptInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_GestureInterruptInfo | null): interop.Pointer | interop.Reference<any> | null;

interface OH_ArkUI_GestureStyle {
}
declare var OH_ArkUI_GestureStyle: interop.StructType<OH_ArkUI_GestureStyle>;

declare function OH_ArkUI_GestureStyle_Create(): interop.Pointer | interop.Reference<OH_ArkUI_GestureStyle> | null;

declare function OH_ArkUI_GestureStyle_Destroy(gestureStyle: interop.Pointer | interop.Reference<OH_ArkUI_GestureStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_GestureStyle | null): void;

declare function OH_ArkUI_GestureStyle_RegisterOnClickCallback(gestureStyle: interop.Pointer | interop.Reference<OH_ArkUI_GestureStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_GestureStyle | null, onClick: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NodeEvent> | null) => void>): ArkUI_ErrorCode;

declare function OH_ArkUI_GestureStyle_RegisterOnLongPressCallback(gestureStyle: interop.Pointer | interop.Reference<OH_ArkUI_GestureStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_GestureStyle | null, onLongPress: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_GestureEvent> | null) => void>): ArkUI_ErrorCode;

declare function OH_ArkUI_GestureStyle_RegisterOnTouchCallback(gestureStyle: interop.Pointer | interop.Reference<OH_ArkUI_GestureStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_GestureStyle | null, onTouch: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NodeEvent> | null) => void>): ArkUI_ErrorCode;

declare function OH_ArkUI_GetContextByNode(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null): interop.Pointer | interop.Reference<ArkUI_Context> | null;

declare function OH_ArkUI_GetContextFromNapiValue(env: interop.Pointer | interop.Reference<napi_env__> | ArrayBufferLike | ArrayBufferView | napi_env__ | null, value: interop.Pointer | interop.Reference<napi_value__> | ArrayBufferLike | ArrayBufferView | napi_value__ | null, context: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<ArkUI_Context> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_GetDrawableDescriptorFromNapiValue(env: interop.Pointer | interop.Reference<napi_env__> | ArrayBufferLike | ArrayBufferView | napi_env__ | null, value: interop.Pointer | interop.Reference<napi_value__> | ArrayBufferLike | ArrayBufferView | napi_value__ | null, drawableDescriptor: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<ArkUI_DrawableDescriptor> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_GetDrawableDescriptorFromResourceNapiValue(env: interop.Pointer | interop.Reference<napi_env__> | ArrayBufferLike | ArrayBufferView | napi_env__ | null, value: interop.Pointer | interop.Reference<napi_value__> | ArrayBufferLike | ArrayBufferView | napi_value__ | null, drawableDescriptor: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<ArkUI_DrawableDescriptor> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_GetGestureBindNodeId(recognizer: interop.Pointer | interop.Reference<ArkUI_GestureRecognizer> | ArrayBufferLike | ArrayBufferView | ArkUI_GestureRecognizer | null, nodeId: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number, result: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_GetGestureEventTargetInfo(recognizer: interop.Pointer | interop.Reference<ArkUI_GestureRecognizer> | ArrayBufferLike | ArrayBufferView | ArkUI_GestureRecognizer | null, info: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<ArkUI_GestureEventTargetInfo> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_GetGestureParam_DirectMask(recognizer: interop.Pointer | interop.Reference<ArkUI_GestureRecognizer> | ArrayBufferLike | ArrayBufferView | ArkUI_GestureRecognizer | null, directMask: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_GetGestureParam_FingerCount(recognizer: interop.Pointer | interop.Reference<ArkUI_GestureRecognizer> | ArrayBufferLike | ArrayBufferView | ArkUI_GestureRecognizer | null, finger: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_GetGestureParam_angle(recognizer: interop.Pointer | interop.Reference<ArkUI_GestureRecognizer> | ArrayBufferLike | ArrayBufferView | ArkUI_GestureRecognizer | null, angle: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_GetGestureParam_distance(recognizer: interop.Pointer | interop.Reference<ArkUI_GestureRecognizer> | ArrayBufferLike | ArrayBufferView | ArkUI_GestureRecognizer | null, distance: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_GetGestureParam_distanceThreshold(recognizer: interop.Pointer | interop.Reference<ArkUI_GestureRecognizer> | ArrayBufferLike | ArrayBufferView | ArkUI_GestureRecognizer | null, distanceThreshold: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_GetGestureParam_duration(recognizer: interop.Pointer | interop.Reference<ArkUI_GestureRecognizer> | ArrayBufferLike | ArrayBufferView | ArkUI_GestureRecognizer | null, duration: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_GetGestureParam_limitFingerCount(recognizer: interop.Pointer | interop.Reference<ArkUI_GestureRecognizer> | ArrayBufferLike | ArrayBufferView | ArkUI_GestureRecognizer | null, isLimited: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_GetGestureParam_repeat(recognizer: interop.Pointer | interop.Reference<ArkUI_GestureRecognizer> | ArrayBufferLike | ArrayBufferView | ArkUI_GestureRecognizer | null, isRepeat: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_GetGestureParam_speed(recognizer: interop.Pointer | interop.Reference<ArkUI_GestureRecognizer> | ArrayBufferLike | ArrayBufferView | ArkUI_GestureRecognizer | null, speed: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_GetGestureRecognizerEnabled(recognizer: interop.Pointer | interop.Reference<ArkUI_GestureRecognizer> | ArrayBufferLike | ArrayBufferView | ArkUI_GestureRecognizer | null): boolean;

declare function OH_ArkUI_GetGestureRecognizerState(recognizer: interop.Pointer | interop.Reference<ArkUI_GestureRecognizer> | ArrayBufferLike | ArrayBufferView | ArkUI_GestureRecognizer | null, state: interop.Pointer | interop.Reference<ArkUI_GestureRecognizerState> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_GetGestureTag(recognizer: interop.Pointer | interop.Reference<ArkUI_GestureRecognizer> | ArrayBufferLike | ArrayBufferView | ArkUI_GestureRecognizer | null, buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, bufferSize: number, result: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_GetNavDestinationId(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, bufferSize: number, writeLength: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_GetNavDestinationIndex(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, index: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_GetNavDestinationName(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, bufferSize: number, writeLength: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_GetNavDestinationNameByIndex(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, index: number, buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, bufferSize: number, writeLength: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_GetNavDestinationParam(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null): interop.Pointer | interop.Reference<napi_value__> | null;

declare function OH_ArkUI_GetNavDestinationState(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, state: interop.Pointer | interop.Reference<ArkUI_NavDestinationState> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_GetNavStackLength(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, length: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_GetNavigationId(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, bufferSize: number, writeLength: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_GetNodeContentFromNapiValue(env: interop.Pointer | interop.Reference<napi_env__> | ArrayBufferLike | ArrayBufferView | napi_env__ | null, value: interop.Pointer | interop.Reference<napi_value__> | ArrayBufferLike | ArrayBufferView | napi_value__ | null, content: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<ArkUI_NodeContent> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_GetNodeHandleFromNapiValue(env: interop.Pointer | interop.Reference<napi_env__> | ArrayBufferLike | ArrayBufferView | napi_env__ | null, frameNode: interop.Pointer | interop.Reference<napi_value__> | ArrayBufferLike | ArrayBufferView | napi_value__ | null, handle: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<ArkUI_Node> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_GetNodeSnapshot(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, snapshotOptions: interop.Pointer | interop.Reference<ArkUI_SnapshotOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_SnapshotOptions | null, pixelmap: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_PixelmapNative> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_GetPanGestureDirectionMask(recognizer: interop.Pointer | interop.Reference<ArkUI_GestureRecognizer> | ArrayBufferLike | ArrayBufferView | ArkUI_GestureRecognizer | null, directionMask: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_GetResponseRecognizersFromInterruptInfo(event: interop.Pointer | interop.Reference<ArkUI_GestureInterruptInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_GestureInterruptInfo | null, responseChain: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<ArkUI_GestureRecognizer> | null> | null> | ArrayBufferLike | ArrayBufferView | null, count: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_GetRouterPageId(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, bufferSize: number, writeLength: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_GetRouterPageIndex(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, index: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_GetRouterPageName(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, bufferSize: number, writeLength: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_GetRouterPagePath(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, bufferSize: number, writeLength: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_GetRouterPageState(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, state: interop.Pointer | interop.Reference<ArkUI_RouterPageState> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_GridLayoutOptions_Create(): interop.Pointer | interop.Reference<ArkUI_GridLayoutOptions> | null;

declare function OH_ArkUI_GridLayoutOptions_Dispose(option: interop.Pointer | interop.Reference<ArkUI_GridLayoutOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_GridLayoutOptions | null): void;

declare function OH_ArkUI_GridLayoutOptions_GetIrregularIndexes(option: interop.Pointer | interop.Reference<ArkUI_GridLayoutOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_GridLayoutOptions | null, irregularIndexes: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, size: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_GridLayoutOptions_RegisterGetIrregularSizeByIndexCallback(option: interop.Pointer | interop.Reference<ArkUI_GridLayoutOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_GridLayoutOptions | null, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callback: interop.FunctionReference<(p1: number, p2: interop.Pointer | interop.Reference<any> | null) => ArkUI_GridItemSize>): void;

declare function OH_ArkUI_GridLayoutOptions_RegisterGetRectByIndexCallback(option: interop.Pointer | interop.Reference<ArkUI_GridLayoutOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_GridLayoutOptions | null, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callback: interop.FunctionReference<(p1: number, p2: interop.Pointer | interop.Reference<any> | null) => ArkUI_GridItemRect>): void;

declare function OH_ArkUI_GridLayoutOptions_SetIrregularIndexes(option: interop.Pointer | interop.Reference<ArkUI_GridLayoutOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_GridLayoutOptions | null, irregularIndexes: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, size: number): number;

declare function OH_ArkUI_GuidelineOption_Create(size: number): interop.Pointer | interop.Reference<ArkUI_GuidelineOption> | null;

declare function OH_ArkUI_GuidelineOption_Dispose(guideline: interop.Pointer | interop.Reference<ArkUI_GuidelineOption> | ArrayBufferLike | ArrayBufferView | ArkUI_GuidelineOption | null): void;

declare function OH_ArkUI_GuidelineOption_GetDirection(guideline: interop.Pointer | interop.Reference<ArkUI_GuidelineOption> | ArrayBufferLike | ArrayBufferView | ArkUI_GuidelineOption | null, index: number): ArkUI_Axis;

declare function OH_ArkUI_GuidelineOption_GetId(guideline: interop.Pointer | interop.Reference<ArkUI_GuidelineOption> | ArrayBufferLike | ArrayBufferView | ArkUI_GuidelineOption | null, index: number): string | null;

declare function OH_ArkUI_GuidelineOption_GetPositionEnd(guideline: interop.Pointer | interop.Reference<ArkUI_GuidelineOption> | ArrayBufferLike | ArrayBufferView | ArkUI_GuidelineOption | null, index: number): number;

declare function OH_ArkUI_GuidelineOption_GetPositionStart(guideline: interop.Pointer | interop.Reference<ArkUI_GuidelineOption> | ArrayBufferLike | ArrayBufferView | ArkUI_GuidelineOption | null, index: number): number;

declare function OH_ArkUI_GuidelineOption_SetDirection(guideline: interop.Pointer | interop.Reference<ArkUI_GuidelineOption> | ArrayBufferLike | ArrayBufferView | ArkUI_GuidelineOption | null, value: ArkUI_Axis, index: number): void;

declare function OH_ArkUI_GuidelineOption_SetId(guideline: interop.Pointer | interop.Reference<ArkUI_GuidelineOption> | ArrayBufferLike | ArrayBufferView | ArkUI_GuidelineOption | null, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, index: number): void;

declare function OH_ArkUI_GuidelineOption_SetPositionEnd(guideline: interop.Pointer | interop.Reference<ArkUI_GuidelineOption> | ArrayBufferLike | ArrayBufferView | ArkUI_GuidelineOption | null, value: number, index: number): void;

declare function OH_ArkUI_GuidelineOption_SetPositionStart(guideline: interop.Pointer | interop.Reference<ArkUI_GuidelineOption> | ArrayBufferLike | ArrayBufferView | ArkUI_GuidelineOption | null, value: number, index: number): void;

declare const enum OH_ArkUI_HapticFeedbackMode {

	DISABLED = 0,

	ENABLED = 1,

	AUTO = 2
}

declare function OH_ArkUI_HostWindowInfo_Destroy(info: interop.Pointer | interop.Reference<ArkUI_HostWindowInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_HostWindowInfo | null): void;

declare function OH_ArkUI_HostWindowInfo_GetName(info: interop.Pointer | interop.Reference<ArkUI_HostWindowInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_HostWindowInfo | null): string | null;

declare function OH_ArkUI_HoverEvent_IsHovered(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null): boolean;

declare function OH_ArkUI_ImageAnimatorFrameInfo_CreateFromDrawableDescriptor(drawable: interop.Pointer | interop.Reference<ArkUI_DrawableDescriptor> | ArrayBufferLike | ArrayBufferView | ArkUI_DrawableDescriptor | null): interop.Pointer | interop.Reference<ArkUI_ImageAnimatorFrameInfo> | null;

declare function OH_ArkUI_ImageAnimatorFrameInfo_CreateFromString(src: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<ArkUI_ImageAnimatorFrameInfo> | null;

declare function OH_ArkUI_ImageAnimatorFrameInfo_Dispose(imageInfo: interop.Pointer | interop.Reference<ArkUI_ImageAnimatorFrameInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_ImageAnimatorFrameInfo | null): void;

declare function OH_ArkUI_ImageAnimatorFrameInfo_GetDuration(imageInfo: interop.Pointer | interop.Reference<ArkUI_ImageAnimatorFrameInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_ImageAnimatorFrameInfo | null): number;

declare function OH_ArkUI_ImageAnimatorFrameInfo_GetHeight(imageInfo: interop.Pointer | interop.Reference<ArkUI_ImageAnimatorFrameInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_ImageAnimatorFrameInfo | null): number;

declare function OH_ArkUI_ImageAnimatorFrameInfo_GetLeft(imageInfo: interop.Pointer | interop.Reference<ArkUI_ImageAnimatorFrameInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_ImageAnimatorFrameInfo | null): number;

declare function OH_ArkUI_ImageAnimatorFrameInfo_GetTop(imageInfo: interop.Pointer | interop.Reference<ArkUI_ImageAnimatorFrameInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_ImageAnimatorFrameInfo | null): number;

declare function OH_ArkUI_ImageAnimatorFrameInfo_GetWidth(imageInfo: interop.Pointer | interop.Reference<ArkUI_ImageAnimatorFrameInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_ImageAnimatorFrameInfo | null): number;

declare function OH_ArkUI_ImageAnimatorFrameInfo_SetDuration(imageInfo: interop.Pointer | interop.Reference<ArkUI_ImageAnimatorFrameInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_ImageAnimatorFrameInfo | null, duration: number): void;

declare function OH_ArkUI_ImageAnimatorFrameInfo_SetHeight(imageInfo: interop.Pointer | interop.Reference<ArkUI_ImageAnimatorFrameInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_ImageAnimatorFrameInfo | null, height: number): void;

declare function OH_ArkUI_ImageAnimatorFrameInfo_SetLeft(imageInfo: interop.Pointer | interop.Reference<ArkUI_ImageAnimatorFrameInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_ImageAnimatorFrameInfo | null, left: number): void;

declare function OH_ArkUI_ImageAnimatorFrameInfo_SetTop(imageInfo: interop.Pointer | interop.Reference<ArkUI_ImageAnimatorFrameInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_ImageAnimatorFrameInfo | null, top: number): void;

declare function OH_ArkUI_ImageAnimatorFrameInfo_SetWidth(imageInfo: interop.Pointer | interop.Reference<ArkUI_ImageAnimatorFrameInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_ImageAnimatorFrameInfo | null, width: number): void;

interface OH_ArkUI_ImageAttachment {
}
declare var OH_ArkUI_ImageAttachment: interop.StructType<OH_ArkUI_ImageAttachment>;

declare function OH_ArkUI_ImageAttachment_Create(): interop.Pointer | interop.Reference<OH_ArkUI_ImageAttachment> | null;

declare function OH_ArkUI_ImageAttachment_Destroy(imageAttachment: interop.Pointer | interop.Reference<OH_ArkUI_ImageAttachment> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ImageAttachment | null): void;

declare function OH_ArkUI_ImageAttachment_GetBorderRadiuses(imageAttachment: interop.Pointer | interop.Reference<OH_ArkUI_ImageAttachment> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ImageAttachment | null, topLeft: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, topRight: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, bottomLeft: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, bottomRight: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_ImageAttachment_GetColorFilter(imageAttachment: interop.Pointer | interop.Reference<OH_ArkUI_ImageAttachment> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ImageAttachment | null, colorFilter: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<number> | null> | ArrayBufferLike | ArrayBufferView | null, colorFilterSize: number, writeLength: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_ImageAttachment_GetDrawingColorFilter(imageAttachment: interop.Pointer | interop.Reference<OH_ArkUI_ImageAttachment> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ImageAttachment | null, drawingColorFilter: interop.Pointer | interop.Reference<OH_Drawing_ColorFilter> | ArrayBufferLike | ArrayBufferView | OH_Drawing_ColorFilter | null): ArkUI_ErrorCode;

declare function OH_ArkUI_ImageAttachment_GetMargin(imageAttachment: interop.Pointer | interop.Reference<OH_ArkUI_ImageAttachment> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ImageAttachment | null, margin: interop.Pointer | interop.Reference<ArkUI_Margin> | ArrayBufferLike | ArrayBufferView | ArkUI_Margin | null): ArkUI_ErrorCode;

declare function OH_ArkUI_ImageAttachment_GetObjectFit(imageAttachment: interop.Pointer | interop.Reference<OH_ArkUI_ImageAttachment> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ImageAttachment | null, objectFit: interop.Pointer | interop.Reference<ArkUI_ObjectFit> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_ImageAttachment_GetPadding(imageAttachment: interop.Pointer | interop.Reference<OH_ArkUI_ImageAttachment> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ImageAttachment | null, padding: interop.Pointer | interop.Reference<ArkUI_Margin> | ArrayBufferLike | ArrayBufferView | ArkUI_Margin | null): ArkUI_ErrorCode;

declare function OH_ArkUI_ImageAttachment_GetPixelMap(imageAttachment: interop.Pointer | interop.Reference<OH_ArkUI_ImageAttachment> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ImageAttachment | null, pixelmap: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_PixelmapNative> | null> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_ImageAttachment_GetResource(imageAttachment: interop.Pointer | interop.Reference<OH_ArkUI_ImageAttachment> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ImageAttachment | null, buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, bufferSize: number, writeLength: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_ImageAttachment_GetSizeHeight(imageAttachment: interop.Pointer | interop.Reference<OH_ArkUI_ImageAttachment> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ImageAttachment | null, height: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_ImageAttachment_GetSizeWidth(imageAttachment: interop.Pointer | interop.Reference<OH_ArkUI_ImageAttachment> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ImageAttachment | null, width: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_ImageAttachment_GetSupportSvg(imageAttachment: interop.Pointer | interop.Reference<OH_ArkUI_ImageAttachment> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ImageAttachment | null, supportSvg: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_ImageAttachment_GetSyncLoad(imageAttachment: interop.Pointer | interop.Reference<OH_ArkUI_ImageAttachment> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ImageAttachment | null, syncLoad: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_ImageAttachment_GetVerticalAlign(imageAttachment: interop.Pointer | interop.Reference<OH_ArkUI_ImageAttachment> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ImageAttachment | null, verticalAlign: interop.Pointer | interop.Reference<ArkUI_ImageSpanAlignment> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_ImageAttachment_SetBorderRadiuses(imageAttachment: interop.Pointer | interop.Reference<OH_ArkUI_ImageAttachment> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ImageAttachment | null, topLeft: number, topRight: number, bottomLeft: number, bottomRight: number): ArkUI_ErrorCode;

declare function OH_ArkUI_ImageAttachment_SetColorFilter(imageAttachment: interop.Pointer | interop.Reference<OH_ArkUI_ImageAttachment> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ImageAttachment | null, colorFilter: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, size: number): ArkUI_ErrorCode;

declare function OH_ArkUI_ImageAttachment_SetDrawingColorFilter(imageAttachment: interop.Pointer | interop.Reference<OH_ArkUI_ImageAttachment> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ImageAttachment | null, drawingColorFilter: interop.Pointer | interop.Reference<OH_Drawing_ColorFilter> | ArrayBufferLike | ArrayBufferView | OH_Drawing_ColorFilter | null): ArkUI_ErrorCode;

declare function OH_ArkUI_ImageAttachment_SetMargin(imageAttachment: interop.Pointer | interop.Reference<OH_ArkUI_ImageAttachment> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ImageAttachment | null, margin: ArkUI_Margin): ArkUI_ErrorCode;

declare function OH_ArkUI_ImageAttachment_SetObjectFit(imageAttachment: interop.Pointer | interop.Reference<OH_ArkUI_ImageAttachment> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ImageAttachment | null, objectFit: ArkUI_ObjectFit): ArkUI_ErrorCode;

declare function OH_ArkUI_ImageAttachment_SetPadding(imageAttachment: interop.Pointer | interop.Reference<OH_ArkUI_ImageAttachment> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ImageAttachment | null, padding: ArkUI_Margin): ArkUI_ErrorCode;

declare function OH_ArkUI_ImageAttachment_SetPixelMap(imageAttachment: interop.Pointer | interop.Reference<OH_ArkUI_ImageAttachment> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ImageAttachment | null, pixelmap: interop.Pointer | interop.Reference<OH_PixelmapNative> | ArrayBufferLike | ArrayBufferView | OH_PixelmapNative | null): ArkUI_ErrorCode;

declare function OH_ArkUI_ImageAttachment_SetResource(imageAttachment: interop.Pointer | interop.Reference<OH_ArkUI_ImageAttachment> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ImageAttachment | null, resource: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_ImageAttachment_SetSizeHeight(imageAttachment: interop.Pointer | interop.Reference<OH_ArkUI_ImageAttachment> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ImageAttachment | null, height: number): ArkUI_ErrorCode;

declare function OH_ArkUI_ImageAttachment_SetSizeWidth(imageAttachment: interop.Pointer | interop.Reference<OH_ArkUI_ImageAttachment> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ImageAttachment | null, width: number): ArkUI_ErrorCode;

declare function OH_ArkUI_ImageAttachment_SetSupportSvg(imageAttachment: interop.Pointer | interop.Reference<OH_ArkUI_ImageAttachment> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ImageAttachment | null, supportSvg: boolean): ArkUI_ErrorCode;

declare function OH_ArkUI_ImageAttachment_SetSyncLoad(imageAttachment: interop.Pointer | interop.Reference<OH_ArkUI_ImageAttachment> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ImageAttachment | null, syncLoad: boolean): ArkUI_ErrorCode;

declare function OH_ArkUI_ImageAttachment_SetVerticalAlign(imageAttachment: interop.Pointer | interop.Reference<OH_ArkUI_ImageAttachment> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ImageAttachment | null, verticalAlign: ArkUI_ImageSpanAlignment): ArkUI_ErrorCode;

declare function OH_ArkUI_InitModuleForArkTSEnv(env: interop.Pointer | interop.Reference<napi_env__> | ArrayBufferLike | ArrayBufferView | napi_env__ | null): ArkUI_ErrorCode;

declare function OH_ArkUI_IsBuiltInGesture(recognizer: interop.Pointer | interop.Reference<ArkUI_GestureRecognizer> | ArrayBufferLike | ArrayBufferView | ArkUI_GestureRecognizer | null): boolean;

declare function OH_ArkUI_IsGestureRecognizerValid(recognizer: interop.Pointer | interop.Reference<ArkUI_GestureRecognizer> | ArrayBufferLike | ArrayBufferView | ArkUI_GestureRecognizer | null): boolean;

declare function OH_ArkUI_KeyEvent_Dispatch(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null): void;

declare function OH_ArkUI_KeyEvent_GetKeyCode(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null): number;

declare function OH_ArkUI_KeyEvent_GetKeyIntensionCode(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null): ArkUI_KeyIntension;

declare function OH_ArkUI_KeyEvent_GetKeySource(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null): ArkUI_KeySourceType;

declare function OH_ArkUI_KeyEvent_GetKeyText(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null): string | null;

declare function OH_ArkUI_KeyEvent_GetType(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null): ArkUI_KeyEventType;

declare function OH_ArkUI_KeyEvent_GetUnicode(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null): number;

declare function OH_ArkUI_KeyEvent_IsCapsLockOn(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, state: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_KeyEvent_IsNumLockOn(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, state: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_KeyEvent_IsScrollLockOn(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, state: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_KeyEvent_SetConsumed(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, isConsumed: boolean): void;

declare function OH_ArkUI_KeyEvent_StopPropagation(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, stopPropagation: boolean): void;

declare function OH_ArkUI_KeyframeAnimateOption_Create(size: number): interop.Pointer | interop.Reference<ArkUI_KeyframeAnimateOption> | null;

declare function OH_ArkUI_KeyframeAnimateOption_Dispose(option: interop.Pointer | interop.Reference<ArkUI_KeyframeAnimateOption> | ArrayBufferLike | ArrayBufferView | ArkUI_KeyframeAnimateOption | null): void;

declare function OH_ArkUI_KeyframeAnimateOption_GetCurve(option: interop.Pointer | interop.Reference<ArkUI_KeyframeAnimateOption> | ArrayBufferLike | ArrayBufferView | ArkUI_KeyframeAnimateOption | null, index: number): interop.Pointer | interop.Reference<ArkUI_Curve> | null;

declare function OH_ArkUI_KeyframeAnimateOption_GetDelay(option: interop.Pointer | interop.Reference<ArkUI_KeyframeAnimateOption> | ArrayBufferLike | ArrayBufferView | ArkUI_KeyframeAnimateOption | null): number;

declare function OH_ArkUI_KeyframeAnimateOption_GetDuration(option: interop.Pointer | interop.Reference<ArkUI_KeyframeAnimateOption> | ArrayBufferLike | ArrayBufferView | ArkUI_KeyframeAnimateOption | null, index: number): number;

declare function OH_ArkUI_KeyframeAnimateOption_GetExpectedFrameRate(option: interop.Pointer | interop.Reference<ArkUI_KeyframeAnimateOption> | ArrayBufferLike | ArrayBufferView | ArkUI_KeyframeAnimateOption | null): interop.Pointer | interop.Reference<ArkUI_ExpectedFrameRateRange> | null;

declare function OH_ArkUI_KeyframeAnimateOption_GetIterations(option: interop.Pointer | interop.Reference<ArkUI_KeyframeAnimateOption> | ArrayBufferLike | ArrayBufferView | ArkUI_KeyframeAnimateOption | null): number;

declare function OH_ArkUI_KeyframeAnimateOption_RegisterOnEventCallback(option: interop.Pointer | interop.Reference<ArkUI_KeyframeAnimateOption> | ArrayBufferLike | ArrayBufferView | ArkUI_KeyframeAnimateOption | null, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, event: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>, index: number): number;

declare function OH_ArkUI_KeyframeAnimateOption_RegisterOnFinishCallback(option: interop.Pointer | interop.Reference<ArkUI_KeyframeAnimateOption> | ArrayBufferLike | ArrayBufferView | ArkUI_KeyframeAnimateOption | null, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, onFinish: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>): number;

declare function OH_ArkUI_KeyframeAnimateOption_SetCurve(option: interop.Pointer | interop.Reference<ArkUI_KeyframeAnimateOption> | ArrayBufferLike | ArrayBufferView | ArkUI_KeyframeAnimateOption | null, value: interop.Pointer | interop.Reference<ArkUI_Curve> | ArrayBufferLike | ArrayBufferView | ArkUI_Curve | null, index: number): number;

declare function OH_ArkUI_KeyframeAnimateOption_SetDelay(option: interop.Pointer | interop.Reference<ArkUI_KeyframeAnimateOption> | ArrayBufferLike | ArrayBufferView | ArkUI_KeyframeAnimateOption | null, value: number): number;

declare function OH_ArkUI_KeyframeAnimateOption_SetDuration(option: interop.Pointer | interop.Reference<ArkUI_KeyframeAnimateOption> | ArrayBufferLike | ArrayBufferView | ArkUI_KeyframeAnimateOption | null, value: number, index: number): number;

declare function OH_ArkUI_KeyframeAnimateOption_SetExpectedFrameRate(option: interop.Pointer | interop.Reference<ArkUI_KeyframeAnimateOption> | ArrayBufferLike | ArrayBufferView | ArkUI_KeyframeAnimateOption | null, frameRate: interop.Pointer | interop.Reference<ArkUI_ExpectedFrameRateRange> | ArrayBufferLike | ArrayBufferView | ArkUI_ExpectedFrameRateRange | null): number;

declare function OH_ArkUI_KeyframeAnimateOption_SetIterations(option: interop.Pointer | interop.Reference<ArkUI_KeyframeAnimateOption> | ArrayBufferLike | ArrayBufferView | ArkUI_KeyframeAnimateOption | null, value: number): number;

declare function OH_ArkUI_LayoutConstraint_Copy(Constraint: interop.Pointer | interop.Reference<ArkUI_LayoutConstraint> | ArrayBufferLike | ArrayBufferView | ArkUI_LayoutConstraint | null): interop.Pointer | interop.Reference<ArkUI_LayoutConstraint> | null;

declare function OH_ArkUI_LayoutConstraint_Create(): interop.Pointer | interop.Reference<ArkUI_LayoutConstraint> | null;

declare function OH_ArkUI_LayoutConstraint_Dispose(Constraint: interop.Pointer | interop.Reference<ArkUI_LayoutConstraint> | ArrayBufferLike | ArrayBufferView | ArkUI_LayoutConstraint | null): interop.Pointer | interop.Reference<any> | null;

declare function OH_ArkUI_LayoutConstraint_GetMaxHeight(Constraint: interop.Pointer | interop.Reference<ArkUI_LayoutConstraint> | ArrayBufferLike | ArrayBufferView | ArkUI_LayoutConstraint | null): number;

declare function OH_ArkUI_LayoutConstraint_GetMaxWidth(Constraint: interop.Pointer | interop.Reference<ArkUI_LayoutConstraint> | ArrayBufferLike | ArrayBufferView | ArkUI_LayoutConstraint | null): number;

declare function OH_ArkUI_LayoutConstraint_GetMinHeight(Constraint: interop.Pointer | interop.Reference<ArkUI_LayoutConstraint> | ArrayBufferLike | ArrayBufferView | ArkUI_LayoutConstraint | null): number;

declare function OH_ArkUI_LayoutConstraint_GetMinWidth(Constraint: interop.Pointer | interop.Reference<ArkUI_LayoutConstraint> | ArrayBufferLike | ArrayBufferView | ArkUI_LayoutConstraint | null): number;

declare function OH_ArkUI_LayoutConstraint_GetPercentReferenceHeight(Constraint: interop.Pointer | interop.Reference<ArkUI_LayoutConstraint> | ArrayBufferLike | ArrayBufferView | ArkUI_LayoutConstraint | null): number;

declare function OH_ArkUI_LayoutConstraint_GetPercentReferenceWidth(Constraint: interop.Pointer | interop.Reference<ArkUI_LayoutConstraint> | ArrayBufferLike | ArrayBufferView | ArkUI_LayoutConstraint | null): number;

declare function OH_ArkUI_LayoutConstraint_SetMaxHeight(Constraint: interop.Pointer | interop.Reference<ArkUI_LayoutConstraint> | ArrayBufferLike | ArrayBufferView | ArkUI_LayoutConstraint | null, value: number): void;

declare function OH_ArkUI_LayoutConstraint_SetMaxWidth(Constraint: interop.Pointer | interop.Reference<ArkUI_LayoutConstraint> | ArrayBufferLike | ArrayBufferView | ArkUI_LayoutConstraint | null, value: number): void;

declare function OH_ArkUI_LayoutConstraint_SetMinHeight(Constraint: interop.Pointer | interop.Reference<ArkUI_LayoutConstraint> | ArrayBufferLike | ArrayBufferView | ArkUI_LayoutConstraint | null, value: number): void;

declare function OH_ArkUI_LayoutConstraint_SetMinWidth(Constraint: interop.Pointer | interop.Reference<ArkUI_LayoutConstraint> | ArrayBufferLike | ArrayBufferView | ArkUI_LayoutConstraint | null, value: number): void;

declare function OH_ArkUI_LayoutConstraint_SetPercentReferenceHeight(Constraint: interop.Pointer | interop.Reference<ArkUI_LayoutConstraint> | ArrayBufferLike | ArrayBufferView | ArkUI_LayoutConstraint | null, value: number): void;

declare function OH_ArkUI_LayoutConstraint_SetPercentReferenceWidth(Constraint: interop.Pointer | interop.Reference<ArkUI_LayoutConstraint> | ArrayBufferLike | ArrayBufferView | ArkUI_LayoutConstraint | null, value: number): void;

interface OH_ArkUI_LeadingMarginSpanDrawInfo {
}
declare var OH_ArkUI_LeadingMarginSpanDrawInfo: interop.StructType<OH_ArkUI_LeadingMarginSpanDrawInfo>;

declare function OH_ArkUI_LeadingMarginSpanDrawInfo_Create(): interop.Pointer | interop.Reference<OH_ArkUI_LeadingMarginSpanDrawInfo> | null;

declare function OH_ArkUI_LeadingMarginSpanDrawInfo_Destroy(drawInfo: interop.Pointer | interop.Reference<OH_ArkUI_LeadingMarginSpanDrawInfo> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_LeadingMarginSpanDrawInfo | null): void;

declare function OH_ArkUI_LeadingMarginSpanDrawInfo_GetBaseline(drawInfo: interop.Pointer | interop.Reference<OH_ArkUI_LeadingMarginSpanDrawInfo> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_LeadingMarginSpanDrawInfo | null, baseline: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_LeadingMarginSpanDrawInfo_GetBottom(drawInfo: interop.Pointer | interop.Reference<OH_ArkUI_LeadingMarginSpanDrawInfo> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_LeadingMarginSpanDrawInfo | null, bottom: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_LeadingMarginSpanDrawInfo_GetEnd(drawInfo: interop.Pointer | interop.Reference<OH_ArkUI_LeadingMarginSpanDrawInfo> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_LeadingMarginSpanDrawInfo | null, end: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_LeadingMarginSpanDrawInfo_GetFirst(drawInfo: interop.Pointer | interop.Reference<OH_ArkUI_LeadingMarginSpanDrawInfo> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_LeadingMarginSpanDrawInfo | null, first: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_LeadingMarginSpanDrawInfo_GetStart(drawInfo: interop.Pointer | interop.Reference<OH_ArkUI_LeadingMarginSpanDrawInfo> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_LeadingMarginSpanDrawInfo | null, start: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_LeadingMarginSpanDrawInfo_GetTextDirection(drawInfo: interop.Pointer | interop.Reference<OH_ArkUI_LeadingMarginSpanDrawInfo> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_LeadingMarginSpanDrawInfo | null, direction: interop.Pointer | interop.Reference<ArkUI_TextDirection> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_LeadingMarginSpanDrawInfo_GetTop(drawInfo: interop.Pointer | interop.Reference<OH_ArkUI_LeadingMarginSpanDrawInfo> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_LeadingMarginSpanDrawInfo | null, top: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_LeadingMarginSpanDrawInfo_GetX(drawInfo: interop.Pointer | interop.Reference<OH_ArkUI_LeadingMarginSpanDrawInfo> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_LeadingMarginSpanDrawInfo | null, x: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_LeadingMarginSpanDrawInfo_SetBaseline(drawInfo: interop.Pointer | interop.Reference<OH_ArkUI_LeadingMarginSpanDrawInfo> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_LeadingMarginSpanDrawInfo | null, baseline: number): ArkUI_ErrorCode;

declare function OH_ArkUI_LeadingMarginSpanDrawInfo_SetBottom(drawInfo: interop.Pointer | interop.Reference<OH_ArkUI_LeadingMarginSpanDrawInfo> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_LeadingMarginSpanDrawInfo | null, bottom: number): ArkUI_ErrorCode;

declare function OH_ArkUI_LeadingMarginSpanDrawInfo_SetEnd(drawInfo: interop.Pointer | interop.Reference<OH_ArkUI_LeadingMarginSpanDrawInfo> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_LeadingMarginSpanDrawInfo | null, end: number): ArkUI_ErrorCode;

declare function OH_ArkUI_LeadingMarginSpanDrawInfo_SetFirst(drawInfo: interop.Pointer | interop.Reference<OH_ArkUI_LeadingMarginSpanDrawInfo> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_LeadingMarginSpanDrawInfo | null, first: boolean): ArkUI_ErrorCode;

declare function OH_ArkUI_LeadingMarginSpanDrawInfo_SetStart(drawInfo: interop.Pointer | interop.Reference<OH_ArkUI_LeadingMarginSpanDrawInfo> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_LeadingMarginSpanDrawInfo | null, start: number): ArkUI_ErrorCode;

declare function OH_ArkUI_LeadingMarginSpanDrawInfo_SetTextDirection(drawInfo: interop.Pointer | interop.Reference<OH_ArkUI_LeadingMarginSpanDrawInfo> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_LeadingMarginSpanDrawInfo | null, direction: ArkUI_TextDirection): ArkUI_ErrorCode;

declare function OH_ArkUI_LeadingMarginSpanDrawInfo_SetTop(drawInfo: interop.Pointer | interop.Reference<OH_ArkUI_LeadingMarginSpanDrawInfo> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_LeadingMarginSpanDrawInfo | null, top: number): ArkUI_ErrorCode;

declare function OH_ArkUI_LeadingMarginSpanDrawInfo_SetX(drawInfo: interop.Pointer | interop.Reference<OH_ArkUI_LeadingMarginSpanDrawInfo> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_LeadingMarginSpanDrawInfo | null, x: number): ArkUI_ErrorCode;

interface OH_ArkUI_LetterSpacingStyle {
}
declare var OH_ArkUI_LetterSpacingStyle: interop.StructType<OH_ArkUI_LetterSpacingStyle>;

declare function OH_ArkUI_LetterSpacingStyle_Create(): interop.Pointer | interop.Reference<OH_ArkUI_LetterSpacingStyle> | null;

declare function OH_ArkUI_LetterSpacingStyle_Destroy(letterSpacingStyle: interop.Pointer | interop.Reference<OH_ArkUI_LetterSpacingStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_LetterSpacingStyle | null): void;

declare function OH_ArkUI_LetterSpacingStyle_GetLetterSpacing(letterSpacingStyle: interop.Pointer | interop.Reference<OH_ArkUI_LetterSpacingStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_LetterSpacingStyle | null, letterSpacing: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_LetterSpacingStyle_SetLetterSpacing(letterSpacingStyle: interop.Pointer | interop.Reference<OH_ArkUI_LetterSpacingStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_LetterSpacingStyle | null, letterSpacing: number): ArkUI_ErrorCode;

declare const enum OH_ArkUI_LineBreakStrategy {

	GREEDY = 0,

	HIGH_QUALITY = 1,

	BALANCE = 2
}

interface OH_ArkUI_LineHeightStyle {
}
declare var OH_ArkUI_LineHeightStyle: interop.StructType<OH_ArkUI_LineHeightStyle>;

declare function OH_ArkUI_LineHeightStyle_Create(): interop.Pointer | interop.Reference<OH_ArkUI_LineHeightStyle> | null;

declare function OH_ArkUI_LineHeightStyle_Destroy(lineHeightStyle: interop.Pointer | interop.Reference<OH_ArkUI_LineHeightStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_LineHeightStyle | null): void;

declare function OH_ArkUI_LineHeightStyle_GetLineHeight(lineHeightStyle: interop.Pointer | interop.Reference<OH_ArkUI_LineHeightStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_LineHeightStyle | null, lineHeight: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_LineHeightStyle_SetLineHeight(lineHeightStyle: interop.Pointer | interop.Reference<OH_ArkUI_LineHeightStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_LineHeightStyle | null, lineHeight: number): ArkUI_ErrorCode;

declare function OH_ArkUI_ListChildrenMainSizeOption_Create(): interop.Pointer | interop.Reference<ArkUI_ListChildrenMainSize> | null;

declare function OH_ArkUI_ListChildrenMainSizeOption_Dispose(option: interop.Pointer | interop.Reference<ArkUI_ListChildrenMainSize> | ArrayBufferLike | ArrayBufferView | ArkUI_ListChildrenMainSize | null): void;

declare function OH_ArkUI_ListChildrenMainSizeOption_GetDefaultMainSize(option: interop.Pointer | interop.Reference<ArkUI_ListChildrenMainSize> | ArrayBufferLike | ArrayBufferView | ArkUI_ListChildrenMainSize | null): number;

declare function OH_ArkUI_ListChildrenMainSizeOption_GetMainSize(option: interop.Pointer | interop.Reference<ArkUI_ListChildrenMainSize> | ArrayBufferLike | ArrayBufferView | ArkUI_ListChildrenMainSize | null, index: number): number;

declare function OH_ArkUI_ListChildrenMainSizeOption_Resize(option: interop.Pointer | interop.Reference<ArkUI_ListChildrenMainSize> | ArrayBufferLike | ArrayBufferView | ArkUI_ListChildrenMainSize | null, totalSize: number): void;

declare function OH_ArkUI_ListChildrenMainSizeOption_SetDefaultMainSize(option: interop.Pointer | interop.Reference<ArkUI_ListChildrenMainSize> | ArrayBufferLike | ArrayBufferView | ArkUI_ListChildrenMainSize | null, defaultMainSize: number): number;

declare function OH_ArkUI_ListChildrenMainSizeOption_Splice(option: interop.Pointer | interop.Reference<ArkUI_ListChildrenMainSize> | ArrayBufferLike | ArrayBufferView | ArkUI_ListChildrenMainSize | null, index: number, deleteCount: number, addCount: number): number;

declare function OH_ArkUI_ListChildrenMainSizeOption_UpdateSize(option: interop.Pointer | interop.Reference<ArkUI_ListChildrenMainSize> | ArrayBufferLike | ArrayBufferView | ArkUI_ListChildrenMainSize | null, index: number, mainSize: number): number;

declare function OH_ArkUI_ListItemSwipeActionItem_Create(): interop.Pointer | interop.Reference<ArkUI_ListItemSwipeActionItem> | null;

declare function OH_ArkUI_ListItemSwipeActionItem_Dispose(item: interop.Pointer | interop.Reference<ArkUI_ListItemSwipeActionItem> | ArrayBufferLike | ArrayBufferView | ArkUI_ListItemSwipeActionItem | null): void;

declare function OH_ArkUI_ListItemSwipeActionItem_GetActionAreaDistance(item: interop.Pointer | interop.Reference<ArkUI_ListItemSwipeActionItem> | ArrayBufferLike | ArrayBufferView | ArkUI_ListItemSwipeActionItem | null): number;

declare function OH_ArkUI_ListItemSwipeActionItem_SetActionAreaDistance(item: interop.Pointer | interop.Reference<ArkUI_ListItemSwipeActionItem> | ArrayBufferLike | ArrayBufferView | ArkUI_ListItemSwipeActionItem | null, distance: number): void;

declare function OH_ArkUI_ListItemSwipeActionItem_SetContent(item: interop.Pointer | interop.Reference<ArkUI_ListItemSwipeActionItem> | ArrayBufferLike | ArrayBufferView | ArkUI_ListItemSwipeActionItem | null, node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null): void;

declare function OH_ArkUI_ListItemSwipeActionItem_SetOnAction(item: interop.Pointer | interop.Reference<ArkUI_ListItemSwipeActionItem> | ArrayBufferLike | ArrayBufferView | ArkUI_ListItemSwipeActionItem | null, callback: interop.FunctionReference<() => void>): void;

declare function OH_ArkUI_ListItemSwipeActionItem_SetOnActionWithUserData(item: interop.Pointer | interop.Reference<ArkUI_ListItemSwipeActionItem> | ArrayBufferLike | ArrayBufferView | ArkUI_ListItemSwipeActionItem | null, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>): void;

declare function OH_ArkUI_ListItemSwipeActionItem_SetOnEnterActionArea(item: interop.Pointer | interop.Reference<ArkUI_ListItemSwipeActionItem> | ArrayBufferLike | ArrayBufferView | ArkUI_ListItemSwipeActionItem | null, callback: interop.FunctionReference<() => void>): void;

declare function OH_ArkUI_ListItemSwipeActionItem_SetOnEnterActionAreaWithUserData(item: interop.Pointer | interop.Reference<ArkUI_ListItemSwipeActionItem> | ArrayBufferLike | ArrayBufferView | ArkUI_ListItemSwipeActionItem | null, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>): void;

declare function OH_ArkUI_ListItemSwipeActionItem_SetOnExitActionArea(item: interop.Pointer | interop.Reference<ArkUI_ListItemSwipeActionItem> | ArrayBufferLike | ArrayBufferView | ArkUI_ListItemSwipeActionItem | null, callback: interop.FunctionReference<() => void>): void;

declare function OH_ArkUI_ListItemSwipeActionItem_SetOnExitActionAreaWithUserData(item: interop.Pointer | interop.Reference<ArkUI_ListItemSwipeActionItem> | ArrayBufferLike | ArrayBufferView | ArkUI_ListItemSwipeActionItem | null, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>): void;

declare function OH_ArkUI_ListItemSwipeActionItem_SetOnStateChange(item: interop.Pointer | interop.Reference<ArkUI_ListItemSwipeActionItem> | ArrayBufferLike | ArrayBufferView | ArkUI_ListItemSwipeActionItem | null, callback: interop.FunctionReference<(p1: ArkUI_ListItemSwipeActionState) => void>): void;

declare function OH_ArkUI_ListItemSwipeActionItem_SetOnStateChangeWithUserData(item: interop.Pointer | interop.Reference<ArkUI_ListItemSwipeActionItem> | ArrayBufferLike | ArrayBufferView | ArkUI_ListItemSwipeActionItem | null, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callback: interop.FunctionReference<(p1: ArkUI_ListItemSwipeActionState, p2: interop.Pointer | interop.Reference<any> | null) => void>): void;

declare function OH_ArkUI_ListItemSwipeActionOption_Create(): interop.Pointer | interop.Reference<ArkUI_ListItemSwipeActionOption> | null;

declare function OH_ArkUI_ListItemSwipeActionOption_Dispose(option: interop.Pointer | interop.Reference<ArkUI_ListItemSwipeActionOption> | ArrayBufferLike | ArrayBufferView | ArkUI_ListItemSwipeActionOption | null): void;

declare function OH_ArkUI_ListItemSwipeActionOption_GetEdgeEffect(option: interop.Pointer | interop.Reference<ArkUI_ListItemSwipeActionOption> | ArrayBufferLike | ArrayBufferView | ArkUI_ListItemSwipeActionOption | null): number;

declare function OH_ArkUI_ListItemSwipeActionOption_SetEdgeEffect(option: interop.Pointer | interop.Reference<ArkUI_ListItemSwipeActionOption> | ArrayBufferLike | ArrayBufferView | ArkUI_ListItemSwipeActionOption | null, edgeEffect: ArkUI_ListItemSwipeEdgeEffect): void;

declare function OH_ArkUI_ListItemSwipeActionOption_SetEnd(option: interop.Pointer | interop.Reference<ArkUI_ListItemSwipeActionOption> | ArrayBufferLike | ArrayBufferView | ArkUI_ListItemSwipeActionOption | null, item: interop.Pointer | interop.Reference<ArkUI_ListItemSwipeActionItem> | ArrayBufferLike | ArrayBufferView | ArkUI_ListItemSwipeActionItem | null): void;

declare function OH_ArkUI_ListItemSwipeActionOption_SetOnOffsetChange(option: interop.Pointer | interop.Reference<ArkUI_ListItemSwipeActionOption> | ArrayBufferLike | ArrayBufferView | ArkUI_ListItemSwipeActionOption | null, callback: interop.FunctionReference<(p1: number) => void>): void;

declare function OH_ArkUI_ListItemSwipeActionOption_SetOnOffsetChangeWithUserData(option: interop.Pointer | interop.Reference<ArkUI_ListItemSwipeActionOption> | ArrayBufferLike | ArrayBufferView | ArkUI_ListItemSwipeActionOption | null, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callback: interop.FunctionReference<(p1: number, p2: interop.Pointer | interop.Reference<any> | null) => void>): void;

declare function OH_ArkUI_ListItemSwipeActionOption_SetStart(option: interop.Pointer | interop.Reference<ArkUI_ListItemSwipeActionOption> | ArrayBufferLike | ArrayBufferView | ArkUI_ListItemSwipeActionOption | null, item: interop.Pointer | interop.Reference<ArkUI_ListItemSwipeActionItem> | ArrayBufferLike | ArrayBufferView | ArkUI_ListItemSwipeActionItem | null): void;

declare function OH_ArkUI_ListItemSwipeAction_Collapse(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null): number;

declare function OH_ArkUI_ListItemSwipeAction_Expand(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, direction: ArkUI_ListItemSwipeActionDirection): number;

declare function OH_ArkUI_List_CloseAllSwipeActions(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, onFinish: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>): number;

declare function OH_ArkUI_LongPressGesture_GetAllowableMovement(recognizer: interop.Pointer | interop.Reference<ArkUI_GestureRecognizer> | ArrayBufferLike | ArrayBufferView | ArkUI_GestureRecognizer | null, allowableMovement: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_LongPressGesture_SetAllowableMovement(recognizer: interop.Pointer | interop.Reference<ArkUI_GestureRecognizer> | ArrayBufferLike | ArrayBufferView | ArkUI_GestureRecognizer | null, allowableMovement: number): ArkUI_ErrorCode;

declare function OH_ArkUI_LongPress_GetRepeatCount(event: interop.Pointer | interop.Reference<ArkUI_GestureEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_GestureEvent | null): number;

declare function OH_ArkUI_MarshallStyledStringDescriptor(buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, bufferSize: number, descriptor: interop.Pointer | interop.Reference<ArkUI_StyledString_Descriptor> | ArrayBufferLike | ArrayBufferView | ArkUI_StyledString_Descriptor | null, resultSize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_Matrix4RotationOptions_Create(): interop.Pointer | interop.Reference<ArkUI_Matrix4RotationOptions> | null;

declare function OH_ArkUI_Matrix4RotationOptions_Dispose(options: interop.Pointer | interop.Reference<ArkUI_Matrix4RotationOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_Matrix4RotationOptions | null): void;

declare function OH_ArkUI_Matrix4RotationOptions_GetAngle(options: interop.Pointer | interop.Reference<ArkUI_Matrix4RotationOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_Matrix4RotationOptions | null, angle: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_Matrix4RotationOptions_GetCenterX(options: interop.Pointer | interop.Reference<ArkUI_Matrix4RotationOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_Matrix4RotationOptions | null, centerX: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_Matrix4RotationOptions_GetCenterY(options: interop.Pointer | interop.Reference<ArkUI_Matrix4RotationOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_Matrix4RotationOptions | null, centerY: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_Matrix4RotationOptions_GetX(options: interop.Pointer | interop.Reference<ArkUI_Matrix4RotationOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_Matrix4RotationOptions | null, x: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_Matrix4RotationOptions_GetY(options: interop.Pointer | interop.Reference<ArkUI_Matrix4RotationOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_Matrix4RotationOptions | null, y: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_Matrix4RotationOptions_GetZ(options: interop.Pointer | interop.Reference<ArkUI_Matrix4RotationOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_Matrix4RotationOptions | null, z: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_Matrix4RotationOptions_SetAngle(options: interop.Pointer | interop.Reference<ArkUI_Matrix4RotationOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_Matrix4RotationOptions | null, angle: number): ArkUI_ErrorCode;

declare function OH_ArkUI_Matrix4RotationOptions_SetCenterX(options: interop.Pointer | interop.Reference<ArkUI_Matrix4RotationOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_Matrix4RotationOptions | null, centerX: number): ArkUI_ErrorCode;

declare function OH_ArkUI_Matrix4RotationOptions_SetCenterY(options: interop.Pointer | interop.Reference<ArkUI_Matrix4RotationOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_Matrix4RotationOptions | null, centerY: number): ArkUI_ErrorCode;

declare function OH_ArkUI_Matrix4RotationOptions_SetX(options: interop.Pointer | interop.Reference<ArkUI_Matrix4RotationOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_Matrix4RotationOptions | null, x: number): ArkUI_ErrorCode;

declare function OH_ArkUI_Matrix4RotationOptions_SetY(options: interop.Pointer | interop.Reference<ArkUI_Matrix4RotationOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_Matrix4RotationOptions | null, y: number): ArkUI_ErrorCode;

declare function OH_ArkUI_Matrix4RotationOptions_SetZ(options: interop.Pointer | interop.Reference<ArkUI_Matrix4RotationOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_Matrix4RotationOptions | null, z: number): ArkUI_ErrorCode;

declare function OH_ArkUI_Matrix4ScaleOptions_Create(): interop.Pointer | interop.Reference<ArkUI_Matrix4ScaleOptions> | null;

declare function OH_ArkUI_Matrix4ScaleOptions_Dispose(options: interop.Pointer | interop.Reference<ArkUI_Matrix4ScaleOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_Matrix4ScaleOptions | null): void;

declare function OH_ArkUI_Matrix4ScaleOptions_GetCenterX(options: interop.Pointer | interop.Reference<ArkUI_Matrix4ScaleOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_Matrix4ScaleOptions | null, centerX: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_Matrix4ScaleOptions_GetCenterY(options: interop.Pointer | interop.Reference<ArkUI_Matrix4ScaleOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_Matrix4ScaleOptions | null, centerY: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_Matrix4ScaleOptions_GetX(options: interop.Pointer | interop.Reference<ArkUI_Matrix4ScaleOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_Matrix4ScaleOptions | null, scaleX: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_Matrix4ScaleOptions_GetY(options: interop.Pointer | interop.Reference<ArkUI_Matrix4ScaleOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_Matrix4ScaleOptions | null, scaleY: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_Matrix4ScaleOptions_GetZ(options: interop.Pointer | interop.Reference<ArkUI_Matrix4ScaleOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_Matrix4ScaleOptions | null, scaleZ: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_Matrix4ScaleOptions_SetCenterX(options: interop.Pointer | interop.Reference<ArkUI_Matrix4ScaleOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_Matrix4ScaleOptions | null, centerX: number): ArkUI_ErrorCode;

declare function OH_ArkUI_Matrix4ScaleOptions_SetCenterY(options: interop.Pointer | interop.Reference<ArkUI_Matrix4ScaleOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_Matrix4ScaleOptions | null, centerY: number): ArkUI_ErrorCode;

declare function OH_ArkUI_Matrix4ScaleOptions_SetX(options: interop.Pointer | interop.Reference<ArkUI_Matrix4ScaleOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_Matrix4ScaleOptions | null, scaleX: number): ArkUI_ErrorCode;

declare function OH_ArkUI_Matrix4ScaleOptions_SetY(options: interop.Pointer | interop.Reference<ArkUI_Matrix4ScaleOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_Matrix4ScaleOptions | null, scaleY: number): ArkUI_ErrorCode;

declare function OH_ArkUI_Matrix4ScaleOptions_SetZ(options: interop.Pointer | interop.Reference<ArkUI_Matrix4ScaleOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_Matrix4ScaleOptions | null, scaleZ: number): ArkUI_ErrorCode;

declare function OH_ArkUI_Matrix4TranslationOptions_Create(): interop.Pointer | interop.Reference<ArkUI_Matrix4TranslationOptions> | null;

declare function OH_ArkUI_Matrix4TranslationOptions_Dispose(options: interop.Pointer | interop.Reference<ArkUI_Matrix4TranslationOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_Matrix4TranslationOptions | null): void;

declare function OH_ArkUI_Matrix4TranslationOptions_GetX(options: interop.Pointer | interop.Reference<ArkUI_Matrix4TranslationOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_Matrix4TranslationOptions | null, x: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_Matrix4TranslationOptions_GetY(options: interop.Pointer | interop.Reference<ArkUI_Matrix4TranslationOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_Matrix4TranslationOptions | null, y: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_Matrix4TranslationOptions_GetZ(options: interop.Pointer | interop.Reference<ArkUI_Matrix4TranslationOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_Matrix4TranslationOptions | null, z: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_Matrix4TranslationOptions_SetX(options: interop.Pointer | interop.Reference<ArkUI_Matrix4TranslationOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_Matrix4TranslationOptions | null, x: number): ArkUI_ErrorCode;

declare function OH_ArkUI_Matrix4TranslationOptions_SetY(options: interop.Pointer | interop.Reference<ArkUI_Matrix4TranslationOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_Matrix4TranslationOptions | null, y: number): ArkUI_ErrorCode;

declare function OH_ArkUI_Matrix4TranslationOptions_SetZ(options: interop.Pointer | interop.Reference<ArkUI_Matrix4TranslationOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_Matrix4TranslationOptions | null, z: number): ArkUI_ErrorCode;

declare function OH_ArkUI_Matrix4_Combine(oriMatrix: interop.Pointer | interop.Reference<ArkUI_Matrix4> | ArrayBufferLike | ArrayBufferView | ArkUI_Matrix4 | null, anotherMatrix: interop.Pointer | interop.Reference<ArkUI_Matrix4> | ArrayBufferLike | ArrayBufferView | ArkUI_Matrix4 | null): ArkUI_ErrorCode;

declare function OH_ArkUI_Matrix4_Copy(matrix: interop.Pointer | interop.Reference<ArkUI_Matrix4> | ArrayBufferLike | ArrayBufferView | ArkUI_Matrix4 | null): interop.Pointer | interop.Reference<ArkUI_Matrix4> | null;

declare function OH_ArkUI_Matrix4_CreateByElements(elements: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<ArkUI_Matrix4> | null;

declare function OH_ArkUI_Matrix4_CreateIdentity(): interop.Pointer | interop.Reference<ArkUI_Matrix4> | null;

declare function OH_ArkUI_Matrix4_Dispose(matrix: interop.Pointer | interop.Reference<ArkUI_Matrix4> | ArrayBufferLike | ArrayBufferView | ArkUI_Matrix4 | null): void;

declare function OH_ArkUI_Matrix4_GetElements(matrix: interop.Pointer | interop.Reference<ArkUI_Matrix4> | ArrayBufferLike | ArrayBufferView | ArkUI_Matrix4 | null, result: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_Matrix4_Invert(matrix: interop.Pointer | interop.Reference<ArkUI_Matrix4> | ArrayBufferLike | ArrayBufferView | ArkUI_Matrix4 | null): ArkUI_ErrorCode;

declare function OH_ArkUI_Matrix4_Rotate(matrix: interop.Pointer | interop.Reference<ArkUI_Matrix4> | ArrayBufferLike | ArrayBufferView | ArkUI_Matrix4 | null, rotate: interop.Pointer | interop.Reference<ArkUI_Matrix4RotationOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_Matrix4RotationOptions | null): ArkUI_ErrorCode;

declare function OH_ArkUI_Matrix4_Scale(matrix: interop.Pointer | interop.Reference<ArkUI_Matrix4> | ArrayBufferLike | ArrayBufferView | ArkUI_Matrix4 | null, scale: interop.Pointer | interop.Reference<ArkUI_Matrix4ScaleOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_Matrix4ScaleOptions | null): ArkUI_ErrorCode;

declare function OH_ArkUI_Matrix4_SetPolyToPoly(matrix: interop.Pointer | interop.Reference<ArkUI_Matrix4> | ArrayBufferLike | ArrayBufferView | ArkUI_Matrix4 | null, src: interop.Pointer | interop.Reference<ArkUI_PointF> | ArrayBufferLike | ArrayBufferView | ArkUI_PointF | null, dst: interop.Pointer | interop.Reference<ArkUI_PointF> | ArrayBufferLike | ArrayBufferView | ArkUI_PointF | null, pointCount: number): ArkUI_ErrorCode;

declare function OH_ArkUI_Matrix4_Skew(matrix: interop.Pointer | interop.Reference<ArkUI_Matrix4> | ArrayBufferLike | ArrayBufferView | ArkUI_Matrix4 | null, skewX: number, skewY: number): ArkUI_ErrorCode;

declare function OH_ArkUI_Matrix4_TransformPoint(matrix: interop.Pointer | interop.Reference<ArkUI_Matrix4> | ArrayBufferLike | ArrayBufferView | ArkUI_Matrix4 | null, oriPoint: interop.Pointer | interop.Reference<ArkUI_PointF> | ArrayBufferLike | ArrayBufferView | ArkUI_PointF | null, result: interop.Pointer | interop.Reference<ArkUI_PointF> | ArrayBufferLike | ArrayBufferView | ArkUI_PointF | null): ArkUI_ErrorCode;

declare function OH_ArkUI_Matrix4_Translate(matrix: interop.Pointer | interop.Reference<ArkUI_Matrix4> | ArrayBufferLike | ArrayBufferView | ArkUI_Matrix4 | null, translate: interop.Pointer | interop.Reference<ArkUI_Matrix4TranslationOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_Matrix4TranslationOptions | null): ArkUI_ErrorCode;

declare function OH_ArkUI_MotionPathOptions_Create(): interop.Pointer | interop.Reference<ArkUI_MotionPathOptions> | null;

declare function OH_ArkUI_MotionPathOptions_Dispose(options: interop.Pointer | interop.Reference<ArkUI_MotionPathOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_MotionPathOptions | null): void;

declare function OH_ArkUI_MotionPathOptions_GetFrom(options: interop.Pointer | interop.Reference<ArkUI_MotionPathOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_MotionPathOptions | null, from: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_MotionPathOptions_GetPath(options: interop.Pointer | interop.Reference<ArkUI_MotionPathOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_MotionPathOptions | null, svgPathBuffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, bufferSize: number, writeLength: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_MotionPathOptions_GetRotatable(options: interop.Pointer | interop.Reference<ArkUI_MotionPathOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_MotionPathOptions | null, rotatable: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_MotionPathOptions_GetTo(options: interop.Pointer | interop.Reference<ArkUI_MotionPathOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_MotionPathOptions | null, to: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_MotionPathOptions_SetFrom(options: interop.Pointer | interop.Reference<ArkUI_MotionPathOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_MotionPathOptions | null, from: number): ArkUI_ErrorCode;

declare function OH_ArkUI_MotionPathOptions_SetPath(options: interop.Pointer | interop.Reference<ArkUI_MotionPathOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_MotionPathOptions | null, svgPath: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_MotionPathOptions_SetRotatable(options: interop.Pointer | interop.Reference<ArkUI_MotionPathOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_MotionPathOptions | null, rotatable: boolean): ArkUI_ErrorCode;

declare function OH_ArkUI_MotionPathOptions_SetTo(options: interop.Pointer | interop.Reference<ArkUI_MotionPathOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_MotionPathOptions | null, to: number): ArkUI_ErrorCode;

declare function OH_ArkUI_MouseEvent_GetMouseAction(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null): number;

declare function OH_ArkUI_MouseEvent_GetMouseButton(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null): number;

declare function OH_ArkUI_MouseEvent_GetPressedButtons(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, pressedButtons: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, length: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_MouseEvent_GetRawDeltaX(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null): number;

declare function OH_ArkUI_MouseEvent_GetRawDeltaY(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null): number;

declare function OH_ArkUI_NativeModule_AdoptChild(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, child: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null): number;

declare function OH_ArkUI_NativeModule_AtomicServiceMenuBarSetVisible(uiContext: interop.Pointer | interop.Reference<ArkUI_Context> | ArrayBufferLike | ArrayBufferView | ArkUI_Context | null, visible: boolean): number;

declare function OH_ArkUI_NativeModule_ConvertPositionFromWindow(targetNode: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, windowPosition: ArkUI_IntOffset, localPosition: interop.Pointer | interop.Reference<ArkUI_IntOffset> | ArrayBufferLike | ArrayBufferView | ArkUI_IntOffset | null): number;

declare function OH_ArkUI_NativeModule_ConvertPositionToWindow(currentNode: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, localPosition: ArkUI_IntOffset, windowPosition: interop.Pointer | interop.Reference<ArkUI_IntOffset> | ArrayBufferLike | ArrayBufferView | ArkUI_IntOffset | null): number;

declare function OH_ArkUI_NativeModule_GetNativeAccessibilityProvider(node: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<ArkUI_Node> | null> | ArrayBufferLike | ArrayBufferView | null, provider: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<ArkUI_AccessibilityProvider> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_NativeModule_GetPageRootNodeHandleByContext(context: interop.Pointer | interop.Reference<ArkUI_Context> | ArrayBufferLike | ArrayBufferView | ArkUI_Context | null, rootNode: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<ArkUI_Node> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_NativeModule_InvalidateAttributes(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null): number;

declare function OH_ArkUI_NativeModule_IsInRenderState(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, isInRenderState: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_NativeModule_RegisterCommonEvent(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, eventType: ArkUI_NodeEventType, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NodeEvent> | null) => void>): number;

declare function OH_ArkUI_NativeModule_RegisterCommonVisibleAreaApproximateChangeEvent(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, ratios: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, size: number, expectedUpdateInterval: number, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NodeEvent> | null) => void>): number;

declare function OH_ArkUI_NativeModule_RemoveAdoptedChild(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, child: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null): number;

declare function OH_ArkUI_NativeModule_UnregisterCommonEvent(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, eventType: ArkUI_NodeEventType): number;

declare function OH_ArkUI_NativeModule_UnregisterCommonVisibleAreaApproximateChangeEvent(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null): number;

declare function OH_ArkUI_NodeAdapterEvent_GetHostNode(event: interop.Pointer | interop.Reference<ArkUI_NodeAdapterEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeAdapterEvent | null): interop.Pointer | interop.Reference<ArkUI_Node> | null;

declare function OH_ArkUI_NodeAdapterEvent_GetItemIndex(event: interop.Pointer | interop.Reference<ArkUI_NodeAdapterEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeAdapterEvent | null): number;

declare function OH_ArkUI_NodeAdapterEvent_GetRemovedNode(event: interop.Pointer | interop.Reference<ArkUI_NodeAdapterEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeAdapterEvent | null): interop.Pointer | interop.Reference<ArkUI_Node> | null;

declare function OH_ArkUI_NodeAdapterEvent_GetType(event: interop.Pointer | interop.Reference<ArkUI_NodeAdapterEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeAdapterEvent | null): ArkUI_NodeAdapterEventType;

declare function OH_ArkUI_NodeAdapterEvent_GetUserData(event: interop.Pointer | interop.Reference<ArkUI_NodeAdapterEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeAdapterEvent | null): interop.Pointer | interop.Reference<any> | null;

declare function OH_ArkUI_NodeAdapterEvent_SetItem(event: interop.Pointer | interop.Reference<ArkUI_NodeAdapterEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeAdapterEvent | null, node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null): number;

declare function OH_ArkUI_NodeAdapterEvent_SetNodeId(event: interop.Pointer | interop.Reference<ArkUI_NodeAdapterEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeAdapterEvent | null, id: number): number;

declare function OH_ArkUI_NodeAdapter_Create(): interop.Pointer | interop.Reference<ArkUI_NodeAdapter> | null;

declare function OH_ArkUI_NodeAdapter_Dispose(handle: interop.Pointer | interop.Reference<ArkUI_NodeAdapter> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeAdapter | null): void;

declare function OH_ArkUI_NodeAdapter_GetAllItems(handle: interop.Pointer | interop.Reference<ArkUI_NodeAdapter> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeAdapter | null, items: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<ArkUI_Node> | null> | null> | ArrayBufferLike | ArrayBufferView | null, size: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_NodeAdapter_GetTotalNodeCount(handle: interop.Pointer | interop.Reference<ArkUI_NodeAdapter> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeAdapter | null): number;

declare function OH_ArkUI_NodeAdapter_InsertItem(handle: interop.Pointer | interop.Reference<ArkUI_NodeAdapter> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeAdapter | null, startPosition: number, itemCount: number): number;

declare function OH_ArkUI_NodeAdapter_MoveItem(handle: interop.Pointer | interop.Reference<ArkUI_NodeAdapter> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeAdapter | null, from: number, to: number): number;

declare function OH_ArkUI_NodeAdapter_RegisterEventReceiver(handle: interop.Pointer | interop.Reference<ArkUI_NodeAdapter> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeAdapter | null, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, receiver: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NodeAdapterEvent> | null) => void>): number;

declare function OH_ArkUI_NodeAdapter_ReloadAllItems(handle: interop.Pointer | interop.Reference<ArkUI_NodeAdapter> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeAdapter | null): number;

declare function OH_ArkUI_NodeAdapter_ReloadItem(handle: interop.Pointer | interop.Reference<ArkUI_NodeAdapter> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeAdapter | null, startPosition: number, itemCount: number): number;

declare function OH_ArkUI_NodeAdapter_RemoveItem(handle: interop.Pointer | interop.Reference<ArkUI_NodeAdapter> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeAdapter | null, startPosition: number, itemCount: number): number;

declare function OH_ArkUI_NodeAdapter_SetTotalNodeCount(handle: interop.Pointer | interop.Reference<ArkUI_NodeAdapter> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeAdapter | null, size: number): number;

declare function OH_ArkUI_NodeAdapter_UnregisterEventReceiver(handle: interop.Pointer | interop.Reference<ArkUI_NodeAdapter> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeAdapter | null): void;

declare function OH_ArkUI_NodeContentEvent_GetEventType(event: interop.Pointer | interop.Reference<ArkUI_NodeContentEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeContentEvent | null): ArkUI_NodeContentEventType;

declare function OH_ArkUI_NodeContentEvent_GetNodeContentHandle(event: interop.Pointer | interop.Reference<ArkUI_NodeContentEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeContentEvent | null): interop.Pointer | interop.Reference<ArkUI_NodeContent> | null;

declare function OH_ArkUI_NodeContent_AddNode(content: interop.Pointer | interop.Reference<ArkUI_NodeContent> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeContent | null, node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null): number;

declare function OH_ArkUI_NodeContent_GetUserData(content: interop.Pointer | interop.Reference<ArkUI_NodeContent> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeContent | null): interop.Pointer | interop.Reference<any> | null;

declare function OH_ArkUI_NodeContent_InsertNode(content: interop.Pointer | interop.Reference<ArkUI_NodeContent> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeContent | null, node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, position: number): number;

declare function OH_ArkUI_NodeContent_RegisterCallback(content: interop.Pointer | interop.Reference<ArkUI_NodeContent> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeContent | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_NodeContentEvent> | null) => void>): number;

declare function OH_ArkUI_NodeContent_RemoveNode(content: interop.Pointer | interop.Reference<ArkUI_NodeContent> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeContent | null, node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null): number;

declare function OH_ArkUI_NodeContent_SetUserData(content: interop.Pointer | interop.Reference<ArkUI_NodeContent> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeContent | null, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_NodeCustomEvent_GetCustomSpanDrawInfo(event: interop.Pointer | interop.Reference<ArkUI_NodeCustomEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeCustomEvent | null, info: interop.Pointer | interop.Reference<ArkUI_CustomSpanDrawInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_CustomSpanDrawInfo | null): number;

declare function OH_ArkUI_NodeCustomEvent_GetCustomSpanMeasureInfo(event: interop.Pointer | interop.Reference<ArkUI_NodeCustomEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeCustomEvent | null, info: interop.Pointer | interop.Reference<ArkUI_CustomSpanMeasureInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_CustomSpanMeasureInfo | null): number;

declare function OH_ArkUI_NodeCustomEvent_GetDrawContextInDraw(event: interop.Pointer | interop.Reference<ArkUI_NodeCustomEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeCustomEvent | null): interop.Pointer | interop.Reference<ArkUI_DrawContext> | null;

declare function OH_ArkUI_NodeCustomEvent_GetEventTargetId(event: interop.Pointer | interop.Reference<ArkUI_NodeCustomEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeCustomEvent | null): number;

declare function OH_ArkUI_NodeCustomEvent_GetEventType(event: interop.Pointer | interop.Reference<ArkUI_NodeCustomEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeCustomEvent | null): ArkUI_NodeCustomEventType;

declare function OH_ArkUI_NodeCustomEvent_GetLayoutConstraintInMeasure(event: interop.Pointer | interop.Reference<ArkUI_NodeCustomEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeCustomEvent | null): interop.Pointer | interop.Reference<ArkUI_LayoutConstraint> | null;

declare function OH_ArkUI_NodeCustomEvent_GetNodeHandle(event: interop.Pointer | interop.Reference<ArkUI_NodeCustomEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeCustomEvent | null): interop.Pointer | interop.Reference<ArkUI_Node> | null;

declare function OH_ArkUI_NodeCustomEvent_GetPositionInLayout(event: interop.Pointer | interop.Reference<ArkUI_NodeCustomEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeCustomEvent | null): ArkUI_IntOffset;

declare function OH_ArkUI_NodeCustomEvent_GetUserData(event: interop.Pointer | interop.Reference<ArkUI_NodeCustomEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeCustomEvent | null): interop.Pointer | interop.Reference<any> | null;

declare function OH_ArkUI_NodeCustomEvent_SetCustomSpanMetrics(event: interop.Pointer | interop.Reference<ArkUI_NodeCustomEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeCustomEvent | null, metrics: interop.Pointer | interop.Reference<ArkUI_CustomSpanMetrics> | ArrayBufferLike | ArrayBufferView | ArkUI_CustomSpanMetrics | null): number;

declare function OH_ArkUI_NodeEvent_GetDragEvent(nodeEvent: interop.Pointer | interop.Reference<ArkUI_NodeEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeEvent | null): interop.Pointer | interop.Reference<ArkUI_DragEvent> | null;

declare function OH_ArkUI_NodeEvent_GetEventType(event: interop.Pointer | interop.Reference<ArkUI_NodeEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeEvent | null): ArkUI_NodeEventType;

declare function OH_ArkUI_NodeEvent_GetInputEvent(event: interop.Pointer | interop.Reference<ArkUI_NodeEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeEvent | null): interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | null;

declare function OH_ArkUI_NodeEvent_GetNodeComponentEvent(event: interop.Pointer | interop.Reference<ArkUI_NodeEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeEvent | null): interop.Pointer | interop.Reference<ArkUI_NodeComponentEvent> | null;

declare function OH_ArkUI_NodeEvent_GetNodeHandle(event: interop.Pointer | interop.Reference<ArkUI_NodeEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeEvent | null): interop.Pointer | interop.Reference<ArkUI_Node> | null;

declare function OH_ArkUI_NodeEvent_GetNumberValue(event: interop.Pointer | interop.Reference<ArkUI_NodeEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeEvent | null, index: number, value: interop.Pointer | interop.Reference<ArkUI_NumberValue> | ArrayBufferLike | ArrayBufferView | ArkUI_NumberValue | null): number;

declare function OH_ArkUI_NodeEvent_GetPreDragStatus(nodeEvent: interop.Pointer | interop.Reference<ArkUI_NodeEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeEvent | null): ArkUI_PreDragStatus;

declare function OH_ArkUI_NodeEvent_GetStringAsyncEvent(event: interop.Pointer | interop.Reference<ArkUI_NodeEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeEvent | null): interop.Pointer | interop.Reference<ArkUI_StringAsyncEvent> | null;

declare function OH_ArkUI_NodeEvent_GetStringValue(event: interop.Pointer | interop.Reference<ArkUI_NodeEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeEvent | null, index: number, string: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, stringSize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_NodeEvent_GetTargetId(event: interop.Pointer | interop.Reference<ArkUI_NodeEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeEvent | null): number;

declare function OH_ArkUI_NodeEvent_GetTextChangeEvent(event: interop.Pointer | interop.Reference<ArkUI_NodeEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeEvent | null): interop.Pointer | interop.Reference<ArkUI_TextChangeEvent> | null;

declare function OH_ArkUI_NodeEvent_GetTextEditorOnWillChangeEvent(event: interop.Pointer | interop.Reference<ArkUI_NodeEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeEvent | null): interop.Pointer | interop.Reference<OH_ArkUI_TextEditorChangeEvent> | null;

declare function OH_ArkUI_NodeEvent_GetTouchTestInfo(nodeEvent: interop.Pointer | interop.Reference<ArkUI_NodeEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeEvent | null): interop.Pointer | interop.Reference<ArkUI_TouchTestInfo> | null;

declare function OH_ArkUI_NodeEvent_GetUserData(event: interop.Pointer | interop.Reference<ArkUI_NodeEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeEvent | null): interop.Pointer | interop.Reference<any> | null;

declare function OH_ArkUI_NodeEvent_SetReturnNumberValue(event: interop.Pointer | interop.Reference<ArkUI_NodeEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeEvent | null, value: interop.Pointer | interop.Reference<ArkUI_NumberValue> | ArrayBufferLike | ArrayBufferView | ArkUI_NumberValue | null, size: number): number;

declare function OH_ArkUI_NodeUtils_AddCustomProperty(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function OH_ArkUI_NodeUtils_GetActiveChildrenInfo(head: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, handle: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<ArkUI_ActiveChildrenInfo> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_NodeUtils_GetAttachedNodeHandleById(id: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, node: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<ArkUI_Node> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_NodeUtils_GetChildWithExpandMode(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, position: number, subnode: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<ArkUI_Node> | null> | ArrayBufferLike | ArrayBufferView | null, expandMode: number): number;

declare function OH_ArkUI_NodeUtils_GetCrossLanguageOption(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, option: interop.Pointer | interop.Reference<ArkUI_CrossLanguageOption> | ArrayBufferLike | ArrayBufferView | ArkUI_CrossLanguageOption | null): number;

declare function OH_ArkUI_NodeUtils_GetCurrentPageRootNode(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null): interop.Pointer | interop.Reference<ArkUI_Node> | null;

declare function OH_ArkUI_NodeUtils_GetCustomProperty(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, handle: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<ArkUI_CustomProperty> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_NodeUtils_GetFirstChildIndexWithoutExpand(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, index: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_NodeUtils_GetLastChildIndexWithoutExpand(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, index: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_NodeUtils_GetLayoutPosition(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, localOffset: interop.Pointer | interop.Reference<ArkUI_IntOffset> | ArrayBufferLike | ArrayBufferView | ArkUI_IntOffset | null): number;

declare function OH_ArkUI_NodeUtils_GetLayoutPositionInGlobalDisplay(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, offset: interop.Pointer | interop.Reference<ArkUI_IntOffset> | ArrayBufferLike | ArrayBufferView | ArkUI_IntOffset | null): number;

declare function OH_ArkUI_NodeUtils_GetLayoutPositionInScreen(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, screenOffset: interop.Pointer | interop.Reference<ArkUI_IntOffset> | ArrayBufferLike | ArrayBufferView | ArkUI_IntOffset | null): number;

declare function OH_ArkUI_NodeUtils_GetLayoutPositionInWindow(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, globalOffset: interop.Pointer | interop.Reference<ArkUI_IntOffset> | ArrayBufferLike | ArrayBufferView | ArkUI_IntOffset | null): number;

declare function OH_ArkUI_NodeUtils_GetLayoutSize(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, size: interop.Pointer | interop.Reference<ArkUI_IntSize> | ArrayBufferLike | ArrayBufferView | ArkUI_IntSize | null): number;

declare function OH_ArkUI_NodeUtils_GetNodeHandleByUniqueId(uniqueId: number, node: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<ArkUI_Node> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_NodeUtils_GetNodeType(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null): number;

declare function OH_ArkUI_NodeUtils_GetNodeUniqueId(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, uniqueId: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_NodeUtils_GetParentInPageTree(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null): interop.Pointer | interop.Reference<ArkUI_Node> | null;

declare function OH_ArkUI_NodeUtils_GetPositionToParent(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, globalOffset: interop.Pointer | interop.Reference<ArkUI_IntOffset> | ArrayBufferLike | ArrayBufferView | ArkUI_IntOffset | null): number;

declare function OH_ArkUI_NodeUtils_GetPositionWithTranslateInScreen(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, translateOffset: interop.Pointer | interop.Reference<ArkUI_IntOffset> | ArrayBufferLike | ArrayBufferView | ArkUI_IntOffset | null): number;

declare function OH_ArkUI_NodeUtils_GetPositionWithTranslateInWindow(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, translateOffset: interop.Pointer | interop.Reference<ArkUI_IntOffset> | ArrayBufferLike | ArrayBufferView | ArkUI_IntOffset | null): number;

declare function OH_ArkUI_NodeUtils_GetWindowInfo(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, info: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<ArkUI_HostWindowInfo> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_NodeUtils_IsCreatedByNDK(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null): boolean;

declare function OH_ArkUI_NodeUtils_MoveTo(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, target_parent: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, index: number): number;

declare function OH_ArkUI_NodeUtils_RemoveCustomProperty(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function OH_ArkUI_NodeUtils_SetCrossLanguageOption(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, option: interop.Pointer | interop.Reference<ArkUI_CrossLanguageOption> | ArrayBufferLike | ArrayBufferView | ArkUI_CrossLanguageOption | null): number;

declare function OH_ArkUI_NotifyArkTSEnvDestroy(env: interop.Pointer | interop.Reference<napi_env__> | ArrayBufferLike | ArrayBufferView | napi_env__ | null): void;

declare function OH_ArkUI_NotifyDisableDefaultDropAnimation(requestIdentity: number, disable: boolean): number;

declare function OH_ArkUI_NotifyDragEndPendingDone(requestIdentify: number): number;

declare function OH_ArkUI_NotifyDragResult(requestIdentify: number, result: ArkUI_DragResult): number;

declare function OH_ArkUI_NotifySuggestedDropOperation(requestIdentity: number, operation: ArkUI_DropOperation): number;

declare function OH_ArkUI_PanGesture_GetDistanceByToolType(recognizer: interop.Pointer | interop.Reference<ArkUI_GestureRecognizer> | ArrayBufferLike | ArrayBufferView | ArkUI_GestureRecognizer | null, toolType: number, distance: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_PanGesture_GetOffsetX(event: interop.Pointer | interop.Reference<ArkUI_GestureEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_GestureEvent | null): number;

declare function OH_ArkUI_PanGesture_GetOffsetY(event: interop.Pointer | interop.Reference<ArkUI_GestureEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_GestureEvent | null): number;

declare function OH_ArkUI_PanGesture_GetVelocity(event: interop.Pointer | interop.Reference<ArkUI_GestureEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_GestureEvent | null): number;

declare function OH_ArkUI_PanGesture_GetVelocityX(event: interop.Pointer | interop.Reference<ArkUI_GestureEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_GestureEvent | null): number;

declare function OH_ArkUI_PanGesture_GetVelocityY(event: interop.Pointer | interop.Reference<ArkUI_GestureEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_GestureEvent | null): number;

declare function OH_ArkUI_PanGesture_SetDistanceMap(recognizer: interop.Pointer | interop.Reference<ArkUI_GestureRecognizer> | ArrayBufferLike | ArrayBufferView | ArkUI_GestureRecognizer | null, size: number, toolTypeArray: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, distanceArray: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

interface OH_ArkUI_ParagraphStyle {
}
declare var OH_ArkUI_ParagraphStyle: interop.StructType<OH_ArkUI_ParagraphStyle>;

declare function OH_ArkUI_ParagraphStyle_Create(): interop.Pointer | interop.Reference<OH_ArkUI_ParagraphStyle> | null;

declare function OH_ArkUI_ParagraphStyle_Destroy(paragraphStyle: interop.Pointer | interop.Reference<OH_ArkUI_ParagraphStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ParagraphStyle | null): void;

declare function OH_ArkUI_ParagraphStyle_GetLeadingMarginHeight(paragraphStyle: interop.Pointer | interop.Reference<OH_ArkUI_ParagraphStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ParagraphStyle | null, height: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_ParagraphStyle_GetLeadingMarginPixelMap(paragraphStyle: interop.Pointer | interop.Reference<OH_ArkUI_ParagraphStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ParagraphStyle | null, pixelmap: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_PixelmapNative> | null> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_ParagraphStyle_GetLeadingMarginWidth(paragraphStyle: interop.Pointer | interop.Reference<OH_ArkUI_ParagraphStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ParagraphStyle | null, width: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_ParagraphStyle_GetMaxLines(paragraphStyle: interop.Pointer | interop.Reference<OH_ArkUI_ParagraphStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ParagraphStyle | null, maxLines: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_ParagraphStyle_GetOverflow(paragraphStyle: interop.Pointer | interop.Reference<OH_ArkUI_ParagraphStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ParagraphStyle | null, overflow: interop.Pointer | interop.Reference<ArkUI_TextOverflow> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_ParagraphStyle_GetParagraphSpacing(paragraphStyle: interop.Pointer | interop.Reference<OH_ArkUI_ParagraphStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ParagraphStyle | null, paragraphSpacing: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_ParagraphStyle_GetTextAlign(paragraphStyle: interop.Pointer | interop.Reference<OH_ArkUI_ParagraphStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ParagraphStyle | null, align: interop.Pointer | interop.Reference<ArkUI_TextAlignment> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_ParagraphStyle_GetTextDirection(paragraphStyle: interop.Pointer | interop.Reference<OH_ArkUI_ParagraphStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ParagraphStyle | null, textDirection: interop.Pointer | interop.Reference<ArkUI_TextDirection> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_ParagraphStyle_GetTextIndent(paragraphStyle: interop.Pointer | interop.Reference<OH_ArkUI_ParagraphStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ParagraphStyle | null, textIndent: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_ParagraphStyle_GetTextVerticalAlign(paragraphStyle: interop.Pointer | interop.Reference<OH_ArkUI_ParagraphStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ParagraphStyle | null, verticalAlignment: interop.Pointer | interop.Reference<ArkUI_TextVerticalAlignment> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_ParagraphStyle_GetWordBreak(paragraphStyle: interop.Pointer | interop.Reference<OH_ArkUI_ParagraphStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ParagraphStyle | null, wordBreak: interop.Pointer | interop.Reference<ArkUI_WordBreak> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_ParagraphStyle_RegisterOnDrawLeadingMarginCallback(paragraphStyle: interop.Pointer | interop.Reference<OH_ArkUI_ParagraphStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ParagraphStyle | null, onDraw: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_DrawContext> | null, p2: interop.Pointer | interop.Reference<OH_ArkUI_LeadingMarginSpanDrawInfo> | null) => void>): ArkUI_ErrorCode;

declare function OH_ArkUI_ParagraphStyle_RegisterOnGetLeadingMarginCallback(paragraphStyle: interop.Pointer | interop.Reference<OH_ArkUI_ParagraphStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ParagraphStyle | null, leadingMargin: interop.FunctionReference<() => number>): ArkUI_ErrorCode;

declare function OH_ArkUI_ParagraphStyle_SetLeadingMarginHeight(paragraphStyle: interop.Pointer | interop.Reference<OH_ArkUI_ParagraphStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ParagraphStyle | null, height: number): ArkUI_ErrorCode;

declare function OH_ArkUI_ParagraphStyle_SetLeadingMarginPixelMap(paragraphStyle: interop.Pointer | interop.Reference<OH_ArkUI_ParagraphStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ParagraphStyle | null, pixelmap: interop.Pointer | interop.Reference<OH_PixelmapNative> | ArrayBufferLike | ArrayBufferView | OH_PixelmapNative | null): ArkUI_ErrorCode;

declare function OH_ArkUI_ParagraphStyle_SetLeadingMarginWidth(paragraphStyle: interop.Pointer | interop.Reference<OH_ArkUI_ParagraphStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ParagraphStyle | null, width: number): ArkUI_ErrorCode;

declare function OH_ArkUI_ParagraphStyle_SetMaxLines(paragraphStyle: interop.Pointer | interop.Reference<OH_ArkUI_ParagraphStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ParagraphStyle | null, maxLines: number): ArkUI_ErrorCode;

declare function OH_ArkUI_ParagraphStyle_SetOverflow(paragraphStyle: interop.Pointer | interop.Reference<OH_ArkUI_ParagraphStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ParagraphStyle | null, overflow: ArkUI_TextOverflow): ArkUI_ErrorCode;

declare function OH_ArkUI_ParagraphStyle_SetParagraphSpacing(paragraphStyle: interop.Pointer | interop.Reference<OH_ArkUI_ParagraphStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ParagraphStyle | null, paragraphSpacing: number): ArkUI_ErrorCode;

declare function OH_ArkUI_ParagraphStyle_SetTextAlign(paragraphStyle: interop.Pointer | interop.Reference<OH_ArkUI_ParagraphStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ParagraphStyle | null, align: ArkUI_TextAlignment): ArkUI_ErrorCode;

declare function OH_ArkUI_ParagraphStyle_SetTextDirection(paragraphStyle: interop.Pointer | interop.Reference<OH_ArkUI_ParagraphStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ParagraphStyle | null, textDirection: ArkUI_TextDirection): ArkUI_ErrorCode;

declare function OH_ArkUI_ParagraphStyle_SetTextIndent(paragraphStyle: interop.Pointer | interop.Reference<OH_ArkUI_ParagraphStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ParagraphStyle | null, textIndent: number): ArkUI_ErrorCode;

declare function OH_ArkUI_ParagraphStyle_SetTextVerticalAlign(paragraphStyle: interop.Pointer | interop.Reference<OH_ArkUI_ParagraphStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ParagraphStyle | null, verticalAlignment: ArkUI_TextVerticalAlignment): ArkUI_ErrorCode;

declare function OH_ArkUI_ParagraphStyle_SetWordBreak(paragraphStyle: interop.Pointer | interop.Reference<OH_ArkUI_ParagraphStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ParagraphStyle | null, wordBreak: ArkUI_WordBreak): ArkUI_ErrorCode;

declare function OH_ArkUI_ParallelInnerGestureEvent_GetConflictRecognizers(event: interop.Pointer | interop.Reference<ArkUI_ParallelInnerGestureEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_ParallelInnerGestureEvent | null, array: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<ArkUI_GestureRecognizer> | null> | null> | ArrayBufferLike | ArrayBufferView | null, size: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_ParallelInnerGestureEvent_GetCurrentRecognizer(event: interop.Pointer | interop.Reference<ArkUI_ParallelInnerGestureEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_ParallelInnerGestureEvent | null): interop.Pointer | interop.Reference<ArkUI_GestureRecognizer> | null;

declare function OH_ArkUI_ParallelInnerGestureEvent_GetUserData(event: interop.Pointer | interop.Reference<ArkUI_ParallelInnerGestureEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_ParallelInnerGestureEvent | null): interop.Pointer | interop.Reference<any> | null;

declare function OH_ArkUI_PickerIndicatorStyle_ConfigureBackground(style: interop.Pointer | interop.Reference<ArkUI_PickerIndicatorStyle> | ArrayBufferLike | ArrayBufferView | ArkUI_PickerIndicatorStyle | null, background: interop.Pointer | interop.Reference<ArkUI_PickerIndicatorBackground> | ArrayBufferLike | ArrayBufferView | ArkUI_PickerIndicatorBackground | null): ArkUI_ErrorCode;

declare function OH_ArkUI_PickerIndicatorStyle_ConfigureDivider(style: interop.Pointer | interop.Reference<ArkUI_PickerIndicatorStyle> | ArrayBufferLike | ArrayBufferView | ArkUI_PickerIndicatorStyle | null, divider: interop.Pointer | interop.Reference<ArkUI_PickerIndicatorDivider> | ArrayBufferLike | ArrayBufferView | ArkUI_PickerIndicatorDivider | null): ArkUI_ErrorCode;

declare function OH_ArkUI_PickerIndicatorStyle_Create(type: ArkUI_PickerIndicatorType): interop.Pointer | interop.Reference<ArkUI_PickerIndicatorStyle> | null;

declare function OH_ArkUI_PickerIndicatorStyle_Dispose(style: interop.Pointer | interop.Reference<ArkUI_PickerIndicatorStyle> | ArrayBufferLike | ArrayBufferView | ArkUI_PickerIndicatorStyle | null): void;

declare function OH_ArkUI_PinchGesture_GetCenterX(event: interop.Pointer | interop.Reference<ArkUI_GestureEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_GestureEvent | null): number;

declare function OH_ArkUI_PinchGesture_GetCenterY(event: interop.Pointer | interop.Reference<ArkUI_GestureEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_GestureEvent | null): number;

declare function OH_ArkUI_PinchGesture_GetScale(event: interop.Pointer | interop.Reference<ArkUI_GestureEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_GestureEvent | null): number;

declare function OH_ArkUI_PixelRoundPolicy_Create(): interop.Pointer | interop.Reference<ArkUI_PixelRoundPolicy> | null;

declare function OH_ArkUI_PixelRoundPolicy_Dispose(policy: interop.Pointer | interop.Reference<ArkUI_PixelRoundPolicy> | ArrayBufferLike | ArrayBufferView | ArkUI_PixelRoundPolicy | null): void;

declare function OH_ArkUI_PixelRoundPolicy_GetBottom(policy: interop.Pointer | interop.Reference<ArkUI_PixelRoundPolicy> | ArrayBufferLike | ArrayBufferView | ArkUI_PixelRoundPolicy | null, value: interop.Pointer | interop.Reference<ArkUI_PixelRoundCalcPolicy> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_PixelRoundPolicy_GetEnd(policy: interop.Pointer | interop.Reference<ArkUI_PixelRoundPolicy> | ArrayBufferLike | ArrayBufferView | ArkUI_PixelRoundPolicy | null, value: interop.Pointer | interop.Reference<ArkUI_PixelRoundCalcPolicy> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_PixelRoundPolicy_GetStart(policy: interop.Pointer | interop.Reference<ArkUI_PixelRoundPolicy> | ArrayBufferLike | ArrayBufferView | ArkUI_PixelRoundPolicy | null, value: interop.Pointer | interop.Reference<ArkUI_PixelRoundCalcPolicy> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_PixelRoundPolicy_GetTop(policy: interop.Pointer | interop.Reference<ArkUI_PixelRoundPolicy> | ArrayBufferLike | ArrayBufferView | ArkUI_PixelRoundPolicy | null, value: interop.Pointer | interop.Reference<ArkUI_PixelRoundCalcPolicy> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_PixelRoundPolicy_SetBottom(policy: interop.Pointer | interop.Reference<ArkUI_PixelRoundPolicy> | ArrayBufferLike | ArrayBufferView | ArkUI_PixelRoundPolicy | null, value: ArkUI_PixelRoundCalcPolicy): void;

declare function OH_ArkUI_PixelRoundPolicy_SetEnd(policy: interop.Pointer | interop.Reference<ArkUI_PixelRoundPolicy> | ArrayBufferLike | ArrayBufferView | ArkUI_PixelRoundPolicy | null, value: ArkUI_PixelRoundCalcPolicy): void;

declare function OH_ArkUI_PixelRoundPolicy_SetStart(policy: interop.Pointer | interop.Reference<ArkUI_PixelRoundPolicy> | ArrayBufferLike | ArrayBufferView | ArkUI_PixelRoundPolicy | null, value: ArkUI_PixelRoundCalcPolicy): void;

declare function OH_ArkUI_PixelRoundPolicy_SetTop(policy: interop.Pointer | interop.Reference<ArkUI_PixelRoundPolicy> | ArrayBufferLike | ArrayBufferView | ArkUI_PixelRoundPolicy | null, value: ArkUI_PixelRoundCalcPolicy): void;

declare function OH_ArkUI_PointerEvent_CreateClonedEvent(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, clonedEvent: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_PointerEvent_CreateClonedPointerEvent(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, clonedEvent: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | null> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_PointerEvent_CreatePointerEvent(event: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | null> | ArrayBufferLike | ArrayBufferView | null, type: ArkUI_UIInputEvent_Type): ArkUI_ErrorCode;

declare function OH_ArkUI_PointerEvent_DestroyClonedEvent(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null): number;

declare function OH_ArkUI_PointerEvent_DestroyClonedPointerEvent(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null): ArkUI_ErrorCode;

declare function OH_ArkUI_PointerEvent_GetChangedPointerId(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, pointerIndex: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_PointerEvent_GetDisplayX(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null): number;

declare function OH_ArkUI_PointerEvent_GetDisplayXByIndex(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, pointerIndex: number): number;

declare function OH_ArkUI_PointerEvent_GetDisplayY(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null): number;

declare function OH_ArkUI_PointerEvent_GetDisplayYByIndex(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, pointerIndex: number): number;

declare function OH_ArkUI_PointerEvent_GetGlobalDisplayX(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null): number;

declare function OH_ArkUI_PointerEvent_GetGlobalDisplayXByIndex(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, pointerIndex: number): number;

declare function OH_ArkUI_PointerEvent_GetGlobalDisplayY(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null): number;

declare function OH_ArkUI_PointerEvent_GetGlobalDisplayYByIndex(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, pointerIndex: number): number;

declare function OH_ArkUI_PointerEvent_GetHistoryDisplayX(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, pointerIndex: number, historyIndex: number): number;

declare function OH_ArkUI_PointerEvent_GetHistoryDisplayY(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, pointerIndex: number, historyIndex: number): number;

declare function OH_ArkUI_PointerEvent_GetHistoryEventTime(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, historyIndex: number): number;

declare function OH_ArkUI_PointerEvent_GetHistoryGlobalDisplayX(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, pointerIndex: number, historyIndex: number): number;

declare function OH_ArkUI_PointerEvent_GetHistoryGlobalDisplayY(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, pointerIndex: number, historyIndex: number): number;

declare function OH_ArkUI_PointerEvent_GetHistoryPointerCount(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, historyIndex: number): number;

declare function OH_ArkUI_PointerEvent_GetHistoryPointerId(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, pointerIndex: number, historyIndex: number): number;

declare function OH_ArkUI_PointerEvent_GetHistoryPressure(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, pointerIndex: number, historyIndex: number): number;

declare function OH_ArkUI_PointerEvent_GetHistorySize(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null): number;

declare function OH_ArkUI_PointerEvent_GetHistoryTiltX(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, pointerIndex: number, historyIndex: number): number;

declare function OH_ArkUI_PointerEvent_GetHistoryTiltY(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, pointerIndex: number, historyIndex: number): number;

declare function OH_ArkUI_PointerEvent_GetHistoryTouchAreaHeight(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, pointerIndex: number, historyIndex: number): number;

declare function OH_ArkUI_PointerEvent_GetHistoryTouchAreaWidth(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, pointerIndex: number, historyIndex: number): number;

declare function OH_ArkUI_PointerEvent_GetHistoryWindowX(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, pointerIndex: number, historyIndex: number): number;

declare function OH_ArkUI_PointerEvent_GetHistoryWindowY(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, pointerIndex: number, historyIndex: number): number;

declare function OH_ArkUI_PointerEvent_GetHistoryX(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, pointerIndex: number, historyIndex: number): number;

declare function OH_ArkUI_PointerEvent_GetHistoryY(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, pointerIndex: number, historyIndex: number): number;

declare function OH_ArkUI_PointerEvent_GetInteractionHand(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, hand: interop.Pointer | interop.Reference<ArkUI_InteractionHand> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_PointerEvent_GetInteractionHandByIndex(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, pointerIndex: number, hand: interop.Pointer | interop.Reference<ArkUI_InteractionHand> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_PointerEvent_GetPointerCount(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null): number;

declare function OH_ArkUI_PointerEvent_GetPointerId(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, pointerIndex: number): number;

declare function OH_ArkUI_PointerEvent_GetPressedTimeByIndex(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, pointerIndex: number): number;

declare function OH_ArkUI_PointerEvent_GetPressure(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, pointerIndex: number): number;

declare function OH_ArkUI_PointerEvent_GetRollAngle(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, rollAngle: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_PointerEvent_GetTiltX(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, pointerIndex: number): number;

declare function OH_ArkUI_PointerEvent_GetTiltY(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, pointerIndex: number): number;

declare function OH_ArkUI_PointerEvent_GetTouchAreaHeight(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, pointerIndex: number): number;

declare function OH_ArkUI_PointerEvent_GetTouchAreaWidth(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, pointerIndex: number): number;

declare function OH_ArkUI_PointerEvent_GetWindowX(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null): number;

declare function OH_ArkUI_PointerEvent_GetWindowXByIndex(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, pointerIndex: number): number;

declare function OH_ArkUI_PointerEvent_GetWindowY(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null): number;

declare function OH_ArkUI_PointerEvent_GetWindowYByIndex(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, pointerIndex: number): number;

declare function OH_ArkUI_PointerEvent_GetX(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null): number;

declare function OH_ArkUI_PointerEvent_GetXByIndex(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, pointerIndex: number): number;

declare function OH_ArkUI_PointerEvent_GetY(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null): number;

declare function OH_ArkUI_PointerEvent_GetYByIndex(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, pointerIndex: number): number;

declare function OH_ArkUI_PointerEvent_PostClonedEvent(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null): number;

declare function OH_ArkUI_PointerEvent_PostClonedEventWithStrategy(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, strategy: ArkUI_CompetitionStrategy): ArkUI_ErrorCode;

declare function OH_ArkUI_PointerEvent_SetClonedEventActionType(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, actionType: number): number;

declare function OH_ArkUI_PointerEvent_SetClonedEventChangedFingerId(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, fingerId: number): number;

declare function OH_ArkUI_PointerEvent_SetClonedEventFingerIdByIndex(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, fingerId: number, pointerIndex: number): number;

declare function OH_ArkUI_PointerEvent_SetClonedEventLocalPosition(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, x: number, y: number): number;

declare function OH_ArkUI_PointerEvent_SetClonedEventLocalPositionByIndex(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, x: number, y: number, pointerIndex: number): number;

declare function OH_ArkUI_PointerEvent_SetInterceptHitTestMode(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, mode: HitTestMode): number;

declare function OH_ArkUI_PointerEvent_SetStopPropagation(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, stopPropagation: boolean): number;

declare function OH_ArkUI_PositionEdges_Copy(edges: interop.Pointer | interop.Reference<ArkUI_PositionEdges> | ArrayBufferLike | ArrayBufferView | ArkUI_PositionEdges | null): interop.Pointer | interop.Reference<ArkUI_PositionEdges> | null;

declare function OH_ArkUI_PositionEdges_Create(): interop.Pointer | interop.Reference<ArkUI_PositionEdges> | null;

declare function OH_ArkUI_PositionEdges_Dispose(edges: interop.Pointer | interop.Reference<ArkUI_PositionEdges> | ArrayBufferLike | ArrayBufferView | ArkUI_PositionEdges | null): void;

declare function OH_ArkUI_PositionEdges_GetBottom(edges: interop.Pointer | interop.Reference<ArkUI_PositionEdges> | ArrayBufferLike | ArrayBufferView | ArkUI_PositionEdges | null, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_PositionEdges_GetLeft(edges: interop.Pointer | interop.Reference<ArkUI_PositionEdges> | ArrayBufferLike | ArrayBufferView | ArkUI_PositionEdges | null, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_PositionEdges_GetRight(edges: interop.Pointer | interop.Reference<ArkUI_PositionEdges> | ArrayBufferLike | ArrayBufferView | ArkUI_PositionEdges | null, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_PositionEdges_GetTop(edges: interop.Pointer | interop.Reference<ArkUI_PositionEdges> | ArrayBufferLike | ArrayBufferView | ArkUI_PositionEdges | null, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_PositionEdges_SetBottom(edges: interop.Pointer | interop.Reference<ArkUI_PositionEdges> | ArrayBufferLike | ArrayBufferView | ArkUI_PositionEdges | null, value: number): void;

declare function OH_ArkUI_PositionEdges_SetLeft(edges: interop.Pointer | interop.Reference<ArkUI_PositionEdges> | ArrayBufferLike | ArrayBufferView | ArkUI_PositionEdges | null, value: number): void;

declare function OH_ArkUI_PositionEdges_SetRight(edges: interop.Pointer | interop.Reference<ArkUI_PositionEdges> | ArrayBufferLike | ArrayBufferView | ArkUI_PositionEdges | null, value: number): void;

declare function OH_ArkUI_PositionEdges_SetTop(edges: interop.Pointer | interop.Reference<ArkUI_PositionEdges> | ArrayBufferLike | ArrayBufferView | ArkUI_PositionEdges | null, value: number): void;

declare function OH_ArkUI_PostAsyncUITask(context: interop.Pointer | interop.Reference<ArkUI_Context> | ArrayBufferLike | ArrayBufferView | ArkUI_Context | null, asyncUITaskData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, asyncUITask: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>, onFinish: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>): number;

declare function OH_ArkUI_PostFrameCallback(uiContext: interop.Pointer | interop.Reference<ArkUI_Context> | ArrayBufferLike | ArrayBufferView | ArkUI_Context | null, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callback: interop.FunctionReference<(p1: number, p2: number, p3: interop.Pointer | interop.Reference<any> | null) => void>): number;

declare function OH_ArkUI_PostIdleCallback(uiContext: interop.Pointer | interop.Reference<ArkUI_Context> | ArrayBufferLike | ArrayBufferView | ArkUI_Context | null, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callback: interop.FunctionReference<(p1: number, p2: number, p3: interop.Pointer | interop.Reference<any> | null) => void>): number;

declare function OH_ArkUI_PostUITask(context: interop.Pointer | interop.Reference<ArkUI_Context> | ArrayBufferLike | ArrayBufferView | ArkUI_Context | null, taskData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, task: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>): number;

declare function OH_ArkUI_PostUITaskAndWait(context: interop.Pointer | interop.Reference<ArkUI_Context> | ArrayBufferLike | ArrayBufferView | ArkUI_Context | null, taskData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, task: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>): number;

declare function OH_ArkUI_PreventGestureRecognizerBegin(recognizer: interop.Pointer | interop.Reference<ArkUI_GestureRecognizer> | ArrayBufferLike | ArrayBufferView | ArkUI_GestureRecognizer | null): ArkUI_ErrorCode;

declare function OH_ArkUI_ProgressLinearStyleOption_Create(): interop.Pointer | interop.Reference<ArkUI_ProgressLinearStyleOption> | null;

declare function OH_ArkUI_ProgressLinearStyleOption_Destroy(option: interop.Pointer | interop.Reference<ArkUI_ProgressLinearStyleOption> | ArrayBufferLike | ArrayBufferView | ArkUI_ProgressLinearStyleOption | null): void;

declare function OH_ArkUI_ProgressLinearStyleOption_GetScanEffectEnabled(option: interop.Pointer | interop.Reference<ArkUI_ProgressLinearStyleOption> | ArrayBufferLike | ArrayBufferView | ArkUI_ProgressLinearStyleOption | null): boolean;

declare function OH_ArkUI_ProgressLinearStyleOption_GetSmoothEffectEnabled(option: interop.Pointer | interop.Reference<ArkUI_ProgressLinearStyleOption> | ArrayBufferLike | ArrayBufferView | ArkUI_ProgressLinearStyleOption | null): boolean;

declare function OH_ArkUI_ProgressLinearStyleOption_GetStrokeRadius(option: interop.Pointer | interop.Reference<ArkUI_ProgressLinearStyleOption> | ArrayBufferLike | ArrayBufferView | ArkUI_ProgressLinearStyleOption | null): number;

declare function OH_ArkUI_ProgressLinearStyleOption_GetStrokeWidth(option: interop.Pointer | interop.Reference<ArkUI_ProgressLinearStyleOption> | ArrayBufferLike | ArrayBufferView | ArkUI_ProgressLinearStyleOption | null): number;

declare function OH_ArkUI_ProgressLinearStyleOption_SetScanEffectEnabled(option: interop.Pointer | interop.Reference<ArkUI_ProgressLinearStyleOption> | ArrayBufferLike | ArrayBufferView | ArkUI_ProgressLinearStyleOption | null, enabled: boolean): void;

declare function OH_ArkUI_ProgressLinearStyleOption_SetSmoothEffectEnabled(option: interop.Pointer | interop.Reference<ArkUI_ProgressLinearStyleOption> | ArrayBufferLike | ArrayBufferView | ArkUI_ProgressLinearStyleOption | null, enabled: boolean): void;

declare function OH_ArkUI_ProgressLinearStyleOption_SetStrokeRadius(option: interop.Pointer | interop.Reference<ArkUI_ProgressLinearStyleOption> | ArrayBufferLike | ArrayBufferView | ArkUI_ProgressLinearStyleOption | null, strokeRadius: number): void;

declare function OH_ArkUI_ProgressLinearStyleOption_SetStrokeWidth(option: interop.Pointer | interop.Reference<ArkUI_ProgressLinearStyleOption> | ArrayBufferLike | ArrayBufferView | ArkUI_ProgressLinearStyleOption | null, strokeWidth: number): void;

declare function OH_ArkUI_QueryModuleInterfaceByName(type: ArkUI_NativeAPIVariantKind, structName: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

declare function OH_ArkUI_RegisterDrawCallbackOnNodeHandle(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, onDrawCompleted: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>): number;

declare function OH_ArkUI_RegisterLayoutCallbackOnNodeHandle(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, onLayoutCompleted: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>): number;

declare function OH_ArkUI_RegisterSystemColorModeChangeEvent(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, onColorModeChange: interop.FunctionReference<(p1: ArkUI_SystemColorMode, p2: interop.Pointer | interop.Reference<any> | null) => void>): number;

declare function OH_ArkUI_RegisterSystemFontStyleChangeEvent(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, onFontStyleChange: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_SystemFontStyleEvent> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>): number;

declare function OH_ArkUI_RemoveSupportedUIStates(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, uiStates: number): ArkUI_ErrorCode;

declare function OH_ArkUI_RenderNodeUtils_AddChild(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, child: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null): number;

declare function OH_ArkUI_RenderNodeUtils_AddRenderNode(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, child: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null): number;

declare function OH_ArkUI_RenderNodeUtils_AttachColorAnimatableProperty(modifier: interop.Pointer | interop.Reference<ArkUI_RenderContentModifier> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderContentModifier | null, property: interop.Pointer | interop.Reference<ArkUI_ColorAnimatableProperty> | ArrayBufferLike | ArrayBufferView | ArkUI_ColorAnimatableProperty | null): number;

declare function OH_ArkUI_RenderNodeUtils_AttachColorProperty(modifier: interop.Pointer | interop.Reference<ArkUI_RenderContentModifier> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderContentModifier | null, property: interop.Pointer | interop.Reference<ArkUI_ColorProperty> | ArrayBufferLike | ArrayBufferView | ArkUI_ColorProperty | null): number;

declare function OH_ArkUI_RenderNodeUtils_AttachContentModifier(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, modifier: interop.Pointer | interop.Reference<ArkUI_RenderContentModifier> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderContentModifier | null): number;

declare function OH_ArkUI_RenderNodeUtils_AttachFloatAnimatableProperty(modifier: interop.Pointer | interop.Reference<ArkUI_RenderContentModifier> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderContentModifier | null, property: interop.Pointer | interop.Reference<ArkUI_FloatAnimatableProperty> | ArrayBufferLike | ArrayBufferView | ArkUI_FloatAnimatableProperty | null): number;

declare function OH_ArkUI_RenderNodeUtils_AttachFloatProperty(modifier: interop.Pointer | interop.Reference<ArkUI_RenderContentModifier> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderContentModifier | null, property: interop.Pointer | interop.Reference<ArkUI_FloatProperty> | ArrayBufferLike | ArrayBufferView | ArkUI_FloatProperty | null): number;

declare function OH_ArkUI_RenderNodeUtils_AttachVector2AnimatableProperty(modifier: interop.Pointer | interop.Reference<ArkUI_RenderContentModifier> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderContentModifier | null, property: interop.Pointer | interop.Reference<ArkUI_Vector2AnimatableProperty> | ArrayBufferLike | ArrayBufferView | ArkUI_Vector2AnimatableProperty | null): number;

declare function OH_ArkUI_RenderNodeUtils_AttachVector2Property(modifier: interop.Pointer | interop.Reference<ArkUI_RenderContentModifier> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderContentModifier | null, property: interop.Pointer | interop.Reference<ArkUI_Vector2Property> | ArrayBufferLike | ArrayBufferView | ArkUI_Vector2Property | null): number;

declare function OH_ArkUI_RenderNodeUtils_ClearChildren(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null): number;

declare function OH_ArkUI_RenderNodeUtils_ClearRenderNodeChildren(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null): number;

declare function OH_ArkUI_RenderNodeUtils_CreateCircleShapeOption(): interop.Pointer | interop.Reference<ArkUI_CircleShapeOption> | null;

declare function OH_ArkUI_RenderNodeUtils_CreateColorAnimatableProperty(value: number): interop.Pointer | interop.Reference<ArkUI_ColorAnimatableProperty> | null;

declare function OH_ArkUI_RenderNodeUtils_CreateColorProperty(value: number): interop.Pointer | interop.Reference<ArkUI_ColorProperty> | null;

declare function OH_ArkUI_RenderNodeUtils_CreateCommandPathOption(): interop.Pointer | interop.Reference<ArkUI_CommandPathOption> | null;

declare function OH_ArkUI_RenderNodeUtils_CreateContentModifier(): interop.Pointer | interop.Reference<ArkUI_RenderContentModifier> | null;

declare function OH_ArkUI_RenderNodeUtils_CreateFloatAnimatableProperty(value: number): interop.Pointer | interop.Reference<ArkUI_FloatAnimatableProperty> | null;

declare function OH_ArkUI_RenderNodeUtils_CreateFloatProperty(value: number): interop.Pointer | interop.Reference<ArkUI_FloatProperty> | null;

declare function OH_ArkUI_RenderNodeUtils_CreateNode(): interop.Pointer | interop.Reference<ArkUI_RenderNode> | null;

declare function OH_ArkUI_RenderNodeUtils_CreateNodeBorderColorOption(): interop.Pointer | interop.Reference<ArkUI_NodeBorderColorOption> | null;

declare function OH_ArkUI_RenderNodeUtils_CreateNodeBorderRadiusOption(): interop.Pointer | interop.Reference<ArkUI_NodeBorderRadiusOption> | null;

declare function OH_ArkUI_RenderNodeUtils_CreateNodeBorderStyleOption(): interop.Pointer | interop.Reference<ArkUI_NodeBorderStyleOption> | null;

declare function OH_ArkUI_RenderNodeUtils_CreateNodeBorderWidthOption(): interop.Pointer | interop.Reference<ArkUI_NodeBorderWidthOption> | null;

declare function OH_ArkUI_RenderNodeUtils_CreateRectShapeOption(): interop.Pointer | interop.Reference<ArkUI_RectShapeOption> | null;

declare function OH_ArkUI_RenderNodeUtils_CreateRenderNodeClipOptionFromCircleShape(shape: interop.Pointer | interop.Reference<ArkUI_CircleShapeOption> | ArrayBufferLike | ArrayBufferView | ArkUI_CircleShapeOption | null): interop.Pointer | interop.Reference<ArkUI_RenderNodeClipOption> | null;

declare function OH_ArkUI_RenderNodeUtils_CreateRenderNodeClipOptionFromCommandPath(path: interop.Pointer | interop.Reference<ArkUI_CommandPathOption> | ArrayBufferLike | ArrayBufferView | ArkUI_CommandPathOption | null): interop.Pointer | interop.Reference<ArkUI_RenderNodeClipOption> | null;

declare function OH_ArkUI_RenderNodeUtils_CreateRenderNodeClipOptionFromOvalShape(shape: interop.Pointer | interop.Reference<ArkUI_RectShapeOption> | ArrayBufferLike | ArrayBufferView | ArkUI_RectShapeOption | null): interop.Pointer | interop.Reference<ArkUI_RenderNodeClipOption> | null;

declare function OH_ArkUI_RenderNodeUtils_CreateRenderNodeClipOptionFromRectShape(shape: interop.Pointer | interop.Reference<ArkUI_RectShapeOption> | ArrayBufferLike | ArrayBufferView | ArkUI_RectShapeOption | null): interop.Pointer | interop.Reference<ArkUI_RenderNodeClipOption> | null;

declare function OH_ArkUI_RenderNodeUtils_CreateRenderNodeClipOptionFromRoundRectShape(shape: interop.Pointer | interop.Reference<ArkUI_RoundRectShapeOption> | ArrayBufferLike | ArrayBufferView | ArkUI_RoundRectShapeOption | null): interop.Pointer | interop.Reference<ArkUI_RenderNodeClipOption> | null;

declare function OH_ArkUI_RenderNodeUtils_CreateRenderNodeMaskOptionFromCircleShape(shape: interop.Pointer | interop.Reference<ArkUI_CircleShapeOption> | ArrayBufferLike | ArrayBufferView | ArkUI_CircleShapeOption | null): interop.Pointer | interop.Reference<ArkUI_RenderNodeMaskOption> | null;

declare function OH_ArkUI_RenderNodeUtils_CreateRenderNodeMaskOptionFromCommandPath(path: interop.Pointer | interop.Reference<ArkUI_CommandPathOption> | ArrayBufferLike | ArrayBufferView | ArkUI_CommandPathOption | null): interop.Pointer | interop.Reference<ArkUI_RenderNodeMaskOption> | null;

declare function OH_ArkUI_RenderNodeUtils_CreateRenderNodeMaskOptionFromOvalShape(shape: interop.Pointer | interop.Reference<ArkUI_RectShapeOption> | ArrayBufferLike | ArrayBufferView | ArkUI_RectShapeOption | null): interop.Pointer | interop.Reference<ArkUI_RenderNodeMaskOption> | null;

declare function OH_ArkUI_RenderNodeUtils_CreateRenderNodeMaskOptionFromRectShape(shape: interop.Pointer | interop.Reference<ArkUI_RectShapeOption> | ArrayBufferLike | ArrayBufferView | ArkUI_RectShapeOption | null): interop.Pointer | interop.Reference<ArkUI_RenderNodeMaskOption> | null;

declare function OH_ArkUI_RenderNodeUtils_CreateRenderNodeMaskOptionFromRoundRectShape(shape: interop.Pointer | interop.Reference<ArkUI_RoundRectShapeOption> | ArrayBufferLike | ArrayBufferView | ArkUI_RoundRectShapeOption | null): interop.Pointer | interop.Reference<ArkUI_RenderNodeMaskOption> | null;

declare function OH_ArkUI_RenderNodeUtils_CreateRoundRectShapeOption(): interop.Pointer | interop.Reference<ArkUI_RoundRectShapeOption> | null;

declare function OH_ArkUI_RenderNodeUtils_CreateVector2AnimatableProperty(x: number, y: number): interop.Pointer | interop.Reference<ArkUI_Vector2AnimatableProperty> | null;

declare function OH_ArkUI_RenderNodeUtils_CreateVector2Property(x: number, y: number): interop.Pointer | interop.Reference<ArkUI_Vector2Property> | null;

declare function OH_ArkUI_RenderNodeUtils_DisposeCircleShapeOption(option: interop.Pointer | interop.Reference<ArkUI_CircleShapeOption> | ArrayBufferLike | ArrayBufferView | ArkUI_CircleShapeOption | null): void;

declare function OH_ArkUI_RenderNodeUtils_DisposeColorAnimatableProperty(property: interop.Pointer | interop.Reference<ArkUI_ColorAnimatableProperty> | ArrayBufferLike | ArrayBufferView | ArkUI_ColorAnimatableProperty | null): void;

declare function OH_ArkUI_RenderNodeUtils_DisposeColorProperty(property: interop.Pointer | interop.Reference<ArkUI_ColorProperty> | ArrayBufferLike | ArrayBufferView | ArkUI_ColorProperty | null): void;

declare function OH_ArkUI_RenderNodeUtils_DisposeCommandPathOption(option: interop.Pointer | interop.Reference<ArkUI_CommandPathOption> | ArrayBufferLike | ArrayBufferView | ArkUI_CommandPathOption | null): void;

declare function OH_ArkUI_RenderNodeUtils_DisposeContentModifier(modifier: interop.Pointer | interop.Reference<ArkUI_RenderContentModifier> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderContentModifier | null): void;

declare function OH_ArkUI_RenderNodeUtils_DisposeFloatAnimatableProperty(property: interop.Pointer | interop.Reference<ArkUI_FloatAnimatableProperty> | ArrayBufferLike | ArrayBufferView | ArkUI_FloatAnimatableProperty | null): void;

declare function OH_ArkUI_RenderNodeUtils_DisposeFloatProperty(property: interop.Pointer | interop.Reference<ArkUI_FloatProperty> | ArrayBufferLike | ArrayBufferView | ArkUI_FloatProperty | null): void;

declare function OH_ArkUI_RenderNodeUtils_DisposeNode(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null): number;

declare function OH_ArkUI_RenderNodeUtils_DisposeNodeBorderColorOption(option: interop.Pointer | interop.Reference<ArkUI_NodeBorderColorOption> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeBorderColorOption | null): void;

declare function OH_ArkUI_RenderNodeUtils_DisposeNodeBorderRadiusOption(option: interop.Pointer | interop.Reference<ArkUI_NodeBorderRadiusOption> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeBorderRadiusOption | null): void;

declare function OH_ArkUI_RenderNodeUtils_DisposeNodeBorderStyleOption(option: interop.Pointer | interop.Reference<ArkUI_NodeBorderStyleOption> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeBorderStyleOption | null): void;

declare function OH_ArkUI_RenderNodeUtils_DisposeNodeBorderWidthOption(option: interop.Pointer | interop.Reference<ArkUI_NodeBorderWidthOption> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeBorderWidthOption | null): void;

declare function OH_ArkUI_RenderNodeUtils_DisposeRectShapeOption(option: interop.Pointer | interop.Reference<ArkUI_RectShapeOption> | ArrayBufferLike | ArrayBufferView | ArkUI_RectShapeOption | null): void;

declare function OH_ArkUI_RenderNodeUtils_DisposeRenderNodeClipOption(option: interop.Pointer | interop.Reference<ArkUI_RenderNodeClipOption> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNodeClipOption | null): void;

declare function OH_ArkUI_RenderNodeUtils_DisposeRenderNodeMaskOption(option: interop.Pointer | interop.Reference<ArkUI_RenderNodeMaskOption> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNodeMaskOption | null): void;

declare function OH_ArkUI_RenderNodeUtils_DisposeRoundRectShapeOption(option: interop.Pointer | interop.Reference<ArkUI_RoundRectShapeOption> | ArrayBufferLike | ArrayBufferView | ArkUI_RoundRectShapeOption | null): void;

declare function OH_ArkUI_RenderNodeUtils_DisposeVector2AnimatableProperty(property: interop.Pointer | interop.Reference<ArkUI_Vector2AnimatableProperty> | ArrayBufferLike | ArrayBufferView | ArkUI_Vector2AnimatableProperty | null): void;

declare function OH_ArkUI_RenderNodeUtils_DisposeVector2Property(property: interop.Pointer | interop.Reference<ArkUI_Vector2Property> | ArrayBufferLike | ArrayBufferView | ArkUI_Vector2Property | null): void;

declare function OH_ArkUI_RenderNodeUtils_GetBackgroundColor(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, color: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_RenderNodeUtils_GetBorderColor(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, borderColor: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<ArkUI_NodeBorderColorOption> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_RenderNodeUtils_GetBorderRadius(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, borderRadius: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<ArkUI_NodeBorderRadiusOption> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_RenderNodeUtils_GetBorderStyle(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, borderStyle: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<ArkUI_NodeBorderStyleOption> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_RenderNodeUtils_GetBorderWidth(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, borderWidth: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<ArkUI_NodeBorderWidthOption> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_RenderNodeUtils_GetBounds(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, x: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, y: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, width: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, height: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_RenderNodeUtils_GetChild(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, index: number, child: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<ArkUI_RenderNode> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_RenderNodeUtils_GetChildren(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, children: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<ArkUI_RenderNode> | null> | null> | ArrayBufferLike | ArrayBufferView | null, count: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_RenderNodeUtils_GetChildrenCount(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, count: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_RenderNodeUtils_GetClipToBounds(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, clipToBounds: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_RenderNodeUtils_GetClipToFrame(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, clipToFrame: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_RenderNodeUtils_GetColorAnimatablePropertyValue(property: interop.Pointer | interop.Reference<ArkUI_ColorAnimatableProperty> | ArrayBufferLike | ArrayBufferView | ArkUI_ColorAnimatableProperty | null, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_RenderNodeUtils_GetColorPropertyValue(property: interop.Pointer | interop.Reference<ArkUI_ColorProperty> | ArrayBufferLike | ArrayBufferView | ArkUI_ColorProperty | null, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_RenderNodeUtils_GetFirstChild(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, child: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<ArkUI_RenderNode> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_RenderNodeUtils_GetFloatAnimatablePropertyValue(property: interop.Pointer | interop.Reference<ArkUI_FloatAnimatableProperty> | ArrayBufferLike | ArrayBufferView | ArkUI_FloatAnimatableProperty | null, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_RenderNodeUtils_GetFloatPropertyValue(property: interop.Pointer | interop.Reference<ArkUI_FloatProperty> | ArrayBufferLike | ArrayBufferView | ArkUI_FloatProperty | null, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_RenderNodeUtils_GetNextSibling(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, sibling: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<ArkUI_RenderNode> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_RenderNodeUtils_GetOpacity(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, opacity: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_RenderNodeUtils_GetPivot(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, x: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, y: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_RenderNodeUtils_GetPosition(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, x: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, y: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_RenderNodeUtils_GetPreviousSibling(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, sibling: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<ArkUI_RenderNode> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_RenderNodeUtils_GetRenderNode(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, renderNode: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<ArkUI_RenderNode> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_RenderNodeUtils_GetRotation(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, x: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, y: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, z: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_RenderNodeUtils_GetScale(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, x: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, y: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_RenderNodeUtils_GetShadowAlpha(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, alpha: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_RenderNodeUtils_GetShadowColor(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, color: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_RenderNodeUtils_GetShadowElevation(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, elevation: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_RenderNodeUtils_GetShadowOffset(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, x: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, y: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_RenderNodeUtils_GetShadowRadius(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, radius: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_RenderNodeUtils_GetSize(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, width: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, height: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_RenderNodeUtils_GetTranslation(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, x: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, y: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_RenderNodeUtils_GetVector2AnimatablePropertyValue(property: interop.Pointer | interop.Reference<ArkUI_Vector2AnimatableProperty> | ArrayBufferLike | ArrayBufferView | ArkUI_Vector2AnimatableProperty | null, x: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, y: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_RenderNodeUtils_GetVector2PropertyValue(property: interop.Pointer | interop.Reference<ArkUI_Vector2Property> | ArrayBufferLike | ArrayBufferView | ArkUI_Vector2Property | null, x: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, y: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_RenderNodeUtils_InsertChildAfter(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, child: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, sibling: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null): number;

declare function OH_ArkUI_RenderNodeUtils_Invalidate(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null): number;

declare function OH_ArkUI_RenderNodeUtils_RemoveChild(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, child: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null): number;

declare function OH_ArkUI_RenderNodeUtils_RemoveRenderNode(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, child: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null): number;

declare function OH_ArkUI_RenderNodeUtils_SetBackgroundColor(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, color: number): number;

declare function OH_ArkUI_RenderNodeUtils_SetBorderColor(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, borderColor: interop.Pointer | interop.Reference<ArkUI_NodeBorderColorOption> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeBorderColorOption | null): number;

declare function OH_ArkUI_RenderNodeUtils_SetBorderRadius(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, borderRadius: interop.Pointer | interop.Reference<ArkUI_NodeBorderRadiusOption> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeBorderRadiusOption | null): number;

declare function OH_ArkUI_RenderNodeUtils_SetBorderStyle(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, borderStyle: interop.Pointer | interop.Reference<ArkUI_NodeBorderStyleOption> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeBorderStyleOption | null): number;

declare function OH_ArkUI_RenderNodeUtils_SetBorderWidth(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, borderWidth: interop.Pointer | interop.Reference<ArkUI_NodeBorderWidthOption> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeBorderWidthOption | null): number;

declare function OH_ArkUI_RenderNodeUtils_SetBounds(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, x: number, y: number, width: number, height: number): number;

declare function OH_ArkUI_RenderNodeUtils_SetCircleShapeOptionCenterX(option: interop.Pointer | interop.Reference<ArkUI_CircleShapeOption> | ArrayBufferLike | ArrayBufferView | ArkUI_CircleShapeOption | null, centerX: number): void;

declare function OH_ArkUI_RenderNodeUtils_SetCircleShapeOptionCenterY(option: interop.Pointer | interop.Reference<ArkUI_CircleShapeOption> | ArrayBufferLike | ArrayBufferView | ArkUI_CircleShapeOption | null, centerY: number): void;

declare function OH_ArkUI_RenderNodeUtils_SetCircleShapeOptionRadius(option: interop.Pointer | interop.Reference<ArkUI_CircleShapeOption> | ArrayBufferLike | ArrayBufferView | ArkUI_CircleShapeOption | null, radius: number): void;

declare function OH_ArkUI_RenderNodeUtils_SetClip(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, clip: interop.Pointer | interop.Reference<ArkUI_RenderNodeClipOption> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNodeClipOption | null): number;

declare function OH_ArkUI_RenderNodeUtils_SetClipToBounds(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, clipToBounds: number): number;

declare function OH_ArkUI_RenderNodeUtils_SetClipToFrame(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, clipToFrame: number): number;

declare function OH_ArkUI_RenderNodeUtils_SetColorAnimatablePropertyValue(property: interop.Pointer | interop.Reference<ArkUI_ColorAnimatableProperty> | ArrayBufferLike | ArrayBufferView | ArkUI_ColorAnimatableProperty | null, value: number): number;

declare function OH_ArkUI_RenderNodeUtils_SetColorPropertyValue(property: interop.Pointer | interop.Reference<ArkUI_ColorProperty> | ArrayBufferLike | ArrayBufferView | ArkUI_ColorProperty | null, value: number): number;

declare function OH_ArkUI_RenderNodeUtils_SetCommandPathOptionCommands(option: interop.Pointer | interop.Reference<ArkUI_CommandPathOption> | ArrayBufferLike | ArrayBufferView | ArkUI_CommandPathOption | null, commands: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function OH_ArkUI_RenderNodeUtils_SetContentModifierOnDraw(modifier: interop.Pointer | interop.Reference<ArkUI_RenderContentModifier> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderContentModifier | null, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_DrawContext> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>): number;

declare function OH_ArkUI_RenderNodeUtils_SetDrawRegion(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, x: number, y: number, w: number, h: number): number;

declare function OH_ArkUI_RenderNodeUtils_SetFloatAnimatablePropertyValue(property: interop.Pointer | interop.Reference<ArkUI_FloatAnimatableProperty> | ArrayBufferLike | ArrayBufferView | ArkUI_FloatAnimatableProperty | null, value: number): number;

declare function OH_ArkUI_RenderNodeUtils_SetFloatPropertyValue(property: interop.Pointer | interop.Reference<ArkUI_FloatProperty> | ArrayBufferLike | ArrayBufferView | ArkUI_FloatProperty | null, value: number): number;

declare function OH_ArkUI_RenderNodeUtils_SetMarkNodeGroup(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, markNodeGroup: boolean): number;

declare function OH_ArkUI_RenderNodeUtils_SetMask(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, mask: interop.Pointer | interop.Reference<ArkUI_RenderNodeMaskOption> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNodeMaskOption | null): number;

declare function OH_ArkUI_RenderNodeUtils_SetNodeBorderColorOptionEdgeColor(option: interop.Pointer | interop.Reference<ArkUI_NodeBorderColorOption> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeBorderColorOption | null, edgeColor: number, direction: ArkUI_EdgeDirection): void;

declare function OH_ArkUI_RenderNodeUtils_SetNodeBorderRadiusOptionCornerRadius(option: interop.Pointer | interop.Reference<ArkUI_NodeBorderRadiusOption> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeBorderRadiusOption | null, cornerRadius: number, direction: ArkUI_CornerDirection): void;

declare function OH_ArkUI_RenderNodeUtils_SetNodeBorderStyleOptionEdgeStyle(option: interop.Pointer | interop.Reference<ArkUI_NodeBorderStyleOption> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeBorderStyleOption | null, edgeStyle: ArkUI_BorderStyle, direction: ArkUI_EdgeDirection): void;

declare function OH_ArkUI_RenderNodeUtils_SetNodeBorderWidthOptionEdgeWidth(option: interop.Pointer | interop.Reference<ArkUI_NodeBorderWidthOption> | ArrayBufferLike | ArrayBufferView | ArkUI_NodeBorderWidthOption | null, edgeWidth: number, direction: ArkUI_EdgeDirection): void;

declare function OH_ArkUI_RenderNodeUtils_SetOpacity(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, opacity: number): number;

declare function OH_ArkUI_RenderNodeUtils_SetPivot(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, x: number, y: number): number;

declare function OH_ArkUI_RenderNodeUtils_SetPosition(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, x: number, y: number): number;

declare function OH_ArkUI_RenderNodeUtils_SetRectShapeOptionEdgeValue(option: interop.Pointer | interop.Reference<ArkUI_RectShapeOption> | ArrayBufferLike | ArrayBufferView | ArkUI_RectShapeOption | null, edgeValue: number, direction: ArkUI_EdgeDirection): void;

declare function OH_ArkUI_RenderNodeUtils_SetRenderNodeMaskOptionFillColor(mask: interop.Pointer | interop.Reference<ArkUI_RenderNodeMaskOption> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNodeMaskOption | null, fillColor: number): void;

declare function OH_ArkUI_RenderNodeUtils_SetRenderNodeMaskOptionStrokeColor(mask: interop.Pointer | interop.Reference<ArkUI_RenderNodeMaskOption> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNodeMaskOption | null, strokeColor: number): void;

declare function OH_ArkUI_RenderNodeUtils_SetRenderNodeMaskOptionStrokeWidth(mask: interop.Pointer | interop.Reference<ArkUI_RenderNodeMaskOption> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNodeMaskOption | null, strokeWidth: number): void;

declare function OH_ArkUI_RenderNodeUtils_SetRotation(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, x: number, y: number, z: number): number;

declare function OH_ArkUI_RenderNodeUtils_SetRoundRectShapeOptionCornerXY(option: interop.Pointer | interop.Reference<ArkUI_RoundRectShapeOption> | ArrayBufferLike | ArrayBufferView | ArkUI_RoundRectShapeOption | null, x: number, y: number, direction: ArkUI_CornerDirection): void;

declare function OH_ArkUI_RenderNodeUtils_SetRoundRectShapeOptionEdgeValue(option: interop.Pointer | interop.Reference<ArkUI_RoundRectShapeOption> | ArrayBufferLike | ArrayBufferView | ArkUI_RoundRectShapeOption | null, edgeValue: number, direction: ArkUI_EdgeDirection): void;

declare function OH_ArkUI_RenderNodeUtils_SetScale(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, x: number, y: number): number;

declare function OH_ArkUI_RenderNodeUtils_SetShadowAlpha(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, alpha: number): number;

declare function OH_ArkUI_RenderNodeUtils_SetShadowColor(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, color: number): number;

declare function OH_ArkUI_RenderNodeUtils_SetShadowElevation(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, elevation: number): number;

declare function OH_ArkUI_RenderNodeUtils_SetShadowOffset(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, x: number, y: number): number;

declare function OH_ArkUI_RenderNodeUtils_SetShadowRadius(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, radius: number): number;

declare function OH_ArkUI_RenderNodeUtils_SetSize(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, width: number, height: number): number;

declare function OH_ArkUI_RenderNodeUtils_SetTransform(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, matrix: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_RenderNodeUtils_SetTranslation(node: interop.Pointer | interop.Reference<ArkUI_RenderNode> | ArrayBufferLike | ArrayBufferView | ArkUI_RenderNode | null, x: number, y: number): number;

declare function OH_ArkUI_RenderNodeUtils_SetVector2AnimatablePropertyValue(property: interop.Pointer | interop.Reference<ArkUI_Vector2AnimatableProperty> | ArrayBufferLike | ArrayBufferView | ArkUI_Vector2AnimatableProperty | null, x: number, y: number): number;

declare function OH_ArkUI_RenderNodeUtils_SetVector2PropertyValue(property: interop.Pointer | interop.Reference<ArkUI_Vector2Property> | ArrayBufferLike | ArrayBufferView | ArkUI_Vector2Property | null, x: number, y: number): number;

declare function OH_ArkUI_RotationGesture_GetAngle(event: interop.Pointer | interop.Reference<ArkUI_GestureEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_GestureEvent | null): number;

declare function OH_ArkUI_RunTaskInScope(uiContext: interop.Pointer | interop.Reference<ArkUI_Context> | ArrayBufferLike | ArrayBufferView | ArkUI_Context | null, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>): number;

declare function OH_ArkUI_SelectedDragPreviewStyle_Create(): interop.Pointer | interop.Reference<ArkUI_SelectedDragPreviewStyle> | null;

declare function OH_ArkUI_SelectedDragPreviewStyle_Dispose(config: interop.Pointer | interop.Reference<ArkUI_SelectedDragPreviewStyle> | ArrayBufferLike | ArrayBufferView | ArkUI_SelectedDragPreviewStyle | null): void;

declare function OH_ArkUI_SelectedDragPreviewStyle_GetColor(config: interop.Pointer | interop.Reference<ArkUI_SelectedDragPreviewStyle> | ArrayBufferLike | ArrayBufferView | ArkUI_SelectedDragPreviewStyle | null): number;

declare function OH_ArkUI_SelectedDragPreviewStyle_SetColor(config: interop.Pointer | interop.Reference<ArkUI_SelectedDragPreviewStyle> | ArrayBufferLike | ArrayBufferView | ArkUI_SelectedDragPreviewStyle | null, color: number): void;

declare function OH_ArkUI_SelectionOptions_Create(): interop.Pointer | interop.Reference<ArkUI_SelectionOptions> | null;

declare function OH_ArkUI_SelectionOptions_Dispose(options: interop.Pointer | interop.Reference<ArkUI_SelectionOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_SelectionOptions | null): void;

declare function OH_ArkUI_SelectionOptions_GetMenuPolicy(options: interop.Pointer | interop.Reference<ArkUI_SelectionOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_SelectionOptions | null): ArkUI_MenuPolicy;

declare function OH_ArkUI_SelectionOptions_SetMenuPolicy(options: interop.Pointer | interop.Reference<ArkUI_SelectionOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_SelectionOptions | null, menuPolicy: ArkUI_MenuPolicy): void;

declare function OH_ArkUI_SendAccessibilityAsyncEvent(provider: interop.Pointer | interop.Reference<ArkUI_AccessibilityProvider> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityProvider | null, eventInfo: interop.Pointer | interop.Reference<ArkUI_AccessibilityEventInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_AccessibilityEventInfo | null, callback: interop.FunctionReference<(p1: number) => void>): void;

declare function OH_ArkUI_SetArkUIGestureRecognizerDisposeNotify(recognizer: interop.Pointer | interop.Reference<ArkUI_GestureRecognizer> | ArrayBufferLike | ArrayBufferView | ArkUI_GestureRecognizer | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_GestureRecognizer> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_SetDragEventStrictReportWithContext(uiContext: interop.Pointer | interop.Reference<ArkUI_Context> | ArrayBufferLike | ArrayBufferView | ArkUI_Context | null, enabled: boolean): number;

declare function OH_ArkUI_SetDragEventStrictReportWithNode(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, enabled: boolean): number;

declare function OH_ArkUI_SetForceDarkConfig(uiContext: interop.Pointer | interop.Reference<ArkUI_Context> | ArrayBufferLike | ArrayBufferView | ArkUI_Context | null, forceDark: boolean, nodeType: ArkUI_NodeType, colorInvertFunc: interop.FunctionReference<(p1: number) => number>): number;

declare function OH_ArkUI_SetGestureRecognizerEnabled(recognizer: interop.Pointer | interop.Reference<ArkUI_GestureRecognizer> | ArrayBufferLike | ArrayBufferView | ArkUI_GestureRecognizer | null, enabled: boolean): number;

declare function OH_ArkUI_SetGestureRecognizerLimitFingerCount(recognizer: interop.Pointer | interop.Reference<ArkUI_GestureRecognizer> | ArrayBufferLike | ArrayBufferView | ArkUI_GestureRecognizer | null, limitFingerCount: boolean): number;

declare function OH_ArkUI_SetNodeAllowedDropDataTypes(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, typesArray: interop.Reference<string | null>, count: number): number;

declare function OH_ArkUI_SetNodeDragPreview(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, preview: interop.Pointer | interop.Reference<OH_PixelmapNative> | ArrayBufferLike | ArrayBufferView | OH_PixelmapNative | null): number;

declare function OH_ArkUI_SetNodeDragPreviewOption(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, option: interop.Pointer | interop.Reference<ArkUI_DragPreviewOption> | ArrayBufferLike | ArrayBufferView | ArkUI_DragPreviewOption | null): number;

declare function OH_ArkUI_SetNodeDraggable(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, enabled: boolean): number;

declare function OH_ArkUI_SetTouchTestDoneCallback(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, touchTestDone: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_GestureEvent> | null, p2: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<ArkUI_GestureRecognizer> | null> | null, p3: number, p4: interop.Pointer | interop.Reference<any> | null) => void>): ArkUI_ErrorCode;

interface OH_ArkUI_ShadowOptions {
}
declare var OH_ArkUI_ShadowOptions: interop.StructType<OH_ArkUI_ShadowOptions>;

declare function OH_ArkUI_ShadowOptions_Create(): interop.Pointer | interop.Reference<OH_ArkUI_ShadowOptions> | null;

declare function OH_ArkUI_ShadowOptions_Destroy(options: interop.Pointer | interop.Reference<OH_ArkUI_ShadowOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ShadowOptions | null): void;

declare function OH_ArkUI_ShadowOptions_GetColor(options: interop.Pointer | interop.Reference<OH_ArkUI_ShadowOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ShadowOptions | null, color: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_ShadowOptions_GetFill(options: interop.Pointer | interop.Reference<OH_ArkUI_ShadowOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ShadowOptions | null, isFill: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_ShadowOptions_GetOffsetX(options: interop.Pointer | interop.Reference<OH_ArkUI_ShadowOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ShadowOptions | null, offsetX: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_ShadowOptions_GetOffsetY(options: interop.Pointer | interop.Reference<OH_ArkUI_ShadowOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ShadowOptions | null, offsetY: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_ShadowOptions_GetRadius(options: interop.Pointer | interop.Reference<OH_ArkUI_ShadowOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ShadowOptions | null, radius: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_ShadowOptions_GetType(options: interop.Pointer | interop.Reference<OH_ArkUI_ShadowOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ShadowOptions | null, type: interop.Pointer | interop.Reference<ArkUI_ShadowType> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_ShadowOptions_SetColor(options: interop.Pointer | interop.Reference<OH_ArkUI_ShadowOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ShadowOptions | null, color: number): ArkUI_ErrorCode;

declare function OH_ArkUI_ShadowOptions_SetFill(options: interop.Pointer | interop.Reference<OH_ArkUI_ShadowOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ShadowOptions | null, isFill: boolean): ArkUI_ErrorCode;

declare function OH_ArkUI_ShadowOptions_SetOffsetX(options: interop.Pointer | interop.Reference<OH_ArkUI_ShadowOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ShadowOptions | null, offsetX: number): ArkUI_ErrorCode;

declare function OH_ArkUI_ShadowOptions_SetOffsetY(options: interop.Pointer | interop.Reference<OH_ArkUI_ShadowOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ShadowOptions | null, offsetY: number): ArkUI_ErrorCode;

declare function OH_ArkUI_ShadowOptions_SetRadius(options: interop.Pointer | interop.Reference<OH_ArkUI_ShadowOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ShadowOptions | null, radius: number): ArkUI_ErrorCode;

declare function OH_ArkUI_ShadowOptions_SetType(options: interop.Pointer | interop.Reference<OH_ArkUI_ShadowOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ShadowOptions | null, type: ArkUI_ShadowType): ArkUI_ErrorCode;

declare function OH_ArkUI_ShowCounterConfig_Create(): interop.Pointer | interop.Reference<ArkUI_ShowCounterConfig> | null;

declare function OH_ArkUI_ShowCounterConfig_Dispose(config: interop.Pointer | interop.Reference<ArkUI_ShowCounterConfig> | ArrayBufferLike | ArrayBufferView | ArkUI_ShowCounterConfig | null): void;

declare function OH_ArkUI_ShowCounterConfig_GetCounterTextColor(config: interop.Pointer | interop.Reference<ArkUI_ShowCounterConfig> | ArrayBufferLike | ArrayBufferView | ArkUI_ShowCounterConfig | null): number;

declare function OH_ArkUI_ShowCounterConfig_GetCounterTextOverflowColor(config: interop.Pointer | interop.Reference<ArkUI_ShowCounterConfig> | ArrayBufferLike | ArrayBufferView | ArkUI_ShowCounterConfig | null): number;

declare function OH_ArkUI_ShowCounterConfig_SetCounterTextColor(config: interop.Pointer | interop.Reference<ArkUI_ShowCounterConfig> | ArrayBufferLike | ArrayBufferView | ArkUI_ShowCounterConfig | null, color: number): void;

declare function OH_ArkUI_ShowCounterConfig_SetCounterTextOverflowColor(config: interop.Pointer | interop.Reference<ArkUI_ShowCounterConfig> | ArrayBufferLike | ArrayBufferView | ArkUI_ShowCounterConfig | null, color: number): void;

declare function OH_ArkUI_SnapshotOptions_SetColorMode(snapshotOptions: interop.Pointer | interop.Reference<ArkUI_SnapshotOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_SnapshotOptions | null, colorSpace: number, isAuto: boolean): number;

declare function OH_ArkUI_SnapshotOptions_SetDynamicRangeMode(snapshotOptions: interop.Pointer | interop.Reference<ArkUI_SnapshotOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_SnapshotOptions | null, dynamicRangeMode: number, isAuto: boolean): number;

declare function OH_ArkUI_SnapshotOptions_SetScale(snapshotOptions: interop.Pointer | interop.Reference<ArkUI_SnapshotOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_SnapshotOptions | null, scale: number): number;

interface OH_ArkUI_SpanStyle {
}
declare var OH_ArkUI_SpanStyle: interop.StructType<OH_ArkUI_SpanStyle>;

declare function OH_ArkUI_SpanStyle_Create(): interop.Pointer | interop.Reference<OH_ArkUI_SpanStyle> | null;

declare function OH_ArkUI_SpanStyle_Destroy(spanStyle: interop.Pointer | interop.Reference<OH_ArkUI_SpanStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_SpanStyle | null): void;

declare function OH_ArkUI_SpanStyle_GetBackgroundColorStyle(spanStyle: interop.Pointer | interop.Reference<OH_ArkUI_SpanStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_SpanStyle | null, backgroundColorStyle: interop.Pointer | interop.Reference<OH_ArkUI_BackgroundColorStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_BackgroundColorStyle | null): ArkUI_ErrorCode;

declare function OH_ArkUI_SpanStyle_GetBaselineOffsetStyle(spanStyle: interop.Pointer | interop.Reference<OH_ArkUI_SpanStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_SpanStyle | null, baselineOffsetStyle: interop.Pointer | interop.Reference<OH_ArkUI_BaselineOffsetStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_BaselineOffsetStyle | null): ArkUI_ErrorCode;

declare function OH_ArkUI_SpanStyle_GetCustomSpan(spanStyle: interop.Pointer | interop.Reference<OH_ArkUI_SpanStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_SpanStyle | null, customSpan: interop.Pointer | interop.Reference<OH_ArkUI_CustomSpan> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_CustomSpan | null): ArkUI_ErrorCode;

declare function OH_ArkUI_SpanStyle_GetDecorationStyle(spanStyle: interop.Pointer | interop.Reference<OH_ArkUI_SpanStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_SpanStyle | null, decorationStyle: interop.Pointer | interop.Reference<OH_ArkUI_DecorationStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_DecorationStyle | null): ArkUI_ErrorCode;

declare function OH_ArkUI_SpanStyle_GetGestureStyle(spanStyle: interop.Pointer | interop.Reference<OH_ArkUI_SpanStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_SpanStyle | null, gestureStyle: interop.Pointer | interop.Reference<OH_ArkUI_GestureStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_GestureStyle | null): ArkUI_ErrorCode;

declare function OH_ArkUI_SpanStyle_GetImageAttachment(spanStyle: interop.Pointer | interop.Reference<OH_ArkUI_SpanStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_SpanStyle | null, imageAttachment: interop.Pointer | interop.Reference<OH_ArkUI_ImageAttachment> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ImageAttachment | null): ArkUI_ErrorCode;

declare function OH_ArkUI_SpanStyle_GetLength(spanStyle: interop.Pointer | interop.Reference<OH_ArkUI_SpanStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_SpanStyle | null, length: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_SpanStyle_GetLetterSpacingStyle(spanStyle: interop.Pointer | interop.Reference<OH_ArkUI_SpanStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_SpanStyle | null, letterSpacingStyle: interop.Pointer | interop.Reference<OH_ArkUI_LetterSpacingStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_LetterSpacingStyle | null): ArkUI_ErrorCode;

declare function OH_ArkUI_SpanStyle_GetLineHeightStyle(spanStyle: interop.Pointer | interop.Reference<OH_ArkUI_SpanStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_SpanStyle | null, lineHeightStyle: interop.Pointer | interop.Reference<OH_ArkUI_LineHeightStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_LineHeightStyle | null): ArkUI_ErrorCode;

declare function OH_ArkUI_SpanStyle_GetParagraphStyle(spanStyle: interop.Pointer | interop.Reference<OH_ArkUI_SpanStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_SpanStyle | null, paragraphStyle: interop.Pointer | interop.Reference<OH_ArkUI_ParagraphStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ParagraphStyle | null): ArkUI_ErrorCode;

declare function OH_ArkUI_SpanStyle_GetStart(spanStyle: interop.Pointer | interop.Reference<OH_ArkUI_SpanStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_SpanStyle | null, start: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_SpanStyle_GetStyledKey(spanStyle: interop.Pointer | interop.Reference<OH_ArkUI_SpanStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_SpanStyle | null, styledKey: interop.Pointer | interop.Reference<OH_ArkUI_StyledStringKey> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_SpanStyle_GetTextShadowStyle(spanStyle: interop.Pointer | interop.Reference<OH_ArkUI_SpanStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_SpanStyle | null, textShadowStyle: interop.Pointer | interop.Reference<OH_ArkUI_TextShadowStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextShadowStyle | null): ArkUI_ErrorCode;

declare function OH_ArkUI_SpanStyle_GetTextStyle(spanStyle: interop.Pointer | interop.Reference<OH_ArkUI_SpanStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_SpanStyle | null, textStyle: interop.Pointer | interop.Reference<OH_ArkUI_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextStyle | null): ArkUI_ErrorCode;

declare function OH_ArkUI_SpanStyle_GetUrlStyle(spanStyle: interop.Pointer | interop.Reference<OH_ArkUI_SpanStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_SpanStyle | null, urlStyle: interop.Pointer | interop.Reference<OH_ArkUI_UrlStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_UrlStyle | null): ArkUI_ErrorCode;

declare function OH_ArkUI_SpanStyle_GetUserDataSpan(spanStyle: interop.Pointer | interop.Reference<OH_ArkUI_SpanStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_SpanStyle | null, userDataSpan: interop.Pointer | interop.Reference<OH_ArkUI_UserDataSpan> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_UserDataSpan | null): ArkUI_ErrorCode;

declare function OH_ArkUI_SpanStyle_SetBackgroundColorStyle(spanStyle: interop.Pointer | interop.Reference<OH_ArkUI_SpanStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_SpanStyle | null, backgroundColorStyle: interop.Pointer | interop.Reference<OH_ArkUI_BackgroundColorStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_BackgroundColorStyle | null): ArkUI_ErrorCode;

declare function OH_ArkUI_SpanStyle_SetBaselineOffsetStyle(spanStyle: interop.Pointer | interop.Reference<OH_ArkUI_SpanStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_SpanStyle | null, baselineOffsetStyle: interop.Pointer | interop.Reference<OH_ArkUI_BaselineOffsetStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_BaselineOffsetStyle | null): ArkUI_ErrorCode;

declare function OH_ArkUI_SpanStyle_SetCustomSpan(spanStyle: interop.Pointer | interop.Reference<OH_ArkUI_SpanStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_SpanStyle | null, customSpan: interop.Pointer | interop.Reference<OH_ArkUI_CustomSpan> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_CustomSpan | null): ArkUI_ErrorCode;

declare function OH_ArkUI_SpanStyle_SetDecorationStyle(spanStyle: interop.Pointer | interop.Reference<OH_ArkUI_SpanStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_SpanStyle | null, decorationStyle: interop.Pointer | interop.Reference<OH_ArkUI_DecorationStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_DecorationStyle | null): ArkUI_ErrorCode;

declare function OH_ArkUI_SpanStyle_SetGestureStyle(spanStyle: interop.Pointer | interop.Reference<OH_ArkUI_SpanStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_SpanStyle | null, gestureStyle: interop.Pointer | interop.Reference<OH_ArkUI_GestureStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_GestureStyle | null): ArkUI_ErrorCode;

declare function OH_ArkUI_SpanStyle_SetImageAttachment(spanStyle: interop.Pointer | interop.Reference<OH_ArkUI_SpanStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_SpanStyle | null, imageAttachment: interop.Pointer | interop.Reference<OH_ArkUI_ImageAttachment> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ImageAttachment | null): ArkUI_ErrorCode;

declare function OH_ArkUI_SpanStyle_SetLength(spanStyle: interop.Pointer | interop.Reference<OH_ArkUI_SpanStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_SpanStyle | null, length: number): ArkUI_ErrorCode;

declare function OH_ArkUI_SpanStyle_SetLetterSpacingStyle(spanStyle: interop.Pointer | interop.Reference<OH_ArkUI_SpanStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_SpanStyle | null, letterSpacingStyle: interop.Pointer | interop.Reference<OH_ArkUI_LetterSpacingStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_LetterSpacingStyle | null): ArkUI_ErrorCode;

declare function OH_ArkUI_SpanStyle_SetLineHeightStyle(spanStyle: interop.Pointer | interop.Reference<OH_ArkUI_SpanStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_SpanStyle | null, lineHeightStyle: interop.Pointer | interop.Reference<OH_ArkUI_LineHeightStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_LineHeightStyle | null): ArkUI_ErrorCode;

declare function OH_ArkUI_SpanStyle_SetParagraphStyle(spanStyle: interop.Pointer | interop.Reference<OH_ArkUI_SpanStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_SpanStyle | null, paragraphStyle: interop.Pointer | interop.Reference<OH_ArkUI_ParagraphStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ParagraphStyle | null): ArkUI_ErrorCode;

declare function OH_ArkUI_SpanStyle_SetStart(spanStyle: interop.Pointer | interop.Reference<OH_ArkUI_SpanStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_SpanStyle | null, start: number): ArkUI_ErrorCode;

declare function OH_ArkUI_SpanStyle_SetTextShadowStyle(spanStyle: interop.Pointer | interop.Reference<OH_ArkUI_SpanStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_SpanStyle | null, textShadowStyle: interop.Pointer | interop.Reference<OH_ArkUI_TextShadowStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextShadowStyle | null): ArkUI_ErrorCode;

declare function OH_ArkUI_SpanStyle_SetTextStyle(spanStyle: interop.Pointer | interop.Reference<OH_ArkUI_SpanStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_SpanStyle | null, textStyle: interop.Pointer | interop.Reference<OH_ArkUI_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextStyle | null): ArkUI_ErrorCode;

declare function OH_ArkUI_SpanStyle_SetUrlStyle(spanStyle: interop.Pointer | interop.Reference<OH_ArkUI_SpanStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_SpanStyle | null, urlStyle: interop.Pointer | interop.Reference<OH_ArkUI_UrlStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_UrlStyle | null): ArkUI_ErrorCode;

declare function OH_ArkUI_SpanStyle_SetUserDataSpan(spanStyle: interop.Pointer | interop.Reference<OH_ArkUI_SpanStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_SpanStyle | null, userDataSpan: interop.Pointer | interop.Reference<OH_ArkUI_UserDataSpan> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_UserDataSpan | null): ArkUI_ErrorCode;

declare function OH_ArkUI_StartDrag(dragAction: interop.Pointer | interop.Reference<ArkUI_DragAction> | ArrayBufferLike | ArrayBufferView | ArkUI_DragAction | null): number;

declare const enum OH_ArkUI_StyledStringKey {

	UNSPECIFIED = -1,

	FONT = 0,

	DECORATION = 1,

	BASELINE_OFFSET = 2,

	LETTER_SPACING = 3,

	TEXT_SHADOW = 4,

	LINE_HEIGHT = 5,

	BACKGROUND_COLOR = 6,

	URL = 7,

	GESTURE = 100,

	PARAGRAPH_STYLE = 200,

	IMAGE = 300,

	CUSTOM_SPAN = 400,

	USER_DATA = 500
}

declare function OH_ArkUI_StyledString_AddPlaceholder(handle: interop.Pointer | interop.Reference<ArkUI_StyledString> | ArrayBufferLike | ArrayBufferView | ArkUI_StyledString | null, placeholder: interop.Pointer | interop.Reference<OH_Drawing_PlaceholderSpan> | ArrayBufferLike | ArrayBufferView | OH_Drawing_PlaceholderSpan | null): void;

declare function OH_ArkUI_StyledString_AddText(handle: interop.Pointer | interop.Reference<ArkUI_StyledString> | ArrayBufferLike | ArrayBufferView | ArkUI_StyledString | null, content: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function OH_ArkUI_StyledString_Create(style: interop.Pointer | interop.Reference<OH_Drawing_TypographyStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TypographyStyle | null, collection: interop.Pointer | interop.Reference<OH_Drawing_FontCollection> | ArrayBufferLike | ArrayBufferView | OH_Drawing_FontCollection | null): interop.Pointer | interop.Reference<ArkUI_StyledString> | null;

declare function OH_ArkUI_StyledString_CreateTypography(handle: interop.Pointer | interop.Reference<ArkUI_StyledString> | ArrayBufferLike | ArrayBufferView | ArkUI_StyledString | null): interop.Pointer | interop.Reference<OH_Drawing_Typography> | null;

declare function OH_ArkUI_StyledString_Descriptor_AppendStyledString(descriptor: interop.Pointer | interop.Reference<ArkUI_StyledString_Descriptor> | ArrayBufferLike | ArrayBufferView | ArkUI_StyledString_Descriptor | null, other: interop.Pointer | interop.Reference<ArkUI_StyledString_Descriptor> | ArrayBufferLike | ArrayBufferView | ArkUI_StyledString_Descriptor | null): ArkUI_ErrorCode;

declare function OH_ArkUI_StyledString_Descriptor_ClearStyles(descriptor: interop.Pointer | interop.Reference<ArkUI_StyledString_Descriptor> | ArrayBufferLike | ArrayBufferView | ArkUI_StyledString_Descriptor | null): ArkUI_ErrorCode;

declare function OH_ArkUI_StyledString_Descriptor_Create(): interop.Pointer | interop.Reference<ArkUI_StyledString_Descriptor> | null;

declare function OH_ArkUI_StyledString_Descriptor_CreateWithCustomSpan(value: interop.Pointer | interop.Reference<OH_ArkUI_CustomSpan> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_CustomSpan | null): interop.Pointer | interop.Reference<ArkUI_StyledString_Descriptor> | null;

declare function OH_ArkUI_StyledString_Descriptor_CreateWithImageAttachment(value: interop.Pointer | interop.Reference<OH_ArkUI_ImageAttachment> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_ImageAttachment | null): interop.Pointer | interop.Reference<ArkUI_StyledString_Descriptor> | null;

declare function OH_ArkUI_StyledString_Descriptor_CreateWithString(value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, styles: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_ArkUI_SpanStyle> | null> | ArrayBufferLike | ArrayBufferView | null, length: number): interop.Pointer | interop.Reference<ArkUI_StyledString_Descriptor> | null;

declare function OH_ArkUI_StyledString_Descriptor_Destroy(descriptor: interop.Pointer | interop.Reference<ArkUI_StyledString_Descriptor> | ArrayBufferLike | ArrayBufferView | ArkUI_StyledString_Descriptor | null): void;

declare function OH_ArkUI_StyledString_Descriptor_FromHtml(descriptor: interop.Pointer | interop.Reference<ArkUI_StyledString_Descriptor> | ArrayBufferLike | ArrayBufferView | ArkUI_StyledString_Descriptor | null, html: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_StyledString_Descriptor_GetLength(descriptor: interop.Pointer | interop.Reference<ArkUI_StyledString_Descriptor> | ArrayBufferLike | ArrayBufferView | ArkUI_StyledString_Descriptor | null, length: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_StyledString_Descriptor_GetString(descriptor: interop.Pointer | interop.Reference<ArkUI_StyledString_Descriptor> | ArrayBufferLike | ArrayBufferView | ArkUI_StyledString_Descriptor | null, buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, bufferSize: number, writeLength: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_StyledString_Descriptor_GetStyles(descriptor: interop.Pointer | interop.Reference<ArkUI_StyledString_Descriptor> | ArrayBufferLike | ArrayBufferView | ArkUI_StyledString_Descriptor | null, start: number, length: number, styledKey: OH_ArkUI_StyledStringKey, styles: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_ArkUI_SpanStyle> | null> | ArrayBufferLike | ArrayBufferView | null, stylesSize: number, writeLength: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_StyledString_Descriptor_InsertString(descriptor: interop.Pointer | interop.Reference<ArkUI_StyledString_Descriptor> | ArrayBufferLike | ArrayBufferView | ArkUI_StyledString_Descriptor | null, start: number, string: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_StyledString_Descriptor_InsertStyledString(descriptor: interop.Pointer | interop.Reference<ArkUI_StyledString_Descriptor> | ArrayBufferLike | ArrayBufferView | ArkUI_StyledString_Descriptor | null, start: number, other: interop.Pointer | interop.Reference<ArkUI_StyledString_Descriptor> | ArrayBufferLike | ArrayBufferView | ArkUI_StyledString_Descriptor | null): ArkUI_ErrorCode;

declare function OH_ArkUI_StyledString_Descriptor_InvalidateCustomSpan(descriptor: interop.Pointer | interop.Reference<ArkUI_StyledString_Descriptor> | ArrayBufferLike | ArrayBufferView | ArkUI_StyledString_Descriptor | null): ArkUI_ErrorCode;

declare function OH_ArkUI_StyledString_Descriptor_IsEqual(firstDescriptor: interop.Pointer | interop.Reference<ArkUI_StyledString_Descriptor> | ArrayBufferLike | ArrayBufferView | ArkUI_StyledString_Descriptor | null, secondDescriptor: interop.Pointer | interop.Reference<ArkUI_StyledString_Descriptor> | ArrayBufferLike | ArrayBufferView | ArkUI_StyledString_Descriptor | null, isEqual: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_StyledString_Descriptor_RemoveString(descriptor: interop.Pointer | interop.Reference<ArkUI_StyledString_Descriptor> | ArrayBufferLike | ArrayBufferView | ArkUI_StyledString_Descriptor | null, start: number, length: number): ArkUI_ErrorCode;

declare function OH_ArkUI_StyledString_Descriptor_RemoveStyle(descriptor: interop.Pointer | interop.Reference<ArkUI_StyledString_Descriptor> | ArrayBufferLike | ArrayBufferView | ArkUI_StyledString_Descriptor | null, start: number, length: number, styledKey: OH_ArkUI_StyledStringKey): ArkUI_ErrorCode;

declare function OH_ArkUI_StyledString_Descriptor_ReplaceString(descriptor: interop.Pointer | interop.Reference<ArkUI_StyledString_Descriptor> | ArrayBufferLike | ArrayBufferView | ArkUI_StyledString_Descriptor | null, start: number, length: number, string: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_StyledString_Descriptor_ReplaceStyle(descriptor: interop.Pointer | interop.Reference<ArkUI_StyledString_Descriptor> | ArrayBufferLike | ArrayBufferView | ArkUI_StyledString_Descriptor | null, spanStyle: interop.Pointer | interop.Reference<OH_ArkUI_SpanStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_SpanStyle | null): ArkUI_ErrorCode;

declare function OH_ArkUI_StyledString_Descriptor_ReplaceStyledString(descriptor: interop.Pointer | interop.Reference<ArkUI_StyledString_Descriptor> | ArrayBufferLike | ArrayBufferView | ArkUI_StyledString_Descriptor | null, start: number, length: number, other: interop.Pointer | interop.Reference<ArkUI_StyledString_Descriptor> | ArrayBufferLike | ArrayBufferView | ArkUI_StyledString_Descriptor | null): ArkUI_ErrorCode;

declare function OH_ArkUI_StyledString_Descriptor_SetStyle(descriptor: interop.Pointer | interop.Reference<ArkUI_StyledString_Descriptor> | ArrayBufferLike | ArrayBufferView | ArkUI_StyledString_Descriptor | null, spanStyle: interop.Pointer | interop.Reference<OH_ArkUI_SpanStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_SpanStyle | null): ArkUI_ErrorCode;

declare function OH_ArkUI_StyledString_Descriptor_SubStyledString(descriptor: interop.Pointer | interop.Reference<ArkUI_StyledString_Descriptor> | ArrayBufferLike | ArrayBufferView | ArkUI_StyledString_Descriptor | null, subDescriptor: interop.Pointer | interop.Reference<ArkUI_StyledString_Descriptor> | ArrayBufferLike | ArrayBufferView | ArkUI_StyledString_Descriptor | null, start: number, length: number): ArkUI_ErrorCode;

declare function OH_ArkUI_StyledString_Destroy(handle: interop.Pointer | interop.Reference<ArkUI_StyledString> | ArrayBufferLike | ArrayBufferView | ArkUI_StyledString | null): void;

declare function OH_ArkUI_StyledString_PopTextStyle(handle: interop.Pointer | interop.Reference<ArkUI_StyledString> | ArrayBufferLike | ArrayBufferView | ArkUI_StyledString | null): void;

declare function OH_ArkUI_StyledString_PushTextStyle(handle: interop.Pointer | interop.Reference<ArkUI_StyledString> | ArrayBufferLike | ArrayBufferView | ArkUI_StyledString | null, style: interop.Pointer | interop.Reference<OH_Drawing_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_Drawing_TextStyle | null): void;

declare const enum OH_ArkUI_SuperscriptStyle {

	NORMAL = 0,

	SUPERSCRIPT = 1,

	SUBSCRIPT = 2
}

declare function OH_ArkUI_SwipeGesture_GetAngle(event: interop.Pointer | interop.Reference<ArkUI_GestureEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_GestureEvent | null): number;

declare function OH_ArkUI_SwipeGesture_GetVelocity(event: interop.Pointer | interop.Reference<ArkUI_GestureEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_GestureEvent | null): number;

declare function OH_ArkUI_SwiperArrowStyle_Create(): interop.Pointer | interop.Reference<ArkUI_SwiperArrowStyle> | null;

declare function OH_ArkUI_SwiperArrowStyle_Destroy(arrowStyle: interop.Pointer | interop.Reference<ArkUI_SwiperArrowStyle> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperArrowStyle | null): void;

declare function OH_ArkUI_SwiperArrowStyle_GetArrowColor(arrowStyle: interop.Pointer | interop.Reference<ArkUI_SwiperArrowStyle> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperArrowStyle | null): number;

declare function OH_ArkUI_SwiperArrowStyle_GetArrowSize(arrowStyle: interop.Pointer | interop.Reference<ArkUI_SwiperArrowStyle> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperArrowStyle | null): number;

declare function OH_ArkUI_SwiperArrowStyle_GetBackgroundColor(arrowStyle: interop.Pointer | interop.Reference<ArkUI_SwiperArrowStyle> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperArrowStyle | null): number;

declare function OH_ArkUI_SwiperArrowStyle_GetBackgroundSize(arrowStyle: interop.Pointer | interop.Reference<ArkUI_SwiperArrowStyle> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperArrowStyle | null): number;

declare function OH_ArkUI_SwiperArrowStyle_GetShowBackground(arrowStyle: interop.Pointer | interop.Reference<ArkUI_SwiperArrowStyle> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperArrowStyle | null): number;

declare function OH_ArkUI_SwiperArrowStyle_GetShowSidebarMiddle(arrowStyle: interop.Pointer | interop.Reference<ArkUI_SwiperArrowStyle> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperArrowStyle | null): number;

declare function OH_ArkUI_SwiperArrowStyle_SetArrowColor(arrowStyle: interop.Pointer | interop.Reference<ArkUI_SwiperArrowStyle> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperArrowStyle | null, arrowColor: number): void;

declare function OH_ArkUI_SwiperArrowStyle_SetArrowSize(arrowStyle: interop.Pointer | interop.Reference<ArkUI_SwiperArrowStyle> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperArrowStyle | null, arrowSize: number): void;

declare function OH_ArkUI_SwiperArrowStyle_SetBackgroundColor(arrowStyle: interop.Pointer | interop.Reference<ArkUI_SwiperArrowStyle> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperArrowStyle | null, backgroundColor: number): void;

declare function OH_ArkUI_SwiperArrowStyle_SetBackgroundSize(arrowStyle: interop.Pointer | interop.Reference<ArkUI_SwiperArrowStyle> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperArrowStyle | null, backgroundSize: number): void;

declare function OH_ArkUI_SwiperArrowStyle_SetShowBackground(arrowStyle: interop.Pointer | interop.Reference<ArkUI_SwiperArrowStyle> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperArrowStyle | null, showBackground: number): void;

declare function OH_ArkUI_SwiperArrowStyle_SetShowSidebarMiddle(arrowStyle: interop.Pointer | interop.Reference<ArkUI_SwiperArrowStyle> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperArrowStyle | null, showSidebarMiddle: number): void;

declare function OH_ArkUI_SwiperDigitIndicator_Create(): interop.Pointer | interop.Reference<ArkUI_SwiperDigitIndicator> | null;

declare function OH_ArkUI_SwiperDigitIndicator_Destroy(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperDigitIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperDigitIndicator | null): void;

declare function OH_ArkUI_SwiperDigitIndicator_GetBottomPosition(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperDigitIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperDigitIndicator | null): number;

declare function OH_ArkUI_SwiperDigitIndicator_GetEndPosition(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperDigitIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperDigitIndicator | null): number;

declare function OH_ArkUI_SwiperDigitIndicator_GetFontColor(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperDigitIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperDigitIndicator | null): number;

declare function OH_ArkUI_SwiperDigitIndicator_GetFontSize(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperDigitIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperDigitIndicator | null): number;

declare function OH_ArkUI_SwiperDigitIndicator_GetFontWeight(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperDigitIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperDigitIndicator | null): ArkUI_FontWeight;

declare function OH_ArkUI_SwiperDigitIndicator_GetIgnoreSizeOfBottom(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperDigitIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperDigitIndicator | null): number;

declare function OH_ArkUI_SwiperDigitIndicator_GetSelectedFontColor(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperDigitIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperDigitIndicator | null): number;

declare function OH_ArkUI_SwiperDigitIndicator_GetSelectedFontSize(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperDigitIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperDigitIndicator | null): number;

declare function OH_ArkUI_SwiperDigitIndicator_GetSelectedFontWeight(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperDigitIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperDigitIndicator | null): ArkUI_FontWeight;

declare function OH_ArkUI_SwiperDigitIndicator_GetStartPosition(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperDigitIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperDigitIndicator | null): number;

declare function OH_ArkUI_SwiperDigitIndicator_GetTopPosition(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperDigitIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperDigitIndicator | null): number;

declare function OH_ArkUI_SwiperDigitIndicator_SetBottomPosition(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperDigitIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperDigitIndicator | null, value: number): void;

declare function OH_ArkUI_SwiperDigitIndicator_SetEndPosition(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperDigitIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperDigitIndicator | null, value: number): void;

declare function OH_ArkUI_SwiperDigitIndicator_SetFontColor(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperDigitIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperDigitIndicator | null, color: number): void;

declare function OH_ArkUI_SwiperDigitIndicator_SetFontSize(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperDigitIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperDigitIndicator | null, size: number): void;

declare function OH_ArkUI_SwiperDigitIndicator_SetFontWeight(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperDigitIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperDigitIndicator | null, fontWeight: ArkUI_FontWeight): void;

declare function OH_ArkUI_SwiperDigitIndicator_SetIgnoreSizeOfBottom(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperDigitIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperDigitIndicator | null, ignoreSize: number): void;

declare function OH_ArkUI_SwiperDigitIndicator_SetSelectedFontColor(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperDigitIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperDigitIndicator | null, selectedColor: number): void;

declare function OH_ArkUI_SwiperDigitIndicator_SetSelectedFontSize(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperDigitIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperDigitIndicator | null, size: number): void;

declare function OH_ArkUI_SwiperDigitIndicator_SetSelectedFontWeight(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperDigitIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperDigitIndicator | null, selectedFontWeight: ArkUI_FontWeight): void;

declare function OH_ArkUI_SwiperDigitIndicator_SetStartPosition(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperDigitIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperDigitIndicator | null, value: number): void;

declare function OH_ArkUI_SwiperDigitIndicator_SetTopPosition(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperDigitIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperDigitIndicator | null, value: number): void;

declare function OH_ArkUI_SwiperIndicator_Create(type: ArkUI_SwiperIndicatorType): interop.Pointer | interop.Reference<ArkUI_SwiperIndicator> | null;

declare function OH_ArkUI_SwiperIndicator_Dispose(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperIndicator | null): void;

declare function OH_ArkUI_SwiperIndicator_GetBottomPosition(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperIndicator | null): number;

declare function OH_ArkUI_SwiperIndicator_GetColor(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperIndicator | null): number;

declare function OH_ArkUI_SwiperIndicator_GetEndPosition(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperIndicator | null): number;

declare function OH_ArkUI_SwiperIndicator_GetIgnoreSizeOfBottom(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperIndicator | null): number;

declare function OH_ArkUI_SwiperIndicator_GetItemHeight(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperIndicator | null): number;

declare function OH_ArkUI_SwiperIndicator_GetItemWidth(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperIndicator | null): number;

declare function OH_ArkUI_SwiperIndicator_GetMask(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperIndicator | null): number;

declare function OH_ArkUI_SwiperIndicator_GetMaxDisplayCount(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperIndicator | null): number;

declare function OH_ArkUI_SwiperIndicator_GetSelectedColor(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperIndicator | null): number;

declare function OH_ArkUI_SwiperIndicator_GetSelectedItemHeight(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperIndicator | null): number;

declare function OH_ArkUI_SwiperIndicator_GetSelectedItemWidth(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperIndicator | null): number;

declare function OH_ArkUI_SwiperIndicator_GetSpace(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperIndicator | null): number;

declare function OH_ArkUI_SwiperIndicator_GetStartPosition(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperIndicator | null): number;

declare function OH_ArkUI_SwiperIndicator_GetTopPosition(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperIndicator | null): number;

declare function OH_ArkUI_SwiperIndicator_SetBottomPosition(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperIndicator | null, value: number): void;

declare function OH_ArkUI_SwiperIndicator_SetColor(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperIndicator | null, color: number): void;

declare function OH_ArkUI_SwiperIndicator_SetEndPosition(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperIndicator | null, value: number): void;

declare function OH_ArkUI_SwiperIndicator_SetIgnoreSizeOfBottom(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperIndicator | null, ignoreSize: number): void;

declare function OH_ArkUI_SwiperIndicator_SetItemHeight(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperIndicator | null, value: number): void;

declare function OH_ArkUI_SwiperIndicator_SetItemWidth(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperIndicator | null, value: number): void;

declare function OH_ArkUI_SwiperIndicator_SetMask(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperIndicator | null, mask: number): void;

declare function OH_ArkUI_SwiperIndicator_SetMaxDisplayCount(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperIndicator | null, maxDisplayCount: number): number;

declare function OH_ArkUI_SwiperIndicator_SetSelectedColor(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperIndicator | null, selectedColor: number): void;

declare function OH_ArkUI_SwiperIndicator_SetSelectedItemHeight(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperIndicator | null, value: number): void;

declare function OH_ArkUI_SwiperIndicator_SetSelectedItemWidth(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperIndicator | null, value: number): void;

declare function OH_ArkUI_SwiperIndicator_SetSpace(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperIndicator | null, space: number): void;

declare function OH_ArkUI_SwiperIndicator_SetStartPosition(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperIndicator | null, value: number): void;

declare function OH_ArkUI_SwiperIndicator_SetTopPosition(indicator: interop.Pointer | interop.Reference<ArkUI_SwiperIndicator> | ArrayBufferLike | ArrayBufferView | ArkUI_SwiperIndicator | null, value: number): void;

declare function OH_ArkUI_Swiper_FakeDragBy(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, offset: number, isConsumedOffset: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_Swiper_FinishAnimation(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null): number;

declare function OH_ArkUI_Swiper_IsFakeDragging(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, isFakeDragging: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_Swiper_ShowNext(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null): number;

declare function OH_ArkUI_Swiper_ShowPrevious(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null): number;

declare function OH_ArkUI_Swiper_StartFakeDrag(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, isSuccessful: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_Swiper_StopFakeDrag(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null, isSuccessful: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_SystemFontStyleEvent_GetFontSizeScale(event: interop.Pointer | interop.Reference<ArkUI_SystemFontStyleEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_SystemFontStyleEvent | null): number;

declare function OH_ArkUI_SystemFontStyleEvent_GetFontWeightScale(event: interop.Pointer | interop.Reference<ArkUI_SystemFontStyleEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_SystemFontStyleEvent | null): number;

declare function OH_ArkUI_TextCascadePickerRangeContentArray_Create(length: number): interop.Pointer | interop.Reference<ArkUI_TextCascadePickerRangeContentArray> | null;

declare function OH_ArkUI_TextCascadePickerRangeContentArray_Destroy(handle: interop.Pointer | interop.Reference<ArkUI_TextCascadePickerRangeContentArray> | ArrayBufferLike | ArrayBufferView | ArkUI_TextCascadePickerRangeContentArray | null): void;

declare function OH_ArkUI_TextCascadePickerRangeContentArray_SetChildAtIndex(handle: interop.Pointer | interop.Reference<ArkUI_TextCascadePickerRangeContentArray> | ArrayBufferLike | ArrayBufferView | ArkUI_TextCascadePickerRangeContentArray | null, child: interop.Pointer | interop.Reference<ArkUI_TextCascadePickerRangeContentArray> | ArrayBufferLike | ArrayBufferView | ArkUI_TextCascadePickerRangeContentArray | null, index: number): void;

declare function OH_ArkUI_TextCascadePickerRangeContentArray_SetTextAtIndex(handle: interop.Pointer | interop.Reference<ArkUI_TextCascadePickerRangeContentArray> | ArrayBufferLike | ArrayBufferView | ArkUI_TextCascadePickerRangeContentArray | null, text: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, index: number): void;

declare function OH_ArkUI_TextContentBaseController_Create(): interop.Pointer | interop.Reference<ArkUI_TextContentBaseController> | null;

declare function OH_ArkUI_TextContentBaseController_DeleteBackward(controller: interop.Pointer | interop.Reference<ArkUI_TextContentBaseController> | ArrayBufferLike | ArrayBufferView | ArkUI_TextContentBaseController | null): void;

declare function OH_ArkUI_TextContentBaseController_Dispose(controller: interop.Pointer | interop.Reference<ArkUI_TextContentBaseController> | ArrayBufferLike | ArrayBufferView | ArkUI_TextContentBaseController | null): void;

declare function OH_ArkUI_TextContentBaseController_ScrollToVisible(controller: interop.Pointer | interop.Reference<ArkUI_TextContentBaseController> | ArrayBufferLike | ArrayBufferView | ArkUI_TextContentBaseController | null, start: number, end: number): void;

interface OH_ArkUI_TextDataDetectorConfig {
}
declare var OH_ArkUI_TextDataDetectorConfig: interop.StructType<OH_ArkUI_TextDataDetectorConfig>;

declare function OH_ArkUI_TextDataDetectorConfig_Create(): interop.Pointer | interop.Reference<OH_ArkUI_TextDataDetectorConfig> | null;

declare function OH_ArkUI_TextDataDetectorConfig_Destroy(config: interop.Pointer | interop.Reference<OH_ArkUI_TextDataDetectorConfig> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextDataDetectorConfig | null): void;

declare function OH_ArkUI_TextDataDetectorConfig_GetColor(config: interop.Pointer | interop.Reference<OH_ArkUI_TextDataDetectorConfig> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextDataDetectorConfig | null, color: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextDataDetectorConfig_GetDecorationStyleOptions(config: interop.Pointer | interop.Reference<OH_ArkUI_TextDataDetectorConfig> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextDataDetectorConfig | null, decoration: interop.Pointer | interop.Reference<OH_ArkUI_DecorationStyleOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_DecorationStyleOptions | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextDataDetectorConfig_GetEnablePreviewMenu(config: interop.Pointer | interop.Reference<OH_ArkUI_TextDataDetectorConfig> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextDataDetectorConfig | null, enablePreviewMenu: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextDataDetectorConfig_GetTypes(config: interop.Pointer | interop.Reference<OH_ArkUI_TextDataDetectorConfig> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextDataDetectorConfig | null, buffer: interop.Pointer | interop.Reference<ArkUI_TextDataDetectorType> | ArrayBufferLike | ArrayBufferView | null, bufferSize: number, writeLength: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextDataDetectorConfig_RegisterOnDetectResultUpdateCallback(config: interop.Pointer | interop.Reference<OH_ArkUI_TextDataDetectorConfig> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextDataDetectorConfig | null, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callback: interop.FunctionReference<(p1: string | null, p2: number, p3: interop.Pointer | interop.Reference<any> | null) => void>): ArkUI_ErrorCode;

declare function OH_ArkUI_TextDataDetectorConfig_SetColor(config: interop.Pointer | interop.Reference<OH_ArkUI_TextDataDetectorConfig> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextDataDetectorConfig | null, color: number): ArkUI_ErrorCode;

declare function OH_ArkUI_TextDataDetectorConfig_SetDecorationStyleOptions(config: interop.Pointer | interop.Reference<OH_ArkUI_TextDataDetectorConfig> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextDataDetectorConfig | null, decoration: interop.Pointer | interop.Reference<OH_ArkUI_DecorationStyleOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_DecorationStyleOptions | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextDataDetectorConfig_SetEnablePreviewMenu(config: interop.Pointer | interop.Reference<OH_ArkUI_TextDataDetectorConfig> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextDataDetectorConfig | null, enablePreviewMenu: boolean): ArkUI_ErrorCode;

declare function OH_ArkUI_TextDataDetectorConfig_SetTypes(config: interop.Pointer | interop.Reference<OH_ArkUI_TextDataDetectorConfig> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextDataDetectorConfig | null, types: interop.Pointer | interop.Reference<ArkUI_TextDataDetectorType> | ArrayBufferLike | ArrayBufferView | null, length: number): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditMenuOptions_Create(): interop.Pointer | interop.Reference<ArkUI_TextEditMenuOptions> | null;

declare function OH_ArkUI_TextEditMenuOptions_Dispose(editMenuOptions: interop.Pointer | interop.Reference<ArkUI_TextEditMenuOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_TextEditMenuOptions | null): void;

declare function OH_ArkUI_TextEditMenuOptions_RegisterOnCreateMenuCallback(editMenuOptions: interop.Pointer | interop.Reference<ArkUI_TextEditMenuOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_TextEditMenuOptions | null, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, cb: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_TextMenuItemArray> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditMenuOptions_RegisterOnMenuItemClickCallback(editMenuOptions: interop.Pointer | interop.Reference<ArkUI_TextEditMenuOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_TextEditMenuOptions | null, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, cb: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_TextMenuItem> | null, p2: number, p3: number, p4: interop.Pointer | interop.Reference<any> | null) => boolean>): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditMenuOptions_RegisterOnPrepareMenuCallback(editMenuOptions: interop.Pointer | interop.Reference<ArkUI_TextEditMenuOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_TextEditMenuOptions | null, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, cb: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<ArkUI_TextMenuItemArray> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>): ArkUI_ErrorCode;

interface OH_ArkUI_TextEditorChangeEvent {
}
declare var OH_ArkUI_TextEditorChangeEvent: interop.StructType<OH_ArkUI_TextEditorChangeEvent>;

declare function OH_ArkUI_TextEditorChangeEvent_GetPreviewStyledString(event: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorChangeEvent> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorChangeEvent | null, descriptor: interop.Pointer | interop.Reference<ArkUI_StyledString_Descriptor> | ArrayBufferLike | ArrayBufferView | ArkUI_StyledString_Descriptor | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorChangeEvent_GetRangeBefore(event: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorChangeEvent> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorChangeEvent | null, start: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, end: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorChangeEvent_GetReplacementStyledString(event: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorChangeEvent> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorChangeEvent | null, descriptor: interop.Pointer | interop.Reference<ArkUI_StyledString_Descriptor> | ArrayBufferLike | ArrayBufferView | ArkUI_StyledString_Descriptor | null): ArkUI_ErrorCode;

interface OH_ArkUI_TextEditorParagraphStyle {
}
declare var OH_ArkUI_TextEditorParagraphStyle: interop.StructType<OH_ArkUI_TextEditorParagraphStyle>;

declare function OH_ArkUI_TextEditorParagraphStyle_Create(): interop.Pointer | interop.Reference<OH_ArkUI_TextEditorParagraphStyle> | null;

declare function OH_ArkUI_TextEditorParagraphStyle_Destroy(style: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorParagraphStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorParagraphStyle | null): void;

declare function OH_ArkUI_TextEditorParagraphStyle_GetLeadingMarginHeight(style: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorParagraphStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorParagraphStyle | null, height: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorParagraphStyle_GetLeadingMarginPixelMap(style: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorParagraphStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorParagraphStyle | null, pixelmap: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_PixelmapNative> | null> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorParagraphStyle_GetLeadingMarginWidth(style: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorParagraphStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorParagraphStyle | null, width: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorParagraphStyle_GetLineBreakStrategy(style: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorParagraphStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorParagraphStyle | null, lineBreakStrategy: interop.Pointer | interop.Reference<OH_ArkUI_LineBreakStrategy> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorParagraphStyle_GetParagraphSpacing(style: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorParagraphStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorParagraphStyle | null, paragraphSpacing: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorParagraphStyle_GetTextAlign(style: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorParagraphStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorParagraphStyle | null, align: interop.Pointer | interop.Reference<ArkUI_TextAlignment> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorParagraphStyle_GetTextDirection(style: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorParagraphStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorParagraphStyle | null, textDirection: interop.Pointer | interop.Reference<ArkUI_TextDirection> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorParagraphStyle_GetTextVerticalAlign(style: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorParagraphStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorParagraphStyle | null, verticalAlignment: interop.Pointer | interop.Reference<ArkUI_TextVerticalAlignment> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorParagraphStyle_GetWordBreak(style: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorParagraphStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorParagraphStyle | null, wordBreak: interop.Pointer | interop.Reference<ArkUI_WordBreak> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorParagraphStyle_SetLeadingMarginHeight(style: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorParagraphStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorParagraphStyle | null, height: number): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorParagraphStyle_SetLeadingMarginPixelMap(style: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorParagraphStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorParagraphStyle | null, pixelmap: interop.Pointer | interop.Reference<OH_PixelmapNative> | ArrayBufferLike | ArrayBufferView | OH_PixelmapNative | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorParagraphStyle_SetLeadingMarginWidth(style: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorParagraphStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorParagraphStyle | null, width: number): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorParagraphStyle_SetLineBreakStrategy(style: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorParagraphStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorParagraphStyle | null, lineBreakStrategy: OH_ArkUI_LineBreakStrategy): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorParagraphStyle_SetParagraphSpacing(style: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorParagraphStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorParagraphStyle | null, paragraphSpacing: number): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorParagraphStyle_SetTextAlign(style: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorParagraphStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorParagraphStyle | null, align: ArkUI_TextAlignment): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorParagraphStyle_SetTextDirection(style: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorParagraphStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorParagraphStyle | null, textDirection: ArkUI_TextDirection): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorParagraphStyle_SetTextVerticalAlign(style: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorParagraphStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorParagraphStyle | null, verticalAlignment: ArkUI_TextVerticalAlignment): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorParagraphStyle_SetWordBreak(style: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorParagraphStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorParagraphStyle | null, wordBreak: ArkUI_WordBreak): ArkUI_ErrorCode;

interface OH_ArkUI_TextEditorPlaceholderOptions {
}
declare var OH_ArkUI_TextEditorPlaceholderOptions: interop.StructType<OH_ArkUI_TextEditorPlaceholderOptions>;

declare function OH_ArkUI_TextEditorPlaceholderOptions_Create(): interop.Pointer | interop.Reference<OH_ArkUI_TextEditorPlaceholderOptions> | null;

declare function OH_ArkUI_TextEditorPlaceholderOptions_Destroy(options: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorPlaceholderOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorPlaceholderOptions | null): void;

declare function OH_ArkUI_TextEditorPlaceholderOptions_GetFontColor(options: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorPlaceholderOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorPlaceholderOptions | null, fontColor: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorPlaceholderOptions_GetFontFamily(options: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorPlaceholderOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorPlaceholderOptions | null, buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, bufferSize: number, writeLength: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorPlaceholderOptions_GetFontSize(options: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorPlaceholderOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorPlaceholderOptions | null, fontSize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorPlaceholderOptions_GetFontStyle(options: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorPlaceholderOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorPlaceholderOptions | null, fontStyle: interop.Pointer | interop.Reference<ArkUI_FontStyle> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorPlaceholderOptions_GetFontWeight(options: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorPlaceholderOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorPlaceholderOptions | null, fontWeight: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorPlaceholderOptions_GetValue(options: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorPlaceholderOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorPlaceholderOptions | null, buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, bufferSize: number, writeLength: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorPlaceholderOptions_SetFontColor(options: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorPlaceholderOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorPlaceholderOptions | null, fontColor: number): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorPlaceholderOptions_SetFontFamily(options: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorPlaceholderOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorPlaceholderOptions | null, fontFamily: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorPlaceholderOptions_SetFontSize(options: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorPlaceholderOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorPlaceholderOptions | null, fontSize: number): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorPlaceholderOptions_SetFontStyle(options: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorPlaceholderOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorPlaceholderOptions | null, fontStyle: ArkUI_FontStyle): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorPlaceholderOptions_SetFontWeight(options: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorPlaceholderOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorPlaceholderOptions | null, fontWeight: number): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorPlaceholderOptions_SetValue(options: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorPlaceholderOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorPlaceholderOptions | null, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare const enum OH_ArkUI_TextEditorResponseType {

	RIGHT_CLICK = 0,

	LONG_PRESS = 1,

	SELECT = 2,

	DEFAULT = 3
}

interface OH_ArkUI_TextEditorSelectionMenuOptions {
}
declare var OH_ArkUI_TextEditorSelectionMenuOptions: interop.StructType<OH_ArkUI_TextEditorSelectionMenuOptions>;

declare function OH_ArkUI_TextEditorSelectionMenuOptions_Create(): interop.Pointer | interop.Reference<OH_ArkUI_TextEditorSelectionMenuOptions> | null;

declare function OH_ArkUI_TextEditorSelectionMenuOptions_Destroy(options: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorSelectionMenuOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorSelectionMenuOptions | null): void;

declare function OH_ArkUI_TextEditorSelectionMenuOptions_GetContentNode(options: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorSelectionMenuOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorSelectionMenuOptions | null, node: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<ArkUI_Node> | null> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorSelectionMenuOptions_GetHapticFeedbackMode(options: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorSelectionMenuOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorSelectionMenuOptions | null, mode: interop.Pointer | interop.Reference<OH_ArkUI_HapticFeedbackMode> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorSelectionMenuOptions_GetMenuType(options: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorSelectionMenuOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorSelectionMenuOptions | null, menuType: interop.Pointer | interop.Reference<OH_ArkUI_TextMenuType> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorSelectionMenuOptions_GetResponseType(options: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorSelectionMenuOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorSelectionMenuOptions | null, responseType: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorResponseType> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorSelectionMenuOptions_GetSpanType(options: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorSelectionMenuOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorSelectionMenuOptions | null, textEditorSpanType: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorSpanType> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorSelectionMenuOptions_RegisterOnMenuAppearCallback(options: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorSelectionMenuOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorSelectionMenuOptions | null, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callback: interop.FunctionReference<(p1: number, p2: number, p3: interop.Pointer | interop.Reference<any> | null) => void>): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorSelectionMenuOptions_RegisterOnMenuDisappearCallback(options: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorSelectionMenuOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorSelectionMenuOptions | null, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorSelectionMenuOptions_RegisterOnMenuHideCallback(options: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorSelectionMenuOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorSelectionMenuOptions | null, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callback: interop.FunctionReference<(p1: number, p2: number, p3: interop.Pointer | interop.Reference<any> | null) => void>): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorSelectionMenuOptions_RegisterOnMenuShowCallback(options: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorSelectionMenuOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorSelectionMenuOptions | null, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callback: interop.FunctionReference<(p1: number, p2: number, p3: interop.Pointer | interop.Reference<any> | null) => void>): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorSelectionMenuOptions_SetContentNode(options: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorSelectionMenuOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorSelectionMenuOptions | null, node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorSelectionMenuOptions_SetHapticFeedbackMode(options: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorSelectionMenuOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorSelectionMenuOptions | null, mode: OH_ArkUI_HapticFeedbackMode): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorSelectionMenuOptions_SetMenuType(options: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorSelectionMenuOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorSelectionMenuOptions | null, menuType: OH_ArkUI_TextMenuType): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorSelectionMenuOptions_SetResponseType(options: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorSelectionMenuOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorSelectionMenuOptions | null, responseType: OH_ArkUI_TextEditorResponseType): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorSelectionMenuOptions_SetSpanType(options: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorSelectionMenuOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorSelectionMenuOptions | null, textEditorSpanType: OH_ArkUI_TextEditorSpanType): ArkUI_ErrorCode;

declare const enum OH_ArkUI_TextEditorSpanType {

	TEXT = 0,

	IMAGE = 1,

	MIXED = 2,

	BUILDER = 3,

	DEFAULT = 4
}

interface OH_ArkUI_TextEditorStyledStringController {
}
declare var OH_ArkUI_TextEditorStyledStringController: interop.StructType<OH_ArkUI_TextEditorStyledStringController>;

declare function OH_ArkUI_TextEditorStyledStringController_CloseSelectionMenu(controller: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorStyledStringController> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorStyledStringController | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorStyledStringController_Create(): interop.Pointer | interop.Reference<OH_ArkUI_TextEditorStyledStringController> | null;

declare function OH_ArkUI_TextEditorStyledStringController_DeleteBackward(controller: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorStyledStringController> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorStyledStringController | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorStyledStringController_Destroy(controller: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorStyledStringController> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorStyledStringController | null): void;

declare function OH_ArkUI_TextEditorStyledStringController_GetCaretOffset(controller: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorStyledStringController> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorStyledStringController | null, caretOffset: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorStyledStringController_GetCaretRect(controller: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorStyledStringController> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorStyledStringController | null, rect: interop.Pointer | interop.Reference<ArkUI_Rect> | ArrayBufferLike | ArrayBufferView | ArkUI_Rect | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorStyledStringController_GetPreviewText(controller: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorStyledStringController> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorStyledStringController | null, offset: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, bufferSize: number, writeLength: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorStyledStringController_GetSelection(controller: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorStyledStringController> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorStyledStringController | null, start: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, end: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorStyledStringController_GetStyledString(controller: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorStyledStringController> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorStyledStringController | null, descriptor: interop.Pointer | interop.Reference<ArkUI_StyledString_Descriptor> | ArrayBufferLike | ArrayBufferView | ArkUI_StyledString_Descriptor | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorStyledStringController_GetTypingStyle(controller: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorStyledStringController> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorStyledStringController | null, style: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorTextStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorTextStyle | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorStyledStringController_IsEditing(controller: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorStyledStringController> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorStyledStringController | null, isEditing: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorStyledStringController_SetCaretOffset(controller: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorStyledStringController> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorStyledStringController | null, caretOffset: number): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorStyledStringController_SetSelection(controller: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorStyledStringController> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorStyledStringController | null, start: number, end: number, menuPolicy: ArkUI_MenuPolicy): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorStyledStringController_SetStyledPlaceholder(controller: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorStyledStringController> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorStyledStringController | null, descriptor: interop.Pointer | interop.Reference<ArkUI_StyledString_Descriptor> | ArrayBufferLike | ArrayBufferView | ArkUI_StyledString_Descriptor | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorStyledStringController_SetStyledString(controller: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorStyledStringController> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorStyledStringController | null, descriptor: interop.Pointer | interop.Reference<ArkUI_StyledString_Descriptor> | ArrayBufferLike | ArrayBufferView | ArkUI_StyledString_Descriptor | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorStyledStringController_SetTypingParagraphStyle(controller: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorStyledStringController> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorStyledStringController | null, style: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorParagraphStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorParagraphStyle | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorStyledStringController_SetTypingStyle(controller: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorStyledStringController> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorStyledStringController | null, style: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorTextStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorTextStyle | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorStyledStringController_StopEditing(controller: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorStyledStringController> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorStyledStringController | null): ArkUI_ErrorCode;

interface OH_ArkUI_TextEditorTextStyle {
}
declare var OH_ArkUI_TextEditorTextStyle: interop.StructType<OH_ArkUI_TextEditorTextStyle>;

declare function OH_ArkUI_TextEditorTextStyle_Create(): interop.Pointer | interop.Reference<OH_ArkUI_TextEditorTextStyle> | null;

declare function OH_ArkUI_TextEditorTextStyle_Destroy(style: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorTextStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorTextStyle | null): void;

declare function OH_ArkUI_TextEditorTextStyle_GetDecoration(style: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorTextStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorTextStyle | null, options: interop.Pointer | interop.Reference<OH_ArkUI_DecorationStyleOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_DecorationStyleOptions | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorTextStyle_GetFontColor(style: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorTextStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorTextStyle | null, color: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorTextStyle_GetFontFamily(style: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorTextStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorTextStyle | null, buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, bufferSize: number, writeLength: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorTextStyle_GetFontFeature(style: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorTextStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorTextStyle | null, buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, bufferSize: number, writeLength: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorTextStyle_GetFontSize(style: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorTextStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorTextStyle | null, size: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorTextStyle_GetFontStyle(style: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorTextStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorTextStyle | null, fontStyle: interop.Pointer | interop.Reference<ArkUI_FontStyle> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorTextStyle_GetFontWeight(style: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorTextStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorTextStyle | null, fontWeight: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorTextStyle_GetHalfLeading(style: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorTextStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorTextStyle | null, halfLeading: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorTextStyle_GetLetterSpacing(style: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorTextStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorTextStyle | null, letterSpacing: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorTextStyle_GetLineHeight(style: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorTextStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorTextStyle | null, lineHeight: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorTextStyle_GetTextBackgroundColor(style: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorTextStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorTextStyle | null, color: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorTextStyle_GetTextBackgroundRadius(style: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorTextStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorTextStyle | null, topLeft: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, topRight: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, bottomLeft: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, bottomRight: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorTextStyle_GetTextShadows(style: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorTextStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorTextStyle | null, shadowOptions: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_ArkUI_ShadowOptions> | null> | ArrayBufferLike | ArrayBufferView | null, shadowOptionsSize: number, writeLength: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorTextStyle_SetDecoration(style: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorTextStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorTextStyle | null, options: interop.Pointer | interop.Reference<OH_ArkUI_DecorationStyleOptions> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_DecorationStyleOptions | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorTextStyle_SetFontColor(style: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorTextStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorTextStyle | null, color: number): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorTextStyle_SetFontFamily(style: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorTextStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorTextStyle | null, fontFamily: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorTextStyle_SetFontFeature(style: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorTextStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorTextStyle | null, fontFeature: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorTextStyle_SetFontSize(style: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorTextStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorTextStyle | null, size: number): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorTextStyle_SetFontStyle(style: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorTextStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorTextStyle | null, fontStyle: ArkUI_FontStyle): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorTextStyle_SetFontWeight(style: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorTextStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorTextStyle | null, fontWeight: number): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorTextStyle_SetHalfLeading(style: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorTextStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorTextStyle | null, halfLeading: boolean): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorTextStyle_SetLetterSpacing(style: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorTextStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorTextStyle | null, letterSpacing: number): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorTextStyle_SetLineHeight(style: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorTextStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorTextStyle | null, lineHeight: number): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorTextStyle_SetTextBackgroundColor(style: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorTextStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorTextStyle | null, color: number): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorTextStyle_SetTextBackgroundRadius(style: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorTextStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorTextStyle | null, topLeft: number, topRight: number, bottomLeft: number, bottomRight: number): ArkUI_ErrorCode;

declare function OH_ArkUI_TextEditorTextStyle_SetTextShadows(style: interop.Pointer | interop.Reference<OH_ArkUI_TextEditorTextStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextEditorTextStyle | null, options: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_ArkUI_ShadowOptions> | null> | ArrayBufferLike | ArrayBufferView | null, length: number): ArkUI_ErrorCode;

declare function OH_ArkUI_TextLayoutManager_Dispose(layoutManager: interop.Pointer | interop.Reference<ArkUI_TextLayoutManager> | ArrayBufferLike | ArrayBufferView | ArkUI_TextLayoutManager | null): void;

declare function OH_ArkUI_TextLayoutManager_GetCharacterPositionAtCoordinate(layoutManager: interop.Pointer | interop.Reference<ArkUI_TextLayoutManager> | ArrayBufferLike | ArrayBufferView | ArkUI_TextLayoutManager | null, dx: number, dy: number, outPos: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_Drawing_PositionAndAffinity> | null> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextLayoutManager_GetCharacterRangeForGlyphRange(layoutManager: interop.Pointer | interop.Reference<ArkUI_TextLayoutManager> | ArrayBufferLike | ArrayBufferView | ArkUI_TextLayoutManager | null, glyphRange: interop.Pointer | interop.Reference<OH_Drawing_Range> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Range | null, outCharRange: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_Drawing_Range> | null> | ArrayBufferLike | ArrayBufferView | null, outActualGlyphRange: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_Drawing_Range> | null> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextLayoutManager_GetGlyphPositionAtCoordinate(layoutManager: interop.Pointer | interop.Reference<ArkUI_TextLayoutManager> | ArrayBufferLike | ArrayBufferView | ArkUI_TextLayoutManager | null, dx: number, dy: number, outPos: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_Drawing_PositionAndAffinity> | null> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextLayoutManager_GetGlyphRangeForCharacterRange(layoutManager: interop.Pointer | interop.Reference<ArkUI_TextLayoutManager> | ArrayBufferLike | ArrayBufferView | ArkUI_TextLayoutManager | null, charRange: interop.Pointer | interop.Reference<OH_Drawing_Range> | ArrayBufferLike | ArrayBufferView | OH_Drawing_Range | null, outGlyphRange: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_Drawing_Range> | null> | ArrayBufferLike | ArrayBufferView | null, outActualCharRange: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_Drawing_Range> | null> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextLayoutManager_GetLineCount(layoutManager: interop.Pointer | interop.Reference<ArkUI_TextLayoutManager> | ArrayBufferLike | ArrayBufferView | ArkUI_TextLayoutManager | null, outLineCount: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextLayoutManager_GetLineMetrics(layoutManager: interop.Pointer | interop.Reference<ArkUI_TextLayoutManager> | ArrayBufferLike | ArrayBufferView | ArkUI_TextLayoutManager | null, lineNumber: number, outMetrics: interop.Pointer | interop.Reference<OH_Drawing_LineMetrics> | ArrayBufferLike | ArrayBufferView | OH_Drawing_LineMetrics | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextLayoutManager_GetRectsForRange(layoutManager: interop.Pointer | interop.Reference<ArkUI_TextLayoutManager> | ArrayBufferLike | ArrayBufferView | ArkUI_TextLayoutManager | null, start: number, end: number, widthStyle: OH_Drawing_RectWidthStyle, heightStyle: OH_Drawing_RectHeightStyle, outTextBoxes: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_Drawing_TextBox> | null> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextMarqueeOptions_Create(): interop.Pointer | interop.Reference<ArkUI_TextMarqueeOptions> | null;

declare function OH_ArkUI_TextMarqueeOptions_Dispose(option: interop.Pointer | interop.Reference<ArkUI_TextMarqueeOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_TextMarqueeOptions | null): void;

declare function OH_ArkUI_TextMarqueeOptions_GetDelay(option: interop.Pointer | interop.Reference<ArkUI_TextMarqueeOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_TextMarqueeOptions | null): number;

declare function OH_ArkUI_TextMarqueeOptions_GetFadeout(option: interop.Pointer | interop.Reference<ArkUI_TextMarqueeOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_TextMarqueeOptions | null): boolean;

declare function OH_ArkUI_TextMarqueeOptions_GetFromStart(option: interop.Pointer | interop.Reference<ArkUI_TextMarqueeOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_TextMarqueeOptions | null): boolean;

declare function OH_ArkUI_TextMarqueeOptions_GetLoop(option: interop.Pointer | interop.Reference<ArkUI_TextMarqueeOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_TextMarqueeOptions | null): number;

declare function OH_ArkUI_TextMarqueeOptions_GetSpacing(option: interop.Pointer | interop.Reference<ArkUI_TextMarqueeOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_TextMarqueeOptions | null): number;

declare function OH_ArkUI_TextMarqueeOptions_GetStart(option: interop.Pointer | interop.Reference<ArkUI_TextMarqueeOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_TextMarqueeOptions | null): boolean;

declare function OH_ArkUI_TextMarqueeOptions_GetStartPolicy(option: interop.Pointer | interop.Reference<ArkUI_TextMarqueeOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_TextMarqueeOptions | null): ArkUI_MarqueeStartPolicy;

declare function OH_ArkUI_TextMarqueeOptions_GetStep(option: interop.Pointer | interop.Reference<ArkUI_TextMarqueeOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_TextMarqueeOptions | null): number;

declare function OH_ArkUI_TextMarqueeOptions_GetUpdatePolicy(option: interop.Pointer | interop.Reference<ArkUI_TextMarqueeOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_TextMarqueeOptions | null): ArkUI_MarqueeUpdatePolicy;

declare function OH_ArkUI_TextMarqueeOptions_SetDelay(option: interop.Pointer | interop.Reference<ArkUI_TextMarqueeOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_TextMarqueeOptions | null, delay: number): void;

declare function OH_ArkUI_TextMarqueeOptions_SetFadeout(option: interop.Pointer | interop.Reference<ArkUI_TextMarqueeOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_TextMarqueeOptions | null, fadeout: boolean): void;

declare function OH_ArkUI_TextMarqueeOptions_SetFromStart(option: interop.Pointer | interop.Reference<ArkUI_TextMarqueeOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_TextMarqueeOptions | null, fromStart: boolean): void;

declare function OH_ArkUI_TextMarqueeOptions_SetLoop(option: interop.Pointer | interop.Reference<ArkUI_TextMarqueeOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_TextMarqueeOptions | null, loop: number): void;

declare function OH_ArkUI_TextMarqueeOptions_SetSpacing(option: interop.Pointer | interop.Reference<ArkUI_TextMarqueeOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_TextMarqueeOptions | null, spacing: number): void;

declare function OH_ArkUI_TextMarqueeOptions_SetStart(option: interop.Pointer | interop.Reference<ArkUI_TextMarqueeOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_TextMarqueeOptions | null, start: boolean): void;

declare function OH_ArkUI_TextMarqueeOptions_SetStartPolicy(option: interop.Pointer | interop.Reference<ArkUI_TextMarqueeOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_TextMarqueeOptions | null, startPolicy: ArkUI_MarqueeStartPolicy): void;

declare function OH_ArkUI_TextMarqueeOptions_SetStep(option: interop.Pointer | interop.Reference<ArkUI_TextMarqueeOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_TextMarqueeOptions | null, step: number): void;

declare function OH_ArkUI_TextMarqueeOptions_SetUpdatePolicy(option: interop.Pointer | interop.Reference<ArkUI_TextMarqueeOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_TextMarqueeOptions | null, updatePolicy: ArkUI_MarqueeUpdatePolicy): void;

declare function OH_ArkUI_TextMenuItemArray_Clear(items: interop.Pointer | interop.Reference<ArkUI_TextMenuItemArray> | ArrayBufferLike | ArrayBufferView | ArkUI_TextMenuItemArray | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextMenuItemArray_Erase(items: interop.Pointer | interop.Reference<ArkUI_TextMenuItemArray> | ArrayBufferLike | ArrayBufferView | ArkUI_TextMenuItemArray | null, index: number): ArkUI_ErrorCode;

declare function OH_ArkUI_TextMenuItemArray_GetItem(items: interop.Pointer | interop.Reference<ArkUI_TextMenuItemArray> | ArrayBufferLike | ArrayBufferView | ArkUI_TextMenuItemArray | null, index: number, item: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<ArkUI_TextMenuItem> | null> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextMenuItemArray_GetSize(items: interop.Pointer | interop.Reference<ArkUI_TextMenuItemArray> | ArrayBufferLike | ArrayBufferView | ArkUI_TextMenuItemArray | null, size: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextMenuItemArray_Insert(items: interop.Pointer | interop.Reference<ArkUI_TextMenuItemArray> | ArrayBufferLike | ArrayBufferView | ArkUI_TextMenuItemArray | null, item: interop.Pointer | interop.Reference<ArkUI_TextMenuItem> | ArrayBufferLike | ArrayBufferView | ArkUI_TextMenuItem | null, index: number): ArkUI_ErrorCode;

declare function OH_ArkUI_TextMenuItem_Create(): interop.Pointer | interop.Reference<ArkUI_TextMenuItem> | null;

declare function OH_ArkUI_TextMenuItem_Dispose(textMenuItem: interop.Pointer | interop.Reference<ArkUI_TextMenuItem> | ArrayBufferLike | ArrayBufferView | ArkUI_TextMenuItem | null): void;

declare function OH_ArkUI_TextMenuItem_GetContent(item: interop.Pointer | interop.Reference<ArkUI_TextMenuItem> | ArrayBufferLike | ArrayBufferView | ArkUI_TextMenuItem | null, buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, bufferSize: number, writeLength: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextMenuItem_GetIcon(item: interop.Pointer | interop.Reference<ArkUI_TextMenuItem> | ArrayBufferLike | ArrayBufferView | ArkUI_TextMenuItem | null, buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, bufferSize: number, writeLength: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextMenuItem_GetId(item: interop.Pointer | interop.Reference<ArkUI_TextMenuItem> | ArrayBufferLike | ArrayBufferView | ArkUI_TextMenuItem | null, id: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextMenuItem_GetLabelInfo(item: interop.Pointer | interop.Reference<ArkUI_TextMenuItem> | ArrayBufferLike | ArrayBufferView | ArkUI_TextMenuItem | null, buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, bufferSize: number, writeLength: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextMenuItem_SetContent(item: interop.Pointer | interop.Reference<ArkUI_TextMenuItem> | ArrayBufferLike | ArrayBufferView | ArkUI_TextMenuItem | null, content: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextMenuItem_SetIcon(item: interop.Pointer | interop.Reference<ArkUI_TextMenuItem> | ArrayBufferLike | ArrayBufferView | ArkUI_TextMenuItem | null, icon: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextMenuItem_SetId(item: interop.Pointer | interop.Reference<ArkUI_TextMenuItem> | ArrayBufferLike | ArrayBufferView | ArkUI_TextMenuItem | null, id: number): ArkUI_ErrorCode;

declare function OH_ArkUI_TextMenuItem_SetLabelInfo(item: interop.Pointer | interop.Reference<ArkUI_TextMenuItem> | ArrayBufferLike | ArrayBufferView | ArkUI_TextMenuItem | null, labelInfo: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare const enum OH_ArkUI_TextMenuType {

	SELECTION_MENU = 0,

	PREVIEW_MENU = 1
}

declare function OH_ArkUI_TextPickerRangeContentArray_Create(length: number): interop.Pointer | interop.Reference<ArkUI_TextPickerRangeContentArray> | null;

declare function OH_ArkUI_TextPickerRangeContentArray_Destroy(handle: interop.Pointer | interop.Reference<ArkUI_TextPickerRangeContentArray> | ArrayBufferLike | ArrayBufferView | ArkUI_TextPickerRangeContentArray | null): void;

declare function OH_ArkUI_TextPickerRangeContentArray_SetIconAtIndex(handle: interop.Pointer | interop.Reference<ArkUI_TextPickerRangeContentArray> | ArrayBufferLike | ArrayBufferView | ArkUI_TextPickerRangeContentArray | null, icon: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, index: number): void;

declare function OH_ArkUI_TextPickerRangeContentArray_SetTextAtIndex(handle: interop.Pointer | interop.Reference<ArkUI_TextPickerRangeContentArray> | ArrayBufferLike | ArrayBufferView | ArkUI_TextPickerRangeContentArray | null, text: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, index: number): void;

declare function OH_ArkUI_TextSelectionMenuOptions_Create(): interop.Pointer | interop.Reference<ArkUI_TextSelectionMenuOptions> | null;

declare function OH_ArkUI_TextSelectionMenuOptions_Dispose(selectionMenuOptions: interop.Pointer | interop.Reference<ArkUI_TextSelectionMenuOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_TextSelectionMenuOptions | null): void;

declare function OH_ArkUI_TextSelectionMenuOptions_GetContentNode(selectionMenuOptions: interop.Pointer | interop.Reference<ArkUI_TextSelectionMenuOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_TextSelectionMenuOptions | null, node: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<ArkUI_Node> | null> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextSelectionMenuOptions_GetResponseType(selectionMenuOptions: interop.Pointer | interop.Reference<ArkUI_TextSelectionMenuOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_TextSelectionMenuOptions | null, responseType: interop.Pointer | interop.Reference<ArkUI_TextResponseType> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextSelectionMenuOptions_GetSpanType(selectionMenuOptions: interop.Pointer | interop.Reference<ArkUI_TextSelectionMenuOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_TextSelectionMenuOptions | null, spanType: interop.Pointer | interop.Reference<ArkUI_TextSpanType> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextSelectionMenuOptions_RegisterOnMenuHideCallback(selectionMenuOptions: interop.Pointer | interop.Reference<ArkUI_TextSelectionMenuOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_TextSelectionMenuOptions | null, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callback: interop.FunctionReference<(p1: number, p2: number, p3: interop.Pointer | interop.Reference<any> | null) => void>): ArkUI_ErrorCode;

declare function OH_ArkUI_TextSelectionMenuOptions_RegisterOnMenuShowCallback(selectionMenuOptions: interop.Pointer | interop.Reference<ArkUI_TextSelectionMenuOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_TextSelectionMenuOptions | null, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callback: interop.FunctionReference<(p1: number, p2: number, p3: interop.Pointer | interop.Reference<any> | null) => void>): ArkUI_ErrorCode;

declare function OH_ArkUI_TextSelectionMenuOptions_SetContentNode(selectionMenuOptions: interop.Pointer | interop.Reference<ArkUI_TextSelectionMenuOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_TextSelectionMenuOptions | null, node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextSelectionMenuOptions_SetResponseType(selectionMenuOptions: interop.Pointer | interop.Reference<ArkUI_TextSelectionMenuOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_TextSelectionMenuOptions | null, responseType: ArkUI_TextResponseType): ArkUI_ErrorCode;

declare function OH_ArkUI_TextSelectionMenuOptions_SetSpanType(selectionMenuOptions: interop.Pointer | interop.Reference<ArkUI_TextSelectionMenuOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_TextSelectionMenuOptions | null, textSpanType: ArkUI_TextSpanType): ArkUI_ErrorCode;

interface OH_ArkUI_TextShadowStyle {
}
declare var OH_ArkUI_TextShadowStyle: interop.StructType<OH_ArkUI_TextShadowStyle>;

declare function OH_ArkUI_TextShadowStyle_Create(): interop.Pointer | interop.Reference<OH_ArkUI_TextShadowStyle> | null;

declare function OH_ArkUI_TextShadowStyle_Destroy(textShadowStyle: interop.Pointer | interop.Reference<OH_ArkUI_TextShadowStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextShadowStyle | null): void;

declare function OH_ArkUI_TextShadowStyle_GetTextShadow(textShadowStyle: interop.Pointer | interop.Reference<OH_ArkUI_TextShadowStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextShadowStyle | null, shadowOptions: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_ArkUI_ShadowOptions> | null> | ArrayBufferLike | ArrayBufferView | null, shadowOptionsSize: number, writeLength: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextShadowStyle_SetTextShadow(textShadowStyle: interop.Pointer | interop.Reference<OH_ArkUI_TextShadowStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextShadowStyle | null, options: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<OH_ArkUI_ShadowOptions> | null> | ArrayBufferLike | ArrayBufferView | null, length: number): ArkUI_ErrorCode;

interface OH_ArkUI_TextStyle {
}
declare var OH_ArkUI_TextStyle: interop.StructType<OH_ArkUI_TextStyle>;

declare function OH_ArkUI_TextStyle_Create(): interop.Pointer | interop.Reference<OH_ArkUI_TextStyle> | null;

declare function OH_ArkUI_TextStyle_Destroy(textStyle: interop.Pointer | interop.Reference<OH_ArkUI_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextStyle | null): void;

declare function OH_ArkUI_TextStyle_GetFontColor(textStyle: interop.Pointer | interop.Reference<OH_ArkUI_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextStyle | null, fontColor: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextStyle_GetFontFamily(textStyle: interop.Pointer | interop.Reference<OH_ArkUI_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextStyle | null, buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, bufferSize: number, writeLength: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextStyle_GetFontSize(textStyle: interop.Pointer | interop.Reference<OH_ArkUI_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextStyle | null, fontSize: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextStyle_GetFontStyle(textStyle: interop.Pointer | interop.Reference<OH_ArkUI_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextStyle | null, fontStyle: interop.Pointer | interop.Reference<ArkUI_FontStyle> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextStyle_GetFontWeight(textStyle: interop.Pointer | interop.Reference<OH_ArkUI_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextStyle | null, fontWeight: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextStyle_GetStrokeColor(textStyle: interop.Pointer | interop.Reference<OH_ArkUI_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextStyle | null, strokeColor: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextStyle_GetStrokeWidth(textStyle: interop.Pointer | interop.Reference<OH_ArkUI_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextStyle | null, strokeWidth: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextStyle_GetSuperscript(textStyle: interop.Pointer | interop.Reference<OH_ArkUI_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextStyle | null, superscript: interop.Pointer | interop.Reference<OH_ArkUI_SuperscriptStyle> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextStyle_SetFontColor(textStyle: interop.Pointer | interop.Reference<OH_ArkUI_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextStyle | null, fontColor: number): ArkUI_ErrorCode;

declare function OH_ArkUI_TextStyle_SetFontFamily(textStyle: interop.Pointer | interop.Reference<OH_ArkUI_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextStyle | null, fontFamily: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TextStyle_SetFontSize(textStyle: interop.Pointer | interop.Reference<OH_ArkUI_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextStyle | null, fontSize: number): ArkUI_ErrorCode;

declare function OH_ArkUI_TextStyle_SetFontStyle(textStyle: interop.Pointer | interop.Reference<OH_ArkUI_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextStyle | null, fontStyle: ArkUI_FontStyle): ArkUI_ErrorCode;

declare function OH_ArkUI_TextStyle_SetFontWeight(textStyle: interop.Pointer | interop.Reference<OH_ArkUI_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextStyle | null, fontWeight: number): ArkUI_ErrorCode;

declare function OH_ArkUI_TextStyle_SetStrokeColor(textStyle: interop.Pointer | interop.Reference<OH_ArkUI_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextStyle | null, strokeColor: number): ArkUI_ErrorCode;

declare function OH_ArkUI_TextStyle_SetStrokeWidth(textStyle: interop.Pointer | interop.Reference<OH_ArkUI_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextStyle | null, strokeWidth: number): ArkUI_ErrorCode;

declare function OH_ArkUI_TextStyle_SetSuperscript(textStyle: interop.Pointer | interop.Reference<OH_ArkUI_TextStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_TextStyle | null, superscript: OH_ArkUI_SuperscriptStyle): ArkUI_ErrorCode;

declare function OH_ArkUI_TouchRecognizer_CancelTouch(recognizer: interop.Pointer | interop.Reference<ArkUI_TouchRecognizer> | ArrayBufferLike | ArrayBufferView | ArkUI_TouchRecognizer | null, info: interop.Pointer | interop.Reference<ArkUI_GestureInterruptInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_GestureInterruptInfo | null): number;

declare function OH_ArkUI_TouchRecognizer_GetNodeHandle(recognizer: interop.Pointer | interop.Reference<ArkUI_TouchRecognizer> | ArrayBufferLike | ArrayBufferView | ArkUI_TouchRecognizer | null): interop.Pointer | interop.Reference<ArkUI_Node> | null;

declare function OH_ArkUI_TouchTestInfoItem_GetChildId(info: interop.Pointer | interop.Reference<ArkUI_TouchTestInfoItem> | ArrayBufferLike | ArrayBufferView | ArkUI_TouchTestInfoItem | null, buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, bufferSize: number): ArkUI_ErrorCode;

declare function OH_ArkUI_TouchTestInfoItem_GetChildRect(info: interop.Pointer | interop.Reference<ArkUI_TouchTestInfoItem> | ArrayBufferLike | ArrayBufferView | ArkUI_TouchTestInfoItem | null, childRect: interop.Pointer | interop.Reference<ArkUI_Rect> | ArrayBufferLike | ArrayBufferView | ArkUI_Rect | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TouchTestInfoItem_GetWindowX(info: interop.Pointer | interop.Reference<ArkUI_TouchTestInfoItem> | ArrayBufferLike | ArrayBufferView | ArkUI_TouchTestInfoItem | null): number;

declare function OH_ArkUI_TouchTestInfoItem_GetWindowY(info: interop.Pointer | interop.Reference<ArkUI_TouchTestInfoItem> | ArrayBufferLike | ArrayBufferView | ArkUI_TouchTestInfoItem | null): number;

declare function OH_ArkUI_TouchTestInfoItem_GetX(info: interop.Pointer | interop.Reference<ArkUI_TouchTestInfoItem> | ArrayBufferLike | ArrayBufferView | ArkUI_TouchTestInfoItem | null): number;

declare function OH_ArkUI_TouchTestInfoItem_GetXRelativeToParent(info: interop.Pointer | interop.Reference<ArkUI_TouchTestInfoItem> | ArrayBufferLike | ArrayBufferView | ArkUI_TouchTestInfoItem | null): number;

declare function OH_ArkUI_TouchTestInfoItem_GetY(info: interop.Pointer | interop.Reference<ArkUI_TouchTestInfoItem> | ArrayBufferLike | ArrayBufferView | ArkUI_TouchTestInfoItem | null): number;

declare function OH_ArkUI_TouchTestInfoItem_GetYRelativeToParent(info: interop.Pointer | interop.Reference<ArkUI_TouchTestInfoItem> | ArrayBufferLike | ArrayBufferView | ArkUI_TouchTestInfoItem | null): number;

declare function OH_ArkUI_TouchTestInfo_GetTouchTestInfoList(info: interop.Pointer | interop.Reference<ArkUI_TouchTestInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_TouchTestInfo | null, array: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<ArkUI_TouchTestInfoItem> | null> | null> | ArrayBufferLike | ArrayBufferView | null, size: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TouchTestInfo_SetTouchResultId(info: interop.Pointer | interop.Reference<ArkUI_TouchTestInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_TouchTestInfo | null, id: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_TouchTestInfo_SetTouchResultStrategy(info: interop.Pointer | interop.Reference<ArkUI_TouchTestInfo> | ArrayBufferLike | ArrayBufferView | ArkUI_TouchTestInfo | null, strategy: ArkUI_TouchTestStrategy): ArkUI_ErrorCode;

declare function OH_ArkUI_TransitionEffect_Combine(firstEffect: interop.Pointer | interop.Reference<ArkUI_TransitionEffect> | ArrayBufferLike | ArrayBufferView | ArkUI_TransitionEffect | null, secondEffect: interop.Pointer | interop.Reference<ArkUI_TransitionEffect> | ArrayBufferLike | ArrayBufferView | ArkUI_TransitionEffect | null): number;

declare function OH_ArkUI_TransitionEffect_Dispose(effect: interop.Pointer | interop.Reference<ArkUI_TransitionEffect> | ArrayBufferLike | ArrayBufferView | ArkUI_TransitionEffect | null): void;

declare function OH_ArkUI_TransitionEffect_SetAnimation(effect: interop.Pointer | interop.Reference<ArkUI_TransitionEffect> | ArrayBufferLike | ArrayBufferView | ArkUI_TransitionEffect | null, animation: interop.Pointer | interop.Reference<ArkUI_AnimateOption> | ArrayBufferLike | ArrayBufferView | ArkUI_AnimateOption | null): number;

declare function OH_ArkUI_UIInputEvent_GetAction(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null): number;

declare function OH_ArkUI_UIInputEvent_GetCoastingAxisEvent(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null): interop.Pointer | interop.Reference<ArkUI_CoastingAxisEvent> | null;

declare function OH_ArkUI_UIInputEvent_GetDeviceId(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null): number;

declare function OH_ArkUI_UIInputEvent_GetEventTargetGlobalPositionX(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null): number;

declare function OH_ArkUI_UIInputEvent_GetEventTargetGlobalPositionY(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null): number;

declare function OH_ArkUI_UIInputEvent_GetEventTargetHeight(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null): number;

declare function OH_ArkUI_UIInputEvent_GetEventTargetPositionX(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null): number;

declare function OH_ArkUI_UIInputEvent_GetEventTargetPositionY(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null): number;

declare function OH_ArkUI_UIInputEvent_GetEventTargetWidth(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null): number;

declare function OH_ArkUI_UIInputEvent_GetEventTime(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null): number;

declare function OH_ArkUI_UIInputEvent_GetLatestStatus(): ArkUI_ErrorCode;

declare function OH_ArkUI_UIInputEvent_GetModifierKeyStates(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, keys: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_UIInputEvent_GetPressedKeys(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null, pressedKeyCodes: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, length: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_UIInputEvent_GetSourceType(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null): number;

declare function OH_ArkUI_UIInputEvent_GetTargetDisplayId(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null): number;

declare function OH_ArkUI_UIInputEvent_GetToolType(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null): number;

declare function OH_ArkUI_UIInputEvent_GetType(event: interop.Pointer | interop.Reference<ArkUI_UIInputEvent> | ArrayBufferLike | ArrayBufferView | ArkUI_UIInputEvent | null): number;

declare function OH_ArkUI_UnmarshallStyledStringDescriptor(buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, bufferSize: number, descriptor: interop.Pointer | interop.Reference<ArkUI_StyledString_Descriptor> | ArrayBufferLike | ArrayBufferView | ArkUI_StyledString_Descriptor | null): number;

declare function OH_ArkUI_UnregisterDrawCallbackOnNodeHandle(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null): number;

declare function OH_ArkUI_UnregisterLayoutCallbackOnNodeHandle(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null): number;

declare function OH_ArkUI_UnregisterSystemColorModeChangeEvent(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null): void;

declare function OH_ArkUI_UnregisterSystemFontStyleChangeEvent(node: interop.Pointer | interop.Reference<ArkUI_Node> | ArrayBufferLike | ArrayBufferView | ArkUI_Node | null): void;

interface OH_ArkUI_UrlStyle {
}
declare var OH_ArkUI_UrlStyle: interop.StructType<OH_ArkUI_UrlStyle>;

declare function OH_ArkUI_UrlStyle_Create(): interop.Pointer | interop.Reference<OH_ArkUI_UrlStyle> | null;

declare function OH_ArkUI_UrlStyle_Destroy(style: interop.Pointer | interop.Reference<OH_ArkUI_UrlStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_UrlStyle | null): void;

declare function OH_ArkUI_UrlStyle_GetUrl(style: interop.Pointer | interop.Reference<OH_ArkUI_UrlStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_UrlStyle | null, buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, bufferSize: number, writeLength: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_UrlStyle_SetUrl(style: interop.Pointer | interop.Reference<OH_ArkUI_UrlStyle> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_UrlStyle | null, url: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

interface OH_ArkUI_UserDataSpan {
}
declare var OH_ArkUI_UserDataSpan: interop.StructType<OH_ArkUI_UserDataSpan>;

declare function OH_ArkUI_UserDataSpan_Create(): interop.Pointer | interop.Reference<OH_ArkUI_UserDataSpan> | null;

declare function OH_ArkUI_UserDataSpan_Destroy(userDataSpan: interop.Pointer | interop.Reference<OH_ArkUI_UserDataSpan> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_UserDataSpan | null): void;

declare function OH_ArkUI_UserDataSpan_GetUserData(userDataSpan: interop.Pointer | interop.Reference<OH_ArkUI_UserDataSpan> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_UserDataSpan | null, userData: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_UserDataSpan_SetUserData(userDataSpan: interop.Pointer | interop.Reference<OH_ArkUI_UserDataSpan> | ArrayBufferLike | ArrayBufferView | OH_ArkUI_UserDataSpan | null, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): ArkUI_ErrorCode;

declare function OH_ArkUI_VisibleAreaEventOptions_Create(): interop.Pointer | interop.Reference<ArkUI_VisibleAreaEventOptions> | null;

declare function OH_ArkUI_VisibleAreaEventOptions_Dispose(option: interop.Pointer | interop.Reference<ArkUI_VisibleAreaEventOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_VisibleAreaEventOptions | null): void;

declare function OH_ArkUI_VisibleAreaEventOptions_GetExpectedUpdateInterval(option: interop.Pointer | interop.Reference<ArkUI_VisibleAreaEventOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_VisibleAreaEventOptions | null): number;

declare function OH_ArkUI_VisibleAreaEventOptions_GetMeasureFromViewport(option: interop.Pointer | interop.Reference<ArkUI_VisibleAreaEventOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_VisibleAreaEventOptions | null): boolean;

declare function OH_ArkUI_VisibleAreaEventOptions_GetRatios(option: interop.Pointer | interop.Reference<ArkUI_VisibleAreaEventOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_VisibleAreaEventOptions | null, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, size: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function OH_ArkUI_VisibleAreaEventOptions_SetExpectedUpdateInterval(option: interop.Pointer | interop.Reference<ArkUI_VisibleAreaEventOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_VisibleAreaEventOptions | null, value: number): number;

declare function OH_ArkUI_VisibleAreaEventOptions_SetMeasureFromViewport(option: interop.Pointer | interop.Reference<ArkUI_VisibleAreaEventOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_VisibleAreaEventOptions | null, measureFromViewport: boolean): number;

declare function OH_ArkUI_VisibleAreaEventOptions_SetRatios(option: interop.Pointer | interop.Reference<ArkUI_VisibleAreaEventOptions> | ArrayBufferLike | ArrayBufferView | ArkUI_VisibleAreaEventOptions | null, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, size: number): number;

declare function OH_ArkUI_WaterFlowSectionOption_Create(): interop.Pointer | interop.Reference<ArkUI_WaterFlowSectionOption> | null;

declare function OH_ArkUI_WaterFlowSectionOption_Dispose(option: interop.Pointer | interop.Reference<ArkUI_WaterFlowSectionOption> | ArrayBufferLike | ArrayBufferView | ArkUI_WaterFlowSectionOption | null): void;

declare function OH_ArkUI_WaterFlowSectionOption_GetColumnGap(option: interop.Pointer | interop.Reference<ArkUI_WaterFlowSectionOption> | ArrayBufferLike | ArrayBufferView | ArkUI_WaterFlowSectionOption | null, index: number): number;

declare function OH_ArkUI_WaterFlowSectionOption_GetCrossCount(option: interop.Pointer | interop.Reference<ArkUI_WaterFlowSectionOption> | ArrayBufferLike | ArrayBufferView | ArkUI_WaterFlowSectionOption | null, index: number): number;

declare function OH_ArkUI_WaterFlowSectionOption_GetItemCount(option: interop.Pointer | interop.Reference<ArkUI_WaterFlowSectionOption> | ArrayBufferLike | ArrayBufferView | ArkUI_WaterFlowSectionOption | null, index: number): number;

declare function OH_ArkUI_WaterFlowSectionOption_GetMargin(option: interop.Pointer | interop.Reference<ArkUI_WaterFlowSectionOption> | ArrayBufferLike | ArrayBufferView | ArkUI_WaterFlowSectionOption | null, index: number): ArkUI_Margin;

declare function OH_ArkUI_WaterFlowSectionOption_GetRowGap(option: interop.Pointer | interop.Reference<ArkUI_WaterFlowSectionOption> | ArrayBufferLike | ArrayBufferView | ArkUI_WaterFlowSectionOption | null, index: number): number;

declare function OH_ArkUI_WaterFlowSectionOption_GetSize(option: interop.Pointer | interop.Reference<ArkUI_WaterFlowSectionOption> | ArrayBufferLike | ArrayBufferView | ArkUI_WaterFlowSectionOption | null): number;

declare function OH_ArkUI_WaterFlowSectionOption_RegisterGetItemMainSizeCallbackByIndex(option: interop.Pointer | interop.Reference<ArkUI_WaterFlowSectionOption> | ArrayBufferLike | ArrayBufferView | ArkUI_WaterFlowSectionOption | null, index: number, callback: interop.FunctionReference<(p1: number) => number>): void;

declare function OH_ArkUI_WaterFlowSectionOption_RegisterGetItemMainSizeCallbackByIndexWithUserData(option: interop.Pointer | interop.Reference<ArkUI_WaterFlowSectionOption> | ArrayBufferLike | ArrayBufferView | ArkUI_WaterFlowSectionOption | null, index: number, userData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callback: interop.FunctionReference<(p1: number, p2: interop.Pointer | interop.Reference<any> | null) => number>): void;

declare function OH_ArkUI_WaterFlowSectionOption_SetColumnGap(option: interop.Pointer | interop.Reference<ArkUI_WaterFlowSectionOption> | ArrayBufferLike | ArrayBufferView | ArkUI_WaterFlowSectionOption | null, index: number, columnGap: number): void;

declare function OH_ArkUI_WaterFlowSectionOption_SetCrossCount(option: interop.Pointer | interop.Reference<ArkUI_WaterFlowSectionOption> | ArrayBufferLike | ArrayBufferView | ArkUI_WaterFlowSectionOption | null, index: number, crossCount: number): void;

declare function OH_ArkUI_WaterFlowSectionOption_SetItemCount(option: interop.Pointer | interop.Reference<ArkUI_WaterFlowSectionOption> | ArrayBufferLike | ArrayBufferView | ArkUI_WaterFlowSectionOption | null, index: number, itemCount: number): void;

declare function OH_ArkUI_WaterFlowSectionOption_SetMargin(option: interop.Pointer | interop.Reference<ArkUI_WaterFlowSectionOption> | ArrayBufferLike | ArrayBufferView | ArkUI_WaterFlowSectionOption | null, index: number, marginTop: number, marginRight: number, marginBottom: number, marginLeft: number): void;

declare function OH_ArkUI_WaterFlowSectionOption_SetRowGap(option: interop.Pointer | interop.Reference<ArkUI_WaterFlowSectionOption> | ArrayBufferLike | ArrayBufferView | ArkUI_WaterFlowSectionOption | null, index: number, rowGap: number): void;

declare function OH_ArkUI_WaterFlowSectionOption_SetSize(option: interop.Pointer | interop.Reference<ArkUI_WaterFlowSectionOption> | ArrayBufferLike | ArrayBufferView | ArkUI_WaterFlowSectionOption | null, size: number): void;

declare const UI_AXIS_EVENT_ACTION_BEGIN: number;

declare const UI_AXIS_EVENT_ACTION_CANCEL: number;

declare const UI_AXIS_EVENT_ACTION_END: number;

declare const UI_AXIS_EVENT_ACTION_NONE: number;

declare const UI_AXIS_EVENT_ACTION_UPDATE: number;

declare const UI_AXIS_TYPE_HORIZONTAL_AXIS: number;

declare const UI_AXIS_TYPE_PINCH_AXIS: number;

declare const UI_AXIS_TYPE_VERTICAL_AXIS: number;

declare const UI_FOCUS_AXIS_EVENT_ABS_BRAKE: number;

declare const UI_FOCUS_AXIS_EVENT_ABS_GAS: number;

declare const UI_FOCUS_AXIS_EVENT_ABS_HAT0X: number;

declare const UI_FOCUS_AXIS_EVENT_ABS_HAT0Y: number;

declare const UI_FOCUS_AXIS_EVENT_ABS_HAT1X: number;

declare const UI_FOCUS_AXIS_EVENT_ABS_HAT1Y: number;

declare const UI_FOCUS_AXIS_EVENT_ABS_HAT2X: number;

declare const UI_FOCUS_AXIS_EVENT_ABS_HAT2Y: number;

declare const UI_FOCUS_AXIS_EVENT_ABS_HAT3X: number;

declare const UI_FOCUS_AXIS_EVENT_ABS_HAT3Y: number;

declare const UI_FOCUS_AXIS_EVENT_ABS_RUDDER: number;

declare const UI_FOCUS_AXIS_EVENT_ABS_RX: number;

declare const UI_FOCUS_AXIS_EVENT_ABS_RY: number;

declare const UI_FOCUS_AXIS_EVENT_ABS_RZ: number;

declare const UI_FOCUS_AXIS_EVENT_ABS_THROTTLE: number;

declare const UI_FOCUS_AXIS_EVENT_ABS_WHEEL: number;

declare const UI_FOCUS_AXIS_EVENT_ABS_X: number;

declare const UI_FOCUS_AXIS_EVENT_ABS_Y: number;

declare const UI_FOCUS_AXIS_EVENT_ABS_Z: number;

declare const UI_INPUT_EVENT_SOURCE_TYPE_JOYSTICK: number;

declare const UI_INPUT_EVENT_SOURCE_TYPE_KEY: number;

declare const UI_INPUT_EVENT_SOURCE_TYPE_MOUSE: number;

declare const UI_INPUT_EVENT_SOURCE_TYPE_TOUCH_SCREEN: number;

declare const UI_INPUT_EVENT_SOURCE_TYPE_UNKNOWN: number;

declare const UI_INPUT_EVENT_TOOL_TYPE_FINGER: number;

declare const UI_INPUT_EVENT_TOOL_TYPE_JOYSTICK: number;

declare const UI_INPUT_EVENT_TOOL_TYPE_MOUSE: number;

declare const UI_INPUT_EVENT_TOOL_TYPE_PEN: number;

declare const UI_INPUT_EVENT_TOOL_TYPE_TOUCHPAD: number;

declare const UI_INPUT_EVENT_TOOL_TYPE_UNKNOWN: number;

declare const UI_MOUSE_EVENT_ACTION_CANCEL: number;

declare const UI_MOUSE_EVENT_ACTION_MOVE: number;

declare const UI_MOUSE_EVENT_ACTION_PRESS: number;

declare const UI_MOUSE_EVENT_ACTION_RELEASE: number;

declare const UI_MOUSE_EVENT_ACTION_UNKNOWN: number;

declare const UI_MOUSE_EVENT_BUTTON_BACK: number;

declare const UI_MOUSE_EVENT_BUTTON_FORWARD: number;

declare const UI_MOUSE_EVENT_BUTTON_LEFT: number;

declare const UI_MOUSE_EVENT_BUTTON_MIDDLE: number;

declare const UI_MOUSE_EVENT_BUTTON_NONE: number;

declare const UI_MOUSE_EVENT_BUTTON_RIGHT: number;

declare const UI_TOUCH_EVENT_ACTION_CANCEL: number;

declare const UI_TOUCH_EVENT_ACTION_DOWN: number;

declare const UI_TOUCH_EVENT_ACTION_MOVE: number;

declare const UI_TOUCH_EVENT_ACTION_UP: number;

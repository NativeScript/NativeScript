
declare const enum JSCCheckSyntaxMode {

	SCRIPT = 0,

	MODULE = 1
}

declare const enum JSCCheckSyntaxResult {

	SUCCESS = 0,

	RECOVERABLE_ERROR = 1,

	IRRECOVERABLE_ERROR = 2,

	UNTERMINATED_LITERAL_ERROR = 3,

	OUT_OF_MEMORY_ERROR = 4,

	STACK_OVERFLOW_ERROR = 5
}

interface JSCClass {
}
declare var JSCClass: interop.StructType<JSCClass>;

interface JSCClassClass {
	parent_class: GObjectClass;
}
declare var JSCClassClass: interop.StructType<JSCClassClass>;

interface JSCClassVTable {
	get_property: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<JSCClass> | null, p2: interop.Pointer | interop.Reference<JSCContext> | null, p3: interop.Pointer | interop.Reference<any> | null, p4: string | null) => interop.Pointer | interop.Reference<JSCValue> | null>;
	set_property: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<JSCClass> | null, p2: interop.Pointer | interop.Reference<JSCContext> | null, p3: interop.Pointer | interop.Reference<any> | null, p4: string | null, p5: interop.Pointer | interop.Reference<JSCValue> | null) => number>;
	has_property: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<JSCClass> | null, p2: interop.Pointer | interop.Reference<JSCContext> | null, p3: interop.Pointer | interop.Reference<any> | null, p4: string | null) => number>;
	delete_property: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<JSCClass> | null, p2: interop.Pointer | interop.Reference<JSCContext> | null, p3: interop.Pointer | interop.Reference<any> | null, p4: string | null) => number>;
	enumerate_properties: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<JSCClass> | null, p2: interop.Pointer | interop.Reference<JSCContext> | null, p3: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null>;
	_jsc_reserved0: interop.FunctionReference<() => void>;
	_jsc_reserved1: interop.FunctionReference<() => void>;
	_jsc_reserved2: interop.FunctionReference<() => void>;
	_jsc_reserved3: interop.FunctionReference<() => void>;
	_jsc_reserved4: interop.FunctionReference<() => void>;
	_jsc_reserved5: interop.FunctionReference<() => void>;
	_jsc_reserved6: interop.FunctionReference<() => void>;
	_jsc_reserved7: interop.FunctionReference<() => void>;
}
declare var JSCClassVTable: interop.StructType<JSCClassVTable>;

interface JSCContext {
}
declare var JSCContext: interop.StructType<JSCContext>;

interface JSCContextClass {
	parent_class: GObjectClass;
}
declare var JSCContextClass: interop.StructType<JSCContextClass>;

interface JSCException {
}
declare var JSCException: interop.StructType<JSCException>;

interface JSCExceptionClass {
	parent_class: GObjectClass;
}
declare var JSCExceptionClass: interop.StructType<JSCExceptionClass>;

declare const enum JSCOptionType {

	BOOLEAN = 0,

	INT = 1,

	UINT = 2,

	SIZE = 3,

	DOUBLE = 4,

	STRING = 5,

	RANGE_STRING = 6
}

declare const enum JSCTypedArrayType {

	NONE = 0,

	INT8 = 1,

	INT16 = 2,

	INT32 = 3,

	INT64 = 4,

	UINT8 = 5,

	UINT8_CLAMPED = 6,

	UINT16 = 7,

	UINT32 = 8,

	UINT64 = 9,

	FLOAT32 = 10,

	FLOAT64 = 11
}

interface JSCValue {
}
declare var JSCValue: interop.StructType<JSCValue>;

interface JSCValueClass {
	parent_class: GObjectClass;
}
declare var JSCValueClass: interop.StructType<JSCValueClass>;

declare const enum JSCValuePropertyFlags {

	CONFIGURABLE = 1,

	ENUMERABLE = 2,

	WRITABLE = 4
}

interface JSCVirtualMachine {
}
declare var JSCVirtualMachine: interop.StructType<JSCVirtualMachine>;

interface JSCVirtualMachineClass {
	parent_class: GObjectClass;
}
declare var JSCVirtualMachineClass: interop.StructType<JSCVirtualMachineClass>;

interface JSCWeakValue {
}
declare var JSCWeakValue: interop.StructType<JSCWeakValue>;

interface JSCWeakValueClass {
	parent_class: GObjectClass;
}
declare var JSCWeakValueClass: interop.StructType<JSCWeakValueClass>;

declare const JSC_MAJOR_VERSION: number;

declare const JSC_MICRO_VERSION: number;

declare const JSC_MINOR_VERSION: number;

declare const JSC_OPTIONS_USE_DFG: string;

declare const JSC_OPTIONS_USE_FTL: string;

declare const JSC_OPTIONS_USE_JIT: string;

declare const JSC_OPTIONS_USE_LLINT: string;

declare const WEBKIT_EDITING_COMMAND_COPY: string;

declare const WEBKIT_EDITING_COMMAND_CREATE_LINK: string;

declare const WEBKIT_EDITING_COMMAND_CUT: string;

declare const WEBKIT_EDITING_COMMAND_INSERT_IMAGE: string;

declare const WEBKIT_EDITING_COMMAND_PASTE: string;

declare const WEBKIT_EDITING_COMMAND_PASTE_AS_PLAIN_TEXT: string;

declare const WEBKIT_EDITING_COMMAND_REDO: string;

declare const WEBKIT_EDITING_COMMAND_SELECT_ALL: string;

declare const WEBKIT_EDITING_COMMAND_UNDO: string;

declare const WEBKIT_MAJOR_VERSION: number;

declare const WEBKIT_MICRO_VERSION: number;

declare const WEBKIT_MINOR_VERSION: number;

interface WebKitApplicationInfo {
}
declare var WebKitApplicationInfo: interop.StructType<WebKitApplicationInfo>;

interface WebKitAuthenticationRequest {
}
declare var WebKitAuthenticationRequest: interop.StructType<WebKitAuthenticationRequest>;

interface WebKitAuthenticationRequestClass {
	parent_class: GObjectClass;
}
declare var WebKitAuthenticationRequestClass: interop.StructType<WebKitAuthenticationRequestClass>;

declare const enum WebKitAuthenticationScheme {

	DEFAULT = 1,

	HTTP_BASIC = 2,

	HTTP_DIGEST = 3,

	HTML_FORM = 4,

	NTLM = 5,

	NEGOTIATE = 6,

	CLIENT_CERTIFICATE_REQUESTED = 7,

	SERVER_TRUST_EVALUATION_REQUESTED = 8,

	CLIENT_CERTIFICATE_PIN_REQUESTED = 9,

	UNKNOWN = 100
}

declare const enum WebKitAutomationBrowsingContextPresentation {

	WINDOW = 0,

	TAB = 1
}

interface WebKitAutomationSession {
}
declare var WebKitAutomationSession: interop.StructType<WebKitAutomationSession>;

interface WebKitAutomationSessionClass {
	parent_class: GObjectClass;
}
declare var WebKitAutomationSessionClass: interop.StructType<WebKitAutomationSessionClass>;

declare const enum WebKitAutoplayPolicy {

	ALLOW = 0,

	ALLOW_WITHOUT_SOUND = 1,

	DENY = 2
}

interface WebKitBackForwardList {
}
declare var WebKitBackForwardList: interop.StructType<WebKitBackForwardList>;

interface WebKitBackForwardListClass {
	parent_class: GObjectClass;
}
declare var WebKitBackForwardListClass: interop.StructType<WebKitBackForwardListClass>;

interface WebKitBackForwardListItem {
}
declare var WebKitBackForwardListItem: interop.StructType<WebKitBackForwardListItem>;

interface WebKitBackForwardListItemClass {
	parent_class: GObjectClass;
}
declare var WebKitBackForwardListItemClass: interop.StructType<WebKitBackForwardListItemClass>;

declare const enum WebKitCacheModel {

	DOCUMENT_VIEWER = 0,

	WEB_BROWSER = 1,

	DOCUMENT_BROWSER = 2
}

interface WebKitClipboardPermissionRequest {
}
declare var WebKitClipboardPermissionRequest: interop.StructType<WebKitClipboardPermissionRequest>;

interface WebKitClipboardPermissionRequestClass {
	parent_class: GObjectClass;
}
declare var WebKitClipboardPermissionRequestClass: interop.StructType<WebKitClipboardPermissionRequestClass>;

interface WebKitColorChooserRequest {
}
declare var WebKitColorChooserRequest: interop.StructType<WebKitColorChooserRequest>;

interface WebKitColorChooserRequestClass {
	parent_class: GObjectClass;
}
declare var WebKitColorChooserRequestClass: interop.StructType<WebKitColorChooserRequestClass>;

interface WebKitContextMenu {
}
declare var WebKitContextMenu: interop.StructType<WebKitContextMenu>;

declare const enum WebKitContextMenuAction {

	NO_ACTION = 0,

	OPEN_LINK = 1,

	OPEN_LINK_IN_NEW_WINDOW = 2,

	DOWNLOAD_LINK_TO_DISK = 3,

	COPY_LINK_TO_CLIPBOARD = 4,

	OPEN_IMAGE_IN_NEW_WINDOW = 5,

	DOWNLOAD_IMAGE_TO_DISK = 6,

	COPY_IMAGE_TO_CLIPBOARD = 7,

	COPY_IMAGE_URL_TO_CLIPBOARD = 8,

	OPEN_FRAME_IN_NEW_WINDOW = 9,

	GO_BACK = 10,

	GO_FORWARD = 11,

	STOP = 12,

	RELOAD = 13,

	COPY = 14,

	CUT = 15,

	PASTE = 16,

	DELETE = 17,

	SELECT_ALL = 18,

	INPUT_METHODS = 19,

	UNICODE = 20,

	SPELLING_GUESS = 21,

	NO_GUESSES_FOUND = 22,

	IGNORE_SPELLING = 23,

	LEARN_SPELLING = 24,

	IGNORE_GRAMMAR = 25,

	FONT_MENU = 26,

	BOLD = 27,

	ITALIC = 28,

	UNDERLINE = 29,

	OUTLINE = 30,

	INSPECT_ELEMENT = 31,

	OPEN_VIDEO_IN_NEW_WINDOW = 32,

	OPEN_AUDIO_IN_NEW_WINDOW = 33,

	COPY_VIDEO_LINK_TO_CLIPBOARD = 34,

	COPY_AUDIO_LINK_TO_CLIPBOARD = 35,

	TOGGLE_MEDIA_CONTROLS = 36,

	TOGGLE_MEDIA_LOOP = 37,

	ENTER_VIDEO_FULLSCREEN = 38,

	MEDIA_PLAY = 39,

	MEDIA_PAUSE = 40,

	MEDIA_MUTE = 41,

	DOWNLOAD_VIDEO_TO_DISK = 42,

	DOWNLOAD_AUDIO_TO_DISK = 43,

	INSERT_EMOJI = 44,

	PASTE_AS_PLAIN_TEXT = 45,

	CUSTOM = 10000
}

interface WebKitContextMenuClass {
	parent_class: GObjectClass;
}
declare var WebKitContextMenuClass: interop.StructType<WebKitContextMenuClass>;

interface WebKitContextMenuItem {
}
declare var WebKitContextMenuItem: interop.StructType<WebKitContextMenuItem>;

interface WebKitContextMenuItemClass {
	parent_class: GObjectClass;
}
declare var WebKitContextMenuItemClass: interop.StructType<WebKitContextMenuItemClass>;

declare const enum WebKitCookieAcceptPolicy {

	ALWAYS = 0,

	NEVER = 1,

	NO_THIRD_PARTY = 2
}

interface WebKitCookieManager {
}
declare var WebKitCookieManager: interop.StructType<WebKitCookieManager>;

interface WebKitCookieManagerClass {
	parent_class: GObjectClass;
}
declare var WebKitCookieManagerClass: interop.StructType<WebKitCookieManagerClass>;

declare const enum WebKitCookiePersistentStorage {

	TEXT = 0,

	SQLITE = 1
}

interface WebKitCredential {
}
declare var WebKitCredential: interop.StructType<WebKitCredential>;

declare const enum WebKitCredentialPersistence {

	NONE = 0,

	FOR_SESSION = 1,

	PERMANENT = 2
}

interface WebKitDeviceInfoPermissionRequest {
}
declare var WebKitDeviceInfoPermissionRequest: interop.StructType<WebKitDeviceInfoPermissionRequest>;

interface WebKitDeviceInfoPermissionRequestClass {
	parent_class: GObjectClass;
}
declare var WebKitDeviceInfoPermissionRequestClass: interop.StructType<WebKitDeviceInfoPermissionRequestClass>;

interface WebKitDownload {
}
declare var WebKitDownload: interop.StructType<WebKitDownload>;

interface WebKitDownloadClass {
	parent_class: GObjectClass;
}
declare var WebKitDownloadClass: interop.StructType<WebKitDownloadClass>;

declare const enum WebKitDownloadError {

	NETWORK = 499,

	CANCELLED_BY_USER = 400,

	DESTINATION = 401
}

interface WebKitEditorState {
}
declare var WebKitEditorState: interop.StructType<WebKitEditorState>;

interface WebKitEditorStateClass {
	parent_class: GObjectClass;
}
declare var WebKitEditorStateClass: interop.StructType<WebKitEditorStateClass>;

declare const enum WebKitEditorTypingAttributes {

	NONE = 2,

	BOLD = 4,

	ITALIC = 8,

	UNDERLINE = 16,

	STRIKETHROUGH = 32
}

interface WebKitFaviconDatabase {
}
declare var WebKitFaviconDatabase: interop.StructType<WebKitFaviconDatabase>;

interface WebKitFaviconDatabaseClass {
	parent_class: GObjectClass;
}
declare var WebKitFaviconDatabaseClass: interop.StructType<WebKitFaviconDatabaseClass>;

declare const enum WebKitFaviconDatabaseError {

	NOT_INITIALIZED = 0,

	FAVICON_NOT_FOUND = 1,

	FAVICON_UNKNOWN = 2
}

interface WebKitFeature {
}
declare var WebKitFeature: interop.StructType<WebKitFeature>;

interface WebKitFeatureList {
}
declare var WebKitFeatureList: interop.StructType<WebKitFeatureList>;

declare const enum WebKitFeatureStatus {

	EMBEDDER = 0,

	UNSTABLE = 1,

	INTERNAL = 2,

	DEVELOPER = 3,

	TESTABLE = 4,

	PREVIEW = 5,

	STABLE = 6,

	MATURE = 7
}

interface WebKitFileChooserRequest {
}
declare var WebKitFileChooserRequest: interop.StructType<WebKitFileChooserRequest>;

interface WebKitFileChooserRequestClass {
	parent_class: GObjectClass;
}
declare var WebKitFileChooserRequestClass: interop.StructType<WebKitFileChooserRequestClass>;

interface WebKitFindController {
}
declare var WebKitFindController: interop.StructType<WebKitFindController>;

interface WebKitFindControllerClass {
	parent_class: GObjectClass;
}
declare var WebKitFindControllerClass: interop.StructType<WebKitFindControllerClass>;

declare const enum WebKitFindOptions {

	NONE = 0,

	CASE_INSENSITIVE = 1,

	AT_WORD_STARTS = 2,

	TREAT_MEDIAL_CAPITAL_AS_WORD_START = 4,

	BACKWARDS = 8,

	WRAP_AROUND = 16
}

interface WebKitFormSubmissionRequest {
}
declare var WebKitFormSubmissionRequest: interop.StructType<WebKitFormSubmissionRequest>;

interface WebKitFormSubmissionRequestClass {
	parent_class: GObjectClass;
}
declare var WebKitFormSubmissionRequestClass: interop.StructType<WebKitFormSubmissionRequestClass>;

interface WebKitGeolocationManager {
}
declare var WebKitGeolocationManager: interop.StructType<WebKitGeolocationManager>;

interface WebKitGeolocationManagerClass {
	parent_class: GObjectClass;
}
declare var WebKitGeolocationManagerClass: interop.StructType<WebKitGeolocationManagerClass>;

interface WebKitGeolocationPermissionRequest {
}
declare var WebKitGeolocationPermissionRequest: interop.StructType<WebKitGeolocationPermissionRequest>;

interface WebKitGeolocationPermissionRequestClass {
	parent_class: GObjectClass;
}
declare var WebKitGeolocationPermissionRequestClass: interop.StructType<WebKitGeolocationPermissionRequestClass>;

interface WebKitGeolocationPosition {
}
declare var WebKitGeolocationPosition: interop.StructType<WebKitGeolocationPosition>;

declare const enum WebKitHardwareAccelerationPolicy {

	ALWAYS = 0,

	NEVER = 1
}

interface WebKitHitTestResult {
}
declare var WebKitHitTestResult: interop.StructType<WebKitHitTestResult>;

interface WebKitHitTestResultClass {
	parent_class: GObjectClass;
}
declare var WebKitHitTestResultClass: interop.StructType<WebKitHitTestResultClass>;

declare const enum WebKitHitTestResultContext {

	DOCUMENT = 2,

	LINK = 4,

	IMAGE = 8,

	MEDIA = 16,

	EDITABLE = 32,

	SCROLLBAR = 64,

	SELECTION = 128
}

interface WebKitITPFirstParty {
}
declare var WebKitITPFirstParty: interop.StructType<WebKitITPFirstParty>;

interface WebKitITPThirdParty {
}
declare var WebKitITPThirdParty: interop.StructType<WebKitITPThirdParty>;

declare const enum WebKitInputHints {

	NONE = 0,

	SPELLCHECK = 1,

	LOWERCASE = 2,

	UPPERCASE_CHARS = 4,

	UPPERCASE_WORDS = 8,

	UPPERCASE_SENTENCES = 16,

	INHIBIT_OSK = 32
}

interface WebKitInputMethodContext {
	parent_instance: GObject;
	priv: interop.Pointer | interop.Reference<WebKitInputMethodContextPrivate> | null;
}
declare var WebKitInputMethodContext: interop.StructType<WebKitInputMethodContext>;

/** Struct tag of {@link WebKitInputMethodContext}. */
type _WebKitInputMethodContext = WebKitInputMethodContext;
declare var _WebKitInputMethodContext: typeof WebKitInputMethodContext;

interface WebKitInputMethodContextClass {
	parent_class: GObjectClass;
	preedit_started: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<WebKitInputMethodContext> | null) => void>;
	preedit_changed: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<WebKitInputMethodContext> | null) => void>;
	preedit_finished: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<WebKitInputMethodContext> | null) => void>;
	committed: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<WebKitInputMethodContext> | null, p2: string | null) => void>;
	delete_surrounding: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<WebKitInputMethodContext> | null, p2: number, p3: number) => void>;
	set_enable_preedit: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<WebKitInputMethodContext> | null, p2: number) => void>;
	get_preedit: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<WebKitInputMethodContext> | null, p2: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null, p3: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GList> | null> | null, p4: interop.Pointer | interop.Reference<number> | null) => void>;
	filter_key_event: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<WebKitInputMethodContext> | null, p2: interop.Pointer | interop.Reference<GdkEvent> | null) => number>;
	notify_focus_in: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<WebKitInputMethodContext> | null) => void>;
	notify_focus_out: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<WebKitInputMethodContext> | null) => void>;
	notify_cursor_area: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<WebKitInputMethodContext> | null, p2: number, p3: number, p4: number, p5: number) => void>;
	notify_surrounding: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<WebKitInputMethodContext> | null, p2: string | null, p3: number, p4: number, p5: number) => void>;
	reset: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<WebKitInputMethodContext> | null) => void>;
	_webkit_reserved0: interop.FunctionReference<() => void>;
	_webkit_reserved1: interop.FunctionReference<() => void>;
	_webkit_reserved2: interop.FunctionReference<() => void>;
	_webkit_reserved3: interop.FunctionReference<() => void>;
	_webkit_reserved4: interop.FunctionReference<() => void>;
	_webkit_reserved5: interop.FunctionReference<() => void>;
	_webkit_reserved6: interop.FunctionReference<() => void>;
	_webkit_reserved7: interop.FunctionReference<() => void>;
	_webkit_reserved8: interop.FunctionReference<() => void>;
	_webkit_reserved9: interop.FunctionReference<() => void>;
	_webkit_reserved10: interop.FunctionReference<() => void>;
	_webkit_reserved11: interop.FunctionReference<() => void>;
	_webkit_reserved12: interop.FunctionReference<() => void>;
	_webkit_reserved13: interop.FunctionReference<() => void>;
	_webkit_reserved14: interop.FunctionReference<() => void>;
	_webkit_reserved15: interop.FunctionReference<() => void>;
}
declare var WebKitInputMethodContextClass: interop.StructType<WebKitInputMethodContextClass>;

/** Struct tag of {@link WebKitInputMethodContextClass}. */
type _WebKitInputMethodContextClass = WebKitInputMethodContextClass;
declare var _WebKitInputMethodContextClass: typeof WebKitInputMethodContextClass;

interface WebKitInputMethodContextPrivate {
}
declare var WebKitInputMethodContextPrivate: interop.StructType<WebKitInputMethodContextPrivate>;

interface WebKitInputMethodUnderline {
}
declare var WebKitInputMethodUnderline: interop.StructType<WebKitInputMethodUnderline>;

declare const enum WebKitInputPurpose {

	FREE_FORM = 0,

	DIGITS = 1,

	NUMBER = 2,

	PHONE = 3,

	URL = 4,

	EMAIL = 5,

	PASSWORD = 6
}

declare const enum WebKitInsecureContentEvent {

	RUN = 0,

	DISPLAYED = 1
}

declare const enum WebKitJavascriptError {

	SCRIPT_FAILED = 699,

	INVALID_PARAMETER = 600,

	INVALID_RESULT = 601
}

declare const enum WebKitLoadEvent {

	STARTED = 0,

	REDIRECTED = 1,

	COMMITTED = 2,

	FINISHED = 3
}

declare const enum WebKitMediaCaptureState {

	NONE = 0,

	ACTIVE = 1,

	MUTED = 2
}

declare const enum WebKitMediaError {

	WEBKIT_MEDIA_ERROR_WILL_HANDLE_LOAD = 204
}

interface WebKitMediaKeySystemPermissionRequest {
}
declare var WebKitMediaKeySystemPermissionRequest: interop.StructType<WebKitMediaKeySystemPermissionRequest>;

interface WebKitMediaKeySystemPermissionRequestClass {
	parent_class: GObjectClass;
}
declare var WebKitMediaKeySystemPermissionRequestClass: interop.StructType<WebKitMediaKeySystemPermissionRequestClass>;

interface WebKitMemoryPressureSettings {
}
declare var WebKitMemoryPressureSettings: interop.StructType<WebKitMemoryPressureSettings>;

interface WebKitNavigationAction {
}
declare var WebKitNavigationAction: interop.StructType<WebKitNavigationAction>;

interface WebKitNavigationPolicyDecision {
}
declare var WebKitNavigationPolicyDecision: interop.StructType<WebKitNavigationPolicyDecision>;

interface WebKitNavigationPolicyDecisionClass {
	parent_class: WebKitPolicyDecisionClass;
}
declare var WebKitNavigationPolicyDecisionClass: interop.StructType<WebKitNavigationPolicyDecisionClass>;

declare const enum WebKitNavigationType {

	LINK_CLICKED = 0,

	FORM_SUBMITTED = 1,

	BACK_FORWARD = 2,

	RELOAD = 3,

	FORM_RESUBMITTED = 4,

	OTHER = 5
}

declare const enum WebKitNetworkError {

	FAILED = 399,

	TRANSPORT = 300,

	UNKNOWN_PROTOCOL = 301,

	CANCELLED = 302,

	FILE_DOES_NOT_EXIST = 303
}

declare const enum WebKitNetworkProxyMode {

	DEFAULT = 0,

	NO_PROXY = 1,

	CUSTOM = 2
}

interface WebKitNetworkProxySettings {
}
declare var WebKitNetworkProxySettings: interop.StructType<WebKitNetworkProxySettings>;

interface WebKitNetworkSession {
}
declare var WebKitNetworkSession: interop.StructType<WebKitNetworkSession>;

interface WebKitNetworkSessionClass {
	parent_class: GObjectClass;
}
declare var WebKitNetworkSessionClass: interop.StructType<WebKitNetworkSessionClass>;

interface WebKitNotification {
}
declare var WebKitNotification: interop.StructType<WebKitNotification>;

interface WebKitNotificationClass {
	parent_class: GObjectClass;
}
declare var WebKitNotificationClass: interop.StructType<WebKitNotificationClass>;

interface WebKitNotificationPermissionRequest {
}
declare var WebKitNotificationPermissionRequest: interop.StructType<WebKitNotificationPermissionRequest>;

interface WebKitNotificationPermissionRequestClass {
	parent_class: GObjectClass;
}
declare var WebKitNotificationPermissionRequestClass: interop.StructType<WebKitNotificationPermissionRequestClass>;

interface WebKitOptionMenu {
}
declare var WebKitOptionMenu: interop.StructType<WebKitOptionMenu>;

interface WebKitOptionMenuClass {
	parent_class: GObjectClass;
}
declare var WebKitOptionMenuClass: interop.StructType<WebKitOptionMenuClass>;

interface WebKitOptionMenuItem {
}
declare var WebKitOptionMenuItem: interop.StructType<WebKitOptionMenuItem>;

interface WebKitPermissionRequest {
}
declare var WebKitPermissionRequest: interop.StructType<WebKitPermissionRequest>;

interface WebKitPermissionRequestInterface {
	parent_interface: GTypeInterface;
	allow: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<WebKitPermissionRequest> | null) => void>;
	deny: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<WebKitPermissionRequest> | null) => void>;
}
declare var WebKitPermissionRequestInterface: interop.StructType<WebKitPermissionRequestInterface>;

/** Struct tag of {@link WebKitPermissionRequestInterface}. */
type _WebKitPermissionRequestInterface = WebKitPermissionRequestInterface;
declare var _WebKitPermissionRequestInterface: typeof WebKitPermissionRequestInterface;

declare const enum WebKitPermissionState {

	GRANTED = 0,

	DENIED = 1,

	PROMPT = 2
}

interface WebKitPermissionStateQuery {
}
declare var WebKitPermissionStateQuery: interop.StructType<WebKitPermissionStateQuery>;

interface WebKitPointerLockPermissionRequest {
}
declare var WebKitPointerLockPermissionRequest: interop.StructType<WebKitPointerLockPermissionRequest>;

interface WebKitPointerLockPermissionRequestClass {
	parent_class: GObjectClass;
}
declare var WebKitPointerLockPermissionRequestClass: interop.StructType<WebKitPointerLockPermissionRequestClass>;

interface WebKitPolicyDecision {
	parent_instance: GObject;
	priv: interop.Pointer | interop.Reference<WebKitPolicyDecisionPrivate> | null;
}
declare var WebKitPolicyDecision: interop.StructType<WebKitPolicyDecision>;

/** Struct tag of {@link WebKitPolicyDecision}. */
type _WebKitPolicyDecision = WebKitPolicyDecision;
declare var _WebKitPolicyDecision: typeof WebKitPolicyDecision;

interface WebKitPolicyDecisionClass {
	parent_class: GObjectClass;
	_webkit_reserved0: interop.FunctionReference<() => void>;
	_webkit_reserved1: interop.FunctionReference<() => void>;
	_webkit_reserved2: interop.FunctionReference<() => void>;
	_webkit_reserved3: interop.FunctionReference<() => void>;
	_webkit_reserved4: interop.FunctionReference<() => void>;
	_webkit_reserved5: interop.FunctionReference<() => void>;
	_webkit_reserved6: interop.FunctionReference<() => void>;
	_webkit_reserved7: interop.FunctionReference<() => void>;
}
declare var WebKitPolicyDecisionClass: interop.StructType<WebKitPolicyDecisionClass>;

/** Struct tag of {@link WebKitPolicyDecisionClass}. */
type _WebKitPolicyDecisionClass = WebKitPolicyDecisionClass;
declare var _WebKitPolicyDecisionClass: typeof WebKitPolicyDecisionClass;

interface WebKitPolicyDecisionPrivate {
}
declare var WebKitPolicyDecisionPrivate: interop.StructType<WebKitPolicyDecisionPrivate>;

declare const enum WebKitPolicyDecisionType {

	NAVIGATION_ACTION = 0,

	NEW_WINDOW_ACTION = 1,

	RESPONSE = 2
}

declare const enum WebKitPolicyError {

	FAILED = 199,

	CANNOT_SHOW_MIME_TYPE = 100,

	CANNOT_SHOW_URI = 101,

	FRAME_LOAD_INTERRUPTED_BY_POLICY_CHANGE = 102,

	CANNOT_USE_RESTRICTED_PORT = 103
}

declare const enum WebKitPrintError {

	GENERAL = 599,

	PRINTER_NOT_FOUND = 500,

	INVALID_PAGE_RANGE = 501
}

interface WebKitPrintOperation {
}
declare var WebKitPrintOperation: interop.StructType<WebKitPrintOperation>;

interface WebKitPrintOperationClass {
	parent_class: GObjectClass;
}
declare var WebKitPrintOperationClass: interop.StructType<WebKitPrintOperationClass>;

declare const enum WebKitPrintOperationResponse {

	PRINT = 0,

	CANCEL = 1
}

interface WebKitResponsePolicyDecision {
}
declare var WebKitResponsePolicyDecision: interop.StructType<WebKitResponsePolicyDecision>;

interface WebKitResponsePolicyDecisionClass {
	parent_class: WebKitPolicyDecisionClass;
}
declare var WebKitResponsePolicyDecisionClass: interop.StructType<WebKitResponsePolicyDecisionClass>;

declare const enum WebKitSaveMode {

	WEBKIT_SAVE_MODE_MHTML = 0
}

interface WebKitScriptDialog {
}
declare var WebKitScriptDialog: interop.StructType<WebKitScriptDialog>;

declare const enum WebKitScriptDialogType {

	ALERT = 0,

	CONFIRM = 1,

	PROMPT = 2,

	BEFORE_UNLOAD_CONFIRM = 3
}

interface WebKitScriptMessageReply {
}
declare var WebKitScriptMessageReply: interop.StructType<WebKitScriptMessageReply>;

interface WebKitSecurityManager {
}
declare var WebKitSecurityManager: interop.StructType<WebKitSecurityManager>;

interface WebKitSecurityManagerClass {
	parent_class: GObjectClass;
}
declare var WebKitSecurityManagerClass: interop.StructType<WebKitSecurityManagerClass>;

interface WebKitSecurityOrigin {
}
declare var WebKitSecurityOrigin: interop.StructType<WebKitSecurityOrigin>;

interface WebKitSettings {
}
declare var WebKitSettings: interop.StructType<WebKitSettings>;

interface WebKitSettingsClass {
	parent_class: GObjectClass;
}
declare var WebKitSettingsClass: interop.StructType<WebKitSettingsClass>;

declare const enum WebKitSnapshotError {

	WEBKIT_SNAPSHOT_ERROR_FAILED_TO_CREATE = 799
}

declare const enum WebKitSnapshotOptions {

	NONE = 0,

	INCLUDE_SELECTION_HIGHLIGHTING = 1,

	TRANSPARENT_BACKGROUND = 2
}

declare const enum WebKitSnapshotRegion {

	VISIBLE = 0,

	FULL_DOCUMENT = 1
}

declare const enum WebKitTLSErrorsPolicy {

	IGNORE = 0,

	FAIL = 1
}

interface WebKitURIRequest {
}
declare var WebKitURIRequest: interop.StructType<WebKitURIRequest>;

interface WebKitURIRequestClass {
	parent_class: GObjectClass;
}
declare var WebKitURIRequestClass: interop.StructType<WebKitURIRequestClass>;

interface WebKitURIResponse {
}
declare var WebKitURIResponse: interop.StructType<WebKitURIResponse>;

interface WebKitURIResponseClass {
	parent_class: GObjectClass;
}
declare var WebKitURIResponseClass: interop.StructType<WebKitURIResponseClass>;

interface WebKitURISchemeRequest {
}
declare var WebKitURISchemeRequest: interop.StructType<WebKitURISchemeRequest>;

interface WebKitURISchemeRequestClass {
	parent_class: GObjectClass;
}
declare var WebKitURISchemeRequestClass: interop.StructType<WebKitURISchemeRequestClass>;

interface WebKitURISchemeResponse {
}
declare var WebKitURISchemeResponse: interop.StructType<WebKitURISchemeResponse>;

interface WebKitURISchemeResponseClass {
	parent_class: GObjectClass;
}
declare var WebKitURISchemeResponseClass: interop.StructType<WebKitURISchemeResponseClass>;

interface WebKitUserContentFilter {
}
declare var WebKitUserContentFilter: interop.StructType<WebKitUserContentFilter>;

declare const enum WebKitUserContentFilterError {

	INVALID_SOURCE = 0,

	NOT_FOUND = 1
}

interface WebKitUserContentFilterStore {
}
declare var WebKitUserContentFilterStore: interop.StructType<WebKitUserContentFilterStore>;

interface WebKitUserContentFilterStoreClass {
	parent_class: GObjectClass;
}
declare var WebKitUserContentFilterStoreClass: interop.StructType<WebKitUserContentFilterStoreClass>;

declare const enum WebKitUserContentInjectedFrames {

	ALL_FRAMES = 0,

	TOP_FRAME = 1
}

interface WebKitUserContentManager {
}
declare var WebKitUserContentManager: interop.StructType<WebKitUserContentManager>;

interface WebKitUserContentManagerClass {
	parent_class: GObjectClass;
}
declare var WebKitUserContentManagerClass: interop.StructType<WebKitUserContentManagerClass>;

interface WebKitUserMediaPermissionRequest {
}
declare var WebKitUserMediaPermissionRequest: interop.StructType<WebKitUserMediaPermissionRequest>;

interface WebKitUserMediaPermissionRequestClass {
	parent_class: GObjectClass;
}
declare var WebKitUserMediaPermissionRequestClass: interop.StructType<WebKitUserMediaPermissionRequestClass>;

interface WebKitUserMessage {
}
declare var WebKitUserMessage: interop.StructType<WebKitUserMessage>;

interface WebKitUserMessageClass {
	parent_class: GObjectClass;
}
declare var WebKitUserMessageClass: interop.StructType<WebKitUserMessageClass>;

declare const enum WebKitUserMessageError {

	WEBKIT_USER_MESSAGE_UNHANDLED_MESSAGE = 0
}

interface WebKitUserScript {
}
declare var WebKitUserScript: interop.StructType<WebKitUserScript>;

declare const enum WebKitUserScriptInjectionTime {

	START = 0,

	END = 1
}

declare const enum WebKitUserStyleLevel {

	USER = 0,

	AUTHOR = 1
}

interface WebKitUserStyleSheet {
}
declare var WebKitUserStyleSheet: interop.StructType<WebKitUserStyleSheet>;

interface WebKitWebContext {
}
declare var WebKitWebContext: interop.StructType<WebKitWebContext>;

interface WebKitWebContextClass {
	parent_class: GObjectClass;
}
declare var WebKitWebContextClass: interop.StructType<WebKitWebContextClass>;

interface WebKitWebExtension {
}
declare var WebKitWebExtension: interop.StructType<WebKitWebExtension>;

interface WebKitWebExtensionClass {
	parent_class: GObjectClass;
}
declare var WebKitWebExtensionClass: interop.StructType<WebKitWebExtensionClass>;

declare const enum WebKitWebExtensionError {

	UNKNOWN = 899,

	RESOURCE_NOT_FOUND = 800,

	INVALID_RESOURCE_CODE_SIGNATURE = 801,

	INVALID_MANIFEST = 802,

	UNSUPPORTED_MANIFEST_VERSION = 803,

	INVALID_MANIFEST_ENTRY = 804,

	INVALID_DECLARATIVE_NET_REQUEST_ENTRY = 805,

	INVALID_BACKGROUND_PERSISTENCE = 806,

	INVALID_ARCHIVE = 807
}

interface WebKitWebExtensionMatchPattern {
}
declare var WebKitWebExtensionMatchPattern: interop.StructType<WebKitWebExtensionMatchPattern>;

declare const enum WebKitWebExtensionMatchPatternError {

	UNKNOWN = 899,

	INVALID_SCHEME = 808,

	INVALID_HOST = 809,

	INVALID_PATH = 810
}

declare const enum WebKitWebExtensionMatchPatternOptions {

	NONE = 1,

	IGNORE_SCHEMES = 2,

	IGNORE_PATHS = 4,

	MATCH_BIDIRECTIONALLY = 8
}

declare const enum WebKitWebExtensionMode {

	NONE = 0,

	MANIFESTV2 = 1,

	MANIFESTV3 = 2
}

interface WebKitWebInspector {
}
declare var WebKitWebInspector: interop.StructType<WebKitWebInspector>;

interface WebKitWebInspectorClass {
	parent_class: GObjectClass;
}
declare var WebKitWebInspectorClass: interop.StructType<WebKitWebInspectorClass>;

declare const enum WebKitWebProcessTerminationReason {

	CRASHED = 0,

	EXCEEDED_MEMORY_LIMIT = 1,

	TERMINATED_BY_API = 2
}

interface WebKitWebResource {
}
declare var WebKitWebResource: interop.StructType<WebKitWebResource>;

interface WebKitWebResourceClass {
	parent_class: GObjectClass;
}
declare var WebKitWebResourceClass: interop.StructType<WebKitWebResourceClass>;

interface WebKitWebView {
	parent_instance: WebKitWebViewBase;
	priv: interop.Pointer | interop.Reference<WebKitWebViewPrivate> | null;
}
declare var WebKitWebView: interop.StructType<WebKitWebView>;

/** Struct tag of {@link WebKitWebView}. */
type _WebKitWebView = WebKitWebView;
declare var _WebKitWebView: typeof WebKitWebView;

interface WebKitWebViewBase {
	parent_instance: GtkWidget;
	priv: interop.Pointer | interop.Reference<WebKitWebViewBasePrivate> | null;
}
declare var WebKitWebViewBase: interop.StructType<WebKitWebViewBase>;

/** Struct tag of {@link WebKitWebViewBase}. */
type _WebKitWebViewBase = WebKitWebViewBase;
declare var _WebKitWebViewBase: typeof WebKitWebViewBase;

interface WebKitWebViewBaseClass {
	parentClass: GtkWidgetClass;
	_webkit_reserved0: interop.FunctionReference<() => void>;
	_webkit_reserved1: interop.FunctionReference<() => void>;
	_webkit_reserved2: interop.FunctionReference<() => void>;
	_webkit_reserved3: interop.FunctionReference<() => void>;
}
declare var WebKitWebViewBaseClass: interop.StructType<WebKitWebViewBaseClass>;

/** Struct tag of {@link WebKitWebViewBaseClass}. */
type _WebKitWebViewBaseClass = WebKitWebViewBaseClass;
declare var _WebKitWebViewBaseClass: typeof WebKitWebViewBaseClass;

interface WebKitWebViewBasePrivate {
}
declare var WebKitWebViewBasePrivate: interop.StructType<WebKitWebViewBasePrivate>;

interface WebKitWebViewClass {
	parent: WebKitWebViewBaseClass;
	load_changed: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<WebKitWebView> | null, p2: WebKitLoadEvent) => void>;
	load_failed: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<WebKitWebView> | null, p2: WebKitLoadEvent, p3: string | null, p4: interop.Pointer | interop.Reference<GError> | null) => number>;
	create: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<WebKitWebView> | null, p2: interop.Pointer | interop.Reference<WebKitNavigationAction> | null) => interop.Pointer | interop.Reference<GtkWidget> | null>;
	ready_to_show: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<WebKitWebView> | null) => void>;
	run_as_modal: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<WebKitWebView> | null) => void>;
	close: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<WebKitWebView> | null) => void>;
	script_dialog: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<WebKitWebView> | null, p2: interop.Pointer | interop.Reference<WebKitScriptDialog> | null) => number>;
	decide_policy: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<WebKitWebView> | null, p2: interop.Pointer | interop.Reference<WebKitPolicyDecision> | null, p3: WebKitPolicyDecisionType) => number>;
	permission_request: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<WebKitWebView> | null, p2: interop.Pointer | interop.Reference<WebKitPermissionRequest> | null) => number>;
	mouse_target_changed: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<WebKitWebView> | null, p2: interop.Pointer | interop.Reference<WebKitHitTestResult> | null, p3: number) => void>;
	print: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<WebKitWebView> | null, p2: interop.Pointer | interop.Reference<WebKitPrintOperation> | null) => number>;
	resource_load_started: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<WebKitWebView> | null, p2: interop.Pointer | interop.Reference<WebKitWebResource> | null, p3: interop.Pointer | interop.Reference<WebKitURIRequest> | null) => void>;
	enter_fullscreen: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<WebKitWebView> | null) => number>;
	leave_fullscreen: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<WebKitWebView> | null) => number>;
	run_file_chooser: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<WebKitWebView> | null, p2: interop.Pointer | interop.Reference<WebKitFileChooserRequest> | null) => number>;
	context_menu: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<WebKitWebView> | null, p2: interop.Pointer | interop.Reference<WebKitContextMenu> | null, p3: interop.Pointer | interop.Reference<WebKitHitTestResult> | null) => number>;
	context_menu_dismissed: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<WebKitWebView> | null) => void>;
	submit_form: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<WebKitWebView> | null, p2: interop.Pointer | interop.Reference<WebKitFormSubmissionRequest> | null) => void>;
	insecure_content_detected: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<WebKitWebView> | null, p2: WebKitInsecureContentEvent) => void>;
	web_process_crashed: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<WebKitWebView> | null) => number>;
	authenticate: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<WebKitWebView> | null, p2: interop.Pointer | interop.Reference<WebKitAuthenticationRequest> | null) => number>;
	load_failed_with_tls_errors: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<WebKitWebView> | null, p2: string | null, p3: interop.Pointer | interop.Reference<GTlsCertificate> | null, p4: GTlsCertificateFlags) => number>;
	show_notification: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<WebKitWebView> | null, p2: interop.Pointer | interop.Reference<WebKitNotification> | null) => number>;
	run_color_chooser: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<WebKitWebView> | null, p2: interop.Pointer | interop.Reference<WebKitColorChooserRequest> | null) => number>;
	show_option_menu: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<WebKitWebView> | null, p2: interop.Pointer | interop.Reference<WebKitOptionMenu> | null, p3: interop.Pointer | interop.Reference<cairo_rectangle_int_t> | null) => number>;
	web_process_terminated: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<WebKitWebView> | null, p2: WebKitWebProcessTerminationReason) => void>;
	user_message_received: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<WebKitWebView> | null, p2: interop.Pointer | interop.Reference<WebKitUserMessage> | null) => number>;
	query_permission_state: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<WebKitWebView> | null, p2: interop.Pointer | interop.Reference<WebKitPermissionStateQuery> | null) => number>;
	_webkit_reserved0: interop.FunctionReference<() => void>;
	_webkit_reserved1: interop.FunctionReference<() => void>;
	_webkit_reserved2: interop.FunctionReference<() => void>;
	_webkit_reserved3: interop.FunctionReference<() => void>;
	_webkit_reserved4: interop.FunctionReference<() => void>;
	_webkit_reserved5: interop.FunctionReference<() => void>;
	_webkit_reserved6: interop.FunctionReference<() => void>;
	_webkit_reserved7: interop.FunctionReference<() => void>;
	_webkit_reserved8: interop.FunctionReference<() => void>;
	_webkit_reserved9: interop.FunctionReference<() => void>;
	_webkit_reserved10: interop.FunctionReference<() => void>;
	_webkit_reserved11: interop.FunctionReference<() => void>;
	_webkit_reserved12: interop.FunctionReference<() => void>;
	_webkit_reserved13: interop.FunctionReference<() => void>;
	_webkit_reserved14: interop.FunctionReference<() => void>;
	_webkit_reserved15: interop.FunctionReference<() => void>;
	_webkit_reserved16: interop.FunctionReference<() => void>;
	_webkit_reserved17: interop.FunctionReference<() => void>;
	_webkit_reserved18: interop.FunctionReference<() => void>;
	_webkit_reserved19: interop.FunctionReference<() => void>;
	_webkit_reserved20: interop.FunctionReference<() => void>;
	_webkit_reserved21: interop.FunctionReference<() => void>;
	_webkit_reserved22: interop.FunctionReference<() => void>;
	_webkit_reserved23: interop.FunctionReference<() => void>;
	_webkit_reserved24: interop.FunctionReference<() => void>;
	_webkit_reserved25: interop.FunctionReference<() => void>;
	_webkit_reserved26: interop.FunctionReference<() => void>;
	_webkit_reserved27: interop.FunctionReference<() => void>;
	_webkit_reserved28: interop.FunctionReference<() => void>;
	_webkit_reserved29: interop.FunctionReference<() => void>;
	_webkit_reserved30: interop.FunctionReference<() => void>;
}
declare var WebKitWebViewClass: interop.StructType<WebKitWebViewClass>;

/** Struct tag of {@link WebKitWebViewClass}. */
type _WebKitWebViewClass = WebKitWebViewClass;
declare var _WebKitWebViewClass: typeof WebKitWebViewClass;

interface WebKitWebViewPrivate {
}
declare var WebKitWebViewPrivate: interop.StructType<WebKitWebViewPrivate>;

interface WebKitWebViewSessionState {
}
declare var WebKitWebViewSessionState: interop.StructType<WebKitWebViewSessionState>;

interface WebKitWebsiteData {
}
declare var WebKitWebsiteData: interop.StructType<WebKitWebsiteData>;

interface WebKitWebsiteDataAccessPermissionRequest {
}
declare var WebKitWebsiteDataAccessPermissionRequest: interop.StructType<WebKitWebsiteDataAccessPermissionRequest>;

interface WebKitWebsiteDataAccessPermissionRequestClass {
	parent_class: GObjectClass;
}
declare var WebKitWebsiteDataAccessPermissionRequestClass: interop.StructType<WebKitWebsiteDataAccessPermissionRequestClass>;

interface WebKitWebsiteDataManager {
}
declare var WebKitWebsiteDataManager: interop.StructType<WebKitWebsiteDataManager>;

interface WebKitWebsiteDataManagerClass {
	parent_class: GObjectClass;
}
declare var WebKitWebsiteDataManagerClass: interop.StructType<WebKitWebsiteDataManagerClass>;

declare const enum WebKitWebsiteDataTypes {

	MEMORY_CACHE = 1,

	DISK_CACHE = 2,

	OFFLINE_APPLICATION_CACHE = 4,

	SESSION_STORAGE = 8,

	LOCAL_STORAGE = 16,

	INDEXEDDB_DATABASES = 32,

	COOKIES = 64,

	DEVICE_ID_HASH_SALT = 128,

	HSTS_CACHE = 256,

	ITP = 512,

	SERVICE_WORKER_REGISTRATIONS = 1024,

	DOM_CACHE = 2048,

	ALL = 4095
}

interface WebKitWebsitePolicies {
}
declare var WebKitWebsitePolicies: interop.StructType<WebKitWebsitePolicies>;

interface WebKitWebsitePoliciesClass {
	parent_class: GObjectClass;
}
declare var WebKitWebsitePoliciesClass: interop.StructType<WebKitWebsitePoliciesClass>;

interface WebKitWindowProperties {
}
declare var WebKitWindowProperties: interop.StructType<WebKitWindowProperties>;

interface WebKitWindowPropertiesClass {
	parent_class: GObjectClass;
}
declare var WebKitWindowPropertiesClass: interop.StructType<WebKitWindowPropertiesClass>;

interface WebKitXRPermissionRequest {
}
declare var WebKitXRPermissionRequest: interop.StructType<WebKitXRPermissionRequest>;

interface WebKitXRPermissionRequestClass {
	parent_class: GObjectClass;
}
declare var WebKitXRPermissionRequestClass: interop.StructType<WebKitXRPermissionRequestClass>;

declare const enum WebKitXRSessionFeatures {

	VIEWER = 1,

	LOCAL = 2,

	LOCAL_FLOOR = 4,

	BOUNDED_FLOOR = 8,

	UNBOUNDED = 16,

	HAND_TRACKING = 32,

	HIT_TEST = 64,

	LAYERS = 128
}

declare const enum WebKitXRSessionMode {

	INLINE = 0,

	IMMERSIVE_VR = 1,

	IMMERSIVE_AR = 2
}

declare function jsc_class_add_constructor(jsc_class: interop.Pointer | interop.Reference<JSCClass> | ArrayBufferLike | ArrayBufferView | JSCClass | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callback: interop.FunctionReference<() => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, destroy_notify: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>, return_type: number, n_params: number, ...args: any[]): interop.Pointer | interop.Reference<JSCValue> | null;

declare function jsc_class_add_constructor_variadic(jsc_class: interop.Pointer | interop.Reference<JSCClass> | ArrayBufferLike | ArrayBufferView | JSCClass | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callback: interop.FunctionReference<() => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, destroy_notify: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>, return_type: number): interop.Pointer | interop.Reference<JSCValue> | null;

declare function jsc_class_add_constructorv(jsc_class: interop.Pointer | interop.Reference<JSCClass> | ArrayBufferLike | ArrayBufferView | JSCClass | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callback: interop.FunctionReference<() => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, destroy_notify: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>, return_type: number, n_parameters: number, parameter_types: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<JSCValue> | null;

declare function jsc_class_add_method(jsc_class: interop.Pointer | interop.Reference<JSCClass> | ArrayBufferLike | ArrayBufferView | JSCClass | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callback: interop.FunctionReference<() => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, destroy_notify: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>, return_type: number, n_params: number, ...args: any[]): void;

declare function jsc_class_add_method_variadic(jsc_class: interop.Pointer | interop.Reference<JSCClass> | ArrayBufferLike | ArrayBufferView | JSCClass | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callback: interop.FunctionReference<() => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, destroy_notify: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>, return_type: number): void;

declare function jsc_class_add_methodv(jsc_class: interop.Pointer | interop.Reference<JSCClass> | ArrayBufferLike | ArrayBufferView | JSCClass | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callback: interop.FunctionReference<() => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, destroy_notify: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>, return_type: number, n_parameters: number, parameter_types: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

declare function jsc_class_add_property(jsc_class: interop.Pointer | interop.Reference<JSCClass> | ArrayBufferLike | ArrayBufferView | JSCClass | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, property_type: number, getter: interop.FunctionReference<() => void>, setter: interop.FunctionReference<() => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, destroy_notify: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>): void;

declare function jsc_class_get_name(jsc_class: interop.Pointer | interop.Reference<JSCClass> | ArrayBufferLike | ArrayBufferView | JSCClass | null): string | null;

declare function jsc_class_get_parent(jsc_class: interop.Pointer | interop.Reference<JSCClass> | ArrayBufferLike | ArrayBufferView | JSCClass | null): interop.Pointer | interop.Reference<JSCClass> | null;

declare function jsc_class_get_type(): number;

declare function jsc_context_check_syntax(context: interop.Pointer | interop.Reference<JSCContext> | ArrayBufferLike | ArrayBufferView | JSCContext | null, code: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, length: number, mode: JSCCheckSyntaxMode, uri: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, line_number: number, exception: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<JSCException> | null> | ArrayBufferLike | ArrayBufferView | null): JSCCheckSyntaxResult;

declare function jsc_context_clear_exception(context: interop.Pointer | interop.Reference<JSCContext> | ArrayBufferLike | ArrayBufferView | JSCContext | null): void;

declare function jsc_context_evaluate(context: interop.Pointer | interop.Reference<JSCContext> | ArrayBufferLike | ArrayBufferView | JSCContext | null, code: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, length: number): interop.Pointer | interop.Reference<JSCValue> | null;

declare function jsc_context_evaluate_in_object(context: interop.Pointer | interop.Reference<JSCContext> | ArrayBufferLike | ArrayBufferView | JSCContext | null, code: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, length: number, object_instance: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, object_class: interop.Pointer | interop.Reference<JSCClass> | ArrayBufferLike | ArrayBufferView | JSCClass | null, uri: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, line_number: number, object: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<JSCValue> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<JSCValue> | null;

declare function jsc_context_evaluate_with_source_uri(context: interop.Pointer | interop.Reference<JSCContext> | ArrayBufferLike | ArrayBufferView | JSCContext | null, code: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, length: number, uri: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, line_number: number): interop.Pointer | interop.Reference<JSCValue> | null;

declare function jsc_context_get_current(): interop.Pointer | interop.Reference<JSCContext> | null;

declare function jsc_context_get_exception(context: interop.Pointer | interop.Reference<JSCContext> | ArrayBufferLike | ArrayBufferView | JSCContext | null): interop.Pointer | interop.Reference<JSCException> | null;

declare function jsc_context_get_global_object(context: interop.Pointer | interop.Reference<JSCContext> | ArrayBufferLike | ArrayBufferView | JSCContext | null): interop.Pointer | interop.Reference<JSCValue> | null;

declare function jsc_context_get_type(): number;

declare function jsc_context_get_value(context: interop.Pointer | interop.Reference<JSCContext> | ArrayBufferLike | ArrayBufferView | JSCContext | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<JSCValue> | null;

declare function jsc_context_get_virtual_machine(context: interop.Pointer | interop.Reference<JSCContext> | ArrayBufferLike | ArrayBufferView | JSCContext | null): interop.Pointer | interop.Reference<JSCVirtualMachine> | null;

declare function jsc_context_new(): interop.Pointer | interop.Reference<JSCContext> | null;

declare function jsc_context_new_with_virtual_machine(vm: interop.Pointer | interop.Reference<JSCVirtualMachine> | ArrayBufferLike | ArrayBufferView | JSCVirtualMachine | null): interop.Pointer | interop.Reference<JSCContext> | null;

declare function jsc_context_pop_exception_handler(context: interop.Pointer | interop.Reference<JSCContext> | ArrayBufferLike | ArrayBufferView | JSCContext | null): void;

declare function jsc_context_push_exception_handler(context: interop.Pointer | interop.Reference<JSCContext> | ArrayBufferLike | ArrayBufferView | JSCContext | null, handler: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<JSCContext> | null, p2: interop.Pointer | interop.Reference<JSCException> | null, p3: interop.Pointer | interop.Reference<any> | null) => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, destroy_notify: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>): void;

declare function jsc_context_register_class(context: interop.Pointer | interop.Reference<JSCContext> | ArrayBufferLike | ArrayBufferView | JSCContext | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, parent_class: interop.Pointer | interop.Reference<JSCClass> | ArrayBufferLike | ArrayBufferView | JSCClass | null, vtable: interop.Pointer | interop.Reference<JSCClassVTable> | ArrayBufferLike | ArrayBufferView | JSCClassVTable | null, destroy_notify: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>): interop.Pointer | interop.Reference<JSCClass> | null;

declare function jsc_context_set_value(context: interop.Pointer | interop.Reference<JSCContext> | ArrayBufferLike | ArrayBufferView | JSCContext | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<JSCValue> | ArrayBufferLike | ArrayBufferView | JSCValue | null): void;

declare function jsc_context_throw(context: interop.Pointer | interop.Reference<JSCContext> | ArrayBufferLike | ArrayBufferView | JSCContext | null, error_message: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function jsc_context_throw_exception(context: interop.Pointer | interop.Reference<JSCContext> | ArrayBufferLike | ArrayBufferView | JSCContext | null, exception: interop.Pointer | interop.Reference<JSCException> | ArrayBufferLike | ArrayBufferView | JSCException | null): void;

declare function jsc_context_throw_printf(context: interop.Pointer | interop.Reference<JSCContext> | ArrayBufferLike | ArrayBufferView | JSCContext | null, format: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ...args: any[]): void;

declare function jsc_context_throw_with_name(context: interop.Pointer | interop.Reference<JSCContext> | ArrayBufferLike | ArrayBufferView | JSCContext | null, error_name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, error_message: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function jsc_context_throw_with_name_printf(context: interop.Pointer | interop.Reference<JSCContext> | ArrayBufferLike | ArrayBufferView | JSCContext | null, error_name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, format: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ...args: any[]): void;

declare function jsc_exception_get_backtrace_string(exception: interop.Pointer | interop.Reference<JSCException> | ArrayBufferLike | ArrayBufferView | JSCException | null): string | null;

declare function jsc_exception_get_column_number(exception: interop.Pointer | interop.Reference<JSCException> | ArrayBufferLike | ArrayBufferView | JSCException | null): number;

declare function jsc_exception_get_line_number(exception: interop.Pointer | interop.Reference<JSCException> | ArrayBufferLike | ArrayBufferView | JSCException | null): number;

declare function jsc_exception_get_message(exception: interop.Pointer | interop.Reference<JSCException> | ArrayBufferLike | ArrayBufferView | JSCException | null): string | null;

declare function jsc_exception_get_name(exception: interop.Pointer | interop.Reference<JSCException> | ArrayBufferLike | ArrayBufferView | JSCException | null): string | null;

declare function jsc_exception_get_source_uri(exception: interop.Pointer | interop.Reference<JSCException> | ArrayBufferLike | ArrayBufferView | JSCException | null): string | null;

declare function jsc_exception_get_type(): number;

declare function jsc_exception_new(context: interop.Pointer | interop.Reference<JSCContext> | ArrayBufferLike | ArrayBufferView | JSCContext | null, message: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<JSCException> | null;

declare function jsc_exception_new_printf(context: interop.Pointer | interop.Reference<JSCContext> | ArrayBufferLike | ArrayBufferView | JSCContext | null, format: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ...args: any[]): interop.Pointer | interop.Reference<JSCException> | null;

declare function jsc_exception_new_with_name(context: interop.Pointer | interop.Reference<JSCContext> | ArrayBufferLike | ArrayBufferView | JSCContext | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, message: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<JSCException> | null;

declare function jsc_exception_new_with_name_printf(context: interop.Pointer | interop.Reference<JSCContext> | ArrayBufferLike | ArrayBufferView | JSCContext | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, format: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ...args: any[]): interop.Pointer | interop.Reference<JSCException> | null;

declare function jsc_exception_report(exception: interop.Pointer | interop.Reference<JSCException> | ArrayBufferLike | ArrayBufferView | JSCException | null): interop.Pointer | interop.Reference<any> | null;

declare function jsc_exception_to_string(exception: interop.Pointer | interop.Reference<JSCException> | ArrayBufferLike | ArrayBufferView | JSCException | null): interop.Pointer | interop.Reference<any> | null;

declare function jsc_get_major_version(): number;

declare function jsc_get_micro_version(): number;

declare function jsc_get_minor_version(): number;

declare function jsc_options_foreach(_function: interop.FunctionReference<(p1: string | null, p2: JSCOptionType, p3: string | null, p4: interop.Pointer | interop.Reference<any> | null) => number>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function jsc_options_get_boolean(option: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function jsc_options_get_double(option: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function jsc_options_get_int(option: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function jsc_options_get_option_group(): interop.Pointer | interop.Reference<GOptionGroup> | null;

declare function jsc_options_get_range_string(option: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function jsc_options_get_size(option: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function jsc_options_get_string(option: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function jsc_options_get_uint(option: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function jsc_options_set_boolean(option: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: number): number;

declare function jsc_options_set_double(option: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: number): number;

declare function jsc_options_set_int(option: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: number): number;

declare function jsc_options_set_range_string(option: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

declare function jsc_options_set_size(option: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: number): number;

declare function jsc_options_set_string(option: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

declare function jsc_options_set_uint(option: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: number): number;

declare function jsc_value_array_buffer_get_data(value: interop.Pointer | interop.Reference<JSCValue> | ArrayBufferLike | ArrayBufferView | JSCValue | null, size: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

declare function jsc_value_array_buffer_get_size(value: interop.Pointer | interop.Reference<JSCValue> | ArrayBufferLike | ArrayBufferView | JSCValue | null): number;

declare function jsc_value_constructor_call(value: interop.Pointer | interop.Reference<JSCValue> | ArrayBufferLike | ArrayBufferView | JSCValue | null, first_parameter_type: number, ...args: any[]): interop.Pointer | interop.Reference<JSCValue> | null;

declare function jsc_value_constructor_callv(value: interop.Pointer | interop.Reference<JSCValue> | ArrayBufferLike | ArrayBufferView | JSCValue | null, n_parameters: number, parameters: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<JSCValue> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<JSCValue> | null;

declare function jsc_value_function_call(value: interop.Pointer | interop.Reference<JSCValue> | ArrayBufferLike | ArrayBufferView | JSCValue | null, first_parameter_type: number, ...args: any[]): interop.Pointer | interop.Reference<JSCValue> | null;

declare function jsc_value_function_callv(value: interop.Pointer | interop.Reference<JSCValue> | ArrayBufferLike | ArrayBufferView | JSCValue | null, n_parameters: number, parameters: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<JSCValue> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<JSCValue> | null;

declare function jsc_value_get_context(value: interop.Pointer | interop.Reference<JSCValue> | ArrayBufferLike | ArrayBufferView | JSCValue | null): interop.Pointer | interop.Reference<JSCContext> | null;

declare function jsc_value_get_type(): number;

declare function jsc_value_is_array(value: interop.Pointer | interop.Reference<JSCValue> | ArrayBufferLike | ArrayBufferView | JSCValue | null): number;

declare function jsc_value_is_array_buffer(value: interop.Pointer | interop.Reference<JSCValue> | ArrayBufferLike | ArrayBufferView | JSCValue | null): number;

declare function jsc_value_is_boolean(value: interop.Pointer | interop.Reference<JSCValue> | ArrayBufferLike | ArrayBufferView | JSCValue | null): number;

declare function jsc_value_is_constructor(value: interop.Pointer | interop.Reference<JSCValue> | ArrayBufferLike | ArrayBufferView | JSCValue | null): number;

declare function jsc_value_is_function(value: interop.Pointer | interop.Reference<JSCValue> | ArrayBufferLike | ArrayBufferView | JSCValue | null): number;

declare function jsc_value_is_null(value: interop.Pointer | interop.Reference<JSCValue> | ArrayBufferLike | ArrayBufferView | JSCValue | null): number;

declare function jsc_value_is_number(value: interop.Pointer | interop.Reference<JSCValue> | ArrayBufferLike | ArrayBufferView | JSCValue | null): number;

declare function jsc_value_is_object(value: interop.Pointer | interop.Reference<JSCValue> | ArrayBufferLike | ArrayBufferView | JSCValue | null): number;

declare function jsc_value_is_string(value: interop.Pointer | interop.Reference<JSCValue> | ArrayBufferLike | ArrayBufferView | JSCValue | null): number;

declare function jsc_value_is_typed_array(value: interop.Pointer | interop.Reference<JSCValue> | ArrayBufferLike | ArrayBufferView | JSCValue | null): number;

declare function jsc_value_is_undefined(value: interop.Pointer | interop.Reference<JSCValue> | ArrayBufferLike | ArrayBufferView | JSCValue | null): number;

declare function jsc_value_new_array(context: interop.Pointer | interop.Reference<JSCContext> | ArrayBufferLike | ArrayBufferView | JSCContext | null, first_item_type: number, ...args: any[]): interop.Pointer | interop.Reference<JSCValue> | null;

declare function jsc_value_new_array_buffer(context: interop.Pointer | interop.Reference<JSCContext> | ArrayBufferLike | ArrayBufferView | JSCContext | null, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number, destroy_notify: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<JSCValue> | null;

declare function jsc_value_new_array_from_garray(context: interop.Pointer | interop.Reference<JSCContext> | ArrayBufferLike | ArrayBufferView | JSCContext | null, array: interop.Pointer | interop.Reference<GPtrArray> | ArrayBufferLike | ArrayBufferView | GPtrArray | null): interop.Pointer | interop.Reference<JSCValue> | null;

declare function jsc_value_new_array_from_strv(context: interop.Pointer | interop.Reference<JSCContext> | ArrayBufferLike | ArrayBufferView | JSCContext | null, strv: interop.Pointer | interop.Reference<string | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<JSCValue> | null;

declare function jsc_value_new_boolean(context: interop.Pointer | interop.Reference<JSCContext> | ArrayBufferLike | ArrayBufferView | JSCContext | null, value: number): interop.Pointer | interop.Reference<JSCValue> | null;

declare function jsc_value_new_from_json(context: interop.Pointer | interop.Reference<JSCContext> | ArrayBufferLike | ArrayBufferView | JSCContext | null, json: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<JSCValue> | null;

declare function jsc_value_new_function(context: interop.Pointer | interop.Reference<JSCContext> | ArrayBufferLike | ArrayBufferView | JSCContext | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callback: interop.FunctionReference<() => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, destroy_notify: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>, return_type: number, n_params: number, ...args: any[]): interop.Pointer | interop.Reference<JSCValue> | null;

declare function jsc_value_new_function_variadic(context: interop.Pointer | interop.Reference<JSCContext> | ArrayBufferLike | ArrayBufferView | JSCContext | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callback: interop.FunctionReference<() => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, destroy_notify: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>, return_type: number): interop.Pointer | interop.Reference<JSCValue> | null;

declare function jsc_value_new_functionv(context: interop.Pointer | interop.Reference<JSCContext> | ArrayBufferLike | ArrayBufferView | JSCContext | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callback: interop.FunctionReference<() => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, destroy_notify: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>, return_type: number, n_parameters: number, parameter_types: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<JSCValue> | null;

declare function jsc_value_new_null(context: interop.Pointer | interop.Reference<JSCContext> | ArrayBufferLike | ArrayBufferView | JSCContext | null): interop.Pointer | interop.Reference<JSCValue> | null;

declare function jsc_value_new_number(context: interop.Pointer | interop.Reference<JSCContext> | ArrayBufferLike | ArrayBufferView | JSCContext | null, number: number): interop.Pointer | interop.Reference<JSCValue> | null;

declare function jsc_value_new_object(context: interop.Pointer | interop.Reference<JSCContext> | ArrayBufferLike | ArrayBufferView | JSCContext | null, instance: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, jsc_class: interop.Pointer | interop.Reference<JSCClass> | ArrayBufferLike | ArrayBufferView | JSCClass | null): interop.Pointer | interop.Reference<JSCValue> | null;

declare function jsc_value_new_promise(context: interop.Pointer | interop.Reference<JSCContext> | ArrayBufferLike | ArrayBufferView | JSCContext | null, executor: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<JSCValue> | null, p2: interop.Pointer | interop.Reference<JSCValue> | null, p3: interop.Pointer | interop.Reference<any> | null) => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<JSCValue> | null;

declare function jsc_value_new_string(context: interop.Pointer | interop.Reference<JSCContext> | ArrayBufferLike | ArrayBufferView | JSCContext | null, string: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<JSCValue> | null;

declare function jsc_value_new_string_from_bytes(context: interop.Pointer | interop.Reference<JSCContext> | ArrayBufferLike | ArrayBufferView | JSCContext | null, bytes: interop.Pointer | interop.Reference<GBytes> | ArrayBufferLike | ArrayBufferView | GBytes | null): interop.Pointer | interop.Reference<JSCValue> | null;

declare function jsc_value_new_typed_array(context: interop.Pointer | interop.Reference<JSCContext> | ArrayBufferLike | ArrayBufferView | JSCContext | null, type: JSCTypedArrayType, length: number): interop.Pointer | interop.Reference<JSCValue> | null;

declare function jsc_value_new_typed_array_with_buffer(array_buffer: interop.Pointer | interop.Reference<JSCValue> | ArrayBufferLike | ArrayBufferView | JSCValue | null, type: JSCTypedArrayType, offset: number, length: number): interop.Pointer | interop.Reference<JSCValue> | null;

declare function jsc_value_new_undefined(context: interop.Pointer | interop.Reference<JSCContext> | ArrayBufferLike | ArrayBufferView | JSCContext | null): interop.Pointer | interop.Reference<JSCValue> | null;

declare function jsc_value_object_define_property_accessor(value: interop.Pointer | interop.Reference<JSCValue> | ArrayBufferLike | ArrayBufferView | JSCValue | null, property_name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, flags: JSCValuePropertyFlags, property_type: number, getter: interop.FunctionReference<() => void>, setter: interop.FunctionReference<() => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, destroy_notify: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>): void;

declare function jsc_value_object_define_property_data(value: interop.Pointer | interop.Reference<JSCValue> | ArrayBufferLike | ArrayBufferView | JSCValue | null, property_name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, flags: JSCValuePropertyFlags, property_value: interop.Pointer | interop.Reference<JSCValue> | ArrayBufferLike | ArrayBufferView | JSCValue | null): void;

declare function jsc_value_object_delete_property(value: interop.Pointer | interop.Reference<JSCValue> | ArrayBufferLike | ArrayBufferView | JSCValue | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

declare function jsc_value_object_enumerate_properties(value: interop.Pointer | interop.Reference<JSCValue> | ArrayBufferLike | ArrayBufferView | JSCValue | null): interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null;

declare function jsc_value_object_get_property(value: interop.Pointer | interop.Reference<JSCValue> | ArrayBufferLike | ArrayBufferView | JSCValue | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<JSCValue> | null;

declare function jsc_value_object_get_property_at_index(value: interop.Pointer | interop.Reference<JSCValue> | ArrayBufferLike | ArrayBufferView | JSCValue | null, index: number): interop.Pointer | interop.Reference<JSCValue> | null;

declare function jsc_value_object_has_property(value: interop.Pointer | interop.Reference<JSCValue> | ArrayBufferLike | ArrayBufferView | JSCValue | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

declare function jsc_value_object_invoke_method(value: interop.Pointer | interop.Reference<JSCValue> | ArrayBufferLike | ArrayBufferView | JSCValue | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, first_parameter_type: number, ...args: any[]): interop.Pointer | interop.Reference<JSCValue> | null;

declare function jsc_value_object_invoke_methodv(value: interop.Pointer | interop.Reference<JSCValue> | ArrayBufferLike | ArrayBufferView | JSCValue | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, n_parameters: number, parameters: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<JSCValue> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<JSCValue> | null;

declare function jsc_value_object_is_instance_of(value: interop.Pointer | interop.Reference<JSCValue> | ArrayBufferLike | ArrayBufferView | JSCValue | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

declare function jsc_value_object_set_property(value: interop.Pointer | interop.Reference<JSCValue> | ArrayBufferLike | ArrayBufferView | JSCValue | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, property: interop.Pointer | interop.Reference<JSCValue> | ArrayBufferLike | ArrayBufferView | JSCValue | null): void;

declare function jsc_value_object_set_property_at_index(value: interop.Pointer | interop.Reference<JSCValue> | ArrayBufferLike | ArrayBufferView | JSCValue | null, index: number, property: interop.Pointer | interop.Reference<JSCValue> | ArrayBufferLike | ArrayBufferView | JSCValue | null): void;

declare function jsc_value_to_boolean(value: interop.Pointer | interop.Reference<JSCValue> | ArrayBufferLike | ArrayBufferView | JSCValue | null): number;

declare function jsc_value_to_double(value: interop.Pointer | interop.Reference<JSCValue> | ArrayBufferLike | ArrayBufferView | JSCValue | null): number;

declare function jsc_value_to_int32(value: interop.Pointer | interop.Reference<JSCValue> | ArrayBufferLike | ArrayBufferView | JSCValue | null): number;

declare function jsc_value_to_json(value: interop.Pointer | interop.Reference<JSCValue> | ArrayBufferLike | ArrayBufferView | JSCValue | null, indent: number): interop.Pointer | interop.Reference<any> | null;

declare function jsc_value_to_string(value: interop.Pointer | interop.Reference<JSCValue> | ArrayBufferLike | ArrayBufferView | JSCValue | null): interop.Pointer | interop.Reference<any> | null;

declare function jsc_value_to_string_as_bytes(value: interop.Pointer | interop.Reference<JSCValue> | ArrayBufferLike | ArrayBufferView | JSCValue | null): interop.Pointer | interop.Reference<GBytes> | null;

declare function jsc_value_typed_array_get_buffer(value: interop.Pointer | interop.Reference<JSCValue> | ArrayBufferLike | ArrayBufferView | JSCValue | null): interop.Pointer | interop.Reference<JSCValue> | null;

declare function jsc_value_typed_array_get_data(value: interop.Pointer | interop.Reference<JSCValue> | ArrayBufferLike | ArrayBufferView | JSCValue | null, length: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

declare function jsc_value_typed_array_get_length(value: interop.Pointer | interop.Reference<JSCValue> | ArrayBufferLike | ArrayBufferView | JSCValue | null): number;

declare function jsc_value_typed_array_get_offset(value: interop.Pointer | interop.Reference<JSCValue> | ArrayBufferLike | ArrayBufferView | JSCValue | null): number;

declare function jsc_value_typed_array_get_size(value: interop.Pointer | interop.Reference<JSCValue> | ArrayBufferLike | ArrayBufferView | JSCValue | null): number;

declare function jsc_value_typed_array_get_type(value: interop.Pointer | interop.Reference<JSCValue> | ArrayBufferLike | ArrayBufferView | JSCValue | null): JSCTypedArrayType;

declare function jsc_virtual_machine_get_type(): number;

declare function jsc_virtual_machine_new(): interop.Pointer | interop.Reference<JSCVirtualMachine> | null;

declare function jsc_weak_value_get_type(): number;

declare function jsc_weak_value_get_value(weak_value: interop.Pointer | interop.Reference<JSCWeakValue> | ArrayBufferLike | ArrayBufferView | JSCWeakValue | null): interop.Pointer | interop.Reference<JSCValue> | null;

declare function jsc_weak_value_new(value: interop.Pointer | interop.Reference<JSCValue> | ArrayBufferLike | ArrayBufferView | JSCValue | null): interop.Pointer | interop.Reference<JSCWeakValue> | null;

declare function webkit_application_info_get_name(info: interop.Pointer | interop.Reference<WebKitApplicationInfo> | ArrayBufferLike | ArrayBufferView | WebKitApplicationInfo | null): string | null;

declare function webkit_application_info_get_type(): number;

declare function webkit_application_info_get_version(info: interop.Pointer | interop.Reference<WebKitApplicationInfo> | ArrayBufferLike | ArrayBufferView | WebKitApplicationInfo | null, major: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, minor: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, micro: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_application_info_new(): interop.Pointer | interop.Reference<WebKitApplicationInfo> | null;

declare function webkit_application_info_ref(info: interop.Pointer | interop.Reference<WebKitApplicationInfo> | ArrayBufferLike | ArrayBufferView | WebKitApplicationInfo | null): interop.Pointer | interop.Reference<WebKitApplicationInfo> | null;

declare function webkit_application_info_set_name(info: interop.Pointer | interop.Reference<WebKitApplicationInfo> | ArrayBufferLike | ArrayBufferView | WebKitApplicationInfo | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_application_info_set_version(info: interop.Pointer | interop.Reference<WebKitApplicationInfo> | ArrayBufferLike | ArrayBufferView | WebKitApplicationInfo | null, major: number, minor: number, micro: number): void;

declare function webkit_application_info_unref(info: interop.Pointer | interop.Reference<WebKitApplicationInfo> | ArrayBufferLike | ArrayBufferView | WebKitApplicationInfo | null): void;

declare function webkit_authentication_request_authenticate(request: interop.Pointer | interop.Reference<WebKitAuthenticationRequest> | ArrayBufferLike | ArrayBufferView | WebKitAuthenticationRequest | null, credential: interop.Pointer | interop.Reference<WebKitCredential> | ArrayBufferLike | ArrayBufferView | WebKitCredential | null): void;

declare function webkit_authentication_request_can_save_credentials(request: interop.Pointer | interop.Reference<WebKitAuthenticationRequest> | ArrayBufferLike | ArrayBufferView | WebKitAuthenticationRequest | null): number;

declare function webkit_authentication_request_cancel(request: interop.Pointer | interop.Reference<WebKitAuthenticationRequest> | ArrayBufferLike | ArrayBufferView | WebKitAuthenticationRequest | null): void;

declare function webkit_authentication_request_get_certificate_pin_flags(request: interop.Pointer | interop.Reference<WebKitAuthenticationRequest> | ArrayBufferLike | ArrayBufferView | WebKitAuthenticationRequest | null): GTlsPasswordFlags;

declare function webkit_authentication_request_get_host(request: interop.Pointer | interop.Reference<WebKitAuthenticationRequest> | ArrayBufferLike | ArrayBufferView | WebKitAuthenticationRequest | null): string | null;

declare function webkit_authentication_request_get_port(request: interop.Pointer | interop.Reference<WebKitAuthenticationRequest> | ArrayBufferLike | ArrayBufferView | WebKitAuthenticationRequest | null): number;

declare function webkit_authentication_request_get_proposed_credential(request: interop.Pointer | interop.Reference<WebKitAuthenticationRequest> | ArrayBufferLike | ArrayBufferView | WebKitAuthenticationRequest | null): interop.Pointer | interop.Reference<WebKitCredential> | null;

declare function webkit_authentication_request_get_realm(request: interop.Pointer | interop.Reference<WebKitAuthenticationRequest> | ArrayBufferLike | ArrayBufferView | WebKitAuthenticationRequest | null): string | null;

declare function webkit_authentication_request_get_scheme(request: interop.Pointer | interop.Reference<WebKitAuthenticationRequest> | ArrayBufferLike | ArrayBufferView | WebKitAuthenticationRequest | null): WebKitAuthenticationScheme;

declare function webkit_authentication_request_get_security_origin(request: interop.Pointer | interop.Reference<WebKitAuthenticationRequest> | ArrayBufferLike | ArrayBufferView | WebKitAuthenticationRequest | null): interop.Pointer | interop.Reference<WebKitSecurityOrigin> | null;

declare function webkit_authentication_request_get_type(): number;

declare function webkit_authentication_request_is_for_proxy(request: interop.Pointer | interop.Reference<WebKitAuthenticationRequest> | ArrayBufferLike | ArrayBufferView | WebKitAuthenticationRequest | null): number;

declare function webkit_authentication_request_is_retry(request: interop.Pointer | interop.Reference<WebKitAuthenticationRequest> | ArrayBufferLike | ArrayBufferView | WebKitAuthenticationRequest | null): number;

declare function webkit_authentication_request_set_can_save_credentials(request: interop.Pointer | interop.Reference<WebKitAuthenticationRequest> | ArrayBufferLike | ArrayBufferView | WebKitAuthenticationRequest | null, enabled: number): void;

declare function webkit_authentication_request_set_proposed_credential(request: interop.Pointer | interop.Reference<WebKitAuthenticationRequest> | ArrayBufferLike | ArrayBufferView | WebKitAuthenticationRequest | null, credential: interop.Pointer | interop.Reference<WebKitCredential> | ArrayBufferLike | ArrayBufferView | WebKitCredential | null): void;

declare function webkit_authentication_scheme_get_type(): number;

declare function webkit_automation_browsing_context_presentation_get_type(): number;

declare function webkit_automation_session_get_application_info(session: interop.Pointer | interop.Reference<WebKitAutomationSession> | ArrayBufferLike | ArrayBufferView | WebKitAutomationSession | null): interop.Pointer | interop.Reference<WebKitApplicationInfo> | null;

declare function webkit_automation_session_get_id(session: interop.Pointer | interop.Reference<WebKitAutomationSession> | ArrayBufferLike | ArrayBufferView | WebKitAutomationSession | null): string | null;

declare function webkit_automation_session_get_type(): number;

declare function webkit_automation_session_set_application_info(session: interop.Pointer | interop.Reference<WebKitAutomationSession> | ArrayBufferLike | ArrayBufferView | WebKitAutomationSession | null, info: interop.Pointer | interop.Reference<WebKitApplicationInfo> | ArrayBufferLike | ArrayBufferView | WebKitApplicationInfo | null): void;

declare function webkit_autoplay_policy_get_type(): number;

declare function webkit_back_forward_list_get_back_item(back_forward_list: interop.Pointer | interop.Reference<WebKitBackForwardList> | ArrayBufferLike | ArrayBufferView | WebKitBackForwardList | null): interop.Pointer | interop.Reference<WebKitBackForwardListItem> | null;

declare function webkit_back_forward_list_get_back_list(back_forward_list: interop.Pointer | interop.Reference<WebKitBackForwardList> | ArrayBufferLike | ArrayBufferView | WebKitBackForwardList | null): interop.Pointer | interop.Reference<GList> | null;

declare function webkit_back_forward_list_get_back_list_with_limit(back_forward_list: interop.Pointer | interop.Reference<WebKitBackForwardList> | ArrayBufferLike | ArrayBufferView | WebKitBackForwardList | null, limit: number): interop.Pointer | interop.Reference<GList> | null;

declare function webkit_back_forward_list_get_current_item(back_forward_list: interop.Pointer | interop.Reference<WebKitBackForwardList> | ArrayBufferLike | ArrayBufferView | WebKitBackForwardList | null): interop.Pointer | interop.Reference<WebKitBackForwardListItem> | null;

declare function webkit_back_forward_list_get_forward_item(back_forward_list: interop.Pointer | interop.Reference<WebKitBackForwardList> | ArrayBufferLike | ArrayBufferView | WebKitBackForwardList | null): interop.Pointer | interop.Reference<WebKitBackForwardListItem> | null;

declare function webkit_back_forward_list_get_forward_list(back_forward_list: interop.Pointer | interop.Reference<WebKitBackForwardList> | ArrayBufferLike | ArrayBufferView | WebKitBackForwardList | null): interop.Pointer | interop.Reference<GList> | null;

declare function webkit_back_forward_list_get_forward_list_with_limit(back_forward_list: interop.Pointer | interop.Reference<WebKitBackForwardList> | ArrayBufferLike | ArrayBufferView | WebKitBackForwardList | null, limit: number): interop.Pointer | interop.Reference<GList> | null;

declare function webkit_back_forward_list_get_length(back_forward_list: interop.Pointer | interop.Reference<WebKitBackForwardList> | ArrayBufferLike | ArrayBufferView | WebKitBackForwardList | null): number;

declare function webkit_back_forward_list_get_nth_item(back_forward_list: interop.Pointer | interop.Reference<WebKitBackForwardList> | ArrayBufferLike | ArrayBufferView | WebKitBackForwardList | null, index: number): interop.Pointer | interop.Reference<WebKitBackForwardListItem> | null;

declare function webkit_back_forward_list_get_type(): number;

declare function webkit_back_forward_list_item_get_original_uri(list_item: interop.Pointer | interop.Reference<WebKitBackForwardListItem> | ArrayBufferLike | ArrayBufferView | WebKitBackForwardListItem | null): string | null;

declare function webkit_back_forward_list_item_get_title(list_item: interop.Pointer | interop.Reference<WebKitBackForwardListItem> | ArrayBufferLike | ArrayBufferView | WebKitBackForwardListItem | null): string | null;

declare function webkit_back_forward_list_item_get_type(): number;

declare function webkit_back_forward_list_item_get_uri(list_item: interop.Pointer | interop.Reference<WebKitBackForwardListItem> | ArrayBufferLike | ArrayBufferView | WebKitBackForwardListItem | null): string | null;

declare function webkit_cache_model_get_type(): number;

declare function webkit_clipboard_permission_request_get_type(): number;

declare function webkit_color_chooser_request_cancel(request: interop.Pointer | interop.Reference<WebKitColorChooserRequest> | ArrayBufferLike | ArrayBufferView | WebKitColorChooserRequest | null): void;

declare function webkit_color_chooser_request_finish(request: interop.Pointer | interop.Reference<WebKitColorChooserRequest> | ArrayBufferLike | ArrayBufferView | WebKitColorChooserRequest | null): void;

declare function webkit_color_chooser_request_get_element_rectangle(request: interop.Pointer | interop.Reference<WebKitColorChooserRequest> | ArrayBufferLike | ArrayBufferView | WebKitColorChooserRequest | null, rect: interop.Pointer | interop.Reference<cairo_rectangle_int_t> | ArrayBufferLike | ArrayBufferView | cairo_rectangle_int_t | null): void;

declare function webkit_color_chooser_request_get_rgba(request: interop.Pointer | interop.Reference<WebKitColorChooserRequest> | ArrayBufferLike | ArrayBufferView | WebKitColorChooserRequest | null, rgba: interop.Pointer | interop.Reference<GdkRGBA> | ArrayBufferLike | ArrayBufferView | GdkRGBA | null): void;

declare function webkit_color_chooser_request_get_type(): number;

declare function webkit_color_chooser_request_set_rgba(request: interop.Pointer | interop.Reference<WebKitColorChooserRequest> | ArrayBufferLike | ArrayBufferView | WebKitColorChooserRequest | null, rgba: interop.Pointer | interop.Reference<GdkRGBA> | ArrayBufferLike | ArrayBufferView | GdkRGBA | null): void;

declare function webkit_context_menu_action_get_type(): number;

declare function webkit_context_menu_append(menu: interop.Pointer | interop.Reference<WebKitContextMenu> | ArrayBufferLike | ArrayBufferView | WebKitContextMenu | null, item: interop.Pointer | interop.Reference<WebKitContextMenuItem> | ArrayBufferLike | ArrayBufferView | WebKitContextMenuItem | null): void;

declare function webkit_context_menu_first(menu: interop.Pointer | interop.Reference<WebKitContextMenu> | ArrayBufferLike | ArrayBufferView | WebKitContextMenu | null): interop.Pointer | interop.Reference<WebKitContextMenuItem> | null;

declare function webkit_context_menu_get_event(menu: interop.Pointer | interop.Reference<WebKitContextMenu> | ArrayBufferLike | ArrayBufferView | WebKitContextMenu | null): interop.Pointer | interop.Reference<GdkEvent> | null;

declare function webkit_context_menu_get_item_at_position(menu: interop.Pointer | interop.Reference<WebKitContextMenu> | ArrayBufferLike | ArrayBufferView | WebKitContextMenu | null, position: number): interop.Pointer | interop.Reference<WebKitContextMenuItem> | null;

declare function webkit_context_menu_get_items(menu: interop.Pointer | interop.Reference<WebKitContextMenu> | ArrayBufferLike | ArrayBufferView | WebKitContextMenu | null): interop.Pointer | interop.Reference<GList> | null;

declare function webkit_context_menu_get_n_items(menu: interop.Pointer | interop.Reference<WebKitContextMenu> | ArrayBufferLike | ArrayBufferView | WebKitContextMenu | null): number;

declare function webkit_context_menu_get_position(menu: interop.Pointer | interop.Reference<WebKitContextMenu> | ArrayBufferLike | ArrayBufferView | WebKitContextMenu | null, x: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, y: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function webkit_context_menu_get_type(): number;

declare function webkit_context_menu_get_user_data(menu: interop.Pointer | interop.Reference<WebKitContextMenu> | ArrayBufferLike | ArrayBufferView | WebKitContextMenu | null): interop.Pointer | interop.Reference<GVariant> | null;

declare function webkit_context_menu_insert(menu: interop.Pointer | interop.Reference<WebKitContextMenu> | ArrayBufferLike | ArrayBufferView | WebKitContextMenu | null, item: interop.Pointer | interop.Reference<WebKitContextMenuItem> | ArrayBufferLike | ArrayBufferView | WebKitContextMenuItem | null, position: number): void;

declare function webkit_context_menu_item_get_gaction(item: interop.Pointer | interop.Reference<WebKitContextMenuItem> | ArrayBufferLike | ArrayBufferView | WebKitContextMenuItem | null): interop.Pointer | interop.Reference<GAction> | null;

declare function webkit_context_menu_item_get_gaction_target(item: interop.Pointer | interop.Reference<WebKitContextMenuItem> | ArrayBufferLike | ArrayBufferView | WebKitContextMenuItem | null): interop.Pointer | interop.Reference<GVariant> | null;

declare function webkit_context_menu_item_get_stock_action(item: interop.Pointer | interop.Reference<WebKitContextMenuItem> | ArrayBufferLike | ArrayBufferView | WebKitContextMenuItem | null): WebKitContextMenuAction;

declare function webkit_context_menu_item_get_submenu(item: interop.Pointer | interop.Reference<WebKitContextMenuItem> | ArrayBufferLike | ArrayBufferView | WebKitContextMenuItem | null): interop.Pointer | interop.Reference<WebKitContextMenu> | null;

declare function webkit_context_menu_item_get_title(item: interop.Pointer | interop.Reference<WebKitContextMenuItem> | ArrayBufferLike | ArrayBufferView | WebKitContextMenuItem | null): string | null;

declare function webkit_context_menu_item_get_type(): number;

declare function webkit_context_menu_item_is_separator(item: interop.Pointer | interop.Reference<WebKitContextMenuItem> | ArrayBufferLike | ArrayBufferView | WebKitContextMenuItem | null): number;

declare function webkit_context_menu_item_new_from_gaction(action: interop.Pointer | interop.Reference<GAction> | ArrayBufferLike | ArrayBufferView | GAction | null, label: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, target: interop.Pointer | interop.Reference<GVariant> | ArrayBufferLike | ArrayBufferView | GVariant | null): interop.Pointer | interop.Reference<WebKitContextMenuItem> | null;

declare function webkit_context_menu_item_new_from_stock_action(action: WebKitContextMenuAction): interop.Pointer | interop.Reference<WebKitContextMenuItem> | null;

declare function webkit_context_menu_item_new_from_stock_action_with_label(action: WebKitContextMenuAction, label: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<WebKitContextMenuItem> | null;

declare function webkit_context_menu_item_new_separator(): interop.Pointer | interop.Reference<WebKitContextMenuItem> | null;

declare function webkit_context_menu_item_new_with_submenu(label: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, submenu: interop.Pointer | interop.Reference<WebKitContextMenu> | ArrayBufferLike | ArrayBufferView | WebKitContextMenu | null): interop.Pointer | interop.Reference<WebKitContextMenuItem> | null;

declare function webkit_context_menu_item_set_submenu(item: interop.Pointer | interop.Reference<WebKitContextMenuItem> | ArrayBufferLike | ArrayBufferView | WebKitContextMenuItem | null, submenu: interop.Pointer | interop.Reference<WebKitContextMenu> | ArrayBufferLike | ArrayBufferView | WebKitContextMenu | null): void;

declare function webkit_context_menu_last(menu: interop.Pointer | interop.Reference<WebKitContextMenu> | ArrayBufferLike | ArrayBufferView | WebKitContextMenu | null): interop.Pointer | interop.Reference<WebKitContextMenuItem> | null;

declare function webkit_context_menu_move_item(menu: interop.Pointer | interop.Reference<WebKitContextMenu> | ArrayBufferLike | ArrayBufferView | WebKitContextMenu | null, item: interop.Pointer | interop.Reference<WebKitContextMenuItem> | ArrayBufferLike | ArrayBufferView | WebKitContextMenuItem | null, position: number): void;

declare function webkit_context_menu_new(): interop.Pointer | interop.Reference<WebKitContextMenu> | null;

declare function webkit_context_menu_new_with_items(items: interop.Pointer | interop.Reference<GList> | ArrayBufferLike | ArrayBufferView | GList | null): interop.Pointer | interop.Reference<WebKitContextMenu> | null;

declare function webkit_context_menu_prepend(menu: interop.Pointer | interop.Reference<WebKitContextMenu> | ArrayBufferLike | ArrayBufferView | WebKitContextMenu | null, item: interop.Pointer | interop.Reference<WebKitContextMenuItem> | ArrayBufferLike | ArrayBufferView | WebKitContextMenuItem | null): void;

declare function webkit_context_menu_remove(menu: interop.Pointer | interop.Reference<WebKitContextMenu> | ArrayBufferLike | ArrayBufferView | WebKitContextMenu | null, item: interop.Pointer | interop.Reference<WebKitContextMenuItem> | ArrayBufferLike | ArrayBufferView | WebKitContextMenuItem | null): void;

declare function webkit_context_menu_remove_all(menu: interop.Pointer | interop.Reference<WebKitContextMenu> | ArrayBufferLike | ArrayBufferView | WebKitContextMenu | null): void;

declare function webkit_context_menu_set_user_data(menu: interop.Pointer | interop.Reference<WebKitContextMenu> | ArrayBufferLike | ArrayBufferView | WebKitContextMenu | null, user_data: interop.Pointer | interop.Reference<GVariant> | ArrayBufferLike | ArrayBufferView | GVariant | null): void;

declare function webkit_cookie_accept_policy_get_type(): number;

declare function webkit_cookie_manager_add_cookie(cookie_manager: interop.Pointer | interop.Reference<WebKitCookieManager> | ArrayBufferLike | ArrayBufferView | WebKitCookieManager | null, cookie: interop.Pointer | interop.Reference<SoupCookie> | ArrayBufferLike | ArrayBufferView | SoupCookie | null, cancellable: interop.Pointer | interop.Reference<GCancellable> | ArrayBufferLike | ArrayBufferView | GCancellable | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<GObject> | null, p2: interop.Pointer | interop.Reference<GAsyncResult> | null, p3: interop.Pointer | interop.Reference<any> | null) => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_cookie_manager_add_cookie_finish(cookie_manager: interop.Pointer | interop.Reference<WebKitCookieManager> | ArrayBufferLike | ArrayBufferView | WebKitCookieManager | null, result: interop.Pointer | interop.Reference<GAsyncResult> | ArrayBufferLike | ArrayBufferView | GAsyncResult | null, error: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function webkit_cookie_manager_delete_cookie(cookie_manager: interop.Pointer | interop.Reference<WebKitCookieManager> | ArrayBufferLike | ArrayBufferView | WebKitCookieManager | null, cookie: interop.Pointer | interop.Reference<SoupCookie> | ArrayBufferLike | ArrayBufferView | SoupCookie | null, cancellable: interop.Pointer | interop.Reference<GCancellable> | ArrayBufferLike | ArrayBufferView | GCancellable | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<GObject> | null, p2: interop.Pointer | interop.Reference<GAsyncResult> | null, p3: interop.Pointer | interop.Reference<any> | null) => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_cookie_manager_delete_cookie_finish(cookie_manager: interop.Pointer | interop.Reference<WebKitCookieManager> | ArrayBufferLike | ArrayBufferView | WebKitCookieManager | null, result: interop.Pointer | interop.Reference<GAsyncResult> | ArrayBufferLike | ArrayBufferView | GAsyncResult | null, error: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function webkit_cookie_manager_get_accept_policy(cookie_manager: interop.Pointer | interop.Reference<WebKitCookieManager> | ArrayBufferLike | ArrayBufferView | WebKitCookieManager | null, cancellable: interop.Pointer | interop.Reference<GCancellable> | ArrayBufferLike | ArrayBufferView | GCancellable | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<GObject> | null, p2: interop.Pointer | interop.Reference<GAsyncResult> | null, p3: interop.Pointer | interop.Reference<any> | null) => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_cookie_manager_get_accept_policy_finish(cookie_manager: interop.Pointer | interop.Reference<WebKitCookieManager> | ArrayBufferLike | ArrayBufferView | WebKitCookieManager | null, result: interop.Pointer | interop.Reference<GAsyncResult> | ArrayBufferLike | ArrayBufferView | GAsyncResult | null, error: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | ArrayBufferLike | ArrayBufferView | null): WebKitCookieAcceptPolicy;

declare function webkit_cookie_manager_get_all_cookies(cookie_manager: interop.Pointer | interop.Reference<WebKitCookieManager> | ArrayBufferLike | ArrayBufferView | WebKitCookieManager | null, cancellable: interop.Pointer | interop.Reference<GCancellable> | ArrayBufferLike | ArrayBufferView | GCancellable | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<GObject> | null, p2: interop.Pointer | interop.Reference<GAsyncResult> | null, p3: interop.Pointer | interop.Reference<any> | null) => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_cookie_manager_get_all_cookies_finish(cookie_manager: interop.Pointer | interop.Reference<WebKitCookieManager> | ArrayBufferLike | ArrayBufferView | WebKitCookieManager | null, result: interop.Pointer | interop.Reference<GAsyncResult> | ArrayBufferLike | ArrayBufferView | GAsyncResult | null, error: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<GList> | null;

declare function webkit_cookie_manager_get_cookies(cookie_manager: interop.Pointer | interop.Reference<WebKitCookieManager> | ArrayBufferLike | ArrayBufferView | WebKitCookieManager | null, uri: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, cancellable: interop.Pointer | interop.Reference<GCancellable> | ArrayBufferLike | ArrayBufferView | GCancellable | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<GObject> | null, p2: interop.Pointer | interop.Reference<GAsyncResult> | null, p3: interop.Pointer | interop.Reference<any> | null) => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_cookie_manager_get_cookies_finish(cookie_manager: interop.Pointer | interop.Reference<WebKitCookieManager> | ArrayBufferLike | ArrayBufferView | WebKitCookieManager | null, result: interop.Pointer | interop.Reference<GAsyncResult> | ArrayBufferLike | ArrayBufferView | GAsyncResult | null, error: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<GList> | null;

declare function webkit_cookie_manager_get_type(): number;

declare function webkit_cookie_manager_replace_cookies(cookie_manager: interop.Pointer | interop.Reference<WebKitCookieManager> | ArrayBufferLike | ArrayBufferView | WebKitCookieManager | null, cookies: interop.Pointer | interop.Reference<GList> | ArrayBufferLike | ArrayBufferView | GList | null, cancellable: interop.Pointer | interop.Reference<GCancellable> | ArrayBufferLike | ArrayBufferView | GCancellable | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<GObject> | null, p2: interop.Pointer | interop.Reference<GAsyncResult> | null, p3: interop.Pointer | interop.Reference<any> | null) => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_cookie_manager_replace_cookies_finish(cookie_manager: interop.Pointer | interop.Reference<WebKitCookieManager> | ArrayBufferLike | ArrayBufferView | WebKitCookieManager | null, result: interop.Pointer | interop.Reference<GAsyncResult> | ArrayBufferLike | ArrayBufferView | GAsyncResult | null, error: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function webkit_cookie_manager_set_accept_policy(cookie_manager: interop.Pointer | interop.Reference<WebKitCookieManager> | ArrayBufferLike | ArrayBufferView | WebKitCookieManager | null, policy: WebKitCookieAcceptPolicy): void;

declare function webkit_cookie_manager_set_persistent_storage(cookie_manager: interop.Pointer | interop.Reference<WebKitCookieManager> | ArrayBufferLike | ArrayBufferView | WebKitCookieManager | null, filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, storage: WebKitCookiePersistentStorage): void;

declare function webkit_cookie_persistent_storage_get_type(): number;

declare function webkit_credential_copy(credential: interop.Pointer | interop.Reference<WebKitCredential> | ArrayBufferLike | ArrayBufferView | WebKitCredential | null): interop.Pointer | interop.Reference<WebKitCredential> | null;

declare function webkit_credential_free(credential: interop.Pointer | interop.Reference<WebKitCredential> | ArrayBufferLike | ArrayBufferView | WebKitCredential | null): void;

declare function webkit_credential_get_certificate(credential: interop.Pointer | interop.Reference<WebKitCredential> | ArrayBufferLike | ArrayBufferView | WebKitCredential | null): interop.Pointer | interop.Reference<GTlsCertificate> | null;

declare function webkit_credential_get_password(credential: interop.Pointer | interop.Reference<WebKitCredential> | ArrayBufferLike | ArrayBufferView | WebKitCredential | null): string | null;

declare function webkit_credential_get_persistence(credential: interop.Pointer | interop.Reference<WebKitCredential> | ArrayBufferLike | ArrayBufferView | WebKitCredential | null): WebKitCredentialPersistence;

declare function webkit_credential_get_type(): number;

declare function webkit_credential_get_username(credential: interop.Pointer | interop.Reference<WebKitCredential> | ArrayBufferLike | ArrayBufferView | WebKitCredential | null): string | null;

declare function webkit_credential_has_password(credential: interop.Pointer | interop.Reference<WebKitCredential> | ArrayBufferLike | ArrayBufferView | WebKitCredential | null): number;

declare function webkit_credential_new(username: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, password: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, persistence: WebKitCredentialPersistence): interop.Pointer | interop.Reference<WebKitCredential> | null;

declare function webkit_credential_new_for_certificate(certificate: interop.Pointer | interop.Reference<GTlsCertificate> | ArrayBufferLike | ArrayBufferView | GTlsCertificate | null, persistence: WebKitCredentialPersistence): interop.Pointer | interop.Reference<WebKitCredential> | null;

declare function webkit_credential_new_for_certificate_pin(pin: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, persistence: WebKitCredentialPersistence): interop.Pointer | interop.Reference<WebKitCredential> | null;

declare function webkit_credential_persistence_get_type(): number;

declare function webkit_device_info_permission_request_get_type(): number;

declare function webkit_download_cancel(download: interop.Pointer | interop.Reference<WebKitDownload> | ArrayBufferLike | ArrayBufferView | WebKitDownload | null): void;

declare function webkit_download_error_get_type(): number;

declare function webkit_download_error_quark(): number;

declare function webkit_download_get_allow_overwrite(download: interop.Pointer | interop.Reference<WebKitDownload> | ArrayBufferLike | ArrayBufferView | WebKitDownload | null): number;

declare function webkit_download_get_destination(download: interop.Pointer | interop.Reference<WebKitDownload> | ArrayBufferLike | ArrayBufferView | WebKitDownload | null): string | null;

declare function webkit_download_get_elapsed_time(download: interop.Pointer | interop.Reference<WebKitDownload> | ArrayBufferLike | ArrayBufferView | WebKitDownload | null): number;

declare function webkit_download_get_estimated_progress(download: interop.Pointer | interop.Reference<WebKitDownload> | ArrayBufferLike | ArrayBufferView | WebKitDownload | null): number;

declare function webkit_download_get_received_data_length(download: interop.Pointer | interop.Reference<WebKitDownload> | ArrayBufferLike | ArrayBufferView | WebKitDownload | null): number;

declare function webkit_download_get_request(download: interop.Pointer | interop.Reference<WebKitDownload> | ArrayBufferLike | ArrayBufferView | WebKitDownload | null): interop.Pointer | interop.Reference<WebKitURIRequest> | null;

declare function webkit_download_get_response(download: interop.Pointer | interop.Reference<WebKitDownload> | ArrayBufferLike | ArrayBufferView | WebKitDownload | null): interop.Pointer | interop.Reference<WebKitURIResponse> | null;

declare function webkit_download_get_type(): number;

declare function webkit_download_get_web_view(download: interop.Pointer | interop.Reference<WebKitDownload> | ArrayBufferLike | ArrayBufferView | WebKitDownload | null): interop.Pointer | interop.Reference<WebKitWebView> | null;

declare function webkit_download_set_allow_overwrite(download: interop.Pointer | interop.Reference<WebKitDownload> | ArrayBufferLike | ArrayBufferView | WebKitDownload | null, allowed: number): void;

declare function webkit_download_set_destination(download: interop.Pointer | interop.Reference<WebKitDownload> | ArrayBufferLike | ArrayBufferView | WebKitDownload | null, destination: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_editor_state_get_type(): number;

declare function webkit_editor_state_get_typing_attributes(editor_state: interop.Pointer | interop.Reference<WebKitEditorState> | ArrayBufferLike | ArrayBufferView | WebKitEditorState | null): number;

declare function webkit_editor_state_is_copy_available(editor_state: interop.Pointer | interop.Reference<WebKitEditorState> | ArrayBufferLike | ArrayBufferView | WebKitEditorState | null): number;

declare function webkit_editor_state_is_cut_available(editor_state: interop.Pointer | interop.Reference<WebKitEditorState> | ArrayBufferLike | ArrayBufferView | WebKitEditorState | null): number;

declare function webkit_editor_state_is_paste_available(editor_state: interop.Pointer | interop.Reference<WebKitEditorState> | ArrayBufferLike | ArrayBufferView | WebKitEditorState | null): number;

declare function webkit_editor_state_is_redo_available(editor_state: interop.Pointer | interop.Reference<WebKitEditorState> | ArrayBufferLike | ArrayBufferView | WebKitEditorState | null): number;

declare function webkit_editor_state_is_undo_available(editor_state: interop.Pointer | interop.Reference<WebKitEditorState> | ArrayBufferLike | ArrayBufferView | WebKitEditorState | null): number;

declare function webkit_editor_typing_attributes_get_type(): number;

declare function webkit_favicon_database_clear(database: interop.Pointer | interop.Reference<WebKitFaviconDatabase> | ArrayBufferLike | ArrayBufferView | WebKitFaviconDatabase | null): void;

declare function webkit_favicon_database_error_get_type(): number;

declare function webkit_favicon_database_error_quark(): number;

declare function webkit_favicon_database_get_favicon(database: interop.Pointer | interop.Reference<WebKitFaviconDatabase> | ArrayBufferLike | ArrayBufferView | WebKitFaviconDatabase | null, page_uri: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, cancellable: interop.Pointer | interop.Reference<GCancellable> | ArrayBufferLike | ArrayBufferView | GCancellable | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<GObject> | null, p2: interop.Pointer | interop.Reference<GAsyncResult> | null, p3: interop.Pointer | interop.Reference<any> | null) => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_favicon_database_get_favicon_finish(database: interop.Pointer | interop.Reference<WebKitFaviconDatabase> | ArrayBufferLike | ArrayBufferView | WebKitFaviconDatabase | null, result: interop.Pointer | interop.Reference<GAsyncResult> | ArrayBufferLike | ArrayBufferView | GAsyncResult | null, error: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<GdkTexture> | null;

declare function webkit_favicon_database_get_favicon_uri(database: interop.Pointer | interop.Reference<WebKitFaviconDatabase> | ArrayBufferLike | ArrayBufferView | WebKitFaviconDatabase | null, page_uri: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

declare function webkit_favicon_database_get_type(): number;

declare function webkit_feature_get_category(feature: interop.Pointer | interop.Reference<WebKitFeature> | ArrayBufferLike | ArrayBufferView | WebKitFeature | null): string | null;

declare function webkit_feature_get_default_value(feature: interop.Pointer | interop.Reference<WebKitFeature> | ArrayBufferLike | ArrayBufferView | WebKitFeature | null): number;

declare function webkit_feature_get_details(feature: interop.Pointer | interop.Reference<WebKitFeature> | ArrayBufferLike | ArrayBufferView | WebKitFeature | null): string | null;

declare function webkit_feature_get_identifier(feature: interop.Pointer | interop.Reference<WebKitFeature> | ArrayBufferLike | ArrayBufferView | WebKitFeature | null): string | null;

declare function webkit_feature_get_name(feature: interop.Pointer | interop.Reference<WebKitFeature> | ArrayBufferLike | ArrayBufferView | WebKitFeature | null): string | null;

declare function webkit_feature_get_status(feature: interop.Pointer | interop.Reference<WebKitFeature> | ArrayBufferLike | ArrayBufferView | WebKitFeature | null): WebKitFeatureStatus;

declare function webkit_feature_get_type(): number;

declare function webkit_feature_list_get(feature_list: interop.Pointer | interop.Reference<WebKitFeatureList> | ArrayBufferLike | ArrayBufferView | WebKitFeatureList | null, index: number): interop.Pointer | interop.Reference<WebKitFeature> | null;

declare function webkit_feature_list_get_length(feature_list: interop.Pointer | interop.Reference<WebKitFeatureList> | ArrayBufferLike | ArrayBufferView | WebKitFeatureList | null): number;

declare function webkit_feature_list_get_type(): number;

declare function webkit_feature_list_ref(feature_list: interop.Pointer | interop.Reference<WebKitFeatureList> | ArrayBufferLike | ArrayBufferView | WebKitFeatureList | null): interop.Pointer | interop.Reference<WebKitFeatureList> | null;

declare function webkit_feature_list_unref(feature_list: interop.Pointer | interop.Reference<WebKitFeatureList> | ArrayBufferLike | ArrayBufferView | WebKitFeatureList | null): void;

declare function webkit_feature_ref(feature: interop.Pointer | interop.Reference<WebKitFeature> | ArrayBufferLike | ArrayBufferView | WebKitFeature | null): interop.Pointer | interop.Reference<WebKitFeature> | null;

declare function webkit_feature_status_get_type(): number;

declare function webkit_feature_unref(feature: interop.Pointer | interop.Reference<WebKitFeature> | ArrayBufferLike | ArrayBufferView | WebKitFeature | null): void;

declare function webkit_file_chooser_request_cancel(request: interop.Pointer | interop.Reference<WebKitFileChooserRequest> | ArrayBufferLike | ArrayBufferView | WebKitFileChooserRequest | null): void;

declare function webkit_file_chooser_request_get_mime_types(request: interop.Pointer | interop.Reference<WebKitFileChooserRequest> | ArrayBufferLike | ArrayBufferView | WebKitFileChooserRequest | null): interop.Pointer | interop.Reference<string | null> | null;

declare function webkit_file_chooser_request_get_mime_types_filter(request: interop.Pointer | interop.Reference<WebKitFileChooserRequest> | ArrayBufferLike | ArrayBufferView | WebKitFileChooserRequest | null): interop.Pointer | interop.Reference<GtkFileFilter> | null;

declare function webkit_file_chooser_request_get_select_multiple(request: interop.Pointer | interop.Reference<WebKitFileChooserRequest> | ArrayBufferLike | ArrayBufferView | WebKitFileChooserRequest | null): number;

declare function webkit_file_chooser_request_get_selected_files(request: interop.Pointer | interop.Reference<WebKitFileChooserRequest> | ArrayBufferLike | ArrayBufferView | WebKitFileChooserRequest | null): interop.Pointer | interop.Reference<string | null> | null;

declare function webkit_file_chooser_request_get_type(): number;

declare function webkit_file_chooser_request_select_files(request: interop.Pointer | interop.Reference<WebKitFileChooserRequest> | ArrayBufferLike | ArrayBufferView | WebKitFileChooserRequest | null, files: interop.Pointer | interop.Reference<string | null> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_find_controller_count_matches(find_controller: interop.Pointer | interop.Reference<WebKitFindController> | ArrayBufferLike | ArrayBufferView | WebKitFindController | null, search_text: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, find_options: number, max_match_count: number): void;

declare function webkit_find_controller_get_max_match_count(find_controller: interop.Pointer | interop.Reference<WebKitFindController> | ArrayBufferLike | ArrayBufferView | WebKitFindController | null): number;

declare function webkit_find_controller_get_options(find_controller: interop.Pointer | interop.Reference<WebKitFindController> | ArrayBufferLike | ArrayBufferView | WebKitFindController | null): number;

declare function webkit_find_controller_get_search_text(find_controller: interop.Pointer | interop.Reference<WebKitFindController> | ArrayBufferLike | ArrayBufferView | WebKitFindController | null): string | null;

declare function webkit_find_controller_get_type(): number;

declare function webkit_find_controller_get_web_view(find_controller: interop.Pointer | interop.Reference<WebKitFindController> | ArrayBufferLike | ArrayBufferView | WebKitFindController | null): interop.Pointer | interop.Reference<WebKitWebView> | null;

declare function webkit_find_controller_search(find_controller: interop.Pointer | interop.Reference<WebKitFindController> | ArrayBufferLike | ArrayBufferView | WebKitFindController | null, search_text: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, find_options: number, max_match_count: number): void;

declare function webkit_find_controller_search_finish(find_controller: interop.Pointer | interop.Reference<WebKitFindController> | ArrayBufferLike | ArrayBufferView | WebKitFindController | null): void;

declare function webkit_find_controller_search_next(find_controller: interop.Pointer | interop.Reference<WebKitFindController> | ArrayBufferLike | ArrayBufferView | WebKitFindController | null): void;

declare function webkit_find_controller_search_previous(find_controller: interop.Pointer | interop.Reference<WebKitFindController> | ArrayBufferLike | ArrayBufferView | WebKitFindController | null): void;

declare function webkit_find_options_get_type(): number;

declare function webkit_form_submission_request_get_type(): number;

declare function webkit_form_submission_request_list_text_fields(request: interop.Pointer | interop.Reference<WebKitFormSubmissionRequest> | ArrayBufferLike | ArrayBufferView | WebKitFormSubmissionRequest | null, field_names: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GPtrArray> | null> | ArrayBufferLike | ArrayBufferView | null, field_values: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GPtrArray> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function webkit_form_submission_request_submit(request: interop.Pointer | interop.Reference<WebKitFormSubmissionRequest> | ArrayBufferLike | ArrayBufferView | WebKitFormSubmissionRequest | null): void;

declare function webkit_geolocation_manager_failed(manager: interop.Pointer | interop.Reference<WebKitGeolocationManager> | ArrayBufferLike | ArrayBufferView | WebKitGeolocationManager | null, error_message: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_geolocation_manager_get_enable_high_accuracy(manager: interop.Pointer | interop.Reference<WebKitGeolocationManager> | ArrayBufferLike | ArrayBufferView | WebKitGeolocationManager | null): number;

declare function webkit_geolocation_manager_get_type(): number;

declare function webkit_geolocation_manager_update_position(manager: interop.Pointer | interop.Reference<WebKitGeolocationManager> | ArrayBufferLike | ArrayBufferView | WebKitGeolocationManager | null, position: interop.Pointer | interop.Reference<WebKitGeolocationPosition> | ArrayBufferLike | ArrayBufferView | WebKitGeolocationPosition | null): void;

declare function webkit_geolocation_permission_request_get_type(): number;

declare function webkit_geolocation_position_copy(position: interop.Pointer | interop.Reference<WebKitGeolocationPosition> | ArrayBufferLike | ArrayBufferView | WebKitGeolocationPosition | null): interop.Pointer | interop.Reference<WebKitGeolocationPosition> | null;

declare function webkit_geolocation_position_free(position: interop.Pointer | interop.Reference<WebKitGeolocationPosition> | ArrayBufferLike | ArrayBufferView | WebKitGeolocationPosition | null): void;

declare function webkit_geolocation_position_get_type(): number;

declare function webkit_geolocation_position_new(latitude: number, longitude: number, accuracy: number): interop.Pointer | interop.Reference<WebKitGeolocationPosition> | null;

declare function webkit_geolocation_position_set_altitude(position: interop.Pointer | interop.Reference<WebKitGeolocationPosition> | ArrayBufferLike | ArrayBufferView | WebKitGeolocationPosition | null, altitude: number): void;

declare function webkit_geolocation_position_set_altitude_accuracy(position: interop.Pointer | interop.Reference<WebKitGeolocationPosition> | ArrayBufferLike | ArrayBufferView | WebKitGeolocationPosition | null, altitude_accuracy: number): void;

declare function webkit_geolocation_position_set_heading(position: interop.Pointer | interop.Reference<WebKitGeolocationPosition> | ArrayBufferLike | ArrayBufferView | WebKitGeolocationPosition | null, heading: number): void;

declare function webkit_geolocation_position_set_speed(position: interop.Pointer | interop.Reference<WebKitGeolocationPosition> | ArrayBufferLike | ArrayBufferView | WebKitGeolocationPosition | null, speed: number): void;

declare function webkit_geolocation_position_set_timestamp(position: interop.Pointer | interop.Reference<WebKitGeolocationPosition> | ArrayBufferLike | ArrayBufferView | WebKitGeolocationPosition | null, timestamp: number): void;

declare function webkit_get_major_version(): number;

declare function webkit_get_micro_version(): number;

declare function webkit_get_minor_version(): number;

declare function webkit_hardware_acceleration_policy_get_type(): number;

declare function webkit_hit_test_result_context_get_type(): number;

declare function webkit_hit_test_result_context_is_editable(hit_test_result: interop.Pointer | interop.Reference<WebKitHitTestResult> | ArrayBufferLike | ArrayBufferView | WebKitHitTestResult | null): number;

declare function webkit_hit_test_result_context_is_image(hit_test_result: interop.Pointer | interop.Reference<WebKitHitTestResult> | ArrayBufferLike | ArrayBufferView | WebKitHitTestResult | null): number;

declare function webkit_hit_test_result_context_is_link(hit_test_result: interop.Pointer | interop.Reference<WebKitHitTestResult> | ArrayBufferLike | ArrayBufferView | WebKitHitTestResult | null): number;

declare function webkit_hit_test_result_context_is_media(hit_test_result: interop.Pointer | interop.Reference<WebKitHitTestResult> | ArrayBufferLike | ArrayBufferView | WebKitHitTestResult | null): number;

declare function webkit_hit_test_result_context_is_scrollbar(hit_test_result: interop.Pointer | interop.Reference<WebKitHitTestResult> | ArrayBufferLike | ArrayBufferView | WebKitHitTestResult | null): number;

declare function webkit_hit_test_result_context_is_selection(hit_test_result: interop.Pointer | interop.Reference<WebKitHitTestResult> | ArrayBufferLike | ArrayBufferView | WebKitHitTestResult | null): number;

declare function webkit_hit_test_result_get_context(hit_test_result: interop.Pointer | interop.Reference<WebKitHitTestResult> | ArrayBufferLike | ArrayBufferView | WebKitHitTestResult | null): number;

declare function webkit_hit_test_result_get_image_uri(hit_test_result: interop.Pointer | interop.Reference<WebKitHitTestResult> | ArrayBufferLike | ArrayBufferView | WebKitHitTestResult | null): string | null;

declare function webkit_hit_test_result_get_link_label(hit_test_result: interop.Pointer | interop.Reference<WebKitHitTestResult> | ArrayBufferLike | ArrayBufferView | WebKitHitTestResult | null): string | null;

declare function webkit_hit_test_result_get_link_title(hit_test_result: interop.Pointer | interop.Reference<WebKitHitTestResult> | ArrayBufferLike | ArrayBufferView | WebKitHitTestResult | null): string | null;

declare function webkit_hit_test_result_get_link_uri(hit_test_result: interop.Pointer | interop.Reference<WebKitHitTestResult> | ArrayBufferLike | ArrayBufferView | WebKitHitTestResult | null): string | null;

declare function webkit_hit_test_result_get_media_uri(hit_test_result: interop.Pointer | interop.Reference<WebKitHitTestResult> | ArrayBufferLike | ArrayBufferView | WebKitHitTestResult | null): string | null;

declare function webkit_hit_test_result_get_type(): number;

declare function webkit_input_hints_get_type(): number;

declare function webkit_input_method_context_filter_key_event(context: interop.Pointer | interop.Reference<WebKitInputMethodContext> | ArrayBufferLike | ArrayBufferView | WebKitInputMethodContext | null, key_event: interop.Pointer | interop.Reference<GdkEvent> | ArrayBufferLike | ArrayBufferView | GdkEvent | null): number;

declare function webkit_input_method_context_get_input_hints(context: interop.Pointer | interop.Reference<WebKitInputMethodContext> | ArrayBufferLike | ArrayBufferView | WebKitInputMethodContext | null): WebKitInputHints;

declare function webkit_input_method_context_get_input_purpose(context: interop.Pointer | interop.Reference<WebKitInputMethodContext> | ArrayBufferLike | ArrayBufferView | WebKitInputMethodContext | null): WebKitInputPurpose;

declare function webkit_input_method_context_get_preedit(context: interop.Pointer | interop.Reference<WebKitInputMethodContext> | ArrayBufferLike | ArrayBufferView | WebKitInputMethodContext | null, text: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, underlines: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GList> | null> | ArrayBufferLike | ArrayBufferView | null, cursor_offset: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_input_method_context_get_type(): number;

declare function webkit_input_method_context_notify_cursor_area(context: interop.Pointer | interop.Reference<WebKitInputMethodContext> | ArrayBufferLike | ArrayBufferView | WebKitInputMethodContext | null, x: number, y: number, width: number, height: number): void;

declare function webkit_input_method_context_notify_focus_in(context: interop.Pointer | interop.Reference<WebKitInputMethodContext> | ArrayBufferLike | ArrayBufferView | WebKitInputMethodContext | null): void;

declare function webkit_input_method_context_notify_focus_out(context: interop.Pointer | interop.Reference<WebKitInputMethodContext> | ArrayBufferLike | ArrayBufferView | WebKitInputMethodContext | null): void;

declare function webkit_input_method_context_notify_surrounding(context: interop.Pointer | interop.Reference<WebKitInputMethodContext> | ArrayBufferLike | ArrayBufferView | WebKitInputMethodContext | null, text: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, length: number, cursor_index: number, selection_index: number): void;

declare function webkit_input_method_context_reset(context: interop.Pointer | interop.Reference<WebKitInputMethodContext> | ArrayBufferLike | ArrayBufferView | WebKitInputMethodContext | null): void;

declare function webkit_input_method_context_set_enable_preedit(context: interop.Pointer | interop.Reference<WebKitInputMethodContext> | ArrayBufferLike | ArrayBufferView | WebKitInputMethodContext | null, enabled: number): void;

declare function webkit_input_method_context_set_input_hints(context: interop.Pointer | interop.Reference<WebKitInputMethodContext> | ArrayBufferLike | ArrayBufferView | WebKitInputMethodContext | null, hints: WebKitInputHints): void;

declare function webkit_input_method_context_set_input_purpose(context: interop.Pointer | interop.Reference<WebKitInputMethodContext> | ArrayBufferLike | ArrayBufferView | WebKitInputMethodContext | null, purpose: WebKitInputPurpose): void;

declare function webkit_input_method_underline_copy(underline: interop.Pointer | interop.Reference<WebKitInputMethodUnderline> | ArrayBufferLike | ArrayBufferView | WebKitInputMethodUnderline | null): interop.Pointer | interop.Reference<WebKitInputMethodUnderline> | null;

declare function webkit_input_method_underline_free(underline: interop.Pointer | interop.Reference<WebKitInputMethodUnderline> | ArrayBufferLike | ArrayBufferView | WebKitInputMethodUnderline | null): void;

declare function webkit_input_method_underline_get_type(): number;

declare function webkit_input_method_underline_new(start_offset: number, end_offset: number): interop.Pointer | interop.Reference<WebKitInputMethodUnderline> | null;

declare function webkit_input_method_underline_set_color(underline: interop.Pointer | interop.Reference<WebKitInputMethodUnderline> | ArrayBufferLike | ArrayBufferView | WebKitInputMethodUnderline | null, rgba: interop.Pointer | interop.Reference<GdkRGBA> | ArrayBufferLike | ArrayBufferView | GdkRGBA | null): void;

declare function webkit_input_purpose_get_type(): number;

declare function webkit_insecure_content_event_get_type(): number;

declare function webkit_itp_first_party_get_domain(itp_first_party: interop.Pointer | interop.Reference<WebKitITPFirstParty> | ArrayBufferLike | ArrayBufferView | WebKitITPFirstParty | null): string | null;

declare function webkit_itp_first_party_get_last_update_time(itp_first_party: interop.Pointer | interop.Reference<WebKitITPFirstParty> | ArrayBufferLike | ArrayBufferView | WebKitITPFirstParty | null): interop.Pointer | interop.Reference<GDateTime> | null;

declare function webkit_itp_first_party_get_type(): number;

declare function webkit_itp_first_party_get_website_data_access_allowed(itp_first_party: interop.Pointer | interop.Reference<WebKitITPFirstParty> | ArrayBufferLike | ArrayBufferView | WebKitITPFirstParty | null): number;

declare function webkit_itp_first_party_ref(itp_first_party: interop.Pointer | interop.Reference<WebKitITPFirstParty> | ArrayBufferLike | ArrayBufferView | WebKitITPFirstParty | null): interop.Pointer | interop.Reference<WebKitITPFirstParty> | null;

declare function webkit_itp_first_party_unref(itp_first_party: interop.Pointer | interop.Reference<WebKitITPFirstParty> | ArrayBufferLike | ArrayBufferView | WebKitITPFirstParty | null): void;

declare function webkit_itp_third_party_get_domain(itp_third_party: interop.Pointer | interop.Reference<WebKitITPThirdParty> | ArrayBufferLike | ArrayBufferView | WebKitITPThirdParty | null): string | null;

declare function webkit_itp_third_party_get_first_parties(itp_third_party: interop.Pointer | interop.Reference<WebKitITPThirdParty> | ArrayBufferLike | ArrayBufferView | WebKitITPThirdParty | null): interop.Pointer | interop.Reference<GList> | null;

declare function webkit_itp_third_party_get_type(): number;

declare function webkit_itp_third_party_ref(itp_third_party: interop.Pointer | interop.Reference<WebKitITPThirdParty> | ArrayBufferLike | ArrayBufferView | WebKitITPThirdParty | null): interop.Pointer | interop.Reference<WebKitITPThirdParty> | null;

declare function webkit_itp_third_party_unref(itp_third_party: interop.Pointer | interop.Reference<WebKitITPThirdParty> | ArrayBufferLike | ArrayBufferView | WebKitITPThirdParty | null): void;

declare function webkit_javascript_error_get_type(): number;

declare function webkit_javascript_error_quark(): number;

declare function webkit_load_event_get_type(): number;

declare function webkit_media_capture_state_get_type(): number;

declare function webkit_media_error_get_type(): number;

declare function webkit_media_error_quark(): number;

declare function webkit_media_key_system_permission_get_name(request: interop.Pointer | interop.Reference<WebKitMediaKeySystemPermissionRequest> | ArrayBufferLike | ArrayBufferView | WebKitMediaKeySystemPermissionRequest | null): string | null;

declare function webkit_media_key_system_permission_request_get_type(): number;

declare function webkit_memory_pressure_settings_copy(settings: interop.Pointer | interop.Reference<WebKitMemoryPressureSettings> | ArrayBufferLike | ArrayBufferView | WebKitMemoryPressureSettings | null): interop.Pointer | interop.Reference<WebKitMemoryPressureSettings> | null;

declare function webkit_memory_pressure_settings_free(settings: interop.Pointer | interop.Reference<WebKitMemoryPressureSettings> | ArrayBufferLike | ArrayBufferView | WebKitMemoryPressureSettings | null): void;

declare function webkit_memory_pressure_settings_get_conservative_threshold(settings: interop.Pointer | interop.Reference<WebKitMemoryPressureSettings> | ArrayBufferLike | ArrayBufferView | WebKitMemoryPressureSettings | null): number;

declare function webkit_memory_pressure_settings_get_kill_threshold(settings: interop.Pointer | interop.Reference<WebKitMemoryPressureSettings> | ArrayBufferLike | ArrayBufferView | WebKitMemoryPressureSettings | null): number;

declare function webkit_memory_pressure_settings_get_memory_limit(settings: interop.Pointer | interop.Reference<WebKitMemoryPressureSettings> | ArrayBufferLike | ArrayBufferView | WebKitMemoryPressureSettings | null): number;

declare function webkit_memory_pressure_settings_get_poll_interval(settings: interop.Pointer | interop.Reference<WebKitMemoryPressureSettings> | ArrayBufferLike | ArrayBufferView | WebKitMemoryPressureSettings | null): number;

declare function webkit_memory_pressure_settings_get_strict_threshold(settings: interop.Pointer | interop.Reference<WebKitMemoryPressureSettings> | ArrayBufferLike | ArrayBufferView | WebKitMemoryPressureSettings | null): number;

declare function webkit_memory_pressure_settings_get_type(): number;

declare function webkit_memory_pressure_settings_new(): interop.Pointer | interop.Reference<WebKitMemoryPressureSettings> | null;

declare function webkit_memory_pressure_settings_set_conservative_threshold(settings: interop.Pointer | interop.Reference<WebKitMemoryPressureSettings> | ArrayBufferLike | ArrayBufferView | WebKitMemoryPressureSettings | null, value: number): void;

declare function webkit_memory_pressure_settings_set_kill_threshold(settings: interop.Pointer | interop.Reference<WebKitMemoryPressureSettings> | ArrayBufferLike | ArrayBufferView | WebKitMemoryPressureSettings | null, value: number): void;

declare function webkit_memory_pressure_settings_set_memory_limit(settings: interop.Pointer | interop.Reference<WebKitMemoryPressureSettings> | ArrayBufferLike | ArrayBufferView | WebKitMemoryPressureSettings | null, memory_limit: number): void;

declare function webkit_memory_pressure_settings_set_poll_interval(settings: interop.Pointer | interop.Reference<WebKitMemoryPressureSettings> | ArrayBufferLike | ArrayBufferView | WebKitMemoryPressureSettings | null, value: number): void;

declare function webkit_memory_pressure_settings_set_strict_threshold(settings: interop.Pointer | interop.Reference<WebKitMemoryPressureSettings> | ArrayBufferLike | ArrayBufferView | WebKitMemoryPressureSettings | null, value: number): void;

declare function webkit_navigation_action_copy(navigation: interop.Pointer | interop.Reference<WebKitNavigationAction> | ArrayBufferLike | ArrayBufferView | WebKitNavigationAction | null): interop.Pointer | interop.Reference<WebKitNavigationAction> | null;

declare function webkit_navigation_action_free(navigation: interop.Pointer | interop.Reference<WebKitNavigationAction> | ArrayBufferLike | ArrayBufferView | WebKitNavigationAction | null): void;

declare function webkit_navigation_action_get_frame_name(navigation: interop.Pointer | interop.Reference<WebKitNavigationAction> | ArrayBufferLike | ArrayBufferView | WebKitNavigationAction | null): string | null;

declare function webkit_navigation_action_get_modifiers(navigation: interop.Pointer | interop.Reference<WebKitNavigationAction> | ArrayBufferLike | ArrayBufferView | WebKitNavigationAction | null): number;

declare function webkit_navigation_action_get_mouse_button(navigation: interop.Pointer | interop.Reference<WebKitNavigationAction> | ArrayBufferLike | ArrayBufferView | WebKitNavigationAction | null): number;

declare function webkit_navigation_action_get_navigation_type(navigation: interop.Pointer | interop.Reference<WebKitNavigationAction> | ArrayBufferLike | ArrayBufferView | WebKitNavigationAction | null): WebKitNavigationType;

declare function webkit_navigation_action_get_request(navigation: interop.Pointer | interop.Reference<WebKitNavigationAction> | ArrayBufferLike | ArrayBufferView | WebKitNavigationAction | null): interop.Pointer | interop.Reference<WebKitURIRequest> | null;

declare function webkit_navigation_action_get_type(): number;

declare function webkit_navigation_action_is_redirect(navigation: interop.Pointer | interop.Reference<WebKitNavigationAction> | ArrayBufferLike | ArrayBufferView | WebKitNavigationAction | null): number;

declare function webkit_navigation_action_is_user_gesture(navigation: interop.Pointer | interop.Reference<WebKitNavigationAction> | ArrayBufferLike | ArrayBufferView | WebKitNavigationAction | null): number;

declare function webkit_navigation_policy_decision_get_navigation_action(decision: interop.Pointer | interop.Reference<WebKitNavigationPolicyDecision> | ArrayBufferLike | ArrayBufferView | WebKitNavigationPolicyDecision | null): interop.Pointer | interop.Reference<WebKitNavigationAction> | null;

declare function webkit_navigation_policy_decision_get_type(): number;

declare function webkit_navigation_type_get_type(): number;

declare function webkit_network_error_get_type(): number;

declare function webkit_network_error_quark(): number;

declare function webkit_network_proxy_mode_get_type(): number;

declare function webkit_network_proxy_settings_add_proxy_for_scheme(proxy_settings: interop.Pointer | interop.Reference<WebKitNetworkProxySettings> | ArrayBufferLike | ArrayBufferView | WebKitNetworkProxySettings | null, scheme: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, proxy_uri: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_network_proxy_settings_copy(proxy_settings: interop.Pointer | interop.Reference<WebKitNetworkProxySettings> | ArrayBufferLike | ArrayBufferView | WebKitNetworkProxySettings | null): interop.Pointer | interop.Reference<WebKitNetworkProxySettings> | null;

declare function webkit_network_proxy_settings_free(proxy_settings: interop.Pointer | interop.Reference<WebKitNetworkProxySettings> | ArrayBufferLike | ArrayBufferView | WebKitNetworkProxySettings | null): void;

declare function webkit_network_proxy_settings_get_type(): number;

declare function webkit_network_proxy_settings_new(default_proxy_uri: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ignore_hosts: interop.Pointer | interop.Reference<string | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<WebKitNetworkProxySettings> | null;

declare function webkit_network_session_allow_tls_certificate_for_host(session: interop.Pointer | interop.Reference<WebKitNetworkSession> | ArrayBufferLike | ArrayBufferView | WebKitNetworkSession | null, certificate: interop.Pointer | interop.Reference<GTlsCertificate> | ArrayBufferLike | ArrayBufferView | GTlsCertificate | null, host: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_network_session_download_uri(session: interop.Pointer | interop.Reference<WebKitNetworkSession> | ArrayBufferLike | ArrayBufferView | WebKitNetworkSession | null, uri: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<WebKitDownload> | null;

declare function webkit_network_session_get_cookie_manager(session: interop.Pointer | interop.Reference<WebKitNetworkSession> | ArrayBufferLike | ArrayBufferView | WebKitNetworkSession | null): interop.Pointer | interop.Reference<WebKitCookieManager> | null;

declare function webkit_network_session_get_default(): interop.Pointer | interop.Reference<WebKitNetworkSession> | null;

declare function webkit_network_session_get_itp_enabled(session: interop.Pointer | interop.Reference<WebKitNetworkSession> | ArrayBufferLike | ArrayBufferView | WebKitNetworkSession | null): number;

declare function webkit_network_session_get_itp_summary(session: interop.Pointer | interop.Reference<WebKitNetworkSession> | ArrayBufferLike | ArrayBufferView | WebKitNetworkSession | null, cancellable: interop.Pointer | interop.Reference<GCancellable> | ArrayBufferLike | ArrayBufferView | GCancellable | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<GObject> | null, p2: interop.Pointer | interop.Reference<GAsyncResult> | null, p3: interop.Pointer | interop.Reference<any> | null) => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_network_session_get_itp_summary_finish(session: interop.Pointer | interop.Reference<WebKitNetworkSession> | ArrayBufferLike | ArrayBufferView | WebKitNetworkSession | null, result: interop.Pointer | interop.Reference<GAsyncResult> | ArrayBufferLike | ArrayBufferView | GAsyncResult | null, error: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<GList> | null;

declare function webkit_network_session_get_persistent_credential_storage_enabled(session: interop.Pointer | interop.Reference<WebKitNetworkSession> | ArrayBufferLike | ArrayBufferView | WebKitNetworkSession | null): number;

declare function webkit_network_session_get_tls_errors_policy(session: interop.Pointer | interop.Reference<WebKitNetworkSession> | ArrayBufferLike | ArrayBufferView | WebKitNetworkSession | null): WebKitTLSErrorsPolicy;

declare function webkit_network_session_get_type(): number;

declare function webkit_network_session_get_website_data_manager(session: interop.Pointer | interop.Reference<WebKitNetworkSession> | ArrayBufferLike | ArrayBufferView | WebKitNetworkSession | null): interop.Pointer | interop.Reference<WebKitWebsiteDataManager> | null;

declare function webkit_network_session_is_ephemeral(session: interop.Pointer | interop.Reference<WebKitNetworkSession> | ArrayBufferLike | ArrayBufferView | WebKitNetworkSession | null): number;

declare function webkit_network_session_new(data_directory: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, cache_directory: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<WebKitNetworkSession> | null;

declare function webkit_network_session_new_ephemeral(): interop.Pointer | interop.Reference<WebKitNetworkSession> | null;

declare function webkit_network_session_prefetch_dns(session: interop.Pointer | interop.Reference<WebKitNetworkSession> | ArrayBufferLike | ArrayBufferView | WebKitNetworkSession | null, hostname: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_network_session_set_itp_enabled(session: interop.Pointer | interop.Reference<WebKitNetworkSession> | ArrayBufferLike | ArrayBufferView | WebKitNetworkSession | null, enabled: number): void;

declare function webkit_network_session_set_memory_pressure_settings(settings: interop.Pointer | interop.Reference<WebKitMemoryPressureSettings> | ArrayBufferLike | ArrayBufferView | WebKitMemoryPressureSettings | null): void;

declare function webkit_network_session_set_persistent_credential_storage_enabled(session: interop.Pointer | interop.Reference<WebKitNetworkSession> | ArrayBufferLike | ArrayBufferView | WebKitNetworkSession | null, enabled: number): void;

declare function webkit_network_session_set_proxy_settings(session: interop.Pointer | interop.Reference<WebKitNetworkSession> | ArrayBufferLike | ArrayBufferView | WebKitNetworkSession | null, proxy_mode: WebKitNetworkProxyMode, proxy_settings: interop.Pointer | interop.Reference<WebKitNetworkProxySettings> | ArrayBufferLike | ArrayBufferView | WebKitNetworkProxySettings | null): void;

declare function webkit_network_session_set_tls_errors_policy(session: interop.Pointer | interop.Reference<WebKitNetworkSession> | ArrayBufferLike | ArrayBufferView | WebKitNetworkSession | null, policy: WebKitTLSErrorsPolicy): void;

declare function webkit_notification_clicked(notification: interop.Pointer | interop.Reference<WebKitNotification> | ArrayBufferLike | ArrayBufferView | WebKitNotification | null): void;

declare function webkit_notification_close(notification: interop.Pointer | interop.Reference<WebKitNotification> | ArrayBufferLike | ArrayBufferView | WebKitNotification | null): void;

declare function webkit_notification_get_body(notification: interop.Pointer | interop.Reference<WebKitNotification> | ArrayBufferLike | ArrayBufferView | WebKitNotification | null): string | null;

declare function webkit_notification_get_id(notification: interop.Pointer | interop.Reference<WebKitNotification> | ArrayBufferLike | ArrayBufferView | WebKitNotification | null): number;

declare function webkit_notification_get_tag(notification: interop.Pointer | interop.Reference<WebKitNotification> | ArrayBufferLike | ArrayBufferView | WebKitNotification | null): string | null;

declare function webkit_notification_get_title(notification: interop.Pointer | interop.Reference<WebKitNotification> | ArrayBufferLike | ArrayBufferView | WebKitNotification | null): string | null;

declare function webkit_notification_get_type(): number;

declare function webkit_notification_permission_request_get_type(): number;

declare function webkit_option_menu_activate_item(menu: interop.Pointer | interop.Reference<WebKitOptionMenu> | ArrayBufferLike | ArrayBufferView | WebKitOptionMenu | null, index: number): void;

declare function webkit_option_menu_close(menu: interop.Pointer | interop.Reference<WebKitOptionMenu> | ArrayBufferLike | ArrayBufferView | WebKitOptionMenu | null): void;

declare function webkit_option_menu_get_event(menu: interop.Pointer | interop.Reference<WebKitOptionMenu> | ArrayBufferLike | ArrayBufferView | WebKitOptionMenu | null): interop.Pointer | interop.Reference<GdkEvent> | null;

declare function webkit_option_menu_get_item(menu: interop.Pointer | interop.Reference<WebKitOptionMenu> | ArrayBufferLike | ArrayBufferView | WebKitOptionMenu | null, index: number): interop.Pointer | interop.Reference<WebKitOptionMenuItem> | null;

declare function webkit_option_menu_get_n_items(menu: interop.Pointer | interop.Reference<WebKitOptionMenu> | ArrayBufferLike | ArrayBufferView | WebKitOptionMenu | null): number;

declare function webkit_option_menu_get_type(): number;

declare function webkit_option_menu_item_copy(item: interop.Pointer | interop.Reference<WebKitOptionMenuItem> | ArrayBufferLike | ArrayBufferView | WebKitOptionMenuItem | null): interop.Pointer | interop.Reference<WebKitOptionMenuItem> | null;

declare function webkit_option_menu_item_free(item: interop.Pointer | interop.Reference<WebKitOptionMenuItem> | ArrayBufferLike | ArrayBufferView | WebKitOptionMenuItem | null): void;

declare function webkit_option_menu_item_get_label(item: interop.Pointer | interop.Reference<WebKitOptionMenuItem> | ArrayBufferLike | ArrayBufferView | WebKitOptionMenuItem | null): string | null;

declare function webkit_option_menu_item_get_tooltip(item: interop.Pointer | interop.Reference<WebKitOptionMenuItem> | ArrayBufferLike | ArrayBufferView | WebKitOptionMenuItem | null): string | null;

declare function webkit_option_menu_item_get_type(): number;

declare function webkit_option_menu_item_is_enabled(item: interop.Pointer | interop.Reference<WebKitOptionMenuItem> | ArrayBufferLike | ArrayBufferView | WebKitOptionMenuItem | null): number;

declare function webkit_option_menu_item_is_group_child(item: interop.Pointer | interop.Reference<WebKitOptionMenuItem> | ArrayBufferLike | ArrayBufferView | WebKitOptionMenuItem | null): number;

declare function webkit_option_menu_item_is_group_label(item: interop.Pointer | interop.Reference<WebKitOptionMenuItem> | ArrayBufferLike | ArrayBufferView | WebKitOptionMenuItem | null): number;

declare function webkit_option_menu_item_is_selected(item: interop.Pointer | interop.Reference<WebKitOptionMenuItem> | ArrayBufferLike | ArrayBufferView | WebKitOptionMenuItem | null): number;

declare function webkit_option_menu_select_item(menu: interop.Pointer | interop.Reference<WebKitOptionMenu> | ArrayBufferLike | ArrayBufferView | WebKitOptionMenu | null, index: number): void;

declare function webkit_permission_request_allow(request: interop.Pointer | interop.Reference<WebKitPermissionRequest> | ArrayBufferLike | ArrayBufferView | WebKitPermissionRequest | null): void;

declare function webkit_permission_request_deny(request: interop.Pointer | interop.Reference<WebKitPermissionRequest> | ArrayBufferLike | ArrayBufferView | WebKitPermissionRequest | null): void;

declare function webkit_permission_request_get_type(): number;

declare function webkit_permission_state_get_type(): number;

declare function webkit_permission_state_query_finish(query: interop.Pointer | interop.Reference<WebKitPermissionStateQuery> | ArrayBufferLike | ArrayBufferView | WebKitPermissionStateQuery | null, state: WebKitPermissionState): void;

declare function webkit_permission_state_query_get_name(query: interop.Pointer | interop.Reference<WebKitPermissionStateQuery> | ArrayBufferLike | ArrayBufferView | WebKitPermissionStateQuery | null): string | null;

declare function webkit_permission_state_query_get_security_origin(query: interop.Pointer | interop.Reference<WebKitPermissionStateQuery> | ArrayBufferLike | ArrayBufferView | WebKitPermissionStateQuery | null): interop.Pointer | interop.Reference<WebKitSecurityOrigin> | null;

declare function webkit_permission_state_query_get_type(): number;

declare function webkit_permission_state_query_ref(query: interop.Pointer | interop.Reference<WebKitPermissionStateQuery> | ArrayBufferLike | ArrayBufferView | WebKitPermissionStateQuery | null): interop.Pointer | interop.Reference<WebKitPermissionStateQuery> | null;

declare function webkit_permission_state_query_unref(query: interop.Pointer | interop.Reference<WebKitPermissionStateQuery> | ArrayBufferLike | ArrayBufferView | WebKitPermissionStateQuery | null): void;

declare function webkit_pointer_lock_permission_request_get_type(): number;

declare function webkit_policy_decision_download(decision: interop.Pointer | interop.Reference<WebKitPolicyDecision> | ArrayBufferLike | ArrayBufferView | WebKitPolicyDecision | null): void;

declare function webkit_policy_decision_get_type(): number;

declare function webkit_policy_decision_ignore(decision: interop.Pointer | interop.Reference<WebKitPolicyDecision> | ArrayBufferLike | ArrayBufferView | WebKitPolicyDecision | null): void;

declare function webkit_policy_decision_type_get_type(): number;

declare function webkit_policy_decision_use(decision: interop.Pointer | interop.Reference<WebKitPolicyDecision> | ArrayBufferLike | ArrayBufferView | WebKitPolicyDecision | null): void;

declare function webkit_policy_decision_use_with_policies(decision: interop.Pointer | interop.Reference<WebKitPolicyDecision> | ArrayBufferLike | ArrayBufferView | WebKitPolicyDecision | null, policies: interop.Pointer | interop.Reference<WebKitWebsitePolicies> | ArrayBufferLike | ArrayBufferView | WebKitWebsitePolicies | null): void;

declare function webkit_policy_error_get_type(): number;

declare function webkit_policy_error_quark(): number;

declare function webkit_print_error_get_type(): number;

declare function webkit_print_error_quark(): number;

declare function webkit_print_operation_get_page_setup(print_operation: interop.Pointer | interop.Reference<WebKitPrintOperation> | ArrayBufferLike | ArrayBufferView | WebKitPrintOperation | null): interop.Pointer | interop.Reference<GtkPageSetup> | null;

declare function webkit_print_operation_get_print_settings(print_operation: interop.Pointer | interop.Reference<WebKitPrintOperation> | ArrayBufferLike | ArrayBufferView | WebKitPrintOperation | null): interop.Pointer | interop.Reference<GtkPrintSettings> | null;

declare function webkit_print_operation_get_type(): number;

declare function webkit_print_operation_new(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null): interop.Pointer | interop.Reference<WebKitPrintOperation> | null;

declare function webkit_print_operation_print(print_operation: interop.Pointer | interop.Reference<WebKitPrintOperation> | ArrayBufferLike | ArrayBufferView | WebKitPrintOperation | null): void;

declare function webkit_print_operation_response_get_type(): number;

declare function webkit_print_operation_run_dialog(print_operation: interop.Pointer | interop.Reference<WebKitPrintOperation> | ArrayBufferLike | ArrayBufferView | WebKitPrintOperation | null, parent: interop.Pointer | interop.Reference<GtkWindow> | ArrayBufferLike | ArrayBufferView | GtkWindow | null): WebKitPrintOperationResponse;

declare function webkit_print_operation_set_page_setup(print_operation: interop.Pointer | interop.Reference<WebKitPrintOperation> | ArrayBufferLike | ArrayBufferView | WebKitPrintOperation | null, page_setup: interop.Pointer | interop.Reference<GtkPageSetup> | ArrayBufferLike | ArrayBufferView | GtkPageSetup | null): void;

declare function webkit_print_operation_set_print_settings(print_operation: interop.Pointer | interop.Reference<WebKitPrintOperation> | ArrayBufferLike | ArrayBufferView | WebKitPrintOperation | null, print_settings: interop.Pointer | interop.Reference<GtkPrintSettings> | ArrayBufferLike | ArrayBufferView | GtkPrintSettings | null): void;

declare function webkit_response_policy_decision_get_request(decision: interop.Pointer | interop.Reference<WebKitResponsePolicyDecision> | ArrayBufferLike | ArrayBufferView | WebKitResponsePolicyDecision | null): interop.Pointer | interop.Reference<WebKitURIRequest> | null;

declare function webkit_response_policy_decision_get_response(decision: interop.Pointer | interop.Reference<WebKitResponsePolicyDecision> | ArrayBufferLike | ArrayBufferView | WebKitResponsePolicyDecision | null): interop.Pointer | interop.Reference<WebKitURIResponse> | null;

declare function webkit_response_policy_decision_get_type(): number;

declare function webkit_response_policy_decision_is_main_frame_main_resource(decision: interop.Pointer | interop.Reference<WebKitResponsePolicyDecision> | ArrayBufferLike | ArrayBufferView | WebKitResponsePolicyDecision | null): number;

declare function webkit_response_policy_decision_is_mime_type_supported(decision: interop.Pointer | interop.Reference<WebKitResponsePolicyDecision> | ArrayBufferLike | ArrayBufferView | WebKitResponsePolicyDecision | null): number;

declare function webkit_save_mode_get_type(): number;

declare function webkit_script_dialog_close(dialog: interop.Pointer | interop.Reference<WebKitScriptDialog> | ArrayBufferLike | ArrayBufferView | WebKitScriptDialog | null): void;

declare function webkit_script_dialog_confirm_set_confirmed(dialog: interop.Pointer | interop.Reference<WebKitScriptDialog> | ArrayBufferLike | ArrayBufferView | WebKitScriptDialog | null, confirmed: number): void;

declare function webkit_script_dialog_get_dialog_type(dialog: interop.Pointer | interop.Reference<WebKitScriptDialog> | ArrayBufferLike | ArrayBufferView | WebKitScriptDialog | null): WebKitScriptDialogType;

declare function webkit_script_dialog_get_message(dialog: interop.Pointer | interop.Reference<WebKitScriptDialog> | ArrayBufferLike | ArrayBufferView | WebKitScriptDialog | null): string | null;

declare function webkit_script_dialog_get_type(): number;

declare function webkit_script_dialog_prompt_get_default_text(dialog: interop.Pointer | interop.Reference<WebKitScriptDialog> | ArrayBufferLike | ArrayBufferView | WebKitScriptDialog | null): string | null;

declare function webkit_script_dialog_prompt_set_text(dialog: interop.Pointer | interop.Reference<WebKitScriptDialog> | ArrayBufferLike | ArrayBufferView | WebKitScriptDialog | null, text: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_script_dialog_ref(dialog: interop.Pointer | interop.Reference<WebKitScriptDialog> | ArrayBufferLike | ArrayBufferView | WebKitScriptDialog | null): interop.Pointer | interop.Reference<WebKitScriptDialog> | null;

declare function webkit_script_dialog_type_get_type(): number;

declare function webkit_script_dialog_unref(dialog: interop.Pointer | interop.Reference<WebKitScriptDialog> | ArrayBufferLike | ArrayBufferView | WebKitScriptDialog | null): void;

declare function webkit_script_message_reply_get_type(): number;

declare function webkit_script_message_reply_ref(script_message_reply: interop.Pointer | interop.Reference<WebKitScriptMessageReply> | ArrayBufferLike | ArrayBufferView | WebKitScriptMessageReply | null): interop.Pointer | interop.Reference<WebKitScriptMessageReply> | null;

declare function webkit_script_message_reply_return_error_message(script_message_reply: interop.Pointer | interop.Reference<WebKitScriptMessageReply> | ArrayBufferLike | ArrayBufferView | WebKitScriptMessageReply | null, error_message: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_script_message_reply_return_value(script_message_reply: interop.Pointer | interop.Reference<WebKitScriptMessageReply> | ArrayBufferLike | ArrayBufferView | WebKitScriptMessageReply | null, reply_value: interop.Pointer | interop.Reference<JSCValue> | ArrayBufferLike | ArrayBufferView | JSCValue | null): void;

declare function webkit_script_message_reply_unref(script_message_reply: interop.Pointer | interop.Reference<WebKitScriptMessageReply> | ArrayBufferLike | ArrayBufferView | WebKitScriptMessageReply | null): void;

declare function webkit_security_manager_get_type(): number;

declare function webkit_security_manager_register_uri_scheme_as_cors_enabled(security_manager: interop.Pointer | interop.Reference<WebKitSecurityManager> | ArrayBufferLike | ArrayBufferView | WebKitSecurityManager | null, scheme: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_security_manager_register_uri_scheme_as_display_isolated(security_manager: interop.Pointer | interop.Reference<WebKitSecurityManager> | ArrayBufferLike | ArrayBufferView | WebKitSecurityManager | null, scheme: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_security_manager_register_uri_scheme_as_empty_document(security_manager: interop.Pointer | interop.Reference<WebKitSecurityManager> | ArrayBufferLike | ArrayBufferView | WebKitSecurityManager | null, scheme: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_security_manager_register_uri_scheme_as_local(security_manager: interop.Pointer | interop.Reference<WebKitSecurityManager> | ArrayBufferLike | ArrayBufferView | WebKitSecurityManager | null, scheme: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_security_manager_register_uri_scheme_as_no_access(security_manager: interop.Pointer | interop.Reference<WebKitSecurityManager> | ArrayBufferLike | ArrayBufferView | WebKitSecurityManager | null, scheme: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_security_manager_register_uri_scheme_as_secure(security_manager: interop.Pointer | interop.Reference<WebKitSecurityManager> | ArrayBufferLike | ArrayBufferView | WebKitSecurityManager | null, scheme: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_security_manager_uri_scheme_is_cors_enabled(security_manager: interop.Pointer | interop.Reference<WebKitSecurityManager> | ArrayBufferLike | ArrayBufferView | WebKitSecurityManager | null, scheme: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

declare function webkit_security_manager_uri_scheme_is_display_isolated(security_manager: interop.Pointer | interop.Reference<WebKitSecurityManager> | ArrayBufferLike | ArrayBufferView | WebKitSecurityManager | null, scheme: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

declare function webkit_security_manager_uri_scheme_is_empty_document(security_manager: interop.Pointer | interop.Reference<WebKitSecurityManager> | ArrayBufferLike | ArrayBufferView | WebKitSecurityManager | null, scheme: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

declare function webkit_security_manager_uri_scheme_is_local(security_manager: interop.Pointer | interop.Reference<WebKitSecurityManager> | ArrayBufferLike | ArrayBufferView | WebKitSecurityManager | null, scheme: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

declare function webkit_security_manager_uri_scheme_is_no_access(security_manager: interop.Pointer | interop.Reference<WebKitSecurityManager> | ArrayBufferLike | ArrayBufferView | WebKitSecurityManager | null, scheme: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

declare function webkit_security_manager_uri_scheme_is_secure(security_manager: interop.Pointer | interop.Reference<WebKitSecurityManager> | ArrayBufferLike | ArrayBufferView | WebKitSecurityManager | null, scheme: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

declare function webkit_security_origin_get_host(origin: interop.Pointer | interop.Reference<WebKitSecurityOrigin> | ArrayBufferLike | ArrayBufferView | WebKitSecurityOrigin | null): string | null;

declare function webkit_security_origin_get_port(origin: interop.Pointer | interop.Reference<WebKitSecurityOrigin> | ArrayBufferLike | ArrayBufferView | WebKitSecurityOrigin | null): number;

declare function webkit_security_origin_get_protocol(origin: interop.Pointer | interop.Reference<WebKitSecurityOrigin> | ArrayBufferLike | ArrayBufferView | WebKitSecurityOrigin | null): string | null;

declare function webkit_security_origin_get_type(): number;

declare function webkit_security_origin_new(protocol: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, host: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, port: number): interop.Pointer | interop.Reference<WebKitSecurityOrigin> | null;

declare function webkit_security_origin_new_for_uri(uri: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<WebKitSecurityOrigin> | null;

declare function webkit_security_origin_ref(origin: interop.Pointer | interop.Reference<WebKitSecurityOrigin> | ArrayBufferLike | ArrayBufferView | WebKitSecurityOrigin | null): interop.Pointer | interop.Reference<WebKitSecurityOrigin> | null;

declare function webkit_security_origin_to_string(origin: interop.Pointer | interop.Reference<WebKitSecurityOrigin> | ArrayBufferLike | ArrayBufferView | WebKitSecurityOrigin | null): interop.Pointer | interop.Reference<any> | null;

declare function webkit_security_origin_unref(origin: interop.Pointer | interop.Reference<WebKitSecurityOrigin> | ArrayBufferLike | ArrayBufferView | WebKitSecurityOrigin | null): void;

declare function webkit_settings_apply_from_key_file(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, key_file: interop.Pointer | interop.Reference<GKeyFile> | ArrayBufferLike | ArrayBufferView | GKeyFile | null, group_name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, error: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function webkit_settings_font_size_to_pixels(points: number): number;

declare function webkit_settings_font_size_to_points(pixels: number): number;

declare function webkit_settings_get_all_features(): interop.Pointer | interop.Reference<WebKitFeatureList> | null;

declare function webkit_settings_get_allow_file_access_from_file_urls(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): number;

declare function webkit_settings_get_allow_modal_dialogs(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): number;

declare function webkit_settings_get_allow_top_navigation_to_data_urls(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): number;

declare function webkit_settings_get_allow_universal_access_from_file_urls(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): number;

declare function webkit_settings_get_auto_load_images(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): number;

declare function webkit_settings_get_cursive_font_family(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): string | null;

declare function webkit_settings_get_default_charset(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): string | null;

declare function webkit_settings_get_default_font_family(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): string | null;

declare function webkit_settings_get_default_font_size(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): number;

declare function webkit_settings_get_default_monospace_font_size(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): number;

declare function webkit_settings_get_development_features(): interop.Pointer | interop.Reference<WebKitFeatureList> | null;

declare function webkit_settings_get_disable_web_security(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): number;

declare function webkit_settings_get_draw_compositing_indicators(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): number;

declare function webkit_settings_get_enable_2d_canvas_acceleration(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): number;

declare function webkit_settings_get_enable_back_forward_navigation_gestures(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): number;

declare function webkit_settings_get_enable_caret_browsing(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): number;

declare function webkit_settings_get_enable_developer_extras(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): number;

declare function webkit_settings_get_enable_dns_prefetching(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): number;

declare function webkit_settings_get_enable_encrypted_media(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): number;

declare function webkit_settings_get_enable_fullscreen(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): number;

declare function webkit_settings_get_enable_html5_database(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): number;

declare function webkit_settings_get_enable_html5_local_storage(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): number;

declare function webkit_settings_get_enable_hyperlink_auditing(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): number;

declare function webkit_settings_get_enable_javascript(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): number;

declare function webkit_settings_get_enable_javascript_markup(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): number;

declare function webkit_settings_get_enable_media(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): number;

declare function webkit_settings_get_enable_media_capabilities(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): number;

declare function webkit_settings_get_enable_media_stream(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): number;

declare function webkit_settings_get_enable_mediasource(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): number;

declare function webkit_settings_get_enable_mock_capture_devices(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): number;

declare function webkit_settings_get_enable_offline_web_application_cache(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): number;

declare function webkit_settings_get_enable_page_cache(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): number;

declare function webkit_settings_get_enable_resizable_text_areas(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): number;

declare function webkit_settings_get_enable_site_specific_quirks(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): number;

declare function webkit_settings_get_enable_smooth_scrolling(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): number;

declare function webkit_settings_get_enable_spatial_navigation(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): number;

declare function webkit_settings_get_enable_tabs_to_links(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): number;

declare function webkit_settings_get_enable_webaudio(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): number;

declare function webkit_settings_get_enable_webgl(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): number;

declare function webkit_settings_get_enable_webrtc(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): number;

declare function webkit_settings_get_enable_write_console_messages_to_stdout(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): number;

declare function webkit_settings_get_experimental_features(): interop.Pointer | interop.Reference<WebKitFeatureList> | null;

declare function webkit_settings_get_fantasy_font_family(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): string | null;

declare function webkit_settings_get_feature_enabled(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, feature: interop.Pointer | interop.Reference<WebKitFeature> | ArrayBufferLike | ArrayBufferView | WebKitFeature | null): number;

declare function webkit_settings_get_hardware_acceleration_policy(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): WebKitHardwareAccelerationPolicy;

declare function webkit_settings_get_javascript_can_access_clipboard(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): number;

declare function webkit_settings_get_javascript_can_open_windows_automatically(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): number;

declare function webkit_settings_get_load_icons_ignoring_image_load_setting(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): number;

declare function webkit_settings_get_math_font_family(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): string | null;

declare function webkit_settings_get_media_content_types_requiring_hardware_support(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): string | null;

declare function webkit_settings_get_media_playback_allows_inline(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): number;

declare function webkit_settings_get_media_playback_requires_user_gesture(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): number;

declare function webkit_settings_get_minimum_font_size(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): number;

declare function webkit_settings_get_monospace_font_family(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): string | null;

declare function webkit_settings_get_pictograph_font_family(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): string | null;

declare function webkit_settings_get_print_backgrounds(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): number;

declare function webkit_settings_get_sans_serif_font_family(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): string | null;

declare function webkit_settings_get_serif_font_family(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): string | null;

declare function webkit_settings_get_type(): number;

declare function webkit_settings_get_user_agent(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): string | null;

declare function webkit_settings_get_webrtc_udp_ports_range(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): string | null;

declare function webkit_settings_get_zoom_text_only(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): number;

declare function webkit_settings_new(): interop.Pointer | interop.Reference<WebKitSettings> | null;

declare function webkit_settings_new_with_settings(first_setting_name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ...args: any[]): interop.Pointer | interop.Reference<WebKitSettings> | null;

declare function webkit_settings_set_allow_file_access_from_file_urls(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, allowed: number): void;

declare function webkit_settings_set_allow_modal_dialogs(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, allowed: number): void;

declare function webkit_settings_set_allow_top_navigation_to_data_urls(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, allowed: number): void;

declare function webkit_settings_set_allow_universal_access_from_file_urls(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, allowed: number): void;

declare function webkit_settings_set_auto_load_images(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, enabled: number): void;

declare function webkit_settings_set_cursive_font_family(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, cursive_font_family: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_settings_set_default_charset(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, default_charset: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_settings_set_default_font_family(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, default_font_family: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_settings_set_default_font_size(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, font_size: number): void;

declare function webkit_settings_set_default_monospace_font_size(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, font_size: number): void;

declare function webkit_settings_set_disable_web_security(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, disabled: number): void;

declare function webkit_settings_set_draw_compositing_indicators(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, enabled: number): void;

declare function webkit_settings_set_enable_2d_canvas_acceleration(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, enabled: number): void;

declare function webkit_settings_set_enable_back_forward_navigation_gestures(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, enabled: number): void;

declare function webkit_settings_set_enable_caret_browsing(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, enabled: number): void;

declare function webkit_settings_set_enable_developer_extras(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, enabled: number): void;

declare function webkit_settings_set_enable_dns_prefetching(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, enabled: number): void;

declare function webkit_settings_set_enable_encrypted_media(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, enabled: number): void;

declare function webkit_settings_set_enable_fullscreen(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, enabled: number): void;

declare function webkit_settings_set_enable_html5_database(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, enabled: number): void;

declare function webkit_settings_set_enable_html5_local_storage(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, enabled: number): void;

declare function webkit_settings_set_enable_hyperlink_auditing(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, enabled: number): void;

declare function webkit_settings_set_enable_javascript(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, enabled: number): void;

declare function webkit_settings_set_enable_javascript_markup(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, enabled: number): void;

declare function webkit_settings_set_enable_media(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, enabled: number): void;

declare function webkit_settings_set_enable_media_capabilities(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, enabled: number): void;

declare function webkit_settings_set_enable_media_stream(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, enabled: number): void;

declare function webkit_settings_set_enable_mediasource(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, enabled: number): void;

declare function webkit_settings_set_enable_mock_capture_devices(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, enabled: number): void;

declare function webkit_settings_set_enable_offline_web_application_cache(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, enabled: number): void;

declare function webkit_settings_set_enable_page_cache(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, enabled: number): void;

declare function webkit_settings_set_enable_resizable_text_areas(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, enabled: number): void;

declare function webkit_settings_set_enable_site_specific_quirks(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, enabled: number): void;

declare function webkit_settings_set_enable_smooth_scrolling(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, enabled: number): void;

declare function webkit_settings_set_enable_spatial_navigation(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, enabled: number): void;

declare function webkit_settings_set_enable_tabs_to_links(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, enabled: number): void;

declare function webkit_settings_set_enable_webaudio(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, enabled: number): void;

declare function webkit_settings_set_enable_webgl(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, enabled: number): void;

declare function webkit_settings_set_enable_webrtc(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, enabled: number): void;

declare function webkit_settings_set_enable_write_console_messages_to_stdout(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, enabled: number): void;

declare function webkit_settings_set_fantasy_font_family(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, fantasy_font_family: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_settings_set_feature_enabled(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, feature: interop.Pointer | interop.Reference<WebKitFeature> | ArrayBufferLike | ArrayBufferView | WebKitFeature | null, enabled: number): void;

declare function webkit_settings_set_hardware_acceleration_policy(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, policy: WebKitHardwareAccelerationPolicy): void;

declare function webkit_settings_set_javascript_can_access_clipboard(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, enabled: number): void;

declare function webkit_settings_set_javascript_can_open_windows_automatically(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, enabled: number): void;

declare function webkit_settings_set_load_icons_ignoring_image_load_setting(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, enabled: number): void;

declare function webkit_settings_set_math_font_family(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, math_font_family: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_settings_set_media_content_types_requiring_hardware_support(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, content_types: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_settings_set_media_playback_allows_inline(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, enabled: number): void;

declare function webkit_settings_set_media_playback_requires_user_gesture(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, enabled: number): void;

declare function webkit_settings_set_minimum_font_size(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, font_size: number): void;

declare function webkit_settings_set_monospace_font_family(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, monospace_font_family: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_settings_set_pictograph_font_family(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, pictograph_font_family: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_settings_set_print_backgrounds(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, print_backgrounds: number): void;

declare function webkit_settings_set_sans_serif_font_family(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, sans_serif_font_family: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_settings_set_serif_font_family(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, serif_font_family: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_settings_set_user_agent(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, user_agent: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_settings_set_user_agent_with_application_details(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, application_name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, application_version: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_settings_set_webrtc_udp_ports_range(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, udp_port_range: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_settings_set_zoom_text_only(settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null, zoom_text_only: number): void;

declare function webkit_snapshot_error_get_type(): number;

declare function webkit_snapshot_error_quark(): number;

declare function webkit_snapshot_options_get_type(): number;

declare function webkit_snapshot_region_get_type(): number;

declare function webkit_tls_errors_policy_get_type(): number;

declare function webkit_uri_for_display(uri: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

declare function webkit_uri_request_get_http_headers(request: interop.Pointer | interop.Reference<WebKitURIRequest> | ArrayBufferLike | ArrayBufferView | WebKitURIRequest | null): interop.Pointer | interop.Reference<SoupMessageHeaders> | null;

declare function webkit_uri_request_get_http_method(request: interop.Pointer | interop.Reference<WebKitURIRequest> | ArrayBufferLike | ArrayBufferView | WebKitURIRequest | null): string | null;

declare function webkit_uri_request_get_type(): number;

declare function webkit_uri_request_get_uri(request: interop.Pointer | interop.Reference<WebKitURIRequest> | ArrayBufferLike | ArrayBufferView | WebKitURIRequest | null): string | null;

declare function webkit_uri_request_new(uri: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<WebKitURIRequest> | null;

declare function webkit_uri_request_set_uri(request: interop.Pointer | interop.Reference<WebKitURIRequest> | ArrayBufferLike | ArrayBufferView | WebKitURIRequest | null, uri: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_uri_response_get_content_length(response: interop.Pointer | interop.Reference<WebKitURIResponse> | ArrayBufferLike | ArrayBufferView | WebKitURIResponse | null): number;

declare function webkit_uri_response_get_http_headers(response: interop.Pointer | interop.Reference<WebKitURIResponse> | ArrayBufferLike | ArrayBufferView | WebKitURIResponse | null): interop.Pointer | interop.Reference<SoupMessageHeaders> | null;

declare function webkit_uri_response_get_mime_type(response: interop.Pointer | interop.Reference<WebKitURIResponse> | ArrayBufferLike | ArrayBufferView | WebKitURIResponse | null): string | null;

declare function webkit_uri_response_get_status_code(response: interop.Pointer | interop.Reference<WebKitURIResponse> | ArrayBufferLike | ArrayBufferView | WebKitURIResponse | null): number;

declare function webkit_uri_response_get_suggested_filename(response: interop.Pointer | interop.Reference<WebKitURIResponse> | ArrayBufferLike | ArrayBufferView | WebKitURIResponse | null): string | null;

declare function webkit_uri_response_get_type(): number;

declare function webkit_uri_response_get_uri(response: interop.Pointer | interop.Reference<WebKitURIResponse> | ArrayBufferLike | ArrayBufferView | WebKitURIResponse | null): string | null;

declare function webkit_uri_scheme_request_finish(request: interop.Pointer | interop.Reference<WebKitURISchemeRequest> | ArrayBufferLike | ArrayBufferView | WebKitURISchemeRequest | null, stream: interop.Pointer | interop.Reference<GInputStream> | ArrayBufferLike | ArrayBufferView | GInputStream | null, stream_length: number, content_type: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_uri_scheme_request_finish_error(request: interop.Pointer | interop.Reference<WebKitURISchemeRequest> | ArrayBufferLike | ArrayBufferView | WebKitURISchemeRequest | null, error: interop.Pointer | interop.Reference<GError> | ArrayBufferLike | ArrayBufferView | GError | null): void;

declare function webkit_uri_scheme_request_finish_with_response(request: interop.Pointer | interop.Reference<WebKitURISchemeRequest> | ArrayBufferLike | ArrayBufferView | WebKitURISchemeRequest | null, response: interop.Pointer | interop.Reference<WebKitURISchemeResponse> | ArrayBufferLike | ArrayBufferView | WebKitURISchemeResponse | null): void;

declare function webkit_uri_scheme_request_get_http_body(request: interop.Pointer | interop.Reference<WebKitURISchemeRequest> | ArrayBufferLike | ArrayBufferView | WebKitURISchemeRequest | null): interop.Pointer | interop.Reference<GInputStream> | null;

declare function webkit_uri_scheme_request_get_http_headers(request: interop.Pointer | interop.Reference<WebKitURISchemeRequest> | ArrayBufferLike | ArrayBufferView | WebKitURISchemeRequest | null): interop.Pointer | interop.Reference<SoupMessageHeaders> | null;

declare function webkit_uri_scheme_request_get_http_method(request: interop.Pointer | interop.Reference<WebKitURISchemeRequest> | ArrayBufferLike | ArrayBufferView | WebKitURISchemeRequest | null): string | null;

declare function webkit_uri_scheme_request_get_path(request: interop.Pointer | interop.Reference<WebKitURISchemeRequest> | ArrayBufferLike | ArrayBufferView | WebKitURISchemeRequest | null): string | null;

declare function webkit_uri_scheme_request_get_scheme(request: interop.Pointer | interop.Reference<WebKitURISchemeRequest> | ArrayBufferLike | ArrayBufferView | WebKitURISchemeRequest | null): string | null;

declare function webkit_uri_scheme_request_get_type(): number;

declare function webkit_uri_scheme_request_get_uri(request: interop.Pointer | interop.Reference<WebKitURISchemeRequest> | ArrayBufferLike | ArrayBufferView | WebKitURISchemeRequest | null): string | null;

declare function webkit_uri_scheme_request_get_web_view(request: interop.Pointer | interop.Reference<WebKitURISchemeRequest> | ArrayBufferLike | ArrayBufferView | WebKitURISchemeRequest | null): interop.Pointer | interop.Reference<WebKitWebView> | null;

declare function webkit_uri_scheme_response_get_type(): number;

declare function webkit_uri_scheme_response_new(input_stream: interop.Pointer | interop.Reference<GInputStream> | ArrayBufferLike | ArrayBufferView | GInputStream | null, stream_length: number): interop.Pointer | interop.Reference<WebKitURISchemeResponse> | null;

declare function webkit_uri_scheme_response_set_content_type(response: interop.Pointer | interop.Reference<WebKitURISchemeResponse> | ArrayBufferLike | ArrayBufferView | WebKitURISchemeResponse | null, content_type: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_uri_scheme_response_set_http_headers(response: interop.Pointer | interop.Reference<WebKitURISchemeResponse> | ArrayBufferLike | ArrayBufferView | WebKitURISchemeResponse | null, headers: interop.Pointer | interop.Reference<SoupMessageHeaders> | ArrayBufferLike | ArrayBufferView | SoupMessageHeaders | null): void;

declare function webkit_uri_scheme_response_set_status(response: interop.Pointer | interop.Reference<WebKitURISchemeResponse> | ArrayBufferLike | ArrayBufferView | WebKitURISchemeResponse | null, status_code: number, reason_phrase: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_user_content_filter_error_get_type(): number;

declare function webkit_user_content_filter_error_quark(): number;

declare function webkit_user_content_filter_get_identifier(user_content_filter: interop.Pointer | interop.Reference<WebKitUserContentFilter> | ArrayBufferLike | ArrayBufferView | WebKitUserContentFilter | null): string | null;

declare function webkit_user_content_filter_get_type(): number;

declare function webkit_user_content_filter_ref(user_content_filter: interop.Pointer | interop.Reference<WebKitUserContentFilter> | ArrayBufferLike | ArrayBufferView | WebKitUserContentFilter | null): interop.Pointer | interop.Reference<WebKitUserContentFilter> | null;

declare function webkit_user_content_filter_store_fetch_identifiers(store: interop.Pointer | interop.Reference<WebKitUserContentFilterStore> | ArrayBufferLike | ArrayBufferView | WebKitUserContentFilterStore | null, cancellable: interop.Pointer | interop.Reference<GCancellable> | ArrayBufferLike | ArrayBufferView | GCancellable | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<GObject> | null, p2: interop.Pointer | interop.Reference<GAsyncResult> | null, p3: interop.Pointer | interop.Reference<any> | null) => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_user_content_filter_store_fetch_identifiers_finish(store: interop.Pointer | interop.Reference<WebKitUserContentFilterStore> | ArrayBufferLike | ArrayBufferView | WebKitUserContentFilterStore | null, result: interop.Pointer | interop.Reference<GAsyncResult> | ArrayBufferLike | ArrayBufferView | GAsyncResult | null): interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null;

declare function webkit_user_content_filter_store_get_path(store: interop.Pointer | interop.Reference<WebKitUserContentFilterStore> | ArrayBufferLike | ArrayBufferView | WebKitUserContentFilterStore | null): string | null;

declare function webkit_user_content_filter_store_get_type(): number;

declare function webkit_user_content_filter_store_load(store: interop.Pointer | interop.Reference<WebKitUserContentFilterStore> | ArrayBufferLike | ArrayBufferView | WebKitUserContentFilterStore | null, identifier: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, cancellable: interop.Pointer | interop.Reference<GCancellable> | ArrayBufferLike | ArrayBufferView | GCancellable | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<GObject> | null, p2: interop.Pointer | interop.Reference<GAsyncResult> | null, p3: interop.Pointer | interop.Reference<any> | null) => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_user_content_filter_store_load_finish(store: interop.Pointer | interop.Reference<WebKitUserContentFilterStore> | ArrayBufferLike | ArrayBufferView | WebKitUserContentFilterStore | null, result: interop.Pointer | interop.Reference<GAsyncResult> | ArrayBufferLike | ArrayBufferView | GAsyncResult | null, error: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<WebKitUserContentFilter> | null;

declare function webkit_user_content_filter_store_new(storage_path: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<WebKitUserContentFilterStore> | null;

declare function webkit_user_content_filter_store_remove(store: interop.Pointer | interop.Reference<WebKitUserContentFilterStore> | ArrayBufferLike | ArrayBufferView | WebKitUserContentFilterStore | null, identifier: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, cancellable: interop.Pointer | interop.Reference<GCancellable> | ArrayBufferLike | ArrayBufferView | GCancellable | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<GObject> | null, p2: interop.Pointer | interop.Reference<GAsyncResult> | null, p3: interop.Pointer | interop.Reference<any> | null) => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_user_content_filter_store_remove_finish(store: interop.Pointer | interop.Reference<WebKitUserContentFilterStore> | ArrayBufferLike | ArrayBufferView | WebKitUserContentFilterStore | null, result: interop.Pointer | interop.Reference<GAsyncResult> | ArrayBufferLike | ArrayBufferView | GAsyncResult | null, error: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function webkit_user_content_filter_store_save(store: interop.Pointer | interop.Reference<WebKitUserContentFilterStore> | ArrayBufferLike | ArrayBufferView | WebKitUserContentFilterStore | null, identifier: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, source: interop.Pointer | interop.Reference<GBytes> | ArrayBufferLike | ArrayBufferView | GBytes | null, cancellable: interop.Pointer | interop.Reference<GCancellable> | ArrayBufferLike | ArrayBufferView | GCancellable | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<GObject> | null, p2: interop.Pointer | interop.Reference<GAsyncResult> | null, p3: interop.Pointer | interop.Reference<any> | null) => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_user_content_filter_store_save_finish(store: interop.Pointer | interop.Reference<WebKitUserContentFilterStore> | ArrayBufferLike | ArrayBufferView | WebKitUserContentFilterStore | null, result: interop.Pointer | interop.Reference<GAsyncResult> | ArrayBufferLike | ArrayBufferView | GAsyncResult | null, error: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<WebKitUserContentFilter> | null;

declare function webkit_user_content_filter_store_save_from_file(store: interop.Pointer | interop.Reference<WebKitUserContentFilterStore> | ArrayBufferLike | ArrayBufferView | WebKitUserContentFilterStore | null, identifier: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, file: interop.Pointer | interop.Reference<GFile> | ArrayBufferLike | ArrayBufferView | GFile | null, cancellable: interop.Pointer | interop.Reference<GCancellable> | ArrayBufferLike | ArrayBufferView | GCancellable | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<GObject> | null, p2: interop.Pointer | interop.Reference<GAsyncResult> | null, p3: interop.Pointer | interop.Reference<any> | null) => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_user_content_filter_store_save_from_file_finish(store: interop.Pointer | interop.Reference<WebKitUserContentFilterStore> | ArrayBufferLike | ArrayBufferView | WebKitUserContentFilterStore | null, result: interop.Pointer | interop.Reference<GAsyncResult> | ArrayBufferLike | ArrayBufferView | GAsyncResult | null, error: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<WebKitUserContentFilter> | null;

declare function webkit_user_content_filter_unref(user_content_filter: interop.Pointer | interop.Reference<WebKitUserContentFilter> | ArrayBufferLike | ArrayBufferView | WebKitUserContentFilter | null): void;

declare function webkit_user_content_injected_frames_get_type(): number;

declare function webkit_user_content_manager_add_filter(manager: interop.Pointer | interop.Reference<WebKitUserContentManager> | ArrayBufferLike | ArrayBufferView | WebKitUserContentManager | null, filter: interop.Pointer | interop.Reference<WebKitUserContentFilter> | ArrayBufferLike | ArrayBufferView | WebKitUserContentFilter | null): void;

declare function webkit_user_content_manager_add_script(manager: interop.Pointer | interop.Reference<WebKitUserContentManager> | ArrayBufferLike | ArrayBufferView | WebKitUserContentManager | null, script: interop.Pointer | interop.Reference<WebKitUserScript> | ArrayBufferLike | ArrayBufferView | WebKitUserScript | null): void;

declare function webkit_user_content_manager_add_style_sheet(manager: interop.Pointer | interop.Reference<WebKitUserContentManager> | ArrayBufferLike | ArrayBufferView | WebKitUserContentManager | null, stylesheet: interop.Pointer | interop.Reference<WebKitUserStyleSheet> | ArrayBufferLike | ArrayBufferView | WebKitUserStyleSheet | null): void;

declare function webkit_user_content_manager_get_type(): number;

declare function webkit_user_content_manager_new(): interop.Pointer | interop.Reference<WebKitUserContentManager> | null;

declare function webkit_user_content_manager_register_script_message_handler(manager: interop.Pointer | interop.Reference<WebKitUserContentManager> | ArrayBufferLike | ArrayBufferView | WebKitUserContentManager | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, world_name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

declare function webkit_user_content_manager_register_script_message_handler_with_reply(manager: interop.Pointer | interop.Reference<WebKitUserContentManager> | ArrayBufferLike | ArrayBufferView | WebKitUserContentManager | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, world_name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

declare function webkit_user_content_manager_remove_all_filters(manager: interop.Pointer | interop.Reference<WebKitUserContentManager> | ArrayBufferLike | ArrayBufferView | WebKitUserContentManager | null): void;

declare function webkit_user_content_manager_remove_all_scripts(manager: interop.Pointer | interop.Reference<WebKitUserContentManager> | ArrayBufferLike | ArrayBufferView | WebKitUserContentManager | null): void;

declare function webkit_user_content_manager_remove_all_style_sheets(manager: interop.Pointer | interop.Reference<WebKitUserContentManager> | ArrayBufferLike | ArrayBufferView | WebKitUserContentManager | null): void;

declare function webkit_user_content_manager_remove_filter(manager: interop.Pointer | interop.Reference<WebKitUserContentManager> | ArrayBufferLike | ArrayBufferView | WebKitUserContentManager | null, filter: interop.Pointer | interop.Reference<WebKitUserContentFilter> | ArrayBufferLike | ArrayBufferView | WebKitUserContentFilter | null): void;

declare function webkit_user_content_manager_remove_filter_by_id(manager: interop.Pointer | interop.Reference<WebKitUserContentManager> | ArrayBufferLike | ArrayBufferView | WebKitUserContentManager | null, filter_id: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_user_content_manager_remove_script(manager: interop.Pointer | interop.Reference<WebKitUserContentManager> | ArrayBufferLike | ArrayBufferView | WebKitUserContentManager | null, script: interop.Pointer | interop.Reference<WebKitUserScript> | ArrayBufferLike | ArrayBufferView | WebKitUserScript | null): void;

declare function webkit_user_content_manager_remove_style_sheet(manager: interop.Pointer | interop.Reference<WebKitUserContentManager> | ArrayBufferLike | ArrayBufferView | WebKitUserContentManager | null, stylesheet: interop.Pointer | interop.Reference<WebKitUserStyleSheet> | ArrayBufferLike | ArrayBufferView | WebKitUserStyleSheet | null): void;

declare function webkit_user_content_manager_unregister_script_message_handler(manager: interop.Pointer | interop.Reference<WebKitUserContentManager> | ArrayBufferLike | ArrayBufferView | WebKitUserContentManager | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, world_name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_user_media_permission_is_for_audio_device(request: interop.Pointer | interop.Reference<WebKitUserMediaPermissionRequest> | ArrayBufferLike | ArrayBufferView | WebKitUserMediaPermissionRequest | null): number;

declare function webkit_user_media_permission_is_for_display_device(request: interop.Pointer | interop.Reference<WebKitUserMediaPermissionRequest> | ArrayBufferLike | ArrayBufferView | WebKitUserMediaPermissionRequest | null): number;

declare function webkit_user_media_permission_is_for_video_device(request: interop.Pointer | interop.Reference<WebKitUserMediaPermissionRequest> | ArrayBufferLike | ArrayBufferView | WebKitUserMediaPermissionRequest | null): number;

declare function webkit_user_media_permission_request_get_type(): number;

declare function webkit_user_message_error_get_type(): number;

declare function webkit_user_message_error_quark(): number;

declare function webkit_user_message_get_fd_list(message: interop.Pointer | interop.Reference<WebKitUserMessage> | ArrayBufferLike | ArrayBufferView | WebKitUserMessage | null): interop.Pointer | interop.Reference<GUnixFDList> | null;

declare function webkit_user_message_get_name(message: interop.Pointer | interop.Reference<WebKitUserMessage> | ArrayBufferLike | ArrayBufferView | WebKitUserMessage | null): string | null;

declare function webkit_user_message_get_parameters(message: interop.Pointer | interop.Reference<WebKitUserMessage> | ArrayBufferLike | ArrayBufferView | WebKitUserMessage | null): interop.Pointer | interop.Reference<GVariant> | null;

declare function webkit_user_message_get_type(): number;

declare function webkit_user_message_new(name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, parameters: interop.Pointer | interop.Reference<GVariant> | ArrayBufferLike | ArrayBufferView | GVariant | null): interop.Pointer | interop.Reference<WebKitUserMessage> | null;

declare function webkit_user_message_new_with_fd_list(name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, parameters: interop.Pointer | interop.Reference<GVariant> | ArrayBufferLike | ArrayBufferView | GVariant | null, fd_list: interop.Pointer | interop.Reference<GUnixFDList> | ArrayBufferLike | ArrayBufferView | GUnixFDList | null): interop.Pointer | interop.Reference<WebKitUserMessage> | null;

declare function webkit_user_message_send_reply(message: interop.Pointer | interop.Reference<WebKitUserMessage> | ArrayBufferLike | ArrayBufferView | WebKitUserMessage | null, reply: interop.Pointer | interop.Reference<WebKitUserMessage> | ArrayBufferLike | ArrayBufferView | WebKitUserMessage | null): void;

declare function webkit_user_script_get_type(): number;

declare function webkit_user_script_injection_time_get_type(): number;

declare function webkit_user_script_new(source: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, injected_frames: WebKitUserContentInjectedFrames, injection_time: WebKitUserScriptInjectionTime, allow_list: interop.Pointer | interop.Reference<string | null> | ArrayBufferLike | ArrayBufferView | null, block_list: interop.Pointer | interop.Reference<string | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<WebKitUserScript> | null;

declare function webkit_user_script_new_for_world(source: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, injected_frames: WebKitUserContentInjectedFrames, injection_time: WebKitUserScriptInjectionTime, world_name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, allow_list: interop.Pointer | interop.Reference<string | null> | ArrayBufferLike | ArrayBufferView | null, block_list: interop.Pointer | interop.Reference<string | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<WebKitUserScript> | null;

declare function webkit_user_script_ref(user_script: interop.Pointer | interop.Reference<WebKitUserScript> | ArrayBufferLike | ArrayBufferView | WebKitUserScript | null): interop.Pointer | interop.Reference<WebKitUserScript> | null;

declare function webkit_user_script_unref(user_script: interop.Pointer | interop.Reference<WebKitUserScript> | ArrayBufferLike | ArrayBufferView | WebKitUserScript | null): void;

declare function webkit_user_style_level_get_type(): number;

declare function webkit_user_style_sheet_get_type(): number;

declare function webkit_user_style_sheet_new(source: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, injected_frames: WebKitUserContentInjectedFrames, level: WebKitUserStyleLevel, allow_list: interop.Pointer | interop.Reference<string | null> | ArrayBufferLike | ArrayBufferView | null, block_list: interop.Pointer | interop.Reference<string | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<WebKitUserStyleSheet> | null;

declare function webkit_user_style_sheet_new_for_world(source: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, injected_frames: WebKitUserContentInjectedFrames, level: WebKitUserStyleLevel, world_name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, allow_list: interop.Pointer | interop.Reference<string | null> | ArrayBufferLike | ArrayBufferView | null, block_list: interop.Pointer | interop.Reference<string | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<WebKitUserStyleSheet> | null;

declare function webkit_user_style_sheet_ref(user_style_sheet: interop.Pointer | interop.Reference<WebKitUserStyleSheet> | ArrayBufferLike | ArrayBufferView | WebKitUserStyleSheet | null): interop.Pointer | interop.Reference<WebKitUserStyleSheet> | null;

declare function webkit_user_style_sheet_unref(user_style_sheet: interop.Pointer | interop.Reference<WebKitUserStyleSheet> | ArrayBufferLike | ArrayBufferView | WebKitUserStyleSheet | null): void;

declare function webkit_web_context_add_path_to_sandbox(context: interop.Pointer | interop.Reference<WebKitWebContext> | ArrayBufferLike | ArrayBufferView | WebKitWebContext | null, path: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, read_only: number): void;

declare function webkit_web_context_get_cache_model(context: interop.Pointer | interop.Reference<WebKitWebContext> | ArrayBufferLike | ArrayBufferView | WebKitWebContext | null): WebKitCacheModel;

declare function webkit_web_context_get_default(): interop.Pointer | interop.Reference<WebKitWebContext> | null;

declare function webkit_web_context_get_geolocation_manager(context: interop.Pointer | interop.Reference<WebKitWebContext> | ArrayBufferLike | ArrayBufferView | WebKitWebContext | null): interop.Pointer | interop.Reference<WebKitGeolocationManager> | null;

declare function webkit_web_context_get_network_session_for_automation(context: interop.Pointer | interop.Reference<WebKitWebContext> | ArrayBufferLike | ArrayBufferView | WebKitWebContext | null): interop.Pointer | interop.Reference<WebKitNetworkSession> | null;

declare function webkit_web_context_get_security_manager(context: interop.Pointer | interop.Reference<WebKitWebContext> | ArrayBufferLike | ArrayBufferView | WebKitWebContext | null): interop.Pointer | interop.Reference<WebKitSecurityManager> | null;

declare function webkit_web_context_get_spell_checking_enabled(context: interop.Pointer | interop.Reference<WebKitWebContext> | ArrayBufferLike | ArrayBufferView | WebKitWebContext | null): number;

declare function webkit_web_context_get_spell_checking_languages(context: interop.Pointer | interop.Reference<WebKitWebContext> | ArrayBufferLike | ArrayBufferView | WebKitWebContext | null): interop.Pointer | interop.Reference<string | null> | null;

declare function webkit_web_context_get_time_zone_override(context: interop.Pointer | interop.Reference<WebKitWebContext> | ArrayBufferLike | ArrayBufferView | WebKitWebContext | null): string | null;

declare function webkit_web_context_get_type(): number;

declare function webkit_web_context_initialize_notification_permissions(context: interop.Pointer | interop.Reference<WebKitWebContext> | ArrayBufferLike | ArrayBufferView | WebKitWebContext | null, allowed_origins: interop.Pointer | interop.Reference<GList> | ArrayBufferLike | ArrayBufferView | GList | null, disallowed_origins: interop.Pointer | interop.Reference<GList> | ArrayBufferLike | ArrayBufferView | GList | null): void;

declare function webkit_web_context_is_automation_allowed(context: interop.Pointer | interop.Reference<WebKitWebContext> | ArrayBufferLike | ArrayBufferView | WebKitWebContext | null): number;

declare function webkit_web_context_new(): interop.Pointer | interop.Reference<WebKitWebContext> | null;

declare function webkit_web_context_register_uri_scheme(context: interop.Pointer | interop.Reference<WebKitWebContext> | ArrayBufferLike | ArrayBufferView | WebKitWebContext | null, scheme: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<WebKitURISchemeRequest> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, user_data_destroy_func: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>): void;

declare function webkit_web_context_send_message_to_all_extensions(context: interop.Pointer | interop.Reference<WebKitWebContext> | ArrayBufferLike | ArrayBufferView | WebKitWebContext | null, message: interop.Pointer | interop.Reference<WebKitUserMessage> | ArrayBufferLike | ArrayBufferView | WebKitUserMessage | null): void;

declare function webkit_web_context_set_automation_allowed(context: interop.Pointer | interop.Reference<WebKitWebContext> | ArrayBufferLike | ArrayBufferView | WebKitWebContext | null, allowed: number): void;

declare function webkit_web_context_set_cache_model(context: interop.Pointer | interop.Reference<WebKitWebContext> | ArrayBufferLike | ArrayBufferView | WebKitWebContext | null, cache_model: WebKitCacheModel): void;

declare function webkit_web_context_set_preferred_languages(context: interop.Pointer | interop.Reference<WebKitWebContext> | ArrayBufferLike | ArrayBufferView | WebKitWebContext | null, languages: interop.Pointer | interop.Reference<string | null> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_web_context_set_spell_checking_enabled(context: interop.Pointer | interop.Reference<WebKitWebContext> | ArrayBufferLike | ArrayBufferView | WebKitWebContext | null, enabled: number): void;

declare function webkit_web_context_set_spell_checking_languages(context: interop.Pointer | interop.Reference<WebKitWebContext> | ArrayBufferLike | ArrayBufferView | WebKitWebContext | null, languages: interop.Pointer | interop.Reference<string | null> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_web_context_set_web_process_extensions_directory(context: interop.Pointer | interop.Reference<WebKitWebContext> | ArrayBufferLike | ArrayBufferView | WebKitWebContext | null, directory: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_web_context_set_web_process_extensions_initialization_user_data(context: interop.Pointer | interop.Reference<WebKitWebContext> | ArrayBufferLike | ArrayBufferView | WebKitWebContext | null, user_data: interop.Pointer | interop.Reference<GVariant> | ArrayBufferLike | ArrayBufferView | GVariant | null): void;

declare function webkit_web_extension_error_get_type(): number;

declare function webkit_web_extension_error_quark(): number;

declare function webkit_web_extension_get_action_icon(extension: interop.Pointer | interop.Reference<WebKitWebExtension> | ArrayBufferLike | ArrayBufferView | WebKitWebExtension | null, width: number, height: number): interop.Pointer | interop.Reference<GIcon> | null;

declare function webkit_web_extension_get_all_requested_match_patterns(extension: interop.Pointer | interop.Reference<WebKitWebExtension> | ArrayBufferLike | ArrayBufferView | WebKitWebExtension | null): interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<WebKitWebExtensionMatchPattern> | null> | null;

declare function webkit_web_extension_get_default_locale(extension: interop.Pointer | interop.Reference<WebKitWebExtension> | ArrayBufferLike | ArrayBufferView | WebKitWebExtension | null): string | null;

declare function webkit_web_extension_get_display_action_label(extension: interop.Pointer | interop.Reference<WebKitWebExtension> | ArrayBufferLike | ArrayBufferView | WebKitWebExtension | null): string | null;

declare function webkit_web_extension_get_display_description(extension: interop.Pointer | interop.Reference<WebKitWebExtension> | ArrayBufferLike | ArrayBufferView | WebKitWebExtension | null): string | null;

declare function webkit_web_extension_get_display_name(extension: interop.Pointer | interop.Reference<WebKitWebExtension> | ArrayBufferLike | ArrayBufferView | WebKitWebExtension | null): string | null;

declare function webkit_web_extension_get_display_short_name(extension: interop.Pointer | interop.Reference<WebKitWebExtension> | ArrayBufferLike | ArrayBufferView | WebKitWebExtension | null): string | null;

declare function webkit_web_extension_get_display_version(extension: interop.Pointer | interop.Reference<WebKitWebExtension> | ArrayBufferLike | ArrayBufferView | WebKitWebExtension | null): string | null;

declare function webkit_web_extension_get_has_background_content(extension: interop.Pointer | interop.Reference<WebKitWebExtension> | ArrayBufferLike | ArrayBufferView | WebKitWebExtension | null): number;

declare function webkit_web_extension_get_has_commands(extension: interop.Pointer | interop.Reference<WebKitWebExtension> | ArrayBufferLike | ArrayBufferView | WebKitWebExtension | null): number;

declare function webkit_web_extension_get_has_content_modification_rules(extension: interop.Pointer | interop.Reference<WebKitWebExtension> | ArrayBufferLike | ArrayBufferView | WebKitWebExtension | null): number;

declare function webkit_web_extension_get_has_injected_content(extension: interop.Pointer | interop.Reference<WebKitWebExtension> | ArrayBufferLike | ArrayBufferView | WebKitWebExtension | null): number;

declare function webkit_web_extension_get_has_options_page(extension: interop.Pointer | interop.Reference<WebKitWebExtension> | ArrayBufferLike | ArrayBufferView | WebKitWebExtension | null): number;

declare function webkit_web_extension_get_has_override_new_tab_page(extension: interop.Pointer | interop.Reference<WebKitWebExtension> | ArrayBufferLike | ArrayBufferView | WebKitWebExtension | null): number;

declare function webkit_web_extension_get_has_persistent_background_content(extension: interop.Pointer | interop.Reference<WebKitWebExtension> | ArrayBufferLike | ArrayBufferView | WebKitWebExtension | null): number;

declare function webkit_web_extension_get_icon(extension: interop.Pointer | interop.Reference<WebKitWebExtension> | ArrayBufferLike | ArrayBufferView | WebKitWebExtension | null, width: number, height: number): interop.Pointer | interop.Reference<GIcon> | null;

declare function webkit_web_extension_get_manifest_version(extension: interop.Pointer | interop.Reference<WebKitWebExtension> | ArrayBufferLike | ArrayBufferView | WebKitWebExtension | null): number;

declare function webkit_web_extension_get_optional_permission_match_patterns(extension: interop.Pointer | interop.Reference<WebKitWebExtension> | ArrayBufferLike | ArrayBufferView | WebKitWebExtension | null): interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<WebKitWebExtensionMatchPattern> | null> | null;

declare function webkit_web_extension_get_optional_permissions(extension: interop.Pointer | interop.Reference<WebKitWebExtension> | ArrayBufferLike | ArrayBufferView | WebKitWebExtension | null): interop.Pointer | interop.Reference<string | null> | null;

declare function webkit_web_extension_get_path(extension: interop.Pointer | interop.Reference<WebKitWebExtension> | ArrayBufferLike | ArrayBufferView | WebKitWebExtension | null): string | null;

declare function webkit_web_extension_get_requested_permission_match_patterns(extension: interop.Pointer | interop.Reference<WebKitWebExtension> | ArrayBufferLike | ArrayBufferView | WebKitWebExtension | null): interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<WebKitWebExtensionMatchPattern> | null> | null;

declare function webkit_web_extension_get_requested_permissions(extension: interop.Pointer | interop.Reference<WebKitWebExtension> | ArrayBufferLike | ArrayBufferView | WebKitWebExtension | null): interop.Pointer | interop.Reference<string | null> | null;

declare function webkit_web_extension_get_type(): number;

declare function webkit_web_extension_get_version(extension: interop.Pointer | interop.Reference<WebKitWebExtension> | ArrayBufferLike | ArrayBufferView | WebKitWebExtension | null): string | null;

declare function webkit_web_extension_match_pattern_error_get_type(): number;

declare function webkit_web_extension_match_pattern_error_quark(): number;

declare function webkit_web_extension_match_pattern_get_host(matchPattern: interop.Pointer | interop.Reference<WebKitWebExtensionMatchPattern> | ArrayBufferLike | ArrayBufferView | WebKitWebExtensionMatchPattern | null): string | null;

declare function webkit_web_extension_match_pattern_get_matches_all_hosts(matchPattern: interop.Pointer | interop.Reference<WebKitWebExtensionMatchPattern> | ArrayBufferLike | ArrayBufferView | WebKitWebExtensionMatchPattern | null): number;

declare function webkit_web_extension_match_pattern_get_matches_all_urls(matchPattern: interop.Pointer | interop.Reference<WebKitWebExtensionMatchPattern> | ArrayBufferLike | ArrayBufferView | WebKitWebExtensionMatchPattern | null): number;

declare function webkit_web_extension_match_pattern_get_path(matchPattern: interop.Pointer | interop.Reference<WebKitWebExtensionMatchPattern> | ArrayBufferLike | ArrayBufferView | WebKitWebExtensionMatchPattern | null): string | null;

declare function webkit_web_extension_match_pattern_get_scheme(matchPattern: interop.Pointer | interop.Reference<WebKitWebExtensionMatchPattern> | ArrayBufferLike | ArrayBufferView | WebKitWebExtensionMatchPattern | null): string | null;

declare function webkit_web_extension_match_pattern_get_string(matchPattern: interop.Pointer | interop.Reference<WebKitWebExtensionMatchPattern> | ArrayBufferLike | ArrayBufferView | WebKitWebExtensionMatchPattern | null): string | null;

declare function webkit_web_extension_match_pattern_get_type(): number;

declare function webkit_web_extension_match_pattern_matches_pattern(matchPattern: interop.Pointer | interop.Reference<WebKitWebExtensionMatchPattern> | ArrayBufferLike | ArrayBufferView | WebKitWebExtensionMatchPattern | null, pattern: interop.Pointer | interop.Reference<WebKitWebExtensionMatchPattern> | ArrayBufferLike | ArrayBufferView | WebKitWebExtensionMatchPattern | null, options: WebKitWebExtensionMatchPatternOptions): number;

declare function webkit_web_extension_match_pattern_matches_url(matchPattern: interop.Pointer | interop.Reference<WebKitWebExtensionMatchPattern> | ArrayBufferLike | ArrayBufferView | WebKitWebExtensionMatchPattern | null, url: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, options: WebKitWebExtensionMatchPatternOptions): number;

declare function webkit_web_extension_match_pattern_new_all_hosts_and_schemes(): interop.Pointer | interop.Reference<WebKitWebExtensionMatchPattern> | null;

declare function webkit_web_extension_match_pattern_new_all_urls(): interop.Pointer | interop.Reference<WebKitWebExtensionMatchPattern> | null;

declare function webkit_web_extension_match_pattern_new_with_scheme(scheme: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, host: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, path: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, error: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<WebKitWebExtensionMatchPattern> | null;

declare function webkit_web_extension_match_pattern_new_with_string(string: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, error: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<WebKitWebExtensionMatchPattern> | null;

declare function webkit_web_extension_match_pattern_options_get_type(): number;

declare function webkit_web_extension_match_pattern_ref(matchPattern: interop.Pointer | interop.Reference<WebKitWebExtensionMatchPattern> | ArrayBufferLike | ArrayBufferView | WebKitWebExtensionMatchPattern | null): interop.Pointer | interop.Reference<WebKitWebExtensionMatchPattern> | null;

declare function webkit_web_extension_match_pattern_register_custom_URL_scheme(urlScheme: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_web_extension_match_pattern_register_custom_url_scheme(urlScheme: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_web_extension_match_pattern_unref(matchPattern: interop.Pointer | interop.Reference<WebKitWebExtensionMatchPattern> | ArrayBufferLike | ArrayBufferView | WebKitWebExtensionMatchPattern | null): void;

declare function webkit_web_extension_mode_get_type(): number;

declare function webkit_web_extension_new(extension_path: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, error: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<WebKitWebExtension> | null;

declare function webkit_web_extension_supports_manifest_version(extension: interop.Pointer | interop.Reference<WebKitWebExtension> | ArrayBufferLike | ArrayBufferView | WebKitWebExtension | null, manifest_version: number): number;

declare function webkit_web_inspector_attach(inspector: interop.Pointer | interop.Reference<WebKitWebInspector> | ArrayBufferLike | ArrayBufferView | WebKitWebInspector | null): void;

declare function webkit_web_inspector_close(inspector: interop.Pointer | interop.Reference<WebKitWebInspector> | ArrayBufferLike | ArrayBufferView | WebKitWebInspector | null): void;

declare function webkit_web_inspector_detach(inspector: interop.Pointer | interop.Reference<WebKitWebInspector> | ArrayBufferLike | ArrayBufferView | WebKitWebInspector | null): void;

declare function webkit_web_inspector_get_attached_height(inspector: interop.Pointer | interop.Reference<WebKitWebInspector> | ArrayBufferLike | ArrayBufferView | WebKitWebInspector | null): number;

declare function webkit_web_inspector_get_can_attach(inspector: interop.Pointer | interop.Reference<WebKitWebInspector> | ArrayBufferLike | ArrayBufferView | WebKitWebInspector | null): number;

declare function webkit_web_inspector_get_inspected_uri(inspector: interop.Pointer | interop.Reference<WebKitWebInspector> | ArrayBufferLike | ArrayBufferView | WebKitWebInspector | null): string | null;

declare function webkit_web_inspector_get_type(): number;

declare function webkit_web_inspector_get_web_view(inspector: interop.Pointer | interop.Reference<WebKitWebInspector> | ArrayBufferLike | ArrayBufferView | WebKitWebInspector | null): interop.Pointer | interop.Reference<WebKitWebViewBase> | null;

declare function webkit_web_inspector_is_attached(inspector: interop.Pointer | interop.Reference<WebKitWebInspector> | ArrayBufferLike | ArrayBufferView | WebKitWebInspector | null): number;

declare function webkit_web_inspector_show(inspector: interop.Pointer | interop.Reference<WebKitWebInspector> | ArrayBufferLike | ArrayBufferView | WebKitWebInspector | null): void;

declare function webkit_web_process_termination_reason_get_type(): number;

declare function webkit_web_resource_get_data(resource: interop.Pointer | interop.Reference<WebKitWebResource> | ArrayBufferLike | ArrayBufferView | WebKitWebResource | null, cancellable: interop.Pointer | interop.Reference<GCancellable> | ArrayBufferLike | ArrayBufferView | GCancellable | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<GObject> | null, p2: interop.Pointer | interop.Reference<GAsyncResult> | null, p3: interop.Pointer | interop.Reference<any> | null) => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_web_resource_get_data_finish(resource: interop.Pointer | interop.Reference<WebKitWebResource> | ArrayBufferLike | ArrayBufferView | WebKitWebResource | null, result: interop.Pointer | interop.Reference<GAsyncResult> | ArrayBufferLike | ArrayBufferView | GAsyncResult | null, length: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, error: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

declare function webkit_web_resource_get_response(resource: interop.Pointer | interop.Reference<WebKitWebResource> | ArrayBufferLike | ArrayBufferView | WebKitWebResource | null): interop.Pointer | interop.Reference<WebKitURIResponse> | null;

declare function webkit_web_resource_get_type(): number;

declare function webkit_web_resource_get_uri(resource: interop.Pointer | interop.Reference<WebKitWebResource> | ArrayBufferLike | ArrayBufferView | WebKitWebResource | null): string | null;

declare function webkit_web_view_base_get_type(): number;

declare function webkit_web_view_call_async_javascript_function(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null, body: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, length: number, _arguments: interop.Pointer | interop.Reference<GVariant> | ArrayBufferLike | ArrayBufferView | GVariant | null, world_name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, source_uri: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, cancellable: interop.Pointer | interop.Reference<GCancellable> | ArrayBufferLike | ArrayBufferView | GCancellable | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<GObject> | null, p2: interop.Pointer | interop.Reference<GAsyncResult> | null, p3: interop.Pointer | interop.Reference<any> | null) => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_web_view_call_async_javascript_function_finish(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null, result: interop.Pointer | interop.Reference<GAsyncResult> | ArrayBufferLike | ArrayBufferView | GAsyncResult | null, error: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<JSCValue> | null;

declare function webkit_web_view_can_execute_editing_command(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null, command: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, cancellable: interop.Pointer | interop.Reference<GCancellable> | ArrayBufferLike | ArrayBufferView | GCancellable | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<GObject> | null, p2: interop.Pointer | interop.Reference<GAsyncResult> | null, p3: interop.Pointer | interop.Reference<any> | null) => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_web_view_can_execute_editing_command_finish(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null, result: interop.Pointer | interop.Reference<GAsyncResult> | ArrayBufferLike | ArrayBufferView | GAsyncResult | null, error: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function webkit_web_view_can_go_back(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null): number;

declare function webkit_web_view_can_go_forward(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null): number;

declare function webkit_web_view_can_show_mime_type(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null, mime_type: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

declare function webkit_web_view_download_uri(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null, uri: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<WebKitDownload> | null;

declare function webkit_web_view_evaluate_javascript(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null, script: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, length: number, world_name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, source_uri: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, cancellable: interop.Pointer | interop.Reference<GCancellable> | ArrayBufferLike | ArrayBufferView | GCancellable | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<GObject> | null, p2: interop.Pointer | interop.Reference<GAsyncResult> | null, p3: interop.Pointer | interop.Reference<any> | null) => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_web_view_evaluate_javascript_finish(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null, result: interop.Pointer | interop.Reference<GAsyncResult> | ArrayBufferLike | ArrayBufferView | GAsyncResult | null, error: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<JSCValue> | null;

declare function webkit_web_view_execute_editing_command(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null, command: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_web_view_execute_editing_command_with_argument(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null, command: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, argument: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_web_view_get_automation_presentation_type(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null): WebKitAutomationBrowsingContextPresentation;

declare function webkit_web_view_get_back_forward_list(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null): interop.Pointer | interop.Reference<WebKitBackForwardList> | null;

declare function webkit_web_view_get_background_color(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null, rgba: interop.Pointer | interop.Reference<GdkRGBA> | ArrayBufferLike | ArrayBufferView | GdkRGBA | null): void;

declare function webkit_web_view_get_camera_capture_state(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null): WebKitMediaCaptureState;

declare function webkit_web_view_get_context(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null): interop.Pointer | interop.Reference<WebKitWebContext> | null;

declare function webkit_web_view_get_custom_charset(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null): string | null;

declare function webkit_web_view_get_default_content_security_policy(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null): string | null;

declare function webkit_web_view_get_display_capture_state(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null): WebKitMediaCaptureState;

declare function webkit_web_view_get_editor_state(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null): interop.Pointer | interop.Reference<WebKitEditorState> | null;

declare function webkit_web_view_get_estimated_load_progress(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null): number;

declare function webkit_web_view_get_favicon(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null): interop.Pointer | interop.Reference<GdkTexture> | null;

declare function webkit_web_view_get_find_controller(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null): interop.Pointer | interop.Reference<WebKitFindController> | null;

declare function webkit_web_view_get_input_method_context(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null): interop.Pointer | interop.Reference<WebKitInputMethodContext> | null;

declare function webkit_web_view_get_inspector(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null): interop.Pointer | interop.Reference<WebKitWebInspector> | null;

declare function webkit_web_view_get_is_muted(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null): number;

declare function webkit_web_view_get_is_web_process_responsive(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null): number;

declare function webkit_web_view_get_main_resource(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null): interop.Pointer | interop.Reference<WebKitWebResource> | null;

declare function webkit_web_view_get_microphone_capture_state(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null): WebKitMediaCaptureState;

declare function webkit_web_view_get_network_session(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null): interop.Pointer | interop.Reference<WebKitNetworkSession> | null;

declare function webkit_web_view_get_page_id(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null): number;

declare function webkit_web_view_get_session_state(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null): interop.Pointer | interop.Reference<WebKitWebViewSessionState> | null;

declare function webkit_web_view_get_settings(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null): interop.Pointer | interop.Reference<WebKitSettings> | null;

declare function webkit_web_view_get_snapshot(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null, region: WebKitSnapshotRegion, options: WebKitSnapshotOptions, cancellable: interop.Pointer | interop.Reference<GCancellable> | ArrayBufferLike | ArrayBufferView | GCancellable | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<GObject> | null, p2: interop.Pointer | interop.Reference<GAsyncResult> | null, p3: interop.Pointer | interop.Reference<any> | null) => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_web_view_get_snapshot_finish(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null, result: interop.Pointer | interop.Reference<GAsyncResult> | ArrayBufferLike | ArrayBufferView | GAsyncResult | null, error: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<GdkTexture> | null;

declare function webkit_web_view_get_theme_color(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null, rgba: interop.Pointer | interop.Reference<GdkRGBA> | ArrayBufferLike | ArrayBufferView | GdkRGBA | null): number;

declare function webkit_web_view_get_title(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null): string | null;

declare function webkit_web_view_get_tls_info(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null, certificate: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GTlsCertificate> | null> | ArrayBufferLike | ArrayBufferView | null, errors: interop.Pointer | interop.Reference<GTlsCertificateFlags> | ArrayBufferLike | ArrayBufferView | null): number;

declare function webkit_web_view_get_type(): number;

declare function webkit_web_view_get_uri(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null): string | null;

declare function webkit_web_view_get_user_content_manager(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null): interop.Pointer | interop.Reference<WebKitUserContentManager> | null;

declare function webkit_web_view_get_web_extension_mode(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null): WebKitWebExtensionMode;

declare function webkit_web_view_get_website_policies(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null): interop.Pointer | interop.Reference<WebKitWebsitePolicies> | null;

declare function webkit_web_view_get_window_properties(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null): interop.Pointer | interop.Reference<WebKitWindowProperties> | null;

declare function webkit_web_view_get_zoom_level(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null): number;

declare function webkit_web_view_go_back(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null): void;

declare function webkit_web_view_go_forward(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null): void;

declare function webkit_web_view_go_to_back_forward_list_item(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null, list_item: interop.Pointer | interop.Reference<WebKitBackForwardListItem> | ArrayBufferLike | ArrayBufferView | WebKitBackForwardListItem | null): void;

declare function webkit_web_view_is_controlled_by_automation(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null): number;

declare function webkit_web_view_is_editable(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null): number;

declare function webkit_web_view_is_immersive_mode_enabled(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null): number;

declare function webkit_web_view_is_loading(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null): number;

declare function webkit_web_view_is_playing_audio(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null): number;

declare function webkit_web_view_leave_immersive_mode(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null): void;

declare function webkit_web_view_load_alternate_html(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null, content: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, content_uri: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, base_uri: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_web_view_load_bytes(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null, bytes: interop.Pointer | interop.Reference<GBytes> | ArrayBufferLike | ArrayBufferView | GBytes | null, mime_type: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoding: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, base_uri: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_web_view_load_html(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null, content: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, base_uri: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_web_view_load_plain_text(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null, plain_text: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_web_view_load_request(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null, request: interop.Pointer | interop.Reference<WebKitURIRequest> | ArrayBufferLike | ArrayBufferView | WebKitURIRequest | null): void;

declare function webkit_web_view_load_uri(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null, uri: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_web_view_new(): interop.Pointer | interop.Reference<GtkWidget> | null;

declare function webkit_web_view_reload(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null): void;

declare function webkit_web_view_reload_bypass_cache(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null): void;

declare function webkit_web_view_restore_session_state(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null, state: interop.Pointer | interop.Reference<WebKitWebViewSessionState> | ArrayBufferLike | ArrayBufferView | WebKitWebViewSessionState | null): void;

declare function webkit_web_view_save(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null, save_mode: WebKitSaveMode, cancellable: interop.Pointer | interop.Reference<GCancellable> | ArrayBufferLike | ArrayBufferView | GCancellable | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<GObject> | null, p2: interop.Pointer | interop.Reference<GAsyncResult> | null, p3: interop.Pointer | interop.Reference<any> | null) => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_web_view_save_finish(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null, result: interop.Pointer | interop.Reference<GAsyncResult> | ArrayBufferLike | ArrayBufferView | GAsyncResult | null, error: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<GInputStream> | null;

declare function webkit_web_view_save_to_file(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null, file: interop.Pointer | interop.Reference<GFile> | ArrayBufferLike | ArrayBufferView | GFile | null, save_mode: WebKitSaveMode, cancellable: interop.Pointer | interop.Reference<GCancellable> | ArrayBufferLike | ArrayBufferView | GCancellable | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<GObject> | null, p2: interop.Pointer | interop.Reference<GAsyncResult> | null, p3: interop.Pointer | interop.Reference<any> | null) => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_web_view_save_to_file_finish(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null, result: interop.Pointer | interop.Reference<GAsyncResult> | ArrayBufferLike | ArrayBufferView | GAsyncResult | null, error: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function webkit_web_view_send_message_to_page(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null, message: interop.Pointer | interop.Reference<WebKitUserMessage> | ArrayBufferLike | ArrayBufferView | WebKitUserMessage | null, cancellable: interop.Pointer | interop.Reference<GCancellable> | ArrayBufferLike | ArrayBufferView | GCancellable | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<GObject> | null, p2: interop.Pointer | interop.Reference<GAsyncResult> | null, p3: interop.Pointer | interop.Reference<any> | null) => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_web_view_send_message_to_page_finish(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null, result: interop.Pointer | interop.Reference<GAsyncResult> | ArrayBufferLike | ArrayBufferView | GAsyncResult | null, error: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<WebKitUserMessage> | null;

declare function webkit_web_view_session_state_get_type(): number;

declare function webkit_web_view_session_state_new(data: interop.Pointer | interop.Reference<GBytes> | ArrayBufferLike | ArrayBufferView | GBytes | null): interop.Pointer | interop.Reference<WebKitWebViewSessionState> | null;

declare function webkit_web_view_session_state_ref(state: interop.Pointer | interop.Reference<WebKitWebViewSessionState> | ArrayBufferLike | ArrayBufferView | WebKitWebViewSessionState | null): interop.Pointer | interop.Reference<WebKitWebViewSessionState> | null;

declare function webkit_web_view_session_state_serialize(state: interop.Pointer | interop.Reference<WebKitWebViewSessionState> | ArrayBufferLike | ArrayBufferView | WebKitWebViewSessionState | null): interop.Pointer | interop.Reference<GBytes> | null;

declare function webkit_web_view_session_state_unref(state: interop.Pointer | interop.Reference<WebKitWebViewSessionState> | ArrayBufferLike | ArrayBufferView | WebKitWebViewSessionState | null): void;

declare function webkit_web_view_set_background_color(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null, rgba: interop.Pointer | interop.Reference<GdkRGBA> | ArrayBufferLike | ArrayBufferView | GdkRGBA | null): void;

declare function webkit_web_view_set_camera_capture_state(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null, state: WebKitMediaCaptureState): void;

declare function webkit_web_view_set_cors_allowlist(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null, allowlist: interop.Pointer | interop.Reference<string | null> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_web_view_set_custom_charset(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null, charset: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_web_view_set_display_capture_state(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null, state: WebKitMediaCaptureState): void;

declare function webkit_web_view_set_editable(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null, editable: number): void;

declare function webkit_web_view_set_input_method_context(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null, context: interop.Pointer | interop.Reference<WebKitInputMethodContext> | ArrayBufferLike | ArrayBufferView | WebKitInputMethodContext | null): void;

declare function webkit_web_view_set_is_muted(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null, muted: number): void;

declare function webkit_web_view_set_microphone_capture_state(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null, state: WebKitMediaCaptureState): void;

declare function webkit_web_view_set_settings(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null, settings: interop.Pointer | interop.Reference<WebKitSettings> | ArrayBufferLike | ArrayBufferView | WebKitSettings | null): void;

declare function webkit_web_view_set_zoom_level(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null, zoom_level: number): void;

declare function webkit_web_view_stop_loading(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null): void;

declare function webkit_web_view_terminate_web_process(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null): void;

declare function webkit_web_view_try_close(web_view: interop.Pointer | interop.Reference<WebKitWebView> | ArrayBufferLike | ArrayBufferView | WebKitWebView | null): void;

declare function webkit_website_data_access_permission_request_get_current_domain(request: interop.Pointer | interop.Reference<WebKitWebsiteDataAccessPermissionRequest> | ArrayBufferLike | ArrayBufferView | WebKitWebsiteDataAccessPermissionRequest | null): string | null;

declare function webkit_website_data_access_permission_request_get_requesting_domain(request: interop.Pointer | interop.Reference<WebKitWebsiteDataAccessPermissionRequest> | ArrayBufferLike | ArrayBufferView | WebKitWebsiteDataAccessPermissionRequest | null): string | null;

declare function webkit_website_data_access_permission_request_get_type(): number;

declare function webkit_website_data_get_name(website_data: interop.Pointer | interop.Reference<WebKitWebsiteData> | ArrayBufferLike | ArrayBufferView | WebKitWebsiteData | null): string | null;

declare function webkit_website_data_get_size(website_data: interop.Pointer | interop.Reference<WebKitWebsiteData> | ArrayBufferLike | ArrayBufferView | WebKitWebsiteData | null, types: WebKitWebsiteDataTypes): number;

declare function webkit_website_data_get_type(): number;

declare function webkit_website_data_get_types(website_data: interop.Pointer | interop.Reference<WebKitWebsiteData> | ArrayBufferLike | ArrayBufferView | WebKitWebsiteData | null): WebKitWebsiteDataTypes;

declare function webkit_website_data_manager_clear(manager: interop.Pointer | interop.Reference<WebKitWebsiteDataManager> | ArrayBufferLike | ArrayBufferView | WebKitWebsiteDataManager | null, types: WebKitWebsiteDataTypes, timespan: number, cancellable: interop.Pointer | interop.Reference<GCancellable> | ArrayBufferLike | ArrayBufferView | GCancellable | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<GObject> | null, p2: interop.Pointer | interop.Reference<GAsyncResult> | null, p3: interop.Pointer | interop.Reference<any> | null) => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_website_data_manager_clear_finish(manager: interop.Pointer | interop.Reference<WebKitWebsiteDataManager> | ArrayBufferLike | ArrayBufferView | WebKitWebsiteDataManager | null, result: interop.Pointer | interop.Reference<GAsyncResult> | ArrayBufferLike | ArrayBufferView | GAsyncResult | null, error: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function webkit_website_data_manager_fetch(manager: interop.Pointer | interop.Reference<WebKitWebsiteDataManager> | ArrayBufferLike | ArrayBufferView | WebKitWebsiteDataManager | null, types: WebKitWebsiteDataTypes, cancellable: interop.Pointer | interop.Reference<GCancellable> | ArrayBufferLike | ArrayBufferView | GCancellable | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<GObject> | null, p2: interop.Pointer | interop.Reference<GAsyncResult> | null, p3: interop.Pointer | interop.Reference<any> | null) => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_website_data_manager_fetch_finish(manager: interop.Pointer | interop.Reference<WebKitWebsiteDataManager> | ArrayBufferLike | ArrayBufferView | WebKitWebsiteDataManager | null, result: interop.Pointer | interop.Reference<GAsyncResult> | ArrayBufferLike | ArrayBufferView | GAsyncResult | null, error: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<GList> | null;

declare function webkit_website_data_manager_get_base_cache_directory(manager: interop.Pointer | interop.Reference<WebKitWebsiteDataManager> | ArrayBufferLike | ArrayBufferView | WebKitWebsiteDataManager | null): string | null;

declare function webkit_website_data_manager_get_base_data_directory(manager: interop.Pointer | interop.Reference<WebKitWebsiteDataManager> | ArrayBufferLike | ArrayBufferView | WebKitWebsiteDataManager | null): string | null;

declare function webkit_website_data_manager_get_favicon_database(manager: interop.Pointer | interop.Reference<WebKitWebsiteDataManager> | ArrayBufferLike | ArrayBufferView | WebKitWebsiteDataManager | null): interop.Pointer | interop.Reference<WebKitFaviconDatabase> | null;

declare function webkit_website_data_manager_get_favicons_enabled(manager: interop.Pointer | interop.Reference<WebKitWebsiteDataManager> | ArrayBufferLike | ArrayBufferView | WebKitWebsiteDataManager | null): number;

declare function webkit_website_data_manager_get_itp_summary(manager: interop.Pointer | interop.Reference<WebKitWebsiteDataManager> | ArrayBufferLike | ArrayBufferView | WebKitWebsiteDataManager | null, cancellable: interop.Pointer | interop.Reference<GCancellable> | ArrayBufferLike | ArrayBufferView | GCancellable | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<GObject> | null, p2: interop.Pointer | interop.Reference<GAsyncResult> | null, p3: interop.Pointer | interop.Reference<any> | null) => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_website_data_manager_get_itp_summary_finish(manager: interop.Pointer | interop.Reference<WebKitWebsiteDataManager> | ArrayBufferLike | ArrayBufferView | WebKitWebsiteDataManager | null, result: interop.Pointer | interop.Reference<GAsyncResult> | ArrayBufferLike | ArrayBufferView | GAsyncResult | null, error: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<GList> | null;

declare function webkit_website_data_manager_get_type(): number;

declare function webkit_website_data_manager_is_ephemeral(manager: interop.Pointer | interop.Reference<WebKitWebsiteDataManager> | ArrayBufferLike | ArrayBufferView | WebKitWebsiteDataManager | null): number;

declare function webkit_website_data_manager_remove(manager: interop.Pointer | interop.Reference<WebKitWebsiteDataManager> | ArrayBufferLike | ArrayBufferView | WebKitWebsiteDataManager | null, types: WebKitWebsiteDataTypes, website_data: interop.Pointer | interop.Reference<GList> | ArrayBufferLike | ArrayBufferView | GList | null, cancellable: interop.Pointer | interop.Reference<GCancellable> | ArrayBufferLike | ArrayBufferView | GCancellable | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<GObject> | null, p2: interop.Pointer | interop.Reference<GAsyncResult> | null, p3: interop.Pointer | interop.Reference<any> | null) => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function webkit_website_data_manager_remove_finish(manager: interop.Pointer | interop.Reference<WebKitWebsiteDataManager> | ArrayBufferLike | ArrayBufferView | WebKitWebsiteDataManager | null, result: interop.Pointer | interop.Reference<GAsyncResult> | ArrayBufferLike | ArrayBufferView | GAsyncResult | null, error: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function webkit_website_data_manager_set_favicons_enabled(manager: interop.Pointer | interop.Reference<WebKitWebsiteDataManager> | ArrayBufferLike | ArrayBufferView | WebKitWebsiteDataManager | null, enabled: number): void;

declare function webkit_website_data_ref(website_data: interop.Pointer | interop.Reference<WebKitWebsiteData> | ArrayBufferLike | ArrayBufferView | WebKitWebsiteData | null): interop.Pointer | interop.Reference<WebKitWebsiteData> | null;

declare function webkit_website_data_types_get_type(): number;

declare function webkit_website_data_unref(website_data: interop.Pointer | interop.Reference<WebKitWebsiteData> | ArrayBufferLike | ArrayBufferView | WebKitWebsiteData | null): void;

declare function webkit_website_policies_get_autoplay_policy(policies: interop.Pointer | interop.Reference<WebKitWebsitePolicies> | ArrayBufferLike | ArrayBufferView | WebKitWebsitePolicies | null): WebKitAutoplayPolicy;

declare function webkit_website_policies_get_type(): number;

declare function webkit_website_policies_new(): interop.Pointer | interop.Reference<WebKitWebsitePolicies> | null;

declare function webkit_website_policies_new_with_policies(first_policy_name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ...args: any[]): interop.Pointer | interop.Reference<WebKitWebsitePolicies> | null;

declare function webkit_window_properties_get_fullscreen(window_properties: interop.Pointer | interop.Reference<WebKitWindowProperties> | ArrayBufferLike | ArrayBufferView | WebKitWindowProperties | null): number;

declare function webkit_window_properties_get_geometry(window_properties: interop.Pointer | interop.Reference<WebKitWindowProperties> | ArrayBufferLike | ArrayBufferView | WebKitWindowProperties | null, geometry: interop.Pointer | interop.Reference<cairo_rectangle_int_t> | ArrayBufferLike | ArrayBufferView | cairo_rectangle_int_t | null): void;

declare function webkit_window_properties_get_locationbar_visible(window_properties: interop.Pointer | interop.Reference<WebKitWindowProperties> | ArrayBufferLike | ArrayBufferView | WebKitWindowProperties | null): number;

declare function webkit_window_properties_get_menubar_visible(window_properties: interop.Pointer | interop.Reference<WebKitWindowProperties> | ArrayBufferLike | ArrayBufferView | WebKitWindowProperties | null): number;

declare function webkit_window_properties_get_resizable(window_properties: interop.Pointer | interop.Reference<WebKitWindowProperties> | ArrayBufferLike | ArrayBufferView | WebKitWindowProperties | null): number;

declare function webkit_window_properties_get_scrollbars_visible(window_properties: interop.Pointer | interop.Reference<WebKitWindowProperties> | ArrayBufferLike | ArrayBufferView | WebKitWindowProperties | null): number;

declare function webkit_window_properties_get_statusbar_visible(window_properties: interop.Pointer | interop.Reference<WebKitWindowProperties> | ArrayBufferLike | ArrayBufferView | WebKitWindowProperties | null): number;

declare function webkit_window_properties_get_toolbar_visible(window_properties: interop.Pointer | interop.Reference<WebKitWindowProperties> | ArrayBufferLike | ArrayBufferView | WebKitWindowProperties | null): number;

declare function webkit_window_properties_get_type(): number;

declare function webkit_xr_permission_request_get_consent_optional_features(request: interop.Pointer | interop.Reference<WebKitXRPermissionRequest> | ArrayBufferLike | ArrayBufferView | WebKitXRPermissionRequest | null): WebKitXRSessionFeatures;

declare function webkit_xr_permission_request_get_consent_required_features(request: interop.Pointer | interop.Reference<WebKitXRPermissionRequest> | ArrayBufferLike | ArrayBufferView | WebKitXRPermissionRequest | null): WebKitXRSessionFeatures;

declare function webkit_xr_permission_request_get_granted_features(request: interop.Pointer | interop.Reference<WebKitXRPermissionRequest> | ArrayBufferLike | ArrayBufferView | WebKitXRPermissionRequest | null): WebKitXRSessionFeatures;

declare function webkit_xr_permission_request_get_optional_features_requested(request: interop.Pointer | interop.Reference<WebKitXRPermissionRequest> | ArrayBufferLike | ArrayBufferView | WebKitXRPermissionRequest | null): WebKitXRSessionFeatures;

declare function webkit_xr_permission_request_get_required_features_requested(request: interop.Pointer | interop.Reference<WebKitXRPermissionRequest> | ArrayBufferLike | ArrayBufferView | WebKitXRPermissionRequest | null): WebKitXRSessionFeatures;

declare function webkit_xr_permission_request_get_security_origin(request: interop.Pointer | interop.Reference<WebKitXRPermissionRequest> | ArrayBufferLike | ArrayBufferView | WebKitXRPermissionRequest | null): interop.Pointer | interop.Reference<WebKitSecurityOrigin> | null;

declare function webkit_xr_permission_request_get_session_mode(request: interop.Pointer | interop.Reference<WebKitXRPermissionRequest> | ArrayBufferLike | ArrayBufferView | WebKitXRPermissionRequest | null): WebKitXRSessionMode;

declare function webkit_xr_permission_request_get_type(): number;

declare function webkit_xr_permission_request_set_granted_optional_features(request: interop.Pointer | interop.Reference<WebKitXRPermissionRequest> | ArrayBufferLike | ArrayBufferView | WebKitXRPermissionRequest | null, granted: WebKitXRSessionFeatures): void;

declare function webkit_xr_session_features_get_type(): number;

declare function webkit_xr_session_mode_get_type(): number;

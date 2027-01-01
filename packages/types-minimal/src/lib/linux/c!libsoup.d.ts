
declare const SOUP_COOKIE_MAX_AGE_ONE_DAY: number;

declare const SOUP_COOKIE_MAX_AGE_ONE_HOUR: number;

declare const SOUP_COOKIE_MAX_AGE_ONE_WEEK: number;

declare const SOUP_COOKIE_MAX_AGE_ONE_YEAR: number;

declare const SOUP_FORM_MIME_TYPE_MULTIPART: string;

declare const SOUP_FORM_MIME_TYPE_URLENCODED: string;

declare const SOUP_HSTS_POLICY_MAX_AGE_PAST: number;

declare const SOUP_HTTP_URI_FLAGS: number;

declare const SOUP_MAJOR_VERSION: number;

declare const SOUP_MICRO_VERSION: number;

declare const SOUP_MINOR_VERSION: number;

declare const SOUP_VERSION_MAX_ALLOWED: number;

declare const SOUP_VERSION_MIN_REQUIRED: number;

interface SoupAuth {
	parent_instance: GObject;
}
declare var SoupAuth: interop.StructType<SoupAuth>;

/** Struct tag of {@link SoupAuth}. */
type _SoupAuth = SoupAuth;
declare var _SoupAuth: typeof SoupAuth;

interface SoupAuthClass {
	parent_class: GObjectClass;
	scheme_name: string | null;
	strength: number;
	update: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<SoupAuth> | null, p2: interop.Pointer | interop.Reference<SoupMessage> | null, p3: interop.Pointer | interop.Reference<GHashTable> | null) => number>;
	get_protection_space: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<SoupAuth> | null, p2: interop.Pointer | interop.Reference<GUri> | null) => interop.Pointer | interop.Reference<GSList> | null>;
	authenticate: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<SoupAuth> | null, p2: string | null, p3: string | null) => void>;
	is_authenticated: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<SoupAuth> | null) => number>;
	get_authorization: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<SoupAuth> | null, p2: interop.Pointer | interop.Reference<SoupMessage> | null) => interop.Pointer | interop.Reference<any> | null>;
	is_ready: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<SoupAuth> | null, p2: interop.Pointer | interop.Reference<SoupMessage> | null) => number>;
	can_authenticate: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<SoupAuth> | null) => number>;
	padding: (interop.Pointer | interop.Reference<any> | null)[];
}
declare var SoupAuthClass: interop.StructType<SoupAuthClass>;

/** Struct tag of {@link SoupAuthClass}. */
type _SoupAuthClass = SoupAuthClass;
declare var _SoupAuthClass: typeof SoupAuthClass;

interface SoupAuthDomain {
	parent_instance: GObject;
}
declare var SoupAuthDomain: interop.StructType<SoupAuthDomain>;

/** Struct tag of {@link SoupAuthDomain}. */
type _SoupAuthDomain = SoupAuthDomain;
declare var _SoupAuthDomain: typeof SoupAuthDomain;

interface SoupAuthDomainBasic {
}
declare var SoupAuthDomainBasic: interop.StructType<SoupAuthDomainBasic>;

interface SoupAuthDomainBasicClass {
	parent_class: SoupAuthDomainClass;
}
declare var SoupAuthDomainBasicClass: interop.StructType<SoupAuthDomainBasicClass>;

interface SoupAuthDomainClass {
	parent_class: GObjectClass;
	accepts: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<SoupAuthDomain> | null, p2: interop.Pointer | interop.Reference<SoupServerMessage> | null, p3: string | null) => interop.Pointer | interop.Reference<any> | null>;
	challenge: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<SoupAuthDomain> | null, p2: interop.Pointer | interop.Reference<SoupServerMessage> | null) => interop.Pointer | interop.Reference<any> | null>;
	check_password: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<SoupAuthDomain> | null, p2: interop.Pointer | interop.Reference<SoupServerMessage> | null, p3: string | null, p4: string | null) => number>;
	padding: (interop.Pointer | interop.Reference<any> | null)[];
}
declare var SoupAuthDomainClass: interop.StructType<SoupAuthDomainClass>;

/** Struct tag of {@link SoupAuthDomainClass}. */
type _SoupAuthDomainClass = SoupAuthDomainClass;
declare var _SoupAuthDomainClass: typeof SoupAuthDomainClass;

interface SoupAuthDomainDigest {
}
declare var SoupAuthDomainDigest: interop.StructType<SoupAuthDomainDigest>;

interface SoupAuthDomainDigestClass {
	parent_class: SoupAuthDomainClass;
}
declare var SoupAuthDomainDigestClass: interop.StructType<SoupAuthDomainDigestClass>;

interface SoupAuthManager {
}
declare var SoupAuthManager: interop.StructType<SoupAuthManager>;

interface SoupAuthManagerClass {
	parent_class: GObjectClass;
}
declare var SoupAuthManagerClass: interop.StructType<SoupAuthManagerClass>;

interface SoupCache {
	parent_instance: GObject;
}
declare var SoupCache: interop.StructType<SoupCache>;

/** Struct tag of {@link SoupCache}. */
type _SoupCache = SoupCache;
declare var _SoupCache: typeof SoupCache;

interface SoupCacheClass {
	parent_class: GObjectClass;
	get_cacheability: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<SoupCache> | null, p2: interop.Pointer | interop.Reference<SoupMessage> | null) => SoupCacheability>;
	padding: (interop.Pointer | interop.Reference<any> | null)[];
}
declare var SoupCacheClass: interop.StructType<SoupCacheClass>;

/** Struct tag of {@link SoupCacheClass}. */
type _SoupCacheClass = SoupCacheClass;
declare var _SoupCacheClass: typeof SoupCacheClass;

declare const enum SoupCacheType {

	SINGLE_USER = 0,

	SHARED = 1
}

declare const enum SoupCacheability {

	CACHEABLE = 1,

	UNCACHEABLE = 2,

	INVALIDATES = 4,

	VALIDATES = 8
}

interface SoupContentDecoder {
}
declare var SoupContentDecoder: interop.StructType<SoupContentDecoder>;

interface SoupContentDecoderClass {
	parent_class: GObjectClass;
}
declare var SoupContentDecoderClass: interop.StructType<SoupContentDecoderClass>;

interface SoupContentSniffer {
}
declare var SoupContentSniffer: interop.StructType<SoupContentSniffer>;

interface SoupContentSnifferClass {
	parent_class: GObjectClass;
}
declare var SoupContentSnifferClass: interop.StructType<SoupContentSnifferClass>;

interface SoupCookie {
}
declare var SoupCookie: interop.StructType<SoupCookie>;

interface SoupCookieJar {
	parent_instance: GObject;
}
declare var SoupCookieJar: interop.StructType<SoupCookieJar>;

/** Struct tag of {@link SoupCookieJar}. */
type _SoupCookieJar = SoupCookieJar;
declare var _SoupCookieJar: typeof SoupCookieJar;

declare const enum SoupCookieJarAcceptPolicy {

	ALWAYS = 0,

	NEVER = 1,

	NO_THIRD_PARTY = 2,

	GRANDFATHERED_THIRD_PARTY = 3
}

interface SoupCookieJarClass {
	parent_class: GObjectClass;
	save: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<SoupCookieJar> | null) => void>;
	is_persistent: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<SoupCookieJar> | null) => number>;
	changed: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<SoupCookieJar> | null, p2: interop.Pointer | interop.Reference<SoupCookie> | null, p3: interop.Pointer | interop.Reference<SoupCookie> | null) => void>;
	padding: (interop.Pointer | interop.Reference<any> | null)[];
}
declare var SoupCookieJarClass: interop.StructType<SoupCookieJarClass>;

/** Struct tag of {@link SoupCookieJarClass}. */
type _SoupCookieJarClass = SoupCookieJarClass;
declare var _SoupCookieJarClass: typeof SoupCookieJarClass;

interface SoupCookieJarDB {
}
declare var SoupCookieJarDB: interop.StructType<SoupCookieJarDB>;

interface SoupCookieJarDBClass {
	parent_class: SoupCookieJarClass;
}
declare var SoupCookieJarDBClass: interop.StructType<SoupCookieJarDBClass>;

interface SoupCookieJarText {
}
declare var SoupCookieJarText: interop.StructType<SoupCookieJarText>;

interface SoupCookieJarTextClass {
	parent_class: SoupCookieJarClass;
}
declare var SoupCookieJarTextClass: interop.StructType<SoupCookieJarTextClass>;

declare const enum SoupDateFormat {

	HTTP = 1,

	COOKIE = 2
}

declare const enum SoupEncoding {

	UNRECOGNIZED = 0,

	NONE = 1,

	CONTENT_LENGTH = 2,

	EOF = 3,

	CHUNKED = 4,

	BYTERANGES = 5
}

declare const enum SoupExpectation {

	UNRECOGNIZED = 1,

	CONTINUE = 2
}

interface SoupHSTSEnforcer {
	parent_instance: GObject;
}
declare var SoupHSTSEnforcer: interop.StructType<SoupHSTSEnforcer>;

/** Struct tag of {@link SoupHSTSEnforcer}. */
type _SoupHSTSEnforcer = SoupHSTSEnforcer;
declare var _SoupHSTSEnforcer: typeof SoupHSTSEnforcer;

interface SoupHSTSEnforcerClass {
	parent_class: GObjectClass;
	is_persistent: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<SoupHSTSEnforcer> | null) => number>;
	has_valid_policy: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<SoupHSTSEnforcer> | null, p2: string | null) => number>;
	changed: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<SoupHSTSEnforcer> | null, p2: interop.Pointer | interop.Reference<SoupHSTSPolicy> | null, p3: interop.Pointer | interop.Reference<SoupHSTSPolicy> | null) => void>;
	padding: (interop.Pointer | interop.Reference<any> | null)[];
}
declare var SoupHSTSEnforcerClass: interop.StructType<SoupHSTSEnforcerClass>;

/** Struct tag of {@link SoupHSTSEnforcerClass}. */
type _SoupHSTSEnforcerClass = SoupHSTSEnforcerClass;
declare var _SoupHSTSEnforcerClass: typeof SoupHSTSEnforcerClass;

interface SoupHSTSEnforcerDB {
}
declare var SoupHSTSEnforcerDB: interop.StructType<SoupHSTSEnforcerDB>;

interface SoupHSTSEnforcerDBClass {
	parent_class: SoupHSTSEnforcerClass;
}
declare var SoupHSTSEnforcerDBClass: interop.StructType<SoupHSTSEnforcerDBClass>;

interface SoupHSTSPolicy {
}
declare var SoupHSTSPolicy: interop.StructType<SoupHSTSPolicy>;

declare const enum SoupHTTPVersion {

	HTTP_1_0 = 0,

	HTTP_1_1 = 1,

	HTTP_2_0 = 2
}

interface SoupLogger {
}
declare var SoupLogger: interop.StructType<SoupLogger>;

interface SoupLoggerClass {
	parent_class: GObjectClass;
}
declare var SoupLoggerClass: interop.StructType<SoupLoggerClass>;

declare const enum SoupLoggerLogLevel {

	NONE = 0,

	MINIMAL = 1,

	HEADERS = 2,

	BODY = 3
}

declare const enum SoupMemoryUse {

	STATIC = 0,

	TAKE = 1,

	COPY = 2
}

interface SoupMessage {
}
declare var SoupMessage: interop.StructType<SoupMessage>;

interface SoupMessageBody {
	data: string | null;
	length: number;
}
declare var SoupMessageBody: interop.StructType<SoupMessageBody>;

interface SoupMessageClass {
	parent_class: GObjectClass;
}
declare var SoupMessageClass: interop.StructType<SoupMessageClass>;

declare const enum SoupMessageFlags {

	NO_REDIRECT = 2,

	NEW_CONNECTION = 4,

	IDEMPOTENT = 8,

	DO_NOT_USE_AUTH_CACHE = 16,

	COLLECT_METRICS = 32
}

interface SoupMessageHeaders {
}
declare var SoupMessageHeaders: interop.StructType<SoupMessageHeaders>;

interface SoupMessageHeadersIter {
	dummy: (interop.Pointer | interop.Reference<any> | null)[];
}
declare var SoupMessageHeadersIter: interop.StructType<SoupMessageHeadersIter>;

declare const enum SoupMessageHeadersType {

	REQUEST = 0,

	RESPONSE = 1,

	MULTIPART = 2
}

interface SoupMessageMetrics {
}
declare var SoupMessageMetrics: interop.StructType<SoupMessageMetrics>;

declare const enum SoupMessagePriority {

	VERY_LOW = 0,

	LOW = 1,

	NORMAL = 2,

	HIGH = 3,

	VERY_HIGH = 4
}

interface SoupMultipart {
}
declare var SoupMultipart: interop.StructType<SoupMultipart>;

interface SoupMultipartInputStream {
}
declare var SoupMultipartInputStream: interop.StructType<SoupMultipartInputStream>;

interface SoupMultipartInputStreamClass {
	parent_class: GFilterInputStreamClass;
}
declare var SoupMultipartInputStreamClass: interop.StructType<SoupMultipartInputStreamClass>;

interface SoupRange {
	start: number;
	end: number;
}
declare var SoupRange: interop.StructType<SoupRange>;

declare const enum SoupSameSitePolicy {

	NONE = 0,

	LAX = 1,

	STRICT = 2
}

interface SoupServer {
	parent_instance: GObject;
}
declare var SoupServer: interop.StructType<SoupServer>;

/** Struct tag of {@link SoupServer}. */
type _SoupServer = SoupServer;
declare var _SoupServer: typeof SoupServer;

interface SoupServerClass {
	parent_class: GObjectClass;
	request_started: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<SoupServer> | null, p2: interop.Pointer | interop.Reference<SoupServerMessage> | null) => void>;
	request_read: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<SoupServer> | null, p2: interop.Pointer | interop.Reference<SoupServerMessage> | null) => void>;
	request_finished: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<SoupServer> | null, p2: interop.Pointer | interop.Reference<SoupServerMessage> | null) => void>;
	request_aborted: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<SoupServer> | null, p2: interop.Pointer | interop.Reference<SoupServerMessage> | null) => void>;
	padding: (interop.Pointer | interop.Reference<any> | null)[];
}
declare var SoupServerClass: interop.StructType<SoupServerClass>;

/** Struct tag of {@link SoupServerClass}. */
type _SoupServerClass = SoupServerClass;
declare var _SoupServerClass: typeof SoupServerClass;

declare const enum SoupServerListenOptions {

	HTTPS = 1,

	IPV4_ONLY = 2,

	IPV6_ONLY = 4
}

interface SoupServerMessage {
}
declare var SoupServerMessage: interop.StructType<SoupServerMessage>;

interface SoupServerMessageClass {
	parent_class: GObjectClass;
}
declare var SoupServerMessageClass: interop.StructType<SoupServerMessageClass>;

interface SoupSession {
	parent_instance: GObject;
}
declare var SoupSession: interop.StructType<SoupSession>;

/** Struct tag of {@link SoupSession}. */
type _SoupSession = SoupSession;
declare var _SoupSession: typeof SoupSession;

interface SoupSessionClass {
	parent_class: GObjectClass;
	request_queued: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<SoupSession> | null, p2: interop.Pointer | interop.Reference<SoupMessage> | null) => void>;
	request_unqueued: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<SoupSession> | null, p2: interop.Pointer | interop.Reference<SoupMessage> | null) => void>;
	_soup_reserved1: interop.FunctionReference<() => void>;
	_soup_reserved2: interop.FunctionReference<() => void>;
	_soup_reserved3: interop.FunctionReference<() => void>;
	_soup_reserved4: interop.FunctionReference<() => void>;
	_soup_reserved5: interop.FunctionReference<() => void>;
	_soup_reserved6: interop.FunctionReference<() => void>;
	_soup_reserved7: interop.FunctionReference<() => void>;
	_soup_reserved8: interop.FunctionReference<() => void>;
}
declare var SoupSessionClass: interop.StructType<SoupSessionClass>;

/** Struct tag of {@link SoupSessionClass}. */
type _SoupSessionClass = SoupSessionClass;
declare var _SoupSessionClass: typeof SoupSessionClass;

declare const enum SoupSessionError {

	PARSING = 0,

	ENCODING = 1,

	TOO_MANY_REDIRECTS = 2,

	TOO_MANY_RESTARTS = 3,

	REDIRECT_NO_LOCATION = 4,

	REDIRECT_BAD_URI = 5,

	MESSAGE_ALREADY_IN_QUEUE = 6
}

interface SoupSessionFeature {
}
declare var SoupSessionFeature: interop.StructType<SoupSessionFeature>;

interface SoupSessionFeatureInterface {
}
declare var SoupSessionFeatureInterface: interop.StructType<SoupSessionFeatureInterface>;

declare const enum SoupStatus {

	NONE = 0,

	CONTINUE = 100,

	SWITCHING_PROTOCOLS = 101,

	PROCESSING = 102,

	OK = 200,

	CREATED = 201,

	ACCEPTED = 202,

	NON_AUTHORITATIVE = 203,

	NO_CONTENT = 204,

	RESET_CONTENT = 205,

	PARTIAL_CONTENT = 206,

	MULTI_STATUS = 207,

	MULTIPLE_CHOICES = 300,

	MOVED_PERMANENTLY = 301,

	FOUND = 302,

	MOVED_TEMPORARILY = 302,

	SEE_OTHER = 303,

	NOT_MODIFIED = 304,

	USE_PROXY = 305,

	NOT_APPEARING_IN_THIS_PROTOCOL = 306,

	TEMPORARY_REDIRECT = 307,

	PERMANENT_REDIRECT = 308,

	BAD_REQUEST = 400,

	UNAUTHORIZED = 401,

	PAYMENT_REQUIRED = 402,

	FORBIDDEN = 403,

	NOT_FOUND = 404,

	METHOD_NOT_ALLOWED = 405,

	NOT_ACCEPTABLE = 406,

	PROXY_AUTHENTICATION_REQUIRED = 407,

	PROXY_UNAUTHORIZED = 407,

	REQUEST_TIMEOUT = 408,

	CONFLICT = 409,

	GONE = 410,

	LENGTH_REQUIRED = 411,

	PRECONDITION_FAILED = 412,

	REQUEST_ENTITY_TOO_LARGE = 413,

	REQUEST_URI_TOO_LONG = 414,

	UNSUPPORTED_MEDIA_TYPE = 415,

	REQUESTED_RANGE_NOT_SATISFIABLE = 416,

	INVALID_RANGE = 416,

	EXPECTATION_FAILED = 417,

	MISDIRECTED_REQUEST = 421,

	UNPROCESSABLE_ENTITY = 422,

	LOCKED = 423,

	FAILED_DEPENDENCY = 424,

	INTERNAL_SERVER_ERROR = 500,

	NOT_IMPLEMENTED = 501,

	BAD_GATEWAY = 502,

	SERVICE_UNAVAILABLE = 503,

	GATEWAY_TIMEOUT = 504,

	HTTP_VERSION_NOT_SUPPORTED = 505,

	INSUFFICIENT_STORAGE = 507,

	NOT_EXTENDED = 510
}

declare const enum SoupTLDError {

	INVALID_HOSTNAME = 0,

	IS_IP_ADDRESS = 1,

	NOT_ENOUGH_DOMAINS = 2,

	NO_BASE_DOMAIN = 3,

	NO_PSL_DATA = 4
}

declare const enum SoupURIComponent {

	NONE = 0,

	SCHEME = 1,

	USER = 2,

	PASSWORD = 3,

	AUTH_PARAMS = 4,

	HOST = 5,

	PORT = 6,

	PATH = 7,

	QUERY = 8,

	FRAGMENT = 9
}

declare const enum SoupWebsocketCloseCode {

	NORMAL = 1000,

	GOING_AWAY = 1001,

	PROTOCOL_ERROR = 1002,

	UNSUPPORTED_DATA = 1003,

	NO_STATUS = 1005,

	ABNORMAL = 1006,

	BAD_DATA = 1007,

	POLICY_VIOLATION = 1008,

	TOO_BIG = 1009,

	NO_EXTENSION = 1010,

	SERVER_ERROR = 1011,

	TLS_HANDSHAKE = 1015
}

interface SoupWebsocketConnection {
}
declare var SoupWebsocketConnection: interop.StructType<SoupWebsocketConnection>;

interface SoupWebsocketConnectionClass {
	parent_class: GObjectClass;
}
declare var SoupWebsocketConnectionClass: interop.StructType<SoupWebsocketConnectionClass>;

declare const enum SoupWebsocketConnectionType {

	UNKNOWN = 0,

	CLIENT = 1,

	SERVER = 2
}

declare const enum SoupWebsocketDataType {

	TEXT = 1,

	BINARY = 2
}

declare const enum SoupWebsocketError {

	FAILED = 0,

	NOT_WEBSOCKET = 1,

	BAD_HANDSHAKE = 2,

	BAD_ORIGIN = 3
}

interface SoupWebsocketExtension {
	parent_instance: GObject;
}
declare var SoupWebsocketExtension: interop.StructType<SoupWebsocketExtension>;

/** Struct tag of {@link SoupWebsocketExtension}. */
type _SoupWebsocketExtension = SoupWebsocketExtension;
declare var _SoupWebsocketExtension: typeof SoupWebsocketExtension;

interface SoupWebsocketExtensionClass {
	parent_class: GObjectClass;
	name: string | null;
	configure: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<SoupWebsocketExtension> | null, p2: SoupWebsocketConnectionType, p3: interop.Pointer | interop.Reference<GHashTable> | null, p4: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | null) => number>;
	get_request_params: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<SoupWebsocketExtension> | null) => interop.Pointer | interop.Reference<any> | null>;
	get_response_params: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<SoupWebsocketExtension> | null) => interop.Pointer | interop.Reference<any> | null>;
	process_outgoing_message: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<SoupWebsocketExtension> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<GBytes> | null, p4: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | null) => interop.Pointer | interop.Reference<GBytes> | null>;
	process_incoming_message: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<SoupWebsocketExtension> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<GBytes> | null, p4: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | null) => interop.Pointer | interop.Reference<GBytes> | null>;
	padding: (interop.Pointer | interop.Reference<any> | null)[];
}
declare var SoupWebsocketExtensionClass: interop.StructType<SoupWebsocketExtensionClass>;

/** Struct tag of {@link SoupWebsocketExtensionClass}. */
type _SoupWebsocketExtensionClass = SoupWebsocketExtensionClass;
declare var _SoupWebsocketExtensionClass: typeof SoupWebsocketExtensionClass;

interface SoupWebsocketExtensionDeflate {
}
declare var SoupWebsocketExtensionDeflate: interop.StructType<SoupWebsocketExtensionDeflate>;

interface SoupWebsocketExtensionDeflateClass {
	parent_class: SoupWebsocketExtensionClass;
}
declare var SoupWebsocketExtensionDeflateClass: interop.StructType<SoupWebsocketExtensionDeflateClass>;

interface SoupWebsocketExtensionManager {
}
declare var SoupWebsocketExtensionManager: interop.StructType<SoupWebsocketExtensionManager>;

interface SoupWebsocketExtensionManagerClass {
	parent_class: GObjectClass;
}
declare var SoupWebsocketExtensionManagerClass: interop.StructType<SoupWebsocketExtensionManagerClass>;

declare const enum SoupWebsocketState {

	OPEN = 1,

	CLOSING = 2,

	CLOSED = 3
}

declare var _SOUP_METHOD_CONNECT: interop.Pointer | interop.Reference<any> | null;

declare var _SOUP_METHOD_COPY: interop.Pointer | interop.Reference<any> | null;

declare var _SOUP_METHOD_DELETE: interop.Pointer | interop.Reference<any> | null;

declare var _SOUP_METHOD_GET: interop.Pointer | interop.Reference<any> | null;

declare var _SOUP_METHOD_HEAD: interop.Pointer | interop.Reference<any> | null;

declare var _SOUP_METHOD_LOCK: interop.Pointer | interop.Reference<any> | null;

declare var _SOUP_METHOD_MKCOL: interop.Pointer | interop.Reference<any> | null;

declare var _SOUP_METHOD_MOVE: interop.Pointer | interop.Reference<any> | null;

declare var _SOUP_METHOD_OPTIONS: interop.Pointer | interop.Reference<any> | null;

declare var _SOUP_METHOD_POST: interop.Pointer | interop.Reference<any> | null;

declare var _SOUP_METHOD_PROPFIND: interop.Pointer | interop.Reference<any> | null;

declare var _SOUP_METHOD_PROPPATCH: interop.Pointer | interop.Reference<any> | null;

declare var _SOUP_METHOD_PUT: interop.Pointer | interop.Reference<any> | null;

declare var _SOUP_METHOD_TRACE: interop.Pointer | interop.Reference<any> | null;

declare var _SOUP_METHOD_UNLOCK: interop.Pointer | interop.Reference<any> | null;

declare function soup_auth_authenticate(auth: interop.Pointer | interop.Reference<SoupAuth> | ArrayBufferLike | ArrayBufferView | SoupAuth | null, username: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, password: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function soup_auth_basic_get_type(): number;

declare function soup_auth_can_authenticate(auth: interop.Pointer | interop.Reference<SoupAuth> | ArrayBufferLike | ArrayBufferView | SoupAuth | null): number;

declare function soup_auth_cancel(auth: interop.Pointer | interop.Reference<SoupAuth> | ArrayBufferLike | ArrayBufferView | SoupAuth | null): void;

declare function soup_auth_digest_get_type(): number;

declare function soup_auth_domain_accepts(domain: interop.Pointer | interop.Reference<SoupAuthDomain> | ArrayBufferLike | ArrayBufferView | SoupAuthDomain | null, msg: interop.Pointer | interop.Reference<SoupServerMessage> | ArrayBufferLike | ArrayBufferView | SoupServerMessage | null): interop.Pointer | interop.Reference<any> | null;

declare function soup_auth_domain_add_path(domain: interop.Pointer | interop.Reference<SoupAuthDomain> | ArrayBufferLike | ArrayBufferView | SoupAuthDomain | null, path: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function soup_auth_domain_basic_get_type(): number;

declare function soup_auth_domain_basic_new(optname1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ...args: any[]): interop.Pointer | interop.Reference<SoupAuthDomain> | null;

declare function soup_auth_domain_basic_set_auth_callback(domain: interop.Pointer | interop.Reference<SoupAuthDomain> | ArrayBufferLike | ArrayBufferView | SoupAuthDomain | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<SoupAuthDomain> | null, p2: interop.Pointer | interop.Reference<SoupServerMessage> | null, p3: string | null, p4: string | null, p5: interop.Pointer | interop.Reference<any> | null) => number>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, dnotify: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>): void;

declare function soup_auth_domain_challenge(domain: interop.Pointer | interop.Reference<SoupAuthDomain> | ArrayBufferLike | ArrayBufferView | SoupAuthDomain | null, msg: interop.Pointer | interop.Reference<SoupServerMessage> | ArrayBufferLike | ArrayBufferView | SoupServerMessage | null): void;

declare function soup_auth_domain_check_password(domain: interop.Pointer | interop.Reference<SoupAuthDomain> | ArrayBufferLike | ArrayBufferView | SoupAuthDomain | null, msg: interop.Pointer | interop.Reference<SoupServerMessage> | ArrayBufferLike | ArrayBufferView | SoupServerMessage | null, username: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, password: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

declare function soup_auth_domain_covers(domain: interop.Pointer | interop.Reference<SoupAuthDomain> | ArrayBufferLike | ArrayBufferView | SoupAuthDomain | null, msg: interop.Pointer | interop.Reference<SoupServerMessage> | ArrayBufferLike | ArrayBufferView | SoupServerMessage | null): number;

declare function soup_auth_domain_digest_encode_password(username: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, realm: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, password: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

declare function soup_auth_domain_digest_get_type(): number;

declare function soup_auth_domain_digest_new(optname1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ...args: any[]): interop.Pointer | interop.Reference<SoupAuthDomain> | null;

declare function soup_auth_domain_digest_set_auth_callback(domain: interop.Pointer | interop.Reference<SoupAuthDomain> | ArrayBufferLike | ArrayBufferView | SoupAuthDomain | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<SoupAuthDomain> | null, p2: interop.Pointer | interop.Reference<SoupServerMessage> | null, p3: string | null, p4: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<any> | null>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, dnotify: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>): void;

declare function soup_auth_domain_get_realm(domain: interop.Pointer | interop.Reference<SoupAuthDomain> | ArrayBufferLike | ArrayBufferView | SoupAuthDomain | null): string | null;

declare function soup_auth_domain_get_type(): number;

declare function soup_auth_domain_remove_path(domain: interop.Pointer | interop.Reference<SoupAuthDomain> | ArrayBufferLike | ArrayBufferView | SoupAuthDomain | null, path: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function soup_auth_domain_set_filter(domain: interop.Pointer | interop.Reference<SoupAuthDomain> | ArrayBufferLike | ArrayBufferView | SoupAuthDomain | null, filter: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<SoupAuthDomain> | null, p2: interop.Pointer | interop.Reference<SoupServerMessage> | null, p3: interop.Pointer | interop.Reference<any> | null) => number>, filter_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, dnotify: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>): void;

declare function soup_auth_domain_set_generic_auth_callback(domain: interop.Pointer | interop.Reference<SoupAuthDomain> | ArrayBufferLike | ArrayBufferView | SoupAuthDomain | null, auth_callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<SoupAuthDomain> | null, p2: interop.Pointer | interop.Reference<SoupServerMessage> | null, p3: string | null, p4: interop.Pointer | interop.Reference<any> | null) => number>, auth_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, dnotify: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>): void;

declare function soup_auth_free_protection_space(auth: interop.Pointer | interop.Reference<SoupAuth> | ArrayBufferLike | ArrayBufferView | SoupAuth | null, space: interop.Pointer | interop.Reference<GSList> | ArrayBufferLike | ArrayBufferView | GSList | null): void;

declare function soup_auth_get_authority(auth: interop.Pointer | interop.Reference<SoupAuth> | ArrayBufferLike | ArrayBufferView | SoupAuth | null): string | null;

declare function soup_auth_get_authorization(auth: interop.Pointer | interop.Reference<SoupAuth> | ArrayBufferLike | ArrayBufferView | SoupAuth | null, msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null): interop.Pointer | interop.Reference<any> | null;

declare function soup_auth_get_info(auth: interop.Pointer | interop.Reference<SoupAuth> | ArrayBufferLike | ArrayBufferView | SoupAuth | null): interop.Pointer | interop.Reference<any> | null;

declare function soup_auth_get_protection_space(auth: interop.Pointer | interop.Reference<SoupAuth> | ArrayBufferLike | ArrayBufferView | SoupAuth | null, source_uri: interop.Pointer | interop.Reference<GUri> | ArrayBufferLike | ArrayBufferView | GUri | null): interop.Pointer | interop.Reference<GSList> | null;

declare function soup_auth_get_realm(auth: interop.Pointer | interop.Reference<SoupAuth> | ArrayBufferLike | ArrayBufferView | SoupAuth | null): string | null;

declare function soup_auth_get_scheme_name(auth: interop.Pointer | interop.Reference<SoupAuth> | ArrayBufferLike | ArrayBufferView | SoupAuth | null): string | null;

declare function soup_auth_get_type(): number;

declare function soup_auth_is_authenticated(auth: interop.Pointer | interop.Reference<SoupAuth> | ArrayBufferLike | ArrayBufferView | SoupAuth | null): number;

declare function soup_auth_is_cancelled(auth: interop.Pointer | interop.Reference<SoupAuth> | ArrayBufferLike | ArrayBufferView | SoupAuth | null): number;

declare function soup_auth_is_for_proxy(auth: interop.Pointer | interop.Reference<SoupAuth> | ArrayBufferLike | ArrayBufferView | SoupAuth | null): number;

declare function soup_auth_is_ready(auth: interop.Pointer | interop.Reference<SoupAuth> | ArrayBufferLike | ArrayBufferView | SoupAuth | null, msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null): number;

declare function soup_auth_manager_clear_cached_credentials(manager: interop.Pointer | interop.Reference<SoupAuthManager> | ArrayBufferLike | ArrayBufferView | SoupAuthManager | null): void;

declare function soup_auth_manager_get_type(): number;

declare function soup_auth_manager_use_auth(manager: interop.Pointer | interop.Reference<SoupAuthManager> | ArrayBufferLike | ArrayBufferView | SoupAuthManager | null, uri: interop.Pointer | interop.Reference<GUri> | ArrayBufferLike | ArrayBufferView | GUri | null, auth: interop.Pointer | interop.Reference<SoupAuth> | ArrayBufferLike | ArrayBufferView | SoupAuth | null): void;

declare function soup_auth_negotiate_get_type(): number;

declare function soup_auth_negotiate_supported(): number;

declare function soup_auth_new(type: number, msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null, auth_header: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<SoupAuth> | null;

declare function soup_auth_ntlm_get_type(): number;

declare function soup_auth_update(auth: interop.Pointer | interop.Reference<SoupAuth> | ArrayBufferLike | ArrayBufferView | SoupAuth | null, msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null, auth_header: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

declare function soup_cache_clear(cache: interop.Pointer | interop.Reference<SoupCache> | ArrayBufferLike | ArrayBufferView | SoupCache | null): void;

declare function soup_cache_dump(cache: interop.Pointer | interop.Reference<SoupCache> | ArrayBufferLike | ArrayBufferView | SoupCache | null): void;

declare function soup_cache_flush(cache: interop.Pointer | interop.Reference<SoupCache> | ArrayBufferLike | ArrayBufferView | SoupCache | null): void;

declare function soup_cache_get_max_size(cache: interop.Pointer | interop.Reference<SoupCache> | ArrayBufferLike | ArrayBufferView | SoupCache | null): number;

declare function soup_cache_get_type(): number;

declare function soup_cache_load(cache: interop.Pointer | interop.Reference<SoupCache> | ArrayBufferLike | ArrayBufferView | SoupCache | null): void;

declare function soup_cache_new(cache_dir: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, cache_type: SoupCacheType): interop.Pointer | interop.Reference<SoupCache> | null;

declare function soup_cache_set_max_size(cache: interop.Pointer | interop.Reference<SoupCache> | ArrayBufferLike | ArrayBufferView | SoupCache | null, max_size: number): void;

declare function soup_cache_type_get_type(): number;

declare function soup_cacheability_get_type(): number;

declare function soup_check_version(major: number, minor: number, micro: number): number;

declare function soup_content_decoder_get_type(): number;

declare function soup_content_sniffer_get_type(): number;

declare function soup_content_sniffer_new(): interop.Pointer | interop.Reference<SoupContentSniffer> | null;

declare function soup_content_sniffer_sniff(sniffer: interop.Pointer | interop.Reference<SoupContentSniffer> | ArrayBufferLike | ArrayBufferView | SoupContentSniffer | null, msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null, buffer: interop.Pointer | interop.Reference<GBytes> | ArrayBufferLike | ArrayBufferView | GBytes | null, params: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GHashTable> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

declare function soup_cookie_applies_to_uri(cookie: interop.Pointer | interop.Reference<SoupCookie> | ArrayBufferLike | ArrayBufferView | SoupCookie | null, uri: interop.Pointer | interop.Reference<GUri> | ArrayBufferLike | ArrayBufferView | GUri | null): number;

declare function soup_cookie_copy(cookie: interop.Pointer | interop.Reference<SoupCookie> | ArrayBufferLike | ArrayBufferView | SoupCookie | null): interop.Pointer | interop.Reference<SoupCookie> | null;

declare function soup_cookie_domain_matches(cookie: interop.Pointer | interop.Reference<SoupCookie> | ArrayBufferLike | ArrayBufferView | SoupCookie | null, host: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

declare function soup_cookie_equal(cookie1: interop.Pointer | interop.Reference<SoupCookie> | ArrayBufferLike | ArrayBufferView | SoupCookie | null, cookie2: interop.Pointer | interop.Reference<SoupCookie> | ArrayBufferLike | ArrayBufferView | SoupCookie | null): number;

declare function soup_cookie_free(cookie: interop.Pointer | interop.Reference<SoupCookie> | ArrayBufferLike | ArrayBufferView | SoupCookie | null): void;

declare function soup_cookie_get_domain(cookie: interop.Pointer | interop.Reference<SoupCookie> | ArrayBufferLike | ArrayBufferView | SoupCookie | null): string | null;

declare function soup_cookie_get_expires(cookie: interop.Pointer | interop.Reference<SoupCookie> | ArrayBufferLike | ArrayBufferView | SoupCookie | null): interop.Pointer | interop.Reference<GDateTime> | null;

declare function soup_cookie_get_http_only(cookie: interop.Pointer | interop.Reference<SoupCookie> | ArrayBufferLike | ArrayBufferView | SoupCookie | null): number;

declare function soup_cookie_get_name(cookie: interop.Pointer | interop.Reference<SoupCookie> | ArrayBufferLike | ArrayBufferView | SoupCookie | null): string | null;

declare function soup_cookie_get_path(cookie: interop.Pointer | interop.Reference<SoupCookie> | ArrayBufferLike | ArrayBufferView | SoupCookie | null): string | null;

declare function soup_cookie_get_same_site_policy(cookie: interop.Pointer | interop.Reference<SoupCookie> | ArrayBufferLike | ArrayBufferView | SoupCookie | null): SoupSameSitePolicy;

declare function soup_cookie_get_secure(cookie: interop.Pointer | interop.Reference<SoupCookie> | ArrayBufferLike | ArrayBufferView | SoupCookie | null): number;

declare function soup_cookie_get_type(): number;

declare function soup_cookie_get_value(cookie: interop.Pointer | interop.Reference<SoupCookie> | ArrayBufferLike | ArrayBufferView | SoupCookie | null): string | null;

declare function soup_cookie_jar_accept_policy_get_type(): number;

declare function soup_cookie_jar_add_cookie(jar: interop.Pointer | interop.Reference<SoupCookieJar> | ArrayBufferLike | ArrayBufferView | SoupCookieJar | null, cookie: interop.Pointer | interop.Reference<SoupCookie> | ArrayBufferLike | ArrayBufferView | SoupCookie | null): void;

declare function soup_cookie_jar_add_cookie_full(jar: interop.Pointer | interop.Reference<SoupCookieJar> | ArrayBufferLike | ArrayBufferView | SoupCookieJar | null, cookie: interop.Pointer | interop.Reference<SoupCookie> | ArrayBufferLike | ArrayBufferView | SoupCookie | null, uri: interop.Pointer | interop.Reference<GUri> | ArrayBufferLike | ArrayBufferView | GUri | null, first_party: interop.Pointer | interop.Reference<GUri> | ArrayBufferLike | ArrayBufferView | GUri | null): void;

declare function soup_cookie_jar_add_cookie_with_first_party(jar: interop.Pointer | interop.Reference<SoupCookieJar> | ArrayBufferLike | ArrayBufferView | SoupCookieJar | null, first_party: interop.Pointer | interop.Reference<GUri> | ArrayBufferLike | ArrayBufferView | GUri | null, cookie: interop.Pointer | interop.Reference<SoupCookie> | ArrayBufferLike | ArrayBufferView | SoupCookie | null): void;

declare function soup_cookie_jar_all_cookies(jar: interop.Pointer | interop.Reference<SoupCookieJar> | ArrayBufferLike | ArrayBufferView | SoupCookieJar | null): interop.Pointer | interop.Reference<GSList> | null;

declare function soup_cookie_jar_db_get_type(): number;

declare function soup_cookie_jar_db_new(filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, read_only: number): interop.Pointer | interop.Reference<SoupCookieJar> | null;

declare function soup_cookie_jar_delete_cookie(jar: interop.Pointer | interop.Reference<SoupCookieJar> | ArrayBufferLike | ArrayBufferView | SoupCookieJar | null, cookie: interop.Pointer | interop.Reference<SoupCookie> | ArrayBufferLike | ArrayBufferView | SoupCookie | null): void;

declare function soup_cookie_jar_get_accept_policy(jar: interop.Pointer | interop.Reference<SoupCookieJar> | ArrayBufferLike | ArrayBufferView | SoupCookieJar | null): SoupCookieJarAcceptPolicy;

declare function soup_cookie_jar_get_cookie_list(jar: interop.Pointer | interop.Reference<SoupCookieJar> | ArrayBufferLike | ArrayBufferView | SoupCookieJar | null, uri: interop.Pointer | interop.Reference<GUri> | ArrayBufferLike | ArrayBufferView | GUri | null, for_http: number): interop.Pointer | interop.Reference<GSList> | null;

declare function soup_cookie_jar_get_cookie_list_with_same_site_info(jar: interop.Pointer | interop.Reference<SoupCookieJar> | ArrayBufferLike | ArrayBufferView | SoupCookieJar | null, uri: interop.Pointer | interop.Reference<GUri> | ArrayBufferLike | ArrayBufferView | GUri | null, top_level: interop.Pointer | interop.Reference<GUri> | ArrayBufferLike | ArrayBufferView | GUri | null, site_for_cookies: interop.Pointer | interop.Reference<GUri> | ArrayBufferLike | ArrayBufferView | GUri | null, for_http: number, is_safe_method: number, is_top_level_navigation: number): interop.Pointer | interop.Reference<GSList> | null;

declare function soup_cookie_jar_get_cookies(jar: interop.Pointer | interop.Reference<SoupCookieJar> | ArrayBufferLike | ArrayBufferView | SoupCookieJar | null, uri: interop.Pointer | interop.Reference<GUri> | ArrayBufferLike | ArrayBufferView | GUri | null, for_http: number): interop.Pointer | interop.Reference<any> | null;

declare function soup_cookie_jar_get_type(): number;

declare function soup_cookie_jar_is_persistent(jar: interop.Pointer | interop.Reference<SoupCookieJar> | ArrayBufferLike | ArrayBufferView | SoupCookieJar | null): number;

declare function soup_cookie_jar_new(): interop.Pointer | interop.Reference<SoupCookieJar> | null;

declare function soup_cookie_jar_set_accept_policy(jar: interop.Pointer | interop.Reference<SoupCookieJar> | ArrayBufferLike | ArrayBufferView | SoupCookieJar | null, policy: SoupCookieJarAcceptPolicy): void;

declare function soup_cookie_jar_set_cookie(jar: interop.Pointer | interop.Reference<SoupCookieJar> | ArrayBufferLike | ArrayBufferView | SoupCookieJar | null, uri: interop.Pointer | interop.Reference<GUri> | ArrayBufferLike | ArrayBufferView | GUri | null, cookie: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function soup_cookie_jar_set_cookie_with_first_party(jar: interop.Pointer | interop.Reference<SoupCookieJar> | ArrayBufferLike | ArrayBufferView | SoupCookieJar | null, uri: interop.Pointer | interop.Reference<GUri> | ArrayBufferLike | ArrayBufferView | GUri | null, first_party: interop.Pointer | interop.Reference<GUri> | ArrayBufferLike | ArrayBufferView | GUri | null, cookie: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function soup_cookie_jar_text_get_type(): number;

declare function soup_cookie_jar_text_new(filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, read_only: number): interop.Pointer | interop.Reference<SoupCookieJar> | null;

declare function soup_cookie_new(name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, domain: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, path: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, max_age: number): interop.Pointer | interop.Reference<SoupCookie> | null;

declare function soup_cookie_parse(header: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, origin: interop.Pointer | interop.Reference<GUri> | ArrayBufferLike | ArrayBufferView | GUri | null): interop.Pointer | interop.Reference<SoupCookie> | null;

declare function soup_cookie_set_domain(cookie: interop.Pointer | interop.Reference<SoupCookie> | ArrayBufferLike | ArrayBufferView | SoupCookie | null, domain: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function soup_cookie_set_expires(cookie: interop.Pointer | interop.Reference<SoupCookie> | ArrayBufferLike | ArrayBufferView | SoupCookie | null, expires: interop.Pointer | interop.Reference<GDateTime> | ArrayBufferLike | ArrayBufferView | GDateTime | null): void;

declare function soup_cookie_set_http_only(cookie: interop.Pointer | interop.Reference<SoupCookie> | ArrayBufferLike | ArrayBufferView | SoupCookie | null, http_only: number): void;

declare function soup_cookie_set_max_age(cookie: interop.Pointer | interop.Reference<SoupCookie> | ArrayBufferLike | ArrayBufferView | SoupCookie | null, max_age: number): void;

declare function soup_cookie_set_name(cookie: interop.Pointer | interop.Reference<SoupCookie> | ArrayBufferLike | ArrayBufferView | SoupCookie | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function soup_cookie_set_path(cookie: interop.Pointer | interop.Reference<SoupCookie> | ArrayBufferLike | ArrayBufferView | SoupCookie | null, path: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function soup_cookie_set_same_site_policy(cookie: interop.Pointer | interop.Reference<SoupCookie> | ArrayBufferLike | ArrayBufferView | SoupCookie | null, policy: SoupSameSitePolicy): void;

declare function soup_cookie_set_secure(cookie: interop.Pointer | interop.Reference<SoupCookie> | ArrayBufferLike | ArrayBufferView | SoupCookie | null, secure: number): void;

declare function soup_cookie_set_value(cookie: interop.Pointer | interop.Reference<SoupCookie> | ArrayBufferLike | ArrayBufferView | SoupCookie | null, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function soup_cookie_to_cookie_header(cookie: interop.Pointer | interop.Reference<SoupCookie> | ArrayBufferLike | ArrayBufferView | SoupCookie | null): interop.Pointer | interop.Reference<any> | null;

declare function soup_cookie_to_set_cookie_header(cookie: interop.Pointer | interop.Reference<SoupCookie> | ArrayBufferLike | ArrayBufferView | SoupCookie | null): interop.Pointer | interop.Reference<any> | null;

declare function soup_cookies_free(cookies: interop.Pointer | interop.Reference<GSList> | ArrayBufferLike | ArrayBufferView | GSList | null): void;

declare function soup_cookies_from_request(msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null): interop.Pointer | interop.Reference<GSList> | null;

declare function soup_cookies_from_response(msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null): interop.Pointer | interop.Reference<GSList> | null;

declare function soup_cookies_to_cookie_header(cookies: interop.Pointer | interop.Reference<GSList> | ArrayBufferLike | ArrayBufferView | GSList | null): interop.Pointer | interop.Reference<any> | null;

declare function soup_cookies_to_request(cookies: interop.Pointer | interop.Reference<GSList> | ArrayBufferLike | ArrayBufferView | GSList | null, msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null): void;

declare function soup_cookies_to_response(cookies: interop.Pointer | interop.Reference<GSList> | ArrayBufferLike | ArrayBufferView | GSList | null, msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null): void;

declare function soup_date_format_get_type(): number;

declare function soup_date_time_new_from_http_string(date_string: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<GDateTime> | null;

declare function soup_date_time_to_string(date: interop.Pointer | interop.Reference<GDateTime> | ArrayBufferLike | ArrayBufferView | GDateTime | null, format: SoupDateFormat): interop.Pointer | interop.Reference<any> | null;

declare function soup_encoding_get_type(): number;

declare function soup_expectation_get_type(): number;

declare function soup_form_decode(encoded_form: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<GHashTable> | null;

declare function soup_form_decode_multipart(multipart: interop.Pointer | interop.Reference<SoupMultipart> | ArrayBufferLike | ArrayBufferView | SoupMultipart | null, file_control_name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, filename: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, content_type: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, file: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GBytes> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<GHashTable> | null;

declare function soup_form_encode(first_field: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ...args: any[]): interop.Pointer | interop.Reference<any> | null;

declare function soup_form_encode_datalist(form_data_set: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GData> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

declare function soup_form_encode_hash(form_data_set: interop.Pointer | interop.Reference<GHashTable> | ArrayBufferLike | ArrayBufferView | GHashTable | null): interop.Pointer | interop.Reference<any> | null;

declare function soup_get_major_version(): number;

declare function soup_get_micro_version(): number;

declare function soup_get_minor_version(): number;

declare function soup_header_contains(header: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, token: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

declare function soup_header_free_list(list: interop.Pointer | interop.Reference<GSList> | ArrayBufferLike | ArrayBufferView | GSList | null): void;

declare function soup_header_free_param_list(param_list: interop.Pointer | interop.Reference<GHashTable> | ArrayBufferLike | ArrayBufferView | GHashTable | null): void;

declare function soup_header_g_string_append_param(string: interop.Pointer | interop.Reference<GString> | ArrayBufferLike | ArrayBufferView | GString | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function soup_header_g_string_append_param_quoted(string: interop.Pointer | interop.Reference<GString> | ArrayBufferLike | ArrayBufferView | GString | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function soup_header_parse_list(header: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<GSList> | null;

declare function soup_header_parse_param_list(header: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<GHashTable> | null;

declare function soup_header_parse_param_list_strict(header: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<GHashTable> | null;

declare function soup_header_parse_quality_list(header: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, unacceptable: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GSList> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<GSList> | null;

declare function soup_header_parse_semi_param_list(header: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<GHashTable> | null;

declare function soup_header_parse_semi_param_list_strict(header: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<GHashTable> | null;

declare function soup_headers_parse(str: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number, dest: interop.Pointer | interop.Reference<SoupMessageHeaders> | ArrayBufferLike | ArrayBufferView | SoupMessageHeaders | null): number;

declare function soup_headers_parse_request(str: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number, req_headers: interop.Pointer | interop.Reference<SoupMessageHeaders> | ArrayBufferLike | ArrayBufferView | SoupMessageHeaders | null, req_method: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, req_path: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, ver: interop.Pointer | interop.Reference<SoupHTTPVersion> | ArrayBufferLike | ArrayBufferView | null): number;

declare function soup_headers_parse_response(str: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number, headers: interop.Pointer | interop.Reference<SoupMessageHeaders> | ArrayBufferLike | ArrayBufferView | SoupMessageHeaders | null, ver: interop.Pointer | interop.Reference<SoupHTTPVersion> | ArrayBufferLike | ArrayBufferView | null, status_code: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, reason_phrase: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function soup_headers_parse_status_line(status_line: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ver: interop.Pointer | interop.Reference<SoupHTTPVersion> | ArrayBufferLike | ArrayBufferView | null, status_code: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, reason_phrase: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function soup_hsts_enforcer_db_get_type(): number;

declare function soup_hsts_enforcer_db_new(filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<SoupHSTSEnforcer> | null;

declare function soup_hsts_enforcer_get_domains(hsts_enforcer: interop.Pointer | interop.Reference<SoupHSTSEnforcer> | ArrayBufferLike | ArrayBufferView | SoupHSTSEnforcer | null, session_policies: number): interop.Pointer | interop.Reference<GList> | null;

declare function soup_hsts_enforcer_get_policies(hsts_enforcer: interop.Pointer | interop.Reference<SoupHSTSEnforcer> | ArrayBufferLike | ArrayBufferView | SoupHSTSEnforcer | null, session_policies: number): interop.Pointer | interop.Reference<GList> | null;

declare function soup_hsts_enforcer_get_type(): number;

declare function soup_hsts_enforcer_has_valid_policy(hsts_enforcer: interop.Pointer | interop.Reference<SoupHSTSEnforcer> | ArrayBufferLike | ArrayBufferView | SoupHSTSEnforcer | null, domain: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

declare function soup_hsts_enforcer_is_persistent(hsts_enforcer: interop.Pointer | interop.Reference<SoupHSTSEnforcer> | ArrayBufferLike | ArrayBufferView | SoupHSTSEnforcer | null): number;

declare function soup_hsts_enforcer_new(): interop.Pointer | interop.Reference<SoupHSTSEnforcer> | null;

declare function soup_hsts_enforcer_set_policy(hsts_enforcer: interop.Pointer | interop.Reference<SoupHSTSEnforcer> | ArrayBufferLike | ArrayBufferView | SoupHSTSEnforcer | null, policy: interop.Pointer | interop.Reference<SoupHSTSPolicy> | ArrayBufferLike | ArrayBufferView | SoupHSTSPolicy | null): void;

declare function soup_hsts_enforcer_set_session_policy(hsts_enforcer: interop.Pointer | interop.Reference<SoupHSTSEnforcer> | ArrayBufferLike | ArrayBufferView | SoupHSTSEnforcer | null, domain: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, include_subdomains: number): void;

declare function soup_hsts_policy_copy(policy: interop.Pointer | interop.Reference<SoupHSTSPolicy> | ArrayBufferLike | ArrayBufferView | SoupHSTSPolicy | null): interop.Pointer | interop.Reference<SoupHSTSPolicy> | null;

declare function soup_hsts_policy_equal(policy1: interop.Pointer | interop.Reference<SoupHSTSPolicy> | ArrayBufferLike | ArrayBufferView | SoupHSTSPolicy | null, policy2: interop.Pointer | interop.Reference<SoupHSTSPolicy> | ArrayBufferLike | ArrayBufferView | SoupHSTSPolicy | null): number;

declare function soup_hsts_policy_free(policy: interop.Pointer | interop.Reference<SoupHSTSPolicy> | ArrayBufferLike | ArrayBufferView | SoupHSTSPolicy | null): void;

declare function soup_hsts_policy_get_domain(policy: interop.Pointer | interop.Reference<SoupHSTSPolicy> | ArrayBufferLike | ArrayBufferView | SoupHSTSPolicy | null): string | null;

declare function soup_hsts_policy_get_expires(policy: interop.Pointer | interop.Reference<SoupHSTSPolicy> | ArrayBufferLike | ArrayBufferView | SoupHSTSPolicy | null): interop.Pointer | interop.Reference<GDateTime> | null;

declare function soup_hsts_policy_get_max_age(policy: interop.Pointer | interop.Reference<SoupHSTSPolicy> | ArrayBufferLike | ArrayBufferView | SoupHSTSPolicy | null): number;

declare function soup_hsts_policy_get_type(): number;

declare function soup_hsts_policy_includes_subdomains(policy: interop.Pointer | interop.Reference<SoupHSTSPolicy> | ArrayBufferLike | ArrayBufferView | SoupHSTSPolicy | null): number;

declare function soup_hsts_policy_is_expired(policy: interop.Pointer | interop.Reference<SoupHSTSPolicy> | ArrayBufferLike | ArrayBufferView | SoupHSTSPolicy | null): number;

declare function soup_hsts_policy_is_session_policy(policy: interop.Pointer | interop.Reference<SoupHSTSPolicy> | ArrayBufferLike | ArrayBufferView | SoupHSTSPolicy | null): number;

declare function soup_hsts_policy_new(domain: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, max_age: number, include_subdomains: number): interop.Pointer | interop.Reference<SoupHSTSPolicy> | null;

declare function soup_hsts_policy_new_from_response(msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null): interop.Pointer | interop.Reference<SoupHSTSPolicy> | null;

declare function soup_hsts_policy_new_full(domain: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, max_age: number, expires: interop.Pointer | interop.Reference<GDateTime> | ArrayBufferLike | ArrayBufferView | GDateTime | null, include_subdomains: number): interop.Pointer | interop.Reference<SoupHSTSPolicy> | null;

declare function soup_hsts_policy_new_session_policy(domain: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, include_subdomains: number): interop.Pointer | interop.Reference<SoupHSTSPolicy> | null;

declare function soup_http_version_get_type(): number;

declare function soup_logger_get_max_body_size(logger: interop.Pointer | interop.Reference<SoupLogger> | ArrayBufferLike | ArrayBufferView | SoupLogger | null): number;

declare function soup_logger_get_type(): number;

declare function soup_logger_log_level_get_type(): number;

declare function soup_logger_new(level: SoupLoggerLogLevel): interop.Pointer | interop.Reference<SoupLogger> | null;

declare function soup_logger_set_max_body_size(logger: interop.Pointer | interop.Reference<SoupLogger> | ArrayBufferLike | ArrayBufferView | SoupLogger | null, max_body_size: number): void;

declare function soup_logger_set_printer(logger: interop.Pointer | interop.Reference<SoupLogger> | ArrayBufferLike | ArrayBufferView | SoupLogger | null, printer: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<SoupLogger> | null, p2: SoupLoggerLogLevel, p3: number, p4: string | null, p5: interop.Pointer | interop.Reference<any> | null) => void>, printer_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, destroy: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>): void;

declare function soup_logger_set_request_filter(logger: interop.Pointer | interop.Reference<SoupLogger> | ArrayBufferLike | ArrayBufferView | SoupLogger | null, request_filter: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<SoupLogger> | null, p2: interop.Pointer | interop.Reference<SoupMessage> | null, p3: interop.Pointer | interop.Reference<any> | null) => SoupLoggerLogLevel>, filter_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, destroy: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>): void;

declare function soup_logger_set_response_filter(logger: interop.Pointer | interop.Reference<SoupLogger> | ArrayBufferLike | ArrayBufferView | SoupLogger | null, response_filter: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<SoupLogger> | null, p2: interop.Pointer | interop.Reference<SoupMessage> | null, p3: interop.Pointer | interop.Reference<any> | null) => SoupLoggerLogLevel>, filter_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, destroy: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>): void;

declare function soup_memory_use_get_type(): number;

declare function soup_message_add_flags(msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null, flags: SoupMessageFlags): void;

declare function soup_message_add_header_handler(msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null, signal: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, header: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callback: interop.FunctionReference<() => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

declare function soup_message_add_status_code_handler(msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null, signal: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, status_code: number, callback: interop.FunctionReference<() => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

declare function soup_message_body_append(body: interop.Pointer | interop.Reference<SoupMessageBody> | ArrayBufferLike | ArrayBufferView | SoupMessageBody | null, use: SoupMemoryUse, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, length: number): void;

declare function soup_message_body_append_bytes(body: interop.Pointer | interop.Reference<SoupMessageBody> | ArrayBufferLike | ArrayBufferView | SoupMessageBody | null, buffer: interop.Pointer | interop.Reference<GBytes> | ArrayBufferLike | ArrayBufferView | GBytes | null): void;

declare function soup_message_body_append_take(body: interop.Pointer | interop.Reference<SoupMessageBody> | ArrayBufferLike | ArrayBufferView | SoupMessageBody | null, data: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, length: number): void;

declare function soup_message_body_complete(body: interop.Pointer | interop.Reference<SoupMessageBody> | ArrayBufferLike | ArrayBufferView | SoupMessageBody | null): void;

declare function soup_message_body_flatten(body: interop.Pointer | interop.Reference<SoupMessageBody> | ArrayBufferLike | ArrayBufferView | SoupMessageBody | null): interop.Pointer | interop.Reference<GBytes> | null;

declare function soup_message_body_get_accumulate(body: interop.Pointer | interop.Reference<SoupMessageBody> | ArrayBufferLike | ArrayBufferView | SoupMessageBody | null): number;

declare function soup_message_body_get_chunk(body: interop.Pointer | interop.Reference<SoupMessageBody> | ArrayBufferLike | ArrayBufferView | SoupMessageBody | null, offset: number): interop.Pointer | interop.Reference<GBytes> | null;

declare function soup_message_body_get_type(): number;

declare function soup_message_body_got_chunk(body: interop.Pointer | interop.Reference<SoupMessageBody> | ArrayBufferLike | ArrayBufferView | SoupMessageBody | null, chunk: interop.Pointer | interop.Reference<GBytes> | ArrayBufferLike | ArrayBufferView | GBytes | null): void;

declare function soup_message_body_new(): interop.Pointer | interop.Reference<SoupMessageBody> | null;

declare function soup_message_body_ref(body: interop.Pointer | interop.Reference<SoupMessageBody> | ArrayBufferLike | ArrayBufferView | SoupMessageBody | null): interop.Pointer | interop.Reference<SoupMessageBody> | null;

declare function soup_message_body_set_accumulate(body: interop.Pointer | interop.Reference<SoupMessageBody> | ArrayBufferLike | ArrayBufferView | SoupMessageBody | null, accumulate: number): void;

declare function soup_message_body_truncate(body: interop.Pointer | interop.Reference<SoupMessageBody> | ArrayBufferLike | ArrayBufferView | SoupMessageBody | null): void;

declare function soup_message_body_unref(body: interop.Pointer | interop.Reference<SoupMessageBody> | ArrayBufferLike | ArrayBufferView | SoupMessageBody | null): void;

declare function soup_message_body_wrote_chunk(body: interop.Pointer | interop.Reference<SoupMessageBody> | ArrayBufferLike | ArrayBufferView | SoupMessageBody | null, chunk: interop.Pointer | interop.Reference<GBytes> | ArrayBufferLike | ArrayBufferView | GBytes | null): void;

declare function soup_message_disable_feature(msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null, feature_type: number): void;

declare function soup_message_flags_get_type(): number;

declare function soup_message_get_connection_id(msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null): number;

declare function soup_message_get_first_party(msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null): interop.Pointer | interop.Reference<GUri> | null;

declare function soup_message_get_flags(msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null): SoupMessageFlags;

declare function soup_message_get_force_http1(msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null): number;

declare function soup_message_get_http_version(msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null): SoupHTTPVersion;

declare function soup_message_get_is_options_ping(msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null): number;

declare function soup_message_get_is_top_level_navigation(msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null): number;

declare function soup_message_get_method(msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null): string | null;

declare function soup_message_get_metrics(msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null): interop.Pointer | interop.Reference<SoupMessageMetrics> | null;

declare function soup_message_get_priority(msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null): SoupMessagePriority;

declare function soup_message_get_reason_phrase(msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null): string | null;

declare function soup_message_get_remote_address(msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null): interop.Pointer | interop.Reference<GSocketAddress> | null;

declare function soup_message_get_request_headers(msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null): interop.Pointer | interop.Reference<SoupMessageHeaders> | null;

declare function soup_message_get_response_headers(msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null): interop.Pointer | interop.Reference<SoupMessageHeaders> | null;

declare function soup_message_get_site_for_cookies(msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null): interop.Pointer | interop.Reference<GUri> | null;

declare function soup_message_get_status(msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null): SoupStatus;

declare function soup_message_get_tls_ciphersuite_name(msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null): string | null;

declare function soup_message_get_tls_peer_certificate(msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null): interop.Pointer | interop.Reference<GTlsCertificate> | null;

declare function soup_message_get_tls_peer_certificate_errors(msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null): GTlsCertificateFlags;

declare function soup_message_get_tls_protocol_version(msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null): GTlsProtocolVersion;

declare function soup_message_get_type(): number;

declare function soup_message_get_uri(msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null): interop.Pointer | interop.Reference<GUri> | null;

declare function soup_message_headers_append(hdrs: interop.Pointer | interop.Reference<SoupMessageHeaders> | ArrayBufferLike | ArrayBufferView | SoupMessageHeaders | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function soup_message_headers_clean_connection_headers(hdrs: interop.Pointer | interop.Reference<SoupMessageHeaders> | ArrayBufferLike | ArrayBufferView | SoupMessageHeaders | null): void;

declare function soup_message_headers_clear(hdrs: interop.Pointer | interop.Reference<SoupMessageHeaders> | ArrayBufferLike | ArrayBufferView | SoupMessageHeaders | null): void;

declare function soup_message_headers_foreach(hdrs: interop.Pointer | interop.Reference<SoupMessageHeaders> | ArrayBufferLike | ArrayBufferView | SoupMessageHeaders | null, func: interop.FunctionReference<(p1: string | null, p2: string | null, p3: interop.Pointer | interop.Reference<any> | null) => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function soup_message_headers_free_ranges(hdrs: interop.Pointer | interop.Reference<SoupMessageHeaders> | ArrayBufferLike | ArrayBufferView | SoupMessageHeaders | null, ranges: interop.Pointer | interop.Reference<SoupRange> | ArrayBufferLike | ArrayBufferView | SoupRange | null): void;

declare function soup_message_headers_get_content_disposition(hdrs: interop.Pointer | interop.Reference<SoupMessageHeaders> | ArrayBufferLike | ArrayBufferView | SoupMessageHeaders | null, disposition: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, params: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GHashTable> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function soup_message_headers_get_content_length(hdrs: interop.Pointer | interop.Reference<SoupMessageHeaders> | ArrayBufferLike | ArrayBufferView | SoupMessageHeaders | null): number;

declare function soup_message_headers_get_content_range(hdrs: interop.Pointer | interop.Reference<SoupMessageHeaders> | ArrayBufferLike | ArrayBufferView | SoupMessageHeaders | null, start: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, end: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, total_length: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function soup_message_headers_get_content_type(hdrs: interop.Pointer | interop.Reference<SoupMessageHeaders> | ArrayBufferLike | ArrayBufferView | SoupMessageHeaders | null, params: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GHashTable> | null> | ArrayBufferLike | ArrayBufferView | null): string | null;

declare function soup_message_headers_get_encoding(hdrs: interop.Pointer | interop.Reference<SoupMessageHeaders> | ArrayBufferLike | ArrayBufferView | SoupMessageHeaders | null): SoupEncoding;

declare function soup_message_headers_get_expectations(hdrs: interop.Pointer | interop.Reference<SoupMessageHeaders> | ArrayBufferLike | ArrayBufferView | SoupMessageHeaders | null): SoupExpectation;

declare function soup_message_headers_get_headers_type(hdrs: interop.Pointer | interop.Reference<SoupMessageHeaders> | ArrayBufferLike | ArrayBufferView | SoupMessageHeaders | null): SoupMessageHeadersType;

declare function soup_message_headers_get_list(hdrs: interop.Pointer | interop.Reference<SoupMessageHeaders> | ArrayBufferLike | ArrayBufferView | SoupMessageHeaders | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): string | null;

declare function soup_message_headers_get_one(hdrs: interop.Pointer | interop.Reference<SoupMessageHeaders> | ArrayBufferLike | ArrayBufferView | SoupMessageHeaders | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): string | null;

declare function soup_message_headers_get_ranges(hdrs: interop.Pointer | interop.Reference<SoupMessageHeaders> | ArrayBufferLike | ArrayBufferView | SoupMessageHeaders | null, total_length: number, ranges: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<SoupRange> | null> | ArrayBufferLike | ArrayBufferView | null, length: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

declare function soup_message_headers_get_type(): number;

declare function soup_message_headers_header_contains(hdrs: interop.Pointer | interop.Reference<SoupMessageHeaders> | ArrayBufferLike | ArrayBufferView | SoupMessageHeaders | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, token: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

declare function soup_message_headers_header_equals(hdrs: interop.Pointer | interop.Reference<SoupMessageHeaders> | ArrayBufferLike | ArrayBufferView | SoupMessageHeaders | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

declare function soup_message_headers_iter_init(iter: interop.Pointer | interop.Reference<SoupMessageHeadersIter> | ArrayBufferLike | ArrayBufferView | SoupMessageHeadersIter | null, hdrs: interop.Pointer | interop.Reference<SoupMessageHeaders> | ArrayBufferLike | ArrayBufferView | SoupMessageHeaders | null): void;

declare function soup_message_headers_iter_next(iter: interop.Pointer | interop.Reference<SoupMessageHeadersIter> | ArrayBufferLike | ArrayBufferView | SoupMessageHeadersIter | null, name: interop.Pointer | interop.Reference<string | null> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<string | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function soup_message_headers_new(type: SoupMessageHeadersType): interop.Pointer | interop.Reference<SoupMessageHeaders> | null;

declare function soup_message_headers_ref(hdrs: interop.Pointer | interop.Reference<SoupMessageHeaders> | ArrayBufferLike | ArrayBufferView | SoupMessageHeaders | null): interop.Pointer | interop.Reference<SoupMessageHeaders> | null;

declare function soup_message_headers_remove(hdrs: interop.Pointer | interop.Reference<SoupMessageHeaders> | ArrayBufferLike | ArrayBufferView | SoupMessageHeaders | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function soup_message_headers_replace(hdrs: interop.Pointer | interop.Reference<SoupMessageHeaders> | ArrayBufferLike | ArrayBufferView | SoupMessageHeaders | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function soup_message_headers_set_content_disposition(hdrs: interop.Pointer | interop.Reference<SoupMessageHeaders> | ArrayBufferLike | ArrayBufferView | SoupMessageHeaders | null, disposition: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, params: interop.Pointer | interop.Reference<GHashTable> | ArrayBufferLike | ArrayBufferView | GHashTable | null): void;

declare function soup_message_headers_set_content_length(hdrs: interop.Pointer | interop.Reference<SoupMessageHeaders> | ArrayBufferLike | ArrayBufferView | SoupMessageHeaders | null, content_length: number): void;

declare function soup_message_headers_set_content_range(hdrs: interop.Pointer | interop.Reference<SoupMessageHeaders> | ArrayBufferLike | ArrayBufferView | SoupMessageHeaders | null, start: number, end: number, total_length: number): void;

declare function soup_message_headers_set_content_type(hdrs: interop.Pointer | interop.Reference<SoupMessageHeaders> | ArrayBufferLike | ArrayBufferView | SoupMessageHeaders | null, content_type: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, params: interop.Pointer | interop.Reference<GHashTable> | ArrayBufferLike | ArrayBufferView | GHashTable | null): void;

declare function soup_message_headers_set_encoding(hdrs: interop.Pointer | interop.Reference<SoupMessageHeaders> | ArrayBufferLike | ArrayBufferView | SoupMessageHeaders | null, encoding: SoupEncoding): void;

declare function soup_message_headers_set_expectations(hdrs: interop.Pointer | interop.Reference<SoupMessageHeaders> | ArrayBufferLike | ArrayBufferView | SoupMessageHeaders | null, expectations: SoupExpectation): void;

declare function soup_message_headers_set_range(hdrs: interop.Pointer | interop.Reference<SoupMessageHeaders> | ArrayBufferLike | ArrayBufferView | SoupMessageHeaders | null, start: number, end: number): void;

declare function soup_message_headers_set_ranges(hdrs: interop.Pointer | interop.Reference<SoupMessageHeaders> | ArrayBufferLike | ArrayBufferView | SoupMessageHeaders | null, ranges: interop.Pointer | interop.Reference<SoupRange> | ArrayBufferLike | ArrayBufferView | SoupRange | null, length: number): void;

declare function soup_message_headers_type_get_type(): number;

declare function soup_message_headers_unref(hdrs: interop.Pointer | interop.Reference<SoupMessageHeaders> | ArrayBufferLike | ArrayBufferView | SoupMessageHeaders | null): void;

declare function soup_message_is_feature_disabled(msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null, feature_type: number): number;

declare function soup_message_is_keepalive(msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null): number;

declare function soup_message_metrics_copy(metrics: interop.Pointer | interop.Reference<SoupMessageMetrics> | ArrayBufferLike | ArrayBufferView | SoupMessageMetrics | null): interop.Pointer | interop.Reference<SoupMessageMetrics> | null;

declare function soup_message_metrics_free(metrics: interop.Pointer | interop.Reference<SoupMessageMetrics> | ArrayBufferLike | ArrayBufferView | SoupMessageMetrics | null): void;

declare function soup_message_metrics_get_connect_end(metrics: interop.Pointer | interop.Reference<SoupMessageMetrics> | ArrayBufferLike | ArrayBufferView | SoupMessageMetrics | null): number;

declare function soup_message_metrics_get_connect_start(metrics: interop.Pointer | interop.Reference<SoupMessageMetrics> | ArrayBufferLike | ArrayBufferView | SoupMessageMetrics | null): number;

declare function soup_message_metrics_get_dns_end(metrics: interop.Pointer | interop.Reference<SoupMessageMetrics> | ArrayBufferLike | ArrayBufferView | SoupMessageMetrics | null): number;

declare function soup_message_metrics_get_dns_start(metrics: interop.Pointer | interop.Reference<SoupMessageMetrics> | ArrayBufferLike | ArrayBufferView | SoupMessageMetrics | null): number;

declare function soup_message_metrics_get_fetch_start(metrics: interop.Pointer | interop.Reference<SoupMessageMetrics> | ArrayBufferLike | ArrayBufferView | SoupMessageMetrics | null): number;

declare function soup_message_metrics_get_request_body_bytes_sent(metrics: interop.Pointer | interop.Reference<SoupMessageMetrics> | ArrayBufferLike | ArrayBufferView | SoupMessageMetrics | null): number;

declare function soup_message_metrics_get_request_body_size(metrics: interop.Pointer | interop.Reference<SoupMessageMetrics> | ArrayBufferLike | ArrayBufferView | SoupMessageMetrics | null): number;

declare function soup_message_metrics_get_request_header_bytes_sent(metrics: interop.Pointer | interop.Reference<SoupMessageMetrics> | ArrayBufferLike | ArrayBufferView | SoupMessageMetrics | null): number;

declare function soup_message_metrics_get_request_start(metrics: interop.Pointer | interop.Reference<SoupMessageMetrics> | ArrayBufferLike | ArrayBufferView | SoupMessageMetrics | null): number;

declare function soup_message_metrics_get_response_body_bytes_received(metrics: interop.Pointer | interop.Reference<SoupMessageMetrics> | ArrayBufferLike | ArrayBufferView | SoupMessageMetrics | null): number;

declare function soup_message_metrics_get_response_body_size(metrics: interop.Pointer | interop.Reference<SoupMessageMetrics> | ArrayBufferLike | ArrayBufferView | SoupMessageMetrics | null): number;

declare function soup_message_metrics_get_response_end(metrics: interop.Pointer | interop.Reference<SoupMessageMetrics> | ArrayBufferLike | ArrayBufferView | SoupMessageMetrics | null): number;

declare function soup_message_metrics_get_response_header_bytes_received(metrics: interop.Pointer | interop.Reference<SoupMessageMetrics> | ArrayBufferLike | ArrayBufferView | SoupMessageMetrics | null): number;

declare function soup_message_metrics_get_response_start(metrics: interop.Pointer | interop.Reference<SoupMessageMetrics> | ArrayBufferLike | ArrayBufferView | SoupMessageMetrics | null): number;

declare function soup_message_metrics_get_tls_start(metrics: interop.Pointer | interop.Reference<SoupMessageMetrics> | ArrayBufferLike | ArrayBufferView | SoupMessageMetrics | null): number;

declare function soup_message_metrics_get_type(): number;

declare function soup_message_new(method: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, uri_string: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<SoupMessage> | null;

declare function soup_message_new_from_encoded_form(method: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, uri_string: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoded_form: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<SoupMessage> | null;

declare function soup_message_new_from_multipart(uri_string: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, multipart: interop.Pointer | interop.Reference<SoupMultipart> | ArrayBufferLike | ArrayBufferView | SoupMultipart | null): interop.Pointer | interop.Reference<SoupMessage> | null;

declare function soup_message_new_from_uri(method: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, uri: interop.Pointer | interop.Reference<GUri> | ArrayBufferLike | ArrayBufferView | GUri | null): interop.Pointer | interop.Reference<SoupMessage> | null;

declare function soup_message_new_options_ping(base_uri: interop.Pointer | interop.Reference<GUri> | ArrayBufferLike | ArrayBufferView | GUri | null): interop.Pointer | interop.Reference<SoupMessage> | null;

declare function soup_message_priority_get_type(): number;

declare function soup_message_query_flags(msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null, flags: SoupMessageFlags): number;

declare function soup_message_remove_flags(msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null, flags: SoupMessageFlags): void;

declare function soup_message_set_first_party(msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null, first_party: interop.Pointer | interop.Reference<GUri> | ArrayBufferLike | ArrayBufferView | GUri | null): void;

declare function soup_message_set_flags(msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null, flags: SoupMessageFlags): void;

declare function soup_message_set_force_http1(msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null, value: number): void;

declare function soup_message_set_is_options_ping(msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null, is_options_ping: number): void;

declare function soup_message_set_is_top_level_navigation(msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null, is_top_level_navigation: number): void;

declare function soup_message_set_method(msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null, method: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function soup_message_set_priority(msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null, priority: SoupMessagePriority): void;

declare function soup_message_set_request_body(msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null, content_type: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, stream: interop.Pointer | interop.Reference<GInputStream> | ArrayBufferLike | ArrayBufferView | GInputStream | null, content_length: number): void;

declare function soup_message_set_request_body_from_bytes(msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null, content_type: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, bytes: interop.Pointer | interop.Reference<GBytes> | ArrayBufferLike | ArrayBufferView | GBytes | null): void;

declare function soup_message_set_site_for_cookies(msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null, site_for_cookies: interop.Pointer | interop.Reference<GUri> | ArrayBufferLike | ArrayBufferView | GUri | null): void;

declare function soup_message_set_tls_client_certificate(msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null, certificate: interop.Pointer | interop.Reference<GTlsCertificate> | ArrayBufferLike | ArrayBufferView | GTlsCertificate | null): void;

declare function soup_message_set_uri(msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null, uri: interop.Pointer | interop.Reference<GUri> | ArrayBufferLike | ArrayBufferView | GUri | null): void;

declare function soup_message_tls_client_certificate_password_request_complete(msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null): void;

declare function soup_multipart_append_form_file(multipart: interop.Pointer | interop.Reference<SoupMultipart> | ArrayBufferLike | ArrayBufferView | SoupMultipart | null, control_name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, content_type: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, body: interop.Pointer | interop.Reference<GBytes> | ArrayBufferLike | ArrayBufferView | GBytes | null): void;

declare function soup_multipart_append_form_string(multipart: interop.Pointer | interop.Reference<SoupMultipart> | ArrayBufferLike | ArrayBufferView | SoupMultipart | null, control_name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, data: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function soup_multipart_append_part(multipart: interop.Pointer | interop.Reference<SoupMultipart> | ArrayBufferLike | ArrayBufferView | SoupMultipart | null, headers: interop.Pointer | interop.Reference<SoupMessageHeaders> | ArrayBufferLike | ArrayBufferView | SoupMessageHeaders | null, body: interop.Pointer | interop.Reference<GBytes> | ArrayBufferLike | ArrayBufferView | GBytes | null): void;

declare function soup_multipart_free(multipart: interop.Pointer | interop.Reference<SoupMultipart> | ArrayBufferLike | ArrayBufferView | SoupMultipart | null): void;

declare function soup_multipart_get_length(multipart: interop.Pointer | interop.Reference<SoupMultipart> | ArrayBufferLike | ArrayBufferView | SoupMultipart | null): number;

declare function soup_multipart_get_part(multipart: interop.Pointer | interop.Reference<SoupMultipart> | ArrayBufferLike | ArrayBufferView | SoupMultipart | null, part: number, headers: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<SoupMessageHeaders> | null> | ArrayBufferLike | ArrayBufferView | null, body: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GBytes> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function soup_multipart_get_type(): number;

declare function soup_multipart_input_stream_get_headers(multipart: interop.Pointer | interop.Reference<SoupMultipartInputStream> | ArrayBufferLike | ArrayBufferView | SoupMultipartInputStream | null): interop.Pointer | interop.Reference<SoupMessageHeaders> | null;

declare function soup_multipart_input_stream_get_type(): number;

declare function soup_multipart_input_stream_new(msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null, base_stream: interop.Pointer | interop.Reference<GInputStream> | ArrayBufferLike | ArrayBufferView | GInputStream | null): interop.Pointer | interop.Reference<SoupMultipartInputStream> | null;

declare function soup_multipart_input_stream_next_part(multipart: interop.Pointer | interop.Reference<SoupMultipartInputStream> | ArrayBufferLike | ArrayBufferView | SoupMultipartInputStream | null, cancellable: interop.Pointer | interop.Reference<GCancellable> | ArrayBufferLike | ArrayBufferView | GCancellable | null, error: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<GInputStream> | null;

declare function soup_multipart_input_stream_next_part_async(multipart: interop.Pointer | interop.Reference<SoupMultipartInputStream> | ArrayBufferLike | ArrayBufferView | SoupMultipartInputStream | null, io_priority: number, cancellable: interop.Pointer | interop.Reference<GCancellable> | ArrayBufferLike | ArrayBufferView | GCancellable | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<GObject> | null, p2: interop.Pointer | interop.Reference<GAsyncResult> | null, p3: interop.Pointer | interop.Reference<any> | null) => void>, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function soup_multipart_input_stream_next_part_finish(multipart: interop.Pointer | interop.Reference<SoupMultipartInputStream> | ArrayBufferLike | ArrayBufferView | SoupMultipartInputStream | null, result: interop.Pointer | interop.Reference<GAsyncResult> | ArrayBufferLike | ArrayBufferView | GAsyncResult | null, error: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<GInputStream> | null;

declare function soup_multipart_new(mime_type: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<SoupMultipart> | null;

declare function soup_multipart_new_from_message(headers: interop.Pointer | interop.Reference<SoupMessageHeaders> | ArrayBufferLike | ArrayBufferView | SoupMessageHeaders | null, body: interop.Pointer | interop.Reference<GBytes> | ArrayBufferLike | ArrayBufferView | GBytes | null): interop.Pointer | interop.Reference<SoupMultipart> | null;

declare function soup_multipart_to_message(multipart: interop.Pointer | interop.Reference<SoupMultipart> | ArrayBufferLike | ArrayBufferView | SoupMultipart | null, dest_headers: interop.Pointer | interop.Reference<SoupMessageHeaders> | ArrayBufferLike | ArrayBufferView | SoupMessageHeaders | null, dest_body: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GBytes> | null> | ArrayBufferLike | ArrayBufferView | null): void;

declare function soup_same_site_policy_get_type(): number;

declare function soup_server_accept_iostream(server: interop.Pointer | interop.Reference<SoupServer> | ArrayBufferLike | ArrayBufferView | SoupServer | null, stream: interop.Pointer | interop.Reference<GIOStream> | ArrayBufferLike | ArrayBufferView | GIOStream | null, local_addr: interop.Pointer | interop.Reference<GSocketAddress> | ArrayBufferLike | ArrayBufferView | GSocketAddress | null, remote_addr: interop.Pointer | interop.Reference<GSocketAddress> | ArrayBufferLike | ArrayBufferView | GSocketAddress | null, error: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function soup_server_add_auth_domain(server: interop.Pointer | interop.Reference<SoupServer> | ArrayBufferLike | ArrayBufferView | SoupServer | null, auth_domain: interop.Pointer | interop.Reference<SoupAuthDomain> | ArrayBufferLike | ArrayBufferView | SoupAuthDomain | null): void;

declare function soup_server_add_early_handler(server: interop.Pointer | interop.Reference<SoupServer> | ArrayBufferLike | ArrayBufferView | SoupServer | null, path: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<SoupServer> | null, p2: interop.Pointer | interop.Reference<SoupServerMessage> | null, p3: string | null, p4: interop.Pointer | interop.Reference<GHashTable> | null, p5: interop.Pointer | interop.Reference<any> | null) => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, destroy: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>): void;

declare function soup_server_add_handler(server: interop.Pointer | interop.Reference<SoupServer> | ArrayBufferLike | ArrayBufferView | SoupServer | null, path: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<SoupServer> | null, p2: interop.Pointer | interop.Reference<SoupServerMessage> | null, p3: string | null, p4: interop.Pointer | interop.Reference<GHashTable> | null, p5: interop.Pointer | interop.Reference<any> | null) => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, destroy: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>): void;

declare function soup_server_add_websocket_extension(server: interop.Pointer | interop.Reference<SoupServer> | ArrayBufferLike | ArrayBufferView | SoupServer | null, extension_type: number): void;

declare function soup_server_add_websocket_handler(server: interop.Pointer | interop.Reference<SoupServer> | ArrayBufferLike | ArrayBufferView | SoupServer | null, path: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, origin: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, protocols: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<SoupServer> | null, p2: interop.Pointer | interop.Reference<SoupServerMessage> | null, p3: string | null, p4: interop.Pointer | interop.Reference<SoupWebsocketConnection> | null, p5: interop.Pointer | interop.Reference<any> | null) => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, destroy: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>): void;

declare function soup_server_disconnect(server: interop.Pointer | interop.Reference<SoupServer> | ArrayBufferLike | ArrayBufferView | SoupServer | null): void;

declare function soup_server_get_listeners(server: interop.Pointer | interop.Reference<SoupServer> | ArrayBufferLike | ArrayBufferView | SoupServer | null): interop.Pointer | interop.Reference<GSList> | null;

declare function soup_server_get_tls_auth_mode(server: interop.Pointer | interop.Reference<SoupServer> | ArrayBufferLike | ArrayBufferView | SoupServer | null): GTlsAuthenticationMode;

declare function soup_server_get_tls_certificate(server: interop.Pointer | interop.Reference<SoupServer> | ArrayBufferLike | ArrayBufferView | SoupServer | null): interop.Pointer | interop.Reference<GTlsCertificate> | null;

declare function soup_server_get_tls_database(server: interop.Pointer | interop.Reference<SoupServer> | ArrayBufferLike | ArrayBufferView | SoupServer | null): interop.Pointer | interop.Reference<GTlsDatabase> | null;

declare function soup_server_get_type(): number;

declare function soup_server_get_uris(server: interop.Pointer | interop.Reference<SoupServer> | ArrayBufferLike | ArrayBufferView | SoupServer | null): interop.Pointer | interop.Reference<GSList> | null;

declare function soup_server_is_https(server: interop.Pointer | interop.Reference<SoupServer> | ArrayBufferLike | ArrayBufferView | SoupServer | null): number;

declare function soup_server_listen(server: interop.Pointer | interop.Reference<SoupServer> | ArrayBufferLike | ArrayBufferView | SoupServer | null, address: interop.Pointer | interop.Reference<GSocketAddress> | ArrayBufferLike | ArrayBufferView | GSocketAddress | null, options: SoupServerListenOptions, error: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function soup_server_listen_all(server: interop.Pointer | interop.Reference<SoupServer> | ArrayBufferLike | ArrayBufferView | SoupServer | null, port: number, options: SoupServerListenOptions, error: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function soup_server_listen_local(server: interop.Pointer | interop.Reference<SoupServer> | ArrayBufferLike | ArrayBufferView | SoupServer | null, port: number, options: SoupServerListenOptions, error: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function soup_server_listen_options_get_type(): number;

declare function soup_server_listen_socket(server: interop.Pointer | interop.Reference<SoupServer> | ArrayBufferLike | ArrayBufferView | SoupServer | null, socket: interop.Pointer | interop.Reference<GSocket> | ArrayBufferLike | ArrayBufferView | GSocket | null, options: SoupServerListenOptions, error: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function soup_server_message_get_http_version(msg: interop.Pointer | interop.Reference<SoupServerMessage> | ArrayBufferLike | ArrayBufferView | SoupServerMessage | null): SoupHTTPVersion;

declare function soup_server_message_get_local_address(msg: interop.Pointer | interop.Reference<SoupServerMessage> | ArrayBufferLike | ArrayBufferView | SoupServerMessage | null): interop.Pointer | interop.Reference<GSocketAddress> | null;

declare function soup_server_message_get_method(msg: interop.Pointer | interop.Reference<SoupServerMessage> | ArrayBufferLike | ArrayBufferView | SoupServerMessage | null): string | null;

declare function soup_server_message_get_reason_phrase(msg: interop.Pointer | interop.Reference<SoupServerMessage> | ArrayBufferLike | ArrayBufferView | SoupServerMessage | null): string | null;

declare function soup_server_message_get_remote_address(msg: interop.Pointer | interop.Reference<SoupServerMessage> | ArrayBufferLike | ArrayBufferView | SoupServerMessage | null): interop.Pointer | interop.Reference<GSocketAddress> | null;

declare function soup_server_message_get_remote_host(msg: interop.Pointer | interop.Reference<SoupServerMessage> | ArrayBufferLike | ArrayBufferView | SoupServerMessage | null): string | null;

declare function soup_server_message_get_request_body(msg: interop.Pointer | interop.Reference<SoupServerMessage> | ArrayBufferLike | ArrayBufferView | SoupServerMessage | null): interop.Pointer | interop.Reference<SoupMessageBody> | null;

declare function soup_server_message_get_request_headers(msg: interop.Pointer | interop.Reference<SoupServerMessage> | ArrayBufferLike | ArrayBufferView | SoupServerMessage | null): interop.Pointer | interop.Reference<SoupMessageHeaders> | null;

declare function soup_server_message_get_response_body(msg: interop.Pointer | interop.Reference<SoupServerMessage> | ArrayBufferLike | ArrayBufferView | SoupServerMessage | null): interop.Pointer | interop.Reference<SoupMessageBody> | null;

declare function soup_server_message_get_response_headers(msg: interop.Pointer | interop.Reference<SoupServerMessage> | ArrayBufferLike | ArrayBufferView | SoupServerMessage | null): interop.Pointer | interop.Reference<SoupMessageHeaders> | null;

declare function soup_server_message_get_socket(msg: interop.Pointer | interop.Reference<SoupServerMessage> | ArrayBufferLike | ArrayBufferView | SoupServerMessage | null): interop.Pointer | interop.Reference<GSocket> | null;

declare function soup_server_message_get_status(msg: interop.Pointer | interop.Reference<SoupServerMessage> | ArrayBufferLike | ArrayBufferView | SoupServerMessage | null): number;

declare function soup_server_message_get_tls_peer_certificate(msg: interop.Pointer | interop.Reference<SoupServerMessage> | ArrayBufferLike | ArrayBufferView | SoupServerMessage | null): interop.Pointer | interop.Reference<GTlsCertificate> | null;

declare function soup_server_message_get_tls_peer_certificate_errors(msg: interop.Pointer | interop.Reference<SoupServerMessage> | ArrayBufferLike | ArrayBufferView | SoupServerMessage | null): GTlsCertificateFlags;

declare function soup_server_message_get_type(): number;

declare function soup_server_message_get_uri(msg: interop.Pointer | interop.Reference<SoupServerMessage> | ArrayBufferLike | ArrayBufferView | SoupServerMessage | null): interop.Pointer | interop.Reference<GUri> | null;

declare function soup_server_message_is_options_ping(msg: interop.Pointer | interop.Reference<SoupServerMessage> | ArrayBufferLike | ArrayBufferView | SoupServerMessage | null): number;

declare function soup_server_message_pause(msg: interop.Pointer | interop.Reference<SoupServerMessage> | ArrayBufferLike | ArrayBufferView | SoupServerMessage | null): void;

declare function soup_server_message_set_http_version(msg: interop.Pointer | interop.Reference<SoupServerMessage> | ArrayBufferLike | ArrayBufferView | SoupServerMessage | null, version: SoupHTTPVersion): void;

declare function soup_server_message_set_redirect(msg: interop.Pointer | interop.Reference<SoupServerMessage> | ArrayBufferLike | ArrayBufferView | SoupServerMessage | null, status_code: number, redirect_uri: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function soup_server_message_set_response(msg: interop.Pointer | interop.Reference<SoupServerMessage> | ArrayBufferLike | ArrayBufferView | SoupServerMessage | null, content_type: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, resp_use: SoupMemoryUse, resp_body: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, resp_length: number): void;

declare function soup_server_message_set_status(msg: interop.Pointer | interop.Reference<SoupServerMessage> | ArrayBufferLike | ArrayBufferView | SoupServerMessage | null, status_code: number, reason_phrase: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function soup_server_message_steal_connection(msg: interop.Pointer | interop.Reference<SoupServerMessage> | ArrayBufferLike | ArrayBufferView | SoupServerMessage | null): interop.Pointer | interop.Reference<GIOStream> | null;

declare function soup_server_message_unpause(msg: interop.Pointer | interop.Reference<SoupServerMessage> | ArrayBufferLike | ArrayBufferView | SoupServerMessage | null): void;

declare function soup_server_new(optname1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ...args: any[]): interop.Pointer | interop.Reference<SoupServer> | null;

declare function soup_server_pause_message(server: interop.Pointer | interop.Reference<SoupServer> | ArrayBufferLike | ArrayBufferView | SoupServer | null, msg: interop.Pointer | interop.Reference<SoupServerMessage> | ArrayBufferLike | ArrayBufferView | SoupServerMessage | null): void;

declare function soup_server_remove_auth_domain(server: interop.Pointer | interop.Reference<SoupServer> | ArrayBufferLike | ArrayBufferView | SoupServer | null, auth_domain: interop.Pointer | interop.Reference<SoupAuthDomain> | ArrayBufferLike | ArrayBufferView | SoupAuthDomain | null): void;

declare function soup_server_remove_handler(server: interop.Pointer | interop.Reference<SoupServer> | ArrayBufferLike | ArrayBufferView | SoupServer | null, path: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function soup_server_remove_websocket_extension(server: interop.Pointer | interop.Reference<SoupServer> | ArrayBufferLike | ArrayBufferView | SoupServer | null, extension_type: number): void;

declare function soup_server_set_tls_auth_mode(server: interop.Pointer | interop.Reference<SoupServer> | ArrayBufferLike | ArrayBufferView | SoupServer | null, mode: GTlsAuthenticationMode): void;

declare function soup_server_set_tls_certificate(server: interop.Pointer | interop.Reference<SoupServer> | ArrayBufferLike | ArrayBufferView | SoupServer | null, certificate: interop.Pointer | interop.Reference<GTlsCertificate> | ArrayBufferLike | ArrayBufferView | GTlsCertificate | null): void;

declare function soup_server_set_tls_database(server: interop.Pointer | interop.Reference<SoupServer> | ArrayBufferLike | ArrayBufferView | SoupServer | null, tls_database: interop.Pointer | interop.Reference<GTlsDatabase> | ArrayBufferLike | ArrayBufferView | GTlsDatabase | null): void;

declare function soup_server_unpause_message(server: interop.Pointer | interop.Reference<SoupServer> | ArrayBufferLike | ArrayBufferView | SoupServer | null, msg: interop.Pointer | interop.Reference<SoupServerMessage> | ArrayBufferLike | ArrayBufferView | SoupServerMessage | null): void;

declare function soup_session_abort(session: interop.Pointer | interop.Reference<SoupSession> | ArrayBufferLike | ArrayBufferView | SoupSession | null): void;

declare function soup_session_add_feature(session: interop.Pointer | interop.Reference<SoupSession> | ArrayBufferLike | ArrayBufferView | SoupSession | null, feature: interop.Pointer | interop.Reference<SoupSessionFeature> | ArrayBufferLike | ArrayBufferView | SoupSessionFeature | null): void;

declare function soup_session_add_feature_by_type(session: interop.Pointer | interop.Reference<SoupSession> | ArrayBufferLike | ArrayBufferView | SoupSession | null, feature_type: number): void;

declare function soup_session_error_get_type(): number;

declare function soup_session_error_quark(): number;

declare function soup_session_feature_get_type(): number;

declare function soup_session_get_accept_language(session: interop.Pointer | interop.Reference<SoupSession> | ArrayBufferLike | ArrayBufferView | SoupSession | null): string | null;

declare function soup_session_get_accept_language_auto(session: interop.Pointer | interop.Reference<SoupSession> | ArrayBufferLike | ArrayBufferView | SoupSession | null): number;

declare function soup_session_get_async_result_message(session: interop.Pointer | interop.Reference<SoupSession> | ArrayBufferLike | ArrayBufferView | SoupSession | null, result: interop.Pointer | interop.Reference<GAsyncResult> | ArrayBufferLike | ArrayBufferView | GAsyncResult | null): interop.Pointer | interop.Reference<SoupMessage> | null;

declare function soup_session_get_feature(session: interop.Pointer | interop.Reference<SoupSession> | ArrayBufferLike | ArrayBufferView | SoupSession | null, feature_type: number): interop.Pointer | interop.Reference<SoupSessionFeature> | null;

declare function soup_session_get_feature_for_message(session: interop.Pointer | interop.Reference<SoupSession> | ArrayBufferLike | ArrayBufferView | SoupSession | null, feature_type: number, msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null): interop.Pointer | interop.Reference<SoupSessionFeature> | null;

declare function soup_session_get_idle_timeout(session: interop.Pointer | interop.Reference<SoupSession> | ArrayBufferLike | ArrayBufferView | SoupSession | null): number;

declare function soup_session_get_local_address(session: interop.Pointer | interop.Reference<SoupSession> | ArrayBufferLike | ArrayBufferView | SoupSession | null): interop.Pointer | interop.Reference<GInetSocketAddress> | null;

declare function soup_session_get_max_conns(session: interop.Pointer | interop.Reference<SoupSession> | ArrayBufferLike | ArrayBufferView | SoupSession | null): number;

declare function soup_session_get_max_conns_per_host(session: interop.Pointer | interop.Reference<SoupSession> | ArrayBufferLike | ArrayBufferView | SoupSession | null): number;

declare function soup_session_get_proxy_resolver(session: interop.Pointer | interop.Reference<SoupSession> | ArrayBufferLike | ArrayBufferView | SoupSession | null): interop.Pointer | interop.Reference<GProxyResolver> | null;

declare function soup_session_get_remote_connectable(session: interop.Pointer | interop.Reference<SoupSession> | ArrayBufferLike | ArrayBufferView | SoupSession | null): interop.Pointer | interop.Reference<GSocketConnectable> | null;

declare function soup_session_get_timeout(session: interop.Pointer | interop.Reference<SoupSession> | ArrayBufferLike | ArrayBufferView | SoupSession | null): number;

declare function soup_session_get_tls_database(session: interop.Pointer | interop.Reference<SoupSession> | ArrayBufferLike | ArrayBufferView | SoupSession | null): interop.Pointer | interop.Reference<GTlsDatabase> | null;

declare function soup_session_get_tls_interaction(session: interop.Pointer | interop.Reference<SoupSession> | ArrayBufferLike | ArrayBufferView | SoupSession | null): interop.Pointer | interop.Reference<GTlsInteraction> | null;

declare function soup_session_get_type(): number;

declare function soup_session_get_user_agent(session: interop.Pointer | interop.Reference<SoupSession> | ArrayBufferLike | ArrayBufferView | SoupSession | null): string | null;

declare function soup_session_has_feature(session: interop.Pointer | interop.Reference<SoupSession> | ArrayBufferLike | ArrayBufferView | SoupSession | null, feature_type: number): number;

declare function soup_session_new(): interop.Pointer | interop.Reference<SoupSession> | null;

declare function soup_session_new_with_options(optname1: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ...args: any[]): interop.Pointer | interop.Reference<SoupSession> | null;

declare function soup_session_preconnect_async(session: interop.Pointer | interop.Reference<SoupSession> | ArrayBufferLike | ArrayBufferView | SoupSession | null, msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null, io_priority: number, cancellable: interop.Pointer | interop.Reference<GCancellable> | ArrayBufferLike | ArrayBufferView | GCancellable | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<GObject> | null, p2: interop.Pointer | interop.Reference<GAsyncResult> | null, p3: interop.Pointer | interop.Reference<any> | null) => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function soup_session_preconnect_finish(session: interop.Pointer | interop.Reference<SoupSession> | ArrayBufferLike | ArrayBufferView | SoupSession | null, result: interop.Pointer | interop.Reference<GAsyncResult> | ArrayBufferLike | ArrayBufferView | GAsyncResult | null, error: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function soup_session_remove_feature(session: interop.Pointer | interop.Reference<SoupSession> | ArrayBufferLike | ArrayBufferView | SoupSession | null, feature: interop.Pointer | interop.Reference<SoupSessionFeature> | ArrayBufferLike | ArrayBufferView | SoupSessionFeature | null): void;

declare function soup_session_remove_feature_by_type(session: interop.Pointer | interop.Reference<SoupSession> | ArrayBufferLike | ArrayBufferView | SoupSession | null, feature_type: number): void;

declare function soup_session_send(session: interop.Pointer | interop.Reference<SoupSession> | ArrayBufferLike | ArrayBufferView | SoupSession | null, msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null, cancellable: interop.Pointer | interop.Reference<GCancellable> | ArrayBufferLike | ArrayBufferView | GCancellable | null, error: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<GInputStream> | null;

declare function soup_session_send_and_read(session: interop.Pointer | interop.Reference<SoupSession> | ArrayBufferLike | ArrayBufferView | SoupSession | null, msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null, cancellable: interop.Pointer | interop.Reference<GCancellable> | ArrayBufferLike | ArrayBufferView | GCancellable | null, error: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<GBytes> | null;

declare function soup_session_send_and_read_async(session: interop.Pointer | interop.Reference<SoupSession> | ArrayBufferLike | ArrayBufferView | SoupSession | null, msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null, io_priority: number, cancellable: interop.Pointer | interop.Reference<GCancellable> | ArrayBufferLike | ArrayBufferView | GCancellable | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<GObject> | null, p2: interop.Pointer | interop.Reference<GAsyncResult> | null, p3: interop.Pointer | interop.Reference<any> | null) => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function soup_session_send_and_read_finish(session: interop.Pointer | interop.Reference<SoupSession> | ArrayBufferLike | ArrayBufferView | SoupSession | null, result: interop.Pointer | interop.Reference<GAsyncResult> | ArrayBufferLike | ArrayBufferView | GAsyncResult | null, error: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<GBytes> | null;

declare function soup_session_send_and_splice(session: interop.Pointer | interop.Reference<SoupSession> | ArrayBufferLike | ArrayBufferView | SoupSession | null, msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null, out_stream: interop.Pointer | interop.Reference<GOutputStream> | ArrayBufferLike | ArrayBufferView | GOutputStream | null, flags: GOutputStreamSpliceFlags, cancellable: interop.Pointer | interop.Reference<GCancellable> | ArrayBufferLike | ArrayBufferView | GCancellable | null, error: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function soup_session_send_and_splice_async(session: interop.Pointer | interop.Reference<SoupSession> | ArrayBufferLike | ArrayBufferView | SoupSession | null, msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null, out_stream: interop.Pointer | interop.Reference<GOutputStream> | ArrayBufferLike | ArrayBufferView | GOutputStream | null, flags: GOutputStreamSpliceFlags, io_priority: number, cancellable: interop.Pointer | interop.Reference<GCancellable> | ArrayBufferLike | ArrayBufferView | GCancellable | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<GObject> | null, p2: interop.Pointer | interop.Reference<GAsyncResult> | null, p3: interop.Pointer | interop.Reference<any> | null) => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function soup_session_send_and_splice_finish(session: interop.Pointer | interop.Reference<SoupSession> | ArrayBufferLike | ArrayBufferView | SoupSession | null, result: interop.Pointer | interop.Reference<GAsyncResult> | ArrayBufferLike | ArrayBufferView | GAsyncResult | null, error: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function soup_session_send_async(session: interop.Pointer | interop.Reference<SoupSession> | ArrayBufferLike | ArrayBufferView | SoupSession | null, msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null, io_priority: number, cancellable: interop.Pointer | interop.Reference<GCancellable> | ArrayBufferLike | ArrayBufferView | GCancellable | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<GObject> | null, p2: interop.Pointer | interop.Reference<GAsyncResult> | null, p3: interop.Pointer | interop.Reference<any> | null) => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function soup_session_send_finish(session: interop.Pointer | interop.Reference<SoupSession> | ArrayBufferLike | ArrayBufferView | SoupSession | null, result: interop.Pointer | interop.Reference<GAsyncResult> | ArrayBufferLike | ArrayBufferView | GAsyncResult | null, error: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<GInputStream> | null;

declare function soup_session_set_accept_language(session: interop.Pointer | interop.Reference<SoupSession> | ArrayBufferLike | ArrayBufferView | SoupSession | null, accept_language: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function soup_session_set_accept_language_auto(session: interop.Pointer | interop.Reference<SoupSession> | ArrayBufferLike | ArrayBufferView | SoupSession | null, accept_language_auto: number): void;

declare function soup_session_set_idle_timeout(session: interop.Pointer | interop.Reference<SoupSession> | ArrayBufferLike | ArrayBufferView | SoupSession | null, timeout: number): void;

declare function soup_session_set_proxy_resolver(session: interop.Pointer | interop.Reference<SoupSession> | ArrayBufferLike | ArrayBufferView | SoupSession | null, proxy_resolver: interop.Pointer | interop.Reference<GProxyResolver> | ArrayBufferLike | ArrayBufferView | GProxyResolver | null): void;

declare function soup_session_set_timeout(session: interop.Pointer | interop.Reference<SoupSession> | ArrayBufferLike | ArrayBufferView | SoupSession | null, timeout: number): void;

declare function soup_session_set_tls_database(session: interop.Pointer | interop.Reference<SoupSession> | ArrayBufferLike | ArrayBufferView | SoupSession | null, tls_database: interop.Pointer | interop.Reference<GTlsDatabase> | ArrayBufferLike | ArrayBufferView | GTlsDatabase | null): void;

declare function soup_session_set_tls_interaction(session: interop.Pointer | interop.Reference<SoupSession> | ArrayBufferLike | ArrayBufferView | SoupSession | null, tls_interaction: interop.Pointer | interop.Reference<GTlsInteraction> | ArrayBufferLike | ArrayBufferView | GTlsInteraction | null): void;

declare function soup_session_set_user_agent(session: interop.Pointer | interop.Reference<SoupSession> | ArrayBufferLike | ArrayBufferView | SoupSession | null, user_agent: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function soup_session_websocket_connect_async(session: interop.Pointer | interop.Reference<SoupSession> | ArrayBufferLike | ArrayBufferView | SoupSession | null, msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null, origin: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, protocols: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, io_priority: number, cancellable: interop.Pointer | interop.Reference<GCancellable> | ArrayBufferLike | ArrayBufferView | GCancellable | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<GObject> | null, p2: interop.Pointer | interop.Reference<GAsyncResult> | null, p3: interop.Pointer | interop.Reference<any> | null) => void>, user_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function soup_session_websocket_connect_finish(session: interop.Pointer | interop.Reference<SoupSession> | ArrayBufferLike | ArrayBufferView | SoupSession | null, result: interop.Pointer | interop.Reference<GAsyncResult> | ArrayBufferLike | ArrayBufferView | GAsyncResult | null, error: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<SoupWebsocketConnection> | null;

declare function soup_status_get_phrase(status_code: number): string | null;

declare function soup_status_get_type(): number;

declare function soup_tld_domain_is_public_suffix(domain: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

declare function soup_tld_error_get_type(): number;

declare function soup_tld_error_quark(): number;

declare function soup_tld_get_base_domain(hostname: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, error: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | ArrayBufferLike | ArrayBufferView | null): string | null;

declare function soup_uri_component_get_type(): number;

declare function soup_uri_copy(uri: interop.Pointer | interop.Reference<GUri> | ArrayBufferLike | ArrayBufferView | GUri | null, first_component: SoupURIComponent, ...args: any[]): interop.Pointer | interop.Reference<GUri> | null;

declare function soup_uri_decode_data_uri(uri: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, content_type: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<GBytes> | null;

declare function soup_uri_equal(uri1: interop.Pointer | interop.Reference<GUri> | ArrayBufferLike | ArrayBufferView | GUri | null, uri2: interop.Pointer | interop.Reference<GUri> | ArrayBufferLike | ArrayBufferView | GUri | null): number;

declare function soup_websocket_client_prepare_handshake(msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null, origin: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, protocols: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, supported_extensions: interop.Pointer | interop.Reference<GPtrArray> | ArrayBufferLike | ArrayBufferView | GPtrArray | null): void;

declare function soup_websocket_client_verify_handshake(msg: interop.Pointer | interop.Reference<SoupMessage> | ArrayBufferLike | ArrayBufferView | SoupMessage | null, supported_extensions: interop.Pointer | interop.Reference<GPtrArray> | ArrayBufferLike | ArrayBufferView | GPtrArray | null, accepted_extensions: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GList> | null> | ArrayBufferLike | ArrayBufferView | null, error: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function soup_websocket_close_code_get_type(): number;

declare function soup_websocket_connection_close(self: interop.Pointer | interop.Reference<SoupWebsocketConnection> | ArrayBufferLike | ArrayBufferView | SoupWebsocketConnection | null, code: number, data: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function soup_websocket_connection_get_close_code(self: interop.Pointer | interop.Reference<SoupWebsocketConnection> | ArrayBufferLike | ArrayBufferView | SoupWebsocketConnection | null): number;

declare function soup_websocket_connection_get_close_data(self: interop.Pointer | interop.Reference<SoupWebsocketConnection> | ArrayBufferLike | ArrayBufferView | SoupWebsocketConnection | null): string | null;

declare function soup_websocket_connection_get_connection_type(self: interop.Pointer | interop.Reference<SoupWebsocketConnection> | ArrayBufferLike | ArrayBufferView | SoupWebsocketConnection | null): SoupWebsocketConnectionType;

declare function soup_websocket_connection_get_extensions(self: interop.Pointer | interop.Reference<SoupWebsocketConnection> | ArrayBufferLike | ArrayBufferView | SoupWebsocketConnection | null): interop.Pointer | interop.Reference<GList> | null;

declare function soup_websocket_connection_get_io_stream(self: interop.Pointer | interop.Reference<SoupWebsocketConnection> | ArrayBufferLike | ArrayBufferView | SoupWebsocketConnection | null): interop.Pointer | interop.Reference<GIOStream> | null;

declare function soup_websocket_connection_get_keepalive_interval(self: interop.Pointer | interop.Reference<SoupWebsocketConnection> | ArrayBufferLike | ArrayBufferView | SoupWebsocketConnection | null): number;

declare function soup_websocket_connection_get_max_incoming_payload_size(self: interop.Pointer | interop.Reference<SoupWebsocketConnection> | ArrayBufferLike | ArrayBufferView | SoupWebsocketConnection | null): number;

declare function soup_websocket_connection_get_origin(self: interop.Pointer | interop.Reference<SoupWebsocketConnection> | ArrayBufferLike | ArrayBufferView | SoupWebsocketConnection | null): string | null;

declare function soup_websocket_connection_get_protocol(self: interop.Pointer | interop.Reference<SoupWebsocketConnection> | ArrayBufferLike | ArrayBufferView | SoupWebsocketConnection | null): string | null;

declare function soup_websocket_connection_get_state(self: interop.Pointer | interop.Reference<SoupWebsocketConnection> | ArrayBufferLike | ArrayBufferView | SoupWebsocketConnection | null): SoupWebsocketState;

declare function soup_websocket_connection_get_type(): number;

declare function soup_websocket_connection_get_uri(self: interop.Pointer | interop.Reference<SoupWebsocketConnection> | ArrayBufferLike | ArrayBufferView | SoupWebsocketConnection | null): interop.Pointer | interop.Reference<GUri> | null;

declare function soup_websocket_connection_new(stream: interop.Pointer | interop.Reference<GIOStream> | ArrayBufferLike | ArrayBufferView | GIOStream | null, uri: interop.Pointer | interop.Reference<GUri> | ArrayBufferLike | ArrayBufferView | GUri | null, type: SoupWebsocketConnectionType, origin: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, protocol: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, extensions: interop.Pointer | interop.Reference<GList> | ArrayBufferLike | ArrayBufferView | GList | null): interop.Pointer | interop.Reference<SoupWebsocketConnection> | null;

declare function soup_websocket_connection_send_binary(self: interop.Pointer | interop.Reference<SoupWebsocketConnection> | ArrayBufferLike | ArrayBufferView | SoupWebsocketConnection | null, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, length: number): void;

declare function soup_websocket_connection_send_message(self: interop.Pointer | interop.Reference<SoupWebsocketConnection> | ArrayBufferLike | ArrayBufferView | SoupWebsocketConnection | null, type: SoupWebsocketDataType, message: interop.Pointer | interop.Reference<GBytes> | ArrayBufferLike | ArrayBufferView | GBytes | null): void;

declare function soup_websocket_connection_send_text(self: interop.Pointer | interop.Reference<SoupWebsocketConnection> | ArrayBufferLike | ArrayBufferView | SoupWebsocketConnection | null, text: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

declare function soup_websocket_connection_set_keepalive_interval(self: interop.Pointer | interop.Reference<SoupWebsocketConnection> | ArrayBufferLike | ArrayBufferView | SoupWebsocketConnection | null, interval: number): void;

declare function soup_websocket_connection_set_max_incoming_payload_size(self: interop.Pointer | interop.Reference<SoupWebsocketConnection> | ArrayBufferLike | ArrayBufferView | SoupWebsocketConnection | null, max_incoming_payload_size: number): void;

declare function soup_websocket_connection_type_get_type(): number;

declare function soup_websocket_data_type_get_type(): number;

declare function soup_websocket_error_get_type(): number;

declare function soup_websocket_error_quark(): number;

declare function soup_websocket_extension_configure(extension: interop.Pointer | interop.Reference<SoupWebsocketExtension> | ArrayBufferLike | ArrayBufferView | SoupWebsocketExtension | null, connection_type: SoupWebsocketConnectionType, params: interop.Pointer | interop.Reference<GHashTable> | ArrayBufferLike | ArrayBufferView | GHashTable | null, error: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function soup_websocket_extension_deflate_get_type(): number;

declare function soup_websocket_extension_get_request_params(extension: interop.Pointer | interop.Reference<SoupWebsocketExtension> | ArrayBufferLike | ArrayBufferView | SoupWebsocketExtension | null): interop.Pointer | interop.Reference<any> | null;

declare function soup_websocket_extension_get_response_params(extension: interop.Pointer | interop.Reference<SoupWebsocketExtension> | ArrayBufferLike | ArrayBufferView | SoupWebsocketExtension | null): interop.Pointer | interop.Reference<any> | null;

declare function soup_websocket_extension_get_type(): number;

declare function soup_websocket_extension_manager_get_type(): number;

declare function soup_websocket_extension_process_incoming_message(extension: interop.Pointer | interop.Reference<SoupWebsocketExtension> | ArrayBufferLike | ArrayBufferView | SoupWebsocketExtension | null, header: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, payload: interop.Pointer | interop.Reference<GBytes> | ArrayBufferLike | ArrayBufferView | GBytes | null, error: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<GBytes> | null;

declare function soup_websocket_extension_process_outgoing_message(extension: interop.Pointer | interop.Reference<SoupWebsocketExtension> | ArrayBufferLike | ArrayBufferView | SoupWebsocketExtension | null, header: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, payload: interop.Pointer | interop.Reference<GBytes> | ArrayBufferLike | ArrayBufferView | GBytes | null, error: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<GBytes> | null;

declare function soup_websocket_server_check_handshake(msg: interop.Pointer | interop.Reference<SoupServerMessage> | ArrayBufferLike | ArrayBufferView | SoupServerMessage | null, origin: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, protocols: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, supported_extensions: interop.Pointer | interop.Reference<GPtrArray> | ArrayBufferLike | ArrayBufferView | GPtrArray | null, error: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GError> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function soup_websocket_server_process_handshake(msg: interop.Pointer | interop.Reference<SoupServerMessage> | ArrayBufferLike | ArrayBufferView | SoupServerMessage | null, expected_origin: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, protocols: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, supported_extensions: interop.Pointer | interop.Reference<GPtrArray> | ArrayBufferLike | ArrayBufferView | GPtrArray | null, accepted_extensions: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<GList> | null> | ArrayBufferLike | ArrayBufferView | null): number;

declare function soup_websocket_state_get_type(): number;

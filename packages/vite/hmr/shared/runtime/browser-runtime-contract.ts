export type NsDevPlatform = 'ios' | 'android' | 'visionos';

export type NsHostModuleId = `ns-host://${string}`;

export const NS_HOST_RUNTIME_MODULE_ID = 'ns-host://runtime' as const;
export const NS_HOST_STYLE_ADAPTER_MODULE_ID = 'ns-host://style-adapter' as const;
export const NS_DEFAULT_HOST_MODULES = [NS_HOST_RUNTIME_MODULE_ID, NS_HOST_STYLE_ADAPTER_MODULE_ID] as const satisfies readonly NsHostModuleId[];

export const NS_DEV_SESSION_REQUIRED_FIELDS = ['sessionId', 'entryPath', 'clientPath', 'wsPath', 'wsProtocol', 'platform'] as const;

/** WebSocket subprotocol Vite's HMR server accepts upgrades for. */
export const VITE_HMR_WS_PROTOCOL = 'vite-hmr' as const;

export interface NsDevFeatureFlags {
	fullReload?: boolean;
	cssHmr?: boolean;
	errorOverlay?: boolean;
	styleScopeHmr?: boolean;
}

export const NS_DEFAULT_DEV_FEATURE_FLAGS: Readonly<Required<Pick<NsDevFeatureFlags, 'fullReload' | 'cssHmr'>>> = {
	fullReload: true,
	cssHmr: true,
};

/**
 * The dev session as the dev server describes it. Every URL is a
 * root-relative path: the device prefixes it with the origin it booted from.
 */
export interface NsDevSessionDescriptor {
	sessionId: string;
	entryPath: string;
	clientPath: string;
	/** Vite's HMR WebSocket path (`base` + `server.ws.path`). */
	wsPath: string;
	/** The HMR WebSocket's port, when it differs from the dev server's. */
	wsPort?: number;
	/** Subprotocol to open the HMR WebSocket with. */
	wsProtocol: typeof VITE_HMR_WS_PROTOCOL;
	platform: NsDevPlatform;
	runtimeConfigPath?: string;
	hostModules?: NsHostModuleId[];
	features?: NsDevFeatureFlags;
}

/** An import map as `configureLoader` takes it; the dev server sends root-relative URLs. */
export interface NsRuntimeImportMap {
	imports: Record<string, string>;
	scopes?: Record<string, Record<string, string>>;
}

/**
 * The URL vocabulary the runtime's canonical-key function applies when
 * keying its module registry. The *mechanism* (fragment strip, cache-buster
 * param drop, param sort) is native because it runs inside the engine's
 * synchronous resolve walk; this vocabulary is server policy and lives here,
 * next to the server code that defines the routes it names.
 */
export interface NsRuntimeCanonicalizationConfig {
	/** Query param names dropped for URLs under {@link forPathPrefixes}. Vite module URLs keep every param: `t`/`import` are module identity, as in a browser. */
	stripParams?: string[];
	/** Path prefixes (StartsWith) whose query {@link stripParams} applies to. */
	forPathPrefixes?: string[];
	/** Path substrings whose query IS the module identity and must be preserved verbatim (e.g. `/@ng/component`). */
	preserveQueryFor?: string[];
}

export interface NsRuntimeConfigurePayload {
	importMap: NsRuntimeImportMap;
	volatilePatterns?: string[];
	canonicalization?: NsRuntimeCanonicalizationConfig;
}

/**
 * The native dev-host contract — mechanism only. The runtime exposes its
 * mechanism primitives as the `ns:module` builtin module (loaded by
 * `runtime-host.ts`; see the iOS runtime's docs/ns-builtin-modules.md);
 * every policy concern (boot orchestration, import.meta.hot, full reload,
 * CSS apply, worker teardown, WebSocket protocol) lives in JS inside
 * @nativescript/vite. Worker teardown in particular is fully userland: the
 * session bootstrap intercepts the global `Worker` constructor and the
 * client sweeps tracked instances during a full reload
 * (`worker.terminate()` cascades to nested workers natively).
 *
 * Every member is optional: a non-dev environment (or a test) may expose
 * none or only some of them, and callers degrade gracefully. Missing
 * members are absent — never present-but-throwing — so feature checks work.
 */
export interface NsRuntimeDevHostApi {
	/** `configureLoader` — import map + volatile URL patterns + canonicalization vocabulary for the sync resolver. */
	configureLoader?: (config: NsRuntimeConfigurePayload) => void;
	/** `invalidateModules` — registry eviction. */
	invalidateModules?: (urls: string[]) => void;
	/** `getLoadedModuleUrls` — registry introspection for JS-driven full reload. */
	getLoadedModuleUrls?: () => string[];
	/** `createRequire` — a CommonJS `require` resolving against a local file path or `file:` URL. */
	createRequire?: (filenameOrURL: string | URL) => (specifier: string) => unknown;
	/** `createPumpingRequire` — like `createRequire`, but settles top-level-await graphs by pumping V8 tasks; boot-only options. */
	createPumpingRequire?: (filenameOrURL: string | URL, options?: { deadlineSeconds?: number; onTimeout?: 'throw' | 'return-pending'; pumpRunLoop?: boolean }) => (specifier: string) => unknown;
}

function isNonEmptyString(value: unknown): value is string {
	return typeof value === 'string' && value.length > 0;
}

export function isNsDevPlatform(value: unknown): value is NsDevPlatform {
	return value === 'ios' || value === 'android' || value === 'visionos';
}

export function assertNsDevSessionDescriptor(session: unknown): asserts session is NsDevSessionDescriptor {
	if (!session || typeof session !== 'object') {
		throw new Error('Invalid NativeScript dev session descriptor');
	}

	const candidate = session as Record<string, unknown>;
	for (const key of NS_DEV_SESSION_REQUIRED_FIELDS) {
		if (!isNonEmptyString(candidate[key])) {
			throw new Error(`Missing dev session field: ${key}`);
		}
	}

	if (!isNsDevPlatform(candidate.platform)) {
		throw new Error(`Invalid dev session platform: ${String(candidate.platform)}`);
	}

	if (candidate.hostModules != null) {
		if (!Array.isArray(candidate.hostModules) || candidate.hostModules.some((value) => !isNonEmptyString(value) || !String(value).startsWith('ns-host://'))) {
			throw new Error('Invalid dev session hostModules');
		}
	}

	if (candidate.runtimeConfigPath != null && !isNonEmptyString(candidate.runtimeConfigPath)) {
		throw new Error('Invalid dev session runtimeConfigPath');
	}

	if (candidate.wsPort != null && (typeof candidate.wsPort !== 'number' || !Number.isInteger(candidate.wsPort) || candidate.wsPort <= 0)) {
		throw new Error('Invalid dev session wsPort');
	}

	if (candidate.features != null) {
		if (typeof candidate.features !== 'object') {
			throw new Error('Invalid dev session features');
		}
	}
}

export {};

export type NsDevPlatform = 'ios' | 'android' | 'visionos';

export const NS_DEV_SESSION_REQUIRED_FIELDS = ['entryPath', 'clientPath', 'wsPath', 'wsProtocol', 'platform'] as const;

/** WebSocket subprotocol Vite's HMR server accepts upgrades for. */
export const VITE_HMR_WS_PROTOCOL = 'vite-hmr' as const;

/**
 * The dev session as the dev server describes it. Every URL is a
 * root-relative path: the device prefixes it with the origin it booted from.
 */
export interface NsDevSessionDescriptor {
	entryPath: string;
	clientPath: string;
	/** Vite's HMR WebSocket path (`base` + `server.ws.path`). */
	wsPath: string;
	/** The HMR WebSocket's port, when it differs from the dev server's. */
	wsPort?: number;
	/** Subprotocol to open the HMR WebSocket with. */
	wsProtocol: typeof VITE_HMR_WS_PROTOCOL;
	platform: NsDevPlatform;
}

/** An import map as `configureLoader` takes it; the dev server sends root-relative URLs. */
export interface NsRuntimeImportMap {
	imports: Record<string, string>;
	scopes?: Record<string, Record<string, string>>;
}

export interface NsRuntimeConfigurePayload {
	importMap: NsRuntimeImportMap;
	volatilePatterns?: string[];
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
	/** `configureLoader` — import map + volatile URL patterns for the sync resolver. */
	configureLoader?: (config: NsRuntimeConfigurePayload) => void;
	/** `invalidateModules` — registry eviction. */
	invalidateModules?: (urls: string[]) => void;
	/** `createRequire` — a CommonJS `require` resolving against a local file path or `file:` URL. */
	createRequire?: (filenameOrURL: string | URL) => (specifier: string) => unknown;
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

	if (candidate.wsPort != null && (typeof candidate.wsPort !== 'number' || !Number.isInteger(candidate.wsPort) || candidate.wsPort <= 0)) {
		throw new Error('Invalid dev session wsPort');
	}
}

export {};

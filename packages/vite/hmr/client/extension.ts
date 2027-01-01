/**
 * The device HMR runtime's extension slot,
 * `@nativescript/vite/hmr/client/extension.js`. A module the dev server
 * registers with `registerDevClientModule` loads before the runtime starts
 * and registers here. Versioned by `NS_VITE_EXTENSION_API_VERSION`.
 */
import type { HmrUpdateObserver } from './update-observer.js';

export { NS_VITE_EXTENSION_API_VERSION } from '../shared/protocol.js';
export type { HmrInPlaceWork, HmrUpdateInfo, HmrUpdateObserver } from './update-observer.js';

/** What the HMR runtime gives an extension; each extension gets its own host. */
export interface HmrRuntimeHost {
	/** Sends a custom event on the HMR socket; never throws. */
	send(event: string, data: unknown): void;
	/** The dev server origin, without a trailing slash. */
	origin: string;
	/** Vite's HMR WebSocket URL, token included. */
	wsUrl: string;
	/** Installs or removes this extension's update observer; other extensions' observers are unaffected. */
	setObserver(observer: HmrUpdateObserver | undefined): void;
}

export interface HmrRuntimeExtension {
	/**
	 * Called with every custom event, `vite:ws:disconnect` included, after
	 * Vite's listeners ran and before the runtime handles it. Every extension
	 * sees every event, in registration order; none can keep one from the
	 * runtime. A throw is logged.
	 */
	handle(event: string, data: unknown): void;
}

export type HmrRuntimeExtensionFactory = (host: HmrRuntimeHost) => HmrRuntimeExtension;

const NONE: readonly HmrRuntimeExtensionFactory[] = [];

// Shared by every copy of this module on the device: an extension's import of
// it may resolve to another path of this package than the dev client's.
const REGISTRY_KEY = Symbol.for('@nativescript/vite/hmr-runtime-extensions');

interface RuntimeExtensionRegistry {
	factories: readonly HmrRuntimeExtensionFactory[];
}

/**
 * Adds an extension every HMR runtime created afterwards gets, after those
 * registered before it; registering one again changes nothing. Returns the
 * function that removes it.
 */
export function registerHmrRuntimeExtension(factory: HmrRuntimeExtensionFactory): () => void {
	const registry: RuntimeExtensionRegistry = ((globalThis as any)[REGISTRY_KEY] ??= { factories: NONE });
	if (!registry.factories.includes(factory)) registry.factories = [...registry.factories, factory];
	return () => {
		if (registry.factories.includes(factory)) registry.factories = registry.factories.filter((entry) => entry !== factory);
	};
}

/** The registered extension factories, in registration order. */
export function registeredHmrRuntimeExtensions(): readonly HmrRuntimeExtensionFactory[] {
	return ((globalThis as any)[REGISTRY_KEY] as RuntimeExtensionRegistry | undefined)?.factories ?? NONE;
}

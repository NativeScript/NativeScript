/**
 * The device HMR runtime's extension slot,
 * `@nativescript/vite/hmr/client/extension.js`. A module the dev server
 * registers with `registerDevClientModule` loads before the runtime starts
 * and registers here. Versioned by `NS_VITE_EXTENSION_API_VERSION`.
 */
import type { HmrUpdateObserver } from './update-observer.js';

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
let registered = NONE;

/**
 * Adds an extension every HMR runtime created afterwards gets, after those
 * registered before it; registering one again changes nothing. Returns the
 * function that removes it.
 */
export function registerHmrRuntimeExtension(factory: HmrRuntimeExtensionFactory): () => void {
	if (!registered.includes(factory)) registered = [...registered, factory];
	return () => {
		if (registered.includes(factory)) registered = registered.filter((entry) => entry !== factory);
	};
}

/** The registered extension factories, in registration order. */
export function registeredHmrRuntimeExtensions(): readonly HmrRuntimeExtensionFactory[] {
	return registered;
}

import type { ErrorPayload, Logger } from 'vite';
import type { UpdateRerunEventData } from '../shared/protocol.js';
import { allowServedDirs } from './vite-plugin.js';

export { NS_VITE_EXTENSION_API_VERSION } from '../shared/protocol.js';

/**
 * What the update gate and the app restart code report to an extension. Every
 * method is optional. Calls are isolated from the HMR path and from other
 * observers: a throwing method is logged and changes nothing the dev server sends.
 *
 * File lists are Vite URLs: root-relative paths as the dev server serves
 * them (`/src/app.ts`, `/@fs/…`, `/@id/…`), without origin or `?t=`.
 */
export interface DevServerUpdateObserver {
	/**
	 * `ns:rerun` went out, right before its `update`. Not called for the
	 * catch-up reboot sent to a device that connects after missing updates.
	 */
	updateAnnounced?(data: UpdateRerunEventData): void;
	/**
	 * An update failed its check and never reached a device, or a save's
	 * hot-update hook threw; called after the error payload went out to the
	 * connected devices, and also when none is connected. A hook failure is
	 * inferred, matching the error to a save within a time window, and only
	 * on a server with an environment besides `client`. Not called for a
	 * catch-up reboot that fails its check.
	 */
	updateRejected?(error: ErrorPayload['err'], files: string[]): void;
	/** An app restart was requested (debounced: one call per restart). */
	restartRequested?(reason: string): void;
}

/** A module the dev client imports before it starts the device HMR client. */
export interface DevClientModule {
	/** Bare specifier, resolved from the project root. */
	specifier: string;
	/**
	 * The package holding it. It is added to Vite's `server.fs.allow`, and
	 * since its modules evaluate once per process, an edit under it restarts the app.
	 */
	packageDir: string;
}

type ServerLike = { config: object };

interface RegisteredObservers {
	list: DevServerUpdateObserver[];
	/** Calls every observer in `list` that has the method, each isolated. */
	all: Required<DevServerUpdateObserver>;
}

interface ExtensionRegistry {
	observers: WeakMap<object, RegisteredObservers>;
	clientModules: WeakMap<object, DevClientModule[]>;
}

// Shared by every copy of this module in the process: under `--preserve-symlinks`
// (the CLI's) a symlinked install (workspaces, pnpm) loads this package once at
// the path the config resolved and again at the path the extension resolved.
const REGISTRY_KEY = Symbol.for('@nativescript/vite/extension-registry');
const registry: ExtensionRegistry = ((globalThis as any)[REGISTRY_KEY] ??= { observers: new WeakMap(), clientModules: new WeakMap() });

// Keyed by the resolved config: hooks receive wrapper server objects, the config is shared.
const observers = registry.observers;
const clientModules = registry.clientModules;

function fanOut(list: readonly DevServerUpdateObserver[], logger: Pick<Logger, 'error'> | undefined): Required<DevServerUpdateObserver> {
	const call =
		<K extends keyof DevServerUpdateObserver>(method: K) =>
		(...args: Parameters<Required<DevServerUpdateObserver>[K]>): void => {
			for (const observer of list) {
				const fn = observer[method] as ((...a: Parameters<Required<DevServerUpdateObserver>[K]>) => void) | undefined;
				if (typeof fn !== 'function') continue;
				try {
					fn.apply(observer, args);
				} catch (error) {
					(logger ?? console).error(`[NativeScript] dev server extension failed in ${method}: ${(error as Error)?.stack ?? error}`);
				}
			}
		};
	return { updateAnnounced: call('updateAnnounced'), updateRejected: call('updateRejected'), restartRequested: call('restartRequested') };
}

/**
 * Adds an observer of this dev server's updates and restarts. Observers are
 * called in the order they were registered; registering one again changes
 * nothing. Returns the function that removes it.
 */
export function registerDevServerUpdateObserver(server: ServerLike, observer: DevServerUpdateObserver): () => void {
	const config = server.config;
	const current = observers.get(config)?.list ?? [];
	if (!current.includes(observer)) {
		const list = [...current, observer];
		observers.set(config, { list, all: fanOut(list, (config as { logger?: Logger }).logger) });
	}
	return () => {
		const registered = observers.get(config)?.list;
		if (!registered?.includes(observer)) return;
		const list = registered.filter((entry) => entry !== observer);
		if (list.length) observers.set(config, { list, all: fanOut(list, (config as { logger?: Logger }).logger) });
		else observers.delete(config);
	};
}

/** Every registered observer of this dev server as one, each call isolated; undefined when none is registered. */
export function devServerUpdateObserverFor(server: ServerLike | undefined): Required<DevServerUpdateObserver> | undefined {
	return server ? observers.get(server.config)?.all : undefined;
}

/**
 * Has the dev client import `module.specifier` before it starts the device
 * HMR client, so the module can call `registerHmrRuntimeExtension`, and adds
 * `module.packageDir` to Vite's `server.fs.allow`. A specifier that doesn't
 * resolve from the project root is left out of the dev client, with a
 * warning. Call it from `configureServer`.
 */
export function registerDevClientModule(server: ServerLike & { config: { server: { fs: { allow: string[] } } } }, module: DevClientModule): void {
	const list = clientModules.get(server.config) ?? [];
	if (list.some((entry) => entry.specifier === module.specifier)) return;
	list.push(module);
	clientModules.set(server.config, list);
	allowServedDirs(server.config, [module.packageDir]);
}

/** The modules registered with {@link registerDevClientModule} for this dev server. */
export function devClientModulesFor(server: ServerLike | undefined): readonly DevClientModule[] {
	return (server && clientModules.get(server.config)) ?? [];
}

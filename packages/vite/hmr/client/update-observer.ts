/** What the HMR runtime tells an observer about an `update` payload it applies. */
export interface HmrUpdateInfo {
	/** The `timestamp` of the payload's first `js-update` (else its first update), as its `ns:rerun` carries it. */
	timestamp: number;
	/** `reboot`: the update's boundary is the app entry. */
	kind: 'hot' | 'reboot';
	/** Vite URLs of the payload's updates. */
	paths: string[];
	/**
	 * Vite URLs of every module the update re-evaluates: the `ns:rerun`
	 * announcement's `rerun` list, plus each update's `path` and `acceptedPath`.
	 */
	rerun: string[];
	/**
	 * Device URLs (`<origin>/src/x.ts?t=…`) of the module instances the update
	 * replaces: every instance of a module it re-evaluates that was loaded when
	 * the update arrived. Absent when the runtime cannot list its modules.
	 */
	replaced?: string[];
	/**
	 * Device URLs of every other loaded module instance: the update keeps
	 * them, with the classes and state they hold. Absent when the runtime
	 * cannot list its modules.
	 */
	retained?: string[];
}

/**
 * Module loads that a custom event's listeners started: a framework's
 * in-place update outside Vite's `update` payloads (Angular's
 * `angular:component-update` loads the component's new metadata, then
 * re-renders it).
 */
export interface HmrInPlaceWork {
	/** The custom event whose listeners started the loads. */
	event: string;
	/** Device URLs of the modules being loaded. */
	urls: string[];
	/**
	 * Settles once every module has been evaluated or failed to load. What the
	 * framework does with them runs in the reactions its own `import()`
	 * registered first, so it has run by then, apart from the work it
	 * schedules for later frames.
	 */
	applied: Promise<void>;
}

/**
 * Every method is optional. Calls arrive in this order for one payload:
 * `received`, any of `importFailed`/`reimported`/`settled`/`failed`/
 * `restarting`, then `finished`. `restarting` may also arrive outside an
 * update. An update that arrives while a restart is pending is dropped
 * without any call. `inPlace`
 * arrives between payloads, before the loads it reports can have finished;
 * they may apply before, during or after the update of the same save. A
 * throwing method is logged and changes nothing the runtime does.
 */
export interface HmrUpdateObserver {
	received?(update: HmrUpdateInfo): void;
	/** A re-imported module threw; Vite's client only logs it. */
	importFailed?(error: unknown): void;
	reimported?(): void;
	/** The framework reported its re-render or reboot finished. */
	settled?(): void;
	/** The update failed; `error` is what the overlay shows. */
	failed?(error: unknown): void;
	/**
	 * The device is about to ask the dev server for an app restart. A restart
	 * the dev server requires arrives as the `ns:restart-required` custom
	 * event instead.
	 */
	restarting?(reason: string): void;
	finished?(): void;
	/** In-place loads are followed only while an installed observer has this method. */
	inPlace?(work: HmrInPlaceWork): void;
}

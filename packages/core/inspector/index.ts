import { loadNsInspector } from './load-ns-inspector';
import type { NsInspectorDisposable, NsInspectorModule, NsInspectorSession } from './ns-inspector-types';

/**
 * Inspector domains written in JavaScript, served on any runtime.
 *
 * Runtimes with `ns:inspector` get per-client state, remote objects and node subtypes. Other
 * runtimes are served through the `__registerDomainDispatcher` and `__inspectorSendEvent`
 * globals: one implicit client, domains enabled from the start, events to everyone, and only
 * synchronous handlers. Those globals are used from the first registration, because the runtime
 * may dispatch commands before `ns:inspector` has loaded; once it has, it takes over.
 */

/** Remote-object access for one client. */
export interface InspectorObjects {
	/** A `Runtime.RemoteObject` for `value`, valid for this client only. */
	wrap(value: unknown, options?: { objectGroup?: string; generatePreview?: boolean }): object;
	/** The value behind one of this client's object ids. Throws for an unknown id. */
	unwrap(objectId: string): unknown;
	releaseGroup(objectGroup: string): void;
	/** Makes the getter's value `$0` in this client's console. */
	setInspected(get: () => unknown): void;
}

/** One connected DevTools client. */
export interface InspectorClient {
	readonly closed: boolean;
	emit(method: string, params?: object): void;
	/** Null on runtimes without `ns:inspector`. */
	readonly objects: InspectorObjects | null;
}

export interface InspectorDisposable {
	dispose(): void;
}

/**
 * Answers a command: returns its result, throws an `InspectorError`, or returns `next()` to let
 * the handlers registered after it, then the runtime, answer. Handlers may return a promise only
 * on runtimes with `ns:inspector`.
 */
export type InspectorHandler<P = any> = (params: P, client: InspectorClient, next: () => unknown) => unknown;

export type InspectorBackend = 'ns:inspector' | 'legacy' | 'none';

/** Thrown by a handler to answer with a protocol error. */
export class InspectorError extends Error {
	constructor(
		readonly code: number,
		message: string,
	) {
		super(message);
		this.name = 'InspectorError';
	}
}

interface Listener {
	event: 'enable' | 'disable' | 'close';
	domain?: string;
	fn: (client: InspectorClient) => void;
	ns?: NsInspectorDisposable;
}

interface NodeRegistration {
	prototype: object;
	describe?: (value: object) => string | undefined;
	ns?: NsInspectorDisposable;
}

declare const __registerDomainDispatcher: ((domain: string, ctor: new () => object) => void) | undefined;
declare const __inspectorSendEvent: ((message: string) => void) | undefined;

let mode: 'idle' | 'pending' | InspectorBackend = 'idle';
let ready: Promise<InspectorBackend>;
let ns: NsInspectorModule | null = null;

const provided = new Map<string, { count: number; ns?: NsInspectorDisposable }>();
const chains = new Map<string, { handlers: InspectorHandler[]; ns?: NsInspectorDisposable }>();
const listeners = new Set<Listener>();
const nodeRegistrations = new Set<NodeRegistration>();

const legacyTargets = new Map<string, Record<string, Function>>();
const legacyEnabled = new Set<string>();
let legacyClient: { closed: boolean; emit(method: string, params?: object): void; objects: null };

const clients = new WeakMap<NsInspectorSession, InspectorClient>();

function report(error: unknown) {
	console.error('[inspector]', error);
}

function hasLegacyGlobals(): boolean {
	return typeof __registerDomainDispatcher === 'function';
}

function sendLegacy(method: string, params?: object) {
	if (typeof __inspectorSendEvent === 'function') {
		__inspectorSendEvent(JSON.stringify({ method, params: params ?? {} }));
	}
}

function start() {
	if (mode !== 'idle') {
		return;
	}
	mode = 'pending';
	if (hasLegacyGlobals()) {
		mode = 'legacy';
		legacyClient = { closed: false, emit: sendLegacy, objects: null };
	}
	ready = loadNsInspector().then(
		(module) => {
			if (module) {
				upgrade(module);
			} else if (mode === 'pending') {
				mode = 'none';
			}

			return mode as InspectorBackend;
		},
		(error) => {
			report(error);
			if (mode === 'pending') {
				mode = 'none';
			}

			return mode as InspectorBackend;
		},
	);
}

/** Which runtime mechanism serves the domains, once it is known. */
export function backend(): Promise<InspectorBackend> {
	start();

	return ready;
}

function clientFor(session: NsInspectorSession): InspectorClient {
	let client = clients.get(session);
	if (!client) {
		client = {
			get closed() {
				return session.closed;
			},
			emit: (method, params) => session.emit(method, params),
			objects: {
				wrap: (value, options) => session.wrapObject(value, options),
				unwrap: (objectId) => session.unwrapObject(objectId),
				releaseGroup: (objectGroup) => session.releaseObjectGroup(objectGroup),
				setInspected: (get) => session.addInspectedObject(get),
			},
		};
		clients.set(session, client);
	}

	return client;
}

function runChain(method: string, params: any, client: InspectorClient, end: () => unknown): unknown {
	const handlers = chains.get(method)?.handlers.slice() ?? [];
	const run = (index: number): unknown => {
		if (index === handlers.length) {
			return end();
		}
		let called = false;

		return handlers[index](params, client, () => {
			if (called) {
				throw new Error(`next() was already called for ${method}`);
			}
			called = true;

			return run(index + 1);
		});
	};

	return run(0);
}

function toNsError(error: unknown): unknown {
	return error instanceof InspectorError && ns ? new ns.ProtocolError(error.code, error.message) : error;
}

function domainOf(method: string): [string, string] {
	const dot = method.indexOf('.');

	return [method.slice(0, dot), method.slice(dot + 1)];
}

// Fallback: one dispatcher object per domain, created on first use. The runtimes look a
// command's method up on it when the command arrives, so methods come and go with handlers.

function legacyTarget(domain: string): Record<string, Function> {
	let target = legacyTargets.get(domain);
	if (!target) {
		target = Object.create(null) as Record<string, Function>;
		legacyTargets.set(domain, target);
		const instance = target;
		__registerDomainDispatcher(domain, function LegacyDomainDispatcher() {
			return instance;
		} as unknown as new () => object);
	}

	return target;
}

function installLegacyCommand(method: string) {
	const [domain, command] = domainOf(method);
	if ((command === 'enable' || command === 'disable') && provided.has(domain)) {
		return;
	}
	legacyTarget(domain)[command] = (params: any) => {
		const result = runChain(method, params ?? {}, legacyClient, () => {
			throw new Error(`'${method}' wasn't found`);
		});
		if (result && typeof (result as PromiseLike<unknown>).then === 'function') {
			throw new Error(`${method} answered asynchronously, which needs a runtime with ns:inspector`);
		}

		return result;
	};
}

function fireLegacy(event: 'enable' | 'disable' | 'close', domain?: string) {
	for (const listener of [...listeners]) {
		if (listener.event === event && listener.domain === domain) {
			try {
				listener.fn(legacyClient);
			} catch (error) {
				report(error);
			}
		}
	}
}

function installLegacyDomain(domain: string) {
	const target = legacyTarget(domain);
	target.enable = () => {
		if (!legacyEnabled.has(domain)) {
			legacyEnabled.add(domain);
			fireLegacy('enable', domain);
		}
	};
	target.disable = () => {
		if (legacyEnabled.delete(domain)) {
			fireLegacy('disable', domain);
		}
	};
	// The frontend's `enable` can arrive before the domain is registered, so it starts enabled.
	target.enable();
}

// ns:inspector

function installNsCommand(method: string) {
	const chain = chains.get(method);
	chain.ns = ns.handle(method, (params, session, next) => {
		try {
			const result = runChain(method, params ?? {}, clientFor(session), next);
			if (result && typeof (result as PromiseLike<unknown>).then === 'function') {
				return (result as Promise<unknown>).catch((error) => {
					throw toNsError(error);
				});
			}

			return result;
		} catch (error) {
			throw toNsError(error);
		}
	});
}

function installNsListener(listener: Listener) {
	const fn = (session: NsInspectorSession) => listener.fn(clientFor(session));
	listener.ns = listener.event === 'close' ? ns.on('close', fn) : ns.on(listener.event, listener.domain, fn);
}

function installNsNode(registration: NodeRegistration) {
	if (typeof ns.subtype === 'function') {
		registration.ns = ns.subtype(registration.prototype, 'node', { describe: registration.describe });
	}
}

function upgrade(module: NsInspectorModule) {
	if (mode === 'legacy') {
		for (const domain of [...legacyEnabled]) {
			legacyEnabled.delete(domain);
			fireLegacy('disable', domain);
		}
		fireLegacy('close');
		legacyClient.closed = true;
		// Commands passed on past the last handler must reach V8, not come back here.
		for (const target of legacyTargets.values()) {
			for (const key of Object.keys(target)) {
				delete target[key];
			}
		}
	}
	ns = module;
	mode = 'ns:inspector';
	for (const [domain, entry] of provided) {
		entry.ns = ns.provide(domain);
	}
	for (const method of chains.keys()) {
		installNsCommand(method);
	}
	for (const listener of listeners) {
		installNsListener(listener);
	}
	// Last: once objects are nodes, the frontend sends commands for them by object id.
	for (const registration of nodeRegistrations) {
		installNsNode(registration);
	}
}

// Public API

function disposable(dispose: () => void): InspectorDisposable {
	let disposed = false;

	return Object.freeze({
		dispose() {
			if (!disposed) {
				disposed = true;
				dispose();
			}
		},
	});
}

/**
 * Serves `domain`: its `enable` and `disable` are answered for you, and observed with `on`.
 * Counted, so several parties may provide the same domain.
 */
export function provide(domain: string): InspectorDisposable {
	start();
	let entry = provided.get(domain);
	if (!entry) {
		entry = { count: 0 };
		provided.set(domain, entry);
		if (mode === 'legacy') {
			installLegacyDomain(domain);
		} else if (mode === 'ns:inspector') {
			entry.ns = ns.provide(domain);
		}
	}
	entry.count++;

	return disposable(() => {
		if (--entry.count > 0) {
			return;
		}
		provided.delete(domain);
		entry.ns?.dispose();
		if (mode === 'legacy') {
			const target = legacyTargets.get(domain);
			target?.disable?.();
			delete target?.enable;
			delete target?.disable;
		}
	});
}

/** Adds a handler for `method` (`"DOM.getDocument"`). Handlers run in registration order. */
export function handle<P = any>(method: string, handler: InspectorHandler<P>): InspectorDisposable {
	start();
	let chain = chains.get(method);
	if (!chain) {
		chain = { handlers: [] };
		chains.set(method, chain);
		if (mode === 'legacy') {
			installLegacyCommand(method);
		} else if (mode === 'ns:inspector') {
			installNsCommand(method);
		}
	}
	chain.handlers.push(handler as InspectorHandler);

	return disposable(() => {
		const index = chain.handlers.indexOf(handler as InspectorHandler);
		if (index >= 0) {
			chain.handlers.splice(index, 1);
		}
		if (chain.handlers.length > 0) {
			return;
		}
		chains.delete(method);
		chain.ns?.dispose();
		const [domain, command] = domainOf(method);
		const target = legacyTargets.get(domain);
		if (target && mode === 'legacy') {
			delete target[command];
		}
	});
}

/**
 * Observes a client enabling or disabling a provided domain, or leaving. An `enable` listener
 * also runs for the clients that already have the domain enabled. Runtimes without
 * `ns:inspector` report no departures.
 */
export function on(event: 'enable' | 'disable', domain: string, listener: (client: InspectorClient) => void): InspectorDisposable;
export function on(event: 'close', listener: (client: InspectorClient) => void): InspectorDisposable;
export function on(event: 'enable' | 'disable' | 'close', domainOrListener: string | ((client: InspectorClient) => void), maybeListener?: (client: InspectorClient) => void): InspectorDisposable {
	start();
	const entry: Listener = event === 'close' ? { event, fn: domainOrListener as Listener['fn'] } : { event, domain: domainOrListener as string, fn: maybeListener };
	listeners.add(entry);
	if (mode === 'ns:inspector') {
		installNsListener(entry);
	} else if (mode === 'legacy' && event === 'enable' && legacyEnabled.has(entry.domain)) {
		try {
			entry.fn(legacyClient);
		} catch (error) {
			report(error);
		}
	}

	return disposable(() => {
		listeners.delete(entry);
		entry.ns?.dispose();
	});
}

/**
 * Sends an event (`"DOM.childNodeInserted"`). With `ns:inspector`, it goes to the clients that
 * have its domain enabled; otherwise to every client. `params` may be built per client.
 */
export function emit(method: string, params?: object | ((client: InspectorClient) => object | undefined)): void {
	start();
	if (mode === 'ns:inspector') {
		ns.emit(method, typeof params === 'function' ? (session: NsInspectorSession) => params(clientFor(session)) : params);
	} else if (mode === 'legacy') {
		const value = typeof params === 'function' ? params(legacyClient) : params;
		if (value !== undefined || typeof params !== 'function') {
			sendLegacy(method, value);
		}
	}
}

/**
 * Makes DevTools treat objects with `prototype` on their chain as DOM nodes: rendered as
 * elements in the console, highlighted on hover, revealed by `inspect()`. DevTools then sends
 * `DOM.requestNode` and `Overlay.highlightNode` with object ids, so handle those first.
 * `describe` gives the `name#id.class` label. Does nothing without `ns:inspector`.
 */
export function markAsNode(prototype: object, describe?: (value: object) => string | undefined): InspectorDisposable {
	start();
	const registration: NodeRegistration = { prototype, describe };
	nodeRegistrations.add(registration);
	if (mode === 'ns:inspector') {
		installNsNode(registration);
	}

	return disposable(() => {
		nodeRegistrations.delete(registration);
		registration.ns?.dispose();
	});
}

/**
 * Text-only WebSocket on NSURLSessionWebSocketTask, for Apple runtimes with
 * no global `WebSocket` (tvOS, where `@valor/nativescript-websockets` has no
 * framework slice). Implements only what the HMR transport uses.
 */
import type { WebSocketLike } from './vite-transport.js';

interface NativeError {
	localizedDescription: string;
}

interface NativeWebSocketMessage {
	string: string | null;
}

interface NativeWebSocketTask {
	resume(): void;
	valueForKey(key: string): unknown;
}

interface NativeSession {
	webSocketTaskWithURLProtocols(url: unknown, protocols: string[]): NativeWebSocketTask;
	invalidateAndCancel(): void;
}

interface NativeDelegate {
	socket?: FoundationWebSocket;
}

interface FoundationGlobals {
	NSObject: { extend(methods: Record<string, (...args: never[]) => void>, options: { protocols: unknown[] }): { new (): NativeDelegate } };
	NSURLSessionWebSocketDelegate: unknown;
	NSURLSessionWebSocketTask: {
		prototype: {
			receiveMessageWithCompletionHandler(handler: (message: NativeWebSocketMessage | null, error: NativeError | null) => void): void;
			sendMessageCompletionHandler(message: unknown, handler: (error: NativeError | null) => void): void;
			cancelWithCloseCodeReason(code: number, reason: unknown): void;
		};
	};
	NSURLSessionWebSocketMessage: { alloc(): { initWithString(text: string): unknown } };
	NSURLSession: { sessionWithConfigurationDelegateDelegateQueue(configuration: unknown, delegate: NativeDelegate, queue: unknown): NativeSession };
	NSURLSessionConfiguration: { defaultSessionConfiguration: unknown };
	NSOperationQueue: { mainQueue: unknown };
	NSURL: { URLWithString(url: string): unknown };
}

const CONNECTING = 0;
const OPEN = 1;
const CLOSED = 3;
const NORMAL_CLOSURE = 1000;

function foundation(): FoundationGlobals {
	return globalThis as unknown as FoundationGlobals;
}

export function isFoundationWebSocketAvailable(): boolean {
	return typeof (globalThis as Record<string, unknown>).NSURLSessionWebSocketTask !== 'undefined';
}

let delegateClass: { new (): NativeDelegate } | undefined;

function foundationDelegateClass(): { new (): NativeDelegate } {
	if (delegateClass) return delegateClass;
	const { NSObject, NSURLSessionWebSocketDelegate } = foundation();
	delegateClass = NSObject.extend(
		{
			URLSessionWebSocketTaskDidOpenWithProtocol(this: NativeDelegate) {
				this.socket?.didOpen();
			},
			URLSessionWebSocketTaskDidCloseWithCloseCodeReason(this: NativeDelegate) {
				this.socket?.didClose();
			},
			URLSessionTaskDidCompleteWithError(this: NativeDelegate, _session: unknown, _task: unknown, error: NativeError | null) {
				this.socket?.didComplete(error);
			},
		},
		{ protocols: [NSURLSessionWebSocketDelegate] },
	);
	return delegateClass;
}

// Nothing else holds a socket while it connects: the session only retains the
// native delegate, whose JS `socket` expando lives as long as its JS wrapper.
const liveSockets = new Set<FoundationWebSocket>();

type Listener = { fn: (event: any) => void; once: boolean };

class FoundationWebSocket implements WebSocketLike {
	readonly OPEN = OPEN;
	readyState = CONNECTING;

	private readonly listeners = new Map<string, Listener[]>();
	private readonly delegate: NativeDelegate;
	private readonly session: NativeSession;
	private readonly task: NativeWebSocketTask;

	constructor(url: string, protocol: string) {
		const native = foundation();
		const Delegate = foundationDelegateClass();
		this.delegate = new Delegate();
		this.delegate.socket = this;
		// Delegate callbacks and completion handlers run on the main queue, the JS thread.
		this.session = native.NSURLSession.sessionWithConfigurationDelegateDelegateQueue(native.NSURLSessionConfiguration.defaultSessionConfiguration, this.delegate, native.NSOperationQueue.mainQueue);
		// Vite only upgrades requests carrying its subprotocol (`vite-hmr` / `vite-ping`).
		this.task = this.session.webSocketTaskWithURLProtocols(native.NSURL.URLWithString(url), protocol ? [protocol] : []);
		liveSockets.add(this);
		this.task.resume();
	}

	addEventListener(type: string, fn: (event: any) => void, options?: { once?: boolean }): void {
		const list = this.listeners.get(type) ?? [];
		list.push({ fn, once: !!options?.once });
		this.listeners.set(type, list);
	}

	removeEventListener(type: string, fn: (event: any) => void): void {
		const list = this.listeners.get(type);
		if (list)
			this.listeners.set(
				type,
				list.filter((listener) => listener.fn !== fn),
			);
	}

	send(data: string): void {
		if (this.readyState !== OPEN) throw new Error('WebSocket is not open');
		const native = foundation();
		// Through the prototype: the task is a private Foundation subclass the
		// runtime may not map back to NSURLSessionWebSocketTask.
		native.NSURLSessionWebSocketTask.prototype.sendMessageCompletionHandler.call(this.task, native.NSURLSessionWebSocketMessage.alloc().initWithString(data), (error) => {
			if (error && this.readyState === OPEN) this.emit('error', { message: error.localizedDescription });
		});
	}

	close(): void {
		if (this.readyState === CLOSED) return;
		foundation().NSURLSessionWebSocketTask.prototype.cancelWithCloseCodeReason.call(this.task, NORMAL_CLOSURE, null);
		this.didClose();
	}

	didOpen(): void {
		if (this.readyState !== CONNECTING) return;
		this.readyState = OPEN;
		this.emit('open', {});
		this.receive();
	}

	didClose(): void {
		if (this.readyState === CLOSED) return;
		this.readyState = CLOSED;
		this.session.invalidateAndCancel();
		this.delegate.socket = undefined;
		liveSockets.delete(this);
		this.emit('close', {});
	}

	didComplete(error: NativeError | null): void {
		if (error && this.readyState !== CLOSED && !this.closedNormally()) this.emit('error', { message: error.localizedDescription });
		this.didClose();
	}

	private closedNormally(): boolean {
		return Number(this.task.valueForKey('closeCode')) === NORMAL_CLOSURE;
	}

	private receive(): void {
		foundation().NSURLSessionWebSocketTask.prototype.receiveMessageWithCompletionHandler.call(this.task, (message, error) => {
			if (this.readyState !== OPEN) return;
			if (error) {
				if (!this.closedNormally()) this.emit('error', { message: error.localizedDescription });
				this.close();
				return;
			}
			// Vite's HMR protocol is text-only; binary frames arrive with a null `string`.
			if (message?.string != null) this.emit('message', { data: message.string });
			this.receive();
		});
	}

	private emit(type: string, event: unknown): void {
		for (const listener of [...(this.listeners.get(type) ?? [])]) {
			if (listener.once) this.removeEventListener(type, listener.fn);
			listener.fn(event);
		}
	}
}

export function createFoundationWebSocket(url: string, protocol: string): WebSocketLike {
	return new FoundationWebSocket(url, protocol);
}

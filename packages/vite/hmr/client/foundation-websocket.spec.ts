import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('@nativescript/core', () => ({ Application: undefined, addTaggedAdditionalCSS: vi.fn(), removeTaggedAdditionalCSS: vi.fn() }));
vi.mock('ns:module', () => ({ default: {} }));
import { createFoundationWebSocket, isFoundationWebSocketAvailable } from './foundation-websocket.js';
import { createViteSocketTransport, waitForSuccessfulPing } from './vite-transport.js';
import { createNsHmrRuntime } from './index.js';

type Handler = (...args: unknown[]) => void;

interface FakeTask {
	url: string;
	protocols: string[];
	closeCode: number;
	resumed: boolean;
	cancelledWith?: number;
	sent: string[];
	pendingReceive?: (message: unknown, error: unknown) => void;
	delegate: Record<string, Handler>;
	valueForKey(key: string): unknown;
	resume(): void;
}

const tasks: FakeTask[] = [];
let invalidated = 0;

const FOUNDATION_GLOBALS = ['NSObject', 'NSURLSessionWebSocketDelegate', 'NSURLSessionWebSocketTask', 'NSURLSessionWebSocketMessage', 'NSURLSession', 'NSURLSessionConfiguration', 'NSOperationQueue', 'NSURL'] as const;

function installFoundation(): void {
	const globals: Record<string, unknown> = {
		NSObject: {
			extend(methods: Record<string, Handler>) {
				return class {
					constructor() {
						Object.assign(this, methods);
					}
				};
			},
		},
		NSURLSessionWebSocketDelegate: {},
		NSURLSessionWebSocketTask: {
			prototype: {
				receiveMessageWithCompletionHandler(this: FakeTask, handler: FakeTask['pendingReceive']) {
					this.pendingReceive = handler;
				},
				sendMessageCompletionHandler(this: FakeTask, message: { text: string }, handler: (error: unknown) => void) {
					this.sent.push(message.text);
					handler(null);
				},
				cancelWithCloseCodeReason(this: FakeTask, code: number) {
					this.cancelledWith = code;
				},
			},
		},
		NSURLSessionWebSocketMessage: { alloc: () => ({ initWithString: (text: string) => ({ text }) }) },
		NSURLSession: {
			sessionWithConfigurationDelegateDelegateQueue(_configuration: unknown, delegate: FakeTask['delegate']) {
				return {
					webSocketTaskWithURLProtocols(url: string, protocols: string[]): FakeTask {
						const task: FakeTask = {
							url,
							protocols,
							closeCode: 0,
							resumed: false,
							sent: [],
							delegate,
							valueForKey(key: string) {
								return (this as unknown as Record<string, unknown>)[key];
							},
							resume() {
								this.resumed = true;
							},
						};
						tasks.push(task);
						return task;
					},
					invalidateAndCancel() {
						invalidated += 1;
					},
				};
			},
		},
		NSURLSessionConfiguration: { defaultSessionConfiguration: {} },
		NSOperationQueue: { mainQueue: {} },
		NSURL: { URLWithString: (url: string) => url },
	};
	for (const [name, value] of Object.entries(globals)) {
		Object.defineProperty(globalThis, name, { value, configurable: true });
	}
}

function uninstallFoundation(): void {
	for (const name of FOUNDATION_GLOBALS) delete (globalThis as Record<string, unknown>)[name];
}

const open = (task: FakeTask) => task.delegate.URLSessionWebSocketTaskDidOpenWithProtocol();
const fail = (task: FakeTask, message: string) => task.delegate.URLSessionTaskDidCompleteWithError(null, null, { localizedDescription: message });

const WS_URL = 'ws://127.0.0.1:5173/?token=tok';

describe('Foundation WebSocket', () => {
	beforeEach(() => {
		tasks.length = 0;
		invalidated = 0;
		installFoundation();
	});

	afterEach(() => {
		uninstallFoundation();
		vi.unstubAllGlobals();
	});

	it('is only available where NSURLSessionWebSocketTask exists', () => {
		expect(isFoundationWebSocketAvailable()).toBe(true);
		uninstallFoundation();
		expect(isFoundationWebSocketAvailable()).toBe(false);
	});

	it('opens with the subprotocol, exchanges text frames and keeps receiving', () => {
		const socket = createFoundationWebSocket(WS_URL, 'vite-hmr');
		const received: unknown[] = [];
		let opened = 0;
		socket.addEventListener('open', () => (opened += 1), { once: true });
		socket.addEventListener('message', (event) => received.push(event.data));
		const [task] = tasks;

		expect(task).toMatchObject({ url: WS_URL, protocols: ['vite-hmr'], resumed: true });
		expect(socket.readyState).toBe(0);
		expect(() => socket.send('early')).toThrow(/not open/);

		open(task);
		expect(socket.readyState).toBe(socket.OPEN);
		expect(opened).toBe(1);

		socket.send('hello');
		expect(task.sent).toEqual(['hello']);

		task.pendingReceive?.({ string: 'one' }, null);
		task.pendingReceive?.({ string: null }, null);
		task.pendingReceive?.({ string: 'two' }, null);
		expect(received).toEqual(['one', 'two']);
	});

	it('reports a connection failure, then closes', () => {
		const socket = createFoundationWebSocket(WS_URL, 'vite-hmr');
		const events: string[] = [];
		socket.addEventListener('error', (event) => events.push(`error:${event.message}`));
		socket.addEventListener('close', () => events.push('close'));

		fail(tasks[0], 'Could not connect to the server.');

		expect(events).toEqual(['error:Could not connect to the server.', 'close']);
		expect(socket.readyState).toBe(3);
		expect(invalidated).toBe(1);
	});

	it('treats a normal server close as a clean shutdown', () => {
		const socket = createFoundationWebSocket(WS_URL, 'vite-hmr');
		const events: string[] = [];
		socket.addEventListener('error', () => events.push('error'));
		socket.addEventListener('close', () => events.push('close'));
		const [task] = tasks;
		open(task);

		task.closeCode = 1000;
		task.pendingReceive?.(null, { localizedDescription: 'Socket closed' });
		fail(task, 'Socket closed');

		expect(events).toEqual(['close']);
	});

	it('cancels the task once and stops delivering to removed listeners', () => {
		const socket = createFoundationWebSocket(WS_URL, 'vite-hmr');
		let closes = 0;
		const removed = vi.fn();
		socket.addEventListener('close', () => (closes += 1));
		socket.addEventListener('close', removed);
		socket.removeEventListener('close', removed);
		open(tasks[0]);

		socket.close();
		socket.close();
		tasks[0].delegate.URLSessionWebSocketTaskDidCloseWithCloseCodeReason();

		expect(tasks[0].cancelledWith).toBe(1000);
		expect(closes).toBe(1);
		expect(removed).not.toHaveBeenCalled();
		expect(invalidated).toBe(1);
	});

	it("carries Vite's transport and ping handshake", async () => {
		const pinged = waitForSuccessfulPing('ws://127.0.0.1:5173/', createFoundationWebSocket, 1);
		expect(tasks[0].protocols).toEqual(['vite-ping']);
		open(tasks[0]);
		await pinged;
		expect(tasks[0].cancelledWith).toBe(1000);

		const payloads: unknown[] = [];
		const transport = createViteSocketTransport({ url: WS_URL, protocol: 'vite-hmr', createSocket: createFoundationWebSocket });
		const connected = transport.connect({ onMessage: (payload) => payloads.push(payload), onDisconnection() {} });
		open(tasks[1]);
		await connected;
		tasks[1].pendingReceive?.({ string: JSON.stringify({ type: 'connected' }) }, null);
		await transport.send({ type: 'custom', event: 'x' });

		expect(payloads).toContainEqual({ type: 'connected' });
		expect(tasks[1].sent).toEqual([JSON.stringify({ type: 'custom', event: 'x' })]);
		transport.disconnect();
	});

	it('is what the HMR client connects with when no WebSocket global is installed', async () => {
		// Node ships a global WebSocket.
		vi.stubGlobal('WebSocket', undefined);
		const runtime = createNsHmrRuntime({ wsUrl: WS_URL, wsProtocol: 'vite-hmr', entryUrl: 'http://127.0.0.1:5173/src/app.ts', origin: 'http://127.0.0.1:5173' });
		const connected = runtime.connect();
		expect(tasks.map(({ url, protocols }) => ({ url, protocols }))).toEqual([{ url: WS_URL, protocols: ['vite-hmr'] }]);
		open(tasks[0]);
		await connected;
		runtime.transport.disconnect();
	});

	it('leaves the HMR client on the WebSocket global when one is installed', () => {
		const created: unknown[][] = [];
		vi.stubGlobal(
			'WebSocket',
			class {
				readonly OPEN = 1;
				readyState = 0;
				constructor(...args: unknown[]) {
					created.push(args);
				}
				addEventListener() {}
				removeEventListener() {}
				send() {}
				close() {}
			},
		);
		const runtime = createNsHmrRuntime({ wsUrl: WS_URL, wsProtocol: 'vite-hmr', entryUrl: 'http://127.0.0.1:5173/src/app.ts', origin: 'http://127.0.0.1:5173' });
		void runtime.connect();
		expect(created).toEqual([[WS_URL, 'vite-hmr']]);
		expect(tasks).toEqual([]);
	});
});

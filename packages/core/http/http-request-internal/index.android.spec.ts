import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { network } = vi.hoisted(() => ({ network: { current: null as any } }));
vi.mock('../../debugger', () => ({ getNetwork: () => network.current }));
vi.mock('../../platform/screen', () => ({ Screen: { mainScreen: { widthPixels: 1080, heightPixels: 1920 } } }));
vi.mock('../../utils', () => ({ isObject: (value: unknown) => typeof value === 'object' && value !== null }));
vi.mock('../../utils/android-runtime-version', () => ({ runtimeCopiesTypedArraysToByteArrays: () => true }));

import { requestInternal } from './index.android';

interface Callback {
	onComplete(result: any, context: number): void;
	onError(error: string, context: number): void;
}

describe('requestInternal network debugging (Android)', () => {
	let saved: Record<string, any>;
	let callback: Callback;
	let requestId: number;
	let debugRequest: Record<string, any>;

	beforeEach(() => {
		saved = { org: (global as any).org, java: (global as any).java };
		(global as any).org = {
			nativescript: {
				widgets: {
					Async: {
						CompleteCallback: class {
							constructor(implementation: Callback) {
								Object.assign(this, implementation);
							}
						},
						Http: {
							RequestOptions: class {},
							KeyValuePair: class {},
							MakeRequest: (_options: any, completeCallback: Callback, context: { value: number }) => {
								callback = completeCallback;
								requestId = context.value;
							},
						},
					},
				},
			},
		};
		(global as any).java = {
			lang: {
				Integer: class {
					constructor(readonly value: number) {}
				},
			},
		};
		debugRequest = { requestWillBeSent: vi.fn(), responseReceived: vi.fn(), loadingFinished: vi.fn(), loadingFailed: vi.fn() };
		network.current = { create: () => debugRequest };
	});

	afterEach(() => {
		Object.assign(global, saved);
		network.current = null;
	});

	function result(fields: Record<string, any>) {
		const headers: [string, string][] = fields.headers ?? [];
		return {
			url: 'https://example.com/api',
			statusCode: 200,
			statusText: 'OK',
			raw: null,
			error: null,
			...fields,
			headers: { size: () => headers.length, get: (index: number) => ({ key: headers[index][0], value: headers[index][1] }) },
		};
	}

	it('reports a request that could not be made', async () => {
		const promise = requestInternal({ url: 'http://127.0.0.1:9/' });
		callback.onError('Failed to connect to /127.0.0.1:9', requestId);
		callback.onError('Failed to connect to /127.0.0.1:9', requestId);

		await expect(promise).rejects.toThrow('Failed to connect to /127.0.0.1:9');
		expect(debugRequest.loadingFailed).toHaveBeenCalledTimes(1);
		expect(debugRequest.loadingFailed).toHaveBeenCalledWith('Failed to connect to /127.0.0.1:9');
	});

	it('reports a request that failed with an exception', async () => {
		const promise = requestInternal({ url: 'http://127.0.0.1:9/' });
		callback.onComplete(result({ error: { toString: () => 'java.net.ConnectException: Connection refused' } }), requestId);

		await expect(promise).rejects.toThrow('java.net.ConnectException: Connection refused');
		expect(debugRequest.loadingFailed).toHaveBeenCalledWith('java.net.ConnectException: Connection refused');
		expect(debugRequest.loadingFinished).not.toHaveBeenCalled();
	});

	it('reports the body size when loading finishes', async () => {
		const promise = requestInternal({ url: 'https://example.com/api' });
		callback.onComplete(result({ raw: { size: () => 42 }, headers: [['content-type', 'application/json; charset=utf-8']] }), requestId);

		await expect(promise).resolves.toEqual(expect.objectContaining({ statusCode: 200 }));
		expect(debugRequest.mimeType).toBe('application/json');
		expect(debugRequest.loadingFinished).toHaveBeenCalledWith(42);
	});

	it('reports an empty body as zero bytes', async () => {
		const promise = requestInternal({ url: 'https://example.com/api', method: 'HEAD' });
		callback.onComplete(result({ raw: null }), requestId);
		await promise;

		expect(debugRequest.loadingFinished).toHaveBeenCalledWith(0);
	});
});

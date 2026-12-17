import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { network } = vi.hoisted(() => ({ network: { current: null as any } }));
vi.mock('../../debugger', () => ({ getNetwork: () => network.current }));
vi.mock('../../utils/native-helper', () => ({ isRealDevice: () => false }));

import { requestInternal } from './index.ios';

type Completion = (data: any, response: any, error: any) => void;

describe('requestInternal network debugging (iOS)', () => {
	let saved: Record<string, any>;
	let complete: Completion;
	let debugRequest: Record<string, any>;

	beforeEach(() => {
		const names = ['NSMutableURLRequest', 'NSURL', 'NSURLSession', 'NSHTTPURLResponse', 'NSURLErrorCancelled', 'UIUserInterfaceIdiom'];
		saved = Object.fromEntries(names.map((name) => [name, (global as any)[name]]));
		Object.assign(global, {
			NSURL: { URLWithString: (url: string) => ({ url }) },
			NSMutableURLRequest: { requestWithURL: () => ({ setValueForHTTPHeaderField() {} }) },
			NSURLSession: {
				sessionWithConfigurationDelegateDelegateQueue: () => ({
					dataTaskWithRequestCompletionHandler: (_request: any, handler: Completion) => {
						complete = handler;
						return { resume() {} };
					},
				}),
			},
			NSHTTPURLResponse: { localizedStringForStatusCode: () => 'no error' },
			NSURLErrorCancelled: -999,
			UIUserInterfaceIdiom: { Phone: 0 },
		});
		debugRequest = { requestWillBeSent: vi.fn(), responseReceived: vi.fn(), loadingFinished: vi.fn(), loadingFailed: vi.fn() };
		network.current = { create: () => debugRequest };
	});

	afterEach(() => {
		Object.assign(global, saved);
		network.current = null;
	});

	function jsonResponse() {
		return {
			statusCode: 200,
			MIMEType: 'application/json',
			allHeaderFields: { enumerateKeysAndObjectsUsingBlock: (fn: Function) => fn('Content-Type', 'application/json') },
		};
	}

	it('reports a failed request with the error text', async () => {
		const promise = requestInternal({ url: 'http://127.0.0.1:9/' });
		complete(null, null, { code: -1004, localizedDescription: 'Could not connect to the server.' });

		await expect(promise).rejects.toThrow('Could not connect to the server.');
		expect(debugRequest.loadingFailed).toHaveBeenCalledWith('Could not connect to the server.', false);
		expect(debugRequest.loadingFinished).not.toHaveBeenCalled();
	});

	it('reports a cancelled request as canceled', async () => {
		const promise = requestInternal({ url: 'https://example.com/api' });
		complete(null, null, { code: -999, localizedDescription: 'cancelled' });

		await expect(promise).rejects.toThrow('cancelled');
		expect(debugRequest.loadingFailed).toHaveBeenCalledWith('cancelled', true);
	});

	it('reports the body size when loading finishes', async () => {
		const promise = requestInternal({ url: 'https://example.com/api' });
		complete({ length: 42 }, jsonResponse(), null);

		await expect(promise).resolves.toEqual(expect.objectContaining({ statusCode: 200 }));
		expect(debugRequest.mimeType).toBe('application/json');
		expect(debugRequest.loadingFinished).toHaveBeenCalledWith(42);
		expect(debugRequest.loadingFailed).not.toHaveBeenCalled();
	});

	it('sends no header size it cannot measure', async () => {
		const promise = requestInternal({ url: 'https://example.com/api', headers: { Accept: 'application/json' } });
		complete({ length: 0 }, jsonResponse(), null);
		await promise;

		expect(debugRequest.requestWillBeSent.mock.calls[0][0]).not.toHaveProperty('headersSize');
		expect(debugRequest.responseReceived.mock.calls[0][0]).not.toHaveProperty('headersSize');
	});
});

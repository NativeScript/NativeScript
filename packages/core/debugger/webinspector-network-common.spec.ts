import { beforeEach, describe, expect, it, vi } from 'vitest';

const { emit } = vi.hoisted(() => ({ emit: vi.fn() }));
vi.mock('../inspector', () => ({ emit }));

import { NetworkDomain } from './InspectorBackendCommands';
import { Request, isTextMimeType, resourceTypeForMimeType } from './webinspector-network-common';

function createRequest(enabled = true) {
	return new Request({ enabled, events: new NetworkDomain.NetworkFrontend() }, '7');
}

function emitted() {
	return emit.mock.calls.map(([method, params]) => ({ method, params }));
}

describe('webinspector network', () => {
	beforeEach(() => {
		emit.mockClear();
		(global as any).__inspectorTimestamp = () => 1700000000;
	});

	describe('resourceTypeForMimeType', () => {
		it.each([
			['application/json', 'Fetch'],
			['application/json; charset=utf-8', 'Fetch'],
			['text/html', 'Fetch'],
			['application/javascript', 'Fetch'],
			['application/octet-stream', 'Fetch'],
			[undefined, 'Fetch'],
			['image/png', 'Image'],
			['font/woff2', 'Font'],
			['text/css', 'Stylesheet'],
			['Text/CSS; charset=utf-8', 'Stylesheet'],
		])('maps %s to %s', (mimeType, resourceType) => {
			expect(resourceTypeForMimeType(mimeType)).toBe(resourceType);
		});
	});

	describe('isTextMimeType', () => {
		it.each(['application/json', 'application/problem+json', 'text/plain', 'text/csv', 'application/xml', 'application/javascript', 'application/x-www-form-urlencoded'])('treats %s as text', (mimeType) => {
			expect(isTextMimeType(mimeType)).toBe(true);
		});

		it.each(['image/png', 'application/octet-stream', 'application/pdf', 'font/woff2', undefined])('treats %s as binary', (mimeType) => {
			expect(isTextMimeType(mimeType)).toBe(false);
		});
	});

	describe('Request', () => {
		it('announces a request made from code', () => {
			const request = createRequest();
			const sent = { url: 'https://example.com/api', method: 'GET', headers: {} };

			request.requestWillBeSent(sent);

			expect(emitted()).toEqual([
				{
					method: 'Network.requestWillBeSent',
					params: expect.objectContaining({ requestId: '7', documentURL: sent.url, request: sent, timestamp: 1700000000, initiator: { type: 'other' }, type: 'Fetch' }),
				},
			]);
		});

		it('types a JSON response as Fetch and keeps its body as text', () => {
			const request = createRequest();
			request.mimeType = 'application/json';

			request.responseReceived({ url: 'https://example.com/api', status: 200, statusText: 'OK', headers: {}, mimeType: 'application/json' });

			expect(request.hasTextContent).toBe(true);
			expect(emitted()).toEqual([
				{
					method: 'Network.responseReceived',
					params: expect.objectContaining({ requestId: '7', type: 'Fetch', response: expect.objectContaining({ mimeType: 'application/json', encodedDataLength: 0 }) }),
				},
			]);
		});

		it('keeps a binary body out of the text path', () => {
			const request = createRequest();
			request.mimeType = 'application/octet-stream';

			expect(request.resourceType).toBe('Fetch');
			expect(request.hasTextContent).toBe(false);
		});

		it('reports the body size when loading finishes', () => {
			const request = createRequest();

			request.loadingFinished(1234);

			expect(emitted()).toEqual([
				{ method: 'Network.dataReceived', params: { requestId: '7', timestamp: 1700000000, dataLength: 1234, encodedDataLength: 1234 } },
				{ method: 'Network.loadingFinished', params: { requestId: '7', timestamp: 1700000000, encodedDataLength: 1234 } },
			]);
		});

		it('finishes without data events when no size is given', () => {
			const request = createRequest();

			request.loadingFinished();

			expect(emitted()).toEqual([{ method: 'Network.loadingFinished', params: { requestId: '7', timestamp: 1700000000, encodedDataLength: undefined } }]);
		});

		it('reports a failure with its resource type', () => {
			const request = createRequest();

			request.loadingFailed('Could not connect to the server.');

			expect(emitted()).toEqual([
				{
					method: 'Network.loadingFailed',
					params: { requestId: '7', timestamp: 1700000000, type: 'Fetch', errorText: 'Could not connect to the server.', canceled: false },
				},
			]);
		});

		it('reports a canceled request', () => {
			const request = createRequest();

			request.loadingFailed('cancelled', true);

			expect(emitted()[0].params).toEqual(expect.objectContaining({ errorText: 'cancelled', canceled: true }));
		});

		it('sends nothing while the domain is disabled', () => {
			const request = createRequest(false);

			request.requestWillBeSent({ url: 'https://example.com', method: 'GET', headers: {} });
			request.responseReceived({ url: 'https://example.com', status: 200, statusText: 'OK', headers: {}, mimeType: 'text/plain' });
			request.loadingFinished(10);
			request.loadingFailed('failed');

			expect(emit).not.toHaveBeenCalled();
		});
	});
});

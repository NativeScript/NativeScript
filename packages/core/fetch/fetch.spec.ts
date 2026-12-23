import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AbortController } from '../abortcontroller';
import type { HttpStreamResponse } from '../http/http-request-internal';
import { Blob } from '../xhr';

const server = vi.hoisted(() => ({
	streams: [] as any[],
	chunks: [] as (Uint8Array | Error | Promise<Uint8Array>)[],
	statusCode: 200,
	headers: {} as Record<string, string | string[]>,
	acceptedWrites: Infinity,
	write: undefined as (() => Promise<void>) | undefined,
}));

vi.mock('../http/http-request-internal', () => ({
	requestInternal: vi.fn(),
	addHeader: vi.fn(),
	HttpStream: class {
		written: Uint8Array[] = [];
		readCount = 0;
		isAborted = false;
		isRequestEnded = false;
		private rejectAborted: (error: Error) => void;
		private aborted = new Promise<never>((resolve, reject) => (this.rejectAborted = reject));

		constructor(
			public options: any,
			public streamsRequest: boolean,
		) {
			this.aborted.catch(() => {});
			server.streams.push(this);
		}

		private step<T>(result: T | Promise<T>): Promise<T> {
			return Promise.race([this.aborted, result]);
		}

		open(): Promise<void> {
			return this.step(undefined);
		}

		async write(chunk: Uint8Array): Promise<boolean> {
			await this.step(server.write?.());
			this.written.push(chunk);
			return this.written.length < server.acceptedWrites;
		}

		async getResponse(): Promise<HttpStreamResponse> {
			await this.step(undefined);
			this.isRequestEnded = true;
			return { statusCode: server.statusCode, headers: server.headers };
		}

		async read(): Promise<Uint8Array | null> {
			this.readCount++;
			const chunk = await this.step(server.chunks.shift() ?? null);
			if (chunk instanceof Error) {
				throw chunk;
			}
			return chunk;
		}

		abort(): void {
			this.isAborted = true;
			this.rejectAborted(new Error('Aborted'));
		}
	},
}));

import { fetch, Request, Response } from './index';

const url = 'https://example.com';
const bytes = (...values: number[]) => new Uint8Array(values);
const encode = (text: string) => new TextEncoder().encode(text);

function streamOf(...chunks: any[]): ReadableStream<Uint8Array> {
	return new ReadableStream({
		pull(controller) {
			if (chunks.length) {
				controller.enqueue(chunks.shift());
			} else {
				controller.close();
			}
		},
	});
}

function settle(): Promise<void> {
	return new Promise((resolve) => setTimeout(resolve));
}

beforeEach(() => {
	Object.assign(server, { streams: [], chunks: [], statusCode: 200, headers: {}, acceptedWrites: Infinity, write: undefined });
});

describe('Request with a stream body', () => {
	const init = (body: any) => ({ method: 'POST', body, duplex: 'half' as const });

	it('resolves arrayBuffer with the bytes', async () => {
		const request = new Request('about:blank', init(streamOf(bytes(1), bytes(2, 3))));
		expect(new Uint8Array(await request.arrayBuffer())).toEqual(bytes(1, 2, 3));
		expect(request.bodyUsed).toBe(true);
		await expect(request.text()).rejects.toThrow('Already read');
	});

	it('sets no content type', () => {
		expect(new Request(url, init(streamOf())).headers.has('content-type')).toBe(false);
	});

	it('hands out the stream it was given', () => {
		const stream = streamOf();
		expect(new Request(url, init(stream)).body).toBe(stream);
	});

	it('requires half duplex', () => {
		expect(() => new Request(url, { method: 'POST', body: streamOf() })).toThrow(TypeError);
	});

	it('rejects a locked stream', () => {
		const stream = streamOf();
		stream.getReader();
		expect(() => new Request(url, init(stream))).toThrow(TypeError);
	});

	it('accepts streams of another implementation', async () => {
		const native = streamOf(bytes(7));
		const foreign = { locked: false, getReader: () => native.getReader(), cancel: () => native.cancel() };
		expect(new Uint8Array(await new Request(url, init(foreign)).arrayBuffer())).toEqual(bytes(7));
	});

	it('rejects chunks that are not bytes', async () => {
		await expect(new Request(url, init(streamOf('text'))).arrayBuffer()).rejects.toThrow(TypeError);
	});

	it('clones', async () => {
		const request = new Request(url, init(streamOf(bytes(1), bytes(2))));
		const clone = request.clone();
		expect(new Uint8Array(await request.arrayBuffer())).toEqual(bytes(1, 2));
		expect(new Uint8Array(await clone.arrayBuffer())).toEqual(bytes(1, 2));
	});

	it('moves its body to a request made from it', async () => {
		const request = new Request(url, init(streamOf(bytes(1))));
		const moved = new Request(request);
		expect(request.bodyUsed).toBe(true);
		expect(new Uint8Array(await moved.arrayBuffer())).toEqual(bytes(1));
	});
});

describe('fetch with a stream body', () => {
	const send = (body: any, signal?: any) => fetch(url, { method: 'POST', body, duplex: 'half', headers: { 'Content-Length': '3' }, signal });

	it('writes the chunks without copying them', async () => {
		const source = bytes(9, 1, 2, 3, 9);
		const chunk = source.subarray(1, 4);
		await send(streamOf(chunk));
		const [stream] = server.streams;
		expect(stream.streamsRequest).toBe(true);
		expect(stream.options).toMatchObject({ url, method: 'POST', headers: { 'content-length': '3' } });
		expect(stream.options.content).toBeUndefined();
		expect(stream.written).toEqual([bytes(1, 2, 3)]);
		expect(stream.written[0].buffer).toBe(source.buffer);
		expect(stream.isRequestEnded).toBe(true);
	});

	it('asks for a chunk only once the last one is written', async () => {
		let releaseWrite: () => void;
		server.write = () => new Promise((resolve) => (releaseWrite = resolve));
		let pullCount = 0;
		const body = new ReadableStream(
			{
				pull(controller) {
					pullCount++;
					controller.enqueue(bytes(pullCount));
					if (pullCount === 3) {
						controller.close();
					}
				},
			},
			{ highWaterMark: 0 },
		);
		const response = send(body);
		for (let expected = 1; expected <= 3; expected++) {
			await settle();
			expect(pullCount).toBe(expected);
			releaseWrite();
		}
		await response;
	});

	it('rejects with the error of the stream and stops the transfer', async () => {
		const failure = new Error('disk');
		const body = new ReadableStream({
			pull() {
				throw failure;
			},
		});
		await expect(send(body)).rejects.toMatchObject({ name: 'TypeError', message: 'Network request failed', cause: failure });
		expect(server.streams[0]).toMatchObject({ isAborted: true, isRequestEnded: false });
	});

	it('cancels the stream when the network fails', async () => {
		const failure = new Error('network');
		server.write = () => Promise.reject(failure);
		const cancel = vi.fn();
		const body = new ReadableStream({ pull: (controller) => controller.enqueue(bytes(1)), cancel });
		await expect(send(body)).rejects.toMatchObject({ cause: failure });
		expect(cancel).toHaveBeenCalledWith(failure);
	});

	it('cancels the stream when the server stops reading', async () => {
		server.acceptedWrites = 1;
		server.statusCode = 413;
		const cancel = vi.fn();
		const body = new ReadableStream({ pull: (controller) => controller.enqueue(bytes(1)), cancel });
		expect((await send(body)).status).toBe(413);
		expect(cancel).toHaveBeenCalled();
	});

	it('never ends the request body when aborted while waiting for a chunk', async () => {
		const controller = new AbortController();
		const cancel = vi.fn();
		const response = send(new ReadableStream({ cancel }), controller.signal);
		await settle();
		controller.abort();
		await expect(response).rejects.toMatchObject({ name: 'AbortError' });
		await settle();
		expect(cancel).toHaveBeenCalled();
		expect(server.streams[0]).toMatchObject({ isAborted: true, isRequestEnded: false });
	});
});

describe('fetch with other bodies', () => {
	const content = async (body: any) => {
		await fetch(url, { method: 'POST', body });
		expect(server.streams[0].streamsRequest).toBe(false);
		return server.streams[0].options.content;
	};

	it('sends text', async () => expect(await content('text')).toBe('text'));
	it('sends the bytes of a view', async () => expect(await content(bytes(1, 2, 3).subarray(1))).toEqual(bytes(2, 3)));
	it('sends the bytes of a Blob', async () => expect(await content(new Blob([bytes(1, 2)]))).toEqual(bytes(1, 2)));
	it('sends URLSearchParams as text', async () => expect(await content(new URLSearchParams({ key: 'a b' }))).toBe('key=a+b'));
	it('sends nothing without a body', async () => expect(await content(undefined)).toBeUndefined());
});

describe('Response of fetch', () => {
	it('resolves before the body arrives', async () => {
		let sendChunk: (chunk: Uint8Array) => void;
		server.chunks = [new Promise((resolve) => (sendChunk = resolve))];
		server.headers = { 'Content-Type': 'text/plain', 'X-Value': ['a', 'b'] };
		const response = await fetch(url);
		expect(response).toMatchObject({ status: 200, statusText: 'OK', ok: true });
		expect(response.headers.get('x-value')).toBe('a, b');
		const text = response.text();
		sendChunk(encode('done'));
		expect(await text).toBe('done');
	});

	it('decodes characters split between chunks', async () => {
		const encoded = encode('a€b');
		server.chunks = [encoded.slice(0, 2), encoded.slice(2)];
		expect(await (await fetch(url)).text()).toBe('a€b');
	});

	it('reads json, arrayBuffer and blob', async () => {
		server.headers = { 'Content-Type': 'application/json' };
		server.chunks = [encode('{"a":'), encode('1}')];
		expect(await (await fetch(url)).json()).toEqual({ a: 1 });
		server.chunks = [bytes(1), bytes(2)];
		expect(await (await fetch(url)).arrayBuffer()).toEqual(bytes(1, 2).buffer);
		server.chunks = [bytes(1), bytes(2)];
		const blob = await (await fetch(url)).blob();
		expect(blob).toMatchObject({ size: 2, type: 'application/json' });
	});

	it('streams the body', async () => {
		server.chunks = [bytes(1), bytes(2)];
		const response = await fetch(url);
		const reader = response.body.getReader();
		expect(response.bodyUsed).toBe(false);
		expect(await reader.read()).toEqual({ done: false, value: bytes(1) });
		expect(response.bodyUsed).toBe(true);
		expect(await reader.read()).toEqual({ done: false, value: bytes(2) });
		expect((await reader.read()).done).toBe(true);
		await expect(response.text()).rejects.toThrow('Already read');
	});

	it('stops reading ahead at a limit', async () => {
		server.chunks = Array.from({ length: 20 }, () => new Uint8Array(64 * 1024));
		const response = await fetch(url);
		await settle();
		expect(server.streams[0].readCount).toBe(4);
		const reader = response.body.getReader();
		await reader.read();
		await settle();
		expect(server.streams[0].readCount).toBe(5);
	});

	it('stops the transfer when the body is canceled', async () => {
		server.chunks = Array.from({ length: 20 }, () => new Uint8Array(64 * 1024));
		const response = await fetch(url);
		await response.body.cancel();
		expect(server.streams[0].isAborted).toBe(true);
	});

	it('fails the body when aborted', async () => {
		server.chunks = [bytes(1), new Promise(() => {})];
		const controller = new AbortController();
		const response = await fetch(url, { signal: controller.signal as any });
		const reader = response.body.getReader();
		await reader.read();
		const pending = reader.read();
		controller.abort();
		await expect(pending).rejects.toMatchObject({ name: 'AbortError' });
		expect(server.streams[0].isAborted).toBe(true);
	});

	it('ignores an abort after the end', async () => {
		server.chunks = [encode('done')];
		const controller = new AbortController();
		const response = await fetch(url, { signal: controller.signal as any });
		await settle();
		controller.abort();
		expect(server.streams[0].isAborted).toBe(false);
		expect(await response.text()).toBe('done');
	});

	it('fails the body when the connection breaks', async () => {
		const failure = new Error('reset');
		server.chunks = [bytes(1), failure];
		await expect((await fetch(url)).text()).rejects.toMatchObject({ name: 'TypeError', cause: failure });
	});

	it('has no body for a null body status', async () => {
		server.statusCode = 204;
		const response = await fetch(url);
		expect(response.body).toBeNull();
		expect(await response.text()).toBe('');
	});

	it('clones', async () => {
		server.chunks = [encode('a'), encode('b')];
		const response = await fetch(url);
		const clone = response.clone();
		expect(await Promise.all([response.text(), clone.text()])).toEqual(['ab', 'ab']);
		expect(() => response.clone()).toThrow('Already read');
	});

	it('is read without ReadableStream in the runtime', async () => {
		vi.stubGlobal('ReadableStream', undefined);
		try {
			server.chunks = [encode('text')];
			const response = await fetch(url);
			expect(response.body).toBeUndefined();
			expect(await response.text()).toBe('text');
		} finally {
			vi.unstubAllGlobals();
		}
	});
});

describe('Response made by hand', () => {
	it('streams any body', async () => {
		expect(new Response().body).toBeNull();
		expect(await new Response(new Response('text').body).text()).toBe('text');
		const response = new Response(bytes(1, 2, 3).subarray(1));
		expect((await response.body.getReader().read()).value).toEqual(bytes(2, 3));
	});
});

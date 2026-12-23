import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

let sessionDelegate: any;
let task: any;
let output: any;
let input: object;

function createTask(request: any, isUpload: boolean) {
	task = { taskIdentifier: (task?.taskIdentifier ?? 0) + 1, request, isUpload, resume: vi.fn(), suspend: vi.fn(), cancel: vi.fn() };
	return task;
}

const session = {
	dataTaskWithRequest: (request: any) => createTask(request, false),
	uploadTaskWithStreamedRequest: (request: any) => createTask(request, true),
};

beforeEach(() => {
	input = {};
	output = {
		space: 0,
		sent: [] as number[],
		get hasSpaceAvailable() {
			return this.space > 0;
		},
		writeMaxLength(bytes: Uint8Array, length: number) {
			const count = Math.min(this.space, length);
			this.sent.push(...bytes.subarray(0, count));
			this.space -= count;
			return count;
		},
		scheduleInRunLoopForMode: vi.fn(),
		open: vi.fn(),
		close: vi.fn(),
	};
	vi.stubGlobal('NSURL', { URLWithString: (url: string) => url });
	vi.stubGlobal('NSMutableURLRequest', { requestWithURL: (url: string) => ({ url, setValueForHTTPHeaderField: vi.fn() }) });
	vi.stubGlobal('NSURLSession', {
		sessionWithConfigurationDelegateDelegateQueue: (configuration: any, delegate: any) => {
			sessionDelegate = delegate;
			return session;
		},
	});
	vi.stubGlobal('NSOperationQueue', { mainQueue: {} });
	vi.stubGlobal('NSURLSessionResponseDisposition', { Allow: 1 });
	vi.stubGlobal('NSStreamEvent', { HasSpaceAvailable: 4, ErrorOccurred: 8, EndEncountered: 16 });
	vi.stubGlobal('NSRunLoop', { mainRunLoop: {} });
	vi.stubGlobal('NSRunLoopCommonModes', 'common');
	vi.stubGlobal('NSStream', {
		getBoundStreamsWithBufferSizeInputStreamOutputStream(size: number, inputReference: any, outputReference: any) {
			inputReference.value = input;
			outputReference.value = output;
		},
	});
	vi.stubGlobal('interop', { Reference: class {}, bufferFromData: (data: Uint8Array) => data.buffer });
	vi.stubGlobal('UIDevice', { currentDevice: { userInterfaceIdiom: 0, systemVersion: '18.0' } });
	vi.stubGlobal('UIUserInterfaceIdiom', { Phone: 0 });
	(NSObject as any).new ??= function () {
		return new this();
	};
});

afterEach(() => vi.unstubAllGlobals());

async function openStream(streamsRequest: boolean) {
	const { HttpStream } = await import('./index.ios');
	const stream = new HttpStream({ url: 'https://example.com', method: streamsRequest ? 'POST' : 'GET' }, streamsRequest);
	await stream.open();
	return stream;
}

const respond = (statusCode = 200) => {
	const allow = vi.fn();
	sessionDelegate.URLSessionDataTaskDidReceiveResponseCompletionHandler(session, task, { statusCode, MIMEType: 'text/plain' }, allow);
	expect(allow).toHaveBeenCalledWith(1);
};
const receive = (bytes: Uint8Array) => sessionDelegate.URLSessionDataTaskDidReceiveData(session, task, bytes);
const complete = (error: any = null) => sessionDelegate.URLSessionTaskDidCompleteWithError(session, task, error);
const makeSpace = (space: number) => {
	output.space = space;
	output.delegate.streamHandleEvent(output, 4);
};

describe('HttpStream on iOS', () => {
	it('writes a chunk as space becomes available', async () => {
		const stream = await openStream(true);
		expect(task.isUpload).toBe(true);
		const onWritten = vi.fn();
		const write = stream.write(new Uint8Array([1, 2, 3, 4, 5])).then(onWritten);
		makeSpace(2);
		makeSpace(2);
		await Promise.resolve();
		expect(output.sent).toEqual([1, 2, 3, 4]);
		expect(onWritten).not.toHaveBeenCalled();
		makeSpace(9);
		await write;
		expect(onWritten).toHaveBeenCalledWith(true);
		expect(output.sent).toEqual([1, 2, 3, 4, 5]);

		const response = stream.getResponse();
		expect(output.close).toHaveBeenCalled();
		respond(201);
		expect((await response).statusCode).toBe(201);
	});

	it('hands out the body only once', async () => {
		await openStream(true);
		const provide = vi.fn();
		sessionDelegate.URLSessionTaskNeedNewBodyStream(session, task, provide);
		sessionDelegate.URLSessionTaskNeedNewBodyStream(session, task, provide);
		expect(provide.mock.calls).toEqual([[input], [null]]);
	});

	it('stops writing when the server answers early', async () => {
		const stream = await openStream(true);
		const write = stream.write(new Uint8Array(10));
		respond(413);
		complete();
		expect(await write).toBe(false);
		expect(await stream.write(new Uint8Array(1))).toBe(false);
		expect((await stream.getResponse()).statusCode).toBe(413);
	});

	it('keeps the request body open when aborted', async () => {
		const stream = await openStream(true);
		const write = stream.write(new Uint8Array(10));
		stream.abort();
		await expect(write).rejects.toThrow('Aborted');
		await expect(stream.getResponse()).rejects.toThrow('Aborted');
		expect(task.cancel).toHaveBeenCalled();
		expect(output.close).not.toHaveBeenCalled();
		complete({ localizedDescription: 'cancelled' });
		expect(output.close).toHaveBeenCalled();
	});

	it('reads chunks in order, then the end', async () => {
		const stream = await openStream(false);
		expect(task.isUpload).toBe(false);
		const response = stream.getResponse();
		respond();
		await response;
		const first = stream.read();
		receive(new Uint8Array([1]));
		receive(new Uint8Array([2]));
		complete();
		expect(await first).toEqual(new Uint8Array([1]));
		expect(await stream.read()).toEqual(new Uint8Array([2]));
		expect(await stream.read()).toBeNull();
	});

	it('pauses the transfer until the received chunks are read', async () => {
		const stream = await openStream(false);
		respond();
		receive(new Uint8Array(200 * 1024));
		expect(task.suspend).not.toHaveBeenCalled();
		receive(new Uint8Array(200 * 1024));
		expect(task.suspend).toHaveBeenCalledTimes(1);
		await stream.read();
		expect(task.resume).toHaveBeenCalledTimes(1);
		await stream.read();
		expect(task.resume).toHaveBeenCalledTimes(2);
	});

	it('rejects the pending step when the network fails', async () => {
		const stream = await openStream(false);
		const response = stream.getResponse();
		complete({ localizedDescription: 'offline' });
		await expect(response).rejects.toThrow('offline');

		const readingStream = await openStream(false);
		respond();
		const read = readingStream.read();
		complete({ localizedDescription: 'lost' });
		await expect(read).rejects.toThrow('lost');
	});
});

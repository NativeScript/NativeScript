import { SDK_VERSION } from '../../utils/constants';
import { isRealDevice } from '../../utils/native-helper';
import * as types from '../../utils/types';
import * as domainDebugger from '../../debugger';
import type { HttpStreamResponse } from '.';
import type { HttpRequestOptions, HttpResponse, Headers } from '../http-interfaces';
import { HttpResponseEncoding } from '../http-interfaces';
import { addHeader, getDebugRequestMethodAndBody, getDebugResponse, getRequestBodyBytes } from './http-request-internal-common';
export { addHeader } from './http-request-internal-common';

export interface BaseHttpContent {
	raw: any;
	requestURL: string;
	toNativeImage: () => Promise<any>;
	toNativeString: (encoding?: HttpResponseEncoding) => any;
}

const GET = 'GET';
const USER_AGENT_HEADER = 'User-Agent';

// Made on the first request rather than when the module loads: a session configuration costs milliseconds of app launch.
let userAgent: string;
function getUserAgent(): string {
	if (!userAgent) {
		const currentDevice = UIDevice.currentDevice;
		const device = currentDevice.userInterfaceIdiom === UIUserInterfaceIdiom.Phone ? 'Phone' : 'Pad';
		const osVersion = currentDevice.systemVersion;
		userAgent = `Mozilla/5.0 (i${device}; CPU OS ${osVersion.replace('.', '_')} like Mac OS X) AppleWebKit/536.26 (KHTML, like Gecko) Version/${osVersion} Mobile/10A5355d Safari/8536.25`;
	}
	return userAgent;
}

let sessionConfig: NSURLSessionConfiguration;
function getSessionConfig(): NSURLSessionConfiguration {
	if (!sessionConfig) {
		// mitigate iOS 18.4 simulator regression
		// https://developer.apple.com/forums/thread/777999
		sessionConfig = SDK_VERSION === 18.4 && !isRealDevice() ? NSURLSessionConfiguration.ephemeralSessionConfiguration : NSURLSessionConfiguration.defaultSessionConfiguration;
	}
	return sessionConfig;
}

@NativeClass
class NSURLSessionTaskDelegateImpl extends NSObject implements NSURLSessionTaskDelegate {
	public static ObjCProtocols = [NSURLSessionTaskDelegate];
	public URLSessionTaskWillPerformHTTPRedirectionNewRequestCompletionHandler(session: NSURLSession, task: NSURLSessionTask, response: NSHTTPURLResponse, request: NSURLRequest, completionHandler: (p1: NSURLRequest) => void): void {
		completionHandler(null);
	}
}

let defaultSession: NSURLSession;
function ensureDefaultSession() {
	if (!defaultSession) {
		defaultSession = NSURLSession.sessionWithConfigurationDelegateDelegateQueue(getSessionConfig(), null, NSOperationQueue.mainQueue);
	}
}

let sessionNotFollowingRedirects: NSURLSession;
function ensureSessionNotFollowingRedirects() {
	if (!sessionNotFollowingRedirects) {
		const delegate = <NSURLSessionTaskDelegateImpl>NSURLSessionTaskDelegateImpl.new();
		sessionNotFollowingRedirects = NSURLSession.sessionWithConfigurationDelegateDelegateQueue(getSessionConfig(), delegate, NSOperationQueue.mainQueue);
	}
}

function readHeaders(response: NSHTTPURLResponse): Headers {
	const headers: Headers = {};
	response?.allHeaderFields?.enumerateKeysAndObjectsUsingBlock((key, value) => {
		addHeader(headers, key, value);
	});

	return headers;
}

function buildURLRequest(options: HttpRequestOptions): NSMutableURLRequest {
	const urlRequest = NSMutableURLRequest.requestWithURL(NSURL.URLWithString(options.url));

	urlRequest.HTTPMethod = types.isDefined(options.method) ? options.method : GET;

	urlRequest.setValueForHTTPHeaderField(getUserAgent(), USER_AGENT_HEADER);

	if (options.headers) {
		for (const header in options.headers) {
			urlRequest.setValueForHTTPHeaderField(options.headers[header] + '', header);
		}
	}

	if (types.isString(options.content) || options.content instanceof FormData) {
		urlRequest.HTTPBody = NSString.stringWithString(options.content.toString()).dataUsingEncoding(4);
	} else {
		const bytes = getRequestBodyBytes(options.content);
		if (bytes) {
			const { buffer, byteOffset, byteLength } = bytes;
			const body = byteOffset === 0 && byteLength === buffer.byteLength ? buffer : buffer.slice(byteOffset, byteOffset + byteLength);
			urlRequest.HTTPBody = NSData.dataWithData(body as any);
		}
	}

	return urlRequest;
}

export function requestInternal<T extends object>(options: HttpRequestOptions, contentHandler?: T): Promise<HttpResponse<BaseHttpContent & T>> {
	return new Promise<HttpResponse<BaseHttpContent & T>>((resolve, reject) => {
		if (!options.url) {
			reject(new Error('Request url was empty.'));
			return;
		}

		try {
			const network = domainDebugger.getNetwork();
			const debugRequest = network && network.create();

			const urlRequest = buildURLRequest(options);

			if (types.isNumber(options.timeout)) {
				urlRequest.timeoutInterval = options.timeout / 1000;
			}

			let session: NSURLSession;
			if (types.isBoolean(options.dontFollowRedirects) && options.dontFollowRedirects) {
				ensureSessionNotFollowingRedirects();
				session = sessionNotFollowingRedirects;
			} else {
				ensureDefaultSession();
				session = defaultSession;
			}

			let timestamp = -1;
			const dataTask = session.dataTaskWithRequestCompletionHandler(urlRequest, function (data: NSData, response: NSHTTPURLResponse, error: NSError) {
				if (error) {
					reject(new Error(error.localizedDescription));
				} else {
					const headers = readHeaders(response);

					if (debugRequest) {
						debugRequest.mimeType = response.MIMEType;
						debugRequest.data = data;
						const debugResponse = {
							...getDebugResponse(options.url, response.statusCode, NSHTTPURLResponse.localizedStringForStatusCode(response.statusCode), headers, response.MIMEType, timestamp),
							headersSize: headers?.length ?? -1,
						};
						debugRequest.responseReceived(debugResponse);
						debugRequest.loadingFinished();
					}

					// A plain object: the content handler's methods are assigned onto it.
					const content: any = {
						raw: data,
						requestURL: options.url,
						toNativeImage: () => {
							return new Promise((resolveImage, rejectImage) => {
								UIImage.tns_decodeImageWithDataCompletion(data, (image) => {
									if (image) {
										resolveImage(image);
									} else {
										rejectImage(new Error('Response content may not be converted to an Image'));
									}
								});
							});
						},
						toNativeString: (encoding?: HttpResponseEncoding) => NSDataToString(data, encoding),
					};

					if (contentHandler != null && types.isObject(contentHandler) && !Array.isArray(contentHandler)) {
						Object.assign(content, contentHandler);
					}

					resolve({
						content: content as BaseHttpContent & T,
						statusCode: response.statusCode,
						headers: headers,
					});
				}
			});

			if (options.url && debugRequest) {
				timestamp = Date.now() / 1000;
				const request = {
					url: options.url,
					...getDebugRequestMethodAndBody(options),
					headers: options.headers,
					timestamp,
					headersSize: options?.headers?.length ?? -1,
				};
				debugRequest.requestWillBeSent(request);
			}

			dataTask.resume();
		} catch (ex) {
			reject(ex);
		}
	});
}

function NSDataToString(data: any, encoding?: HttpResponseEncoding): string {
	let code = NSUTF8StringEncoding; // long:4

	if (encoding === HttpResponseEncoding.GBK) {
		code = CFStringEncodings.kCFStringEncodingGB_18030_2000; // long:1586
	}

	let encodedString = NSString.alloc().initWithDataEncoding(data, code);

	// If UTF8 string encoding fails try with ISO-8859-1
	if (!encodedString) {
		code = NSISOLatin1StringEncoding; // long:5
		encodedString = NSString.alloc().initWithDataEncoding(data, code);
	}

	return encodedString.toString();
}

const STREAM_BUFFER_SIZE = 64 * 1024;
// Bytes received ahead of `read` before the transfer is paused.
const RECEIVE_LIMIT = 256 * 1024;
// Bytes of a response kept for the network inspector.
const CAPTURE_LIMIT = 8 * 1024 * 1024;

interface Waiter<T> {
	resolve: (value: T) => void;
	reject: (error: Error) => void;
}

const activeStreams = new Map<number, HttpStream>();

@NativeClass
class HttpStreamSessionDelegate extends NSObject implements NSURLSessionDataDelegate {
	public static ObjCProtocols = [NSURLSessionDataDelegate];

	public URLSessionTaskNeedNewBodyStream(session: NSURLSession, task: NSURLSessionTask, completionHandler: (bodyStream: NSInputStream) => void): void {
		completionHandler(activeStreams.get(task.taskIdentifier)?.takeRequestInput() ?? null);
	}

	public URLSessionDataTaskDidReceiveResponseCompletionHandler(session: NSURLSession, dataTask: NSURLSessionDataTask, response: NSHTTPURLResponse, completionHandler: (disposition: NSURLSessionResponseDisposition) => void): void {
		activeStreams.get(dataTask.taskIdentifier)?.onResponse(response);
		completionHandler(NSURLSessionResponseDisposition.Allow);
	}

	public URLSessionDataTaskDidReceiveData(session: NSURLSession, dataTask: NSURLSessionDataTask, data: NSData): void {
		activeStreams.get(dataTask.taskIdentifier)?.onData(data);
	}

	public URLSessionTaskDidCompleteWithError(session: NSURLSession, task: NSURLSessionTask, error: NSError): void {
		const stream = activeStreams.get(task.taskIdentifier);
		activeStreams.delete(task.taskIdentifier);
		stream?.onComplete(error);
	}
}

@NativeClass
class RequestOutputDelegate extends NSObject implements NSStreamDelegate {
	public static ObjCProtocols = [NSStreamDelegate];

	public httpStream: HttpStream;

	public streamHandleEvent(stream: NSStream, event: NSStreamEvent): void {
		if (event === NSStreamEvent.HasSpaceAvailable) {
			this.httpStream?.continueWrite();
		} else if (event === NSStreamEvent.ErrorOccurred || event === NSStreamEvent.EndEncountered) {
			this.httpStream?.stopWrite();
		}
	}
}

let streamSession: NSURLSession;
function getStreamSession(): NSURLSession {
	streamSession ??= NSURLSession.sessionWithConfigurationDelegateDelegateQueue(getSessionConfig(), <HttpStreamSessionDelegate>HttpStreamSessionDelegate.new(), NSOperationQueue.mainQueue);

	return streamSession;
}

export class HttpStream {
	private task: NSURLSessionTask;
	private failure: Error;
	private response: NSHTTPURLResponse;
	private responseWaiter: Waiter<void>;

	private requestInput: NSInputStream;
	private requestOutput: NSOutputStream;
	private requestOutputDelegate: RequestOutputDelegate;
	private takesRequest = true;
	private pendingWrite: Waiter<boolean> & { chunk: Uint8Array };

	private received: Uint8Array<ArrayBuffer>[] = [];
	private receivedLength = 0;
	private isPaused = false;
	private isComplete = false;
	private readWaiter: Waiter<Uint8Array<ArrayBuffer> | null>;

	private debugRequest: domainDebugger.domains.network.NetworkRequest;
	private requestTime: number;

	constructor(
		private options: HttpRequestOptions,
		private streamsRequest: boolean,
	) {}

	async open(): Promise<void> {
		const urlRequest = buildURLRequest(this.options);

		this.debugRequest = domainDebugger.getNetwork()?.create();
		if (this.debugRequest) {
			this.requestTime = Date.now() / 1000;
			this.debugRequest.requestWillBeSent({
				url: this.options.url,
				...getDebugRequestMethodAndBody(this.options),
				headers: this.options.headers,
				timestamp: this.requestTime,
			} as domainDebugger.domains.network.Request);
		}

		if (this.streamsRequest) {
			this.openRequestBody();
			this.task = getStreamSession().uploadTaskWithStreamedRequest(urlRequest);
		} else {
			this.task = getStreamSession().dataTaskWithRequest(urlRequest);
		}

		activeStreams.set(this.task.taskIdentifier, this);
		this.task.resume();
	}

	write(chunk: Uint8Array): Promise<boolean> {
		return new Promise<boolean>((resolve, reject) => {
			if (this.failure) {
				reject(this.failure);
				return;
			}

			this.pendingWrite = { chunk, resolve, reject };
			if (this.takesRequest) {
				this.continueWrite();
			} else {
				this.stopWrite();
			}
		});
	}

	async getResponse(): Promise<HttpStreamResponse> {
		if (this.failure) {
			throw this.failure;
		}

		this.closeRequestBody();
		if (!this.response) {
			await new Promise<void>((resolve, reject) => {
				this.responseWaiter = { resolve, reject };
			});
		}

		return { statusCode: this.response.statusCode, headers: readHeaders(this.response) };
	}

	read(): Promise<Uint8Array<ArrayBuffer> | null> {
		return new Promise<Uint8Array<ArrayBuffer> | null>((resolve, reject) => {
			this.readWaiter = { resolve, reject };
			this.continueRead();
		});
	}

	abort(): void {
		// Closing the request body here would send it as if complete.
		this.fail(new Error('Aborted'));
		this.task?.cancel();
	}

	// A redirect or login challenge asks again, but streams can't be replayed.
	takeRequestInput(): NSInputStream | null {
		const input = this.requestInput;
		this.requestInput = null;

		return input ?? null;
	}

	continueWrite(): void {
		const write = this.pendingWrite;
		if (!write) {
			return;
		}

		while (write.chunk.byteLength > 0) {
			if (!this.requestOutput.hasSpaceAvailable) {
				return;
			}
			const written = this.requestOutput.writeMaxLength(write.chunk, write.chunk.byteLength);
			if (written <= 0) {
				this.stopWrite();
				return;
			}
			write.chunk = write.chunk.subarray(written);
		}

		this.pendingWrite = null;
		write.resolve(true);
	}

	stopWrite(): void {
		this.takesRequest = false;
		this.pendingWrite?.resolve(false);
		this.pendingWrite = null;
	}

	onResponse(response: NSHTTPURLResponse): void {
		this.response = response;

		if (this.debugRequest) {
			this.debugRequest.mimeType = response.MIMEType;
			this.debugRequest.data = NSMutableData.new();
			this.debugRequest.responseReceived(getDebugResponse(this.options.url, response.statusCode, NSHTTPURLResponse.localizedStringForStatusCode(response.statusCode), readHeaders(response), response.MIMEType, this.requestTime));
		}

		this.responseWaiter?.resolve();
		this.responseWaiter = null;
	}

	onData(data: NSData): void {
		if (this.failure) {
			return;
		}

		const captured: NSMutableData = this.debugRequest?.data;
		if (captured && captured.length < CAPTURE_LIMIT) {
			captured.appendData(data);
		}

		const chunk = new Uint8Array(interop.bufferFromData(data)).slice();
		this.received.push(chunk);
		this.receivedLength += chunk.byteLength;
		this.continueRead();

		if (this.receivedLength > RECEIVE_LIMIT && !this.isPaused) {
			this.isPaused = true;
			this.task.suspend();
		}
	}

	onComplete(error: NSError): void {
		this.isComplete = true;
		if (error || !this.response) {
			this.fail(new Error(error?.localizedDescription ?? 'The server sent no response.'));
		} else {
			this.stopWrite();
			this.debugRequest?.loadingFinished();
			this.continueRead();
		}
		this.closeRequestBody();
	}

	private continueRead(): void {
		const waiter = this.readWaiter;
		if (!waiter) {
			return;
		}

		if (this.failure) {
			this.readWaiter = null;
			waiter.reject(this.failure);
		} else if (this.received.length > 0) {
			this.readWaiter = null;
			const chunk = this.received.shift();
			this.receivedLength -= chunk.byteLength;
			waiter.resolve(chunk);
		} else if (this.isComplete) {
			this.readWaiter = null;
			waiter.resolve(null);
		}

		if (this.isPaused && !this.isComplete && this.received.length === 0) {
			this.isPaused = false;
			this.task.resume();
		}
	}

	private fail(error: Error): void {
		this.failure ??= error;
		this.received = [];

		this.pendingWrite?.reject(this.failure);
		this.pendingWrite = null;
		this.responseWaiter?.reject(this.failure);
		this.responseWaiter = null;
		this.continueRead();
	}

	private openRequestBody(): void {
		const input = new interop.Reference<NSInputStream>();
		const output = new interop.Reference<NSOutputStream>();
		NSStream.getBoundStreamsWithBufferSizeInputStreamOutputStream(STREAM_BUFFER_SIZE, input, output);
		this.requestInput = input.value;
		this.requestOutput = output.value;

		// NSStream doesn't retain its delegate.
		this.requestOutputDelegate = <RequestOutputDelegate>RequestOutputDelegate.new();
		this.requestOutputDelegate.httpStream = this;
		this.requestOutput.delegate = this.requestOutputDelegate;
		this.requestOutput.scheduleInRunLoopForMode(NSRunLoop.mainRunLoop, NSRunLoopCommonModes);
		this.requestOutput.open();
	}

	private closeRequestBody(): void {
		if (!this.requestOutput) {
			return;
		}

		this.requestOutput.delegate = null;
		this.requestOutput.close();
		this.requestOutput = null;
		this.requestOutputDelegate = null;
	}
}

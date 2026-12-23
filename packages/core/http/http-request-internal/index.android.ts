// imported for definition purposes only
import type { Headers, HttpResponse, HttpRequestOptions } from '../../http';
import type { HttpStreamResponse } from '.';
import { Screen } from '../../platform/screen';
import * as domainDebugger from '../../debugger';
import { isObject } from '../../utils';
import { runtimeCopiesTypedArraysToByteArrays } from '../../utils/android-runtime-version';
import { HttpResponseEncoding } from '../http-interfaces';
import { addHeader, getDebugRequestMethodAndBody, getDebugResponse, getRequestBodyBytes } from './http-request-internal-common';
export { addHeader } from './http-request-internal-common';

export interface BaseHttpContent {
	raw: any;
	requestURL: string;
	toNativeImage: () => Promise<any>;
	toNativeString: (encoding?: HttpResponseEncoding) => any;
}

interface PendingRequest {
	url: string;
	contentHandler?: object;
	resolveCallback: (value: HttpResponse<BaseHttpContent> | PromiseLike<HttpResponse<BaseHttpContent>>) => void;
	rejectCallback: (reason?: any) => void;
}

let requestIdCounter = 0;
const pendingRequests = new Map<number, PendingRequest>();

let debugRequests: Map<number, { debugRequest: domainDebugger.domains.network.NetworkRequest; timestamp: number }>;
if (__DEV__) {
	debugRequests = new Map();
}
let completeCallback: org.nativescript.widgets.Async.CompleteCallback;
function ensureCompleteCallback() {
	if (completeCallback) {
		return;
	}

	completeCallback = new org.nativescript.widgets.Async.CompleteCallback({
		onComplete: function (result: any, context: any) {
			// as a context we will receive the id of the request
			onRequestComplete(context, result);
		},
		onError: function (error: string, context: any) {
			onRequestError(error, context);
		},
	});
}

function readHeaders(result: org.nativescript.widgets.Async.Http.RequestResult): Headers {
	const headers: Headers = {};
	if (result.headers) {
		const jHeaders = result.headers;
		const length = jHeaders.size();
		let pair: org.nativescript.widgets.Async.Http.KeyValuePair;
		for (let i = 0; i < length; i++) {
			pair = jHeaders.get(i);
			addHeader(headers, pair.key, pair.value);
		}
	}

	return headers;
}

function getMimeType(headers: Headers): string {
	const contentType = (headers['Content-Type'] ?? 'text/plain') as string;

	return typeof contentType === 'string' ? contentType.split(';')[0] : contentType;
}

function onRequestComplete(requestId: number, result: org.nativescript.widgets.Async.Http.RequestResult) {
	const callbacks = pendingRequests.get(requestId);
	pendingRequests.delete(requestId);

	if (result.error) {
		callbacks.rejectCallback(new Error(result.error.toString()));
		return;
	}

	const headers = readHeaders(result);

	if (__DEV__) {
		const debugRequestInfo = debugRequests.get(requestId);

		if (debugRequestInfo) {
			const debugRequest = debugRequestInfo.debugRequest;
			const mime = getMimeType(headers);

			debugRequest.mimeType = mime;
			debugRequest.data = result.raw;
			debugRequest.responseReceived(getDebugResponse(result.url, result.statusCode, result.statusText, headers, mime, debugRequestInfo.timestamp));
			debugRequest.loadingFinished();
			debugRequests.delete(requestId);
		}
	}

	const content = {
		raw: result.raw,
		requestURL: callbacks.url,
		toNativeImage: () => {
			return new Promise<any>((resolveImage, rejectImage) => {
				if (result.responseAsImage != null) {
					resolveImage(result.responseAsImage);
				} else {
					rejectImage(new Error('Response content may not be converted to an Image'));
				}
			});
		},
		toNativeString: () => result.responseAsString,
	};

	if (callbacks.contentHandler != null && isObject(callbacks.contentHandler) && !Array.isArray(callbacks.contentHandler)) {
		Object.assign(content, callbacks.contentHandler);
	}

	callbacks.resolveCallback({
		content,
		statusCode: result.statusCode,
		headers: headers,
	});
}

function onRequestError(error: string, requestId: number) {
	const callbacks = pendingRequests.get(requestId);
	pendingRequests.delete(requestId);

	if (callbacks) {
		callbacks.rejectCallback(new Error(error));
	}
}

function buildJavaOptions(options: HttpRequestOptions) {
	if (typeof options.url !== 'string') {
		throw new Error('Http request must provide a valid url.');
	}

	const javaOptions = new org.nativescript.widgets.Async.Http.RequestOptions();

	javaOptions.url = options.url;

	if (typeof options.method === 'string') {
		javaOptions.method = options.method;
	}
	if (typeof options.content === 'string' || options.content instanceof FormData) {
		const nativeString = new java.lang.String(options.content.toString());
		const nativeBytes = nativeString.getBytes('UTF-8');
		const nativeBuffer = java.nio.ByteBuffer.wrap(nativeBytes);
		javaOptions.content = nativeBuffer;
	} else {
		const bytes = getRequestBodyBytes(options.content);
		if (bytes) {
			javaOptions.content = java.nio.ByteBuffer.wrap(runtimeCopiesTypedArraysToByteArrays() ? (bytes as any) : Array.from(bytes));
		}
	}
	if (typeof options.timeout === 'number') {
		javaOptions.timeout = options.timeout;
	}
	if (typeof options.dontFollowRedirects === 'boolean') {
		javaOptions.dontFollowRedirects = options.dontFollowRedirects;
	}

	if (options.headers) {
		const arrayList = new java.util.ArrayList<org.nativescript.widgets.Async.Http.KeyValuePair>();
		const pair = org.nativescript.widgets.Async.Http.KeyValuePair;

		for (const key in options.headers) {
			arrayList.add(new pair(key, options.headers[key] + ''));
		}

		javaOptions.headers = arrayList;
	}

	// pass the maximum available image size to the request options in case we need a bitmap conversion
	javaOptions.screenWidth = Screen.mainScreen.widthPixels;
	javaOptions.screenHeight = Screen.mainScreen.heightPixels;

	return javaOptions;
}

export function requestInternal<T extends object>(options: HttpRequestOptions, contentHandler?: T): Promise<HttpResponse<BaseHttpContent & T>> {
	if (options === undefined || options === null) {
		// TODO: Shouldn't we throw an error here - defensive programming
		return;
	}

	return new Promise<HttpResponse<BaseHttpContent & T>>((resolve, reject) => {
		try {
			// initialize the options
			const javaOptions = buildJavaOptions(options);

			// // send request data to network debugger
			// if (global.__inspector && global.__inspector.isConnected) {
			// 	NetworkAgent.requestWillBeSent(requestIdCounter, options);
			// }

			if (__DEV__) {
				const network = domainDebugger.getNetwork();
				const debugRequest = network && network.create();

				if (options.url && debugRequest) {
					const timestamp = Date.now() / 1000;
					debugRequests.set(requestIdCounter, {
						debugRequest,
						timestamp,
					});
					const request = {
						url: options.url,
						...getDebugRequestMethodAndBody(options),
						headers: options.headers,
						timestamp,
					};
					debugRequest.requestWillBeSent(request);
				}
			}

			// Remember the callbacks so that we can use them when the CompleteCallback is called
			pendingRequests.set(requestIdCounter, {
				url: options.url,
				contentHandler,
				resolveCallback: resolve,
				rejectCallback: reject,
			});

			ensureCompleteCallback();
			//make the actual async call
			org.nativescript.widgets.Async.Http.MakeRequest(javaOptions, completeCallback, new java.lang.Integer(requestIdCounter));

			// increment the id counter
			requestIdCounter++;
		} catch (ex) {
			reject(ex);
		}
	});
}

interface PendingStep {
	resolve: (result: any) => void;
	reject: (error: Error) => void;
	// Keeps the memory alive while the native side reads it.
	chunk?: Uint8Array;
}

let streamIdCounter = 0;
const pendingSteps = new Map<number, PendingStep>();

function takePendingStep(streamId: number): PendingStep | undefined {
	const step = pendingSteps.get(streamId);
	pendingSteps.delete(streamId);

	return step;
}

let streamCallback: org.nativescript.widgets.Async.CompleteCallback;
function getStreamCallback() {
	streamCallback ??= new org.nativescript.widgets.Async.CompleteCallback({
		onComplete: (result: any, streamId: any) => takePendingStep(streamId)?.resolve(result),
		onError: (error: string, streamId: any) => takePendingStep(streamId)?.reject(new Error(error)),
	});

	return streamCallback;
}

export class HttpStream {
	private id = streamIdCounter++;
	private native: org.nativescript.widgets.Async.Http.HttpStream;
	private responseBytes: Uint8Array<ArrayBuffer>;
	private debugRequest: domainDebugger.domains.network.NetworkRequest;
	private requestTime: number;

	constructor(
		private options: HttpRequestOptions,
		streamsRequest: boolean,
	) {
		this.native = new org.nativescript.widgets.Async.Http.HttpStream(buildJavaOptions(options), streamsRequest, getStreamCallback(), new java.lang.Integer(this.id));
	}

	async open(): Promise<void> {
		if (__DEV__) {
			this.debugRequest = domainDebugger.getNetwork()?.create();
			if (this.debugRequest) {
				this.requestTime = Date.now() / 1000;
				this.native.capture = new org.nativescript.widgets.Async.Http.RequestResult.ByteArrayOutputStream2();
				this.debugRequest.requestWillBeSent({
					url: this.options.url,
					...getDebugRequestMethodAndBody(this.options),
					headers: this.options.headers,
					timestamp: this.requestTime,
				} as domainDebugger.domains.network.Request);
			}
		}

		await this.run(() => this.native.open());
	}

	async write(chunk: Uint8Array): Promise<boolean> {
		await this.run(() => this.native.write(chunk), chunk);

		return true;
	}

	async getResponse(): Promise<HttpStreamResponse> {
		const result = await this.run<org.nativescript.widgets.Async.Http.RequestResult>(() => this.native.getResponse());
		const headers = readHeaders(result);
		// HttpURLConnection lists the status line under a null name.
		delete headers['null'];

		if (this.debugRequest) {
			const mimeType = getMimeType(headers);
			this.debugRequest.mimeType = mimeType;
			this.debugRequest.data = this.native.capture;
			this.debugRequest.responseReceived(getDebugResponse(result.url, result.statusCode, result.statusText, headers, mimeType, this.requestTime));
		}

		return { statusCode: result.statusCode, headers };
	}

	async read(): Promise<Uint8Array<ArrayBuffer> | null> {
		const count = await this.run<number>(() => this.native.read());
		if (count < 0) {
			this.debugRequest?.loadingFinished();
			return null;
		}

		// The native buffer is reused by the next read.
		this.responseBytes ??= new Uint8Array((ArrayBuffer as any).from(this.native.responseBuffer));

		return this.responseBytes.slice(0, count);
	}

	abort(): void {
		this.native.abort();
	}

	private run<T>(start: () => void, chunk?: Uint8Array): Promise<T> {
		return new Promise<T>((resolve, reject) => {
			pendingSteps.set(this.id, { resolve, reject, chunk });
			start();
		});
	}
}

import type { Headers, HttpRequestOptions } from '../http-interfaces';

export function addHeader(headers: Headers, key: string, value: string): void {
	if (!headers[key]) {
		headers[key] = value;
	} else if (Array.isArray(headers[key])) {
		headers[key].push(value);
	} else {
		headers[key] = [headers[key], value];
	}
}

export function getDebugRequestMethodAndBody(options: HttpRequestOptions): { method: string; postData?: string } {
	const method = typeof options.method === 'string' ? options.method : 'GET';
	if (typeof options.content === 'string') {
		return { method, postData: options.content };
	}
	if (options.content instanceof FormData) {
		return { method, postData: options.content.toString() };
	}

	return { method };
}

export function getDebugResponse(url: string, status: number, statusText: string, headers: Headers, mimeType: string, requestTime: number) {
	return {
		url,
		status,
		statusText,
		headers,
		mimeType,
		fromDiskCache: false,
		timing: {
			requestTime,
			proxyStart: -1,
			proxyEnd: -1,
			dnsStart: -1,
			dnsEnd: -1,
			connectStart: -1,
			connectEnd: -1,
			sslStart: -1,
			sslEnd: -1,
			serviceWorkerFetchStart: -1,
			serviceWorkerFetchReady: -1,
			serviceWorkerFetchEnd: -1,
			sendStart: -1,
			sendEnd: -1,
			receiveHeadersEnd: -1,
		},
	};
}

export function getRequestBodyBytes(content: unknown): Uint8Array | undefined {
	if (content instanceof ArrayBuffer) {
		return new Uint8Array(content);
	}
	if (ArrayBuffer.isView(content)) {
		return new Uint8Array(content.buffer, content.byteOffset, content.byteLength);
	}

	return undefined;
}

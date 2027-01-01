import { HttpRequestOptions, HttpResponse, Headers, HttpResponseEncoding, HttpContentHandler } from '../http-interfaces';

export interface BaseHttpContent {
	/**
	 * Gets the response body as raw data.
	 */
	raw: any;
	/**
	 * Gets the request options URL.
	 */
	requestURL: string;
	/**
	 * Gets the response native image.
	 */
	toNativeImage: () => Promise<any>;
	/**
	 * Gets the response as native string.
	 */
	toNativeString: (encoding?: HttpResponseEncoding) => any;
}

/**
 * Makes a generic http request using the provided options and returns a HttpResponse Object.
 * @param options An object that specifies various request options.
 * @param contentHandler An object that specifies various functions to parse raw response content.
 */
export function requestInternal<T extends object>(options: HttpRequestOptions, contentHandler?: T): Promise<HttpResponse<BaseHttpContent & T>>;

export interface HttpStreamResponse {
	statusCode: number;
	headers: Headers;
}

/**
 * An HTTP exchange that passes its bodies in chunks.
 * Each step starts after the promise of the previous one has settled; a failed step ends the exchange.
 */
export class HttpStream {
	/**
	 * @param options The request; its content is sent by `open`.
	 * @param streamsRequest Whether the request body is passed to `write` rather than in the options.
	 */
	constructor(options: Pick<HttpRequestOptions, 'url' | 'method' | 'headers' | 'content'>, streamsRequest: boolean);
	/**
	 * Starts the request.
	 */
	open(): Promise<void>;
	/**
	 * Sends a chunk of the request body, without copying it first.
	 * @returns Whether the server still takes the request body.
	 */
	write(chunk: Uint8Array): Promise<boolean>;
	/**
	 * Ends the request body and waits for the status and headers.
	 */
	getResponse(): Promise<HttpStreamResponse>;
	/**
	 * Reads the next chunk of the response body.
	 * @returns The chunk, or null at the end of the body.
	 */
	read(): Promise<Uint8Array<ArrayBuffer> | null>;
	/**
	 * Stops the transfer, which fails the step in progress and any later one.
	 */
	abort(): void;
}

export function addHeader(headers: Headers, key: string, value: string): void;

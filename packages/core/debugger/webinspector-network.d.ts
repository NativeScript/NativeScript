import * as inspectorCommands from './InspectorBackendCommands';

export class Request {
	constructor(networkDomainDebugger: NetworkDomainDebugger, requestID: string);
	mimeType: string;
	readonly requestID: string;
	readonly hasTextContent: boolean;
	data: any;
	resourceType: string;
	responseReceived(response: inspectorCommands.NetworkDomain.Response): void;
	/**
	 * Reports that the response has been received in full.
	 * @param dataLength Size of the response body in bytes.
	 */
	loadingFinished(dataLength?: number): void;
	/**
	 * Reports that the request ended without a response.
	 * @param errorText Error message shown for the request.
	 * @param canceled Whether the request was canceled rather than failed.
	 */
	loadingFailed(errorText: string, canceled?: boolean): void;
	requestWillBeSent(request: inspectorCommands.NetworkDomain.Request): void;
}

export class NetworkDomainDebugger implements inspectorCommands.NetworkDomain.NetworkDomainDispatcher {
	events: inspectorCommands.NetworkDomain.NetworkFrontend;
	readonly enabled: boolean;
	enable(): void;
	disable(): void;
	setExtraHTTPHeaders(params: inspectorCommands.NetworkDomain.SetExtraHTTPHeadersMethodArguments): void;
	getResponseBody(params: inspectorCommands.NetworkDomain.GetResponseBodyMethodArguments): { body: string; base64Encoded: boolean };
	canClearBrowserCache(): { result: boolean };
	clearBrowserCache(): void;
	canClearBrowserCookies(): { result: boolean };
	clearBrowserCookies(): void;
	setCacheDisabled(params: inspectorCommands.NetworkDomain.SetCacheDisabledMethodArguments): void;
	loadResource(params: inspectorCommands.NetworkDomain.LoadResourceMethodArguments): { content: string; mimeType: string; status: number };
	create(): Request;
}

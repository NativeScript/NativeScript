import type { NetworkDomain } from './InspectorBackendCommands';

declare let __inspectorTimestamp: () => number;

const frameId = 'NativeScriptMainFrameIdentifier';
const loaderId = 'Loader Identifier';

// Requests here always come from app code, not page loads.
const requestResourceType = 'Fetch';

function essence(mimeType: string | undefined): string {
	return (mimeType ?? '').split(';')[0].trim().toLowerCase();
}

export function resourceTypeForMimeType(mimeType: string | undefined): string {
	const type = essence(mimeType);
	if (type.startsWith('image/')) {
		return 'Image';
	}
	if (type.includes('font/')) {
		return 'Font';
	}
	if (type === 'text/css') {
		return 'Stylesheet';
	}

	return requestResourceType;
}

export function isTextMimeType(mimeType: string | undefined): boolean {
	const type = essence(mimeType);

	return type.startsWith('text/') || /json|xml|javascript|ecmascript|x-www-form-urlencoded/.test(type);
}

export interface NetworkEventSource {
	readonly enabled: boolean;
	events: NetworkDomain.NetworkFrontend;
}

export class Request {
	private _resourceType = requestResourceType;
	private _data: any;
	private _mimeType: string;

	constructor(
		private _networkDomainDebugger: NetworkEventSource,
		private _requestID: string,
	) {}

	get mimeType(): string {
		return this._mimeType;
	}

	set mimeType(value: string) {
		if (this._mimeType !== value) {
			this._mimeType = value || 'text/plain';
			this._resourceType = resourceTypeForMimeType(value);
		}
	}

	get requestID(): string {
		return this._requestID;
	}

	get hasTextContent(): boolean {
		return isTextMimeType(this._mimeType);
	}

	get data(): any {
		return this._data;
	}

	set data(value: any) {
		this._data = value;
	}

	get resourceType(): string {
		return this._resourceType;
	}

	set resourceType(value: string) {
		this._resourceType = value;
	}

	public responseReceived(response: NetworkDomain.Response): void {
		if (this._networkDomainDebugger.enabled) {
			// Bytes received so far; header bytes are not measured.
			this._networkDomainDebugger.events.responseReceived(this.requestID, frameId, loaderId, __inspectorTimestamp(), <any>this.resourceType, { encodedDataLength: 0, ...response });
		}
	}

	public loadingFinished(dataLength?: number): void {
		if (this._networkDomainDebugger.enabled) {
			const timestamp = __inspectorTimestamp();
			if (typeof dataLength === 'number') {
				this._networkDomainDebugger.events.dataReceived(this.requestID, timestamp, dataLength, dataLength);
			}
			this._networkDomainDebugger.events.loadingFinished(this.requestID, timestamp, dataLength);
		}
	}

	public loadingFailed(errorText: string, canceled = false): void {
		if (this._networkDomainDebugger.enabled) {
			this._networkDomainDebugger.events.loadingFailed(this.requestID, __inspectorTimestamp(), errorText, canceled, <any>this.resourceType);
		}
	}

	public requestWillBeSent(request: NetworkDomain.Request): void {
		if (this._networkDomainDebugger.enabled) {
			this._networkDomainDebugger.events.requestWillBeSent(this.requestID, frameId, loaderId, request.url, request, __inspectorTimestamp(), { type: 'other' }, undefined, <any>requestResourceType);
		}
	}
}

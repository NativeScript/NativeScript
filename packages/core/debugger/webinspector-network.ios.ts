import * as inspectorCommands from './InspectorBackendCommands';
import type { InspectorClient } from '../inspector';

import * as debuggerDomains from '.';
import { Request } from './webinspector-network-common';

export { Request } from './webinspector-network-common';

const resources_datas = [];

@inspectorCommands.DomainDispatcher('Network')
export class NetworkDomainDebugger implements inspectorCommands.NetworkDomain.NetworkDomainDispatcher {
	private _enabled: boolean;
	public events: inspectorCommands.NetworkDomain.NetworkFrontend;

	constructor() {
		this.events = new inspectorCommands.NetworkDomain.NetworkFrontend();
	}

	get enabled(): boolean {
		return this._enabled;
	}

	/**
	 * Enables network tracking, network events will now be delivered to the client.
	 */
	enable(): void {
		debuggerDomains.setNetwork(this);
		this._enabled = true;
	}

	/**
	 * Disables network tracking, prevents network events from being sent to the client.
	 */
	disable(): void {
		if (debuggerDomains.getNetwork() === this) {
			debuggerDomains.setNetwork(null);
		}
		this._enabled = false;
	}

	/**
	 * Specifies whether to always send extra HTTP headers with the requests from this page.
	 */
	setExtraHTTPHeaders(params: inspectorCommands.NetworkDomain.SetExtraHTTPHeadersMethodArguments): void {
		//
	}

	/**
	 * Returns content served for the given request.
	 */
	getResponseBody(params: inspectorCommands.NetworkDomain.GetResponseBodyMethodArguments, client?: InspectorClient, next?: () => unknown): { body: string; base64Encoded: boolean } {
		const resource_data = resources_datas[params.requestId];
		if (!resource_data) {
			return next?.() as { body: string; base64Encoded: boolean };
		}
		const data = resource_data.data;
		// Nil when a body labelled as text is not valid UTF-8.
		const text = resource_data.hasTextContent && data ? NSString.alloc().initWithDataEncoding(data, NSUTF8StringEncoding) : null;
		if (text != null) {
			return { body: text.toString(), base64Encoded: false };
		}

		return {
			body: data ? data.base64EncodedStringWithOptions(0) : '',
			base64Encoded: true,
		};
	}

	/**
	 * Tells whether clearing browser cache is supported.
	 */
	canClearBrowserCache(): { result: boolean } {
		return {
			result: false,
		};
	}

	/**
	 * Clears browser cache.
	 */
	clearBrowserCache(): void {
		//
	}

	/**
	 * Tells whether clearing browser cookies is supported.
	 */
	canClearBrowserCookies(): { result: boolean } {
		return {
			result: false,
		};
	}

	/**
	 * Clears browser cookies.
	 */
	clearBrowserCookies(): void {
		//
	}

	/**
	 * Toggles ignoring cache for each request. If <code>true</code>, cache will not be used.
	 */
	setCacheDisabled(params: inspectorCommands.NetworkDomain.SetCacheDisabledMethodArguments): void {
		//
	}

	/**
	 * Loads a resource in the context of a frame on the inspected page without cross origin checks.
	 */
	loadResource(params: inspectorCommands.NetworkDomain.LoadResourceMethodArguments): { content: string; mimeType: string; status: number } {
		const appPath = NSBundle.mainBundle.bundlePath;
		const pathUrl = params.url.replace('file://', appPath);
		const fileManager = NSFileManager.defaultManager;
		const data = fileManager.fileExistsAtPath(pathUrl) ? fileManager.contentsAtPath(pathUrl) : undefined;
		const content = data ? NSString.alloc().initWithDataEncoding(data, NSUTF8StringEncoding) : '';

		return {
			content: content.toString(), // Not sure why however we need to call toString() for NSString
			mimeType: 'application/octet-stream',
			status: 200,
		};
	}

	public static idSequence = 0;
	create(): Request {
		const id = (++NetworkDomainDebugger.idSequence).toString();
		const resourceData = new Request(this, id);
		resources_datas[id] = resourceData;

		return resourceData;
	}
}

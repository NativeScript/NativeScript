import * as inspectorCommands from './InspectorBackendCommands';

import * as debuggerDomains from '.';
import { backend, InspectorError, markAsNode } from '../inspector';
import type { InspectorClient } from '../inspector';
import { ViewBase } from '../ui/core/view-base';
import { Application } from '../application/application';

import { attachDOMInspectorEventCallbacks, attachDOMInspectorCommandCallbacks } from './devtools-elements';
import { getBoxModel, getViewAtLocation, getViewForNodeParams } from './devtools-layout';
import { exposeInspectedNodeGlobal, exposeViewReferences, setInspectedNode, viewForObject } from './devtools-references';
import { getNodeById } from './dom-types';
import { getViewById } from './devtools-elements.common';

@inspectorCommands.DomainDispatcher('DOM')
export class DOMDomainDebugger implements inspectorCommands.DOMDomain.DOMDomainDispatcher {
	private _enabled: boolean;
	public events: inspectorCommands.DOMDomain.DOMFrontend;
	public commands: any;

	constructor() {
		this.events = new inspectorCommands.DOMDomain.DOMFrontend();

		this.commands = {};

		attachDOMInspectorEventCallbacks(this.events);
		attachDOMInspectorCommandCallbacks(this.commands);
		exposeViewReferences();
		// The event fires before the platform makes the new view the root, so the frontend's
		// re-request has to wait for that.
		Application.on(Application.initRootViewEvent, () => {
			setTimeout(() => {
				if (this._enabled) {
					this.events.documentUpdated();
				}
			});
		});
	}

	get enabled(): boolean {
		return this._enabled;
	}

	enable(): void {
		debuggerDomains.setDOM(this);
		this._enabled = true;
	}

	/**
	 * Disables network tracking, prevents network events from being sent to the client.
	 */
	disable(): void {
		if (debuggerDomains.getDOM() === this) {
			debuggerDomains.setDOM(null);
		}
		this._enabled = false;
	}

	getDocument(): { root: inspectorCommands.DOMDomain.Node } {
		const domNode = this.commands.getDocument();

		return { root: domNode };
	}

	removeNode(params: inspectorCommands.DOMDomain.RemoveNodeMethodArguments): void {
		this.commands.removeNode(params.nodeId);
	}

	setAttributeValue(params: inspectorCommands.DOMDomain.SetAttributeValueMethodArguments): void {
		this.commands.setAttribute(params.nodeId, params.name, params.value);
	}

	setAttributesAsText(params: inspectorCommands.DOMDomain.SetAttributesAsTextMethodArguments): void {
		this.commands.setAttributeAsText(params.nodeId, params.text, params.name);
	}

	removeAttribute(params: inspectorCommands.DOMDomain.RemoveAttributeMethodArguments): void {
		this.commands.setAttribute(params.nodeId, params.name, undefined);
	}

	performSearch(params: inspectorCommands.DOMDomain.PerformSearchMethodArguments): { searchId: string; resultCount: number } {
		return null;
	}

	getSearchResults(params: inspectorCommands.DOMDomain.GetSearchResultsMethodArguments): { nodeIds: inspectorCommands.DOMDomain.NodeId[] } {
		return null;
	}

	discardSearchResults(params: inspectorCommands.DOMDomain.DiscardSearchResultsMethodArguments): void {
		return;
	}

	highlightNode(params: inspectorCommands.DOMDomain.HighlightNodeMethodArguments): void {
		return;
	}

	hideHighlight(): void {
		return;
	}

	resolveNode(params: inspectorCommands.DOMDomain.ResolveNodeMethodArguments & { backendNodeId?: number }, client?: InspectorClient): { object: inspectorCommands.RuntimeDomain.RemoteObject } {
		if (!client?.objects) {
			// The DevTools proxy answers with `__inspector.getViewById` instead.
			return null;
		}
		const view = getViewForNodeParams(params);
		if (!view) {
			throw new InspectorError(-32000, 'No node with the given id found');
		}

		return { object: client.objects.wrap(view, { objectGroup: params.objectGroup }) as inspectorCommands.RuntimeDomain.RemoteObject };
	}

	requestNode(params: { objectId: string }, client: InspectorClient): { nodeId: number } {
		return { nodeId: viewForObject(client, params.objectId)._domId };
	}

	setInspectedNode(params: { nodeId: number }, client?: InspectorClient): void {
		if (client?.objects) {
			const nodeId = params.nodeId;
			client.objects.setInspected(() => getViewById(nodeId));
		} else {
			setInspectedNode(params.nodeId);
		}
	}

	getBoxModel(params: { nodeId?: number; backendNodeId?: number }) {
		const view = getViewForNodeParams(params);
		const model = view && getBoxModel(view);

		return model ? { model } : {};
	}

	getNodeForLocation(params: { x: number; y: number }): { backendNodeId?: number; nodeId?: number } {
		const view = getViewAtLocation(params.x, params.y);
		if (!view) {
			return {};
		}
		view.ensureDomNode();

		return { backendNodeId: view._domId, nodeId: view._domId };
	}

	pushNodesByBackendIdsToFrontend(params: { backendNodeIds: number[] }): { nodeIds: number[] } {
		return { nodeIds: (params?.backendNodeIds ?? []).map((id) => (getNodeById(id) ? id : 0)) };
	}
}

function describeView(view: ViewBase): string {
	const classes = (view.className ?? '').trim();

	return `${view.typeName}${view.id ? `#${view.id}` : ''}${classes ? `.${classes.split(/\s+/).join('.')}` : ''}`;
}

markAsNode(ViewBase.prototype, describeView);

backend().then((name) => {
	if (name === 'legacy') {
		exposeInspectedNodeGlobal();
	}
});

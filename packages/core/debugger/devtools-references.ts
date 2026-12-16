import { InspectorError } from '../inspector';
import type { InspectorClient } from '../inspector';
import type { ViewBase } from '../ui/core/view-base';
import { getViewById } from './devtools-elements.common';

let inspectedNodeId: number;

export function setInspectedNode(nodeId: number): void {
	inspectedNodeId = nodeId;
}

/**
 * `__inspector.getViewById(nodeId)`: the view behind a `DOM.NodeId`, undefined once it's gone.
 * On runtimes without `ns:inspector`, `DOM.resolveNode` can't return a remote object, so DevTools
 * clients get the view through `Runtime.evaluate` with it instead.
 */
export function exposeViewReferences(): void {
	const inspector = (global.__inspector ??= {});
	inspector.getViewById = getViewById;
}

/**
 * `$0` as a global getter for the node selected in Elements, for runtimes that can't set V8's
 * own. A global shadows V8's `$0`, so this is only for those runtimes.
 */
export function exposeInspectedNodeGlobal(): void {
	Object.defineProperty(global, '$0', {
		configurable: true,
		enumerable: false,
		get: () => getViewById(inspectedNodeId),
	});
}

/** The view behind one of `client`'s object ids, if it is a node DevTools knows. */
export function viewForObject(client: InspectorClient, objectId: string): ViewBase {
	if (!client.objects) {
		throw new InspectorError(-32000, 'Object ids need a runtime with ns:inspector');
	}
	const value = client.objects.unwrap(objectId) as ViewBase;
	if (typeof value?._domId !== 'number' || getViewById(value._domId) !== value) {
		throw new InspectorError(-32000, 'Object is not a node in the document');
	}

	return value;
}

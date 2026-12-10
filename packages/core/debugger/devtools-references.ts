import { getAppRootView, getViewById } from './devtools-elements.common';

let inspectedNodeId: number;

export function setInspectedNode(nodeId: number): void {
	inspectedNodeId = nodeId;
}

/**
 * Gives DevTools clients references to views through `Runtime.evaluate`. The runtimes serialize domain handler results
 * to JSON, so `DOM.resolveNode` can't return a usable remote object.
 *
 * - `__inspector.getRootView()`: the app's current root view;
 * - `__inspector.getViewById(nodeId)`: the view behind a `DOM.NodeId`, undefined once it's gone;
 * - `$0`: the node selected in Elements. An existing global takes precedence over V8's own `$0`, which only embedders can set.
 */
export function exposeViewReferences(): void {
	const inspector = (global.__inspector ??= {});
	inspector.getRootView = getAppRootView;
	inspector.getViewById = getViewById;

	Object.defineProperty(global, '$0', {
		configurable: true,
		enumerable: false,
		get: () => getViewById(inspectedNodeId),
	});
}

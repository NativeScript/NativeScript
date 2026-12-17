// Types
import { InspectorEvents, InspectorCommands } from './devtools-elements-interfaces';

// Requires
import { getDocument, getComputedStylesForNode, removeNode, setAttributeAsText, setAttribute } from './devtools-elements.common';
import { registerInspectorEvents } from './dom-types';
import { DOMNode } from './dom-types';

export * from './devtools-elements-interfaces';

export function attachDOMInspectorEventCallbacks(DOMDomainFrontend: InspectorEvents) {
	registerInspectorEvents(DOMDomainFrontend);

	const originalChildNodeInserted: (parentId: number, lastId: number, node: string | DOMNode) => void = DOMDomainFrontend.childNodeInserted;

	DOMDomainFrontend.childNodeInserted = (parentId: number, lastId: number, node: DOMNode) => {
		originalChildNodeInserted(parentId, lastId, node.toObject());
	};
}

export function attachDOMInspectorCommandCallbacks(DOMDomainBackend: InspectorCommands) {
	DOMDomainBackend.getDocument = getDocument;
	DOMDomainBackend.removeNode = removeNode;
	DOMDomainBackend.setAttributeAsText = setAttributeAsText;
	DOMDomainBackend.setAttribute = setAttribute;
}

export function attachCSSInspectorCommandCallbacks(CSSDomainBackend: InspectorCommands) {
	CSSDomainBackend.getComputedStylesForNode = getComputedStylesForNode;
}

import { androidGetCurrentActivity } from '../application/helpers';
import { getRootView } from '../application/helpers-common';
import type { ViewBase } from '../ui/core/view-base';
import { unsetValue } from '../ui/core/properties/property-shared';
import { getNodeById } from './dom-types';
import { mainThreadify } from '../utils';

export function getAppRootView() {
	if (__ANDROID__) {
		const activity = androidGetCurrentActivity();
		if (!activity) {
			return undefined;
		}
		const callbacks = activity['_callbacks'];
		return callbacks ? callbacks.getRootView() : undefined;
	} else {
		return getRootView();
	}
}

function unsetViewValue(view, name) {
	view[name] = unsetValue;
}

export function getViewById(nodeId: number): ViewBase {
	const node = getNodeById(nodeId);
	let view;
	if (node) {
		view = node.viewRef.get();
	}

	return view;
}

const DOCUMENT_NODE_TYPE = 9;
// View ids start at 1, and DevTools reads node id 0 as no node.
const DOCUMENT_NODE_ID = -1;

export function getDocument(): any {
	const appRoot = getAppRootView();
	if (!appRoot) {
		return undefined;
	}

	try {
		appRoot.ensureDomNode();
	} catch (e) {
		console.log('ERROR in getDocument(): ' + e);
	}

	// No baseURL: with one, Elements renders src attributes as links.
	return {
		nodeId: DOCUMENT_NODE_ID,
		backendNodeId: DOCUMENT_NODE_ID,
		nodeType: DOCUMENT_NODE_TYPE,
		nodeName: '#document',
		localName: '',
		nodeValue: '',
		documentURL: 'app://',
		childNodeCount: 1,
		children: [appRoot.domNode.toObject()],
	};
}

export function getComputedStylesForNode(nodeId): Array<{ name: string; value: string }> {
	const view = getViewById(nodeId);
	if (view) {
		return view.domNode.getComputedProperties();
	}

	return [];
}

export const removeNode = mainThreadify(function removeNode(nodeId) {
	const view = getViewById(nodeId);
	if (view) {
		// Avoid importing layout and content view
		const parent = <any>view.parent;
		if (parent.removeChild) {
			parent.removeChild(view);
		} else if (parent.content === view) {
			parent.content = null;
		} else {
			console.log("Can't remove child from " + parent);
		}
	}
});

export const setAttributeAsText = mainThreadify(function setAttributeAsText(nodeId, text, name) {
	const view = getViewById(nodeId);
	if (view) {
		// attribute is registered for the view instance
		const hasOriginalAttribute = !!name.trim();

		if (text) {
			const textParts = text.split('=');

			if (textParts.length === 2) {
				const attrName = textParts[0];
				const attrValue = textParts[1].replace(/['"]+/g, '');

				// if attr name is being replaced with another
				if (name !== attrName && hasOriginalAttribute) {
					unsetViewValue(view, name);
					view[attrName] = attrValue;
				} else {
					view[hasOriginalAttribute ? name : attrName] = attrValue;
				}
			}
		} else {
			// delete attribute
			unsetViewValue(view, name);
		}

		view.domNode.loadAttributes();
	}
});

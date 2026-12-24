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

export function getDocument() {
	const appRoot = getAppRootView();
	if (!appRoot) {
		return undefined;
	}

	try {
		appRoot.ensureDomNode();
	} catch (e) {
		console.log('ERROR in getDocument(): ' + e);
	}

	return appRoot.domNode.toObject();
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
			const attributes = parseAttributes(text);

			if (attributes.length) {
				// if attr name is being replaced with another
				if (hasOriginalAttribute && !attributes.some(([attrName]) => attrName === name)) {
					setViewAttribute(view, name, undefined);
				}
				for (const [attrName, attrValue] of attributes) {
					setViewAttribute(view, attrName, attrValue);
				}
			}
		} else {
			// delete attribute
			setViewAttribute(view, name, undefined);
		}

		view.domNode.loadAttributes();
	}
});

export const setAttribute = mainThreadify(function setAttribute(nodeId: number, name: string, value?: string) {
	const view = getViewById(nodeId);
	if (view) {
		setViewAttribute(view, name, value);
		view.domNode.loadAttributes();
	}
});

function setViewAttribute(view: ViewBase, name: string, value: string | undefined) {
	// Registered property setters notify the inspector themselves; plain fields don't.
	if (value === undefined) {
		if (Object.prototype.hasOwnProperty.call(view, name)) {
			delete view[name];
			view.domNode.attributeRemoved(name);
		} else {
			unsetViewValue(view, name);
		}
	} else {
		view[name] = value;
		if (Object.prototype.hasOwnProperty.call(view, name)) {
			view.domNode.attributeModified(name, view[name]);
		}
	}
}

// DevTools writes name="value" pairs and escapes inner double quotes as &quot;.
function parseAttributes(text: string): [string, string][] {
	const result: [string, string][] = [];
	for (const match of text.matchAll(/([^\s=]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"']+))/g)) {
		const value = match[2] ?? match[3] ?? match[4];
		result.push([match[1], value.replace(/&quot;/g, '"')]);
	}

	return result;
}

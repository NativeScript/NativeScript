import { describe, it, expect, afterEach } from 'vitest';
import { setRootView } from '../application/helpers-common';
import { FrameBase } from '../ui/frame/frame-common';
import { GridLayout } from '../ui/layouts/grid-layout';
import { Label } from '../ui/label';
import { getComputedStylesForNode, getDocument, removeNode, setAttributeAsText } from './devtools-elements.common';
import { getNodeById } from './dom-types';

// The iOS Frame needs UIKit; DOMNode only reads typeName.
class Frame extends FrameBase {}

const ELEMENT_NODE = 1;
const DOCUMENT_NODE = 9;

function attributesOf(node: { attributes: string[] }): Record<string, string> {
	const result: Record<string, string> = {};
	for (let i = 0; i < node.attributes.length; i += 2) {
		result[node.attributes[i]] = node.attributes[i + 1];
	}

	return result;
}

describe('getDocument', () => {
	afterEach(() => {
		setRootView(undefined);
	});

	it('returns undefined without a root view', () => {
		expect(getDocument()).toBeUndefined();
	});

	it('wraps a Frame root in a document node', () => {
		const frame = new Frame();
		frame.id = 'main';
		setRootView(frame);

		const doc = getDocument();

		expect(doc).toMatchObject({
			nodeType: DOCUMENT_NODE,
			nodeName: '#document',
			localName: '',
			nodeValue: '',
			documentURL: 'app://',
			childNodeCount: 1,
		});
		expect(doc.children).toHaveLength(1);
		expect(doc.children[0]).toMatchObject({ nodeId: frame._domId, nodeType: ELEMENT_NODE, nodeName: 'Frame', localName: 'Frame' });
		expect(attributesOf(doc.children[0])).toMatchObject({ id: 'main' });
	});

	it('wraps a non-Frame root in a document node', () => {
		const grid = new GridLayout();
		grid.className = 'root';
		const label = new Label();
		label.text = 'hello';
		grid.addChild(label);
		setRootView(grid);

		const doc = getDocument();

		expect(doc).toMatchObject({ nodeType: DOCUMENT_NODE, nodeName: '#document', documentURL: 'app://', childNodeCount: 1 });
		const root = doc.children[0];
		expect(root).toMatchObject({ nodeId: grid._domId, nodeType: ELEMENT_NODE, nodeName: 'GridLayout' });
		expect(attributesOf(root)).toMatchObject({ className: 'root' });
		expect(root.children).toHaveLength(1);
		expect(root.children[0]).toMatchObject({ nodeId: label._domId, nodeType: ELEMENT_NODE, nodeName: 'Label' });
	});

	it('leaves out baseURL', () => {
		setRootView(new GridLayout());

		expect(getDocument()).not.toHaveProperty('baseURL');
	});

	it('gives the document an id that no view can take', () => {
		const grid = new GridLayout();
		setRootView(grid);

		const doc = getDocument();

		expect(doc.nodeId).toBeLessThan(1);
		expect(doc.nodeId).not.toBe(0);
		expect(doc.backendNodeId).toBe(doc.nodeId);
		expect(getNodeById(doc.nodeId)).toBeUndefined();
	});

	it('resolves no view for the document id', () => {
		const grid = new GridLayout();
		grid.className = 'root';
		setRootView(grid);
		const doc = getDocument();

		expect(getComputedStylesForNode(doc.nodeId)).toEqual([]);

		removeNode(doc.nodeId);
		setAttributeAsText(doc.nodeId, "className='changed'", 'className');

		expect(grid.className).toBe('root');
		expect(getDocument().children[0].nodeId).toBe(grid._domId);
	});
});

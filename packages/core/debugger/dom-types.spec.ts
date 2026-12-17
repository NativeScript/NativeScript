import { describe, it, expect } from 'vitest';
import { FrameBase } from '../ui/frame/frame-common';
import { Label } from '../ui/label';
import { StackLayout } from '../ui/layouts/stack-layout';
import type { DOMNode } from './dom-types';

// The iOS Frame needs UIKit; DOMNode only reads typeName.
class Frame extends FrameBase {}

function attributesOf(domNode: DOMNode): Record<string, string> {
	const result: Record<string, string> = {};
	for (let i = 0; i < domNode.attributes.length; i += 2) {
		result[domNode.attributes[i]] = domNode.attributes[i + 1];
	}

	return result;
}

describe('DOMNode.loadAttributes', () => {
	it('lists own fields that hold primitive values', () => {
		const view = new StackLayout();
		view['customString'] = 'value';
		view['customEmpty'] = '';
		view['customZero'] = 0;
		view['customFalse'] = false;
		view.ensureDomNode();

		expect(attributesOf(view.domNode)).toMatchObject({
			customString: 'value',
			customEmpty: '',
			customZero: '0',
			customFalse: 'false',
		});
	});

	it('omits own fields that are undefined, null, functions or symbols', () => {
		const view = new StackLayout();
		view['previousSibling'] = null;
		view['nextSibling'] = undefined;
		view['customHandler'] = () => 'handler';
		view['customMarker'] = Symbol('marker');
		view.ensureDomNode();

		const attributes = attributesOf(view.domNode);
		expect(attributes).not.toHaveProperty('previousSibling');
		expect(attributes).not.toHaveProperty('nextSibling');
		expect(attributes).not.toHaveProperty('customHandler');
		expect(attributes).not.toHaveProperty('customMarker');
	});

	it('omits nativeViewProtected', () => {
		const view = new StackLayout();
		view.nativeViewProtected = 'native-handle';
		view.ensureDomNode();

		expect(attributesOf(view.domNode)).not.toHaveProperty('nativeViewProtected');
	});

	it('lists registered properties that have a value', () => {
		const view = new Label();
		view.text = 'hello';
		view.ensureDomNode();

		expect(attributesOf(view.domNode)).toMatchObject({ text: 'hello' });
	});

	it('omits registered properties that are null', () => {
		const view = new Label();
		view.text = null;
		view.ensureDomNode();

		expect(attributesOf(view.domNode)).not.toHaveProperty('text');
	});

	it('drops a field once it is reset to null', () => {
		const view = new StackLayout();
		view['customField'] = 'value';
		view.ensureDomNode();
		view['customField'] = null;
		view.domNode.loadAttributes();

		expect(attributesOf(view.domNode)).not.toHaveProperty('customField');
	});
});

describe('DOMNode.toObject', () => {
	it('describes a nested Frame as an element with its attributes', () => {
		const frame = new Frame();
		frame.id = 'outlet';
		const parent = new StackLayout();
		parent.addChild(frame);
		parent.ensureDomNode();

		const child = parent.domNode.toObject().children[0];
		expect(child).toMatchObject({ nodeId: frame._domId, nodeType: 1, nodeName: 'Frame', localName: 'Frame' });
		expect(attributesOf(frame.domNode)).toMatchObject({ id: 'outlet' });
	});
});

import { describe, it, expect, beforeEach, vi } from 'vitest';

import { Label } from '../ui/label';
import { attachDOMInspectorCommandCallbacks, attachDOMInspectorEventCallbacks, InspectorCommands, InspectorEvents } from './devtools-elements';

function attributesOf(view: Label): Record<string, string> {
	const attributes = view.domNode.attributes;
	const result: Record<string, string> = {};
	for (let i = 0; i < attributes.length; i += 2) {
		result[attributes[i]] = attributes[i + 1];
	}

	return result;
}

describe('DOM inspector attribute commands', () => {
	let commands: InspectorCommands;
	let events: InspectorEvents;
	let view: Label & { custom?: string };

	function modifiedCalls(name: string) {
		return vi.mocked(events.attributeModified).mock.calls.filter((call) => call[1] === name);
	}

	function removedCalls(name: string) {
		return vi.mocked(events.attributeRemoved).mock.calls.filter((call) => call[1] === name);
	}

	beforeEach(() => {
		events = {
			childNodeInserted: vi.fn(),
			childNodeRemoved: vi.fn(),
			attributeModified: vi.fn(),
			attributeRemoved: vi.fn(),
		};
		attachDOMInspectorEventCallbacks(events);

		commands = {} as InspectorCommands;
		attachDOMInspectorCommandCallbacks(commands);

		view = new Label();
		view.ensureDomNode();
	});

	describe('setAttribute', () => {
		it('sets a registered property', () => {
			commands.setAttribute(view._domId, 'text', 'Hello');

			expect(view.text).toBe('Hello');
			expect(attributesOf(view).text).toBe('Hello');
			expect(modifiedCalls('text')).toEqual([[view._domId, 'text', 'Hello']]);
		});

		it('sets a plain field', () => {
			commands.setAttribute(view._domId, 'custom', 'value');

			expect(view.custom).toBe('value');
			expect(attributesOf(view).custom).toBe('value');
			expect(modifiedCalls('custom')).toEqual([[view._domId, 'custom', 'value']]);
		});

		it('resets a registered property to its default when the value is undefined', () => {
			view.text = 'Hello';

			commands.setAttribute(view._domId, 'text', undefined);

			expect(view.text).toBe('');
			expect(attributesOf(view)).not.toHaveProperty('text');
			expect(removedCalls('text')).toEqual([[view._domId, 'text']]);
		});

		it('removes a plain field when the value is undefined', () => {
			view.custom = 'value';

			commands.setAttribute(view._domId, 'custom', undefined);

			expect(view).not.toHaveProperty('custom');
			expect(attributesOf(view)).not.toHaveProperty('custom');
			expect(removedCalls('custom')).toEqual([[view._domId, 'custom']]);
		});

		it('ignores unknown node ids', () => {
			expect(() => commands.setAttribute(-1, 'text', 'Hello')).not.toThrow();
		});
	});

	describe('setAttributeAsText', () => {
		it('keeps "=" inside the value', () => {
			commands.setAttributeAsText(view._domId, 'text="https://example.com/?a=1&b=2"', 'text');

			expect(view.text).toBe('https://example.com/?a=1&b=2');
		});

		it('strips only the enclosing quotes', () => {
			commands.setAttributeAsText(view._domId, `text="It's 'quoted'"`, 'text');

			expect(view.text).toBe(`It's 'quoted'`);
		});

		it('accepts single-quoted and unquoted values', () => {
			commands.setAttributeAsText(view._domId, `text='say "hi"'`, 'text');
			expect(view.text).toBe('say "hi"');

			commands.setAttributeAsText(view._domId, 'text=a=b', 'text');
			expect(view.text).toBe('a=b');
		});

		it('decodes &quot; in the value', () => {
			commands.setAttributeAsText(view._domId, 'text="say &quot;hi&quot;"', 'text');

			expect(view.text).toBe('say "hi"');
		});

		it('adds a plain field and reports it', () => {
			commands.setAttributeAsText(view._domId, 'custom="value"', ' ');

			expect(view.custom).toBe('value');
			expect(attributesOf(view).custom).toBe('value');
			expect(modifiedCalls('custom')).toEqual([[view._domId, 'custom', 'value']]);
		});

		it('renames an attribute', () => {
			view.custom = 'value';

			commands.setAttributeAsText(view._domId, 'text="value"', 'custom');

			expect(view).not.toHaveProperty('custom');
			expect(view.text).toBe('value');
			expect(removedCalls('custom')).toEqual([[view._domId, 'custom']]);
		});

		it('sets every attribute in the text', () => {
			commands.setAttributeAsText(view._domId, 'custom="a b" text="c"', 'custom');

			expect(view.custom).toBe('a b');
			expect(view.text).toBe('c');
		});

		it('removes the attribute for empty text', () => {
			view.text = 'Hello';

			commands.setAttributeAsText(view._domId, '', 'text');

			expect(view.text).toBe('');
			expect(removedCalls('text')).toEqual([[view._domId, 'text']]);
		});
	});
});

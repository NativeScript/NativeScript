import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import '../../globals';
import { Builder } from '../builder';
import { Button } from '../button';
import { Label } from '../label';
import { FormattedString } from './formatted-string';
import { Span } from './span';

class CustomFormattedString extends FormattedString {}
class CustomSpan extends Span {}

describe('TextBase FormattedString and Span builder casing', () => {
	let hadXmlParserFlag: boolean;
	let previousXmlParserFlag: unknown;

	beforeEach(() => {
		hadXmlParserFlag = Object.prototype.hasOwnProperty.call(global, '__UI_USE_XML_PARSER__');
		previousXmlParserFlag = (global as any).__UI_USE_XML_PARSER__;
		(global as any).__UI_USE_XML_PARSER__ = true;
		global.registerModule('@nativescript/core/ui', () => ({
			Button,
			FormattedString,
			Label,
			Span,
		}));
	});

	afterEach(() => {
		global._unregisterModule('@nativescript/core/ui');
		if (hadXmlParserFlag) {
			(global as any).__UI_USE_XML_PARSER__ = previousXmlParserFlag;
		} else {
			delete (global as any).__UI_USE_XML_PARSER__;
		}
	});

	it('parses kebab-case formatted-string and lowercase span children on label', () => {
		const label = Builder.parse('<label><formatted-string><span text="Hello " /><span text="world" /></formatted-string></label>') as Label;

		expect(label.formattedText).toBeInstanceOf(FormattedString);
		expect(label.formattedText.parent).toBe(label);
		expect(label.formattedText.spans.length).toBe(2);
		expect(label.formattedText.spans.getItem(0).parent).toBe(label.formattedText);
		expect(label.formattedText.toString()).toBe('Hello world');
	});

	it('parses direct lowercase span children on label', () => {
		const label = Builder.parse('<label><span text="We are " /><span text="awesome" /></label>') as Label;

		expect(label.formattedText).toBeInstanceOf(FormattedString);
		expect(label.formattedText.spans.length).toBe(2);
		expect(label.formattedText.toString()).toBe('We are awesome');
	});

	it('parses complex property syntax with kebab-case formatted-string and lowercase span', () => {
		const label = Builder.parse('<label><label.formattedText><formatted-string><formatted-string.spans><span text="A" /><Span text="B" /></formatted-string.spans></formatted-string></label.formattedText></label>') as Label;

		expect(label.formattedText).toBeInstanceOf(FormattedString);
		expect(label.formattedText.spans.length).toBe(2);
		expect(label.formattedText.toString()).toBe('AB');
	});

	it('accepts direct _addChildFromBuilder calls and subclasses of FormattedString and Span', () => {
		const label = new Label();
		const formattedString = new FormattedString();
		const span = new Span();
		span.text = 'direct';
		formattedString.spans.push(span);

		label._addChildFromBuilder('FormattedString', formattedString);
		expect(label.formattedText).toBe(formattedString);

		const customFormattedString = new CustomFormattedString();
		const customSpan = new CustomSpan();
		customSpan.text = 'subclass';
		customFormattedString._addChildFromBuilder('custom-span', customSpan);

		label._addChildFromBuilder('custom-formatted-string', customFormattedString);
		expect(label.formattedText).toBe(customFormattedString);
		expect(label.formattedText.toString()).toBe('subclass');

		const directSpanLabel = new Label();
		const directCustomSpan = new CustomSpan();
		directCustomSpan.text = 'direct-subclass';
		directSpanLabel._addChildFromBuilder('custom-span', directCustomSpan);
		expect(directSpanLabel.formattedText).toBeInstanceOf(FormattedString);
		expect(directSpanLabel.formattedText.toString()).toBe('direct-subclass');
	});

	it('ignores unrelated children passed to TextBase._addChildFromBuilder', () => {
		const label = Builder.parse('<label><button text="ignored" /></label>') as Label;
		expect(label.formattedText).toBeUndefined();

		label._addChildFromBuilder('FormattedString', new Button());
		expect(label.formattedText).toBeUndefined();
	});
});

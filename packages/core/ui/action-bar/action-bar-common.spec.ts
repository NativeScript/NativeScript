import { describe, it, expect, vi } from 'vitest';
import { ActionItemBase } from './action-bar-common';

describe('ActionItemBase accessibility', () => {
	it('stores accessibilityLabel and notifies its owner action bar', () => {
		const item = new ActionItemBase();
		const update = vi.fn();
		item.actionBar = { update } as any;
		const onChange = vi.fn();
		item.on('accessibilityLabelChange', onChange);

		item.accessibilityLabel = 'Search';

		expect(item.accessibilityLabel).toBe('Search');
		expect(onChange).toHaveBeenCalledTimes(1);
		expect(update).toHaveBeenCalledTimes(1);
	});

	it('does not throw when changed without an action bar', () => {
		const item = new ActionItemBase();

		item.accessibilityLabel = 'Search';

		expect(item.accessibilityLabel).toBe('Search');
	});

	it('aliases automationText to accessibilityIdentifier', () => {
		const item = new ActionItemBase();
		const onChange = vi.fn();
		item.on('accessibilityIdentifierChange', onChange);

		item.automationText = 'searchButton';

		expect(item.accessibilityIdentifier).toBe('searchButton');
		expect(item.automationText).toBe('searchButton');
		expect(onChange).toHaveBeenCalledTimes(1);

		item.accessibilityIdentifier = 'otherButton';

		expect(item.automationText).toBe('otherButton');
	});

	it('falls back from accessibilityLabel to text to accessibilityIdentifier', () => {
		const item = new ActionItemBase();
		expect(item._getAccessibilityDescription()).toBeUndefined();

		item.accessibilityIdentifier = 'saveButton';
		expect(item._getAccessibilityDescription()).toBe('saveButton');

		item.text = 'Save';
		expect(item._getAccessibilityDescription()).toBe('Save');

		item.accessibilityLabel = 'Save document';
		expect(item._getAccessibilityDescription()).toBe('Save document');
	});
});

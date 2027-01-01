import { describe, it, expect, vi } from 'vitest';

import { Image } from './index.android';
import { setPropertyValue } from '../builder/component-builder';
import { applyAllNativeSetters, unsetValue } from '../core/properties';

function createImage() {
	const setUri = vi.fn();
	const image: any = new Image();
	image.nativeViewProtected = { setUri };

	return { image, setUri };
}

function createImageFromTemplate(attributes: Record<string, string>) {
	const { image, setUri } = createImage();
	for (const name in attributes) {
		setPropertyValue(image, null, null, name, attributes[name]);
	}
	applyAllNativeSetters(image);

	return { image, setUri };
}

function lastUseCacheArgument(setUri: ReturnType<typeof vi.fn>): unknown {
	const [, , , , useCache] = setUri.mock.calls.at(-1);

	return useCache;
}

describe('Image useCache (Android)', () => {
	it.each([
		['true', true],
		['false', false],
	])('hands useCache="%s" from a template to the native view as a boolean', (attribute, expected) => {
		const { image, setUri } = createImageFromTemplate({ src: 'res://logo', useCache: attribute });

		expect(image.useCache).toBe(expected);
		expect(setUri).toHaveBeenCalledTimes(1);
		expect(lastUseCacheArgument(setUri)).toBe(expected);
	});

	it.each(['res://logo', '/images/logo.png', 'https://example.com/logo.png'])('hands a boolean to the native view for %s', (src) => {
		const { setUri } = createImageFromTemplate({ useCache: 'true', src });

		expect(lastUseCacheArgument(setUri)).toBe(true);
	});

	it('is true by default and again once unset', () => {
		const { image } = createImage();
		expect(image.useCache).toBe(true);

		image.useCache = 'false';
		expect(image.useCache).toBe(false);

		image.useCache = unsetValue;
		expect(image.useCache).toBe(true);
	});

	it('takes a boolean from code and notifies the change', () => {
		const { image } = createImage();
		const onChange = vi.fn();
		image.on('useCacheChange', onChange);

		image.useCache = false;

		expect(image.useCache).toBe(false);
		expect(onChange).toHaveBeenCalledTimes(1);
		expect(onChange.mock.calls[0][0]).toMatchObject({ oldValue: true, value: false });
	});

	it('applies a change made after src to the next load only', () => {
		const { image, setUri } = createImage();
		image._suspendNativeUpdatesCount = 0;

		image.src = 'res://first';
		image.useCache = 'false';
		expect(setUri).toHaveBeenCalledTimes(1);
		expect(lastUseCacheArgument(setUri)).toBe(true);

		image.src = 'res://second';
		expect(setUri).toHaveBeenCalledTimes(2);
		expect(lastUseCacheArgument(setUri)).toBe(false);
	});
});

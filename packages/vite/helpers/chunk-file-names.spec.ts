import { describe, expect, it } from 'vitest';

import { chunkFileNames } from './chunk-file-names.js';

describe('chunkFileNames', () => {
	it('keeps the worker and hashed names for other chunks', () => {
		expect(chunkFileNames({ name: 'image-worker' })).toBe('[name]-[hash].js');
		expect(chunkFileNames({ name: 'page' })).toBe('[name]-[hash].mjs');
		expect(chunkFileNames({ name: 'activity.android' })).toBe('[name]-[hash].mjs');
	});
});

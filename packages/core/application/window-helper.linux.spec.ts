import { describe, expect, it, vi } from 'vitest';

vi.mock('../utils/gtk.linux', () => ({ outPointer: vi.fn() }));
vi.mock('~/package.json', () => ({
	default: { id: 'org.example.app', name: 'Example', linux: { appearance: 'dark', window: { width: 640 } } },
}));

import { getAppConfig } from './window-helper.linux';

describe('getAppConfig', () => {
	it('returns the config object, not the module namespace', () => {
		const config = getAppConfig();

		expect(config.id).toBe('org.example.app');
		expect(config.name).toBe('Example');
		expect(config.linux?.appearance).toBe('dark');
		expect(config.linux?.window).toEqual({ width: 640 });
	});
});

import { describe, expect, it, vi } from 'vitest';

const api = vi.hoisted(() => ({ configureLoader: () => undefined, invalidateModules: () => undefined }));
vi.mock('ns:module', () => ({ default: api }));

import { nsRuntimeDevHostApi } from './runtime-host.js';

describe('nsRuntimeDevHostApi', () => {
	it("is the ns:module builtin's default export", () => {
		expect(nsRuntimeDevHostApi()).toBe(api);
	});
});

import { describe, expect, it } from 'vitest';
import { loadNsInspector, nsInspectorApi } from './load-ns-inspector';

const api = { provide() {}, handle() {}, on() {}, emit() {} };

describe('nsInspectorApi', () => {
	it('accepts the module or its default export', () => {
		expect(nsInspectorApi(api)).toBe(api);
		expect(nsInspectorApi({ default: api })).toBe(api);
	});

	it('refuses the registerDomain-only module of 9.2.0-next prereleases', () => {
		expect(nsInspectorApi({ registerDomain() {}, emit() {} })).toBeNull();
		expect(nsInspectorApi(undefined)).toBeNull();
	});
});

describe('loadNsInspector', () => {
	it('gives null where the module does not exist', async () => {
		expect(await loadNsInspector()).toBeNull();
	});
});

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

const fs = vi.hoisted(() => ({
	files: new Map<string, string>(),
	reads: [] as string[],
	existsError: null as Error | null,
}));

vi.mock('./globals', () => ({}));
vi.mock('./debugger/webinspector-network', () => ({}));
vi.mock('./debugger/webinspector-dom', () => ({}));
vi.mock('./debugger/webinspector-css', () => ({}));
vi.mock('./debugger/webinspector-overlay', () => ({}));
vi.mock('./file-system', () => ({
	knownFolders: { currentApp: () => ({ path: '/app' }) },
	File: {
		exists: (path: string) => {
			if (fs.existsError) throw fs.existsError;
			return fs.files.has(path);
		},
		fromPath: (path: string) => ({
			readTextSync: () => {
				fs.reads.push(path);
				return fs.files.get(path);
			},
		}),
	},
}));

const TTL_MS = 5000;

// Lines 1-based, columns 0-based: 1:0 -> a.ts 1:0, 1:10 -> a.ts 3:4.
// Line 2 is unmapped.
const fixtureMap = JSON.stringify({
	version: 3,
	file: 'bundle.js',
	sources: ['webpack://app/src/a.ts'],
	sourcesContent: ['export {};'],
	names: [],
	mappings: 'AAAA,UAEI;',
});

let remap: (stack: string) => string;

function readsOf(path: string) {
	return fs.reads.filter((p) => p === path).length;
}

describe('__ns_remapStack', () => {
	beforeEach(async () => {
		vi.useFakeTimers();
		vi.resetModules();
		fs.files.clear();
		fs.reads.length = 0;
		fs.existsError = null;
		vi.spyOn(console, 'debug').mockImplementation(() => {});
		await import('./inspector_modules');
		remap = (global as any).__ns_remapStack;
	});

	afterEach(() => {
		vi.useRealTimers();
		vi.restoreAllMocks();
		delete (global as any).__ns_remapStack;
	});

	it('remaps a parenthesized frame', () => {
		fs.files.set('/app/bundle.js.map', fixtureMap);

		expect(remap('Error: boom\n    at foo (file:///app/bundle.js:1:11)')).toBe('Error: boom\n    at foo (webpack://app/src/a.ts:3:5)');
	});

	it('remaps a bare frame', () => {
		fs.files.set('/app/bundle.js.map', fixtureMap);

		expect(remap('    at file:///app/bundle.js:1:11')).toBe('    at webpack://app/src/a.ts:3:5');
	});

	it('reads 1-based stack columns and prints 1-based columns', () => {
		fs.files.set('/app/bundle.js.map', fixtureMap);

		expect(remap('    at a (file:///app/bundle.js:1:1)')).toBe('    at a (webpack://app/src/a.ts:1:1)');
		expect(remap('    at a (file:///app/bundle.js:1:10)')).toBe('    at a (webpack://app/src/a.ts:1:1)');
		expect(remap('    at a (file:///app/bundle.js:1:11)')).toBe('    at a (webpack://app/src/a.ts:3:5)');
	});

	it('leaves frames without a mapping untouched', () => {
		fs.files.set('/app/bundle.js.map', fixtureMap);
		const stack = ['Error: boom', '    at a (file:///app/bundle.js:2:5)', '    at b (file:///app/other.js:1:1)', '    at native'].join('\n');

		expect(remap(stack)).toBe(stack);
	});

	it('falls back from .mjs.map to .js.map', () => {
		fs.files.set('/app/bundle.js.map', fixtureMap);

		expect(remap('    at file:///app/bundle.mjs:1:11')).toBe('    at webpack://app/src/a.ts:3:5');
	});

	it('uses an inline map from the JS file', () => {
		fs.files.set('/app/bundle.js', `code();\n//# sourceMappingURL=data:application/json;base64,${btoa(fixtureMap)}`);

		expect(remap('    at file:///app/bundle.js:1:11')).toBe('    at webpack://app/src/a.ts:3:5');
	});

	it('uses a map linked from the JS file', () => {
		fs.files.set('/app/bundle.js', 'code();\n//# sourceMappingURL=maps/bundle.map');
		fs.files.set('/app/maps/bundle.map', fixtureMap);

		expect(remap('    at file:///app/bundle.js:1:11')).toBe('    at webpack://app/src/a.ts:3:5');
	});

	it('parses a map once while remaps keep arriving', () => {
		fs.files.set('/app/bundle.js.map', fixtureMap);
		const stack = '    at a (file:///app/bundle.js:1:1)\n    at b (file:///app/bundle.js:1:11)';

		remap(stack);
		vi.advanceTimersByTime(TTL_MS - 1);
		remap(stack);
		vi.advanceTimersByTime(TTL_MS - 1);
		remap(stack);

		expect(readsOf('/app/bundle.js.map')).toBe(1);
		expect(vi.getTimerCount()).toBe(1);
	});

	it('drops parsed maps once remaps stop', () => {
		fs.files.set('/app/bundle.js.map', fixtureMap);

		remap('    at a (file:///app/bundle.js:1:11)');
		vi.advanceTimersByTime(TTL_MS - 1);
		remap('    at a (file:///app/bundle.js:1:11)');
		vi.advanceTimersByTime(TTL_MS);

		expect(vi.getTimerCount()).toBe(0);
		expect(remap('    at a (file:///app/bundle.js:1:11)')).toBe('    at a (webpack://app/src/a.ts:3:5)');
		expect(readsOf('/app/bundle.js.map')).toBe(2);
	});

	it('remembers a missing map within the window', () => {
		fs.files.set('/app/bundle.js', 'code();');

		remap('    at a (file:///app/bundle.js:1:11)');
		remap('    at a (file:///app/bundle.js:1:11)');

		expect(readsOf('/app/bundle.js')).toBe(1);
	});

	it('does not keep maps when the expiry timer cannot be armed', () => {
		fs.files.set('/app/bundle.js.map', fixtureMap);
		vi.spyOn(globalThis, 'setTimeout').mockImplementation(() => {
			throw new Error('no timers');
		});

		expect(remap('    at a (file:///app/bundle.js:1:11)')).toBe('    at a (webpack://app/src/a.ts:3:5)');
		remap('    at a (file:///app/bundle.js:1:11)');

		expect(readsOf('/app/bundle.js.map')).toBe(2);
	});

	it('returns the original stack for an unparseable map', () => {
		fs.files.set('/app/bundle.js.map', '{ not json');
		const stack = 'Error: boom\n    at foo (file:///app/bundle.js:1:11)';

		expect(remap(stack)).toBe(stack);
	});

	it('returns the original stack when file access throws', () => {
		fs.existsError = new Error('io');
		const stack = 'Error: boom\n    at foo (file:///app/bundle.js:1:11)\n    at file:///app/bundle.js:1:1';

		expect(remap(stack)).toBe(stack);
	});

	it('returns non-string input unchanged', () => {
		expect(remap(undefined as any)).toBe(undefined);
	});
});

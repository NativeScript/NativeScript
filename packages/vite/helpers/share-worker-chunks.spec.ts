import { describe, expect, it } from 'vitest';
import { resolveShareWorkerChunks } from './share-worker-chunks.js';

describe('resolveShareWorkerChunks', () => {
	it('is off unless asked for', () => {
		expect(resolveShareWorkerChunks(undefined, {}, {})).toBe(false);
		expect(resolveShareWorkerChunks(true, {}, {})).toBe(true);
		expect(resolveShareWorkerChunks(false, {}, {})).toBe(false);
	});

	it('takes the flag over the environment, and that over the option', () => {
		expect(resolveShareWorkerChunks(false, {}, { NS_VITE_SHARE_WORKER_CHUNKS: '1' })).toBe(true);
		expect(resolveShareWorkerChunks(true, {}, { NS_VITE_SHARE_WORKER_CHUNKS: 'false' })).toBe(false);
		expect(resolveShareWorkerChunks(false, { shareWorkerChunks: true }, { NS_VITE_SHARE_WORKER_CHUNKS: '0' })).toBe(true);
		expect(resolveShareWorkerChunks(true, { shareWorkerChunks: 'false' }, { NS_VITE_SHARE_WORKER_CHUNKS: 'true' })).toBe(false);
	});

	it('ignores values it does not know', () => {
		expect(resolveShareWorkerChunks(true, { shareWorkerChunks: 'maybe' }, { NS_VITE_SHARE_WORKER_CHUNKS: '' })).toBe(true);
	});
});

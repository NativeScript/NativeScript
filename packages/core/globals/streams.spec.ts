import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const streamGlobals = ['ReadableStream', 'ReadableStreamDefaultReader', 'ReadableStreamBYOBReader', 'ReadableStreamDefaultController', 'ReadableByteStreamController', 'ReadableStreamBYOBRequest', 'WritableStream', 'WritableStreamDefaultWriter', 'WritableStreamDefaultController', 'TransformStream', 'TransformStreamDefaultController', 'ByteLengthQueuingStrategy', 'CountQueuingStrategy'];

describe('streams globals', { timeout: 30_000 }, () => {
	const originals = new Map<string, PropertyDescriptor>();

	beforeEach(() => {
		for (const name of streamGlobals) {
			originals.set(name, Object.getOwnPropertyDescriptor(globalThis, name));
			delete globalThis[name];
		}
		global.NativeScriptHasPolyfilled = false;
		vi.resetModules();
	});

	afterEach(() => originals.forEach((descriptor, name) => Object.defineProperty(globalThis, name, descriptor)));

	it('are provided to a runtime without them', async () => {
		await import('./index');
		expect(streamGlobals.filter((name) => typeof globalThis[name] !== 'function')).toEqual([]);

		const written: number[] = [];
		const source = new ReadableStream<number>({
			start(controller) {
				controller.enqueue(1);
				controller.enqueue(2);
				controller.close();
			},
		});
		await source.pipeThrough(new TransformStream({ transform: (value, controller) => controller.enqueue(value * 2) })).pipeTo(new WritableStream({ write: (value) => void written.push(value) }));
		expect(written).toEqual([2, 4]);
		expect(new ReadableStream().getReader()).toBeInstanceOf(ReadableStreamDefaultReader);
	});

	it('leave those of the runtime alone', async () => {
		class RuntimeStream {}
		globalThis.ReadableStream = RuntimeStream as any;
		await import('./index');
		expect(globalThis.ReadableStream).toBe(RuntimeStream);
	});
});
